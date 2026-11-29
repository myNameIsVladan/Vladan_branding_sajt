"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

/*
  Upitnik u 7 koraka (dizajn/pocetna.html i tekstovi/pocetna.md, S.11): 5 pitanja, opis, kontakt.
  - Pitanje sa jednim odgovorom samo prelazi dalje; „Nešto drugo“ otvara polje za upis i ne prelazi.
  - Odgovori se biraju i tasterima A, B, C… dok je fokus u upitniku.
  ❓ Faza 7: slanje u API (mejl potvrde, Telegram, baza) i /hvala. Dok toga nema, posljednji ekran NE tvrdi da je
  išta poslato, nego nudi da se isti odgovori pošalju mejlom.
  Prelazi između koraka dolaze u fazi 10 (dizajn/plan-animacija.md, S.11).
*/

type Option = { label: string; small?: string; other?: boolean };
type Question = { title: string; hint: string; multi?: boolean; options: Option[]; otherPlaceholder?: string; otherLabel?: string };

const TOTAL = 7;
const DONE = TOTAL + 1;
const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export function Quiz() {
  const t = useTranslations("Home.contact");
  const questions = t.raw("questions") as Question[];
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<number[][]>(() => questions.map(() => []));
  const [other, setOther] = useState<string[]>(() => questions.map(() => ""));
  const [text, setText] = useState("");
  const [person, setPerson] = useState({ name: "", email: "", phone: "", ok: false });
  const [error, setError] = useState("");
  const box = useRef<HTMLFormElement>(null);
  const auto = useRef(0);
  const moved = useRef(false);

  const qi = step - 1;
  const q = step <= questions.length ? questions[qi] : null;
  const otherOn = !!q && answers[qi].some((i) => q.options[i].other);

  const go = (n: number) => {
    clearTimeout(auto.current);
    moved.current = true;
    setError("");
    setStep(n);
  };
  useEffect(() => () => clearTimeout(auto.current), []);
  // poslije promjene koraka fokus ostaje u upitniku (stara dugmad više ne postoje)
  useEffect(() => {
    if (!moved.current) return;
    if (!box.current?.contains(document.activeElement)) box.current?.focus({ preventScroll: true });
  }, [step]);

  const pick = (i: number) => {
    if (!q) return;
    clearTimeout(auto.current);
    setError("");
    const cur = answers[qi];
    const next = q.multi ? (cur.includes(i) ? cur.filter((x) => x !== i) : [...cur, i].sort()) : [i];
    setAnswers(answers.map((a, j) => (j === qi ? next : a)));
    if (!q.multi && !q.options[i].other) auto.current = window.setTimeout(() => go(step + 1), 260);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (q) {
      if (!answers[qi].length) return setError(t("errors.pick"));
      if (otherOn && !other[qi].trim()) return setError(t("errors.other"));
    }
    if (step === TOTAL) {
      if (!person.name.trim()) return setError(t("errors.name"));
      if (!EMAIL_RE.test(person.email.trim())) return setError(t("errors.email"));
      if (!person.ok) return setError(t("errors.consent"));
    }
    go(step + 1);
  };

  const onKey = (e: KeyboardEvent) => {
    const el = e.target as HTMLElement;
    if (!q || e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1 || el.tagName === "INPUT" || el.tagName === "TEXTAREA") return;
    const i = e.key.toUpperCase().charCodeAt(0) - 65;
    if (i >= 0 && i < q.options.length) { e.preventDefault(); pick(i); }
  };

  // mejl sa svim odgovorima (dok nema slanja sa sajta)
  const mailto = () => {
    const lines = questions.map((x, j) => {
      const a = answers[j].map((i) => (x.options[i].other ? `${x.options[i].label}: ${other[j].trim()}` : x.options[i].label)).join(", ");
      return `${x.title} ${a}`;
    });
    if (text.trim()) lines.push(`${t("describe.title")}: ${text.trim()}`);
    lines.push("", `${t("fields.name")}: ${person.name.trim()}`, `${t("fields.email")}: ${person.email.trim()}`);
    if (person.phone.trim()) lines.push(`${t("fields.phoneShort")}: ${person.phone.trim()}`);
    return `mailto:${t("email")}?subject=${encodeURIComponent(t("done.subject"))}&body=${encodeURIComponent(lines.join("\n"))}`;
  };

  return (
    <form className="quiz" ref={box} onSubmit={submit} onKeyDown={onKey} tabIndex={-1} noValidate>
      <div className="qbar">
        <span className="lbl">{step > TOTAL ? "✓" : `${step} / ${TOTAL}`}</span>
        <div className="track"><div className="fill" style={{ transform: `scaleX(${Math.min(1, step / TOTAL)})` }} /></div>
      </div>

      <div className="qstep" aria-live="polite">
        {q && (
          <>
            <h3>{q.title}</h3>
            <p className="hint">{q.hint}</p>
            <div className={`opts${qi < 2 ? " two" : ""}`} role="group" aria-label={q.title}>
              {q.options.map((o, i) => (
                <button className="opt" type="button" key={o.label} aria-pressed={answers[qi].includes(i)} onClick={() => pick(i)}>
                  <span className="key" aria-hidden="true">{String.fromCharCode(65 + i)}</span>
                  <span>{o.label}{o.small && <small>{o.small}</small>}</span>
                </button>
              ))}
            </div>
            {otherOn && (
              <div className="other">
                <input type="text" autoFocus value={other[qi]} placeholder={q.otherPlaceholder} aria-label={q.otherLabel}
                  onChange={(e) => { setError(""); setOther(other.map((v, j) => (j === qi ? e.target.value : v))); }} />
              </div>
            )}
          </>
        )}

        {step === 6 && (
          <>
            <h3>{t("describe.title")}</h3>
            <p className="hint">{t("describe.hint")}</p>
            <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder={t("describe.placeholder")} aria-label={t("describe.title")} />
          </>
        )}

        {step === TOTAL && (
          <>
            <h3>{t("fields.title")}</h3>
            <p className="hint">{t("fields.hint")}</p>
            <div className="fields">
              <div className="row2">
                <label><span>{t("fields.name")} *</span><input type="text" autoComplete="name" value={person.name} onChange={(e) => setPerson({ ...person, name: e.target.value })} /></label>
                <label><span>{t("fields.email")} *</span><input type="email" autoComplete="email" value={person.email} onChange={(e) => setPerson({ ...person, email: e.target.value })} /></label>
              </div>
              <label><span>{t("fields.phone")}</span><input type="tel" autoComplete="tel" value={person.phone} onChange={(e) => setPerson({ ...person, phone: e.target.value })} /></label>
              <label className="consent">
                <input type="checkbox" checked={person.ok} onChange={(e) => setPerson({ ...person, ok: e.target.checked })} />
                <span>{t("fields.consent")} <Link href="/privatnost">{t("fields.privacy")}</Link>.</span>
              </label>
            </div>
          </>
        )}

        {step === DONE && (
          <>
            <h3>{t("done.title")}</h3>
            <p className="hint">{t("done.text")}</p>
            <a className="btn btn-lime send" href={mailto()}>{t("done.send")}</a>
            <p className="hint">{t("done.fallback")} <a href={`mailto:${t("email")}`}>{t("email")}</a></p>
          </>
        )}

        <p className="err" role="alert">{error}</p>
      </div>

      <div className="qnav">
        <button className="back" type="button" onClick={() => go(Math.max(1, step - 1))} style={{ visibility: step === 1 ? "hidden" : "visible" }}>{t("back")}</button>
        {q && <span className="tipkb">{t("tip")}</span>}
        {step <= TOTAL && (
          <button className="btn btn-p" type="submit">
            {step === TOTAL ? t("finish") : step === 6 && !text.trim() ? t("skip") : t("next")}
          </button>
        )}
      </div>
    </form>
  );
}
