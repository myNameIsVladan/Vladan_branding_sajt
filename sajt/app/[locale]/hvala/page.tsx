import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Thanks } from "@/components/pages/thanks";

export async function generateMetadata({ params }: PageProps<"/[locale]/hvala">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as "cnr" | "en", namespace: "Thanks" });
  return { title: `${t("meta")} · Vladan Đurović`, robots: { index: false } };
}

export default async function ThanksPage({ params }: PageProps<"/[locale]/hvala">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <main>
      <Thanks />
    </main>
  );
}
