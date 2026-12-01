// Telegram za chat: obavještenja Vladanu i njegovi odgovori (bot sajta, isti kao za upite).
import { createHash } from "node:crypto";
import { linkTelegram } from "./db";
import { replyLink } from "./link";
import { noticeSlot, type NoticeKind } from "./limits";

/** Tajna kojom Telegram potpisuje webhook pozive. Izvedena iz tokena, pa nema novog ključa za čuvanje. */
export function webhookSecret(token: string): string {
  return createHash("sha256").update(`telegram-webhook:${token}`).digest("hex");
}

/** Obavještenje o događaju u chatu, uz ograničenje broja (lib/chat/limits.ts). false ako nije poslato. */
export async function notifyChat(kind: NoticeKind, conversationId: string, text: string, options: { silent?: boolean } = {}): Promise<boolean> {
  const slot = noticeSlot(conversationId, kind);
  if (!slot.send) return false;
  return notify(slot.note ? `${text}\n\n${slot.note}` : text, { ...options, conversationId });
}

/** Poziv Telegram bota za Vladanov chat. Vraća rezultat, ili null ako nije uspjelo. */
export async function telegram(method: string, body: Record<string, unknown>): Promise<{ message_id?: number } | true | null> {
  const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chat } = process.env;
  if (!token || !chat) return null;
  try {
    // adresa sadrži token, pa se nikad ne upisuje u log
    const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ chat_id: chat, ...body }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error(`[chat] telegram: ${method} HTTP ${res.status}`);
      return null;
    }
    return (await res.json())?.result ?? true;
  } catch (e) {
    console.error(`[chat] telegram: ${e instanceof Error ? e.name : "greška"}`);
    return null;
  }
}

/** Dugmad pod porukom o chatu: preuzimanje i dodatni redovi. */
export function chatKeyboard(conversationId: string, rows: object[][]): object[][] {
  const link = replyLink(conversationId);
  return [...(link ? [[{ text: "💬 Otvori chat i preuzmi", url: link }]] : []), ...rows];
}

/** Šalje poruku Vladanu. Ako je vezana za razgovor, „Reply“ na nju ide posjetiocu, a dugme otvara razgovor. false ako nije stigla. */
export async function notify(text: string, options: { conversationId?: string; silent?: boolean; replyTo?: number; keyboard?: object[][] } = {}): Promise<boolean> {
  const link = options.conversationId ? replyLink(options.conversationId) : null;
  const keyboard = [...(link ? [[{ text: "💬 Otvori chat i preuzmi", url: link }]] : []), ...(options.keyboard ?? [])];
  const result = await telegram("sendMessage", {
    text: text.slice(0, 4000),
    link_preview_options: { is_disabled: true },
    disable_notification: options.silent ?? false,
    ...(keyboard.length ? { reply_markup: { inline_keyboard: keyboard } } : {}),
    ...(options.replyTo ? { reply_parameters: { message_id: options.replyTo, allow_sending_without_reply: true } } : {}),
  });
  if (!result) return false;
  const id = result === true ? undefined : result.message_id;
  if (options.conversationId && typeof id === "number") await linkTelegram(id, options.conversationId).catch(() => {});
  return true;
}
