import localFont from "next/font/local";
import { Instrument_Serif, JetBrains_Mono } from "next/font/google";

// Mona Sans, isti font kao u logou. Za sajt je smanjen (samo korišćene težine, širine i slova), a pošto je
// "Mona" rezervisano ime, zove se VD Sans. Pravi ga fonts/izvor/make_web_font.py.
export const sans = localFont({
  src: "./fonts/VDSans.woff2",
  variable: "--font-vd",
  weight: "400 900",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "100% 112%" }],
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
