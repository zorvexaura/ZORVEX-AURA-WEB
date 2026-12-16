import { ArrowUpRight, Radio } from 'lucide-react';
import type { CSSProperties } from 'react';
import Reveal from '@/components/Reveal';
import { GitHubIcon, InstagramIcon, TelegramIcon, YouTubeIcon } from '@/components/icons';
import { siteConfig } from '@/config';

const ICONS: Record<string, (props: { className?: string }) => JSX.Element> = {
  youtube: YouTubeIcon,
  instagram: InstagramIcon,
  telegram: TelegramIcon,
  github: GitHubIcon,
};

const SOCIAL_META: Record<
  string,
  { number: string; descriptor: string; accent: string; glow: string }
> = {
  youtube: {
    number: '01',
    descriptor: 'VIDEO / PLAY',
    accent: '#ff3049',
    glow: 'rgba(255, 48, 73, 0.3)',
  },
  instagram: {
    number: '02',
    descriptor: 'VISUAL / LIFE',
    accent: '#ff7652',
    glow: 'rgba(255, 118, 82, 0.3)',
  },
  telegram: {
    number: '03',
    descriptor: 'COMMUNITY / LIVE',
    accent: '#54a9ff',
    glow: 'rgba(84, 169, 255, 0.28)',
  },
  github: {
    number: '04',
    descriptor: 'CODE / BUILD',
    accent: '#f2f2f2',
    glow: 'rgba(242, 242, 242, 0.2)',
  },
};

const FALLBACK_URL = '#socials';

export default function Socials() {
  return (
    <section id="socials" className="relative mx-auto max-w-7xl px-6 py-28 lg:px-10">
      <Reveal className="text-center">
        <p className="section-label mb-3">FOLLOW THE SIGNAL</p>
        <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
          SOCIAL MEDIA HUB
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-neutral-400">
          One identity. Four frequencies. Choose your channel and enter the world of ZORVEX AURA.
        </p>
        <div className="mt-7 flex items-center justify-center gap-3 font-display text-[10px] font-semibold tracking-[0.3em] text-neutral-600">
          <span className="h-px w-10 bg-crimson/50" />
          4 CHANNELS / 1 IDENTITY
          <span className="h-px w-10 bg-crimson/50" />
        </div>
      </Reveal>

      <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {siteConfig.socials.map((social, i) => {
          const Icon = ICONS[social.id];
          const meta = SOCIAL_META[social.id];
          const hasUrl = social.url.trim().length > 0;
          return (
            <li key={social.id}>
              <Reveal delay={i * 100} className="h-full">
                <a
                  href={hasUrl ? social.url : FALLBACK_URL}
                  target={hasUrl ? '_blank' : undefined}
                  rel={hasUrl ? 'noopener noreferrer' : undefined}
                  aria-label={`${social.action} — ${social.label}`}
                  className="social-card group glass glass-hover flex h-full min-h-[380px] flex-col overflow-hidden p-0"
                  style={{ '--social-accent': meta.accent, '--social-glow': meta.glow } as CSSProperties}
                >
                  <div className="social-card__flare" aria-hidden="true" />
                  <div className="relative z-10 flex h-full flex-col p-6">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] tracking-[0.3em] text-neutral-600">
                        {meta.number} / 04
                      </span>
                      <span className="flex items-center gap-2 font-display text-[9px] font-semibold tracking-[0.22em] text-neutral-500">
                        <Radio size={11} className="text-[var(--social-accent)]" />
                        ACTIVE CHANNEL
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col items-center justify-center text-center">
                      <span className="social-icon-shell relative grid h-28 w-28 place-items-center rounded-[2rem] border text-[var(--social-accent)]">
                        <span className="social-icon-ring absolute inset-2 rounded-[1.35rem] border border-current opacity-20" />
                        <Icon className="relative h-12 w-12 transition-transform duration-500 group-hover:scale-110" />
                      </span>
                      <p className="mt-6 font-display text-[10px] font-semibold tracking-[0.32em] text-[var(--social-accent)]">
                        {meta.descriptor}
                      </p>
                      <h3 className="mt-2 font-display text-lg font-bold tracking-[0.2em] text-white">
                        {social.label}
                      </h3>
                      <p className="mt-2 font-mono text-xs text-neutral-400">{social.handle}</p>
                    </div>

                    <div className="border-t border-white/10 pt-5">
                      <p className="min-h-10 text-xs leading-relaxed text-neutral-500">
                        {social.blurb}
                      </p>
                      <span className="mt-5 flex items-center justify-between font-display text-[10px] font-semibold tracking-[0.22em] text-neutral-300 transition-colors group-hover:text-white">
                        {social.action}
                        <span className="grid h-8 w-8 place-items-center rounded-full border border-white/15 transition-all duration-300 group-hover:border-[var(--social-accent)] group-hover:bg-[var(--social-accent)] group-hover:text-void">
                          <ArrowUpRight
                            size={14}
                            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </span>
                      </span>
                    </div>
                  </div>
                </a>
              </Reveal>
            </li>
          );
        })}
      </ul>

      <Reveal delay={200}>
        <p className="mt-8 text-center font-display text-[10px] font-medium tracking-[0.2em] text-neutral-600">
          FOLLOW THE SIGNAL / STAY ORIGINAL
        </p>
      </Reveal>
    </section>
  );
}
