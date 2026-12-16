import { ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { siteConfig } from '@/config';

export default function Work() {
  return (
    <section id="work" className="relative mx-auto max-w-7xl px-6 py-28 lg:px-10">
      <Reveal>
        <p className="section-label mb-3">PORTFOLIO</p>
        <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
          MY WORK
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {siteConfig.projects.map((project, i) => (
          <Reveal
            key={project.title}
            delay={(i % 3) * 100}
            className={i === 0 ? 'sm:col-span-2 lg:col-span-2' : ''}
          >
            <article className="group glass glass-hover h-full overflow-hidden">
              <div className="relative aspect-[16/9] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  width={940}
                  height={529}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-void via-void/30 to-transparent"
                />
                <span className="absolute left-4 top-4 rounded-full border border-crimson/40 bg-void/70 px-3 py-1 font-display text-[10px] font-semibold tracking-[0.25em] text-crimson backdrop-blur-md">
                  {project.tag}
                </span>
              </div>
              <div className="p-7">
                <h3 className="flex items-center justify-between gap-3 font-display text-xl font-bold text-white">
                  {project.title}
                  <ArrowUpRight
                    size={20}
                    className="shrink-0 text-crimson opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
                  />
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-400">
                  {project.description}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
