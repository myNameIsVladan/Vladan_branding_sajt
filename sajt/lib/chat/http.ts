// Zajedničke provjere za chat API rute.
import { createHash, timingSafeEqual } from "node:crypto";

export const reply = (status: number, body: object) => Response.json(body, { status, headers: { "cache-control": "no-store" } });

export const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");

/** Token posjetioca iz zaglavlja; null ako ne liči na naš token. */
export function visitorToken(request: Request): string | null {
  const token = request.headers.get("x-chat-token");
  return token && /^[A-Za-z0-9_-]{43}$/.test(token) ? token : null;
}

// Caddy postavlja x-forwarded-for na pravu adresu posjetioca. Adresa se ne čuva, služi samo za brojač.
export const clientIp = (request: Request) => request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "?";

export function sameSecret(given: string, expected: string): boolean {
  const a = createHash("sha256").update(given).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b);
}

/** JSON tijelo zahtjeva sa istog sajta, ili odgovor sa greškom. */
export async function readJson(request: Request, max = 8000): Promise<Record<string, unknown> | Response> {
  const origin = request.headers.get("origin");
  if (origin && URL.parse(origin)?.host !== request.headers.get("host")) return reply(403, { ok: false, error: "origin" });
  if (!request.headers.get("content-type")?.startsWith("application/json")) return reply(415, { ok: false, error: "type" });
  const raw = await request.text();
  if (raw.length > max) return reply(413, { ok: false, error: "size" });
  try {
    const body = JSON.parse(raw);
    if (!body || typeof body !== "object") throw new Error();
    return body;
  } catch {
    return reply(400, { ok: false, error: "json" });
  }
}

/** Čisti tekst poruke: bez kontrolnih znakova (osim novog reda). */
export function cleanText(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  const text = value.replace(/\r\n?/g, "\n").replace(/[^\n\P{Cc}]/gu, "").replace(/\n{3,}/g, "\n\n").trim();
  return text.length <= max ? text : "";
}
