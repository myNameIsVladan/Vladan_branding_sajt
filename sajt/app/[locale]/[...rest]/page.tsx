import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";

// Hvata sve nepostojeće adrese, da se prikaže naša 404 stranica (not-found.tsx) sa headerom i footerom.
export const instant = false;

export default async function CatchAll({ params }: PageProps<"/[locale]/[...rest]">) {
  setRequestLocale((await params).locale);
  notFound();
}
