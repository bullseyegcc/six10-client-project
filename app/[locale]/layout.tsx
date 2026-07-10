import type { Metadata } from "next";
import { notFound } from "next/navigation";

import helveticaNowDisplay from "@/app/fonts/helvetica-now-display";
import { i18n, type Locale } from "@/i18n-config";

import "../globals.css";

export const metadata: Metadata = {
  title: "SIX10 Strategic Group AG",
  description:
    "Swiss-based strategic advisory and project development platform focused on resilience, infrastructure, real assets, and long-term value creation.",
};

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;

  if (!i18n.locales.includes(locale as Locale)) {
    notFound();
  }

  return (
    <html
      lang={locale}
      className={`${helveticaNowDisplay.variable} h-full antialiased`}
    >
      <body className={`${helveticaNowDisplay.className} min-h-full`}>
        {children}
      </body>
    </html>
  );
}
