"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { ScrollTrigger } from "@/lib/gsap";
import "./problem.css";

// useLayoutEffect samo u pretraživaču (na serveru ne postoji), da se početno stanje postavi prije prvog crtanja
const useIsoLayout = typeof window !== "undefined" ? useLayoutEffect : useEffect;
// Desktop: telefon je zakačen (sticky) i cijeli u ekranu dok traje priča; pragovi su napredak kroz taj dio.
const IN_AT = [0.08, 0.2, 0.32, 0.44]; // svaka poruka stiže
const SYS_AT = 0.58; // sistem odgovori na sve (ostatak puta se gleda gotov telefon)

/*
  S.01 Problem (dizajn/pocetna.html): naslov lijevo stoji (sticky), desno pravi telefon sa porukama.
  Prekidač „Bez sistema / Sa sistemom“ pokazuje iste poruke bez odgovora i sa automatskim odgovorima.
  Animacija (dizajn/plan-animacija.md, S.01):
  - Desktop: naslov i telefon su zakačeni (sticky) i telefon je cijeli u ekranu; dok se skroluje, poruke stižu jedna po jedna,
    brojač ih broji, a zatim sistem odgovori na svaku redom (80 ms razmak). Na skrol nagore sve se vraća.
  - Telefon (i uski ekrani): bez praćenja skrola; niz se odigra jednom kad je telefon 70 % u ekranu.
  - Smanji pokrete: odmah završno stanje (poruke sa odgovorima). Prekidač radi uvijek.
*/

type Chat = { name: string; time: string; msg: string; reply: string; tag: string };
const AV = ["#E9D9C7", "#D6E2CC", "#DCD7EA", "#F1E3B8"];
const initials = (n: string) => n.split(/\s+/).map((w) => w[0]).join("").replace(".", "").toUpperCase();

