import Reveal from '@/components/Reveal';
import { siteConfig } from '@/config';

export default function Gallery() {
  return (
    <section id="gallery" className="relative mx-auto max-w-7xl px-6 py-28 lg:px-10">
      <Reveal>
        <p className="section-label mb-3">VISUAL ARCHIVE</p>
        <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
          CREATOR GALLERY
        </h2>
      </Reveal>

      <div className="mt-14 columns-2 gap-4 space-y-4 md:columns-3 lg:columns-4">
        {siteConfig.gallery.map((item, i) => (
          <Reveal key={item.src} delay={(i % 4) * 80}>
            <figure className="group relative overflow-hidden rounded-xl border border-white/10">
              <img
                src={item.src}
                alt={item.alt}
                width={940}
                height={700}
                loading="lazy"
                className="w-full object-cover transition-all duration-700 ease-out group-hover:scale-105"
              />
              <figcaption
                aria-hidden="true"
                className="absolute inset-0 flex items-end bg-gradient-to-t from-void/90 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              >
                <span className="font-display text-[10px] font-semibold tracking-[0.25em] text-crimson-soft">
                  {item.alt}
                </span>
              </figcaption>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-crimson/0 transition-all duration-500 group-hover:ring-crimson/60"
              />
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
