import { useTranslations } from "next-intl";
import { LazyVideo } from "@/components/lazy-video";
import { ScrollRegion } from "@/components/scroll-region";
import "./about.css";

/*
  S.08 O meni (dizajn/pocetna.html): tekst u sredini, fotografije u kolažu oko njega (na telefonu se prevlače vodoravno).
  Fotografije koje blago kasne za skrolom dolaze u fazi 10 (dizajn/plan-animacija.md, S.08).
  ❓ Fotografija „za radom“ je privremena (oznaka na njoj) dok Vladan ne pošalje pravu.
*/

type Photo = { alt: string; note: string };
const SRC = ["/images/kolaz-kotor.webp", "/images/kolaz-karnak.webp", "/images/kolaz-drvo.webp", "/images/kolaz-za-radom-privremeno.webp", "/images/kolaz-ulica.webp"];
const VIDEO = 1; // Karnak
const TEMP = 3; // za radom

export function About() {
  const t = useTranslations("Home.about");
  const photos = t.raw("photos") as Photo[];
  const paragraphs = t.raw("paragraphs") as string[];
  return (
    <section className="about" id="o-meni" aria-labelledby="about-title">
      <div className="wrap">
        <div className="text">
          <div className="lbl">{t("label")}</div>
          <h2 className="h2" id="about-title">{t("titleA")} <em className="s">{t("titleEm")}</em></h2>
          {paragraphs.map((p) => <p key={p}>{p}</p>)}
          <div className="sig" role="img" aria-label="Vladan" />
          <div className="lbl facts">{t("facts")}</div>
        </div>
        <ScrollRegion className="collage" label={t("collage")}>
          {photos.map((p, i) => (
            <figure className={`ph-card c${i + 1}`} key={SRC[i]}>
              {i === TEMP && <span className="temp">{t("temp")}</span>}
              <div className="im">
                {i === VIDEO ? (
                  <LazyVideo src="/images/kolaz-karnak-video.mp4" poster={SRC[i]} label={p.alt} />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={SRC[i]} alt={p.alt} loading="lazy" decoding="async" />
                )}
              </div>
              <figcaption>{p.note}</figcaption>
            </figure>
          ))}
        </ScrollRegion>
      </div>
    </section>
  );
}
