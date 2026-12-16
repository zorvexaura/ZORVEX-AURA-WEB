import { useEffect, useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { InstagramIcon, YouTubeIcon } from '@/components/icons';
import { supabase } from '@/lib/supabase';
import { instagramEmbedUrl, instagramKindFromUrl, type VideoRow } from '@/lib/videos';

function YouTubeCard({ video }: { video: VideoRow }) {
  const [playing, setPlaying] = useState(false);
  return (
    <article className="group glass glass-hover h-full overflow-hidden">
      <div className="relative aspect-video overflow-hidden bg-black">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.video_id}?autoplay=1&rel=0`}
            title={video.title || 'YouTube video'}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play ${video.title || 'video'}`}
            className="absolute inset-0 h-full w-full"
          >
            <img
              src={video.thumbnail_url}
              alt={video.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-void/80 via-transparent to-transparent" />
            <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-crimson text-white shadow-[0_0_40px_-4px_rgba(224,20,46,0.9)] transition-transform duration-300 group-hover:scale-110">
              <Play size={26} fill="currentColor" />
            </span>
            <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-void/70 px-3 py-1 font-display text-[10px] font-semibold tracking-[0.25em] text-white backdrop-blur-md">
              <YouTubeIcon className="h-3.5 w-3.5" /> YOUTUBE
            </span>
          </button>
        )}
      </div>
      <div className="p-5">
        <h3 className="line-clamp-2 font-display text-base font-bold leading-snug text-white">
          {video.title || 'Latest video'}
        </h3>
        <a
          href={video.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1.5 font-display text-[10px] font-semibold tracking-[0.22em] text-crimson hover:text-white"
        >
          WATCH ON YOUTUBE <ArrowUpRight size={13} />
        </a>
      </div>
    </article>
  );
}

function InstagramCard({ video }: { video: VideoRow }) {
  const kind = instagramKindFromUrl(video.url);
  return (
    <article className="glass glass-hover h-full overflow-hidden">
      <div className="flex items-center gap-2 px-5 pt-4 font-display text-[10px] font-semibold tracking-[0.25em] text-white">
        <InstagramIcon className="h-4 w-4" /> INSTAGRAM
      </div>
      {video.title && (
        <h3 className="line-clamp-2 px-5 pt-3 font-display text-base font-bold leading-snug text-white">
          {video.title}
        </h3>
      )}
      <iframe
        src={instagramEmbedUrl(kind, video.video_id)}
        title={video.title || 'Instagram post'}
        loading="lazy"
        scrolling="no"
        allowTransparency
        className="mt-3 block h-[560px] w-full border-0 bg-white"
      />
      <div className="p-5">
        <a
          href={video.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-display text-[10px] font-semibold tracking-[0.22em] text-crimson hover:text-white"
        >
          OPEN ON INSTAGRAM <ArrowUpRight size={13} />
        </a>
      </div>
    </article>
  );
}

export default function LatestVideos() {
  const [videos, setVideos] = useState<VideoRow[] | null>(null);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const { data, error } = await supabase
          .from('latest_videos')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(9);
        if (active) setVideos(error || !data ? [] : (data as VideoRow[]));
      } catch {
        if (active) setVideos([]);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="videos" className="relative mx-auto max-w-7xl px-6 py-28 lg:px-10">
      <Reveal>
        <p className="section-label mb-3">FRESH DROPS</p>
        <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
          LATEST VIDEOS
        </h2>
      </Reveal>

      {videos === null ? (
        <p className="mt-14 text-sm text-neutral-500">Loading…</p>
      ) : videos.length === 0 ? (
        <div className="glass mt-14 p-10 text-center text-neutral-400">
          New videos are coming soon. Stay tuned.
        </div>
      ) : (
        <div className="mt-14 grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((video, i) => (
            <Reveal key={video.id} delay={(i % 3) * 100}>
              {video.platform === 'youtube' ? (
                <YouTubeCard video={video} />
              ) : (
                <InstagramCard video={video} />
              )}
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
