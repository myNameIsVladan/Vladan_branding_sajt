"use client";

/**
 * Live chat (dizajn/meni-i-chat.html, 04–05). Vladan odgovara prvi, poslije 2 minuta preuzima Hermes.
 * Posjetilac uvijek vidi s kim piše. Esc zatvara odmah. Na telefonu prozor ide preko cijelog ekrana.
 * Zaglavlje ne tvrdi da je Vladan tu dok se stvarno nije javio.
 */
import { Fragment, useCallback, useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { CALL_URL, CONTACT } from "@/lib/site";
import { getLenis } from "@/lib/lenis";
import { EMAIL_RE } from "@/lib/inquiry/schema";
import { OPEN_CHAT_EVENT } from "@/lib/chat/open";
import { CHAT_MAX_TEXT, CHAT_WAIT_SECONDS, type ChatAuthor, type ChatMessage, type SystemCode } from "@/lib/chat/types";
import { useChat } from "./use-chat";
import "./chat.css";

const VLADAN_HERE_MS = 10 * 60 * 1000;

const Avatar = ({ dot }: { dot?: boolean }) => (
  <span className="av">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/images/avatar-vladan.webp" alt="" width={40} height={40} />
    {dot && <span className="st" />}
  </span>
);
const HermesAvatar = () => (
  <span className="stack" aria-hidden="true">
    <Avatar />
    <span className="hm-mark">H</span>
  </span>
);

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d={d} /></svg>
);

