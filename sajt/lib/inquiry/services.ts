// Tri spoljna koraka. Svaki radi samostalno i vraća true/false; greške se upisuju u log bez ličnih podataka.
// Ključevi dolaze samo iz promjenljivih okruženja na serveru (server/.env.sajt), nikad iz koda.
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

/** Supabase REST (tabela iz server/supabase/upiti.sql). false i kad nije podešeno. */
export async function saveInquiry(q: Inquiry, due: Date): Promise<boolean> {
  const { SUPABASE_URL: url, SUPABASE_SECRET_KEY: key } = process.env;
  if (!url || !key) return false;
  const headers: Record<string, string> = { apikey: key, prefer: "return=minimal" };
  if (key.startsWith("eyJ")) headers.authorization = `Bearer ${key}`; // stari service_role ključ (JWT)
  return call("baza", `${url.replace(/\/$/, "")}/rest/v1/upiti`, {
    jezik: q.locale, ime: q.name, mejl: q.email, telefon: q.phone || null,
    odgovori: q.answers, opis: q.message || null, rok: due.toISOString(),
  }, headers);
}

export async function sendMail(m: Mail): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  return call("mejl", "https://api.resend.com/emails",
    { from: m.from, to: [m.to], reply_to: m.replyTo, subject: m.subject, text: m.text, html: m.html },
    { authorization: `Bearer ${key}` });
}

export async function sendTelegram(text: string): Promise<boolean> {
  const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chat } = process.env;
  if (!token || !chat) return false;
  // adresa sadrži token, pa se nikad ne upisuje u log
  return call("telegram", `https://api.telegram.org/bot${token}/sendMessage`,
    { chat_id: chat, text, link_preview_options: { is_disabled: true } }, {});
}
