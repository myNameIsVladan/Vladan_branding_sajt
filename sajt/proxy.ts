import { NextResponse, type NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { isPage, NOT_FOUND_PATH } from "./lib/routes";

const intl = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const prefix = /^\/(en|cnr)(?=\/|$)/.exec(pathname);
  const path = pathname.slice(prefix?.[0].length ?? 0).replace(/\/$/, "") || "/";
  // Nepostojeća adresa dobija naš izgled 404 i pravi status 404. Bez ovoga bi status bio 200: sa
  // cacheComponents Next počne da šalje stranicu prije nego što ona sama otkrije da ne postoji.
  if (!isPage(path)) {
    const locale = prefix?.[1] === "en" ? "en" : routing.defaultLocale;
    return NextResponse.rewrite(new URL(`/${locale}${NOT_FOUND_PATH}`, request.url), { status: 404 });
  }
  return intl(request);
}

export const config = {
  // Sve osim API ruta, Vladanove stranice /odgovor (van jezika), Next.js internih fajlova i fajlova sa ekstenzijom (slike, fontovi...).
  // Dvije kose crte su obavezne: sa jednom bi se preskočile sve putanje osim početne.
  matcher: "/((?!api|odgovor|_next|_vercel|.*\\..*).*)",
};
