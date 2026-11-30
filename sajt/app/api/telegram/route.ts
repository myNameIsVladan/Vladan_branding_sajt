// Webhook Telegram bota sajta: Vladanov „Reply“ na obavještenje ide posjetiocu; komande rade i bez „Reply“.
// Prihvata se samo poziv sa tajnom koju zna Telegram i samo poruke iz Vladanovog chata.
import * as db from "@/lib/chat/db";
import { closeConversation, giveToHermes, takeOver, vladanReply } from "@/lib/chat/engine";
import { cleanText, reply, sameSecret } from "@/lib/chat/http";
import { notify, webhookSecret } from "@/lib/chat/telegram";

const HELP =
  "Da odgovoriš posjetiocu, uradi „Reply“ na poruku o njegovom chatu.\n" +
  "Komande:\n/ja – preuzimam razgovor (/ja tekst – preuzimam i šaljem poruku)\n/hermes – vraćam ga Hermesu\n/kraj – završavam razgovor\n\n" +
  "Komanda kao Reply važi za taj razgovor. Bez Reply važi za otvoren razgovor sa najnovijom porukom.";

const COMMANDS = ["/ja", "/hermes", "/kraj"];
/** Bez „Reply“ se ne dira razgovor u kome zadnja 24 sata ništa nije stiglo. */
const RECENT_MS = 24 * 60 * 60 * 1000;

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
    const command = text.startsWith("/") ? text.toLowerCase().split(/[\s@]/)[0] : null;
    const replied = message.reply_to_message;
    let target = replied ? await db.conversationForTelegram(replied.message_id) : null;
    // Običan tekst bez „Reply“ ne ide nikome, da poruka ne završi kod pogrešnog posjetioca.
    if (!replied && command && COMMANDS.includes(command)) {
      target = await db.latestOpenConversation(new Date(Date.now() - RECENT_MS));
      if (!target) {
        await say("Nema otvorenog razgovora sa porukom u zadnja 24 sata. Za stariji uradi „Reply“ na poruku o njemu.");
        return reply(200, { ok: true });
      }
    }
    if (!target || (command && !COMMANDS.includes(command))) {
      await say(HELP, target?.id);
      return reply(200, { ok: true });
    }

    // „/ja tekst“: sve iza komande ide posjetiocu.
    const outgoing = command === "/ja" ? text.replace(/^\S+\s*/, "") : command ? "" : text;
    if (outgoing.length > 2000) {
      await say("Poruka je duža od 2000 znakova. Podijeli je na dvije.", target.id);
    } else if (outgoing) {
      if (command === "/ja") await takeOver(target);
      // Poslije takeOver „Vladan se uključio“ je već upisano, pa vladanReply ne smije da ga upiše ponovo.
      await vladanReply(command === "/ja" ? { ...target, stanje: "vladan" } : target, outgoing);
      await say(`✓ Poslato u chat #${target.broj}.${target.mejl ? ` Mejl posjetioca: ${target.mejl}` : ""}`, target.id);
    } else if (command === "/ja") {
      await takeOver(target);
      await say(`✓ Chat #${target.broj} je tvoj.`, target.id);
    } else if (command === "/hermes") {
      await giveToHermes(target);
      await say(`✓ Chat #${target.broj} vodi Hermes.`, target.id);
    } else {
      await closeConversation(target);
      await say(`✓ Chat #${target.broj} je završen. Posjetilac to vidi u chatu.`, target.id);
    }
  } catch {
    await say("⚠️ Nisam uspio da obradim poruku. Probaj ponovo za minut.");
  }
  return reply(200, { ok: true });
}
