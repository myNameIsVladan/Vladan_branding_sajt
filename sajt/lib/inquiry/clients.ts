// Oznake klijenata preko Telegrama. Dok je upit označen kao „klijent“, noćno brisanje ga preskače
// (server/supabase/cuvanje.sql). Kad se saradnja završi, od tog dana teče 12 mjeseci.
import { deleteButton } from "@/lib/admin/delete";
import { rest } from "@/lib/chat/db";
import { telegram } from "@/lib/chat/telegram";

export type ClientStatus = "novo" | "klijent" | "zavrsen";
export type ClientAction = "saradjujemo" | "zavrsena";

export type InquiryRow = { id: number; ime: string; mejl: string; stigao: string; status: ClientStatus };

const FIELDS = "id,ime,mejl,stigao,status";
const DAY = 24 * 60 * 60 * 1000;
/** Poslije potvrde bot ponovo pita za 6 mjeseci; bez odgovora na pitanje pita opet za 30 dana. */
const ASK_AGAIN_MONTHS = 6;
const NO_ANSWER_MS = 30 * DAY;

const inMonths = (months: number, from = new Date()) => {
  const d = new Date(from);
  d.setUTCMonth(d.getUTCMonth() + months);
  return d.toISOString();
};

type Button = { text: string; callback_data: string };
const CODE: Record<ClientAction, string> = { saradjujemo: "s", zavrsena: "z" };
const data = (action: ClientAction, id: number) => `u:${CODE[action]}:${id}`;

/** Dugme koje ima smisla za trenutno stanje upita, i ispod njega brisanje. */
export function clientButtons(id: number, status: ClientStatus): Button[][] {
  const mark: Button =
    status === "klijent"
      ? { text: "🏁 Saradnja završena", callback_data: data("zavrsena", id) }
      : { text: "✅ Sarađujemo", callback_data: data("saradjujemo", id) };
  return [[mark], [deleteButton("u", id)]];
}

export function parseCallback(value: string): { action: ClientAction; id: number } | null {
  const match = /^u:([sz]):(\d{1,15})$/.exec(value);
  return match ? { action: match[1] === "s" ? "saradjujemo" : "zavrsena", id: Number(match[2]) } : null;
}

const day = (iso: string) => new Date(iso).toLocaleDateString("sr-Latn-ME", { timeZone: "Europe/Podgorica" });
export const describe = (row: InquiryRow) => `${row.ime} · ${row.mejl} (upit od ${day(row.stigao)})`;

/** Upisuje oznaku; null ako upita više nema (obrisan po roku ili ručno). */
export async function setClient(id: number, action: ClientAction): Promise<InquiryRow | null> {
  const patch =
    action === "saradjujemo"
      ? { status: "klijent", klijent_provjera: inMonths(ASK_AGAIN_MONTHS), posljednji_kontakt: new Date().toISOString() }
      : { status: "zavrsen", klijent_provjera: null, posljednji_kontakt: new Date().toISOString() };
  // „Saradnja završena“ važi samo za klijenta, da dvostruki ili stari klik ne pomjera rok brisanja.
  const only = action === "zavrsena" ? "&status=eq.klijent" : "&status=neq.klijent";
  const rows = await rest<InquiryRow[]>("PATCH", `upiti?id=eq.${id}${only}&select=${FIELDS}`, patch, "return=representation");
  return rows[0] ?? (await findInquiry(id));
}

export async function findInquiry(id: number): Promise<InquiryRow | null> {
  return (await rest<InquiryRow[]>("GET", `upiti?id=eq.${id}&select=${FIELDS}&limit=1`))[0] ?? null;
}

export const clients = () => rest<InquiryRow[]>("GET", `upiti?status=eq.klijent&select=${FIELDS}&order=stigao.desc&limit=30`);
export const latestInquiries = () => rest<InquiryRow[]>("GET", `upiti?select=${FIELDS}&order=stigao.desc&limit=10`);

export function sendInquiry(row: InquiryRow, text: string, buttons = clientButtons(row.id, row.status)): Promise<unknown> {
  return telegram("sendMessage", { text, reply_markup: { inline_keyboard: buttons }, link_preview_options: { is_disabled: true } });
}

/** Pita da li saradnja još traje, za klijente kojima je došlo vrijeme. Ništa ne briše. Vraća broj poslatih pitanja. */
export async function askAboutClients(): Promise<number> {
  const due = await rest<InquiryRow[]>(
    "GET",
    `upiti?status=eq.klijent&klijent_provjera=lte.${encodeURIComponent(new Date().toISOString())}&select=${FIELDS}&order=klijent_provjera.asc&limit=10`,
  );
  let sent = 0;
  for (const row of due) {
    const ok = await sendInquiry(row, `🔁 Da li još sarađuješ sa: ${describe(row)}?\n\nAko ne odgovoriš, ništa se ne briše. Pitaću ponovo za 30 dana.`, [
      [{ text: "✅ Da, sarađujemo", callback_data: data("saradjujemo", row.id) }],
      [{ text: "🏁 Saradnja završena", callback_data: data("zavrsena", row.id) }],
    ]);
    // Ako poruka nije stigla, pokušava se ponovo već sjutra.
    if (!ok) continue;
    await rest("PATCH", `upiti?id=eq.${row.id}&status=eq.klijent`, { klijent_provjera: new Date(Date.now() + NO_ANSWER_MS).toISOString() }, "return=minimal");
    sent++;
  }
  return sent;
}

/** „Da, sarađujemo“ na pitanje za već označenog klijenta: sljedeće pitanje tek za 6 mjeseci. */
export async function confirmClient(id: number): Promise<void> {
  await rest("PATCH", `upiti?id=eq.${id}&status=eq.klijent`, { klijent_provjera: inMonths(ASK_AGAIN_MONTHS), posljednji_kontakt: new Date().toISOString() }, "return=minimal");
}

export const MONTHLY_REMINDER =
  "🧹 Mjesečno čišćenje (kopije se ne brišu same):\n" +
  "• Telegram: obriši obavještenja o chatu starija od 30 dana (o važnim razgovorima starija od 6 mjeseci) i o upitima starija od 12 mjeseci.\n" +
  "• Mejl: obriši upite i prepiske starije od 12 mjeseci od posljednjeg kontakta.\n" +
  "Ne briši ono što se tiče klijenata s kojima sarađuješ (/klijenti) ni dokumenta koja zakon traži (npr. računi).";
