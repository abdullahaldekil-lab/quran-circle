DO $$
DECLARE f regprocedure; d text;
BEGIN
  FOREACH f IN ARRAY ARRAY['public.preview_archive(date)'::regprocedure,'public.restore_archive(uuid)'::regprocedure,'public.run_archive(date,text,text,text[])'::regprocedure] LOOP
    d := pg_get_functiondef(f);
    d := replace(d, 'IF public.get_staff_role(auth.uid()) <> ''manager'' THEN', 'IF public.get_staff_role(auth.uid()) IS DISTINCT FROM ''manager'' THEN');
    EXECUTE d;
  END LOOP;
END $$;
REVOKE EXECUTE ON FUNCTION public.preview_archive(date) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.restore_archive(uuid) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.run_archive(date,text,text,text[]) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.purge_student_records(uuid,text[]) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.preview_archive(date), public.restore_archive(uuid), public.run_archive(date,text,text,text[]), public.purge_student_records(uuid,text[]) TO authenticated, service_role;