import localFont from "next/font/local";
import { Instrument_Serif, JetBrains_Mono } from "next/font/google";

// Mona Sans: varijabilni font (težina 200–900, širina 75–125 %), lokalni fajl, isti kao u logou.
export const mona = localFont({
  src: "./fonts/MonaSans.ttf",
  variable: "--font-mona",
  weight: "200 900",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
});

// Akcent riječi u naslovima (Instrument Serif italic) i oznake (JetBrains Mono).
// next/font ih preuzme pri buildu i servira sa našeg domena; latin-ext pokriva č, ć, š, ž, đ.
export const instrument = Instrument_Serif({
  weight: "400",
  style: ["italic"], // na sajtu se koristi samo kurziv (klasa .s)
  subsets: ["latin", "latin-ext"],
  variable: "--font-instrument",
  display: "swap",
});

export const jetbrains = JetBrains_Mono({
  weight: "500",
  // sitne oznake: ne učitavaju se unaprijed, da ne otimaju brzinu naslovu i glavnoj slici
  preload: false,
  subsets: ["latin", "latin-ext"],
  variable: "--font-jetbrains",
  display: "swap",
});
