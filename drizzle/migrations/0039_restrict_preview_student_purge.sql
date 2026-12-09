REVOKE EXECUTE ON FUNCTION public.preview_student_purge(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.preview_student_purge(uuid) TO authenticated, service_role;