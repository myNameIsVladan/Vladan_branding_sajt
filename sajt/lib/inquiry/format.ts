// Tekstovi mejla potvrde, Telegram poruke i kopije upita za Vladana (tekstovi/sistemske-poruke.md).
import { CALL_URL, CONTACT } from "@/lib/site";
import { LINK_RE, type Inquiry } from "./schema";

const TZ = "Europe/Podgorica";

export function formatWhen(date: Date, locale: Inquiry["locale"]) {
  return new Intl.DateTimeFormat(locale === "en" ? "en-GB" : "sr-Latn-ME", {
    timeZone: TZ, weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit",
  }).format(date);
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const MAIL = {
  cnr: {
    subject: "Primio sam vaš upit ✓",
    hello: (n: string) => `Zdravo ${n},`,
    thanks: "hvala na upitu. Evo šta sam primio:",
    description: "Opis",
    reply: (when: string) => `Javljam vam se u roku od 24 sata, najkasnije do: ${when} (po crnogorskom vremenu), sa prijedlogom kako bih to riješio. Bez obaveze.`,
    call: "Ako želite brže, zakažite razgovor od 30 minuta:",
    bye: "Pozdrav,",
    role: "Sajt + automatizacija za male biznise",
    ps: "P.S. Ovaj mejl je poslat automatski, odmah po vašem upitu. Isto može raditi i za vaše klijente.",
  },
  en: {
    subject: "I've got your inquiry ✓",
    hello: (n: string) => `Hi ${n},`,
    thanks: "thanks for getting in touch. Here is what I received:",
    description: "Description",
    reply: (when: string) => `I'll get back to you within 24 hours, no later than ${when} (Montenegro time), with a proposal for how I would solve it. No obligation.`,
    call: "If you want to move faster, book a 30-minute call:",
    bye: "Best,",
    role: "Websites + automation for small businesses",
    ps: "P.S. This email was sent automatically, right after your inquiry. The same can work for your clients.",
  },
};

export type Mail = { from: string; replyTo: string; to: string; subject: string; text: string; html?: string };

export function confirmationMail(q: Inquiry, due: Date): Mail {
  const m = MAIL[q.locale];
  const from = q.locale === "en" ? CONTACT.emailEn : CONTACT.email;
  // „Šta vam treba“ je prvo pitanje. Slobodan tekst sa linkovima se ne vraća u mejl, da forma ne može služiti za slanje spama.
  const rows = q.answers.slice(0, 1).filter((a) => !LINK_RE.test(a.answer)).map((a) => [a.question.replace(/\?$/, ""), a.answer]);
  if (q.message && !LINK_RE.test(q.message)) rows.push([m.description, q.message]);
  const reply = m.reply(formatWhen(due, q.locale));

  const text = [
    m.hello(q.name), "", m.thanks, "",
    ...rows.map(([k, v]) => `${k}: ${v}`), "",
    reply, "",
    ...(CALL_URL ? [`${m.call} ${CALL_URL}`, ""] : []),
    m.bye, "Vladan Đurović", m.role, "vladandjurovic.me", "", m.ps,
  ].join("\n");

  const p = (s: string, extra = "") => `<p style="margin:0 0 16px;${extra}">${s}</p>`;
  const list = rows.map(([k, v]) => p(`<b>${esc(k)}:</b> ${esc(v).replace(/\n/g, "<br>")}`, "margin-bottom:6px")).join("");
  const call = CALL_URL ? p(`${esc(m.call)} <a href="${esc(CALL_URL)}" style="color:#141414">${esc(CALL_URL)}</a>`) : "";
  const html = `<!doctype html><html lang="${q.locale === "en" ? "en" : "sr-Latn-ME"}"><body style="margin:0;background:#f3f1eb;padding:24px 12px;font:16px/1.6 -apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#141414">
<div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:16px;padding:32px 28px">
${p(esc(m.hello(q.name)))}${p(esc(m.thanks))}
<div style="border-left:4px solid #c6f432;padding:2px 0 2px 16px;margin:0 0 16px">${list}</div>
${p(esc(reply))}${call}
${p(`${esc(m.bye)}<br><b>Vladan Đurović</b><br>${esc(m.role)}<br><a href="https://vladandjurovic.me" style="color:#141414">vladandjurovic.me</a>`)}
${p(`<em>${esc(m.ps)}</em>`, "margin:24px 0 0;padding-top:16px;border-top:1px solid #e5e3dc;font-size:14px;color:#6b6860")}
</div></body></html>`;

  return { from: `Vladan Đurović <${from}>`, replyTo: from, to: q.email, subject: m.subject, text, html };
}

/**
 * Kopija upita u Vladanovo sanduče. „Odgovori“ ide pravo klijentu. Samo običan tekst, pa ništa iz upita
 * ne može da napravi lažni link ili izgled. Pošiljalac nije kontakt@, da mejl ne izgleda kao poslat samom sebi.
 */
export function ownerMail(q: Inquiry, now: Date, due: Date, problems: string[]): Mail {
  const domain = CONTACT.email.split("@")[1];
  return {
    from: `Upit sa sajta <upiti@${domain}>`,
    replyTo: q.email,
    to: CONTACT.email,
    subject: `Novi upit: ${q.name}${q.locale === "en" ? " (EN)" : ""}`,
    text: ownerText(q, now, due, problems),
  };
}

/** Običan tekst (bez parse_mode), pa ništa iz upita ne može pokvariti formatiranje. */
export function telegramText(q: Inquiry, now: Date, due: Date, problems: string[]) {
  return ownerText(q, now, due, problems).slice(0, 4000);
}

function ownerText(q: Inquiry, now: Date, due: Date, problems: string[]) {
  const t = new Intl.DateTimeFormat("sr-Latn-ME", { timeZone: TZ, day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit" });
  const lines = [
    `🟢 NOVI UPIT · ${t.format(now)}${q.locale === "en" ? " · EN" : ""}`,
    `${q.name} · ${q.email} · ${q.phone || "bez telefona"}`,
    ...problems.map((p) => `⚠️ ${p}`),
    "",
    ...q.answers.map((a) => `${a.question} ${a.answer}`),
    ...(q.message ? ["", `„${q.message}“`] : []),
    "",
    `Odgovori do: ${formatWhen(due, "cnr")}`,
  ];
  return lines.join("\n");
}
