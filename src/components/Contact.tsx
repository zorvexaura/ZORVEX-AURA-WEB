import { Mail } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { GitHubIcon, InstagramIcon, TelegramIcon, YouTubeIcon } from '@/components/icons';
import { siteConfig } from '@/config';

const CONTACT_ICONS: Record<string, (props: { className?: string }) => JSX.Element> = {
  youtube: YouTubeIcon,
  instagram: InstagramIcon,
  telegram: TelegramIcon,
  github: GitHubIcon,
};

export default function Contact() {
  const emailHref = `mailto:${siteConfig.email}`;

  return (
    <section id="contact" className="relative mx-auto max-w-4xl px-6 py-28 lg:px-10">
      <Reveal className="text-center">
        <p className="section-label mb-3">GET IN TOUCH</p>
        <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
          LET&apos;S CONNECT
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-neutral-400">
          Collaborations, projects, or just to say hello — the inbox is always open.
        </p>
      </Reveal>

      <Reveal delay={150}>
        <div className="glass mt-12 p-8 text-center sm:p-12">
          <a
            href={emailHref}
            className="group inline-flex items-center gap-3 font-display text-lg font-semibold text-white transition-colors hover:text-crimson sm:text-2xl"
          >
            <span className="grid h-12 w-12 place-items-center rounded-full border border-crimson/30 bg-crimson/10 text-crimson transition-all duration-300 group-hover:shadow-[0_0_24px_-4px_rgba(224,20,46,0.8)]">
              <Mail size={20} />
            </span>
            {siteConfig.email}
          </a>

          <div className="mt-10 flex items-center justify-center gap-4">
            {siteConfig.socials.map((social) => {
              const Icon = CONTACT_ICONS[social.id];
              const hasUrl = social.url.trim().length > 0;
              return (
                <a
                  key={social.id}
                  href={hasUrl ? social.url : '#socials'}
                  target={hasUrl ? '_blank' : undefined}
                  rel={hasUrl ? 'noopener noreferrer' : undefined}
                  aria-label={`${social.label} — ${social.action}`}
                  className="grid h-12 w-12 place-items-center rounded-full border border-white/10 text-neutral-400 transition-all duration-300 hover:-translate-y-1 hover:border-crimson/60 hover:text-crimson hover:shadow-[0_0_24px_-6px_rgba(224,20,46,0.7)]"
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
