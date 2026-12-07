"use client";

import Image from "next/image";
import { useState } from "react";

import { enabledLocales, type Locale } from "@/i18n-config";

import { LanguageSwitcher } from "./language-switcher";
import { SiteMenu, type MenuItem } from "./site-menu";

type SiteHeaderProps = {
  logoAlt: string;
  locale: Locale;
  languageLabel: string;
  menuLabel: string;
  menuTitle: string;
  menuCloseLabel: string;
  menuItems: MenuItem[];
  contactLabel: string;
  phone: string;
  email: string;
};

export function SiteHeader({
  logoAlt,
  locale,
  languageLabel,
  menuLabel,
  menuTitle,
  menuCloseLabel,
  menuItems,
  contactLabel,
  phone,
  email,
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="header-enter absolute inset-x-0 top-0 z-20 border-b-[0.1px] border-white bg-[#1A2241]">
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-6 py-4 md:px-12 lg:px-16">
          <Image
            src="/six10-logo.png"
            alt={logoAlt}
            width={141}
            height={35}
            priority
            className="h-7 w-auto shrink-0 md:h-8"
          />

          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
            {enabledLocales.length > 1 && (
              <LanguageSwitcher locale={locale} label={languageLabel} />
            )}

            <button
              type="button"
              className="flex items-center justify-center transition-opacity hover:opacity-80"
              aria-label={menuLabel}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              onClick={() => setMenuOpen(true)}
            >
              <Image
                src="/humburger-logo.png"
                alt=""
                width={52}
                height={52}
                aria-hidden
                className="h-7 w-7 md:h-8 md:w-8"
              />
            </button>
          </div>
        </div>
      </header>

      <div id="site-menu">
        <SiteMenu
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
          title={menuTitle}
          closeLabel={menuCloseLabel}
          items={menuItems}
          contactLabel={contactLabel}
          phone={phone}
          email={email}
        />
      </div>
    </>
  );
}
