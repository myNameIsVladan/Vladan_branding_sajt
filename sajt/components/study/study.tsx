import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LazyVideo } from "@/components/lazy-video";
import { hasStudy } from "@/lib/studies";
import { workSrcSet } from "@/lib/site";
import "./study.css";

/*
  Šablon studije slučaja (dizajn/studija-stara-varos.html). Tekstovi su u content/studije/<jezik>/*.mdx i slažu ove dijelove:
  Hero → Visual → Situation → Decisions → Show → Automation → Measure → NextWork → (Cta dodaje stranica).
*/

type Item = { title: string; text: string };

export function Hero({ kicker, title, lead, meta, link }: { kicker: string; title: ReactNode; lead: string; meta: { label: string; value: string }[]; link?: { href: string; label: string } }) {
  return (
    <section className="cs-hero">
      <div className="wrap">
        <div className="lbl">{kicker}</div>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        <div className="cs-meta">
          {meta.map((m) => <div key={m.label}><b>{m.label}</b><span>{m.value}</span></div>)}
          {link && <a className="btn btn-p" href={link.href} target="_blank" rel="noopener noreferrer">{link.label}&nbsp;↗</a>}
        </div>
      </div>
    </section>
  );
}

export function Browser({ url, video, poster, image, alt, eager }: { url: string; video?: string; poster?: string; image?: string; alt: string; eager?: boolean }) {
  return (
    <div className="browser">
      <div className="bar" aria-hidden="true"><i /><i /><i /><span className="url">{url}</span></div>
      {video ? (
        <LazyVideo src={video} poster={poster!} label={alt} eager={eager} />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt={alt} loading="lazy" decoding="async" />
      )}
    </div>
  );
}

export function Caption({ items }: { items: [string, string] }) {
  return <div className="cap"><span className="lbl">{items[0]}</span><span className="lbl">{items[1]}</span></div>;
}

export function Visual({ children }: { children: ReactNode }) {
  return <section className="cs-visual"><div className="wrap">{children}</div></section>;
}

export function Situation({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="cs-block">
      <div className="wrap two">
        <h2 className="lbl">{label}</h2>
        {/* div, a ne p: MDX tekst u svom redu već dobije <p> */}
        <div className="big">{children}</div>
      </div>
    </section>
  );
}

export function Heading({ label, title }: { label: string; title: ReactNode }) {
  return <div className="two"><div className="lbl">{label}</div><h2 className="h2">{title}</h2></div>;
}

export function Decisions({ label, title, items, three }: { label: string; title: ReactNode; items: Item[]; three?: boolean }) {
  return (
    <section className="cs-block flush-top">
      <div className="wrap">
        <Heading label={label} title={title} />
        <ol className={`decisions${three ? " d3" : ""}`}>
          {items.map((d, i) => (
            <li className="dec" key={d.title}>
              <span className="n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <h3>{d.title}</h3>
              <p>{d.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Sekcija „Prikaz“: sadržaj (veliki snimak, telefoni, detalji) se slaže u MDX fajlu. */
export function Show({ label, title, children }: { label: string; title: ReactNode; children: ReactNode }) {
  return (
    <section className="cs-block show grid-bg">
      <div className="wrap">
        <Heading label={label} title={title} />
        {children}
      </div>
    </section>
  );
}

export function ShowGrid({ children, even }: { children: ReactNode; even?: boolean }) {
  return <div className={even ? "show-grid even" : "show-grid"}>{children}</div>;
}

/** `big`: krupniji telefoni; na malom ekranu se listaju prstom umjesto da se smanje. */
export function Phones({ shots, caption, big }: { shots: { src: string; alt: string }[]; caption: [string, string]; big?: boolean }) {
  return (
    <div>
      <div className={big ? "phone-pair big" : "phone-pair"}>
        {shots.map((s) => (
          // eslint-disable-next-line @next/next/no-img-element
          <div className="ph" key={s.src}><img src={s.src} alt={s.alt} loading="lazy" decoding="async" /></div>
        ))}
      </div>
      <Caption items={caption} />
    </div>
  );
}

/** Uspravni snimak sa zvukom (reels): pušta se na dodir, učitava se tek tada. */
export function Reel({ src, poster, label, title, text }: { src: string; poster: string; label: string; title: string; text: string }) {
  return (
    <div className="reel">
      <div><span className="lbl">{label}</span><h3>{title}</h3><p>{text}</p></div>
      <video src={src} poster={poster} aria-label={title} controls playsInline preload="none" />
    </div>
  );
}

export function Details({ items }: { items: (Item & { image: string; alt: string })[] }) {
  return (
    <div className="details">
      {items.map((d) => (
        <div className="detail" key={d.title}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={d.image} srcSet={`${d.image.replace(".webp", "-720.webp")} 720w, ${d.image} 1440w`} sizes="(max-width: 860px) calc(100vw - 42px), 430px" alt={d.alt} loading="lazy" decoding="async" />
          <div className="t"><b>{d.title}</b><span>{d.text}</span></div>
        </div>
      ))}
    </div>
  );
}

export function Automation({ label, title, steps, note }: { label: string; title: ReactNode; steps: (Item & { when: string })[]; note?: string }) {
  return (
    <section className="cs-block dark-block">
      <div className="wrap">
        <Heading label={label} title={title} />
        <ol className="flow">
          {steps.map((s) => (
            <li className="st" key={s.when}>
              <span className="lbl">{s.when}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        {note && <p className="flow-note">{note}</p>}
      </div>
    </section>
  );
}

export function Measure({ label, title, items, note }: { label: string; title: ReactNode; items: Item[]; note?: string }) {
  return (
    <section className="cs-block">
      <div className="wrap two">
        <div className="lbl">{label}</div>
        <div>
          <h2 className="h2">{title}</h2>
          <div className="measure">
            {items.map((m) => <div key={m.title}><b>{m.title}</b><span>{m.text}</span></div>)}
          </div>
          {note && <p className="measure-note">{note}</p>}
        </div>
      </div>
    </section>
  );
}

/** Sljedeći rad: prikazuje se samo kad ta stranica postoji (lib/studies.ts), osim za href van /radovi (npr. /hermes). */
export function NextWork({ slug, href, label, title, image }: { slug?: string; href?: string; label: string; title: ReactNode; image: string }) {
  const to = href ?? (slug && hasStudy(slug) ? `/radovi/${slug}` : null);
  if (!to) return null;
  return (
    <section className="cs-block flush-top">
      <div className="wrap">
        <Link className="next" href={to}>
          {/* zatamnjena pozadina: na telefonu je dovoljna uža slika */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} srcSet={workSrcSet(image)} sizes="(max-width: 860px) 360px, 1280px" alt="" loading="lazy" decoding="async" />
          <div className="in">
            <div><div className="lbl">{label}</div><h2 className="h2">{title}</h2></div>
            <span className="go" aria-hidden="true">→</span>
          </div>
        </Link>
      </div>
    </section>
  );
}

export function StudyCta() {
  const t = useTranslations("Study");
  return (
    <section className="cs-cta grid-bg">
      <div className="wrap">
        <div className="lbl">{t("ctaLabel")}</div>
        <h2 className="h2">{t("ctaA")} <em className="s">{t("ctaEm")}</em> {t("ctaB")}</h2>
        <div className="row">
          <Link className="btn btn-p" href="/#kontakt">{t("ctaInquiry")}</Link>
          <Link className="btn btn-s" href="/#kontakt">{t("ctaCall")}</Link>
        </div>
      </div>
    </section>
  );
}
