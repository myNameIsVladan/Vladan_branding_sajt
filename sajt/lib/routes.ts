import { siteCheckOn } from "./site";
import { STUDY_SLUGS } from "./studies";

/**
 * Sve stranice sajta (bez oznake jezika). Jedan spisak za dvije stvari: proxy.ts po njemu vraća status 404
 * za sve ostalo, a app/sitemap.ts po njemu pravi mapu sajta. Nova stranica se mora upisati ovdje.
 */
export const PAGES = ["/", "/radovi", ...STUDY_SLUGS.map((s) => `/radovi/${s}`), "/hermes", "/privatnost"] as const;

/** Postoje, ali nisu za pretraživače (hvala poslije upita; /lab je probna stranica i u produkciji vraća 404). */
const HIDDEN = ["/hvala", ...(siteCheckOn() ? ["/provjera-sajta"] : []), ...(process.env.NODE_ENV === "production" ? [] : ["/lab"])];

/** Adresa unaprijed napravljene 404 stranice (app/[locale]/[...rest]); posjetilac je ne vidi u adresnoj traci. */
export const NOT_FOUND_PATH = "/nije-pronadjeno";

export const isPage = (path: string) => [...PAGES, ...HIDDEN].includes(path as (typeof PAGES)[number]);
