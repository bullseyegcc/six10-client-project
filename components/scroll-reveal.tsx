"use client";

import {
  useEffect,
  useRef,
  useState,
  type ElementType,
  type ReactNode,
} from "react";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  duration?: number;
  as?: ElementType;
  /** Skip entrance animation below this breakpoint. */
  disableBelow?: "md" | "lg";
};

const hiddenTransforms: Record<
  NonNullable<ScrollRevealProps["direction"]>,
  string
> = {
  up: "translate-y-7",
  down: "-translate-y-7",
  left: "translate-x-7",
  right: "-translate-x-7",
};

const disableBelowQuery = {
  md: "(max-width: 767px)",
  lg: "(max-width: 1023px)",
} as const;

export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
  duration = 700,
  as: Component = "div",
  disableBelow,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [animationEnabled, setAnimationEnabled] = useState(!disableBelow);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      setAnimationEnabled(false);
      setVisible(true);
      return;
    }

    if (
      disableBelow &&
      window.matchMedia(disableBelowQuery[disableBelow]).matches
    ) {
      setAnimationEnabled(false);
      setVisible(true);
      return;
    }

    setAnimationEnabled(true);

    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -48px 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [disableBelow]);

  const hiddenTransform = hiddenTransforms[direction];
  const mobileInstantClass =
    disableBelow === "lg"
      ? "max-lg:!translate-x-0 max-lg:!translate-y-0 max-lg:!opacity-100 max-lg:!transition-none"
      : disableBelow === "md"
        ? "max-md:!translate-x-0 max-md:!translate-y-0 max-md:!opacity-100 max-md:!transition-none"
        : "";

  return (
    <Component
      ref={ref}
      className={`${className} ${mobileInstantClass} ${
        animationEnabled ? "transition-all ease-out" : ""
      } ${
        visible
          ? "translate-x-0 translate-y-0 opacity-100"
          : `opacity-0 ${hiddenTransform}`
      }`}
      style={
        animationEnabled
          ? {
              transitionDuration: `${duration}ms`,
              transitionDelay: visible ? `${delay}ms` : "0ms",
            }
          : undefined
      }
    >
      {children}
    </Component>
  );
}
