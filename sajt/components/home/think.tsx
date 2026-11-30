"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { gsap, useGSAP } from "@/lib/gsap";
import { whenNear } from "@/lib/near";
import "./think.css";

/*
  S.02 Kako razmišljam (dizajn/pocetna.html, dizajn/plan-animacija.md → S.02).
  - Riječi prelaze iz blijede u punu (opacity 0.22 → 1, po riječima, scrub) dok pasus prolazi od 80 % do 35 % visine ekrana.
    Mijenja se samo prozirnost, ne boja (jeftinije za crtanje).
  - Na kraju „zaposleni koji ne spava“ dobija limeta marker riječ po riječ, s lijeva na desno; na skrol nagore se gasi.
  - Poslije markera se potpis ispisuje s lijeva na desno (clip-path), kao da se piše rukom.
  - Smanji pokrete: tekst pun, marker i potpis na mjestu.
*/

const words = (s: string) => s.split(/\s+/).filter(Boolean);

export function Think() {
  const t = useTranslations("Home.think");
  const root = useRef<HTMLElement>(null);

  useGSAP(
    (context) => {
      const el = root.current!;
      const p = el.querySelector<HTMLElement>(".manifest")!;
      const ws = el.querySelectorAll<HTMLElement>(".manifest .wd");
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) { p.classList.add("lit"); el.classList.add("signed"); return; }
      return whenNear(el, () => context.add(() => {
      gsap.fromTo(
        ws,
        { opacity: 0.22 },
        {
          opacity: 1, ease: "none", stagger: 0.1,
          scrollTrigger: {
            trigger: p, start: "top 80%", end: "top 35%", scrub: true,
            // kad se pasus „upali“ do kraja, marker ide riječ po riječ; nagore se gasi
            onLeave: () => { p.classList.add("lit"); el.classList.add("signed"); },
            onEnterBack: () => { p.classList.remove("lit"); el.classList.remove("signed"); },
          },
        },
      );
      }));
    },
    { scope: root },
  );

  const w = (s: string, cls = "", base = 0) =>
    words(s).map((x, i) => (
      <span key={`${cls}${i}`} className={`wd ${cls}`.trim()} style={cls === "mw" ? ({ "--i": base + i } as React.CSSProperties) : undefined}>{x}</span>
    ));
  const join = (arr: React.ReactNode[]) => arr.flatMap((n, i) => (i ? [" ", n] : [n]));

  return (
    <section className="think grid-bg" aria-label={t("label")} ref={root}>
      <div className="wrap">
        <div className="lbl">{t("label")}</div>
        <p className="manifest">
          {join(w(t("a")))} <span className="dim">{join(w(t("dim")))}</span> {join(w(t("b")))}{" "}
          <span className="hl">{join(w(t("mark"), "mw"))}</span>
        </p>
        {/* potpis: SVG kao maska, pa uzima boju teksta iz teme */}
        <div className="sig" role="img" aria-label="Vladan Đurović" />
      </div>
    </section>
  );
}
