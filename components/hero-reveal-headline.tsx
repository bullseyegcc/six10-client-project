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

  const partsWithWords = useMemo(() => {
    let wordOffset = 0;

    return parts
      .filter((part) => part.text.trim().length > 0)
      .map((part, partIndex) => {
        const words = part.text
          .trim()
          .replace(/\u00A0/g, " ")
          .split(/\s+/)
          .filter(Boolean);
        const startIndex = wordOffset;
        wordOffset += words.length;

        return {
          className: part.className,
          breakBefore: Boolean(part.breakBefore),
          words,
          partIndex,
          startIndex,
        };
      });
  }, [parts]);

  const wordCount = useMemo(
    () => partsWithWords.reduce((count, part) => count + part.words.length, 0),
    [partsWithWords],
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
    const totalMs = (wordCount - 1) * WORD_STAGGER_MS + WORD_DURATION_MS;
    const timer = window.setTimeout(() => onComplete?.(), totalMs);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [onComplete, wordCount]);

  return (
    <h1
      className={`text-5xl font-bold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl lg:text-[5.5rem] ${
        className || "max-w-2xl"
      }`}
    >
      {partsWithWords.map((part) => (
        <Fragment key={part.partIndex}>
          {part.breakBefore ? <br /> : part.partIndex > 0 ? " " : null}
          <span className={part.className}>
            {part.words.map((word, indexInPart) => {
              const index = part.startIndex + indexInPart;

              return (
                <Fragment key={`${part.partIndex}-${indexInPart}`}>
                  {indexInPart > 0 ? " " : null}
                  <span
                    className={`inline-block ${
                      visible ? "hero-word-enter" : "hero-word-pending"
                    }`}
                    style={
                      visible
                        ? { animationDelay: `${index * WORD_STAGGER_MS}ms` }
                        : undefined
                    }
                  >
                    {word}
                  </span>
                </Fragment>
              );
            })}
          </span>
        </Fragment>
      ))}
    </h1>
  );
}
