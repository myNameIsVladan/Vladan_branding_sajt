import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { PageMotion } from "@/components/motion/page-motion";
import "@/components/pages/pages.css";

export const metadata: Metadata = { title: "404 · Vladan Đurović" };

// 404 (dizajn/404.html): linija toka koja se prekida, sa limeta lukom nazad na početnu. Chat dolazi u fazi 8.
export default function NotFound() {
  const t = useTranslations("NotFound");
  return (
    <main>
      <section className="e404 grid-bg">
        <div className="wrap">
          <div className="lbl">{t("kicker")}</div>
          <h1>{t("titleA")} <em className="s">{t("titleEm")}</em></h1>
          <p>{t("text")}</p>
          <div className="row">
            <Link className="btn btn-lime" href="/">{t("home")}</Link>
            <span className="or">{t("or")} <Link href="/#kontakt">{t("write")}</Link></span>
          </div>
          <svg className="broken" viewBox="0 0 1200 150" aria-hidden="true">
            <path className="ln" d="M20 60 H330" />
            <path className="ln" d="M370 60 H560" />
            <path className="ln d" d="M600 60 H700 l12 -14 l14 28 l12 -14 H800" />
            <path className="ln back" d="M580 82 C 580 140, 1000 140, 1080 82" />
            <circle cx="20" cy="60" r="9" /><circle cx="350" cy="60" r="9" /><circle cx="580" cy="60" r="11" />
            <circle className="x" cx="900" cy="60" r="18" /><circle className="home" cx="1080" cy="60" r="11" />
            <text x="0" y="30">{t("d1")}</text><text x="310" y="30">{t("d2")}</text><text x="548" y="30">{t("d3")}</text>
            <text x="846" y="30">{t("d4")}</text><text className="hl" x="1050" y="30">{t("d5")}</text>
            <text className="cross" x="893" y="65">✕</text>
          </svg>
        </div>
      </section>
      <PageMotion />
    </main>
  );
}
