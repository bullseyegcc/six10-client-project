"use client";

import { Fragment, useEffect, useMemo, useState } from "react";

type HeadlinePart = {
  text: string;
  className: string;
  breakBefore?: boolean;
};

type HeroRevealHeadlineProps = {
  parts: HeadlinePart[];
  className?: string;
  onComplete?: () => void;
};

const WORD_STAGGER_MS = 70;
const WORD_DURATION_MS = 550;

export function HeroRevealHeadline({
  parts,
  className = "",
  onComplete,
}: HeroRevealHeadlineProps) {
  const [visible, setVisible] = useState(false);
  const words = useMemo(
    () =>
      parts
        .filter((part) => part.text.trim().length > 0)
        .flatMap((part, partIndex) =>
          part.text
            .trim()
            .split(/ +/)
            .filter(Boolean)
            .map((word, wordIndex) => ({
              word,
              className: part.className,
              breakBefore: Boolean(part.breakBefore) && wordIndex === 0,
              key: `${partIndex}-${wordIndex}`,
            })),
        ),
    [parts],
  );

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      setVisible(true);
      onComplete?.();
      return;
    }

    const frame = window.requestAnimationFrame(() => setVisible(true));
    const totalMs = (words.length - 1) * WORD_STAGGER_MS + WORD_DURATION_MS;
    const timer = window.setTimeout(() => onComplete?.(), totalMs);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [onComplete, words.length]);

  return (
    <h1
      className={`text-5xl font-bold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl lg:text-[5.5rem] ${
        className || "max-w-2xl"
      }`}
    >
      {words.map((item, index) => (
        <Fragment key={item.key}>
          {item.breakBefore ? <br /> : index > 0 ? " " : null}
          <span
            className={`inline-block ${item.className} ${
              visible ? "hero-word-enter" : "hero-word-pending"
            }`}
            style={
              visible
                ? { animationDelay: `${index * WORD_STAGGER_MS}ms` }
                : undefined
            }
          >
            {item.word}
          </span>
        </Fragment>
      ))}
    </h1>
  );
}
