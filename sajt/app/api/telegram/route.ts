// Webhook Telegram bota sajta: Vladanov „Reply“ na obavještenje ide posjetiocu.
// Prihvata se samo poziv sa tajnom koju zna Telegram i samo poruke iz Vladanovog chata.
import * as db from "@/lib/chat/db";
import { giveToHermes, takeOver, vladanReply } from "@/lib/chat/engine";
import { cleanText, reply, sameSecret } from "@/lib/chat/http";
import { notify, webhookSecret } from "@/lib/chat/telegram";

const HELP =
  "Da odgovoriš posjetiocu, uradi „Reply“ na poruku o njegovom chatu.\n" +
  "Reply sa komandom:\n/ja – preuzimam razgovor\n/hermes – vraćam ga Hermesu\n/kraj – zatvaram razgovor";

type Update = {
  message?: { message_id: number; chat?: { id: number }; text?: string; reply_to_message?: { message_id: number } };
};

export async function POST(request: Request) {
  const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chat } = process.env;
  if (!token || !chat) return reply(503, { ok: false });
  if (!sameSecret(request.headers.get("x-telegram-bot-api-secret-token") ?? "", webhookSecret(token))) return reply(401, { ok: false });

  let update: Update;
  try {
    update = await request.json();
  } catch {
    return reply(400, { ok: false });
  }
  // Na sve ostalo se odgovara 200, da Telegram ne ponavlja isti događaj.
  const message = update.message;
  if (!message || String(message.chat?.id) !== chat) return reply(200, { ok: true });

  const say = (text: string, conversationId?: string) => notify(text, { silent: true, replyTo: message.message_id, conversationId });
  try {
    const text = cleanText(message.text, 4000);
    if (!text) {
      await say("U chat mogu da pošaljem samo tekst.");
      return reply(200, { ok: true });
    }
    const target = message.reply_to_message ? await db.conversationForTelegram(message.reply_to_message.message_id) : null;
    if (!target) {
      await say(HELP);
      return reply(200, { ok: true });
    }
    const command = text.toLowerCase().split(/[\s@]/)[0];
    if (command === "/ja") {
      await takeOver(target);
      await say(`✓ Chat #${target.broj} je tvoj.`, target.id);
    } else if (command === "/hermes") {
      await giveToHermes(target);
      await say(`✓ Chat #${target.broj} vodi Hermes.`, target.id);
    } else if (command === "/kraj") {
      await db.updateConversation(target.id, { stanje: "zatvoren", ceka_od: null, treba_vladana: false });
      await say(`✓ Chat #${target.broj} je zatvoren.`, target.id);
    } else if (command.startsWith("/")) {
      await say(HELP, target.id);
    } else if (text.length > 2000) {
      await say("Poruka je duža od 2000 znakova. Podijeli je na dvije.", target.id);
    } else {
      await vladanReply(target, text);
      await say(`✓ Poslato u chat #${target.broj}.${target.mejl ? ` Mejl posjetioca: ${target.mejl}` : ""}`, target.id);
    }
  } catch {
    await say("⚠️ Nisam uspio da obradim poruku. Probaj ponovo za minut.");
  }
  return reply(200, { ok: true });
}
