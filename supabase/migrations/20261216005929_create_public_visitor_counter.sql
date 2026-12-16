/*
# Create a secure public visitor counter

1. Purpose
- Add one durable counter for the public ZORVEX AURA portfolio.
- Each successful page visit asks the database to increment the counter atomically.
- The website receives the updated total from the database and displays it.

2. New Tables
- `public.site_metrics`
- `id` (text, primary key): stable metric identifier; the website uses `main`.
- `visit_count` (bigint): total visitor count, never below zero.
- `updated_at` (timestamptz): last time the counter changed.

3. Database Function
- `public.increment_visitor_count()` atomically increments the `main` metric and returns the new total.
- The function uses a fixed `search_path` and is the only public write path.

4. Security
- Row Level Security is enabled on `public.site_metrics`.
- Four explicit deny-by-default policies prevent direct anonymous or authenticated table reads and writes.
- Direct table privileges are revoked from `anon` and `authenticated`.
- Only the public increment function is executable by `anon` and `authenticated`.
- The function does not accept a caller-supplied count or row identifier.

5. Important Notes
- This is a shared public metric and does not require sign-in.
- The seed row is inserted only when missing, so re-running this migration does not reset the count.
- The frontend may fail gracefully and hide the counter if the database is temporarily unavailable.
*/

CREATE TABLE IF NOT EXISTS public.site_metrics (
  id text PRIMARY KEY,
  visit_count bigint NOT NULL DEFAULT 0 CHECK (visit_count >= 0),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.site_metrics ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.site_metrics FROM anon, authenticated;

DROP POLICY IF EXISTS "site_metrics_deny_select" ON public.site_metrics;
CREATE POLICY "site_metrics_deny_select"
ON public.site_metrics FOR SELECT
TO anon, authenticated
USING (false);

DROP POLICY IF EXISTS "site_metrics_deny_insert" ON public.site_metrics;
CREATE POLICY "site_metrics_deny_insert"
ON public.site_metrics FOR INSERT
TO anon, authenticated
WITH CHECK (false);

DROP POLICY IF EXISTS "site_metrics_deny_update" ON public.site_metrics;
CREATE POLICY "site_metrics_deny_update"
ON public.site_metrics FOR UPDATE
TO anon, authenticated
USING (false)
WITH CHECK (false);

DROP POLICY IF EXISTS "site_metrics_deny_delete" ON public.site_metrics;
CREATE POLICY "site_metrics_deny_delete"
ON public.site_metrics FOR DELETE
TO anon, authenticated
USING (false);

INSERT INTO public.site_metrics (id, visit_count)
VALUES ('main', 0)
ON CONFLICT (id) DO NOTHING;

CREATE OR REPLACE FUNCTION public.increment_visitor_count()
RETURNS bigint
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  current_count bigint;
BEGIN
  INSERT INTO public.site_metrics (id, visit_count, updated_at)
  VALUES ('main', 1, now())
  ON CONFLICT (id)
  DO UPDATE SET
    visit_count = site_metrics.visit_count + 1,
    updated_at = now()
  RETURNING visit_count INTO current_count;

  RETURN current_count;
END;
$$;

REVOKE ALL ON FUNCTION public.increment_visitor_count() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.increment_visitor_count() TO anon, authenticated;
