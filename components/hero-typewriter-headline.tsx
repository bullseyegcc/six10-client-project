"use client";

import { useEffect, useRef, useState } from "react";

type HeadlinePart = {
  text: string;
  className: string;
};

type HeroTypewriterHeadlineProps = {
  parts: HeadlinePart[];
  onComplete?: () => void;
};

const TYPING_SPEED_MS = 42;
const PART_PAUSE_MS = 180;

export function HeroTypewriterHeadline({
  parts,
  onComplete,
}: HeroTypewriterHeadlineProps) {
  const [charCounts, setCharCounts] = useState<number[]>(() =>
    parts.map(() => 0),
  );
  const [isComplete, setIsComplete] = useState(false);
  const [showCursor, setShowCursor] = useState(true);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      setCharCounts(parts.map((part) => part.text.length));
      setIsComplete(true);
      setShowCursor(false);
      onCompleteRef.current?.();
      return;
    }

    let cancelled = false;
    const timers: number[] = [];
    let elapsed = 0;

    parts.forEach((part, partIndex) => {
      for (let charIndex = 0; charIndex < part.text.length; charIndex++) {
        const revealAt = elapsed + charIndex * TYPING_SPEED_MS;
        timers.push(
          window.setTimeout(() => {
            if (cancelled) return;
            setCharCounts((current) => {
              const next = [...current];
              next[partIndex] = charIndex + 1;
              return next;
            });
          }, revealAt),
        );
      }

      elapsed += part.text.length * TYPING_SPEED_MS + PART_PAUSE_MS;
    });

    timers.push(
      window.setTimeout(() => {
        if (cancelled) return;
        setIsComplete(true);
        onCompleteRef.current?.();
      }, elapsed),
    );

    timers.push(
      window.setTimeout(() => {
        if (!cancelled) setShowCursor(false);
      }, elapsed + 700),
    );

    return () => {
      cancelled = true;
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [parts]);

  return (
    <h1 className="max-w-2xl text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
      {parts.map((part, index) => (
        <span key={index}>
          {index > 0 ? " " : null}
          <span className={part.className}>
            {part.text.slice(0, charCounts[index])}
          </span>
        </span>
      ))}
      {showCursor && !isComplete ? (
        <span
          aria-hidden
          className="typewriter-cursor ml-0.5 inline-block text-white"
        >
          |
        </span>
      ) : null}
    </h1>
  );
}
