import { useTranslations } from "next-intl";
import { CollabMotion } from "@/components/motion/collab-motion";
import "./collab.css";

/*
  S.05 Saradnja (dizajn/pocetna.html): četiri koraka i tri stvari koje važe cijelo vrijeme.
  Linija se puni uz skrol i koraci se pale redom (CollabMotion); bez pokreta je sve vidljivo.
*/

type Step = { time: string; title: string; text: string; get: string };
type Item = { label: string; text: string };

export function Collab() {
  const t = useTranslations("Home.collab");
  const steps = t.raw("steps") as Step[];
  const together = t.raw("together") as Item[];
  return (
    <section className="collab" aria-labelledby="collab-title">
      <div className="wrap">
        <div className="lbl">{t("label")}</div>
        <h2 className="h2" id="collab-title">{t("titleA")} <em className="s">{t("titleEm")}</em></h2>
        <p className="sub">{t("sub")}</p>
        <ol className="steps">
          {steps.map((s, i) => (
            <li className={`step${i === 0 ? " done" : ""}`} key={s.title}>
              <i className="seg" aria-hidden="true" />
              <div className="num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</div>
              <span className="lbl">{s.time}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <div className="get"><b>{t("youGet")}</b>{s.get}</div>
            </li>
          ))}
        </ol>
        <div className="together">
          {together.map((x) => (
            <div key={x.label}><span className="lbl">{x.label}</span><p>{x.text}</p></div>
          ))}
        </div>
      </div>
      <CollabMotion />
    </section>
  );
}
