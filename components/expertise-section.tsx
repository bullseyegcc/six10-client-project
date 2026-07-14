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
const STACK_STEP_REM = 1.5;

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
      className="sticky"
      style={{
        top: `calc(${STACK_TOP_REM}rem + ${index * STACK_STEP_REM}rem)`,
        zIndex: index + 1,
      }}
    >
      <article
        className={`border-b border-[#1a2241] bg-white py-10 transition-shadow duration-300 lg:py-12 ${
          index === total - 1 ? "shadow-none" : ""
        }`}
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,280px)_minmax(0,1fr)] lg:gap-10">
          <div className="relative pt-16 lg:pt-20">
            <span
              aria-hidden
              className="absolute left-0 top-16 h-[21px] w-[18px] bg-[#1a2241] transition-transform duration-500 ease-out lg:top-18"
            />
            <h3 className="max-w-[265px] pl-[18px] text-[32px] font-normal capitalize leading-[1.1] tracking-[-0.01em] text-black sm:text-[38px] sm:leading-[42px] lg:pl-[30px]">
              {title}
            </h3>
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
                className={`h-full w-full object-contain object-center transition-transform duration-500 ease-out hover:scale-[1.03] ${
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
      <div className="mx-auto w-full max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="lg:grid lg:grid-cols-[minmax(0,367px)_minmax(0,1fr)] lg:gap-16 xl:gap-24">
          <div className="flex flex-col justify-between gap-12 py-16 lg:sticky lg:top-24 lg:min-h-[calc(100vh-6rem)] lg:self-start lg:py-32">
            <div className="flex flex-col gap-10 lg:gap-12">
              <ScrollReveal>
                <SectionSubtitle label={expertise.subtitle} variant="large" />
              </ScrollReveal>

              <ScrollReveal delay={100}>
                <h2 className="text-5xl font-medium leading-[1.15] tracking-[-0.028em] text-[#1a2241] sm:text-6xl sm:leading-[74px]">
                  {expertise.headline.part1}
                  <span className="text-[#ababab]">
                    {expertise.headline.part2}
                  </span>
                </h2>
              </ScrollReveal>
            </div>

            <ScrollReveal delay={180}>
              <CtaLink href="#contact" variant="dark">
                {expertise.cta}
              </CtaLink>
            </ScrollReveal>
          </div>

          <div className="pb-16 lg:pb-32 lg:pt-32">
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
            <div aria-hidden className="h-[30vh] min-h-[12rem] lg:h-[40vh]" />
          </div>
        </div>
      </div>
    </section>
  );
}
