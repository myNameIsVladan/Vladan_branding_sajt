"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { CHAT_ENABLED } from "@/lib/site";
import { openChat } from "@/lib/chat/open";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";
import "./services.css";
import "@/components/motion/motion.css";

/*
  S.03 Šta dobijate (dizajn/pocetna.html): šest panela koji se pomjeraju vodoravno.
  - Prevlačenje prstom i trackpadom (scroll-snap); na mišu i strelice ispod. Traka napretka 1/6 … 6/6.
  - Izbor sajt / automatizacija / oboje utiša panele koji ne odgovaraju i pomjeri traku na prvi koji odgovara.
  - Desktop: sekcija se zakači i traka ide vodoravno dok se skroluje nadolje (dizajn/plan-animacija.md, S.03),
    a kad skrol stane, poravna se na najbliži panel. Kad sadržaj ne staje u visinu ekrana, nema kačenja.
*/

type Mode = "all" | "sajt" | "auto" | "both";
type Kind = "sajt" | "auto" | "all";
type Panel = { title: string; before: string; after: string; included: string };
const KINDS: Kind[] = ["sajt", "auto", "auto", "auto", "auto", "all"];
const MODES: Mode[] = ["all", "sajt", "auto", "both"];
const CHAT_PANEL = 2; // „Live chat“

const fits = (m: Mode, k: Kind) => m === "all" || m === "both" || k === "all" || k === m;

