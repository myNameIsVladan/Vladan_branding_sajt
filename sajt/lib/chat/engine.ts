// Pravila razgovora (izmjena 1. 12. 2026): Hermes odgovara odmah, a Vladan dobija obavještenje i preuzima kad
// otvori chat iz obavještenja ili pošalje poruku. Dok Vladan vodi razgovor, Hermes se vraća samo ako posjetilac
// čeka, a Vladan duže ćuti. Hermes se zove preko posrednika (server/most), kroz Unix soket.
import { request } from "node:http";
import * as db from "./db";
import { aiLimited, firstLimitNote } from "./limits";
import { notifyChat } from "./telegram";
import { CHAT_RETURN_SECONDS, type ChatMessage, type ChatView } from "./types";

/** Kad je Vladan već u razgovoru, Hermes se vraća tek ako Vladan ćuti ovoliko od svoje zadnje poruke. */
const VLADAN_ACTIVE_MS = 10 * 60 * 1000;
const RETURN_MS = CHAT_RETURN_SECONDS * 1000;
const LOCK_MS = 90_000;
/** Razgovor bez nove poruke se sam zatvara; ako posjetilac čeka Vladana, tek mnogo kasnije. */
const IDLE_MS = 2 * 60 * 60 * 1000;
const IDLE_WAITING_MS = 24 * 60 * 60 * 1000;

/** `base` i `told` idu na početku razgovora, `back` kad se Hermes vraća poslije Vladana. */
const GREETING = {
  cnr: {
    base: "Zdravo, ja sam Hermes, Vladanov AI asistent.",
    told: " Vladan je dobio obavještenje i može se uključiti.",
    back: "Opet Hermes, Vladanov AI asistent. Vladan se trenutno ne javlja, pa nastavljam ja.",
  },
  en: {
    base: "Hi, I’m Hermes, Vladan’s AI assistant.",
    told: " Vladan has been notified and can join.",
    back: "Hermes again, Vladan’s AI assistant. Vladan isn’t replying right now, so I’ll carry on.",
  },
};

const since = (iso: string | null, now: number) => (iso ? now - Date.parse(iso) : Infinity);

/** Da li je red na Hermesa. */
export function isDue(c: db.Conversation, now = Date.now()): boolean {
  if (!c.ceka_od) return false;
  if (c.stanje === "hermes" || c.stanje === "ceka") return true;
  if (c.stanje === "vladan") return since(c.ceka_od, now) >= RETURN_MS && since(c.vladan_javio, now) >= VLADAN_ACTIVE_MS;
  return false;
}

export function isStale(c: db.Conversation, now = Date.now()): boolean {
  if (c.stanje === "zatvoren") return false;
  const waiting = c.treba_vladana || c.ceka_od !== null;
  return since(c.posljednja_poruka, now) >= (waiting ? IDLE_WAITING_MS : IDLE_MS);
}

/** Zatvara razgovor ako je zastario i vraća ga u stanju koje sada važi. */
export async function closeIfStale(c: db.Conversation): Promise<db.Conversation> {
  if (!isStale(c)) return c;
  await closeConversation(c);
  return { ...c, stanje: "zatvoren", ceka_od: null, ai_zakljucan_do: null, treba_vladana: false };
}

/** Redovno održavanje (/api/odrzavanje). Vraća broj zatvorenih razgovora. */
export async function closeStaleConversations(): Promise<number> {
  const stale = (await db.quietConversations(new Date(Date.now() - IDLE_MS))).filter((c) => isStale(c));
  for (const c of stale) await closeConversation(c);
  return stale.length;
}

export function view(c: db.Conversation, poruke: ChatMessage[], now = Date.now()): ChatView {
  const locked = c.ai_zakljucan_do !== null && Date.parse(c.ai_zakljucan_do) > now;
  return {
    stanje: c.stanje,
    pise: locked && c.kvarovi === 0 && isDue(c, now),
    trebaVladana: c.treba_vladana,
    obavijesten: c.obavijesten,
    poruke,
  };
}

