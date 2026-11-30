import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { WORKS, workSrcSet } from "@/lib/site";
import { WorkAction, type Work } from "@/components/home/work-action";
// stilovi S.06 ostaju i ovdje, kao i prije izdvajanja dugmeta
import "@/components/home/works.css";
import "@/components/study/study.css";
import "./all-works.css";

/*
  /radovi: svi radovi u mreži, bez kačenja, da se brzo pregledaju. Prvi je širok.
  Rad bez linka (WORKS u lib/site.ts) nema dugme i slika mu nije klikabilna, da ništa ne vodi na 404.
*/
export function AllWorks() {
  const t = useTranslations("Home.works");
  const page = useTranslations("WorksPage");
  const items = t.raw("items") as Work[];
  return (
    <>
      <section className="cs-hero aw-hero">
        <div className="wrap">
          <div className="lbl">{page("kicker", { count: items.length })}</div>
          <h1>{t("title")}</h1>
          <p className="lead">{page("intro")}</p>
        </div>
      </section>
      <section className="aw">
        <div className="wrap">
          <ul>
            {items.map((w, i) => {
              const { image, links } = WORKS[i];
              const first = links[0];
              // eslint-disable-next-line @next/next/no-img-element
              const picture = <img src={image} srcSet={workSrcSet(image)} sizes={i ? "(max-width: 860px) calc(100vw - 48px), 660px" : "(max-width: 860px) calc(100vw - 48px), 1280px"} alt={w.alt} width={1440} height={900} loading={i ? "lazy" : "eager"} fetchPriority={i ? "auto" : "high"} decoding="async" />;
              return (
                <li className="aw-card" key={w.name}>
                  {/* slika vodi tamo gdje i prvo dugme; za tastaturu i čitače postoji samo dugme */}
                  {!first ? (
                    <div className="aw-img">{picture}</div>
                  ) : first.external ? (
                    <a className="aw-img link" href={first.href} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">{picture}</a>
                  ) : (
                    <Link className="aw-img link" href={first.href} tabIndex={-1} aria-hidden="true">{picture}</Link>
                  )}
                  <div className="aw-txt">
                    <span className="lbl">{String(i + 1).padStart(2, "0")}{w.kicker && ` · ${w.kicker}`}</span>
                    <h2>{w.name}</h2>
                    <p>{w.text}</p>
                    <div className="lbl aw-tags">{w.tags}</div>
                    {links.length > 0 && (
                      <div className="aw-actions">
                        {links.map((l, j) => <WorkAction key={l.href} link={l} label={t(`actions.${l.label}`)} primary={j === 0} />)}
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
