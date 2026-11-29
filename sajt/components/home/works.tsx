import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { WORKS, type WorkLink } from "@/lib/site";
import "./works.css";

/*
  S.06 Radovi (dizajn/pocetna.html, prikazano završno stanje uvećanja).
  Dugme se pojavi tek kad rad dobije adresu u WORKS (lib/site.ts), da ništa ne vodi na 404.
  Kartica koja raste do punog ekrana i oznaka „Pogledaj“ uz kursor dolaze u fazi 10 (dizajn/plan-animacija.md, S.06).
*/

type Work = { kicker: string; name: string; text: string; tags: string; alt: string };

function Action({ link, label, primary }: { link: WorkLink; label: string; primary: boolean }) {
  const cls = `btn ${primary ? "btn-lime" : "ghost"}`;
  return link.external ? (
    <a className={cls} href={link.href} target="_blank" rel="noopener noreferrer">{label} ↗</a>
  ) : (
    <Link className={cls} href={link.href}>{label} →</Link>
  );
}

export function Works() {
  const t = useTranslations("Home.works");
  const items = t.raw("items") as Work[];
  return (
    <section className="works-sec" id="radovi" aria-labelledby="works-title">
      <div className="wrap">
        <div className="lbl">{t("label")}</div>
        <h2 className="h2" id="works-title">{t("title")}</h2>
        {items.map((w, i) => {
          const { image, links } = WORKS[i];
          return (
            <article className="work" key={w.name}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt={w.alt} loading="lazy" decoding="async" />
              <div className="ov" aria-hidden="true" />
              <div className="txt">
                <div>
                  <span className="no">{String(i + 1).padStart(2, "0")}{w.kicker && ` · ${w.kicker}`}</span>
                  <h3>{w.name}</h3>
                  <p>{w.text}</p>
                  <div className="tags">{w.tags}</div>
                </div>
                {links.length > 0 && (
                  <div className="actions">
                    {links.map((l, j) => <Action key={l.href} link={l} label={t(`actions.${l.label}`)} primary={j === 0} />)}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
