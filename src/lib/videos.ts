export type Platform = 'youtube' | 'instagram';

export interface ParsedVideo {
  platform: Platform;
  videoId: string;
  /** Instagram needs the path type (p / reel / tv) for its embed URL */
  igKind?: 'p' | 'reel' | 'tv';
  url: string;
}

export interface VideoRow {
  id: string;
  platform: Platform;
  video_id: string;
  url: string;
  title: string;
  thumbnail_url: string;
  created_at: string;
}

/** Detects the platform from a pasted link and extracts the video id. */
export function parseVideoUrl(input: string): ParsedVideo | null {
  let u: URL;
  try {
    u = new URL(input.trim());
  } catch {
    return null;
  }
  const host = u.hostname.replace(/^www\.|^m\./, '');

  if (host === 'youtu.be') {
    const id = u.pathname.split('/')[1];
    return id ? { platform: 'youtube', videoId: id, url: `https://www.youtube.com/watch?v=${id}` } : null;
  }

  if (host === 'youtube.com' || host === 'music.youtube.com') {
    let id = u.searchParams.get('v');
    if (!id) {
      const m = u.pathname.match(/^\/(?:shorts|embed|live|v)\/([\w-]{6,})/);
      id = m ? m[1] : null;
    }
    return id ? { platform: 'youtube', videoId: id, url: `https://www.youtube.com/watch?v=${id}` } : null;
  }

  if (host === 'instagram.com') {
    const m = u.pathname.match(/^\/(?:[\w.]+\/)?(p|reel|reels|tv)\/([\w-]+)/);
    if (!m) return null;
    const kind = m[1] === 'reels' ? 'reel' : (m[1] as 'p' | 'reel' | 'tv');
    return {
      platform: 'instagram',
      videoId: m[2],
      igKind: kind,
      url: `https://www.instagram.com/${kind}/${m[2]}/`,
    };
  }

  return null;
}

export const youtubeThumbnail = (id: string) => `https://img.youtube.com/vi/${id}/hqdefault.jpg`;

/** Fetches the real YouTube title automatically (public oEmbed proxy with CORS). */
export async function fetchYouTubeTitle(url: string): Promise<string> {
  try {
    const res = await fetch(`https://noembed.com/embed?url=${encodeURIComponent(url)}`);
    if (!res.ok) return '';
    const data = (await res.json()) as { title?: string };
    return typeof data.title === 'string' ? data.title : '';
  } catch {
    return '';
  }
}

export const instagramEmbedUrl = (kind: string, id: string) =>
  `https://www.instagram.com/${kind}/${id}/embed/`;

/** Rebuilds the Instagram path type from a stored url. */
export function instagramKindFromUrl(url: string): string {
  const m = url.match(/instagram\.com\/(p|reel|tv)\//);
  return m ? m[1] : 'p';
}
