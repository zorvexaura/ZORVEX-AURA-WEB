import Reveal from '@/components/Reveal';
import { siteConfig } from '@/config';

export default function About() {
  const { about } = siteConfig;

  return (
    <section id="about" className="relative mx-auto max-w-7xl px-6 py-28 lg:px-10">
      <Reveal>
        <p className="section-label mb-3">ABOUT</p>
        <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
          {about.title}
        </h2>
      </Reveal>

      <div className="mt-14 grid items-center gap-12 lg:grid-cols-[5fr_7fr]">
        <Reveal delay={100}>
          <div className="group relative mx-auto max-w-md">
            <div
              aria-hidden="true"
              className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-crimson/60 via-transparent to-crimson/30 opacity-60 blur-lg transition-opacity duration-500 group-hover:opacity-100"
            />
            <img
              src={about.image}
              alt={`${siteConfig.brand} portrait`}
              width={600}
              height={750}
              loading="lazy"
              className="relative rounded-3xl border border-white/10 object-cover shadow-2xl"
            />
          </div>
        </Reveal>

        <Reveal delay={200}>
          <p className="text-lg leading-relaxed text-neutral-200 sm:text-xl">
            {about.bio}
          </p>
          <p className="mt-6 leading-loose text-neutral-400">{about.bioLong}</p>

          <dl className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {about.stats.map((stat) => (
              <div key={stat.value} className="glass glass-hover p-5 text-center">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block font-display text-lg font-bold tracking-widest text-crimson">
                    {stat.value}
                  </span>
                  <span className="mt-1 block text-[11px] leading-snug text-neutral-400">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
