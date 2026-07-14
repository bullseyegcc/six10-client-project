import Image from "next/image";

import type { Dictionary } from "@/get-dictionary";

import { ScrollReveal } from "./scroll-reveal";
import { SectionSubtitle } from "./section-subtitle";

const FOCUS_ICONS = [
  "/focus/resilience.svg",
  "/focus/infrastructure.svg",
  "/focus/real-assets.svg",
  "/focus/industrial.svg",
  "/focus/future-tech.svg",
  "/focus/sustainable.svg",
  "/focus/value-chains.svg",
  "/focus/partnerships.svg",
] as const;

type FocusItemProps = {
  title: string;
  number: string;
  iconSrc: string;
  index: number;
  isLast?: boolean;
};

function FocusItem({
  title,
  number,
  iconSrc,
  index,
  isLast = false,
}: FocusItemProps) {
  return (
    <ScrollReveal
      as="li"
      delay={index * 60}
      direction="left"
      className="group flex min-h-[100px] cursor-pointer items-center gap-6 border-b border-[#e2e2e2] px-6 py-6 transition-all duration-300 ease-out hover:bg-[#1a2241] sm:min-h-[140px] sm:gap-8 sm:px-10"
    >
      <Image
        src={iconSrc}
        alt=""
        width={60}
        height={60}
        aria-hidden
        className={`h-[60px] w-[60px] shrink-0 transition-all duration-300 ease-out group-hover:scale-110 ${
          isLast ? "" : "group-hover:brightness-0 group-hover:invert"
        }`}
      />
      <p className="flex-1 text-xl font-light leading-tight tracking-[-0.01em] text-[#1A2241] transition-all duration-300 ease-out group-hover:translate-x-1 group-hover:text-white sm:text-[28px] sm:leading-[42px]">
        {title}
      </p>
      <span className="shrink-0 text-base text-black/20 transition-all duration-300 ease-out group-hover:translate-x-1 group-hover:text-white/50">
        {number}
      </span>
    </ScrollReveal>
  );
}

type FocusSectionProps = {
  dictionary: Dictionary;
};

export function FocusSection({ dictionary }: FocusSectionProps) {
  const { focus } = dictionary;

  return (
    <section id="focus" className="bg-white">
      <div className="mx-auto w-full max-w-[1440px] px-6 py-20 md:px-12 md:py-28 lg:px-16 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,367px)_minmax(0,1fr)] lg:gap-16 xl:gap-24">
          <ScrollReveal>
            <SectionSubtitle label={focus.subtitle} variant="large" />

            <h2 className="mt-10 text-5xl font-medium leading-[1.15] tracking-[-0.028em] sm:text-6xl sm:leading-[74px]">
              <span className="text-[#ababab]">{focus.headline.part1}</span>
              <span className="text-black">{focus.headline.part2}</span>
            </h2>
          </ScrollReveal>

          <div className="sm:border-l-2 sm:border-[#e2e2e2]">
            <ul>
              {focus.items.map((item, index) => (
                <FocusItem
                  key={item.title}
                  title={item.title}
                  number={item.number}
                  iconSrc={FOCUS_ICONS[index]}
                  index={index}
                  isLast={index === focus.items.length - 1}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
