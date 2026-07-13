"use client";

import { useEffect, useState } from "react";

import { HeroTypewriterHeadline } from "./hero-typewriter-headline";

type HeroAnimatedContentProps = {
  headline: {
    part1: string;
    part2: string;
    part3: string;
  };
  description: string;
  cta: string;
};

export function HeroAnimatedContent({
  headline,
  description,
  cta,
}: HeroAnimatedContentProps) {
  const [headlineDone, setHeadlineDone] = useState(false);
  const [asideVisible, setAsideVisible] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      setHeadlineDone(true);
      setAsideVisible(true);
      return;
    }

    if (!headlineDone) return;

    const timer = window.setTimeout(() => setAsideVisible(true), 120);
    return () => window.clearTimeout(timer);
  }, [headlineDone]);

  return (
    <div className="grid items-end gap-12 lg:grid-cols-2 lg:gap-16">
      <HeroTypewriterHeadline
        parts={[
          { text: headline.part1, className: "text-white" },
          { text: headline.part2, className: "text-[#8b9bb4]" },
          { text: headline.part3, className: "text-[#8b9bb4]" },
        ]}
        onComplete={() => setHeadlineDone(true)}
      />

      <div
        className={`flex max-w-md flex-col items-start gap-8 transition-all duration-700 ease-out lg:ml-auto lg:pb-4 ${
          asideVisible
            ? "translate-y-0 opacity-100"
            : "translate-y-6 opacity-0"
        }`}
      >
        <p className="text-sm leading-relaxed text-white/90 sm:text-base">
          {description}
        </p>

        <a
          href="#contact"
          className="inline-flex items-center gap-3 bg-white px-6 py-3 text-xs font-semibold tracking-[0.2em] text-[#0a1428] transition-all duration-300 hover:translate-x-0.5 hover:opacity-90 sm:text-sm"
        >
          {cta}
          <span aria-hidden className="text-base leading-none">
            →
          </span>
        </a>
      </div>
    </div>
  );
}
