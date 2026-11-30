import { getTranslations } from "next-intl/server";
import { localePath, SITE } from "@/lib/seo";
import { JsonLd } from "./json-ld";

/** Putanja stranice za pretraživače: Početna › Radovi › naziv. */
export async function Crumbs({ locale, path, name }: { locale: string; path: string; name: string }) {
  const lang = locale === "en" ? "en" : "cnr";
  const nav = await getTranslations({ locale: lang, namespace: "Nav" });
  const home = await getTranslations({ locale: lang, namespace: "NotFound" });
  const label = home("d5");
  const items = [
    { name: label.charAt(0) + label.slice(1).toLowerCase(), path: "/" },
    { name: nav("radovi"), path: "/radovi" },
    { name, path },
  ];
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((x, i) => {
          const p = localePath(locale, x.path);
          return { "@type": "ListItem", position: i + 1, name: x.name, item: `${SITE}${p === "/" ? "" : p}` };
        }),
      }}
    />
  );
}
