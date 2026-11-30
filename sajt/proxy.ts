import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Sve osim API ruta, Vladanove stranice /odgovor (van jezika), Next.js internih fajlova i fajlova sa ekstenzijom (slike, fontovi...).
  // Dvije kose crte su obavezne: sa jednom bi se preskočile sve putanje osim početne.
  matcher: "/((?!api|odgovor|_next|_vercel|.*\\..*).*)",
};
