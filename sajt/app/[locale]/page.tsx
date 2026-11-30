import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/home/hero";
import { Problem } from "@/components/home/problem";
import { Think } from "@/components/home/think";
import { Services } from "@/components/home/services";
import { How } from "@/components/home/how";
import { Collab } from "@/components/home/collab";
import { Works } from "@/components/home/works";
import { Hermes } from "@/components/home/hermes";
import { About } from "@/components/home/about";
import { Fit } from "@/components/home/fit";
import { Faq } from "@/components/home/faq";
import { Contact } from "@/components/home/contact";
import { PageMotion } from "@/components/motion/page-motion";

// Početna: sekcije S.00–S.11 po dizajnu (dizajn/pocetna.html).
export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <main>
      <Hero />
      <Problem />
      <Think />
      <Services />
      <How />
      <Collab />
      <Works />
      <Hermes />
      <About />
      <Fit />
      <Faq />
      <Contact />
      <PageMotion />
    </main>
  );
}
