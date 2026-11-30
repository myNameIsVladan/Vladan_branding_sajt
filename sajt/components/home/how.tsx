import { useTranslations } from "next-intl";
import { CHAT_ENABLED } from "@/lib/site";
import { OpenChatButton } from "@/components/chat/open-button";
import { HowMotion } from "@/components/motion/how-motion";
import "./how.css";

/*
  S.04 Kako to izgleda (dizajn/pocetna.html): tamna sekcija, jedan upit u četiri koraka sa malim prikazima interfejsa.
  Linija toka se crta i čvorovi se pale na skrol (HowMotion); bez pokreta je sve upaljeno.
*/

type Step = { title: string; text: string };

export function How() {
  const t = useTranslations("Home.how");
  const steps = t.raw("steps") as Step[];
  const ui = [
    <div className="mini" key="form">
      <span className="lbl">{t("ui.formLabel")}</span>
      <div className="fld" />
      <div className="fld short" />
      <div className="go">{t("ui.formGo")}</div>
    </div>,
    <div className="mini" key="mail">
      <span className="lbl">{t("ui.mailLabel")}</span>
      <b>{t("ui.mailText")}</b><br />{t("ui.mailSub")}
    </div>,
    <div className="mini tg" key="tg">
      <span className="lbl">{t("ui.tgLabel")}</span>
      <b>{t("ui.tgText")}</b><br />{t("ui.tgSub")}
    </div>,
    <div className="mini" key="cal">
      <span className="lbl">{t("ui.calLabel")}</span>
      <b>{t("ui.calDay")}</b> {t("ui.calWho")}
    </div>,
  ];

  return (
    <section className="how" aria-labelledby="how-title">
      <div className="wrap">
        <div className="lbl">{t("label")}</div>
        <h2 className="h2" id="how-title">{t("titleA")} <em className="s">{t("titleEm")}</em> {t("titleB")}</h2>
        <ol className="steps4">
          <li className="flowline" aria-hidden="true" />
          {steps.map((s, i) => (
            <li className="s4" key={s.title}>
              <div className="node on" aria-hidden="true" />
              <div className="card">
                <span className="lbl">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <div className="ui" aria-hidden="true">{ui[i]}</div>
              </div>
            </li>
          ))}
        </ol>
        {CHAT_ENABLED && <OpenChatButton className="try"><span className="dot" />{t("try")}</OpenChatButton>}
      </div>
      <HowMotion />
    </section>
  );
}
