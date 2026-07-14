"use client";

import { useEffect, useState } from "react";

import { CtaLink } from "./cta-link";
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
    <div className="grid items-end gap-8 lg:grid-cols-2 lg:gap-12">
      <HeroRevealHeadline
        parts={[
          { text: headline.part1, className: "text-white" },
          { text: headline.part2, className: "text-[#8b9bb4]" },
          { text: headline.part3, className: "text-[#8b9bb4]" },
        ]}
      />

      <div
        className={`flex w-full flex-col items-center gap-8 transition-all duration-700 ease-out lg:ml-auto lg:max-w-sm lg:items-start lg:pb-10 ${
          asideVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
        }`}
      >
        <p className="w-full max-w-sm text-lg leading-relaxed text-white sm:text-xl lg:max-w-none">
          {description}
        </p>

        <CtaLink
          href="#contact"
          variant="light"
          className="w-full max-w-sm justify-center lg:w-auto lg:max-w-none lg:justify-start"
        >
          {cta}
        </CtaLink>
      </div>
    </div>
  );
}
