// Besplatna provjera sajta: zaštita od spama, pa prosljeđivanje aplikaciji za klijente. Sajt ništa ne čuva.
// Token ostaje na serveru; od IP adrese aplikacija dobija samo šifrovani otisak.
import { createHmac } from "node:crypto";
import { limited } from "@/lib/inquiry/limit";
import { EMAIL_RE, LIMITS } from "@/lib/inquiry/schema";
import { siteCheckOn } from "@/lib/site";

const MIN_FILL_MS = 3000;
const DAY = 24 * 60 * 60 * 1000;

const reply = (status: number, error?: string) =>
  Response.json(error ? { ok: false, error } : { ok: true }, { status, headers: { "cache-control": "no-store" } });

export async function POST(request: Request) {
  if (!siteCheckOn()) return reply(404, "off");
  const origin = request.headers.get("origin");
  if (origin && URL.parse(origin)?.host !== request.headers.get("host")) return reply(403, "origin");
  if (!request.headers.get("content-type")?.startsWith("application/json")) return reply(415, "type");

  const raw = await request.text();
  if (raw.length > 2000) return reply(413, "size");
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
    if (!body || typeof body !== "object") throw new Error();
  } catch {
    return reply(400, "json");
  }

  if (body.website || typeof body.elapsed !== "number" || body.elapsed < MIN_FILL_MS) return reply(400, "invalid");
  const site = typeof body.site === "string" ? body.site.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!site.includes(".") || site.length > 300 || /\s/.test(site) || email.length > LIMITS.email || !EMAIL_RE.test(email) || body.consent !== true) {
    return reply(400, "invalid");
  }

  const url = process.env.HQ_PROVJERA_URL;
  const token = process.env.PORTFOLIO_PROVJERA_TOKEN;
  if (!url || !token) return reply(503, "down");

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "?";
  if (limited(`check:${ip}`, 3) || limited("check:all", 30, DAY)) return reply(429, "limit");

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
      body: JSON.stringify({ sajt: site, mejl: email, saglasnost: true, posjetilac: createHmac("sha256", token).update(ip).digest("hex") }),
      signal: AbortSignal.timeout(15_000),
    });
    if (res.status === 202) return reply(200);
    if (res.status === 429) return reply(429, "limit");
    if (res.status === 400) return reply(400, "invalid");
    console.error("Provjera sajta: aplikacija je vratila", res.status);
  } catch (e) {
    console.error("Provjera sajta:", e instanceof Error ? e.message : e);
  }
  return reply(503, "down");
}
