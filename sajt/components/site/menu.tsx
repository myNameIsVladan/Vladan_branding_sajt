"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { CHAT_ENABLED, CONTACT, NAV, type NavKey } from "@/lib/site";
import { openChat } from "@/lib/chat/open";
import { getLenis } from "@/lib/lenis";
import { LangSwitch } from "./lang-switch";
import { setTheme, ThemeToggle } from "./theme-toggle";

type Preview = NavKey | "none";

/**
 * Meni preko cijelog ekrana (dizajn/meni-i-chat.html, 02–03).
 * Otvaranje: panel klizne odozgo (600 ms), linkovi izlaze iz maske redom. Zatvaranje klikom 450 ms, Esc odmah.
 * Dok je otvoren: fokus ostaje u meniju, stranica se ne skroluje, a poslije se fokus vraća na dugme „Meni“.
 */
export function Menu({ open, onClose: onCloseProp, returnFocus }: { open: boolean; onClose: () => void; returnFocus: RefObject<HTMLButtonElement | null> }) {
  const t = useTranslations("Menu");
  const email = useLocale() === "en" ? CONTACT.emailEn : CONTACT.email;
  const tn = useTranslations("Nav");
  const th = useTranslations("Header");
  const pathname = usePathname();
  const root = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const [preview, setPreview] = useState<Preview>("none");
  const [instant, setInstant] = useState(false);
  // Slike u pregledima se učitavaju tek kad se meni prvi put otvori (ne usporavaju prvo učitavanje stranice)
  const [seen, setSeen] = useState(false);
  if (open && !seen) setSeen(true);
  const bg = (src: string) => (seen ? { backgroundImage: `url(${src})` } : undefined);
  const wasOpen = useRef(false);

  const onClose = useCallback(() => { setPreview("none"); onCloseProp(); }, [onCloseProp]);

  const current: NavKey | null = pathname.startsWith("/hermes") ? "hermes" : pathname.startsWith("/radovi") ? "radovi" : null;

  // Otvaranje / zatvaranje: skrol stranice, fokus, dugme za chat
  useEffect(() => {
    const lenis = getLenis();
    if (open) {
      wasOpen.current = true;
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
      document.documentElement.dataset.menu = "open";
      const id = window.setTimeout(() => closeBtn.current?.focus(), 350);
      return () => window.clearTimeout(id);
    }
    lenis?.start();
    document.documentElement.style.overflow = "";
    delete document.documentElement.dataset.menu;
    if (wasOpen.current) returnFocus.current?.focus();
  }, [open, returnFocus]);

  // Esc zatvara odmah (tastatura ne čeka animaciju), Tab ostaje u meniju
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setInstant(true);
        onClose();
        requestAnimationFrame(() => requestAnimationFrame(() => setInstant(false)));
        return;
      }
      if (e.key !== "Tab" || !root.current) return;
      const items = [...root.current.querySelectorAll<HTMLElement>("a[href], button")].filter((el) => el.offsetParent !== null);
      const i = items.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); items[items.length - 1]?.focus(); }
      else if (!e.shiftKey && i === items.length - 1) { e.preventDefault(); items[0]?.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const services = t.raw("services") as string[];
  // Drugo dugme u meniju: chat, a dok je isključen, razgovor
  const second = CHAT_ENABLED ? (
    <button type="button" className="btn btn-s" onClick={() => { onClose(); window.setTimeout(openChat, 60); }}>{t("ctaChat")}</button>
  ) : (
    <Link className="btn btn-s" href="/#kontakt" onClick={onClose}>{t("ctaCall")}</Link>
  );

  return (
    <div
      ref={root}
      id="site-menu"
      className={`mn-live${open ? " open" : ""}${instant ? " instant" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={t("label")}
      aria-hidden={!open}
      inert={!open}
    >
      <div className="mn">
        <div className="top">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo/logo-tamna-pozadina.svg" alt="Vladan Đurović" width={91} height={40} loading="lazy" />
          <div className="right">
            <LangSwitch />
            <ThemeToggle />
            <button ref={closeBtn} type="button" className="close" onClick={onClose}>
              <span className="x" aria-hidden="true" />
              {th("close")}
            </button>
          </div>
        </div>

        <div className="body">
          <nav className="mn-nav" aria-label={t("label")} onMouseLeave={() => setPreview("none")}>
            {NAV.map((item, i) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={onClose}
                onMouseEnter={() => setPreview(item.key)}
                onFocus={() => setPreview(item.key)}
                aria-current={current === item.key ? "page" : undefined}
              >
                <span className="no">{String(i + 1).padStart(2, "0")}</span>
                <span className="t">{tn(item.key)}</span>
                {current === item.key ? (
                  <span className="cur"><i />{tn("here")}</span>
                ) : (
                  <span className="go" aria-hidden="true">{tn("view")}</span>
                )}
              </Link>
            ))}
          </nav>

          <aside>
            <div className="pv-box" aria-hidden="true">
              <div className={`p p-none${preview === "none" ? " on" : ""}`}>
                <span className="pl">{t("noneLabel")}</span>
                <b>{t("noneText")}</b>
              </div>
              <div className={`p${preview === "usluge" ? " on" : ""}`}>
                <span className="pl">{t("uslugeLabel")}</span>
                <div className="svc">
                  {services.map((s, i) => <span key={s}><em>{String(i + 1).padStart(2, "0")}</em>{s}</span>)}
                </div>
              </div>
              <div className={`p${preview === "radovi" ? " on" : ""}`}>
                <span className="pl">{t("radoviLabel")}</span>
                <div className="works">
                  <div style={bg("/images/rad-stara-varos.webp")}><span>STARA VAROŠ</span></div>
                  <div style={bg("/images/rad-luka.webp")}><span>LUKA GLAVČIĆ</span></div>
                  <div style={bg("/images/rad-generator.webp")}><span>GENERATOR</span></div>
                </div>
              </div>
              <div className={`p${preview === "hermes" ? " on" : ""}`}>
                <span className="pl">{t("hermesLabel")}</span>
                <div className="hm">
                  <span className="chief">Chief</span>
                  <div className="row"><span>Learning</span><span>Accountab.</span><span className="hot">Webchat</span><span className="soon">Research</span><span className="soon">Career</span></div>
                </div>
              </div>
              <div className={`p p-img${preview === "oMeni" ? " on" : ""}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {seen && <img src="/images/kolaz-kotor.webp" alt="" />}
                <span className="pl">{t("oMeniLabel")}</span>
              </div>
              <div className={`p p-img${preview === "kontakt" ? " on" : ""}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {seen && <img src="/images/kontakt-upitnik.webp" alt="" style={{ objectPosition: "center top" }} />}
                <span className="pl">{t("kontaktLabel")}</span>
              </div>
            </div>
            <div className="cta">
              <p><b>{t("ctaTitle")}</b> {t("ctaText")}</p>
              <div className="btns">
                <Link className="btn btn-lime" href="/#kontakt" onClick={onClose}>{t("ctaInquiry")}</Link>
                {second}
              </div>
            </div>
          </aside>

          <div className="ph-extra">
            <Link className="btn btn-lime" href="/#kontakt" onClick={onClose}>{t("ctaInquiry")}</Link>
            {second}
            <div className="set">
              <LangSwitch className="seg" />
              <div className="seg" role="group" aria-label={th("theme")}>
                <button type="button" className="t-light" onClick={() => setTheme("light")}>{t("light")}</button>
                <button type="button" className="t-dark" onClick={() => setTheme("dark")}>{t("dark")}</button>
              </div>
            </div>
          </div>
        </div>

        <div className="bottom">
          <span className="links">
            <a href={`mailto:${email}`}>{email}</a>
            <a href={CONTACT.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          </span>
          <span className="place">{t("place")} · © 2026</span>
        </div>
      </div>
    </div>
  );
}
