import type { Dictionary } from "@/get-dictionary";

import { ScrollReveal } from "./scroll-reveal";
import { SectionSubtitle } from "./section-subtitle";

type AboutSectionProps = {
  dictionary: Dictionary;
};

export function AboutSection({ dictionary }: AboutSectionProps) {
  const { about } = dictionary;

  return (
    <section id="about" className="bg-[#F8F9FA]">
      <div className="mx-auto w-full max-w-[1440px] px-6 py-20 md:px-12 md:py-28 lg:px-16 lg:py-32">
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-24">
          <ScrollReveal>
            <SectionSubtitle label={about.subtitle} variant="large" />
          </ScrollReveal>

          <ScrollReveal delay={120}>
            <p className="max-w-3xl text-2xl font-light leading-[1.45] text-[#1a2241] sm:text-3xl lg:text-[2.2rem] lg:leading-[1.5]">
              {about.description}
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
