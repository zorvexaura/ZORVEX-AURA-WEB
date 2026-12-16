/*
# Add a safe visitor-count read function

1. Purpose
- Let the public website display the current visitor total on every page load.
- Keep the existing once-per-session increment behavior in the frontend.

2. New Database Function
- `public.get_visitor_count()` returns the current `main` visitor total.
- It accepts no caller-controlled table identifier or count value.
- It uses a fixed `search_path` and runs with the protected function owner context.

3. Security
- Direct access to `public.site_metrics` remains revoked for `anon` and `authenticated`.
- The read function is the only public read path and returns only the aggregate count.
- Execute permission is granted only to the website roles `anon` and `authenticated`.

4. Important Notes
- This migration does not change or reset the stored visitor total.
- The increment function remains the only public write path.
*/

CREATE OR REPLACE FUNCTION public.get_visitor_count()
RETURNS bigint
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE(
    (SELECT visit_count FROM public.site_metrics WHERE id = 'main'),
    0
  );
$$;

REVOKE ALL ON FUNCTION public.get_visitor_count() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_visitor_count() TO anon, authenticated;
