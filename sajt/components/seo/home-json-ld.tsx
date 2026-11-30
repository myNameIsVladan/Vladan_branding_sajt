import { useLocale, useTranslations } from "next-intl";
import { CHAT_ENABLED, CONTACT } from "@/lib/site";
import { localePath, SITE } from "@/lib/seo";
import { JsonLd } from "./json-ld";

type Q = { q: string; a: string; chat?: boolean };

/** Početna: ko je autor, sajt i česta pitanja (ista kao u sekciji S.10). */
export function HomeJsonLd() {
  const locale = useLocale();
  const meta = useTranslations("Meta");
  const faq = useTranslations("Home.faq");
  const questions = (faq.raw("cols") as Q[][]).flat().filter((x) => CHAT_ENABLED || !x.chat);
  const url = `${SITE}${localePath(locale, "/") === "/" ? "" : localePath(locale, "/")}`;
  const language = locale === "en" ? "en" : "sr-Latn-ME";
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Person",
            "@id": `${SITE}/#vladan`,
            name: "Vladan Đurović",
            url: SITE,
            description: meta("description"),
            address: { "@type": "PostalAddress", addressLocality: "Nikšić", addressCountry: "ME" },
            sameAs: [CONTACT.github, CONTACT.linkedin],
          },
          { "@type": "WebSite", "@id": `${SITE}/#sajt`, url: SITE, name: "Vladan Đurović", inLanguage: ["sr-Latn-ME", "en"], publisher: { "@id": `${SITE}/#vladan` } },
          {
            "@type": "FAQPage",
            "@id": `${url}#pitanja`,
            inLanguage: language,
            mainEntity: questions.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
          },
        ],
      }}
    />
  );
}
