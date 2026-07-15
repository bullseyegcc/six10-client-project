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
      className={mobileOrderClass}
    >
      <article
        onMouseEnter={onHoverStart}
        onMouseLeave={onHoverEnd}
        className={`relative flex flex-col overflow-hidden px-7 pb-10 pt-8 transition-[height,background-color,color] duration-500 ease-out sm:px-8 sm:pt-10 ${
          isActive
            ? "z-10 h-[552px] bg-[#1a2241] text-white"
            : "h-[316px] bg-white text-black"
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

        <div className="relative z-10 mt-16 sm:mt-20">
          <h3 className="text-[36px] font-medium leading-[42px] tracking-[-0.01em] transition-colors duration-300 sm:text-[44px]">
            {title}
          </h3>
          <p
            className={`mt-2 max-w-[442px] text-xl leading-8 tracking-[-0.015em] transition-colors duration-300 sm:min-h-24 sm:text-2xl sm:leading-8 ${
              isActive ? "text-white" : "text-[#757575]"
            }`}
          >
            {description}
          </p>
        </div>

        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 transition-all duration-500 ${
            isActive
              ? "h-[140px] opacity-100 sm:h-[180px]"
              : "h-0 opacity-0"
          }`}
        >
          <Image
            src="/approach/pebbles.png"
            alt=""
            fill
            aria-hidden
            className="object-contain object-bottom"
            sizes="(max-width: 768px) 100vw, 33vw"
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
    <section className="bg-[#F8F9FA]">
      <div className="mx-auto w-full max-w-[1440px] px-6 pb-20 pt-20 md:px-12 md:pb-28 md:pt-28 lg:px-16 lg:pb-32 lg:pt-32">
        <ScrollReveal className="mb-12 max-w-[367px] lg:mb-16">
          <SectionSubtitle label={approach.subtitle} variant="large" />

          <h2 className="mt-10 text-5xl font-medium leading-[1.15] tracking-[-0.028em] sm:text-6xl sm:leading-[74px]">
            <span className="text-[#ababab]">{approach.headline.part1}</span>
            <span className="text-[#1a2241]">{approach.headline.part2}</span>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:h-[552px] md:grid-cols-3 md:items-end">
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
