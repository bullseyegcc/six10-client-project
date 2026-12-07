import type { CSSProperties } from "react";

import type { Dictionary } from "@/get-dictionary";

import { CtaLink } from "./cta-link";
import { ScrollReveal } from "./scroll-reveal";
import { SectionSubtitle } from "./section-subtitle";

const EXPERTISE_IMAGES = [
  "/expertise/strategic-advisory.gif",
  "/expertise/resilience.gif",
  "/expertise/project-partner.gif",
  "/expertise/strategic-projects.gif",
  "/expertise/principal-investment.gif",
] as const;

const GREY_BG_BLEND_IMAGES = new Set<string>(["/expertise/resilience.gif"]);

const STACK_TOP_REM = 6;
const STACK_STEP_REM = 0;

type ExpertiseItemProps = {
  title: string;
  description: string;
  imageSrc: string;
  index: number;
  total: number;
};

function ExpertiseItem({
  title,
  description,
  imageSrc,
  index,
  total,
}: ExpertiseItemProps) {
  return (
    <div
      className="relative top-auto lg:sticky lg:[top:var(--expertise-stack-top)]"
      style={
        {
          zIndex: index + 1,
          "--expertise-stack-top": `calc(${STACK_TOP_REM}rem + ${index * STACK_STEP_REM}rem)`,
        } as CSSProperties
      }
    >
      <article
        className={`border-b border-[#1a2241] bg-white pb-10 sm:py-10 lg:py-12 lg:transition-shadow lg:duration-300 ${
          index === total - 1 ? "shadow-none" : ""
        }`}
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,280px)_minmax(0,1fr)] lg:gap-10 pt-8">
          <div className="relative pt-2 sm:pt-16 lg:pt-[66.5px]">
            <div className="flex items-start gap-3 sm:block">
              <span
                aria-hidden
                className="mt-[calc((1lh-24px)/2)] h-6 w-[5px] shrink-0 bg-[#1a2241] text-[26px] leading-[1.1] sm:absolute sm:left-0 sm:top-16 sm:mt-0 sm:h-[21px] sm:w-[18px] lg:top-[58.5px]"
              />
              <h3 className="max-w-full flex-1 text-[26px] font-normal capitalize leading-[1.1] tracking-[-0.01em] text-black sm:max-w-[265px] sm:pl-[18px] sm:text-[38px] sm:leading-[42px] lg:pl-[30px]">
                {title}
              </h3>
            </div>
          </div>

          <div className="flex flex-col items-end">
            <div
              className={`mb-6 flex h-[200px] w-full max-w-[416px] items-center justify-end sm:h-[240px] ${
                GREY_BG_BLEND_IMAGES.has(imageSrc) ? "isolate bg-white" : ""
              }`}
            >
              <img
                src={imageSrc}
                alt=""
                aria-hidden
                className={`h-full w-full object-contain object-center lg:transition-transform lg:duration-500 lg:ease-out lg:hover:scale-[1.03] ${
                  GREY_BG_BLEND_IMAGES.has(imageSrc)
                    ? "mix-blend-hard-light"
                    : ""
                } ${imageSrc.includes("strategic-advisory.gif") ? "mr-7" : ""}`}
              />
            </div>
            <p className="max-w-[416px] text-lg leading-7 text-[#666] sm:text-xl">
              {description}
            </p>
          </div>
        </div>
      </article>
    </div>
  );
}

type ExpertiseSectionProps = {
  dictionary: Dictionary;
};

export function ExpertiseSection({ dictionary }: ExpertiseSectionProps) {
  const { expertise } = dictionary;

  return (
    <section id="expertise" className="bg-white">
      <div className="mx-auto w-full max-w-[1440px] px-6 py-12 lg:py-0 md:px-12 lg:px-16">
        <div className="lg:grid lg:grid-cols-[minmax(0,367px)_minmax(0,1fr)] lg:gap-16 xl:gap-24">
          <div className="flex flex-col gap-6 pb-0 lg:sticky lg:top-24 lg:min-h-[calc(100vh-6rem)] lg:justify-between lg:gap-12 lg:self-start lg:pt-32 lg:pb-16">
            <div className="flex flex-col gap-4 lg:gap-12">
              <ScrollReveal disableBelow="lg">
                <SectionSubtitle label={expertise.subtitle} variant="large" />
              </ScrollReveal>

              <ScrollReveal delay={100} disableBelow="lg">
                <h2 className="text-5xl font-medium leading-[1.15] tracking-[-0.028em] text-[#1a2241] sm:text-6xl sm:leading-[74px]">
                  {expertise.headline.part1}
                  <span className="text-[#ababab]">
                    {expertise.headline.part2}
                  </span>
                </h2>
              </ScrollReveal>
            </div>

            <ScrollReveal delay={180} className="hidden lg:block">
              <CtaLink href="#contact" variant="dark">
                {expertise.cta}
              </CtaLink>
            </ScrollReveal>
          </div>

          <div className="pb-16 lg:pb-32">
            {expertise.items.map((item, index) => (
              <ExpertiseItem
                key={item.title}
                title={item.title}
                description={item.description}
                imageSrc={EXPERTISE_IMAGES[index]}
                index={index}
                total={expertise.items.length}
              />
            ))}

            <div
              aria-hidden
              className="hidden h-[30vh] min-h-[12rem] lg:block lg:h-[40vh]"
            />
          </div>
          <ScrollReveal
            delay={80}
            disableBelow="lg"
            className="flex justify-center lg:hidden"
          >
            <CtaLink
              href="#contact"
              variant="dark"
              className="w-full max-w-sm justify-center"
            >
              {expertise.cta}
            </CtaLink>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