export function Chat() {
  const t = useTranslations("Chat");
  const locale = useLocale();
  const email = locale === "en" ? CONTACT.emailEn : CONTACT.email;
  const [open, setOpen] = useState(false);
  const [instant, setInstant] = useState(false);
  const [unread, setUnread] = useState(0);
  const [peek, setPeek] = useState<ChatMessage | null>(null);
  const [text, setText] = useState("");
  const [askMail, setAskMail] = useState(false);
  const [clock, setClock] = useState(0);
  const openRef = useRef(false);
  const wasOpen = useRef(false);
  const input = useRef<HTMLTextAreaElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const body = useRef<HTMLDivElement>(null);

  const { messages, meta, pending, error, send, sendEmail } = useChat(open, locale, (fresh) => {
    const replies = fresh.filter((m) => m.od === "vladan" || m.od === "hermes");
    if (!replies.length || openRef.current) return;
    setUnread((n) => n + replies.length);
    setPeek(replies[replies.length - 1]);
  });

  const show = useCallback(() => {
    setInstant(false);
    setUnread(0);
    setPeek(null);
    setOpen(true);
  }, []);

  useEffect(() => {
    window.addEventListener(OPEN_CHAT_EVENT, show);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, show);
  }, [show]);

  // Fokus, i na telefonu zaustavljanje skrola stranice ispod prozora
  useEffect(() => {
    openRef.current = open;
    if (!open) {
      if (wasOpen.current) launcher.current?.focus({ preventScroll: true });
      return;
    }
    wasOpen.current = true;
    const phone = window.matchMedia("(max-width: 860px)").matches;
    if (phone) {
      getLenis()?.stop();
      document.documentElement.style.overflow = "hidden";
    }
    // na telefonu se tastatura ne otvara sama
    const id = phone ? undefined : window.setTimeout(() => input.current?.focus(), 200);
    return () => {
      if (id) window.clearTimeout(id);
      if (phone) {
        getLenis()?.start();
        document.documentElement.style.overflow = "";
      }
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      // meni ima prednost: kad je otvoren, Esc zatvara njega
      if (e.key !== "Escape" || document.documentElement.dataset.menu === "open") return;
      setInstant(true);
      setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // Sat za odbrojavanje i status „Vladan je tu“
  useEffect(() => {
    if (!open) return;
    const tick = () => setClock(Date.now());
    const first = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 1000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, [open, meta.deadline]);

  const count = messages.length + pending.length;
  useEffect(() => {
    const el = body.current;
    if (el && open) el.scrollTop = el.scrollHeight;
  }, [count, open, meta.pise, askMail]);

  const submit = (e?: FormEvent) => {
    e?.preventDefault();
    const value = text.trim();
    if (!value) return;
    send(value);
    setText("");
    if (input.current) input.current.style.height = "";
  };
  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) submit(e);
  };

  const hermes = meta.stanje === "hermes";
  const lastVladan = messages.findLast((m) => m.od === "vladan");
  const vladanHere = meta.stanje === "vladan" && !!lastVladan && clock - Date.parse(lastVladan.stigla) < VLADAN_HERE_MS;
  const left = meta.deadline === null || !clock ? null : Math.max(0, Math.round((meta.deadline - clock) / 1000));
  const lastReply = messages.findLast((m) => m.od !== "posjetilac" && !(m.od === "sistem" && m.tekst === "mejl_sacuvan"));
  const needsMail = !!lastReply && (lastReply.predaja || (lastReply.od === "sistem" && lastReply.tekst === "hermes_nedostupan"));
  const showMail = !meta.imaMejl && messages.length > 0 && (needsMail || askMail);
  const started = messages.length > 0 || pending.length > 0;

  const time = (iso: string) => new Date(iso).toLocaleTimeString(locale === "en" ? "en-GB" : "sr-Latn-ME", { hour: "2-digit", minute: "2-digit" });
  const author = (od: ChatAuthor) => (od === "hermes" ? "Hermes" : od === "vladan" ? t("vladan") : t("you"));

  const status = meta.stanje === "zatvoren" ? t("status.closed") : hermes ? t("status.hermes") : vladanHere ? t("status.vladan") : meta.stanje === "vladan" ? t("status.vladanAway") : t("status.start");

  const lastVisitorId = messages.findLast((m) => m.od === "posjetilac")?.id;

  return (
    <div className={`chat-root${open ? " is-open" : ""}${instant ? " instant" : ""}`}>
      <div className="cw-live" id="site-chat" role="dialog" aria-label={t("dialog")} aria-hidden={!open} inert={!open}>
        <div className="cw">
          <div className="cw-hd">
            {hermes ? <HermesAvatar /> : <Avatar dot={vladanHere} />}
            <div className="who">
              <b>Vladan Đurović</b>
              <small>
                <span className={`dot${vladanHere ? "" : " ring"}`} />
                <span>{status}{hermes && <i>{t("status.hermesSub")}</i>}</span>
              </small>
            </div>
            <div className="ctl">
              <button type="button" aria-label={t("minimize")} onClick={() => setOpen(false)}><Icon d="M3 6l5 5 5-5" /></button>
            </div>
          </div>

          {meta.stanje === "ceka" && left !== null && (
            <div className="cw-wait">
              <span>{meta.obavijesten ? t("wait.told") : t("wait.saved")}</span>
              <span>{left > 0 ? <>{t("wait.takeover")} <b>{Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}</b></> : t("wait.now")}</span>
              <span className="bar" style={{ width: `${((CHAT_WAIT_SECONDS - left) / CHAT_WAIT_SECONDS) * 100}%` }} />
            </div>
          )}

          <div className="cw-bd" ref={body} role="log" aria-live="polite" data-lenis-prevent>
            <div className="from">{t("vladan")}</div>
            <div className="m in">{t("hello")}</div>
            <div className="disc">
              <span className="hm-mark" aria-hidden="true">H</span>
              <span>{t("disclosure")} <Link href="/privatnost" onClick={() => setOpen(false)}>{t("privacy")}</Link></span>
            </div>
            {!started && (
              <div className="chips">
                {(t.raw("chips") as string[]).map((c) => <button key={c} type="button" className="chip" onClick={() => send(c)}>{c}</button>)}
              </div>
            )}

            {messages.map((m, i) => {
              if (m.od === "sistem") {
                return <div className="sys" key={m.id}><span>{t(`system.${m.tekst as SystemCode}`)} · {time(m.stigla)}</span></div>;
              }
              const first = messages[i - 1]?.od !== m.od;
              const mine = m.od === "posjetilac";
              return (
                <Fragment key={m.id}>
                  {first && (
                    <div className={`from${mine ? " me" : ""}`}>
                      {mine ? `${author(m.od)} · ${time(m.stigla)}` : author(m.od)}
                      {m.od === "hermes" && <span className="ai">AI</span>}
                    </div>
                  )}
                  <div className={`m ${mine ? "out" : "in"}${m.od === "hermes" ? " hm" : ""}`}>{m.tekst}</div>
                  {m.id === lastVisitorId && !pending.length && meta.stanje === "ceka" && (
                    <div className="tick"><span className="ok" aria-hidden="true">✓</span>{meta.obavijesten ? t("sentTold") : t("sent")}</div>
                  )}
                </Fragment>
              );
            })}

            {pending.map((p) => (
              <Fragment key={p.key}>
                <div className="m out wait">{p.tekst}</div>
                <div className="tick">{p.failed ? t("retrying") : t("sending")}</div>
              </Fragment>
            ))}

            {meta.pise && <div className="typing" aria-label={t("status.writing")}><i /><i /><i /></div>}

            {showMail && <MailCard onSend={sendEmail} />}
            {needsMail && CALL_URL && (
              <div className="chips">
                <a className="chip" href={CALL_URL} target="_blank" rel="noopener noreferrer">{t("book")}</a>
              </div>
            )}
            {error && <div className="m in warn" role="alert">{t(`errors.${error}`, { email })}</div>}
          </div>

          <div className="cw-ft">
            <form className="row" onSubmit={submit}>
              <textarea
                ref={input}
                rows={1}
                value={text}
                maxLength={CHAT_MAX_TEXT}
                placeholder={t("placeholder")}
                aria-label={t("message")}
                onChange={(e) => {
                  setText(e.target.value);
                  e.target.style.height = "";
                  e.target.style.height = `${Math.min(e.target.scrollHeight, 110)}px`;
                }}
                onKeyDown={onKeyDown}
              />
              <button type="submit" className={`send${text.trim() ? " on" : ""}`} aria-label={t("send")}>
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M8 13V3M3.5 7.5L8 3l4.5 4.5" /></svg>
              </button>
            </form>
            <div className="note">
              <span className="keys">{t("hint")}</span>
              {messages.length > 0 && !meta.imaMejl && !showMail && (
                <button type="button" onClick={() => setAskMail(true)}>{t("mail.link")}</button>
              )}
            </div>
          </div>
        </div>
      </div>

      {peek && !open && (
        <div className="peek-live">
          <button type="button" className="peek" onClick={show}>
            <span className="from">{author(peek.od)} · {t("justNow")}</span>
            <span className="txt">{peek.tekst}</span>
          </button>
          <button type="button" className="cl" aria-label={t("closePeek")} onClick={() => setPeek(null)}>✕</button>
        </div>
      )}

      <button
        ref={launcher}
        type="button"
        className={`launch${open ? " x" : ""}`}
        aria-label={open ? t("closeLabel") : [`${t("button")} · ${t("openLabel")}`, unread ? t("unread", { count: unread }) : ""].filter(Boolean).join(". ")}
        aria-expanded={open}
        aria-controls="site-chat"
        onClick={() => (open ? setOpen(false) : show())}
      >
        {open ? (
          <Icon d="M4 4l8 8M12 4l-8 8" />
        ) : (
          <>
            {hermes ? <HermesAvatar /> : <Avatar dot={vladanHere} />}
            <span className="lt">{t("button")}</span>
            {unread > 0 && <span className="badge" aria-hidden="true">{unread}</span>}
          </>
        )}
      </button>
    </div>
  );
}

function MailCard({ onSend }: { onSend: (mail: string) => Promise<boolean> }) {
  const t = useTranslations("Chat.mail");
  const [value, setValue] = useState("");
  const [problem, setProblem] = useState<"bad" | "fail" | null>(null);
  const [busy, setBusy] = useState(false);
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    if (!EMAIL_RE.test(value.trim())) return setProblem("bad");
    setBusy(true);
    setProblem((await onSend(value.trim())) ? null : "fail");
    setBusy(false);
  };
  return (
    <form className="card" onSubmit={submit} noValidate>
      <label htmlFor="chat-mejl">{t("label")}</label>
      <div className="row">
        <input id="chat-mejl" type="email" autoComplete="email" maxLength={160} placeholder={t("placeholder")} value={value} onChange={(e) => setValue(e.target.value)} />
        <button type="submit" disabled={busy}>{t("send")}</button>
      </div>
      {problem && <p role="alert">{t(problem)}</p>}
    </form>
  );
}
