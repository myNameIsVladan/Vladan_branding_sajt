// Tri spoljna koraka. Svaki radi samostalno i javlja da li je uspio; greške se upisuju u log bez ličnih podataka.
// Ključevi dolaze samo iz promjenljivih okruženja na serveru (server/.env.sajt), nikad iz koda.
import { dbReady, rest } from "@/lib/chat/db";
import { telegram } from "@/lib/chat/telegram";
import { clientButtons } from "./clients";
import type { Mail } from "./format";
import type { Inquiry } from "./schema";

const TIMEOUT = 8000;

async function call(step: string, url: string, body: unknown, headers: Record<string, string>): Promise<boolean> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json", ...headers },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(TIMEOUT),
    });
    if (!res.ok) console.error(`[upit] ${step}: HTTP ${res.status}`);
    return res.ok;
  } catch (e) {
    console.error(`[upit] ${step}: ${e instanceof Error ? e.name : "greška"}`);
    return false;
  }
}

/** Supabase REST (tabela iz server/supabase/upiti.sql). Vraća broj upita; null i kad nije podešeno. */
export async function saveInquiry(q: Inquiry, due: Date): Promise<number | null> {
  if (!dbReady()) return null;
  try {
    const rows = await rest<{ id: number }[]>("POST", "upiti?select=id", {
      jezik: q.locale, ime: q.name, mejl: q.email, telefon: q.phone || null,
      odgovori: q.answers, opis: q.message || null, rok: due.toISOString(),
    }, "return=representation");
    return rows[0].id;
  } catch (e) {
    console.error(`[upit] baza: ${e instanceof Error ? e.name : "greška"}`);
    return null;
  }
}

export async function sendMail(m: Mail): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  return call("mejl", "https://api.resend.com/emails",
    { from: m.from, to: [m.to], reply_to: m.replyTo, subject: m.subject, text: m.text, html: m.html },
    { authorization: `Bearer ${key}` });
}

/** Obavještenje o upitu; kad je upit u bazi, ispod njega je dugme „Sarađujemo“. */
export async function sendTelegram(text: string, inquiryId: number | null): Promise<boolean> {
  return Boolean(await telegram("sendMessage", {
    text,
    link_preview_options: { is_disabled: true },
    ...(inquiryId ? { reply_markup: { inline_keyboard: clientButtons(inquiryId, "novo") } } : {}),
  }));
}
