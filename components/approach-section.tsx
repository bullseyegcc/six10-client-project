"use client";

import Image from "next/image";
import { useState } from "react";

import type { Dictionary } from "@/get-dictionary";

import { ScrollReveal } from "./scroll-reveal";
import { SectionSubtitle } from "./section-subtitle";

type ApproachCardProps = {
  title: string;
  description: string;
  index: number;
  featuredIndex: number;
  isActive: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
};

function ApproachCard({
  title,
  description,
  index,
  featuredIndex,
  isActive,
  onHoverStart,
  onHoverEnd,
}: ApproachCardProps) {
  const mobileOrderClass =
    index === featuredIndex
      ? "order-1 md:order-none"
      : index < featuredIndex
        ? "order-2 md:order-none"
        : "order-3 md:order-none";

  return (
    <ScrollReveal
      delay={index * 100}
      direction="up"
      className={`${mobileOrderClass} md:flex md:flex-col`}
    >
      <article
        onMouseEnter={onHoverStart}
        onMouseLeave={onHoverEnd}
        className={`relative flex flex-col overflow-hidden px-7 pt-8 transition-[min-height,margin,padding,background-color,color] duration-500 ease-out sm:px-8 sm:pt-10 md:flex-1 ${
          isActive
            ? "z-10 min-h-[380px] bg-[#1a2241] sm:min-h-[552px] pb-[160px] text-white sm:pb-[200px] md:min-h-0 xl:mt-0 xl:min-h-[620px]"
            : "min-h-[240px] bg-white pb-10 text-black sm:min-h-[380px] md:min-h-0 xl:mt-[170px]"
        }`}
      >
        <Image
          src="/subtitle-logo.png"
          alt=""
          width={23}
          height={23}
          aria-hidden
          className={`h-[23px] w-[23px] shrink-0 transition-opacity duration-300 ${
            isActive ? "opacity-0" : "opacity-70"
          }`}
        />

        <div className="relative z-10 mt-16 sm:mt-20 xl:mt-14">
          <h3 className="hyphens-auto break-words text-[36px] font-medium leading-[42px] tracking-[-0.01em] transition-colors duration-300 sm:text-[44px] xl:text-[32px] xl:leading-[38px]">
            {title}
          </h3>
          <p
            className={`mt-2 max-w-[442px] text-xl leading-8 tracking-[-0.015em] transition-colors duration-300 sm:block sm:min-h-24 sm:text-2xl sm:leading-8 xl:text-xl xl:leading-7 ${
              isActive ? "text-white" : "hidden text-[#757575]"
            }`}
          >
            {description}
          </p>
        </div>

        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 transition-all duration-500 ${
            isActive ? "h-[140px] opacity-100 sm:h-[180px]" : "h-0 opacity-0"
          }`}
        >
          <Image
            src="/approach/pebbles.png"
            alt=""
            fill
            aria-hidden
            className="object-contain object-bottom"
            sizes="(max-width: 768px) 100vw, (max-width: 1279px) 50vw, 25vw"
          />
        </div>
      </article>
    </ScrollReveal>
  );
}

type ApproachSectionProps = {
  dictionary: Dictionary;
};

export function ApproachSection({ dictionary }: ApproachSectionProps) {
  const { approach } = dictionary;
  const defaultIndex = Math.floor((approach.items.length - 1) / 2);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const activeIndex = hoveredIndex ?? defaultIndex;

  return (
    <section id="approach" className="bg-[#F8F9FA]">
      <div className="mx-auto w-full max-w-[1440px] px-6 pb-20 pt-20 md:px-12 md:pb-28 md:pt-28 lg:px-16 lg:pb-32 lg:pt-32">
        <ScrollReveal className="mb-12 flex flex-col md:grid md:grid-cols-[1fr_auto] md:items-start md:gap-x-12 lg:mb-16">
          <SectionSubtitle
            label={approach.subtitle}
            variant="large"
            className="md:col-start-1 md:row-start-1"
          />

          <h2 className="mt-10 text-5xl font-medium leading-[1.15] tracking-[-0.028em] sm:text-6xl sm:leading-[74px] md:col-start-1 md:row-start-2">
            <span className="text-[#ababab]">{approach.headline.part1}</span>
            <span className="text-[#1a2241]">{approach.headline.part2}</span>
          </h2>

          <p className="mt-6 max-w-[340px] text-base leading-6 text-[#1a2241] md:col-start-2 md:row-span-2 md:row-start-1 md:mt-[8.5px]">
            {approach.description}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4">
          {approach.items.map((item, index) => (
            <ApproachCard
              key={item.title}
              title={item.title}
              description={item.description}
              index={index}
              featuredIndex={defaultIndex}
              isActive={index === activeIndex}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
            />
          ))}
        </div>

        <ScrollReveal delay={200}>
          <div className="mt-16 border-b border-[#1a2241]/20 md:mt-20" />
        </ScrollReveal>
      </div>
    </section>
  );
}
