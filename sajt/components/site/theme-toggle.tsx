"use client";

import { useLayoutEffect } from "react";
import { useTranslations } from "next-intl";
import { MoonIcon, SunIcon } from "./icons";

export type Theme = "light" | "dark";

const BAR: Record<Theme, string> = { light: "#f3f1eb", dark: "#101209" };
const paintBar = (t: Theme) => document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute("content", BAR[t]));

/** Izbor iz ove posjete, i kad pregledač ne dozvoljava čuvanje. */
let chosen: Theme | null = null;
/** Isto pravilo kao THEME_SCRIPT: tamna, osim ako je posjetilac izabrao svijetlu. */
function savedTheme(): Theme {
  if (chosen) return chosen;
  try { return localStorage.getItem("tema") === "light" ? "light" : "dark"; } catch { return "dark"; }
}
function applyTheme(t: Theme) {
  document.documentElement.dataset.theme = t;
  paintBar(t);
}

export function setTheme(t: Theme) {
  chosen = t;
  applyTheme(t);
  try { localStorage.setItem("tema", t); } catch {}
}

export function toggleTheme() {
  setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
}

/** Okrugli prekidač svijetla / tamna. Ikonica se bira CSS-om iz data-theme, pa nema treptanja pri učitavanju. */
export function ThemeToggle() {
  const t = useTranslations("Header");
  // Pri promjeni jezika <html> se pravi iznova, sa tamnom temom, a THEME_SCRIPT se ne pokreće ponovo:
  // izbor se zato vraća ovdje, prije crtanja.
  useLayoutEffect(() => applyTheme(savedTheme()), []);
  return (
    <button type="button" className="icon-btn" onClick={toggleTheme} aria-label={t("theme")}>
      <MoonIcon />
      <SunIcon />
    </button>
  );
}
