// Webhook Telegram bota sajta: Vladanov „Reply“ na obavještenje ide posjetiocu; komande rade i bez „Reply“.
// Prihvata se samo poziv sa tajnom koju zna Telegram i samo poruke iz Vladanovog chata.
import { confirmButtons, deleteButton, deleteInquiry, parseDelete } from "@/lib/admin/delete";
import * as db from "@/lib/chat/db";
import { closeConversation, giveToHermes, isStale, takeOver, vladanReply } from "@/lib/chat/engine";
import { cleanText, reply, sameSecret } from "@/lib/chat/http";
import { chatKeyboard, notify, telegram, webhookSecret } from "@/lib/chat/telegram";
import * as clientsDb from "@/lib/inquiry/clients";

const HELP =
  "Da odgovoriš posjetiocu, uradi „Reply“ na poruku o njegovom chatu.\n" +
  "Komande:\n/ja – preuzimam razgovor (/ja tekst – preuzimam i šaljem poruku)\n/hermes – vraćam ga Hermesu\n/kraj – završavam razgovor\n\n" +
  "Komanda kao Reply važi za taj razgovor. Bez Reply važi za otvoren razgovor sa najnovijom porukom.\n" +
  "/chatovi – aktivni razgovori\n/obrisi – brisanje chata: kao Reply na poruku o njemu, ili /obrisi broj\n\n" +
  "Klijenti:\n/klijenti – s kim sarađuješ\n/upiti – zadnjih 10 upita, sa dugmetom za oznaku";

const COMMANDS = ["/ja", "/hermes", "/kraj"];
/** Bez „Reply“ se ne dira razgovor u kome zadnja 24 sata ništa nije stiglo. */
const RECENT_MS = 24 * 60 * 60 * 1000;

const LEFT_BEHIND = "Kopije u Google tabeli, Telegramu, mejlu i Cal.com-u ostaju.";

/** Brisanje upita ili chata: pitanje, potvrda ili odustajanje. */
async function handleDelete(query: NonNullable<Update["callback_query"]>, target: NonNullable<ReturnType<typeof parseDelete>>): Promise<string> {
  const messageId = query.message?.message_id;
  const setButtons = (rows: object[][]) => telegram("editMessageReplyMarkup", { message_id: messageId, reply_markup: { inline_keyboard: rows } });
  const done = async (text: string) => {
    await notify(`🗑 ${text}\n${LEFT_BEHIND}`, { silent: true, replyTo: messageId });
  };

  if (target.kind === "u") {
    const id = Number(target.id);
    const row = await clientsDb.findInquiry(id);
    if (!row) {
      await setButtons([]);
      return "Tog upita više nema u bazi.";
    }
    if (target.step === "b") {
      await setButtons(confirmButtons("u", id));
      return row.status === "klijent" ? "Pažnja: ovo je klijent. Potvrdi brisanje." : "Potvrdi brisanje upita.";
    }
    if (target.step === "bn") {
      await setButtons(clientsDb.clientButtons(id, row.status));
      return "Ništa nije obrisano.";
    }
    if (!(await deleteInquiry(id))) return "Tog upita više nema u bazi.";
    await setButtons([]);
    await done(`Upit je trajno obrisan: ${clientsDb.describe(row)}`);
    return "Upit je obrisan.";
  }

  const chat = await db.findById(target.id);
  if (!chat) {
    await setButtons([]);
    return "Tog chata više nema u bazi.";
  }
  if (target.step === "b") {
    await setButtons(confirmButtons("c", chat.id));
    return "Potvrdi brisanje chata i svih poruka.";
  }
  if (target.step === "bn") {
    await setButtons(chatKeyboard(chat.id, [[deleteButton("c", chat.id)]]));
    return "Ništa nije obrisano.";
  }
  await db.deleteConversation(chat.id);
  await setButtons([]);
  await done(`Chat #${chat.broj} i sve njegove poruke su trajno obrisani.`);
  return "Chat je obrisan.";
}

/** Pritisak na dugme ispod poruke. */
async function handleButton(query: NonNullable<Update["callback_query"]>): Promise<void> {
  const removal = parseDelete(query.data ?? "");
  if (removal) {
    let text = "Nije uspjelo. Probaj ponovo za minut.";
    try {
      text = await handleDelete(query, removal);
    } catch {}
    await telegram("answerCallbackQuery", { callback_query_id: query.id, text });
    return;
  }
  const parsed = clientsDb.parseCallback(query.data ?? "");
  let answer = "Ovo dugme više ne važi.";
  try {
    if (parsed) {
      const before = await clientsDb.findInquiry(parsed.id);
      const row = before ? await clientsDb.setClient(parsed.id, parsed.action) : null;
      if (!before || !row) answer = "Tog upita više nema u bazi.";
      else {
        // Ponovljeno „sarađujemo“ je odgovor na polugodišnju provjeru.
        if (parsed.action === "saradjujemo" && before.status === "klijent") await clientsDb.confirmClient(row.id);
        const changed = before.status !== row.status;
        answer =
          row.status === "klijent"
            ? "Označeno: sarađujete. Upit se ne briše."
            : row.status === "zavrsen"
              ? changed
                ? "Saradnja završena. Upit se briše za 12 mjeseci."
                : "Saradnja je već označena kao završena."
              : "Ovaj upit nije označen kao klijent.";
        await telegram("editMessageReplyMarkup", {
          message_id: query.message?.message_id,
          reply_markup: { inline_keyboard: clientsDb.clientButtons(row.id, row.status) },
        });
        await notify(`${answer}\n${clientsDb.describe(row)}`, { silent: true, replyTo: query.message?.message_id });
      }
    }
  } catch {
    answer = "Nije uspjelo. Probaj ponovo za minut.";
  }
  await telegram("answerCallbackQuery", { callback_query_id: query.id, text: answer });
}

