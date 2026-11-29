import { useTranslations } from "next-intl";
import "./think.css";

/*
  S.02 Kako razmišljam (dizajn/pocetna.html): manifest u jednom velikom pasusu i potpis.
  Riječi koje se „pale“ na skrol i marker riječ po riječ dolaze u fazi 10.
*/
export function Think() {
  const t = useTranslations("Home.think");
  return (
    <section className="think grid-bg" aria-label={t("label")}>
      <div className="wrap">
        <div className="lbl">{t("label")}</div>
        <p className="manifest">
          {t("a")} <span className="dim">{t("dim")}</span> {t("b")} <span className="mark">{t("mark")}</span>
        </p>
        {/* potpis: SVG kao maska, pa uzima boju teksta iz teme */}
        <div className="sig" role="img" aria-label="Vladan Đurović" />
      </div>
    </section>
  );
}
