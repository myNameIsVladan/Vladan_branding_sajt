import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/home/hero";
import { Problem } from "@/components/home/problem";
import { Think } from "@/components/home/think";

// Početna (faza 5): sekcije se prenose redom iz dizajn/pocetna.html. Gotovo: S.00 Hero, S.01 Problem, S.02 Kako razmišljam.
// Ostale sekcije su za sada samo sidra za meni.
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
      <Hero />
      <Problem />
      <Think />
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