/** /klijenti i /upiti. false ako poruka nije jedna od tih komandi. */
async function handleClientCommand(command: string | null): Promise<boolean> {
  if (command !== "/klijenti" && command !== "/upiti") return false;
  const rows = command === "/klijenti" ? await clientsDb.clients() : await clientsDb.latestInquiries();
  if (!rows.length) await notify(command === "/klijenti" ? "Nijedan upit nije označen kao klijent." : "U bazi nema upita.", { silent: true });
  for (const row of rows) {
    await clientsDb.sendInquiry(row, `${row.status === "klijent" ? "🤝 " : row.status === "zavrsen" ? "🏁 " : ""}${clientsDb.describe(row)}`);
  }
  return true;
}

/** Koliko razgovora /chatovi šalje najviše; svaki je zasebna poruka, da Reply i dugme rade za njega. */
const LIST_MAX = 10;
const WHO = { posjetilac: "Posjetilac", hermes: "Hermes", vladan: "Ti", sistem: "Sistem" } as const;

/** /chatovi: otvoreni razgovori, prvo oni koji čekaju Vladana. Samo gledanje, ništa ne preuzima. */
async function listActiveChats(say: (text: string, conversationId?: string, keyboard?: object[][]) => Promise<boolean>): Promise<void> {
  const waits = (c: db.Conversation) => c.treba_vladana || (c.stanje === "vladan" && c.ceka_od !== null);
  const open = (await db.listConversations())
    .filter((c) => c.stanje !== "zatvoren" && !isStale(c))
    .sort((a, b) => Number(waits(b)) - Number(waits(a)));
  if (!open.length) {
    await say("Nema aktivnih razgovora.");
    return;
  }
  await say(`Aktivnih razgovora: ${open.length}${open.length > LIST_MAX ? ` (prikazujem ${LIST_MAX})` : ""}`);
  for (const c of open.slice(0, LIST_MAX)) {
    const state = waits(c) ? "🔴 čeka tebe" : c.stanje === "vladan" ? "vodiš ti" : c.stanje === "hermes" ? "vodi Hermes" : "čeka odgovor";
    const when = new Date(c.posljednja_poruka).toLocaleString("sr-Latn-ME", { timeZone: "Europe/Podgorica", day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit" });
    const last = c.chat_poruke[0];
    await say(`💬 Chat #${c.broj} · ${state} · ${c.jezik}\nZadnja poruka: ${when}${last ? `\n${WHO[last.od]}: „${last.tekst.slice(0, 200)}“` : ""}`, c.id, [[deleteButton("c", c.id)]]);
  }
}

type Update = {
  callback_query?: { id: string; data?: string; message?: { message_id: number; chat?: { id: number } } };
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
  const button = update.callback_query;
  if (button) {
    if (String(button.message?.chat?.id) === chat) await handleButton(button);
    return reply(200, { ok: true });
  }
  const message = update.message;
  if (!message || String(message.chat?.id) !== chat) return reply(200, { ok: true });

  const say = (text: string, conversationId?: string, keyboard?: object[][]) => notify(text, { silent: true, replyTo: message.message_id, conversationId, keyboard });
  try {
    const text = cleanText(message.text, 4000);
    if (!text) {
      await say("U chat mogu da pošaljem samo tekst.");
      return reply(200, { ok: true });
    }
    const command = text.startsWith("/") ? text.toLowerCase().split(/[\s@]/)[0] : null;
    if (await handleClientCommand(command)) return reply(200, { ok: true });
    // Radi i za zatvorene razgovore. Samo preko Reply ili broja, nikad „posljednji“, da se ne obriše pogrešan.
    if (command === "/obrisi") {
      const broj = /^\S+\s+#?(\d{1,12})$/.exec(text)?.[1];
      const reply_to = message.reply_to_message;
      const doomed = broj ? await db.findByNumber(Number(broj)) : reply_to ? await db.conversationForTelegram(reply_to.message_id) : null;
      if (!doomed) await say("Koji chat? Uradi „Reply“ na poruku o njemu ili upiši /obrisi i broj, npr. /obrisi 12.");
      else await notify(`Obrisati chat #${doomed.broj} i sve njegove poruke? Ovo se ne može vratiti.`, { silent: true, replyTo: message.message_id, keyboard: confirmButtons("c", doomed.id) });
      return reply(200, { ok: true });
    }
    if (command === "/chatovi") {
      await listActiveChats(say);
      return reply(200, { ok: true });
    }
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
