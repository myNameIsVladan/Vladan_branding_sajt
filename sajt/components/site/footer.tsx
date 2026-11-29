import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { CONTACT } from "@/lib/site";
import { LangSwitch } from "./lang-switch";

export function Footer() {
  const t = useTranslations("Footer");
  const email = useLocale() === "en" ? CONTACT.emailEn : CONTACT.email;
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="big">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="logo-light" src="/logo/logo-jedan-red-svijetla-pozadina.svg" alt="Vladan Đurović" width={1360} height={169} loading="lazy" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="logo-dark" src="/logo/logo-jedan-red-tamna-pozadina.svg" alt="Vladan Đurović" width={1360} height={169} loading="lazy" />
        </div>
        <div className="meta">
          <span>{t("tagline")}</span>
          <span>
            <a href={`mailto:${email}`}>{email}</a>
            <a href={CONTACT.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </span>
        </div>
        <div className="lbl copy" style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
          <span>© 2026 Vladan Đurović</span>·<Link href="/privatnost">{t("privacy")}</Link>·<LangSwitch className="" />·<span>{t("note")}</span>
        </div>
      </div>
    </footer>
  );
}
