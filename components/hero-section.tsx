import type { Dictionary } from "@/get-dictionary";

import { SiteHeader } from "./site-header";

type HeroSectionProps = {
  dictionary: Dictionary;
};

export function HeroSection({ dictionary }: HeroSectionProps) {
  const { common, hero } = dictionary;

  return (
    <section className="relative min-h-screen overflow-hidden bg-black">
      <div className="pointer-events-none absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-120 right-0 h-[65vh] w-[85vw] object-cover object-right-bottom opacity-200 sm:h-[70vh] sm:w-[70vw] lg:h-[80vh] lg:w-[55vw] lg:scale-200 lg:left-[70%] saturate-[0%]"
          aria-hidden
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1428] via-[#0a1428]/85 to-[#0a1428]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1428]/60 via-transparent to-[#0a1428]/30" />
      </div>

      <SiteHeader logoAlt={common.logoAlt} menuLabel={common.menuLabel} />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1440px] flex-col justify-end px-6 pb-16 pt-32 md:px-12 lg:px-16 lg:pb-24">
        <div className="grid items-end gap-12 lg:grid-cols-2 lg:gap-16">
          <h1 className="max-w-2xl text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            <span className="text-white">{hero.headline.part1}</span>{" "}
            <span className="text-[#8b9bb4]">{hero.headline.part2}</span>{" "}
            <span className="text-[#8b9bb4]">{hero.headline.part3}</span>
          </h1>

          <div className="flex max-w-md flex-col items-start gap-8 lg:ml-auto lg:pb-4">
            <p className="text-sm leading-relaxed text-white/90 sm:text-base">
              {hero.description}
            </p>

            <a
              href="#contact"
              className="inline-flex items-center gap-3 bg-white px-6 py-3 text-xs font-semibold tracking-[0.2em] text-[#0a1428] transition-opacity hover:opacity-90 sm:text-sm"
            >
              {hero.cta}
              <span aria-hidden className="text-base leading-none">
                →
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
