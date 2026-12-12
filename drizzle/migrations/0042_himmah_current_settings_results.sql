ALTER TABLE public.himmah_days DROP CONSTRAINT himmah_days_minimum_duration_seconds_check;
ALTER TABLE public.himmah_days ADD CONSTRAINT himmah_days_minimum_duration_seconds_check CHECK (minimum_duration_seconds >= 1);
ALTER TABLE public.himmah_attempts ADD COLUMN manual_score numeric CHECK (manual_score >= 0);
CREATE OR REPLACE FUNCTION public.himmah_apply_result() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE d public.himmah_days; raw numeric; BEGIN
 IF NEW.approved_at IS NULL OR NEW.status NOT IN ('pass','fail') THEN RETURN NEW; END IF;
 SELECT h.* INTO d FROM public.himmah_days h JOIN public.himmah_participants p ON p.day_id=h.id WHERE p.id=NEW.participant_id;
 NEW.scoring:=coalesce(NEW.scoring,'{}'::jsonb)||jsonb_build_object('total_score',d.total_score,'mistake_deduction',d.mistake_deduction,'melody_deduction',d.melody_deduction,'warning_deduction',d.warning_deduction,'pass_score',d.pass_score,'minimum_duration_seconds',d.minimum_duration_seconds,'timing_rule','minimum','failed_score',0);
 raw:=least(d.total_score,coalesce(NEW.manual_score,public.himmah_score_v2(NEW.mistakes,NEW.melodies,NEW.warnings,NEW.scoring)));
 NEW.status:=CASE WHEN coalesce(NEW.duration_seconds,0)>=d.minimum_duration_seconds AND raw>=d.pass_score THEN 'pass' ELSE 'fail' END;
 NEW.score:=CASE WHEN NEW.status='pass' THEN raw ELSE 0 END;
 NEW.scoring:=NEW.scoring||jsonb_build_object('raw_score',raw,'failure_reason',CASE WHEN coalesce(NEW.duration_seconds,0)<d.minimum_duration_seconds THEN 'duration' WHEN raw<d.pass_score THEN 'score' ELSE NULL END);
 RETURN NEW; END $$;
REVOKE ALL ON FUNCTION public.himmah_apply_result() FROM PUBLIC,anon,authenticated;
CREATE TRIGGER a_himmah_apply_result BEFORE INSERT OR UPDATE ON public.himmah_attempts FOR EACH ROW EXECUTE FUNCTION public.himmah_apply_result();
CREATE OR REPLACE FUNCTION public.himmah_guard_attempt() RETURNS trigger LANGUAGE plpgsql SET search_path=public AS $$ BEGIN
 IF TG_OP='UPDATE' AND OLD.approved_at IS NOT NULL AND NEW IS DISTINCT FROM OLD THEN
  IF pg_trigger_depth()>1 AND (to_jsonb(NEW)-ARRAY['score','scoring','status']) IS NOT DISTINCT FROM (to_jsonb(OLD)-ARRAY['score','scoring','status']) THEN RETURN NEW; END IF;
  IF public.himmah_admin() AND NEW.status='cancelled' AND NEW.approved_at IS NULL AND NEW.score IS NULL AND (to_jsonb(NEW)-ARRAY['status','approved_at','score']) IS NOT DISTINCT FROM (to_jsonb(OLD)-ARRAY['status','approved_at','score']) THEN RETURN NEW; END IF;
  RAISE EXCEPTION 'النتيجة المعتمدة لا تستبدل؛ استخدم التصحيح الموثق';
 END IF; RETURN NEW; END $$;
CREATE OR REPLACE FUNCTION public.himmah_rescore_day() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ BEGIN
 UPDATE public.himmah_attempts a SET scoring=a.scoring FROM public.himmah_participants p WHERE p.id=a.participant_id AND p.day_id=NEW.id AND a.approved_at IS NOT NULL AND a.status IN ('pass','fail');
 RETURN NEW; END $$;