export function Services() {
  const t = useTranslations("Home.services");
  const panels = t.raw("panels") as Panel[];
  const [mode, setMode] = useState<Mode>("all");
  const [pos, setPos] = useState(1);
  const [edge, setEdge] = useState<"start" | "mid" | "end">("start");
  const track = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);
  const pin = useRef<ScrollTrigger | null>(null);

  // lijeva ivica panela u koordinatama trake (poravnata sa tekstom iznad)
  const leftOf = (i: number) => {
    const hs = track.current!;
    const el = hs.children[i] as HTMLElement;
    return el.offsetLeft - parseFloat(getComputedStyle(hs).paddingLeft);
  };
  const goTo = useCallback((i: number) => {
    const hs = track.current;
    if (!hs) return;
    const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    const st = pin.current;
    // zakačeno: do panela se stiže skrolom stranice, a samo ako je sekcija već u kadru
    if (st) {
      // isActive je netačan baš na početku i kraju, pa se gleda položaj
      if (window.scrollY < st.start - 4 || window.scrollY > st.end + 4) return;
      const max = hs.scrollWidth - hs.clientWidth;
      const y = st.start + (Math.min(max, leftOf(i)) / max) * (st.end - st.start);
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(y, { duration: 0.6 });
      else window.scrollTo({ top: y, behavior: "smooth" });
      return;
    }
    hs.scrollTo({ left: leftOf(i), behavior: smooth ? "smooth" : "auto" });
  }, []);

  useGSAP(() => {
    const sec = section.current!, hs = track.current!;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (min-height: 620px) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      sec.classList.add("m-pinned");
      // ne kači se ako bi dio sadržaja ostao van ekrana
      const content = [...sec.children].reduce((h, c) => h + (c as HTMLElement).offsetHeight + parseFloat(getComputedStyle(c).marginTop), 0);
      if (content + 8 > innerHeight) {
        sec.classList.remove("m-pinned");
        return;
      }
      const max = () => hs.scrollWidth - hs.clientWidth;
      const points = () => KINDS.map((_, i) => Math.min(1, leftOf(i) / max()));
      const tween = gsap.fromTo(hs, { scrollLeft: 0 }, {
        scrollLeft: max, ease: "none",
        scrollTrigger: {
          trigger: sec, start: "top top", end: () => `+=${innerHeight * (KINDS.length - 1)}`, pin: true, scrub: true, invalidateOnRefresh: true,
        },
      });
      pin.current = tween.scrollTrigger!;
      // poravnanje na panel kad skrol stane
      const settle = () => {
        const st = pin.current;
        if (!st?.isActive || st.progress <= 0.005 || st.progress >= 0.995) return;
        const near = points().reduce((a, b) => (Math.abs(b - st.progress) < Math.abs(a - st.progress) ? b : a));
        const y = st.start + near * (st.end - st.start);
        if (Math.abs(y - window.scrollY) < 3) return;
        const lenis = getLenis();
        if (lenis) lenis.scrollTo(y, { duration: 0.45 });
        else window.scrollTo({ top: y, behavior: "smooth" });
      };
      ScrollTrigger.addEventListener("scrollEnd", settle);
      return () => {
        ScrollTrigger.removeEventListener("scrollEnd", settle);
        pin.current = null;
        sec.classList.remove("m-pinned");
        hs.scrollLeft = 0;
      };
    });
  });

  useEffect(() => {
    const hs = track.current!;
    const onScroll = () => {
      const max = hs.scrollWidth - hs.clientWidth;
      const r = max > 0 ? hs.scrollLeft / max : 0;
      setPos(Math.min(KINDS.length, 1 + Math.round(r * (KINDS.length - 1))));
      setEdge(hs.scrollLeft <= 2 ? "start" : hs.scrollLeft >= max - 2 ? "end" : "mid");
    };
    onScroll();
    hs.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { hs.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  const pick = (m: Mode) => {
    setMode(m);
    const first = KINDS.findIndex((k) => fits(m, k));
    if (first >= 0) goTo(first);
  };
  // strelice: na prvi panel čija je ivica dalje od trenutnog položaja
  const step = (dir: 1 | -1) => {
    const hs = track.current!;
    const lefts = KINDS.map((_, i) => leftOf(i));
    const target = dir === 1 ? lefts.findIndex((l) => l > hs.scrollLeft + 8) : lefts.map((l) => l < hs.scrollLeft - 8).lastIndexOf(true);
    if (target >= 0) goTo(target);
  };

  return (
    <section ref={section} className="services" id="usluge" aria-labelledby="services-title">
      <div className="wrap top">
        <div>
          <div className="lbl">{t("label")}</div>
          <h2 className="h2" id="services-title">{t("titleA")} <em className="s">{t("titleEm")}</em> {t("titleB")}</h2>
        </div>
        <div className="lbl" aria-hidden="true">{t("scroll")}</div>
      </div>

      <div className="wrap modes">
        <div className="pills" role="group" aria-label={t("modesLabel")}>
          {MODES.map((m) => (
            <button key={m} type="button" className={mode === m ? "on" : ""} aria-pressed={mode === m} onClick={() => pick(m)}>
              {t(`modes.${m}`)}
            </button>
          ))}
        </div>
        <p className="note" aria-live="polite">{t(`notes.${mode}`)}</p>
      </div>

      {/* zakačena traka: kad tastatura uđe u panel, stranica se pomjeri do njega */}
      <div className="hscroll" ref={track} data-lenis-prevent-horizontal tabIndex={0} onFocus={(e) => {
        const i = [...e.currentTarget.children].findIndex((c) => c !== e.target && c.contains(e.target));
        if (i >= 0 && pin.current) goTo(i);
      }}>
        {panels.map((p, i) => (
          <article className={`panel${fits(mode, KINDS[i]) ? "" : " dim"}`} key={p.title}>
            <div className="no" aria-hidden="true" data-no={String(i + 1).padStart(2, "0")} />
            <div>
              <span className={`kind k-${KINDS[i]}`}>{t(`kinds.${KINDS[i]}`)}</span>
              <h3>{p.title}</h3>
              <div className="ba">
                <div className="b"><span className="lbl">{t("before")}</span>{p.before}</div>
                <div className="a"><span className="lbl">{t("after")}</span>{p.after}</div>
              </div>
              <p className="incl"><span className="lbl">{t("included")} · </span>{p.included}</p>
              {CHAT_ENABLED && i === CHAT_PANEL && (
                <button className="try-chat" type="button" onClick={openChat}><span className="dot" />{t("tryChat")}</button>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="wrap progress">
        <span className="lbl">{pos} / {KINDS.length}</span>
        <div className="track"><div className="fill" style={{ transform: `scaleX(${pos / KINDS.length})` }} /></div>
        <div className="arrows">
          {/* aria-disabled, a ne disabled: dugme koje postane neaktivno pod fokusom bi ga izgubilo */}
          <button type="button" aria-label={t("prev")} aria-disabled={edge === "start"} onClick={() => step(-1)}>←</button>
          <button type="button" aria-label={t("next")} aria-disabled={edge === "end"} onClick={() => step(1)}>→</button>
        </div>
      </div>
    </section>
  );
}
