import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import "./fit.css";

/*
  S.09 Za koga radim (dizajn/pocetna.html): centralni tekst koji filtrira (samoizbor) i vodi ka upitniku.
  Rečenica koja izlazi red po red dolazi u fazi 10 (dizajn/plan-animacija.md, S.09).
*/
export function Fit() {
  const t = useTranslations("Home.fit");
  return (
    <section className="fit" id="za-koga" aria-labelledby="fit-title">
      <div className="wrap">
        <div className="lbl">{t("label")}</div>
        <h2 className="fit-big" id="fit-title">{t("bigA")} <em className="s">{t("bigEm")}</em> {t("bigB")}</h2>
        <p className="fit-sub">{t("sub")}</p>
        <div className="fit-cols">
          <div className="yes">
            <span className="lbl">{t("yesTitle")}</span>
            <ul>{(t.raw("yes") as string[]).map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div className="no">
            <span className="lbl">{t("noTitle")}</span>
            <ul>{(t.raw("no") as string[]).map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </div>
        <div className="fit-cta">
          <Link className="btn btn-lime" href="/#kontakt">{t("cta")}</Link>
          <span className="lbl">{t("ctaNote")}</span>
        </div>
      </div>
    </section>
  );
}
