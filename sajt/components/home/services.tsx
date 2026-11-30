"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { CHAT_ENABLED } from "@/lib/site";
import { openChat } from "@/lib/chat/open";
import "./services.css";

/*
  S.03 Šta dobijate (dizajn/pocetna.html): šest panela koji se pomjeraju vodoravno.
  - Prevlačenje prstom i trackpadom (scroll-snap); na mišu i strelice ispod. Traka napretka 1/6 … 6/6.
  - Izbor sajt / automatizacija / oboje utiša panele koji ne odgovaraju i pomjeri traku na prvi koji odgovara.
  - Kačenje sekcije na desktopu (GSAP pin) dolazi u fazi 10 (dizajn/plan-animacija.md, S.03).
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
    hs.scrollTo({ left: leftOf(i), behavior: smooth ? "smooth" : "auto" });
  }, []);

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
    <section className="services" id="usluge" aria-labelledby="services-title">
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

      <div className="hscroll" ref={track} data-lenis-prevent-horizontal tabIndex={0}>
        {panels.map((p, i) => (
          <article className={`panel${fits(mode, KINDS[i]) ? "" : " dim"}`} key={p.title}>
            <div className="no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</div>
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
          <button type="button" aria-label={t("prev")} disabled={edge === "start"} onClick={() => step(-1)}>←</button>
          <button type="button" aria-label={t("next")} disabled={edge === "end"} onClick={() => step(1)}>→</button>
        </div>
      </div>
    </section>
  );
}
