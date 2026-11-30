"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { EMAIL_RE, LIMITS } from "@/lib/inquiry/schema";
import { THANKS_KEY, type ThanksData } from "@/lib/inquiry/thanks";
import { throughCurtain } from "@/lib/curtain";

/*
  Upitnik u 7 koraka (dizajn/pocetna.html i tekstovi/pocetna.md, S.11): 5 pitanja, opis, kontakt.
  - Pitanje sa jednim odgovorom samo prelazi dalje; „Nešto drugo“ otvara polje za upis i ne prelazi.
  - Odgovori se biraju i tasterima A, B, C… dok je fokus u upitniku.
  - Slanje ide na /api/upit, pa na /hvala. Ako slanje ne uspije, posljednji ekran NE tvrdi da je išta poslato,
    nego nudi da se isti odgovori pošalju mejlom.
  - Novi korak ulazi iz smjera kretanja (dizajn/plan-animacija.md, S.11; stilovi u motion.css).
*/

type Option = { label: string; small?: string; other?: boolean };
type Question = { title: string; hint: string; multi?: boolean; options: Option[]; otherPlaceholder?: string; otherLabel?: string };

const TOTAL = 7;
const DONE = TOTAL + 1;
const now = () => Date.now(); // van komponente, zbog pravila react-hooks/purity

export function Quiz() {
  const t = useTranslations("Home.contact");
  const questions = t.raw("questions") as Question[];
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<number[][]>(() => questions.map(() => []));
  const [other, setOther] = useState<string[]>(() => questions.map(() => ""));
  const [text, setText] = useState("");
  const [person, setPerson] = useState({ name: "", email: "", phone: "", ok: false });
  const [error, setError] = useState("");
  const [dir, setDir] = useState<"" | "fwd" | "bwd">("");
  const box = useRef<HTMLFormElement>(null);
  const auto = useRef(0);
  const moved = useRef(false);
  const [sending, setSending] = useState(false);
  const busy = useRef(false);
  const opened = useRef(0);
  const trap = useRef<HTMLInputElement>(null);
  const locale = useLocale();
  const router = useRouter();
  useEffect(() => { opened.current = now(); }, []);

  const send = async () => {
    if (busy.current) return;
    busy.current = true;
    setSending(true);
    try {
      const res = await fetch("/api/upit", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          locale, answers, other, message: text, name: person.name, email: person.email.trim(), phone: person.phone,
          consent: person.ok, website: trap.current?.value ?? "", elapsed: now() - opened.current,
        }),
        signal: AbortSignal.timeout(25_000),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error);
      const thanks: ThanksData = {
        name: person.name.trim(), email: person.email.trim(), at: now(), steps: data.steps,
        need: questions[0].options[answers[0][0]].label,
      };
      sessionStorage.setItem(THANKS_KEY, JSON.stringify(thanks));
      const href = locale === "en" ? "/en/hvala" : "/hvala";
      if (!throughCurtain(href)) router.push("/hvala");
    } catch {
      busy.current = false;
      setSending(false);
      go(DONE);
    }
  };

  const qi = step - 1;
  const q = step <= questions.length ? questions[qi] : null;
  const otherOn = !!q && answers[qi].some((i) => q.options[i].other);

  const go = (n: number) => {
    clearTimeout(auto.current);
    moved.current = true;
    setError("");
    setDir(n >= step ? "fwd" : "bwd");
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
    if (step === TOTAL) return void send();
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
        <div className={`qin ${dir}`} key={step}>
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
                <input type="text" autoFocus maxLength={LIMITS.other} value={other[qi]} placeholder={q.otherPlaceholder} aria-label={q.otherLabel}
                  onChange={(e) => { setError(""); setOther(other.map((v, j) => (j === qi ? e.target.value : v))); }} />
              </div>
            )}
          </>
        )}

        {step === 6 && (
          <>
            <h3>{t("describe.title")}</h3>
            <p className="hint">{t("describe.hint")}</p>
            <textarea maxLength={LIMITS.message} value={text} onChange={(e) => setText(e.target.value)} placeholder={t("describe.placeholder")} aria-label={t("describe.title")} />
          </>
        )}

        {step === TOTAL && (
          <>
            <h3>{t("fields.title")}</h3>
            <p className="hint">{t("fields.hint")}</p>
            <div className="fields">
              <div className="row2">
                <label><span>{t("fields.name")} *</span><input type="text" autoComplete="name" maxLength={LIMITS.name} value={person.name} onChange={(e) => setPerson({ ...person, name: e.target.value })} /></label>
                <label><span>{t("fields.email")} *</span><input type="email" autoComplete="email" maxLength={LIMITS.email} value={person.email} onChange={(e) => setPerson({ ...person, email: e.target.value })} /></label>
              </div>
              <label><span>{t("fields.phone")}</span><input type="tel" autoComplete="tel" maxLength={LIMITS.phone} value={person.phone} onChange={(e) => setPerson({ ...person, phone: e.target.value })} /></label>
              <label className="consent">
                <input type="checkbox" checked={person.ok} onChange={(e) => setPerson({ ...person, ok: e.target.checked })} />
                <span>{t("fields.consent")} <Link href="/privatnost" target="_blank">{t("fields.privacy")}</Link>.</span>
              </label>
              {/* zamka za botove: ljudi ovo polje ne vide i ne mogu do njega tastaturom */}
              <input ref={trap} className="trap" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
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

        </div>

        <p className="err" role="alert">{error}</p>
      </div>

      <div className="qnav">
        <button className="back" type="button" disabled={sending} onClick={() => go(Math.max(1, step - 1))} style={{ visibility: step === 1 ? "hidden" : "visible" }}>{t("back")}</button>
        {q && <span className="tipkb">{t("tip")}</span>}
        {step <= TOTAL && (
          <button className="btn btn-p" type="submit" disabled={sending}>
            {sending ? t("sending") : step === TOTAL ? t("finish") : step === 6 && !text.trim() ? t("skip") : t("next")}
          </button>
        )}
      </div>
    </form>
  );
}
