"use client";

import { useTranslations } from "next-intl";

/** Prvi element za tastaturu: preskače zaglavlje. Vidi se tek kad dobije fokus. */
export function SkipLink() {
  const t = useTranslations("Header");
  return (
    <a
      className="skip"
      href="#sadrzaj"
      onClick={(e) => {
        const target = document.getElementById("sadrzaj");
        if (!target) return;
        e.preventDefault();
        target.focus({ preventScroll: true });
        window.scrollTo(0, 0);
      }}
    >
      {t("skip")}
    </a>
  );
}
