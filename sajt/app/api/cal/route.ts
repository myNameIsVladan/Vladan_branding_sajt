// Webhook iz Cal.com-a: zakazan, pomjeren i otkazan poziv → Google tabela kontakata i poruka u Telegram.
// Prihvata se samo poziv potpisan tajnom CAL_WEBHOOK_SECRET (ista se upisuje u Cal.com).
// Novi red u tabeli nastaje samo ako je na formi za zakazivanje označena kvačica „saglasnost“.
import { createHmac } from "node:crypto";
import { reply, sameSecret } from "@/lib/chat/http";
import { notify } from "@/lib/chat/telegram";
import { CONSENT_VERSION, saveContact, sheetReady, type Contact } from "@/lib/contacts/sheet";
import { EMAIL_RE, LIMITS } from "@/lib/inquiry/schema";

const EVENTS: Record<string, NonNullable<Contact["poziv"]>> = {
  BOOKING_CREATED: "zakazan",
  BOOKING_RESCHEDULED: "pomjeren",
  BOOKING_CANCELLED: "otkazan",
};

type Answer = { value?: unknown };
type CalBody = {
  triggerEvent?: string;
  payload?: {
    startTime?: string;
    attendees?: { email?: string; name?: string }[];
    responses?: Record<string, Answer | undefined>;
  };
};

const line = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/\p{Cc}+/gu, " ").replace(/\s+/g, " ").trim().slice(0, max) : "";

export async function POST(request: Request) {
  const secret = process.env.CAL_WEBHOOK_SECRET ?? "";
  if (secret.length < 24) return reply(503, { ok: false });
  const raw = await request.text();
  if (raw.length > 60_000) return reply(413, { ok: false });
  const expected = createHmac("sha256", secret).update(raw).digest("hex");
  if (!sameSecret(request.headers.get("x-cal-signature-256") ?? "", expected)) return reply(401, { ok: false });

  let body: CalBody;
  try {
    body = JSON.parse(raw);
  } catch {
    return reply(400, { ok: false });
  }
  // Na ostale događaje (i probni „ping“) odgovara se 200.
  const event = body.triggerEvent ?? "";
  const call = Object.hasOwn(EVENTS, event) ? EVENTS[event] : null;
  if (!call) return reply(200, { ok: true });

  const booking = body.payload ?? {};
  const answers = booking.responses ?? {};
  const email = line(answers.email?.value ?? booking.attendees?.[0]?.email, LIMITS.email);
  if (!EMAIL_RE.test(email)) return reply(200, { ok: true });
  const name = line(answers.name?.value, LIMITS.name) || line(booking.attendees?.[0]?.name, LIMITS.name);
  const phone = line(answers.attendeePhoneNumber?.value ?? answers.phone?.value, LIMITS.phone);
  const notes = line(answers.notes?.value, 500);
  const consent = answers.saglasnost?.value === true || answers.saglasnost?.value === "true";
  const start = booking.startTime && !Number.isNaN(Date.parse(booking.startTime)) ? booking.startTime : "";
  const when = start
    ? new Date(start).toLocaleString("sr-Latn-ME", { timeZone: "Europe/Podgorica", day: "numeric", month: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit" })
    : "";

  const result = sheetReady()
    ? await saveContact({
        mejl: email,
        ime: name,
        telefon: phone,
        odakle: "zakazivanje",
        poziv: call,
        termin: start,
        opis: `Poziv ${call}${when ? `: ${when}` : ""}${notes ? ` · „${notes}“` : ""}`,
        saglasnost: consent ? `zakazivanje: ${CONSENT_VERSION}, ${new Date().toISOString().slice(0, 10)}` : undefined,
      })
    : null;

  const problem = !sheetReady()
    ? ""
    : result === null
      ? "\n⚠️ Možda NIJE upisano u tabelu. Provjeri je."
      : result === "preskoceno"
        ? "\n⚠️ Nije upisano u tabelu: uz poziv nije stigla saglasnost."
        : "";
  await notify(`📅 Poziv ${call}\n${name || "bez imena"} · ${email}${phone ? ` · ${phone}` : ""}${when ? `\n${when}` : ""}${problem}`);
  return reply(200, { ok: true });
}
