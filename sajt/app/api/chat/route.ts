// Chat posjetioca. GET čita razgovor (chat prozor pita svake 3 s), POST šalje poruku.
// Posjetilac se prepoznaje samo po slučajnom tokenu iz svog browsera; u bazi je samo njegov otisak.
import { randomBytes } from "node:crypto";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { limited } from "@/lib/inquiry/limit";
import * as db from "@/lib/chat/db";
import { closeIfStale, isDue, maybeAnswer, scheduleReturn, view } from "@/lib/chat/engine";
import { cleanText, clientIp, hashToken, readJson, reply, visitorToken } from "@/lib/chat/http";
import { notifyChat } from "@/lib/chat/telegram";
import { CHAT_MAX_TEXT } from "@/lib/chat/types";

const DAY = 24 * 60 * 60 * 1000;
const MAX_PER_CONVERSATION = 60;

export async function GET(request: Request) {
  const token = visitorToken(request);
  if (!token) return reply(404, { ok: false, error: "nema" });
  if (!db.dbReady()) return reply(503, { ok: false, error: "unavailable" });
  if (limited(`chat-citanje:${clientIp(request)}`, 3000)) return reply(429, { ok: false, error: "limit" });
  try {
    const found = await db.findByToken(hashToken(token));
    if (!found) return reply(404, { ok: false, error: "nema" });
    const c = await closeIfStale(found);
    const after = Number(new URL(request.url).searchParams.get("poslije")) || 0;
    const messages = await db.messagesAfter(c.id, after);
    if (isDue(c)) void maybeAnswer(c.id, clientIp(request));
    return reply(200, { ok: true, ...view(c, messages) });
  } catch {
    return reply(503, { ok: false, error: "unavailable" });
  }
}

export async function POST(request: Request) {
  const body = await readJson(request);
  if (body instanceof Response) return body;
  // skriveno polje popunjavaju samo botovi
  if (body.website) return reply(400, { ok: false, error: "spam" });
  const text = cleanText(body.tekst, CHAT_MAX_TEXT);
  if (!text) return reply(400, { ok: false, error: "invalid" });
  if (!db.dbReady()) return reply(503, { ok: false, error: "unavailable" });

  const ip = clientIp(request);
  if (limited(`chat-poruka:${ip}`, 40, 10 * 60 * 1000) || limited("chat-poruke", 600)) return reply(429, { ok: false, error: "limit" });

  try {
    let token = visitorToken(request);
    let c = token ? await db.findByToken(hashToken(token)) : null;
    // Povratnik poslije duže pauze: stari razgovor se zatvara, pa mu Hermes odgovara odmah.
    if (c) c = await closeIfStale(c);
    const isNew = !c;
    if (!c) {
      if (limited(`chat-novi:${ip}`, 5) || limited("chat-novi", 150, DAY)) return reply(429, { ok: false, error: "limit" });
      token = randomBytes(32).toString("base64url");
      const page = typeof body.stranica === "string" && /^\/[A-Za-z0-9/_-]{0,80}$/.test(body.stranica) ? body.stranica : "/";
      c = await db.createConversation({
        token_hash: hashToken(token),
        jezik: hasLocale(routing.locales, body.jezik) ? body.jezik : routing.defaultLocale,
        stranica: page,
      });
    } else if ((await db.countVisitorMessages(c.id)) >= MAX_PER_CONVERSATION) {
      return reply(429, { ok: false, error: "full" });
    }

    const message = await db.addMessage(c.id, "posjetilac", text);
    const state = c.stanje === "zatvoren" ? "ceka" : c.stanje;
    const startedWaiting = !c.ceka_od;
    // Čekanje se mjeri satom ovog servera: sat baze se razlikuje nekoliko sekundi.
    await db.updateConversation(c.id, { stanje: state, ceka_od: c.ceka_od ?? new Date().toISOString() });

    // Dok razgovor vodi Hermes, poruke Vladanu stižu bez zvuka, da može da prati i uključi se.
    const head = isNew ? `💬 NOVI CHAT #${c.broj} · stranica ${c.stranica}` : `💬 Chat #${c.broj}`;
    const foot = state === "ceka" ? "Hermes odgovara odmah." : "";
    const hint = isNew ? "Preuzimaš kad dodirneš „Otvori chat“ ili odgovoriš sa „Reply“." : "";
    const told = notifyChat(
      state === "vladan" ? "active" : "visitor",
      c.id,
      [head, `„${text}“`, [foot, hint].filter(Boolean).join("\n")].filter(Boolean).join("\n\n"),
      { silent: state === "hermes" },
    );
    const id = c.id;
    if (!c.obavijesten) void told.then((ok) => (ok ? db.updateConversation(id, { obavijesten: true }) : undefined)).catch(() => {});

    if (state !== "vladan") void maybeAnswer(c.id, ip);
    else if (startedWaiting) scheduleReturn(c.id, ip);

    return reply(200, { ok: true, token, poruka: message });
  } catch {
    return reply(503, { ok: false, error: "unavailable" });
  }
}
