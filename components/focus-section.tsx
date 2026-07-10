import Image from "next/image";

import type { Dictionary } from "@/get-dictionary";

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

type FocusSectionProps = {
  dictionary: Dictionary;
};

export function FocusSection({ dictionary }: FocusSectionProps) {
  const { focus } = dictionary;

  return (
    <section className="bg-white">
      <div className="mx-auto w-full max-w-[1440px] px-6 py-20 md:px-12 md:py-28 lg:px-16 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,367px)_minmax(0,1fr)] lg:gap-16 xl:gap-24">
          <div>
            <SectionSubtitle label={focus.subtitle} variant="large" />

            <h2 className="mt-10 text-5xl font-medium leading-[1.15] tracking-[-0.028em] sm:text-6xl sm:leading-[74px]">
              <span className="text-[#ababab]">{focus.headline.part1}</span>
              <span className="text-black">{focus.headline.part2}</span>
            </h2>
          </div>

          <div className="border-l-2 border-[#e2e2e2]">
            <ul>
              {focus.items.map((item, index) => (
                <li
                  key={item.title}
                  className="flex min-h-[100px] items-center gap-6 border-b border-[#e2e2e2] px-6 py-6 sm:min-h-[140px] sm:gap-8 sm:px-10"
                >
                  <Image
                    src={FOCUS_ICONS[index]}
                    alt=""
                    width={60}
                    height={60}
                    aria-hidden
                    className="h-[60px] w-[60px] shrink-0"
                  />
                  <p className="flex-1 text-xl font-light leading-tight tracking-[-0.01em] text-black sm:text-[28px] sm:leading-[42px]">
                    {item.title}
                  </p>
                  <span className="shrink-0 text-base text-black/20">
                    {item.number}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
