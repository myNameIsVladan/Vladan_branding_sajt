import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { NOT_FOUND_PATH } from "@/lib/routes";

// Hvata sve nepostojeće adrese, da se prikaže naša 404 stranica (not-found.tsx) sa headerom i footerom.
// Jedna adresa po jeziku se pravi već pri buildu: samo tako ostaje pravi status 404 (proxy.ts).
export const instant = false;

export const metadata: Metadata = { title: "404 · Vladan Đurović", robots: { index: false } };

export function generateStaticParams() {
  return [{ rest: [NOT_FOUND_PATH.slice(1)] }];
}

export default async function CatchAll({ params }: PageProps<"/[locale]/[...rest]">) {
  setRequestLocale((await params).locale);
  notFound();
}
