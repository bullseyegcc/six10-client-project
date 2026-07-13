import Image from "next/image";

import type { Dictionary } from "@/get-dictionary";

import { ScrollReveal } from "./scroll-reveal";
import { SectionSubtitle } from "./section-subtitle";

type PresenceSectionProps = {
  dictionary: Dictionary;
};

export function PresenceSection({ dictionary }: PresenceSectionProps) {
  const { presence } = dictionary;

  return (
    <section className="overflow-hidden bg-[#f8f9fa]">
      <div className="mx-auto w-full max-w-[1440px] px-6 py-20 md:px-12 md:py-28 lg:px-16 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="max-w-xl">
            <ScrollReveal>
              <SectionSubtitle label={presence.subtitle} variant="large" />
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <h2 className="mt-10 text-4xl font-medium leading-[1.15] tracking-[-0.028em] text-[#ababab] sm:text-5xl sm:leading-[1.2] lg:text-[60px] lg:leading-[74px]">
                {presence.headline.part1}
                <span className="text-[#1a2241]">{presence.headline.part2}</span>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={180}>
              <p className="mt-9 max-w-[588px] text-xl leading-8 text-[#757575] sm:text-2xl">
                {presence.description}
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal direction="right" delay={120} duration={900}>
            <div className="relative flex min-h-[360px] items-center justify-end overflow-visible lg:min-h-[560px]">
              <Image
                src="/presence/CTA-Globe.png"
                alt={presence.mapAlt}
                width={1189}
                height={902}
                className="gentle-float ml-auto h-auto w-full max-w-[860px] object-contain object-right opacity-90 lg:max-w-[980px] lg:translate-x-6"
                sizes="(max-width: 1024px) 100vw, 55vw"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
