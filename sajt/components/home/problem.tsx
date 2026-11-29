"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import "./problem.css";

/*
  S.01 Problem (dizajn/pocetna.html): naslov lijevo stoji (sticky), desno pravi telefon sa porukama.
  Prekidač „Bez sistema / Sa sistemom“ pokazuje iste poruke bez odgovora i sa automatskim odgovorima.
  Poruke koje stižu dok se skroluje dolaze u fazi 10 (dizajn/plan-animacija.md, S.01).
*/

type Chat = { name: string; time: string; msg: string; reply: string; tag: string };
const AV = ["#E9D9C7", "#D6E2CC", "#DCD7EA", "#F1E3B8"];
const initials = (n: string) => n.split(/\s+/).map((w) => w[0]).join("").replace(".", "").toUpperCase();

export function Problem() {
  const t = useTranslations("Home.problem");
  const [on, setOn] = useState(false);
  const chats = t.raw("chats") as Chat[];
  const tabs = t.raw("tabs") as string[];
  const old = t.raw("old") as { name: string; msg: string };

  return (
    <section className="problem" aria-labelledby="problem-title">
      <div className="wrap">
        <div className="sticky">
          <div className="lbl">{t("label")}</div>
          <h2 className="h2" id="problem-title">{t("title")}</h2>
          <p className="muted">{t("text")}</p>
          <div className="switch" role="group" aria-label={t("switchLabel")}>
            <button type="button" className={on ? "" : "on"} aria-pressed={!on} onClick={() => setOn(false)}>{t("without")}</button>
            <button type="button" className={on ? "on" : ""} aria-pressed={on} onClick={() => setOn(true)}>{t("with")}</button>
          </div>
          <div className="close">{t("closeA")} <span className="mark">{t("closeB")}</span></div>
        </div>

        <figure className="device-wrap" aria-label={t("phoneLabel")}>
          <div className={`device${on ? " with" : ""}`}>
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
                <div className="sub" aria-live="polite">{on ? t("subWith") : t("subWithout")}</div>
              </div>
              <div className="search" aria-hidden="true">{t("search")}</div>
              <ul className="chats">
                {chats.map((c, i) => (
                  <li className="chat" key={c.name}>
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
