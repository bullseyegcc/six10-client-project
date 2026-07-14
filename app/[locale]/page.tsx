import { notFound } from "next/navigation";

import { AboutSection } from "@/components/about-section";
import { ApproachSection } from "@/components/approach-section";
import { ExpertiseSection } from "@/components/expertise-section";
import { FocusSection } from "@/components/focus-section";
import { HeroSection } from "@/components/hero-section";
import { PresenceSection } from "@/components/presence-section";
import { SiteFooter } from "@/components/site-footer";
import { getDictionary, hasLocale } from "@/get-dictionary";
import type { Locale } from "@/i18n-config";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;

  if (!hasLocale(locale)) {
    notFound();
  }

  const dictionary = await getDictionary(locale as Locale);

  return (
    <main>
      <HeroSection dictionary={dictionary} locale={locale as Locale} />
      <AboutSection dictionary={dictionary} />
      <ExpertiseSection dictionary={dictionary} />
      <ApproachSection dictionary={dictionary} />
      <FocusSection dictionary={dictionary} />
      <PresenceSection dictionary={dictionary} />
      <SiteFooter dictionary={dictionary} />
    </main>
  );
}
