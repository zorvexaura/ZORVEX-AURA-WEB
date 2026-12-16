import { GitHubIcon, InstagramIcon, TelegramIcon, YouTubeIcon } from '@/components/icons';
import VisitorCounter from '@/components/VisitorCounter';
import { siteConfig } from '@/config';

const FOOTER_ICONS: Record<string, (props: { className?: string }) => JSX.Element> = {
  youtube: YouTubeIcon,
  instagram: InstagramIcon,
  telegram: TelegramIcon,
  github: GitHubIcon,
};

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-carbon/60">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
        <div className="flex flex-col items-center gap-8 text-center">
          <a href="#home" className="flex items-center gap-2.5" aria-label="Back to top">
            <img
              src={siteConfig.brandImage}
              alt=""
              width={36}
              height={36}
              className="h-9 w-9 rounded-lg border border-white/15 object-cover"
            />
            <span className="font-display text-base font-bold tracking-[0.25em] text-white">
              ZORVEX<span className="text-crimson">AURA</span>
            </span>
          </a>

          <p className="text-sm italic text-neutral-400">{siteConfig.footer.quote}</p>

          <nav aria-label="Social media links">
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
              {siteConfig.socials.map((social) => {
                const Icon = FOOTER_ICONS[social.id];
                const hasUrl = social.url.trim().length > 0;
                return (
                  <li key={social.id}>
                    <a
                      href={hasUrl ? social.url : '#socials'}
                      target={hasUrl ? '_blank' : undefined}
                      rel={hasUrl ? 'noopener noreferrer' : undefined}
                      className="inline-flex items-center gap-2 font-display text-[11px] font-medium tracking-[0.2em] text-neutral-400 transition-colors hover:text-crimson"
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {social.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <VisitorCounter />
          <p className="text-xs text-neutral-600">
            {siteConfig.footer.copyright} <a href="#admin" className="ml-2 opacity-40 hover:opacity-100">Admin</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
