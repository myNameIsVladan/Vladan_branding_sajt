// Supabase REST za chat (tabele iz server/supabase/chat.sql). Samo sa servera, tajnim ključem.
// Greške se upisuju u log bez sadržaja poruka i ličnih podataka.
import type { ChatAuthor, ChatMessage, ChatState } from "./types";

export type Conversation = {
  id: string;
  broj: number;
  token_hash: string;
  jezik: "cnr" | "en";
  stranica: string;
  ime: string | null;
  mejl: string | null;
  stanje: ChatState;
  treba_vladana: boolean;
  obavijesten: boolean;
  ceka_od: string | null;
  vladan_javio: string | null;
  ai_zakljucan_do: string | null;
  kvarovi: number;
  stvoren: string;
  posljednja_poruka: string;
  zakazivanje_klik: string | null;
};

const MESSAGE_FIELDS = "id,od,tekst,predaja,stigla";

export const dbReady = () => Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SECRET_KEY);

export async function rest<T>(method: string, path: string, body?: unknown, prefer?: string): Promise<T> {
  const { SUPABASE_URL: url, SUPABASE_SECRET_KEY: key } = process.env;
  if (!url || !key) throw new Error("baza nije podešena");
  const headers: Record<string, string> = { apikey: key, "content-type": "application/json" };
  if (key.startsWith("eyJ")) headers.authorization = `Bearer ${key}`;
  if (prefer) headers.prefer = prefer;
  const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(8000),
    cache: "no-store",
  });
  if (!res.ok) {
    console.error(`[chat] baza: ${method} ${path.split("?")[0]} HTTP ${res.status}`);
    throw new Error("baza");
  }
  const text = await res.text();
  return (text ? JSON.parse(text) : null) as T;
}

const q = encodeURIComponent;

export async function findByToken(hash: string): Promise<Conversation | null> {
  return (await rest<Conversation[]>("GET", `chat_razgovori?token_hash=eq.${q(hash)}&limit=1`))[0] ?? null;
}

export async function findById(id: string): Promise<Conversation | null> {
  return (await rest<Conversation[]>("GET", `chat_razgovori?id=eq.${q(id)}&limit=1`))[0] ?? null;
}

export async function createConversation(row: Pick<Conversation, "token_hash" | "jezik" | "stranica">): Promise<Conversation> {
  return (await rest<Conversation[]>("POST", "chat_razgovori", row, "return=representation"))[0];
}

export async function updateConversation(id: string, patch: Partial<Conversation>): Promise<void> {
  await rest("PATCH", `chat_razgovori?id=eq.${q(id)}`, patch, "return=minimal");
}

/** Zaključava razgovor za Hermesov odgovor. Samo jedan poziv u isto vrijeme dobije red nazad. */
export async function claimForAnswer(id: string, until: Date): Promise<Conversation | null> {
  const now = new Date().toISOString();
  const rows = await rest<Conversation[]>(
    "PATCH",
    `chat_razgovori?id=eq.${q(id)}&ceka_od=not.is.null&or=(ai_zakljucan_do.is.null,ai_zakljucan_do.lt.${q(now)})`,
    { ai_zakljucan_do: until.toISOString() },
    "return=representation",
  );
  return rows[0] ?? null;
}

export async function addMessage(conversationId: string, od: ChatAuthor, tekst: string, predaja = false): Promise<ChatMessage> {
  const rows = await rest<ChatMessage[]>(
    "POST",
    `chat_poruke?select=${MESSAGE_FIELDS}`,
    { razgovor_id: conversationId, od, tekst: tekst.slice(0, 2000), predaja },
    "return=representation",
  );
  // posljednja_poruka upisuje okidač u bazi (server/supabase/cuvanje.sql)
  return rows[0];
}

export async function messagesAfter(conversationId: string, after = 0, limit = 200): Promise<ChatMessage[]> {
  return rest("GET", `chat_poruke?razgovor_id=eq.${q(conversationId)}&id=gt.${Math.trunc(after)}&select=${MESSAGE_FIELDS}&order=id.asc&limit=${limit}`);
}

/** Zadnjih n poruka, od starije ka novijoj. */
export async function lastMessages(conversationId: string, n: number): Promise<ChatMessage[]> {
  const rows = await rest<ChatMessage[]>("GET", `chat_poruke?razgovor_id=eq.${q(conversationId)}&od=neq.sistem&select=${MESSAGE_FIELDS}&order=id.desc&limit=${n}`);
  return rows.reverse();
}

export async function countVisitorMessages(conversationId: string): Promise<number> {
  const rows = await rest<{ id: number }[]>("GET", `chat_poruke?razgovor_id=eq.${q(conversationId)}&od=eq.posjetilac&select=id&limit=101`);
  return rows.length;
}

export async function linkTelegram(messageId: number, conversationId: string): Promise<void> {
  await rest("POST", "chat_telegram", { poruka_id: messageId, razgovor_id: conversationId }, "resolution=ignore-duplicates,return=minimal");
}

export async function conversationForTelegram(messageId: number): Promise<Conversation | null> {
  const row = (await rest<{ razgovor_id: string }[]>("GET", `chat_telegram?poruka_id=eq.${Math.trunc(messageId)}&select=razgovor_id&limit=1`))[0];
  return row ? findById(row.razgovor_id) : null;
}

/** Otvoren razgovor sa najnovijom porukom, ne stariji od `since`. Za Telegram komande bez „Reply“. */
export async function latestOpenConversation(since: Date): Promise<Conversation | null> {
  const rows = await rest<Conversation[]>(
    "GET",
    `chat_razgovori?stanje=neq.zatvoren&posljednja_poruka=gt.${q(since.toISOString())}&order=posljednja_poruka.desc&limit=1`,
  );
  return rows[0] ?? null;
}

/** Otvoreni razgovori u kojima od `before` ništa nije stiglo (kandidati za automatsko zatvaranje). */
export async function quietConversations(before: Date): Promise<Conversation[]> {
  return rest("GET", `chat_razgovori?stanje=neq.zatvoren&posljednja_poruka=lt.${q(before.toISOString())}&order=posljednja_poruka.asc&limit=200`);
}

export async function listConversations(limit = 50): Promise<(Conversation & { chat_poruke: ChatMessage[] })[]> {
  return rest(
    "GET",
    `chat_razgovori?select=*,chat_poruke(${MESSAGE_FIELDS})&order=posljednja_poruka.desc&limit=${limit}` +
      "&chat_poruke.od=neq.sistem&chat_poruke.order=id.desc&chat_poruke.limit=1",
  );
}

/** Upisuje prvi klik na zakazivanje. true samo tada, da Vladan dobije jedno obavještenje. */
export async function markBookingClick(id: string): Promise<boolean> {
  const rows = await rest<{ id: string }[]>(
    "PATCH",
    `chat_razgovori?id=eq.${q(id)}&zakazivanje_klik=is.null&select=id`,
    { zakazivanje_klik: new Date().toISOString() },
    "return=representation",
  );
  return rows.length > 0;
}

export async function findByNumber(broj: number): Promise<Conversation | null> {
  return (await rest<Conversation[]>("GET", `chat_razgovori?broj=eq.${broj}&limit=1`))[0] ?? null;
}

export async function deleteConversation(id: string): Promise<void> {
  await rest("DELETE", `chat_razgovori?id=eq.${q(id)}`, undefined, "return=minimal");
}
