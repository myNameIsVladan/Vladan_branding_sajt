// Posjetilac je kliknuo na dugme za zakazivanje u chatu: razgovor se zbog toga čuva duže.
// Klik ne znači da je termin zakazan; to se vidi samo u Cal.com-u.
import { limited } from "@/lib/inquiry/limit";
import * as db from "@/lib/chat/db";
import { clientIp, hashToken, readJson, reply, visitorToken } from "@/lib/chat/http";
import { notifyChat } from "@/lib/chat/telegram";

export async function POST(request: Request) {
  const body = await readJson(request, 100);
  if (body instanceof Response) return body;
  const token = visitorToken(request);
  if (!token) return reply(400, { ok: false, error: "invalid" });
  if (!db.dbReady()) return reply(503, { ok: false, error: "unavailable" });
  if (limited(`chat-zakazivanje:${clientIp(request)}`, 10)) return reply(429, { ok: false, error: "limit" });
  try {
    const c = await db.findByToken(hashToken(token));
    if (!c) return reply(404, { ok: false, error: "nema" });
    if (await db.markBookingClick(c.id)) {
      await notifyChat("visitor", c.id, `📅 Chat #${c.broj}: posjetilac je otvorio zakazivanje. Da li je zakazao, provjeri u Cal.com-u.`, { silent: true });
    }
    return reply(200, { ok: true });
  } catch {
    return reply(503, { ok: false, error: "unavailable" });
  }
}
