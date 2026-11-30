// Vladanov direktni link na jedan razgovor (/odgovor), bez prijave. Potpisan je, važi 24 sata i samo za
// taj razgovor. Ko ima link, može da čita i piše kao Vladan. Svi linkovi prestaju da važe kad se
// promijeni CHAT_ADMIN_TOKEN.
import { createHmac } from "node:crypto";
import { sameSecret } from "./http";

const LINK_HOURS = 24;
const TOKEN = /^([0-9a-f-]{36})\.(\d{10})\.([A-Za-z0-9_-]{43})$/;

function sign(secret: string, id: string, expires: number): string {
  return createHmac("sha256", secret).update(`chat-link:${id}.${expires}`).digest("base64url");
}

/** Adresa za dugme u Telegramu; null dok link nije podešen. Token je iza #, pa ne ulazi u logove servera. */
export function replyLink(conversationId: string, now = Date.now()): string | null {
  const secret = process.env.CHAT_ADMIN_TOKEN ?? "";
  const site = process.env.SITE_URL ?? "";
  if (secret.length < 32 || !site.startsWith("https://")) return null;
  const expires = Math.floor(now / 1000) + LINK_HOURS * 3600;
  return `${site.replace(/\/$/, "")}/odgovor#${conversationId}.${expires}.${sign(secret, conversationId, expires)}`;
}

/** Razgovor za koji link važi; null ako je izmijenjen ili istekao. */
export function conversationFromLink(token: string, now = Date.now()): string | null {
  const secret = process.env.CHAT_ADMIN_TOKEN ?? "";
  const match = TOKEN.exec(token);
  if (secret.length < 32 || !match) return null;
  const [, id, expires, signature] = match;
  if (!sameSecret(signature, sign(secret, id, Number(expires)))) return null;
  return Number(expires) * 1000 > now ? id : null;
}
