// Podaci za pretraživače i dijeljenje linkova. Slike su u public/og (pravi ih og/izvor/make_og.mjs).
import type { Metadata } from "next";

export const SITE = "https://vladandjurovic.me";
const NAME = "Vladan Đurović";

/** Adresa stranice na datom jeziku: crnogorski bez prefiksa, engleski na /en. */
export const localePath = (locale: string, path: string) => (locale !== "en" ? path : path === "/" ? "/en" : `/en${path}`);

export type OgImage = "pocetna" | "radovi" | "stara-varos" | "frizeraj" | "dental-studio" | "ognjiste" | "okucnica" | "taman" | "fitness-coaching" | "hermes";

export function pageMetadata({ locale, path, title, description, image = "pocetna" }: { locale: string; path: string; title: string; description: string; image?: OgImage }): Metadata {
  const en = locale === "en";
  const url = localePath(locale, path);
  const picture = { url: `/og/${image}-${en ? "en" : "cnr"}.jpg`, width: 1200, height: 630, alt: title };
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { "sr-Latn-ME": localePath("cnr", path), en: localePath("en", path), "x-default": localePath("cnr", path) },
    },
    openGraph: {
      type: "website",
      siteName: NAME,
      title,
      description,
      url,
      locale: en ? "en_GB" : "sr_ME",
      alternateLocale: en ? "sr_ME" : "en_GB",
      images: [picture],
    },
    twitter: { card: "summary_large_image", title, description, images: [picture.url] },
  };
}
