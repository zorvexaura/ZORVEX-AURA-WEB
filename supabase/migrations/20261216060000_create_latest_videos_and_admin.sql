/*
# Latest videos + admin-only publishing

1. Purpose
- Let the site owner (admin) add YouTube / Instagram links that appear in the "Latest Videos" section.

2. New table `public.latest_videos`
- platform ('youtube' | 'instagram'), video_id, url, title, thumbnail_url, created_at

3. Security
- RLS enabled.
- Everyone (anon + authenticated) can read.
- Only the signed-in admin (verified e-mail below) can insert / update / delete.
- Admin account: create it in Supabase Dashboard > Authentication > Users (Add user, auto-confirm),
  then turn OFF "Allow new users to sign up" so nobody else can register.
*/

CREATE OR REPLACE FUNCTION public.is_site_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SET search_path = public
AS $$
  SELECT COALESCE(auth.jwt() ->> 'email', '') = 'd89862403@gmail.com';
$$;

CREATE TABLE IF NOT EXISTS public.latest_videos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  platform text NOT NULL CHECK (platform IN ('youtube', 'instagram')),
  video_id text NOT NULL,
  url text NOT NULL,
  title text NOT NULL DEFAULT '',
  thumbnail_url text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (platform, video_id)
);

ALTER TABLE public.latest_videos ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "latest_videos_public_read" ON public.latest_videos;
CREATE POLICY "latest_videos_public_read"
ON public.latest_videos FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "latest_videos_admin_insert" ON public.latest_videos;
CREATE POLICY "latest_videos_admin_insert"
ON public.latest_videos FOR INSERT
TO authenticated
WITH CHECK (public.is_site_admin());

DROP POLICY IF EXISTS "latest_videos_admin_update" ON public.latest_videos;
CREATE POLICY "latest_videos_admin_update"
ON public.latest_videos FOR UPDATE
TO authenticated
USING (public.is_site_admin())
WITH CHECK (public.is_site_admin());

DROP POLICY IF EXISTS "latest_videos_admin_delete" ON public.latest_videos;
CREATE POLICY "latest_videos_admin_delete"
ON public.latest_videos FOR DELETE
TO authenticated
USING (public.is_site_admin());
