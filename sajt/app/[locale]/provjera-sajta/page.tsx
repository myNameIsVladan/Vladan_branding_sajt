import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageMotion } from "@/components/motion/page-motion";
import { SiteCheckForm, type SiteCheckTexts } from "@/components/pages/site-check";
import { pageMetadata } from "@/lib/seo";
import { CONTACT } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[locale]/provjera-sajta">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "SiteCheck" });
  // noindex dok stranica nije uključena u meni i mapu sajta
  return {
    ...pageMetadata({ locale, path: "/provjera-sajta", title: t("metaTitle"), description: t("metaDescription") }),
    robots: { index: false },
  };
}

export default async function SiteCheckPage({ params }: PageProps<"/[locale]/provjera-sajta">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "SiteCheck" });
  const form = {
    ...Object.fromEntries((["site", "sitePlaceholder", "email", "consent", "privacy", "send", "sending", "doneTitle", "done"] as const).map((k) => [k, t(k)])),
    errors: t.raw("errors"),
  } as SiteCheckTexts;
  return (
    <main className="sc">
      <div className="wrap">
        <div>
          <div className="lbl">{t("label")}</div>
          <h1>{t("title")}</h1>
          <p className="sc-sub">{t("sub")}</p>
        </div>
        <SiteCheckForm t={form} mail={locale === "en" ? CONTACT.emailEn : CONTACT.email} />
      </div>
      <PageMotion />
    </main>
  );
}
