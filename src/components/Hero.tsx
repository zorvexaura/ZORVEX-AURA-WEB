import { ChevronDown } from 'lucide-react';
import { siteConfig } from '@/config';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* Ambient red light orbs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/3 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-crimson/15 blur-[140px] animate-pulse-slow" />
        <div className="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-crimson/10 blur-[120px]" />
        <div className="absolute -right-32 top-0 h-96 w-96 rounded-full bg-crimson-dim/20 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 pb-24 pt-32 text-center">
        {/* Profile image */}
        <div className="reveal is-visible group relative mb-10">
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-full bg-[conic-gradient(from_0deg,rgba(224,20,46,0.6),transparent_30%,rgba(224,20,46,0.6)_60%,transparent_90%)] animate-spin-slow blur-md"
          />
          <img
            src={siteConfig.about.image}
            alt={`${siteConfig.brand} profile`}
            width={160}
            height={160}
            loading="eager"
            className="relative h-36 w-36 rounded-full border-2 border-crimson/60 object-cover object-top shadow-[0_0_50px_-10px_rgba(224,20,46,0.8)] md:h-40 md:w-40"
          />
        </div>

        <p className="reveal is-visible section-label mb-5" style={{ transitionDelay: '100ms' }}>
          {siteConfig.tagline}
        </p>

        <h1
          className="reveal is-visible font-display text-6xl font-bold leading-[1.05] tracking-tight text-white sm:text-7xl md:text-8xl"
          style={{ transitionDelay: '200ms' }}
        >
          {siteConfig.heroTitleLines[0]}
          <span className="text-crimson text-glow"> {siteConfig.heroTitleLines[1]}</span>
        </h1>

        <p
          className="reveal is-visible mt-6 font-display text-xs font-medium tracking-[0.45em] text-neutral-300 sm:text-sm"
          style={{ transitionDelay: '300ms' }}
        >
          {siteConfig.heroSubtitle}
        </p>

        <p
          className="reveal is-visible mt-3 text-base italic text-neutral-400"
          style={{ transitionDelay: '380ms' }}
        >
          {siteConfig.heroTagline}
        </p>

        <div
          className="reveal is-visible mt-12 flex flex-col items-center gap-4 sm:flex-row"
          style={{ transitionDelay: '480ms' }}
        >
          <a href="#work" className="btn-primary">
            Explore Portfolio
          </a>
          <a href="#socials" className="btn-ghost">
            Connect With Me
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-neutral-500 transition-colors hover:text-crimson"
      >
        <ChevronDown size={26} className="animate-bounce" />
      </a>
    </section>
  );
}
