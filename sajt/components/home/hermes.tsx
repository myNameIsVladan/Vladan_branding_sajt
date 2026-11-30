import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { CHAT_ENABLED, WORKS } from "@/lib/site";
import "./hermes.css";

/*
  S.07 Moj AI tim (dizajn/pocetna.html): tamna sekcija sa agentima, snimkom dashboarda i porukom Chiefa.
  Chat na sajtu vodi poseban agent Webchat; dok je chat isključen, piše „uskoro“. Link na /hermes se pojavi u fazi 6 (WORKS).
  Ulazak kartica redom dolazi u fazi 10 (dizajn/plan-animacija.md, S.07).
*/

type Agent = { name: string; role: string };
const SOON_FROM = 4; // od ovog indeksa agenti su „u izradi“
const WEBCHAT = 3;

export function Hermes() {
  const t = useTranslations("Home.hermes");
  const agents = t.raw("agents") as Agent[];
  const more = WORKS[2].links[0];
  return (
    <section className="hermes" id="hermes" aria-labelledby="hermes-title">
      <div className="wrap">
        <div>
          <div className="lbl">{t("label")}</div>
          <h2 className="h2" id="hermes-title">{t("titleA")} <em className="s">Hermes.</em></h2>
          <p className="intro">{t("text")}{CHAT_ENABLED && <> {t("textChat")}</>}</p>
          {more && <Link className="btn more" href={more.href}>{t("more")} →</Link>}
        </div>
        <div>
          <ul className="agents">
            {agents.map((a, i) => (
              <li className={`agent${i === WEBCHAT ? " hot" : ""}${i >= SOON_FROM ? " soon" : ""}`} key={a.name}>
                <span className="lbl">{a.name}</span>
                <b>{i === WEBCHAT && CHAT_ENABLED ? t("webchatLive") : a.role}</b>
              </li>
            ))}
          </ul>
          <figure className="editor">
            <div className="bar" aria-hidden="true"><i /><i /><i /></div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/hm-dash-pregled.webp" alt={t("alt")} width={1920} height={1020} loading="lazy" decoding="async" />
            <figcaption>{t("sample")}</figcaption>
          </figure>
          <div className="chief"><span className="dot" aria-hidden="true" />{t("chief")}</div>
        </div>
      </div>
    </section>
  );
}
