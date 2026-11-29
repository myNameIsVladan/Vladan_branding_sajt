"use client";

import { useTranslations } from "next-intl";
import { MoonIcon, SunIcon } from "./icons";

export type Theme = "light" | "dark";

export function setTheme(t: Theme) {
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem("tema", t); } catch {}
}

export function toggleTheme() {
  setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
}

/** Okrugli prekidač svijetla / tamna. Ikonica se bira CSS-om iz data-theme, pa nema treptanja pri učitavanju. */
export function ThemeToggle() {
  const t = useTranslations("Header");
  return (
    <button type="button" className="icon-btn" onClick={toggleTheme} aria-label={t("theme")}>
      <MoonIcon />
      <SunIcon />
    </button>
  );
}
