import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { WORKS, workSrcSet, type WorkLink } from "@/lib/site";
import { WorksMotion } from "@/components/motion/works-motion";
import "./works.css";

/*
  S.06 Radovi (dizajn/pocetna.html, prikazano završno stanje uvećanja).
  Dugme se pojavi tek kad rad dobije adresu u WORKS (lib/site.ts), da ništa ne vodi na 404.
  Na desktopu rad raste do punog ekrana, a uz kursor ide oznaka „Pogledaj“ (WorksMotion).
*/

export type Work = { kicker: string; name: string; text: string; tags: string; alt: string };

export function WorkAction({ link, label, primary }: { link: WorkLink; label: string; primary: boolean }) {
  const cls = `btn ${primary ? "btn-lime" : "ghost"}`;
  return link.external ? (
    <a className={cls} href={link.href} target="_blank" rel="noopener noreferrer">{label} ↗</a>
  ) : (
    <Link className={cls} href={link.href}>{label} →</Link>
  );
}

function Cover({ link }: { link: WorkLink }) {
  return link.external ? (
    <a className="cover" href={link.href} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true" />
  ) : (
    <Link className="cover" href={link.href} tabIndex={-1} aria-hidden="true" />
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
          const { image, links, home } = WORKS[i];
          if (home === false) return null;
          return (
            <article className="work" key={w.name}>
              <div className="frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={image} srcSet={workSrcSet(image)} sizes="(max-width: 860px) calc(100vw - 48px), 100vw" alt={w.alt} width={1440} height={900} loading="lazy" decoding="async" />
                <div className="ov" aria-hidden="true" />
              </div>
              {/* cijeli rad je klikabilan za miša; tastatura i čitači koriste dugme ispod */}
              {links.length > 0 && <Cover link={links[0]} />}
              {links.length > 0 && <div className="look" aria-hidden="true"><span>{t("view")}</span></div>}
              <div className="txt">
                <div>
                  <span className="no">{String(i + 1).padStart(2, "0")}{w.kicker && ` · ${w.kicker}`}</span>
                  <h3>{w.name}</h3>
                  <p>{w.text}</p>
                  <div className="tags">{w.tags}</div>
                </div>
                {links.length > 0 && (
                  <div className="actions">
                    {links.map((l, j) => <WorkAction key={l.href} link={l} label={t(`actions.${l.label}`)} primary={j === 0} />)}
                  </div>
                )}
              </div>
            </article>
          );
        })}
        <div className="all">
          <Link className="btn btn-p" href="/radovi">{t("all")} →</Link>
        </div>
      </div>
      <WorksMotion />
    </section>
  );
}
