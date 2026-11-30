"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ThemeToggle } from "./theme-toggle";
import { LangSwitch } from "./lang-switch";
import { Menu } from "./menu";

/**
 * Header: na vrhu providan (84 px), poslije 40 px skrola niži sa zamućenom pozadinom,
 * poslije 120 px skrola nadolje se sakrije, a vrati se na prvi skrol nagore (dizajn/meni-i-chat.html, 01).
 */
export function Header() {
  const t = useTranslations("Header");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 40);
        if (y > 120 && y > last + 4) setHidden(true);
        else if (y < last - 4 || y < 120) setHidden(false);
        last = y;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <>
      <header className={`hdr${scrolled ? " scrolled" : ""}${hidden && !open ? " hidden" : ""}`}>
        <Link className="logo" href="/" aria-label={t("home")}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="logo-light" src="/logo/logo-svijetla-pozadina.svg" alt="" width={91} height={40} loading="lazy" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="logo-dark" src="/logo/logo-tamna-pozadina.svg" alt="" width={91} height={40} loading="lazy" />
        </Link>
        <div className="right">
          <LangSwitch />
          <ThemeToggle />
          <button
            ref={menuBtn}
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen(true)}
          >
            <span className="burger" aria-hidden="true" />
            {t("menu")}
          </button>
          <Link className="btn btn-lime btn-sm hdr-cta" href="/#kontakt">{t("inquiry")}</Link>
        </div>
      </header>
      <Menu open={open} onClose={close} returnFocus={menuBtn} />
    </>
  );
}
