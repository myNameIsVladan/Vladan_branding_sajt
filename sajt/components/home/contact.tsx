import { useTranslations } from "next-intl";
import { CALL_URL } from "@/lib/site";
import { Quiz } from "./quiz";
import "./contact.css";

/*
  S.11 Kontakt (dizajn/pocetna.html): upitnik lijevo, poziv od 30 minuta desno.
  ❓ Kalendar sa terminima iz dizajna je samo primjer izgleda: pravi termini dolaze sa Cal.com (CALL_URL u lib/site.ts).
  Dok ga nema, dugme otvara mejl; izmišljeni termini se ne prikazuju. Blok „Ako pošaljete upitnik“ (automatska potvrda)
  i link ka chatu vraćaju se u fazama 7 i 8.
*/
export function Contact() {
  const t = useTranslations("Home.contact");
  const mail = `mailto:${t("email")}?subject=${encodeURIComponent(t("call.subject"))}`;
  return (
    <section className="contact grid-bg" id="kontakt" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="lbl">{t("label")}</div>
        <h2 className="h2" id="contact-title">{t("titleA")} <em className="s">{t("titleEm")}</em></h2>
        <p className="sub">{t("sub")}</p>
        <div className="grid">
          <Quiz />
          <aside className="whatnext">
            <div className="lbl">{t("call.label")}</div>
            <h3>{t("call.titleA")} <em className="s">{t("call.titleEm")}</em> {t("call.titleB")}</h3>
            <p className="call-p">{t("call.text")}</p>
            {CALL_URL ? (
              <a className="btn btn-lime book" href={CALL_URL} target="_blank" rel="noopener noreferrer">{t("call.book")}</a>
            ) : (
              <a className="btn btn-lime book" href={mail}>{t("call.mail")}</a>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
