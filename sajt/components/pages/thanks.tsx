"use client";

// /hvala (dizajn/hvala.html): štikliranje i kartica „Iza kulisa“. Prikazuje samo ono što se stvarno desilo;
// vremena po koraku iz dizajna su bila primjer, pa se ne prikazuju. Chat se ne pominje do faze 8.
import { useEffect, useMemo, useSyncExternalStore } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { THANKS_KEY, type ThanksData } from "@/lib/inquiry/thanks";
import { CALL_URL, CONTACT } from "@/lib/site";
import "./pages.css";

const subscribe = () => () => {};
// null = čita se na serveru, "" = nema podataka (neko je otvorio adresu direktno)
const read = () => sessionStorage.getItem(THANKS_KEY) ?? "";

export function Thanks() {
  const t = useTranslations("Thanks");
  const locale = useLocale();
  const router = useRouter();
  const raw = useSyncExternalStore(subscribe, read, () => null);
  const data = useMemo<ThanksData | null>(() => {
    try {
      return raw ? (JSON.parse(raw) as ThanksData) : null;
    } catch {
      return null;
    }
  }, [raw]);

  // bez poslatog upita stranica nema šta da kaže
  useEffect(() => {
    if (raw !== null && !data) router.replace("/");
  }, [raw, data, router]);

  if (!data) return <section className="ty grid-bg" aria-busy="true" />;

  const format = (ms: number, options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(locale === "en" ? "en-GB" : "sr-Latn-ME", { timeZone: "Europe/Podgorica", ...options }).format(ms);
  const time = format(data.at, { hour: "2-digit", minute: "2-digit" });
  const due = format(data.at + 24 * 60 * 60 * 1000, { weekday: "long", hour: "2-digit", minute: "2-digit" });
  const { mail, telegram, saved } = data.steps;
  const all = mail && telegram && saved;
  const first = data.name.split(" ")[0];
  // ako neki korak nije uspio, posjetilac vidi samo da je upit zabilježen (Vladan dobija upozorenje na Telegram)
  const checks = all
    ? [
        { text: t("mail", { email: data.email }), tag: t("tagMail") },
        { text: t("telegram"), tag: t("tagTelegram") },
        { text: t("saved"), tag: t("tagSaved") },
      ]
    : [{ text: t("saved"), tag: "" }];
  const callMail = `mailto:${locale === "en" ? CONTACT.emailEn : CONTACT.email}?subject=${encodeURIComponent(t("callSubject"))}`;

  return (
    <section className="ty grid-bg">
      <div className={`wrap${all ? "" : " solo"}`}>
        <div>
          <div className="lbl">{t("kicker")}</div>
          {/* vrlo dugo ime: manji naslov, da se ne lomi po cijelom ekranu */}
          <h1 className={first.length > 14 ? "long" : undefined}>
            {t("titleA", { name: first })} <em className="s">{t("titleEm")}</em> {t("titleB")}
          </h1>
          <ul className="checks" aria-label={t("checksLabel")}>
            {checks.map((c) => (
              <li key={c.text}>
                <span className="tk" aria-hidden="true">✓</span>
                <span className="txt">{c.text}</span>
                {c.tag && <small>{c.tag}</small>}
              </li>
            ))}
          </ul>
          <p className="after-p">{all ? t("after") : t("afterShort")}</p>
          <div className="row">
            <Link className="btn btn-p" href="/">{t("home")}</Link>
            <a className="btn btn-s" href={CALL_URL || callMail} {...(CALL_URL ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              {t("call")}
            </a>
          </div>
        </div>
        {all && (
          <aside className="backstage" aria-label={t("backLabel")}>
            <div className="lbl">{t("backKicker")}</div>
            <div className="h">{t("backTitle")}</div>
            <div className="bs">
              <div className="k"><span>{t("cardMail")}</span><b>{t("done")}</b></div>
              <p><b>{t("mailSubject")}</b><br />{t("mailText", { name: first, due })}</p>
            </div>
            <div className="bs">
              <div className="k"><span>{t("cardTelegram")}</span><b>{t("done")}</b></div>
              <pre className="tgb">{[t("tgTitle", { time }), `${data.name} · ${data.email}`, t("tgNeed", { need: data.need }), t("tgDue", { due })].join("\n")}</pre>
            </div>
            <div className="bs">
              <div className="k"><span>{t("cardSaved")}</span><b>{t("done")}</b></div>
              <p>{t("savedText")}</p>
            </div>
            <p className="note"><b>{t("noteB")}</b> {t("note")}</p>
          </aside>
        )}
      </div>
    </section>
  );
}
