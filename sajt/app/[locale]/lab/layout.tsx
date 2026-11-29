import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";

// /lab je samo za razvoj: u produkciji (Docker, probna i prava objava) vraća 404.
export default async function LabLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  if (process.env.NODE_ENV === "production") notFound();
  const { locale } = await params;
  setRequestLocale(locale);
  return children;
}
