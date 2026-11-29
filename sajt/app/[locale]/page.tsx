import { setRequestLocale } from "next-intl/server";

// Privremena početna (faza 4): samo okvir sa sidrima, da se provjere header, meni, footer, tema i jezici.
// Prave sekcije S.00–S.11 dolaze u fazi 5 (dizajn/pocetna.html, tekstovi/pocetna.md).
const SECTIONS = [
  { id: "usluge", label: "S.03 · Šta dobijate" },
  { id: "radovi", label: "S.06 · Radovi" },
  { id: "hermes", label: "S.07 · Moj AI tim" },
  { id: "o-meni", label: "S.08 · O meni" },
  { id: "kontakt", label: "S.11 · Kontakt" },
];

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <main>
      <section className="grid-bg" style={{ minHeight: "100vh", display: "flex", alignItems: "center", paddingTop: "var(--hdr-h)" }}>
        <div className="wrap">
          <span className="lbl">S.00 · Faza 4 · okvir sajta</span>
          <h1 className="h1" style={{ marginTop: 16 }}>
            Sajt koji <em className="s">radi</em> <span className="mark">umjesto vas.</span>
          </h1>
          <p style={{ marginTop: 24, maxWidth: 560, color: "var(--ink-2)", fontSize: 20 }}>
            Privremena stranica: header, meni, footer, tema i jezici. Sekcije dolaze u fazi 5.
          </p>
        </div>
      </section>
      {SECTIONS.map((s, i) => (
        <section
          key={s.id}
          id={s.id}
          className={i % 2 ? "grid-bg" : undefined}
          style={{ minHeight: "80vh", padding: "140px 0", borderTop: "1px solid var(--line)", scrollMarginTop: 64 }}
        >
          <div className="wrap">
            <span className="lbl">{s.label}</span>
            <h2 className="h2" style={{ marginTop: 16 }}>Sekcija u izradi</h2>
          </div>
        </section>
      ))}
    </main>
  );
}
