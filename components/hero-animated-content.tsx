"use client";

import { useEffect, useState } from "react";

import { HeroRevealHeadline } from "./hero-reveal-headline";

type HeroAnimatedContentProps = {
  headline: {
    part1: string;
    part2: string;
    part3: string;
  };
  description: string;
  cta: string;
};

const ASIDE_DELAY_MS = 380;

export function HeroAnimatedContent({
  headline,
  description,
  cta,
}: HeroAnimatedContentProps) {
  const [asideVisible, setAsideVisible] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      setAsideVisible(true);
      return;
    }

    const timer = window.setTimeout(
      () => setAsideVisible(true),
      ASIDE_DELAY_MS,
    );
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="grid items-end gap-12 lg:grid-cols-2 lg:gap-16">
      <HeroRevealHeadline
        parts={[
          { text: headline.part1, className: "text-white" },
          { text: headline.part2, className: "text-[#8b9bb4]" },
          { text: headline.part3, className: "text-[#8b9bb4]" },
        ]}
      />

      <div
        className={`flex max-w-md flex-col items-start gap-8 transition-all duration-700 ease-out lg:ml-auto lg:pb-4 ${
          asideVisible
            ? "translate-y-0 opacity-100"
            : "translate-y-5 opacity-0"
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
