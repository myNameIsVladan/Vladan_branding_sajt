// Vladanova stranica za odgovaranje na chat. Namjerno van [locale]: bez analitike, chata, headera
// i spoljnih skripti, jer je u adresi potpisani link.
import type { Metadata, Viewport } from "next";
import { sans } from "../fonts";
import "../globals.css";
import "./odgovor.css";

export const metadata: Metadata = {
  title: "Odgovor u chatu",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, interactiveWidget: "resizes-content" };

export default function ReplyLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sr-Latn-ME" data-theme="light" className={sans.variable}>
      <body>{children}</body>
    </html>
  );
}
