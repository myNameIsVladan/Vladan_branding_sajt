"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

/** CG / EN. Ostaje na istoj stranici, mijenja samo jezik. */
export function LangSwitch({ className = "lang" }: { className?: string }) {
  const t = useTranslations("Header");
  const locale = useLocale();
  const pathname = usePathname();
  return (
    <div className={className} role="group" aria-label={t("language")}>
      <Link href={pathname} locale="cnr" aria-current={locale === "cnr"} hrefLang="sr-Latn-ME">CG</Link>
      <span aria-hidden="true">/</span>
      <Link href={pathname} locale="en" aria-current={locale === "en"} hrefLang="en">EN</Link>
    </div>
  );
}
