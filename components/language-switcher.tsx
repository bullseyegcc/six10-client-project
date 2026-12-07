"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { enabledLocales, type Locale } from "@/i18n-config";

const LOCALE_LABELS: Record<Locale, string> = {
  en: "Eng",
  de: "Deu",
};

type LanguageSwitcherProps = {
  locale: Locale;
  label: string;
};

export function LanguageSwitcher({ locale, label }: LanguageSwitcherProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const switchLocalePath = (nextLocale: Locale) => {
    const segments = pathname.split("/");
    segments[1] = nextLocale;
    return segments.join("/") || `/${nextLocale}`;
  };

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="inline-flex items-center gap-[10px] rounded-full border border-white/50 px-2 py-1.5 text-white transition-opacity hover:opacity-90 sm:gap-[14px] sm:px-2.5 sm:py-2"
      >
        <span className="inline-flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/icons/globe.svg"
            alt=""
            aria-hidden
            className="h-5 w-5 sm:h-6 sm:w-6"
          />
          <span className="text-sm leading-none sm:text-[15px]">
            {LOCALE_LABELS[locale]}
          </span>
        </span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/icons/chevron-down.svg"
          alt=""
          aria-hidden
          className={`h-3.5 w-3.5 transition-transform duration-200 sm:h-4 sm:w-4 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open ? (
        <ul
          role="listbox"
          aria-label={label}
          className="absolute right-0 top-[calc(100%+8px)] min-w-full overflow-hidden rounded-xl border border-white/20 bg-[#1A2241] py-1 shadow-lg"
        >
          {enabledLocales.map((option) => {
            const isActive = option === locale;

            return (
              <li key={option} role="option" aria-selected={isActive}>
                <Link
                  href={switchLocalePath(option)}
                  onClick={() => setOpen(false)}
                  className={`block px-3 py-2 text-sm transition-colors hover:bg-white/10 ${
                    isActive ? "text-white" : "text-white/70"
                  }`}
                >
                  {LOCALE_LABELS[option]}
                </Link>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
