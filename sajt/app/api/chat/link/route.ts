// API za stranicu /odgovor: jedan razgovor, pristup samo uz potpisani link iz Telegrama (lib/chat/link.ts).
// Brisanje se odavde namjerno ne može; za to je dashboard.
import { limited } from "@/lib/inquiry/limit";
import * as db from "@/lib/chat/db";
import { closeConversation, giveToHermes, takeOver, view, vladanReply } from "@/lib/chat/engine";
import { cleanText, clientIp, readJson, reply } from "@/lib/chat/http";
import { conversationFromLink } from "@/lib/chat/link";

async function open(request: Request): Promise<db.Conversation | Response> {
  const id = conversationFromLink(request.headers.get("x-chat-link") ?? "");
  if (!id) {
    if (limited(`chat-link:${clientIp(request)}`, 20)) return reply(429, { ok: false });
    return reply(401, { ok: false });
  }
  return (await db.findById(id)) ?? reply(404, { ok: false });
}

export async function GET(request: Request) {
  try {
    const c = await open(request);
    if (c instanceof Response) return c;
    return reply(200, {
      ok: true,
      broj: c.broj,
      jezik: c.jezik,
      stranica: c.stranica,
      mejl: c.mejl,
      ...view(c, await db.messagesAfter(c.id, 0, 500)),
    });
  } catch {
    return reply(503, { ok: false });
  }
}

export async function POST(request: Request) {
  const body = await readJson(request);
  if (body instanceof Response) return body;
  try {
    const c = await open(request);
    if (c instanceof Response) return c;
    if (body.akcija === "poruka") {
      const text = cleanText(body.tekst, 2000);
      if (!text) return reply(400, { ok: false });
      await vladanReply(c, text);
    } else if (body.akcija === "preuzmi") await takeOver(c);
    else if (body.akcija === "hermes") await giveToHermes(c);
    else if (body.akcija === "zatvori") await closeConversation(c);
    else return reply(400, { ok: false });
    return reply(200, { ok: true });
  } catch {
    return reply(503, { ok: false });
  }
}
