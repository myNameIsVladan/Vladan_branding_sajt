// Inbox za Vladana: koristi ga samo tab „Chat“ u Hermes dashboardu (hermes-dashboard dodatak pai-os).
// Pristup je samo uz CHAT_ADMIN_TOKEN, koji je na serveru; iz browsera posjetioca se ne koristi.
import { limited } from "@/lib/inquiry/limit";
import * as db from "@/lib/chat/db";
import { giveToHermes, takeOver, vladanReply } from "@/lib/chat/engine";
import { cleanText, clientIp, reply, sameSecret } from "@/lib/chat/http";

const UUID = /^[0-9a-f-]{36}$/;

/** Otisak tokena posjetioca ne izlazi iz servera. */
function visible<T extends { token_hash: string }>(row: T): Omit<T, "token_hash"> {
  const copy: Omit<T, "token_hash"> & { token_hash?: string } = { ...row };
  delete copy.token_hash;
  return copy;
}

function denied(request: Request): Response | null {
  const expected = process.env.CHAT_ADMIN_TOKEN ?? "";
  const given = request.headers.get("authorization")?.replace(/^Bearer /, "") ?? "";
  if (expected.length >= 32 && sameSecret(given, expected)) return null;
  if (limited(`chat-admin:${clientIp(request)}`, 10)) return reply(429, { ok: false });
  return reply(401, { ok: false });
}

export async function GET(request: Request) {
  const no = denied(request);
  if (no) return no;
  const id = new URL(request.url).searchParams.get("id");
  try {
    if (id) {
      const c = UUID.test(id) ? await db.findById(id) : null;
      if (!c) return reply(404, { ok: false });
      return reply(200, { ok: true, razgovor: visible(c), poruke: await db.messagesAfter(id, 0, 500) });
    }
    const list = (await db.listConversations()).map((row) => {
      const { chat_poruke, ...c } = visible(row);
      return { ...c, zadnja: chat_poruke[0] ?? null };
    });
    return reply(200, { ok: true, razgovori: list });
  } catch {
    return reply(503, { ok: false });
  }
}

export async function POST(request: Request) {
  const no = denied(request);
  if (no) return no;
  let body: { id?: unknown; akcija?: unknown; tekst?: unknown };
  try {
    body = await request.json();
  } catch {
    return reply(400, { ok: false });
  }
  if (typeof body.id !== "string" || !UUID.test(body.id)) return reply(400, { ok: false });
  try {
    const c = await db.findById(body.id);
    if (!c) return reply(404, { ok: false });
    if (body.akcija === "poruka") {
      const text = cleanText(body.tekst, 2000);
      if (!text) return reply(400, { ok: false });
      await vladanReply(c, text);
    } else if (body.akcija === "preuzmi") await takeOver(c);
    else if (body.akcija === "hermes") await giveToHermes(c);
    else if (body.akcija === "zatvori") await db.updateConversation(c.id, { stanje: "zatvoren", ceka_od: null, treba_vladana: false });
    else if (body.akcija === "obrisi") await db.deleteConversation(c.id);
    else return reply(400, { ok: false });
    return reply(200, { ok: true });
  } catch {
    return reply(503, { ok: false });
  }
}
