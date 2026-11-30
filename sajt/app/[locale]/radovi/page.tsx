import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AllWorks } from "@/components/pages/all-works";
import { StudyCta } from "@/components/study/study";
import { PageMotion } from "@/components/motion/page-motion";

// /radovi: svi radovi na jednom mjestu (spisak je u lib/site.ts, tekstovi u messages/*.json).
export async function generateMetadata({ params }: PageProps<"/[locale]/radovi">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as "cnr" | "en", namespace: "WorksPage" });
  return {
    title: t("metaTitle"),
    description: t("intro"),
    alternates: { languages: { "sr-Latn-ME": "/radovi", en: "/en/radovi" } },
  };
}

export default async function WorksPage({ params }: PageProps<"/[locale]/radovi">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <main className="study">
      <AllWorks />
      <StudyCta />
      <PageMotion />
    </main>
  );
}
