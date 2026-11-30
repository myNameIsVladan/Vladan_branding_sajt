// Posjetilac ostavlja mejl u chatu, da mu Vladan može odgovoriti i kad zatvori prozor.
import { EMAIL_RE, LIMITS } from "@/lib/inquiry/schema";
import { limited } from "@/lib/inquiry/limit";
import * as db from "@/lib/chat/db";
import { cleanText, clientIp, hashToken, readJson, reply, visitorToken } from "@/lib/chat/http";
import { notify } from "@/lib/chat/telegram";

export async function POST(request: Request) {
  const body = await readJson(request, 1000);
  if (body instanceof Response) return body;
  const token = visitorToken(request);
  const email = cleanText(body.mejl, LIMITS.email);
  if (!token || !EMAIL_RE.test(email)) return reply(400, { ok: false, error: "invalid" });
  if (!db.dbReady()) return reply(503, { ok: false, error: "unavailable" });
  if (limited(`chat-mejl:${clientIp(request)}`, 6)) return reply(429, { ok: false, error: "limit" });
  try {
    const c = await db.findByToken(hashToken(token));
    if (!c) return reply(404, { ok: false, error: "nema" });
    await db.updateConversation(c.id, { mejl: email });
    await db.addMessage(c.id, "sistem", "mejl_sacuvan");
    await notify(`📧 Chat #${c.broj}: posjetilac je ostavio mejl\n${email}`, { conversationId: c.id });
    return reply(200, { ok: true });
  } catch {
    return reply(503, { ok: false, error: "unavailable" });
  }
}
