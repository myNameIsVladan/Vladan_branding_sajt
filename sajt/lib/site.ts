// Navigacija sajta. Linkovi ka sekcijama početne idu na sidra, a Radovi i Hermes imaju svoje stranice.
export const NAV = [
  { key: "usluge", href: "/#usluge" },
  { key: "radovi", href: "/radovi" },
  { key: "hermes", href: "/hermes" },
  { key: "oMeni", href: "/#o-meni" },
  { key: "kontakt", href: "/#kontakt" },
] as const;

export type NavKey = (typeof NAV)[number]["key"];

export const CONTACT = {
  email: "kontakt@vladandjurovic.me",
  emailEn: "contact@vladandjurovic.me",
  github: "https://github.com/myNameIsVladan",
  linkedin: "https://www.linkedin.com/in/vladan-djurovic/",
};

// Tema se pamti kao u dizajnu: localStorage "tema" = "light" | "dark".
// Početna tema je tamna za sve; svijetla je samo kad je posjetilac sam izabere (components/site/theme-toggle.tsx).
export const THEME_SCRIPT = `(function(){var t="dark";try{if(localStorage.getItem("tema")==="light")t="light";}catch(e){}document.documentElement.dataset.theme=t;})();`;

// Umami (analitika bez kolačića, na našem serveru). websiteId se dobija kad se sajt doda u Umamiju;
// dok je prazan, skripta se ne učitava. domains: brojimo samo posjete na ovim adresama (ne lokalni razvoj).
export const ANALYTICS = {
  src: "https://analitika.vladandjurovic.me/s.js",
  websiteId: "fb5cdfea-014e-4bfd-b3f9-8c867003c476",
  domains: "vladandjurovic.me,www.vladandjurovic.me",
};

// Live chat (faza 8). Kad je isključen, sekcije ne pominju „pišite u chat“ i nema dugmeta za chat.
export const CHAT_ENABLED = true;

// Besplatna provjera sajta (/provjera-sajta). Isključeno: u produkciji stranica i /api/provjera vraćaju 404, a
// politika privatnosti je ne pominje. Uključuje se tek kad aplikacija koja prima zahtjeve radi na serveru,
// kad su upisani HQ_PROVJERA_URL i PORTFOLIO_PROVJERA_TOKEN i kad je u politiku dodat rok čuvanja.
export const SITE_CHECK_ENABLED = false;
// Lokalno je uvijek uključeno, da se može probati.
export const siteCheckOn = () => SITE_CHECK_ENABLED || process.env.NODE_ENV !== "production";

// Radovi (S.06), istim redom kao tekstovi u messages/*.json. Dugme se prikazuje tek kad rad ima link, da ništa ne vodi na 404.
// home: false znači da rad stoji samo na /radovi (na kraju spiska, da redni brojevi ostanu isti).
// Generator faktura i Mojito vode na žive demo verzije (Generator počinje prijavom). Link ka kodu: label "code".
export type WorkLink = { href: string; label: "study" | "hermes" | "demo" | "code"; external?: boolean };
/** Slika rada u dvije širine (1440 i 720 px), da telefon ne skida veliku. */
export const workSrcSet = (image: string) => `${image.replace(".webp", "-720.webp")} 720w, ${image} 1440w`;
export const WORKS: { image: string; links: WorkLink[]; home?: boolean }[] = [
  { image: "/images/rad-stara-varos.webp", links: [{ href: "/radovi/stara-varos", label: "study" }] },
  { image: "/images/rad-frizeraj.webp", links: [{ href: "/radovi/frizeraj", label: "study" }, { href: "https://github.com/myNameIsVladan/frizeraj", label: "code", external: true }] },
  { image: "/images/rad-butik.webp", links: [{ href: "https://mynameisvladan.github.io/butik-prodavnice-demo/", label: "demo", external: true }, { href: "https://github.com/myNameIsVladan/butik-prodavnice-demo", label: "code", external: true }] },
  { image: "/images/rad-dental.webp", links: [{ href: "/radovi/dental-studio", label: "study" }, { href: "https://github.com/myNameIsVladan/dental-studio-demo", label: "code", external: true }] },
  { image: "/images/rad-ognjiste.webp", links: [{ href: "/radovi/ognjiste", label: "study" }, { href: "https://ognjiste.vladandjurovic.com", label: "demo", external: true }] },
  { image: "/images/rad-okucnica.webp", links: [{ href: "/radovi/okucnica", label: "study" }, { href: "https://okucnica.vladandjurovic.com", label: "demo", external: true }] },
  { image: "/images/rad-taman.webp", links: [{ href: "/radovi/taman", label: "study" }, { href: "https://taman.vladandjurovic.com", label: "demo", external: true }] },
  { image: "/images/rad-luka.webp", links: [{ href: "/radovi/fitness-coaching", label: "study" }] },
  { image: "/images/hm-dash-pregled.webp", links: [{ href: "/hermes", label: "hermes" }] },
  { image: "/images/rad-generator.webp", home: false, links: [{ href: "https://invoice-generator-eight-dusky.vercel.app", label: "demo", external: true }] },
  { image: "/images/rad-mojito.webp", home: false, links: [{ href: "https://cocktails-rust-phi.vercel.app", label: "demo", external: true }] },
];

// Zakazivanje poziva (S.11): adresa Cal.com stranice kad bude napravljena. Dok je prazna, dugme otvara mejl.
export const CALL_URL = "https://cal.com/vladan-djurovic-xsjklw/razgovor";
