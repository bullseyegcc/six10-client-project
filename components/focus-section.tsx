import Image from "next/image";

import type { Dictionary } from "@/get-dictionary";

import { ScrollReveal } from "./scroll-reveal";
import { SectionSubtitle } from "./section-subtitle";

const FOCUS_ICONS = [
  "/focus/infrastructure.svg",
  "/focus/real-assets.svg",
] as const;

type FocusItemProps = {
  title: string;
  subtitle: string;
  iconSrc: string;
  index: number;
};

function FocusItem({ title, subtitle, iconSrc, index }: FocusItemProps) {
  return (
    <ScrollReveal
      as="li"
      delay={index * 60}
      direction="left"
      className="group flex cursor-pointer items-start gap-5 border-b border-[#e2e2e2] px-6 py-10 transition-all duration-300 ease-out hover:bg-[#1a2241] sm:gap-8 sm:px-10 sm:py-14"
    >
      <Image
        src={iconSrc}
        alt=""
        width={60}
        height={60}
        aria-hidden
        className="h-12 w-12 shrink-0 transition-all duration-300 ease-out group-hover:scale-110 group-hover:brightness-0 group-hover:invert sm:h-[60px] sm:w-[60px]"
      />
      <div className="flex-1 transition-transform duration-300 ease-out group-hover:translate-x-1">
        <p className="text-xl font-normal leading-tight tracking-[-0.01em] text-[#1A2241] transition-colors duration-300 group-hover:text-white sm:text-[28px] sm:leading-[42px]">
          {title}
        </p>
        <p className="mt-3 text-base leading-6 text-[#1A2241]/80 transition-colors duration-300 group-hover:text-white/70 sm:text-lg sm:leading-7">
          {subtitle}
        </p>
      </div>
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
        <div className="grid gap-12 lg:grid-cols-[minmax(0,367px)_minmax(0,1fr)] lg:gap-24 xl:gap-60">
          <ScrollReveal>
            <SectionSubtitle label={focus.subtitle} variant="large" />

            <h2 className="mt-10 text-5xl font-medium leading-[1.15] tracking-[-0.028em] sm:text-5xl sm:leading-[74px]">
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
                  subtitle={item.subtitle}
                  iconSrc={FOCUS_ICONS[index]}
                  index={index}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
