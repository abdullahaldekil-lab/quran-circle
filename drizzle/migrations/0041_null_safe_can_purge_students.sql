CREATE OR REPLACE FUNCTION public.can_purge_students()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT COALESCE(public.get_staff_role(auth.uid()) IN ('manager','secretary'), false);
$function$;