REVOKE ALL ON FUNCTION public.himmah_rescore_day() FROM PUBLIC,anon,authenticated;
CREATE TRIGGER himmah_rescore_day AFTER UPDATE OF total_score,mistake_deduction,melody_deduction,warning_deduction,pass_score,minimum_duration_seconds ON public.himmah_days FOR EACH ROW EXECUTE FUNCTION public.himmah_rescore_day();
DO $patch$ DECLARE fn text; def text; BEGIN
 FOREACH fn IN ARRAY ARRAY['himmah_attempt','himmah_attempt_v2'] LOOP
 SELECT pg_get_functiondef(p.oid) INTO STRICT def FROM pg_proc p JOIN pg_namespace n ON n.oid=p.pronamespace WHERE n.nspname='public' AND p.proname=fn;
 IF position('لا يمكن إنهاء الحزب قبل الحد الأدنى' in def)=0 OR position('مدة الحزب أقل من الحد الأدنى' in def)=0 THEN RAISE EXCEPTION 'Unexpected attempt definition %',fn; END IF;
 def:=replace(def,'IF _action=''end'' AND el<d.minimum_duration_seconds THEN RAISE EXCEPTION ''لا يمكن إنهاء الحزب قبل الحد الأدنى: % ثانية'',d.minimum_duration_seconds; END IF;','');
 def:=replace(def,'IF coalesce(a.duration_seconds,0)<d.minimum_duration_seconds THEN RAISE EXCEPTION ''مدة الحزب أقل من الحد الأدنى''; END IF;','');
 def:=regexp_replace(def,'public.get_staff_role\(auth.uid\(\)\) NOT IN\s*\(', 'coalesce(public.get_staff_role(auth.uid()),'''') NOT IN(' ,'g');
 EXECUTE def;
 END LOOP;
 SELECT pg_get_functiondef(p.oid) INTO STRICT def FROM pg_proc p JOIN pg_namespace n ON n.oid=p.pronamespace WHERE n.nspname='public' AND p.proname='himmah_manage';
 def:=replace(def,'IF tl IS NULL OR tl < 540 THEN RAISE EXCEPTION ''الحد الأدنى للحزب لا يقل عن 540 ثانية (9 دقائق)''; END IF;','IF tl IS NULL OR tl < 1 THEN RAISE EXCEPTION ''الحد الأدنى للحزب ثانية واحدة على الأقل''; END IF;');
 EXECUTE def;
END $patch$;
CREATE OR REPLACE FUNCTION public.himmah_edit_result(_attempt uuid,_mistakes integer,_melodies integer,_warnings integer,_reason text,_score numeric DEFAULT NULL) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE a public.himmah_attempts; b public.himmah_attempts; p public.himmah_participants; d public.himmah_days; n integer; BEGIN
 IF NOT public.himmah_admin() THEN RAISE EXCEPTION 'تعديل النتيجة للإدارة فقط'; END IF;
 IF _mistakes IS NULL OR _melodies IS NULL OR _warnings IS NULL OR _mistakes NOT BETWEEN 0 AND 10000 OR _melodies NOT BETWEEN 0 AND 10000 OR _warnings NOT BETWEEN 0 AND 10000 OR length(trim(coalesce(_reason,'')))<3 THEN RAISE EXCEPTION 'أدخل أعداداً صحيحة وسبب التعديل'; END IF;
 SELECT h.* INTO d FROM public.himmah_days h JOIN public.himmah_participants p ON p.day_id=h.id JOIN public.himmah_attempts a ON a.participant_id=p.id WHERE a.id=_attempt FOR SHARE OF h;
 SELECT p0.* INTO p FROM public.himmah_participants p0 JOIN public.himmah_attempts a0 ON a0.participant_id=p0.id WHERE a0.id=_attempt FOR UPDATE OF p0;
 SELECT * INTO a FROM public.himmah_attempts WHERE id=_attempt AND approved_at IS NOT NULL AND status IN ('pass','fail') FOR UPDATE;
 IF a.id IS NULL THEN RAISE EXCEPTION 'النتيجة غير موجودة'; END IF;
 IF _score IS NOT NULL AND (_score<0 OR _score>d.total_score OR _score::text IN ('NaN','Infinity','-Infinity')) THEN RAISE EXCEPTION 'الدرجة بين صفر والدرجة الكلية'; END IF;
 IF EXISTS(SELECT 1 FROM public.himmah_attempts x WHERE x.participant_id=a.participant_id AND x.hizb=a.hizb AND x.approved_at>a.approved_at) THEN RAISE EXCEPTION 'عدّل أحدث نتيجة لهذا الحزب'; END IF;
 SELECT coalesce(max(attempt_no),0)+1 INTO n FROM public.himmah_attempts WHERE participant_id=p.id AND hizb=a.hizb;
 INSERT INTO public.himmah_attempts(participant_id,reviewer_id,hizb,attempt_no,request_id,started_at,ended_at,duration_seconds,paused_seconds,mistakes,melodies,warnings,scoring,manual_score,status,approved_at) VALUES(p.id,a.reviewer_id,a.hizb,n,gen_random_uuid(),a.started_at,a.ended_at,a.duration_seconds,a.paused_seconds,_mistakes,_melodies,_warnings,a.scoring,_score,'pass',clock_timestamp()) RETURNING * INTO b;
 INSERT INTO public.himmah_audit(day_id,attempt_id,actor_id,action,previous_value,new_value) VALUES(p.day_id,b.id,auth.uid(),'correction',to_jsonb(a),to_jsonb(b)||jsonb_build_object('reason',_reason));
 RETURN to_jsonb(b); END $$;
REVOKE ALL ON FUNCTION public.himmah_edit_result(uuid,integer,integer,integer,text,numeric) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.himmah_edit_result(uuid,integer,integer,integer,text,numeric) TO authenticated,service_role;
CREATE OR REPLACE FUNCTION public.himmah_delete_result(_attempt uuid,_reason text) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE a public.himmah_attempts; p public.himmah_participants; n integer; BEGIN
 IF NOT public.himmah_admin() THEN RAISE EXCEPTION 'حذف النتيجة للإدارة فقط'; END IF;
 IF length(trim(coalesce(_reason,'')))<3 THEN RAISE EXCEPTION 'سبب الحذف مطلوب'; END IF;
 PERFORM 1 FROM public.himmah_days h JOIN public.himmah_participants p ON p.day_id=h.id JOIN public.himmah_attempts a ON a.participant_id=p.id WHERE a.id=_attempt FOR SHARE OF h;
 SELECT p0.* INTO p FROM public.himmah_participants p0 JOIN public.himmah_attempts a0 ON a0.participant_id=p0.id WHERE a0.id=_attempt FOR UPDATE OF p0;
 SELECT * INTO a FROM public.himmah_attempts WHERE id=_attempt AND approved_at IS NOT NULL FOR UPDATE;
 IF a.id IS NULL THEN RAISE EXCEPTION 'النتيجة غير موجودة'; END IF;
 IF EXISTS(SELECT 1 FROM public.himmah_attempts x WHERE x.participant_id=a.participant_id AND x.hizb=a.hizb AND x.approved_at>a.approved_at) THEN RAISE EXCEPTION 'احذف أحدث نتيجة لهذا الحزب'; END IF;
 INSERT INTO public.himmah_audit(day_id,attempt_id,actor_id,action,previous_value,new_value) SELECT p.day_id,x.id,auth.uid(),'delete_result',to_jsonb(x),jsonb_build_object('reason',_reason) FROM public.himmah_attempts x WHERE x.participant_id=p.id AND x.hizb=a.hizb AND x.approved_at IS NOT NULL;
 UPDATE public.himmah_attempts SET status='cancelled',approved_at=NULL,score=NULL WHERE participant_id=p.id AND hizb=a.hizb AND approved_at IS NOT NULL;
 GET DIAGNOSTICS n=ROW_COUNT;
 RETURN jsonb_build_object('removed',n); END $$;
REVOKE ALL ON FUNCTION public.himmah_delete_result(uuid,text) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.himmah_delete_result(uuid,text) TO authenticated,service_role;