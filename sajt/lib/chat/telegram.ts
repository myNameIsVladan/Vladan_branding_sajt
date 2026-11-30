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

/** Šalje poruku Vladanu. Ako je vezana za razgovor, „Reply“ na nju ide posjetiocu, a dugme otvara razgovor. false ako nije stigla. */
export async function notify(text: string, options: { conversationId?: string; silent?: boolean; replyTo?: number } = {}): Promise<boolean> {
  const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chat } = process.env;
  if (!token || !chat) return false;
  const link = options.conversationId ? replyLink(options.conversationId) : null;
  try {
    // adresa sadrži token, pa se nikad ne upisuje u log
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        chat_id: chat,
        text: text.slice(0, 4000),
        link_preview_options: { is_disabled: true },
        disable_notification: options.silent ?? false,
        ...(link ? { reply_markup: { inline_keyboard: [[{ text: "💬 Otvori chat i preuzmi", url: link }]] } } : {}),
        ...(options.replyTo ? { reply_parameters: { message_id: options.replyTo, allow_sending_without_reply: true } } : {}),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error(`[chat] telegram: HTTP ${res.status}`);
      return false;
    }
    const id = (await res.json())?.result?.message_id;
    if (options.conversationId && typeof id === "number") await linkTelegram(id, options.conversationId).catch(() => {});
    return true;
  } catch (e) {
    console.error(`[chat] telegram: ${e instanceof Error ? e.name : "greška"}`);
    return false;
  }
}
