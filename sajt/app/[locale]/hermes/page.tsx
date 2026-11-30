import type { Metadata } from "next";
import type { ComponentType } from "react";
import { setRequestLocale } from "next-intl/server";
import { StudyCta } from "@/components/study/study";
import { pageMetadata } from "@/lib/seo";
import { PageMotion } from "@/components/motion/page-motion";

// /hermes: moj AI tim. Sadržaj je u content/hermes/<jezik>.mdx.
type Params = { params: Promise<{ locale: string }> };
type PageModule = { default: ComponentType; meta: { title: string; description: string } };

const load = (locale: string): Promise<PageModule> => import(`@/content/hermes/${locale}.mdx`);

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const { meta } = await load(locale);
  return pageMetadata({ locale, path: "/hermes", title: meta.title, description: meta.description, image: "hermes" });
}

export default async function HermesPage({ params }: Params) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { default: Content } = await load(locale);
  return (
    <main className="study">
      <Content />
      <StudyCta />
      <PageMotion />
    </main>
  );
}
