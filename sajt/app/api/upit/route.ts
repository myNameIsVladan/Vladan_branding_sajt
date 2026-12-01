// Slanje upita (plan-sajta.md, sekcija 7): provjera i zaštita od spama → baza i mejl klijentu → kopija na Vladanov mejl → Telegram.
// Upit se smatra primljenim ako je sačuvan u bazi ILI je stigao Vladanu (Telegram ili mejl). Ako nije ništa od toga,
// vraća se greška i upitnik nudi slanje mejlom, da se upit ne izgubi i da sajt ne tvrdi ono što se nije desilo.
import { hasLocale } from "next-intl";
import { routing, type Locale } from "@/i18n/routing";
import cnr from "@/messages/cnr.json";
import en from "@/messages/en.json";
import { parseInquiry, type Question } from "@/lib/inquiry/schema";
import { limited } from "@/lib/inquiry/limit";
import { CONSENT_VERSION, saveContact, sheetReady } from "@/lib/contacts/sheet";
import { confirmationMail, ownerMail, telegramText } from "@/lib/inquiry/format";
import { saveInquiry, sendMail, sendTelegram } from "@/lib/inquiry/services";

const QUESTIONS: Record<Locale, Question[]> = {
  cnr: cnr.Home.contact.questions,
  en: en.Home.contact.questions,
};
const MAX_BODY = 12_000;
const MIN_FILL_MS = 4000;
const DAY = 24 * 60 * 60 * 1000;

const reply = (status: number, body: object) => Response.json(body, { status, headers: { "cache-control": "no-store" } });

export async function POST(request: Request) {
  // samo zahtjevi sa istog sajta
  const origin = request.headers.get("origin");
  if (origin && URL.parse(origin)?.host !== request.headers.get("host")) return reply(403, { ok: false, error: "origin" });
  if (!request.headers.get("content-type")?.startsWith("application/json")) return reply(415, { ok: false, error: "type" });

  const raw = await request.text();
  if (raw.length > MAX_BODY) return reply(413, { ok: false, error: "size" });
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
    if (!body || typeof body !== "object") throw new Error();
  } catch {
    return reply(400, { ok: false, error: "json" });
  }

  // skriveno polje popunjavaju samo botovi; prebrzo popunjen upitnik takođe nije čovjek
  if (body.website || typeof body.elapsed !== "number" || body.elapsed < MIN_FILL_MS) return reply(400, { ok: false, error: "spam" });

  const locale = hasLocale(routing.locales, body.locale) ? body.locale : routing.defaultLocale;
  const inquiry = parseInquiry(body, locale, QUESTIONS[locale]);
  if (!inquiry) return reply(400, { ok: false, error: "invalid" });

  // Caddy postavlja x-forwarded-for na pravu adresu posjetioca. Adresa se ne čuva, služi samo za brojač.
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "?";
  if (limited(`ip:${ip}`, 5) || limited(`mail:${inquiry.email.toLowerCase()}`, 3) || limited("all", 100, DAY)) {
    return reply(429, { ok: false, error: "limit" });
  }

  const now = new Date();
  const due = new Date(now.getTime() + DAY);

  const listing = sheetReady()
    ? saveContact({
        mejl: inquiry.email,
        ime: inquiry.name,
        telefon: inquiry.phone,
        odakle: "upitnik",
        opis: `Upit${locale === "en" ? " (EN)" : ""}: ${inquiry.answers[0].answer}${inquiry.message ? ` · „${inquiry.message.slice(0, 500)}“` : ""}`,
        saglasnost: `upitnik: ${CONSENT_VERSION}, ${now.toISOString().slice(0, 10)}`,
      })
    : Promise.resolve(undefined);
  const [savedId, mailed, listed] = await Promise.all([saveInquiry(inquiry, due), sendMail(confirmationMail(inquiry, due)), listing]);
  const saved = savedId !== null;
  const problems = [
    ...(saved ? [] : ["Upit NIJE sačuvan u bazi. Ova poruka je možda jedina kopija."]),
    ...(mailed ? [] : ["Mejl potvrde NIJE poslat klijentu."]),
    ...(listed === null ? ["Upit možda NIJE upisan u Google tabelu. Provjeri je."] : []),
  ];
  const copied = await sendMail(ownerMail(inquiry, now, due, problems));
  if (!copied) problems.push("Kopija upita NIJE poslata na tvoj mejl.");
  const notified = await sendTelegram(telegramText(inquiry, now, due, problems), savedId);

  if (!saved && !notified && !copied) return reply(503, { ok: false, error: "unavailable" });
  return reply(200, { ok: true, steps: { mail: mailed, telegram: notified, saved, copy: copied } });
}
