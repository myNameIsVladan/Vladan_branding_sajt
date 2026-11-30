import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Toc } from "@/components/pages/legal";
import { pageMetadata } from "@/lib/seo";
import { PageMotion } from "@/components/motion/page-motion";
import * as cnr from "@/content/privatnost/cnr";
import * as en from "@/content/privatnost/en";

const content = (locale: string) => (locale === "en" ? en : cnr);

export async function generateMetadata({ params }: PageProps<"/[locale]/privatnost">): Promise<Metadata> {
  const { locale } = await params;
  const { page } = content(locale);
  return pageMetadata({ locale, path: "/privatnost", title: `${page.title} · Vladan Đurović`, description: page.description });
}

export default async function PrivacyPage({ params }: PageProps<"/[locale]/privatnost">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { page, blocks } = content(locale);
  return (
    <main className="legal">
      <section className="pv-hero">
        <div className="wrap">
          <div className="lbl">{page.updated}</div>
          <h1>{page.title}</h1>
          <div className="pv-sum"><span className="lbl">{page.sumLabel}</span><p>{page.sum}</p></div>
        </div>
      </section>
      <section className="pv-body">
        <div className="wrap">
          <Toc label={page.tocLabel} items={blocks.map((b) => ({ id: b.id, label: b.toc }))} />
          <article>
            {blocks.map((b) => (
              <section id={b.id} key={b.id}>
                <h2>{b.title}</h2>
                {b.body}
              </section>
            ))}
          </article>
        </div>
      </section>
      <PageMotion />
    </main>
  );
}