type BridgeAnswer = { tekst: string; predaja: boolean };

function askBridge(body: object): Promise<BridgeAnswer | null> {
  const socketPath = process.env.MOST_SOCKET;
  if (!socketPath) return Promise.resolve(null);
  return new Promise((resolve) => {
    const data = Buffer.from(JSON.stringify(body));
    const req = request(
      { socketPath, method: "POST", path: "/odgovor", headers: { "content-type": "application/json", "content-length": data.length }, timeout: 80_000 },
      (res) => {
        const chunks: Buffer[] = [];
        res.on("data", (c: Buffer) => chunks.push(c));
        res.on("end", () => {
          try {
            const json = JSON.parse(Buffer.concat(chunks).toString("utf8"));
            if (res.statusCode === 200 && json.ok && typeof json.tekst === "string") return resolve({ tekst: json.tekst, predaja: Boolean(json.predaja) });
            console.error(`[chat] hermes: HTTP ${res.statusCode} ${json.greska ?? ""}`);
          } catch {
            console.error("[chat] hermes: neispravan odgovor posrednika");
          }
          resolve(null);
        });
      },
    );
    req.on("timeout", () => req.destroy(new Error("isteklo vrijeme")));
    req.on("error", (e) => {
      console.error(`[chat] posrednik: ${e.message}`);
      resolve(null);
    });
    req.end(data);
  });
}

/**
 * Ako je red na Hermesa, sastavi i upiše njegov odgovor. Bezbjedno za višestruko pozivanje.
 * `ip` je adresa posjetioca zbog čijeg se zahtjeva odgovara (bez nje, npr. na Vladanov klik, nema granice).
 */
export async function maybeAnswer(id: string, ip?: string): Promise<void> {
  try {
    const current = await db.findById(id);
    if (!current || !isDue(current)) return;
    const c = await db.claimForAnswer(id, new Date(Date.now() + LOCK_MS));
    if (!c || !isDue(c)) return;

    // Previše AI odgovora sa iste adrese: ne zove se agent, posjetiocu se nudi zakazivanje, a Vladan dobija upozorenje.
    if (ip && aiLimited(ip)) {
      if (firstLimitNote(id)) await db.addMessage(id, "sistem", "hermes_nedostupan");
      await db.updateConversation(id, { ceka_od: null, ai_zakljucan_do: null, treba_vladana: true });
      await notifyChat("important", id, `⚠️ Chat #${c.broj}: sa iste adrese je stiglo previše pitanja, pa Hermes trenutno ne odgovara. Moguć spam.`);
      return;
    }

    // Ako posjetilac pošalje još nešto dok se odgovor sastavlja, sastavlja se novi koji obuhvata sve.
    let lastVisitor: ChatMessage | undefined;
    let answer: BridgeAnswer | null = null;
    for (let attempt = 0; attempt < 3; attempt++) {
      const history = await db.lastMessages(id, 24);
      if (history.at(-1)?.od !== "posjetilac") {
        await db.updateConversation(id, { ceka_od: null, ai_zakljucan_do: null });
        return;
      }
      lastVisitor = history.at(-1);
      await db.updateConversation(id, { ai_zakljucan_do: new Date(Date.now() + LOCK_MS).toISOString() });
      answer = await askBridge({ jezik: c.jezik, poruke: history.map((m) => ({ od: m.od, tekst: m.tekst })) });
      if (!answer || (await db.lastMessages(id, 1))[0]?.id === lastVisitor?.id) break;
    }
    if (!lastVisitor) return;

    // Dok se čekalo, Vladan se možda javio: tada se Hermesov odgovor odbacuje.
    const fresh = await db.findById(id);
    if (!fresh || !fresh.ceka_od || fresh.vladan_javio !== c.vladan_javio || fresh.stanje === "zatvoren") return;

    if (!answer) {
      const failures = fresh.kvarovi + 1;
      if (failures < 2) {
        await db.updateConversation(id, { kvarovi: failures, ai_zakljucan_do: new Date(Date.now() + 20_000).toISOString() });
        return;
      }
      await db.addMessage(id, "sistem", "hermes_nedostupan");
      await db.updateConversation(id, { kvarovi: 0, ceka_od: null, ai_zakljucan_do: null, treba_vladana: true });
      await notifyChat("important", id, `⚠️ Chat #${fresh.broj}: Hermes ne može da odgovori. Odgovori ti (Reply na ovu poruku).`);
      return;
    }

    const greeting = GREETING[fresh.jezik];
    if (fresh.stanje === "vladan") {
      await db.addMessage(id, "sistem", "hermes_preuzeo");
      await db.addMessage(id, "hermes", greeting.back);
    } else if (fresh.stanje === "ceka") {
      await db.addMessage(id, "hermes", greeting.base + (fresh.obavijesten ? greeting.told : ""));
    }
    await db.addMessage(id, "hermes", answer.tekst, answer.predaja);

    await db.updateConversation(id, {
      stanje: "hermes",
      kvarovi: 0,
      ai_zakljucan_do: null,
      ceka_od: null,
      treba_vladana: fresh.treba_vladana || answer.predaja,
    });
    if (answer.predaja) {
      await notifyChat(
        "important",
        id,
        `🟡 HERMES TREBA TEBE · chat #${fresh.broj}\nPitanje: „${lastVisitor.tekst.slice(0, 600)}“\n\nReply na ovu poruku ide posjetiocu.`,
      );
    } else {
      await notifyChat("hermes", id, `🤖 Hermes u chatu #${fresh.broj}: „${answer.tekst.slice(0, 600)}“`, { silent: true });
    }
  } catch (e) {
    console.error(`[chat] odgovor: ${e instanceof Error ? e.message : "greška"}`);
  }
}

