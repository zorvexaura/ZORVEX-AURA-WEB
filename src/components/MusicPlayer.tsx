import { useCallback, useEffect, useRef, useState } from 'react';
import { Music, Pause, Play } from 'lucide-react';
import { siteConfig } from '@/config';

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  const toggle = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      if (audio.paused) await audio.play();
      else audio.pause();
    } catch {
      setPlaying(false);
    }
  }, []);

  // Browsers block autoplay with sound, so try once now and
  // otherwise start the song on the visitor's first tap/click.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.6;

    let started = false;
    const start = () => {
      if (started) return;
      audio
        .play()
        .then(() => {
          started = true;
          cleanup();
        })
        .catch(() => {});
    };
    const events = ['pointerdown', 'keydown', 'touchstart'] as const;
    const cleanup = () => events.forEach((e) => window.removeEventListener(e, start));
    events.forEach((e) => window.addEventListener(e, start, { passive: true }));
    start();
    return cleanup;
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <audio
        ref={audioRef}
        src={siteConfig.song.url}
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? 'Pause music' : 'Play music'}
        title={siteConfig.song.title}
        className="group flex items-center gap-2.5 rounded-full border border-crimson/40 bg-void/80 py-2 pl-2 pr-4 text-white backdrop-blur-xl transition-all duration-300 hover:border-crimson hover:shadow-[0_0_24px_-4px_rgba(224,20,46,0.8)]"
      >
        <span
          className={`grid h-9 w-9 place-items-center rounded-full bg-crimson/15 text-crimson ${
            playing ? 'animate-pulse' : ''
          }`}
        >
          {playing ? <Pause size={16} /> : <Play size={16} />}
        </span>
        <span className="hidden items-center gap-1.5 font-display text-[10px] font-medium tracking-[0.2em] sm:flex">
          <Music size={12} className="text-crimson" />
          {playing ? 'NOW PLAYING' : 'PLAY SONG'}
        </span>
      </button>
    </div>
  );
}
