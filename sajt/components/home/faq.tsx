import { useTranslations } from "next-intl";
import { CHAT_ENABLED } from "@/lib/site";
import "./faq.css";

/*
  S.10 Česta pitanja (dizajn/pocetna.html): dvije kolone, obični <details> (rade i bez JS-a i sa tastaturom).
  Glatko otvaranje dolazi u fazi 10 (dizajn/plan-animacija.md, S.10). Pitanja o chatu se prikazuju tek kad chat postoji.
*/

type Q = { q: string; a: string; chat?: boolean };

export function Faq() {
  const t = useTranslations("Home.faq");
  const cols = t.raw("cols") as Q[][];
  return (
    <section className="faq" aria-labelledby="faq-title">
      <div className="wrap">
        <div className="lbl">{t("label")}</div>
        <h2 className="h2" id="faq-title">{t("title")}</h2>
        <div className="cols">
          {cols.map((col, i) => (
            <div key={i}>
              {col.filter((x) => CHAT_ENABLED || !x.chat).map((x, j) => (
                <details key={x.q} open={i === 0 && j === 0}>
                  <summary>{x.q}</summary>
                  <p>{x.a}</p>
                </details>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
