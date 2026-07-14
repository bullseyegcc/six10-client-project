"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId } from "react";

export type MenuItem = {
  label: string;
  href: string;
};

type SiteMenuProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  closeLabel: string;
  items: MenuItem[];
  contactLabel: string;
  phone: string;
  email: string;
};

export function SiteMenu({
  open,
  onClose,
  title,
  closeLabel,
  items,
  contactLabel,
  phone,
  email,
}: SiteMenuProps) {
  const titleId = useId();

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <div
      className={`fixed inset-0 z-50 transition-[visibility] duration-300 ${
        open ? "visible" : "invisible delay-300"
      }`}
      aria-hidden={!open}
    >
      <button
        type="button"
        aria-label={closeLabel}
        onClick={onClose}
        className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`absolute inset-y-0 right-0 flex h-full w-full max-w-[391px] flex-col overflow-hidden bg-[#1a2241] shadow-[-24px_0_60px_rgba(0,0,0,0.35)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:max-w-[842px] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="relative flex h-full flex-col px-7 pb-10 pt-9 md:px-16 md:pb-16 md:pt-[78px]">
          <div className="flex items-start justify-between gap-6">
            <p
              id={titleId}
              className="text-xs font-light tracking-[-0.01em] text-white md:text-[26px] md:leading-[36px]"
            >
              {title}
            </p>

            <button
              type="button"
              onClick={onClose}
              aria-label={closeLabel}
              className="relative h-7 w-7 shrink-0 transition-opacity hover:opacity-80 md:h-[62px] md:w-[63px]"
            >
              <Image
                src="/icons/menu-close.png"
                alt=""
                fill
                aria-hidden
                className="object-contain"
                sizes="63px"
              />
            </button>
          </div>

          {/*           <nav className="mt-14 md:mt-20"> */}
          <nav className="mt-14 md:mt-20">
            <ul className="flex flex-col gap-3 md:gap-6">
              {items.map((item, index) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={`block text-2xl font-medium leading-9 tracking-[-0.03em] text-white transition-opacity duration-300 hover:opacity-100 md:text-5xl md:leading-[60px] md:tracking-[-1.7px] ${
                      index === 0 ? "opacity-100" : "opacity-60"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {/* <div className="relative z-10 mt-12 flex flex-col gap-6 md:mt-16 md:flex-row md:items-end md:justify-between md:gap-8"> */}
          <div className="relative z-10 mt-auto flex flex-col gap-6 pt-10 md:flex-row md:items-end md:justify-between md:gap-8 md:pt-16 md:mt-24">
            <div className="flex flex-col gap-3 md:gap-6">
              <p className="text-[9px] font-medium uppercase tracking-[0.06em] text-white/60 md:text-xl md:leading-3 md:tracking-[0.06em]">
                {contactLabel}
              </p>
              <div className="flex items-center gap-2 md:gap-2">
                <span
                  aria-hidden
                  className="h-1.5 w-1.5 shrink-0 bg-white md:h-3 md:w-3"
                />
                <a
                  href={`tel:${phone.replace(/\s/g, "")}`}
                  className="text-[11px] font-medium tracking-[-0.01em] text-white/80 transition-opacity hover:opacity-100 md:text-2xl md:leading-[22px]"
                >
                  {phone}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-2 md:gap-2">
              <span
                aria-hidden
                className="h-1.5 w-1.5 shrink-0 bg-white md:h-3 md:w-3"
              />
              <a
                href={`mailto:${email}`}
                className="text-[11px] font-medium tracking-[-0.01em] text-white/80 transition-opacity hover:opacity-100 md:text-2xl md:leading-[22px]"
              >
                {email}
              </a>
            </div>
          </div>

          <div className="pointer-events-none absolute -bottom-8 -left-8 md:-bottom-16 md:-left-16">
            <Image
              src="/cross-big.png"
              alt=""
              width={218}
              height={213}
              aria-hidden
              className="h-auto w-[100px] md:w-[218px]"
            />
          </div>
        </div>
      </aside>
    </div>
  );
}