/** Za razgovor koji vodi Vladan: provjera kad istekne čekanje, i ako posjetilac zatvori karticu. Poslije restarta servera provjera se desi pri sljedećem čitanju. */
export function scheduleReturn(id: string, ip?: string): void {
  setTimeout(() => void maybeAnswer(id, ip), RETURN_MS + 1500).unref?.();
}

export async function vladanReply(c: db.Conversation, tekst: string): Promise<void> {
  if (c.stanje !== "vladan") await db.addMessage(c.id, "sistem", "vladan_ukljucio");
  await db.updateConversation(c.id, {
    stanje: "vladan",
    vladan_javio: new Date().toISOString(),
    ceka_od: null,
    ai_zakljucan_do: null,
    treba_vladana: false,
    kvarovi: 0,
  });
  await db.addMessage(c.id, "vladan", tekst);
}

/** Vladan preuzima razgovor bez poruke. */
export async function takeOver(c: db.Conversation): Promise<void> {
  if (c.stanje !== "vladan") await db.addMessage(c.id, "sistem", "vladan_ukljucio");
  await db.updateConversation(c.id, { stanje: "vladan", vladan_javio: new Date().toISOString(), ai_zakljucan_do: null, treba_vladana: false });
}

/** Zatvara razgovor; posjetilac u chatu vidi da je završen. Nova njegova poruka ga ponovo otvara. */
export async function closeConversation(c: db.Conversation): Promise<void> {
  const wasOpen = c.stanje !== "zatvoren";
  await db.updateConversation(c.id, { stanje: "zatvoren", ceka_od: null, ai_zakljucan_do: null, treba_vladana: false });
  if (wasOpen) await db.addMessage(c.id, "sistem", "razgovor_zavrsen");
}

/** Vladan vraća razgovor Hermesu. Ako posjetilac čeka odgovor, Hermes odgovara odmah. */
export async function giveToHermes(c: db.Conversation): Promise<void> {
  const last = (await db.lastMessages(c.id, 1))[0];
  await db.updateConversation(c.id, {
    stanje: "hermes",
    vladan_javio: null,
    ai_zakljucan_do: null,
    kvarovi: 0,
    ceka_od: last?.od === "posjetilac" ? new Date().toISOString() : null,
  });
  void maybeAnswer(c.id);
}
