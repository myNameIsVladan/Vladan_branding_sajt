import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { clientMessages } from "@/i18n/client-messages";
import { routing, htmlLang } from "@/i18n/routing";
import { sans, instrument, jetbrains } from "../fonts";
import { Header } from "@/components/site/header";
import { SkipLink } from "@/components/site/skip-link";
import { Footer } from "@/components/site/footer";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { Analytics } from "@/components/site/analytics";
import { Chat } from "@/components/chat/chat";
import { Curtain } from "@/components/motion/curtain";
import { CHAT_ENABLED, THEME_SCRIPT } from "@/lib/site";
import { SITE } from "@/lib/seo";
import "../globals.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// Boja trake pregledača: ista kao pozadina na vrhu stranice. Ručni izbor teme je ažurira (theme-toggle.tsx).
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f1eb" },
    { media: "(prefers-color-scheme: dark)", color: "#101209" },
  ],
};

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta" });
  return {
    title: t("title"),
    description: t("description"),
    metadataBase: new URL(SITE),
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const messages = clientMessages(await getMessages());

  return (
    <html
      lang={htmlLang[locale]}
      data-theme="light"
      suppressHydrationWarning
      className={`${sans.variable} ${instrument.variable} ${jetbrains.variable}`}
    >
      <head>
        {/* Tema se postavlja prije prvog crtanja, da tamna tema ne trepne (preventing-flash-before-hydration) */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <NextIntlClientProvider messages={messages}>
          <SmoothScroll />
          <SkipLink />
          <Header />
          <div id="sadrzaj" tabIndex={-1}>
            {children}
          </div>
          <Footer />
          {CHAT_ENABLED && <Chat />}
          <Curtain />
        </NextIntlClientProvider>
        <Analytics />
      </body>
    </html>
  );
}
