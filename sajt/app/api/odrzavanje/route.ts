// Redovni poslovi, poziva ih cron na serveru (server/odrzavanje.sh). Pristup samo uz CHAT_ADMIN_TOKEN.
//   posao=chat      zatvara neaktivne razgovore
//   posao=klijenti  pita da li saradnja još traje (samo kad je došlo vrijeme)
//   posao=mjesecni  podsjetnik za ručno čišćenje Telegrama i mejla
import { limited } from "@/lib/inquiry/limit";
import { closeStaleConversations } from "@/lib/chat/engine";
import { clientIp, reply, sameSecret } from "@/lib/chat/http";
import { notify } from "@/lib/chat/telegram";
import { askAboutClients, MONTHLY_REMINDER } from "@/lib/inquiry/clients";

export async function POST(request: Request) {
  const expected = process.env.CHAT_ADMIN_TOKEN ?? "";
  const given = request.headers.get("authorization")?.replace(/^Bearer /, "") ?? "";
  if (expected.length < 32 || !sameSecret(given, expected)) {
    if (limited(`odrzavanje:${clientIp(request)}`, 10)) return reply(429, { ok: false });
    return reply(401, { ok: false });
  }
  const job = new URL(request.url).searchParams.get("posao");
  try {
    if (job === "chat") return reply(200, { ok: true, zatvoreno: await closeStaleConversations() });
    if (job === "klijenti") return reply(200, { ok: true, pitanja: await askAboutClients() });
    if (job === "mjesecni") {
      const sent = await notify(MONTHLY_REMINDER);
      return reply(sent ? 200 : 502, { ok: sent });
    }
    return reply(400, { ok: false });
  } catch {
    console.error(`[odrzavanje] posao ${job} nije uspio`);
    return reply(503, { ok: false });
  }
}
