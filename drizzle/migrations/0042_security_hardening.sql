-- Security hardening migration:
-- 1. Remove legacy Himmah v1 RPCs (bypassed reopening guard, advisory lock, and melody scoring).
-- 2. Fix cross-guardian IDOR and unlinked/unapproved checks in guardian_trip_ids.
-- 3. Restrict irreversible bulk student purge helper to active managers only.
-- 4. Prevent external Himmah reviewers from bulk-clearing attendance and log staff actor_name.
-- 5. Restrict notify_guardian_edit to active managers/secretaries.
-- 6. Pin search_path on mem_* helper functions.
-- 7. Enforce positive amount constraint on new/updated financial_transactions.

-- 1. Drop legacy Himmah v1 RPCs
DO $$
BEGIN
  IF to_regprocedure('public.himmah_attempt(text,uuid,uuid,integer,uuid,uuid,integer,integer,text)') IS NOT NULL THEN
    REVOKE ALL ON FUNCTION public.himmah_attempt(text,uuid,uuid,integer,uuid,uuid,integer,integer,text) FROM PUBLIC, anon, authenticated;
    DROP FUNCTION public.himmah_attempt(text,uuid,uuid,integer,uuid,uuid,integer,integer,text);
  END IF;
  IF to_regprocedure('public.himmah_correct(uuid,integer,integer,text)') IS NOT NULL THEN
    REVOKE ALL ON FUNCTION public.himmah_correct(uuid,integer,integer,text) FROM PUBLIC, anon, authenticated;
    DROP FUNCTION public.himmah_correct(uuid,integer,integer,text);
  END IF;
END $$;

-- 2. Fix guardian_trip_ids IDOR & require active link + approved guardian
CREATE OR REPLACE FUNCTION public.guardian_trip_ids(_uid uuid)
RETURNS SETOF uuid
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT DISTINCT th.trip_id
  FROM public.trip_halaqat th
  JOIN public.students s ON s.halaqa_id = th.halaqa_id
  JOIN public.guardian_students gs ON gs.student_id = s.id AND gs.active = true
  JOIN public.guardian_profiles gp ON gp.id = gs.guardian_id AND gp.approval_status = 'approved'
  WHERE gs.guardian_id = auth.uid()
    AND _uid = auth.uid()
$$;
REVOKE EXECUTE ON FUNCTION public.guardian_trip_ids(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.guardian_trip_ids(uuid) TO authenticated;

-- 3. Restrict irreversible purge capability to active managers only
CREATE OR REPLACE FUNCTION public.can_purge_students()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = auth.uid()
      AND active = true
      AND role = 'manager'
  );
$$;
REVOKE ALL ON FUNCTION public.can_purge_students() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.can_purge_students() TO authenticated, service_role;

-- 4. Harden himmah_attendance_bulk: block external reviewers from clearing attendance & populate staff actor_name
CREATE OR REPLACE FUNCTION public.himmah_attendance_bulk(
  _day uuid,
  _participant_ids uuid[],
  _present boolean,
  _token text DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  rid uuid;
  actor_name text;
  changed integer := 0;
BEGIN
  IF _token IS NOT NULL THEN
    rid := public.himmah_code_reviewer(_day, _token);
    IF rid IS NULL THEN
      RAISE EXCEPTION 'الكود غير صحيح أو انتهت صلاحيته';
    END IF;
    IF NOT _present THEN
      RAISE EXCEPTION 'إلغاء التحضير الجماعي متاح للموظفين فقط';
    END IF;
    SELECT full_name INTO actor_name FROM public.himmah_reviewers WHERE id = rid;
  ELSE
    IF NOT public.is_staff(auth.uid())
       OR public.get_staff_role(auth.uid()) IS NULL
       OR public.get_staff_role(auth.uid()) NOT IN ('manager', 'teacher', 'assistant_teacher') THEN
      RAISE EXCEPTION 'غير مصرح بالتحضير';
    END IF;
    SELECT full_name INTO actor_name FROM public.profiles WHERE id = auth.uid();
  END IF;

  IF EXISTS (
    SELECT 1
    FROM unnest(coalesce(_participant_ids, '{}')) AS ids(participant_id)
    LEFT JOIN public.himmah_participants p
      ON p.id = ids.participant_id AND p.day_id = _day
    WHERE p.id IS NULL
       OR (_token IS NULL AND NOT public.himmah_view_halaqa(p.halaqa_id))
  ) THEN
    RAISE EXCEPTION 'أحد الطلاب خارج نطاقك';
  END IF;

  UPDATE public.himmah_participants
     SET present = _present,
         attended_at = CASE WHEN _present THEN clock_timestamp() ELSE NULL END,
         attended_by_name = CASE WHEN _present THEN actor_name ELSE NULL END
   WHERE day_id = _day
     AND id = ANY(coalesce(_participant_ids, '{}'));
  GET DIAGNOSTICS changed = ROW_COUNT;

  INSERT INTO public.himmah_audit(day_id, actor_id, action, new_value)
  VALUES (
    _day,
    coalesce(auth.uid(), rid),
    'attendance_bulk',
    jsonb_build_object(
      'participant_ids', to_jsonb(_participant_ids),
      'present', _present,
      'attended_by_name', actor_name,
      'changed', changed
    )
  );

  RETURN jsonb_build_object(
    'changed', changed,
    'present', _present,
    'attended_at', clock_timestamp(),
    'attended_by_name', actor_name
  );
END $$;

-- 5. Restrict guardian-edit notifications to active managers/secretaries only
CREATE OR REPLACE FUNCTION public.notify_guardian_edit()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE sname text;
BEGIN
  SELECT full_name INTO sname FROM public.students WHERE id = NEW.student_id;
  INSERT INTO public.notifications(user_id, title, body, channel, status, meta_data)
  SELECT p.id,
         'تعديل بيانات من ولي الأمر',
         'قام ولي أمر الطالب ' || coalesce(sname, '') || ' بتعديل بياناته',
         'inApp',
         'sent',
         jsonb_build_object('link', '/students/' || NEW.student_id, 'student_id', NEW.student_id)
  FROM public.profiles p
  WHERE p.role IN ('manager', 'secretary')
    AND p.active = true;
  RETURN NEW;
END $$;

-- 6. Pin search_path on mem_* helper functions if present
DO $$
DECLARE fn regprocedure;
BEGIN
  FOR fn IN
    SELECT p.oid::regprocedure
    FROM pg_proc p
    JOIN pg_namespace n ON n.oid = p.pronamespace
    WHERE n.nspname = 'public'
      AND p.proname IN ('mem_surah_starts', 'mem_page_starts', 'mem_hizb_starts', 'mem_page')
  LOOP
    EXECUTE format('ALTER FUNCTION %s SET search_path = public', fn);
  END LOOP;
END $$;

-- 7. Enforce positive financial transaction amounts for all new/updated rows
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.tables
    WHERE table_schema = 'public' AND table_name = 'financial_transactions'
  ) THEN
    IF NOT EXISTS (
      SELECT 1 FROM pg_constraint
      WHERE conname = 'financial_transactions_amount_positive_chk'
        AND conrelid = 'public.financial_transactions'::regclass
    ) THEN
      ALTER TABLE public.financial_transactions
        ADD CONSTRAINT financial_transactions_amount_positive_chk
        CHECK (amount > 0) NOT VALID;
    END IF;
  END IF;
END $$;
