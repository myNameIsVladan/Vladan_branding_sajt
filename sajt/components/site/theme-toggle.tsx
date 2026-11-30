"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { MoonIcon, SunIcon } from "./icons";

export type Theme = "light" | "dark";

const BAR: Record<Theme, string> = { light: "#f3f1eb", dark: "#101209" };
const paintBar = (t: Theme) => document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute("content", BAR[t]));

export function setTheme(t: Theme) {
  document.documentElement.dataset.theme = t;
  paintBar(t);
  try { localStorage.setItem("tema", t); } catch {}
}

export function toggleTheme() {
  setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
}

/** Okrugli prekidač svijetla / tamna. Ikonica se bira CSS-om iz data-theme, pa nema treptanja pri učitavanju. */
export function ThemeToggle() {
  const t = useTranslations("Header");
  // sačuvana tema može da se razlikuje od sistemske
  useEffect(() => paintBar(document.documentElement.dataset.theme === "dark" ? "dark" : "light"), []);
  return (
    <button type="button" className="icon-btn" onClick={toggleTheme} aria-label={t("theme")}>
      <MoonIcon />
      <SunIcon />
    </button>
  );
}
