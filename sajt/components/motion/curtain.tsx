"use client";

/*
  Prelaz između stranica (plan-animacija.md, 3): limeta zavjesa pređe odozdo, na njoj naziv stranice,
  nova stranica se učita i zavjesa ode nagore. Samo za klik na link ka drugoj stranici istog jezika.
  Nema je za „nazad“ u pregledaču, nove kartice, sidra na istoj stranici i uz „smanji pokrete“.
*/
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { CURTAIN_EVENT } from "@/lib/curtain";
import { alignToHash } from "@/lib/anchor";
import "./motion.css";

const COVER_MS = 350;
const REVEAL_MS = 400;
const EASE = "cubic-bezier(0.77, 0, 0.175, 1)"; // --ease-in-out
/* Web Animations API, a ne GSAP: pokret preko kompozitora ne zastaje dok se nova stranica učitava. */
function slide(el: HTMLElement, from: string, to: string, duration: number) {
  el.getAnimations().forEach((a) => a.cancel());
  return el.animate([{ transform: `translateY(${from})` }, { transform: `translateY(${to})` }], { duration, easing: EASE, fill: "forwards" });
}
/** Ako nova stranica ne stigne, zavjesa ne smije da ostane. */
const GIVE_UP_MS = 4000;
const bare = (path: string) => path.replace(/^\/(en|cnr)(?=\/|$)/, "") || "/";

export function Curtain() {
  const el = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const covering = useRef(false);
  const timer = useRef(0);
  const router = useRouter();
  const pathname = usePathname();
  const nav = useTranslations("Nav");
  const thanks = useTranslations("Thanks");
  const footer = useTranslations("Footer");
  const home = useTranslations("NotFound");

  // naziv stranice na zavjesi, iz postojećih prevoda
  const names = useRef<(path: string) => string>(() => "");
  useEffect(() => {
    names.current = (path) => {
      const p = bare(path);
      if (p === "/") return home("d5");
      if (p === "/hermes") return nav("hermes");
      if (p === "/radovi") return nav("radovi");
      if (p === "/privatnost") return footer("privacy");
      if (p === "/hvala") return thanks("meta");
      if (p === "/radovi/stara-varos") return `${nav("radovi")} · Stara Varoš`;
      if (p === "/radovi/frizeraj") return `${nav("radovi")} · Frizeraj`;
      if (p === "/radovi/dental-studio") return `${nav("radovi")} · Dental Studio`;
      if (p === "/radovi/fitness-coaching") return `${nav("radovi")} · Luka Glavčić`;
      return "";
    };
  });

  const reveal = useRef(() => {});
  useEffect(() => {
    reveal.current = () => {
      if (!covering.current) return;
      covering.current = false;
      clearTimeout(timer.current);
      const box = el.current!;
      slide(box, "0%", "-100%", REVEAL_MS).onfinish = () => (box.style.visibility = "hidden");
    };
  });

  // nova stranica je tu: dok je pokrivena, poravna se na sidro, pa se otkrije
  useEffect(() => {
    if (!covering.current) return;
    const id = window.setTimeout(() => {
      alignToHash();
      reveal.current();
    }, 50);
    return () => clearTimeout(id);
  }, [pathname]);

  useEffect(() => {
    const go = (url: URL) => {
      covering.current = true;
      if (label.current) label.current.textContent = names.current(url.pathname);
      const box = el.current!;
      box.style.visibility = "visible";
      slide(box, "100%", "0%", COVER_MS).onfinish = () => router.push(url.pathname + url.search + url.hash);
      timer.current = window.setTimeout(() => reveal.current(), GIVE_UP_MS);
    };
    const allowed = (url: URL) =>
      url.origin === window.location.origin && bare(url.pathname) !== bare(window.location.pathname) && !matchMedia("(prefers-reduced-motion: reduce)").matches;

    const onClick = (e: MouseEvent) => {
      // detail 0 = Enter na tastaturi: tastatura ne čeka animaciju
      if (e.defaultPrevented || e.detail === 0 || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.("a[href]") as HTMLAnchorElement | null;
      // prekidač jezika (hreflang) mijenja cijeli okvir stranice, pa ide bez zavjese
      if (!a || a.target === "_blank" || a.hasAttribute("download") || a.hreflang) return;
      const url = new URL(a.href);
      if (!allowed(url) || /\.[a-z0-9]+$/i.test(url.pathname)) return;
      e.preventDefault(); // Next Link tada sam ne navigira
      if (!covering.current) go(url);
    };
    // navigacija iz koda (npr. upitnik → /hvala)
    const onRequest = (e: Event) => {
      const url = new URL((e as CustomEvent<string>).detail, window.location.href);
      if (!allowed(url) || covering.current) return;
      e.preventDefault();
      go(url);
    };
    document.addEventListener("click", onClick, true);
    window.addEventListener(CURTAIN_EVENT, onRequest);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener(CURTAIN_EVENT, onRequest);
    };
  }, [router]);

  return (
    <div className="curtain" ref={el} aria-hidden="true">
      <span ref={label} />
    </div>
  );
}
