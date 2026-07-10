import { notFound } from "next/navigation";

import { AboutSection } from "@/components/about-section";
import { ApproachSection } from "@/components/approach-section";
import { ExpertiseSection } from "@/components/expertise-section";
import { HeroSection } from "@/components/hero-section";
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
      <HeroSection dictionary={dictionary} />
      <AboutSection dictionary={dictionary} />
      <ExpertiseSection dictionary={dictionary} />
      <ApproachSection dictionary={dictionary} />
    </main>
  );
}
