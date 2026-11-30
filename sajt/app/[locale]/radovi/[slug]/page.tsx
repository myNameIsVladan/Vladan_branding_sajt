import type { Metadata } from "next";
import type { ComponentType } from "react";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { hasStudy, STUDY_SLUGS } from "@/lib/studies";
import { pageMetadata } from "@/lib/seo";
import { Crumbs } from "@/components/seo/crumbs";
import { StudyCta } from "@/components/study/study";
import { PageMotion } from "@/components/motion/page-motion";

// Studije slučaja: sadržaj je u content/studije/<jezik>/<slug>.mdx (po jedan fajl za svaki jezik).
type Params = { params: Promise<{ locale: string; slug: string }> };
type StudyModule = { default: ComponentType; meta: { title: string; description: string } };

// Sve studije se prave unaprijed (generateStaticParams), pa provjera „instant“ navigacije nije potrebna.
export const instant = false;

export function generateStaticParams() {
  return STUDY_SLUGS.map((slug) => ({ slug }));
}

const load = (locale: string, slug: string): Promise<StudyModule> => import(`@/content/studije/${locale}/${slug}.mdx`);

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!hasStudy(slug)) return {};
  const { meta } = await load(locale, slug);
  return pageMetadata({ locale, path: `/radovi/${slug}`, title: meta.title, description: meta.description, image: slug });
}

export default async function StudyPage({ params }: Params) {
  const { locale, slug } = await params;
  if (!hasStudy(slug)) notFound();
  setRequestLocale(locale);
  const { default: Content, meta } = await load(locale, slug);
  return (
    <main className="study">
      {/* naziv rada je prvi dio naslova stranice */}
      <Crumbs locale={locale} path={`/radovi/${slug}`} name={meta.title.split(" · ")[0]} />
      <Content />
      <StudyCta />
      <PageMotion />
    </main>
  );
}
