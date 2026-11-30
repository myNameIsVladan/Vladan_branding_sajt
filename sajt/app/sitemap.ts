import type { MetadataRoute } from "next";
import { PAGES } from "@/lib/routes";
import { localePath, SITE } from "@/lib/seo";

/** /sitemap.xml: svaka stranica na oba jezika, sa vezom između jezika. */
export default function sitemap(): MetadataRoute.Sitemap {
  const absolute = (locale: string, path: string) => `${SITE}${localePath(locale, path) === "/" ? "" : localePath(locale, path)}`;
  return PAGES.flatMap((path) =>
    ["cnr", "en"].map((locale) => ({
      url: absolute(locale, path),
      alternates: { languages: { "sr-Latn-ME": absolute("cnr", path), en: absolute("en", path) } },
    })),
  );
}
