import { defineRouting } from "next-intl/routing";

// Crnogorski je primarni jezik i nema prefiks u adresi (/), engleski je na /en.
// "cnr" je ISO 639-3 oznaka za crnogorski; u <html lang> ide "sr-Latn-ME" (vidi htmlLang).
export const routing = defineRouting({
  locales: ["cnr", "en"],
  defaultLocale: "cnr",
  localePrefix: "as-needed",
  localeDetection: false,
  // veze među jezicima navodi lib/seo.ts (next-intl bi u zaglavlje stavio „cnr“, što nije oznaka za hreflang)
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];

export const htmlLang: Record<Locale, string> = { cnr: "sr-Latn-ME", en: "en" };