export function Problem() {
  const t = useTranslations("Home.problem");
  const [on, setOn] = useState(false);
  const [shown, setShown] = useState(4); // koliko je poruka stiglo (na serveru sve, bez JS-a se vidi cijeli telefon)
  const [replied, setReplied] = useState(0); // koliko poruka je već dobilo automatski odgovor
  const sec = useRef<HTMLElement>(null);
  // uključi/isključi sistem; pri isključivanju se odgovori brišu odmah
  const setSystem = (o: boolean) => { setOn(o); if (!o) setReplied(0); };
  const dev = useRef<HTMLDivElement>(null);

  // odgovori stižu redom (80 ms razmak) kad se uključi sistem; gase se odmah kad se isključi
  useEffect(() => {
    if (!on) return;
    let i = 0;
    const id = window.setInterval(() => { i++; setReplied(i); if (i >= 4) clearInterval(id); }, 80);
    return () => clearInterval(id);
  }, [on]);

  useIsoLayout(() => {
    const el = sec.current, phone = dev.current;
    if (!el || !phone) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setShown(4); setSystem(true); return; }
    setShown(0);
    // telefon i uski ekrani: niz jednom, kad je telefon 40 % u ekranu
    if (innerWidth <= 860) {
      const timers: number[] = [];
      const io = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        IN_AT.forEach((_, i) => timers.push(window.setTimeout(() => setShown(i + 1), 300 + i * 500)));
        timers.push(window.setTimeout(() => setSystem(true), 300 + IN_AT.length * 500 + 300));
      }, { threshold: 0.7 }); // niz kreće tek kad je telefon skoro cijeli u ekranu
      io.observe(phone);
      return () => { io.disconnect(); timers.forEach(clearTimeout); };
    }
    // desktop: stanje prati skrol kroz sekciju (i unazad)
    let lastN = -1, lastOn: boolean | null = null;
    const st = ScrollTrigger.create({
      trigger: el.querySelector(".wrap"), start: "top 15%", end: "bottom bottom",
      onUpdate: ({ progress: p }) => {
        const n = IN_AT.filter((x) => p >= x).length;
        if (n !== lastN) { lastN = n; setShown(n); }
        const o = p >= SYS_AT;
        if (o !== lastOn) { lastOn = o; setSystem(o); }
      },
    });
    return () => st.kill();
  }, []);
  const chats = t.raw("chats") as Chat[];
  const tabs = t.raw("tabs") as string[];
  const old = t.raw("old") as { name: string; msg: string };

  return (
    <section className="problem" aria-labelledby="problem-title" ref={sec}>
      <div className="wrap">
        <div className="sticky">
          <div className="lbl">{t("label")}</div>
          <h2 className="h2" id="problem-title">{t("title")}</h2>
          <p className="muted">{t("text")}</p>
          <div className="switch" role="group" aria-label={t("switchLabel")}>
            <button type="button" className={on ? "" : "on"} aria-pressed={!on} onClick={() => setSystem(false)}>{t("without")}</button>
            <button type="button" className={on ? "on" : ""} aria-pressed={on} onClick={() => setSystem(true)}>{t("with")}</button>
          </div>
          <div className="close">{t("closeA")} <span className="mark">{t("closeB")}</span></div>
        </div>

        <figure className="device-wrap" aria-label={t("phoneLabel")}>
          <div className={`device${on ? " with" : ""}`} ref={dev}>
            <div className="screen">
              <div className="island" />
              <div className="sbar" aria-hidden="true">
                <span>07:42</span>
                <span className="ic">
                  <svg width="18" height="11" viewBox="0 0 18 11"><rect x="0" y="7" width="3" height="4" rx="1" fill="#141414" /><rect x="5" y="5" width="3" height="6" rx="1" fill="#141414" /><rect x="10" y="2.5" width="3" height="8.5" rx="1" fill="#141414" /><rect x="15" y="0" width="3" height="11" rx="1" fill="#141414" /></svg>
                  <svg width="16" height="12" viewBox="0 0 16 12"><path d="M8 11.5 5.6 9a3.4 3.4 0 0 1 4.8 0zM3.4 6.8a6.5 6.5 0 0 1 9.2 0l-1.4 1.4a4.5 4.5 0 0 0-6.4 0zM1 4.4a9.9 9.9 0 0 1 14 0l-1.4 1.4a7.9 7.9 0 0 0-11.2 0z" fill="#141414" /></svg>
                  <svg width="27" height="13" viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.5" fill="none" stroke="#141414" opacity=".4" /><rect x="2" y="2" width="16" height="9" rx="2" fill="#141414" /><rect x="25" y="4.5" width="1.6" height="4" rx=".8" fill="#141414" opacity=".4" /></svg>
                </span>
              </div>
              <div className="notif" aria-hidden={!on}>
                <span className="ico">✓</span>
                <span><b>{t("notifTitle")}</b>{t("notifText")}</span>
              </div>
              <div className="app-h">
                <div className="top" aria-hidden="true"><span>{t("edit")}</span><span>✎</span></div>
                <h3>{t("app")}</h3>
                {/* brojač: novi tekst klizne odozdo (key = tekst, pa se animacija pokrene pri svakoj promjeni) */}
                <div className="sub" aria-live="polite"><span key={on ? "w" : shown}>{on && replied >= 4 ? t("subWith") : t("unread", { n: shown })}</span></div>
              </div>
              <div className="search" aria-hidden="true">{t("search")}</div>
              <ul className="chats">
                {chats.map((c, i) => (
                  <li className={`chat${i < shown ? " in" : ""}${on && i < replied ? " rep" : ""}`} key={c.name}>
                    <div className="av" style={{ background: AV[i] }} aria-hidden="true">{initials(c.name)}</div>
                    <div>
                      <b>{c.name}</b>
                      <div className="pv in">{c.msg}</div>
                      <div className="pv auto"><i>{t("auto")}</i> {c.reply}</div>
                    </div>
                    <div className="meta">{c.time}<span className="badge">1</span><span className="done">{c.tag}</span></div>
                  </li>
                ))}
                <li className="chat old">
                  <div className="av" style={{ background: "#E4E1D8" }} aria-hidden="true">{initials(old.name)}</div>
                  <div><b>{old.name}</b><div className="pv">{old.msg}</div></div>
                  <div className="meta">{t("yesterday")}</div>
                </li>
              </ul>
              <div className="tabs" aria-hidden="true">
                <span className="on"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 5h16v11H8l-4 4z" /></svg>{tabs[0]}</span>
                <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4" /></svg>{tabs[1]}</span>
                <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="3" /><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4" /></svg>{tabs[2]}</span>
              </div>
              <div className="home-ind" />
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}
