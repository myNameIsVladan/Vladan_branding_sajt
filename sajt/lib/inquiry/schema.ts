// Upit iz upitnika (S.11): oblik podataka i provjera na serveru. Odgovori se šalju kao redni brojevi,
// a tekst pitanja i odgovora server uzima iz messages/<jezik>.json, da u mejl i bazu ne može ući proizvoljan tekst.
import type { Locale } from "@/i18n/routing";

export type Question = { title: string; multi?: boolean; options: { label: string; other?: boolean }[] };

export type Inquiry = {
  locale: Locale;
  name: string;
  email: string;
  phone: string;
  message: string;
  answers: { question: string; answer: string }[];
};

export const LIMITS = { name: 80, email: 160, phone: 40, message: 2000, other: 200 };
export const EMAIL_RE = /^[^@\s<>()",;:]+@[^@\s<>()",;:]+\.[^@\s<>()",;:]+$/;
export const LINK_RE = /(https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|io|ru|cn|xyz|top|me|co|info|biz|link|click)\b)/i;

/** Jedan red: bez prelaza u novi red i kontrolnih znakova. */
const line = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/\p{Cc}+/gu, " ").replace(/\s+/g, " ").trim().slice(0, max) : "";

/** Više redova: ostaju samo prelazi u novi red. */
const block = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/\r\n?/g, "\n").replace(/\p{Cc}/gu, (c) => (c === "\n" ? c : " ")).trim().slice(0, max) : "";

export function parseInquiry(body: Record<string, unknown>, locale: Locale, questions: Question[]): Inquiry | null {
  const name = line(body.name, LIMITS.name);
  const email = line(body.email, LIMITS.email);
  if (!name || LINK_RE.test(name) || !EMAIL_RE.test(email) || body.consent !== true) return null;

  const raw = body.answers;
  const other = Array.isArray(body.other) ? body.other : [];
  if (!Array.isArray(raw) || raw.length !== questions.length) return null;

  const answers: Inquiry["answers"] = [];
  for (let j = 0; j < questions.length; j++) {
    const q = questions[j];
    const picked: unknown = raw[j];
    if (!Array.isArray(picked) || !picked.length) return null;
    const ids = [...new Set<unknown>(picked)];
    if (!ids.every((i): i is number => typeof i === "number" && Number.isInteger(i) && i >= 0 && i < q.options.length)) return null;
    if (!q.multi && ids.length > 1) return null;
    const parts = ids.map((i) => {
      const o = q.options[i];
      const own = o.other ? line(other[j], LIMITS.other) : "";
      return own ? `${o.label}: ${own}` : o.label;
    });
    answers.push({ question: q.title, answer: parts.join(", ") });
  }

  return { locale, name, email, phone: line(body.phone, LIMITS.phone), message: block(body.message, LIMITS.message), answers };
}
