// Zaštita chata od spama: koliko AI odgovora dobija jedan posjetilac i koliko Telegram obavještenja stiže Vladanu.
// Brojači su u memoriji (lib/inquiry/limit.ts). Ukupne granice za AI su i u posredniku (server/most).
import { limited } from "@/lib/inquiry/limit";

const MIN = 60 * 1000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;

/** Posrednik daje najviše 60 AI odgovora na sat i 250 dnevno za sve; jedna adresa ne smije potrošiti sve. */
const AI_PER_HOUR = 20;
const AI_PER_DAY = 50;

/** true ako ova adresa više ne dobija AI odgovore. Dozvoljen odgovor se broji. */
export function aiLimited(ip: string): boolean {
  return limited(`ai-sat:${ip}`, AI_PER_HOUR) || limited(`ai-dan:${ip}`, AI_PER_DAY, DAY);
}

/** Da li se u razgovor upisuje da Hermes ne može da odgovori (jednom na sat, ne uz svaku poruku). */
export const firstLimitNote = (conversationId: string) => !limited(`ai-poruka:${conversationId}`, 1);

/**
 * visitor: poruka posjetioca dok chat vodi Hermes; active: ista dok ga vodi Vladan (njemu treba više);
 * hermes: tihi prepis Hermesovog odgovora; important: Hermes traži Vladana ili ne može da odgovori.
 */
export type NoticeKind = "visitor" | "active" | "hermes" | "important";
const PER_CHAT: Record<NoticeKind, number> = { visitor: 6, active: 30, hermes: 6, important: 2 };
const CHAT_WINDOW = 10 * MIN;
const ALL_PER_HOUR = 80;
const IMPORTANT_PER_HOUR = 20;

/** Dodatak uz poslednje obavještenje prije pauze. */
export const PAUSE_NOTE = {
  chat: "ℹ️ Za ovaj chat narednih 10 minuta ne šaljem nova obavještenja ove vrste. Sve poruke su u chatu.",
  all: "ℹ️ Previše chat obavještenja: narednih sat vremena ih ne šaljem. Pogledaj razgovore u dashboardu.",
};

/**
 * Smije li obavještenje da se pošalje. `send: false` znači preskoči; `note` se dodaje na kraj poslednjeg
 * koje prolazi prije pauze, da Vladan zna da ih ima još.
 */
export function noticeSlot(conversationId: string, kind: NoticeKind): { send: boolean; note?: string } {
  const key = `tg-${kind}:${conversationId}`;
  const max = PER_CHAT[kind];
  let note: string | undefined;
  if (limited(key, max - 1, CHAT_WINDOW)) {
    if (limited(`${key}:kraj`, 1, CHAT_WINDOW)) return { send: false };
    note = PAUSE_NOTE.chat;
  }
  const [bucket, perHour] = kind === "important" ? ["tg-vazno", IMPORTANT_PER_HOUR] : ["tg-sve", ALL_PER_HOUR];
  if (limited(String(bucket), Number(perHour) - 1)) {
    if (limited(`${bucket}:kraj`, 1)) return { send: false };
    note = PAUSE_NOTE.all;
  }
  return { send: true, note };
}
