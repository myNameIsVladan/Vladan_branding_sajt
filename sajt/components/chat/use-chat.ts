"use client";

// Veza chat prozora sa serverom: čita razgovor (češće dok je prozor otvoren), šalje poruke
// i ponavlja slanje kad veza pukne, da se poruka ne izgubi.
import { useCallback, useEffect, useRef, useState } from "react";
import { CHAT_FORGET_MS, CHAT_TOKEN_KEY, type ChatMessage, type ChatState, type ChatView } from "@/lib/chat/types";

const OPEN_MS = 2500;
const CLOSED_MS = 12_000;
/** Zatvoren prozor pita server samo dok je razgovor svjež. */
const FRESH_MS = 30 * 60 * 1000;

export type Pending = { key: number; tekst: string; failed: boolean };
export type SendError = "limit" | "full" | "down" | null;

type Meta = { stanje: ChatState | null; pise: boolean; trebaVladana: boolean; obavijesten: boolean };
const EMPTY: Meta = { stanje: null, pise: false, trebaVladana: false, obavijesten: false };

const readToken = () => {
  try {
    return localStorage.getItem(CHAT_TOKEN_KEY);
  } catch {
    return null;
  }
};
const writeToken = (token: string | null) => {
  try {
    if (token) localStorage.setItem(CHAT_TOKEN_KEY, token);
    else localStorage.removeItem(CHAT_TOKEN_KEY);
  } catch {
    /* privatni prozor bez skladišta: razgovor traje dok je stranica otvorena */
  }
};
const now = () => Date.now();

export function useChat(open: boolean, locale: string, onIncoming: (messages: ChatMessage[]) => void) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [meta, setMeta] = useState<Meta>(EMPTY);
  const [pending, setPending] = useState<Pending[]>([]);
  const [error, setError] = useState<SendError>(null);
  const token = useRef<string | null>(null);
  // Samo odgovori iz čitanja pomjeraju ovu oznaku, da se ne preskoči poruka koja je stigla prije naše.
  const readUpTo = useRef(0);
  const restored = useRef(false);
  const lastActivity = useRef(0);
  const polling = useRef(false);
  const queue = useRef<Pending[]>([]);
  const sending = useRef(false);
  // vrijeme posljednje poruke nekog od učesnika (sistemske se ne računaju)
  const lastMessageAt = useRef(0);
  const incoming = useRef(onIncoming);
  useEffect(() => {
    incoming.current = onIncoming;
  });

  const merge = useCallback((list: ChatMessage[]) => {
    if (!list.length) return;
    lastActivity.current = Math.max(lastActivity.current, ...list.map((m) => Date.parse(m.stigla)));
    lastMessageAt.current = Math.max(lastMessageAt.current, ...list.filter((m) => m.od !== "sistem").map((m) => Date.parse(m.stigla)));
    setMessages((old) => {
      const byId = new Map(old.map((m) => [m.id, m]));
      for (const m of list) byId.set(m.id, m);
      return [...byId.values()].sort((a, b) => a.id - b.id);
    });
  }, []);

  /** Pregledač zaboravlja razgovor i chat kreće prazan. U bazi ostaje. */
  const forget = useCallback(() => {
    token.current = null;
    readUpTo.current = 0;
    lastMessageAt.current = 0;
    lastActivity.current = 0;
    restored.current = true;
    writeToken(null);
    setMessages([]);
    setMeta(EMPTY);
    setError(null);
  }, []);

  const poll = useCallback(async () => {
    if (!token.current || polling.current) return;
    polling.current = true;
    try {
      const asked = token.current;
      const res = await fetch(`/api/chat?poslije=${readUpTo.current}`, { headers: { "x-chat-token": asked }, cache: "no-store" });
      // dok smo čekali, razgovor je možda završen: stari odgovor se odbacuje
      if (token.current !== asked) return;
      // razgovor više ne postoji (obrisan): počinje se ispočetka
      if (res.status === 404) return forget();
      if (!res.ok) return;
      const data = (await res.json()) as ChatView;
      if (token.current !== asked) return;
      const newest = Math.max(lastMessageAt.current, ...data.poruke.filter((m) => m.od !== "sistem").map((m) => Date.parse(m.stigla)));
      if (newest > 0 && now() - newest > CHAT_FORGET_MS) return forget();
      const fresh = data.poruke.filter((m) => m.id > readUpTo.current);
      if (fresh.length) readUpTo.current = fresh[fresh.length - 1].id;
      merge(fresh);
      setMeta({
        stanje: data.stanje,
        pise: data.pise,
        trebaVladana: data.trebaVladana,
        obavijesten: data.obavijesten,
      });
      // pri vraćanju starog razgovora ništa se ne broji kao novo
      if (restored.current) incoming.current(fresh);
      restored.current = true;
    } catch {
      /* nema veze: sljedeći pokušaj dolazi sam */
    } finally {
      polling.current = false;
    }
  }, [merge, forget]);

  const flush = useCallback(async () => {
    if (sending.current) return;
    sending.current = true;
    try {
      while (queue.current.length) {
        const item = queue.current[0];
        let res: Response;
        try {
          res = await fetch("/api/chat", {
            method: "POST",
            headers: { "content-type": "application/json", ...(token.current ? { "x-chat-token": token.current } : {}) },
            body: JSON.stringify({ tekst: item.tekst, jezik: locale, stranica: window.location.pathname, website: "" }),
            signal: AbortSignal.timeout(20_000),
          });
        } catch {
          setPending((p) => p.map((x) => (x.key === item.key ? { ...x, failed: true } : x)));
          return; // poruka ostaje u redu
        }
        queue.current.shift();
        setPending((p) => p.filter((x) => x.key !== item.key));
        if (!res.ok) {
          const code = res.status === 429 ? ((await res.json().catch(() => null))?.error === "full" ? "full" : "limit") : "down";
          setError(code);
          continue;
        }
        const data = (await res.json()) as { token: string; poruka: ChatMessage };
        setError(null);
        if (data.token !== token.current) {
          token.current = data.token;
          writeToken(data.token);
          restored.current = true;
        }
        merge([data.poruka]);
        void poll();
      }
    } finally {
      sending.current = false;
    }
  }, [locale, merge, poll]);

  const send = useCallback(
    (tekst: string) => {
      const item: Pending = { key: now() + Math.random(), tekst, failed: false };
      if (lastMessageAt.current > 0 && now() - lastMessageAt.current > CHAT_FORGET_MS) forget();
      lastActivity.current = now();
      queue.current.push(item);
      setPending((p) => [...p, item]);
      void flush();
    },
    [flush, forget],
  );

  /** Posjetilac sam završava razgovor. */
  const end = useCallback(async () => {
    if (!token.current || queue.current.length) return false;
    try {
      const res = await fetch("/api/chat/kraj", {
        method: "POST",
        headers: { "content-type": "application/json", "x-chat-token": token.current },
        body: "{}",
        signal: AbortSignal.timeout(15_000),
      });
      if (!res.ok && res.status !== 404) return false;
      forget();
      return true;
    } catch {
      return false;
    }
  }, [forget]);

  // keepalive: zahtjev stiže i ako pregledač odmah pređe na stranicu za zakazivanje
  const bookClicked = useCallback(() => {
    if (!token.current) return;
    fetch("/api/chat/zakazivanje", {
      method: "POST",
      headers: { "content-type": "application/json", "x-chat-token": token.current },
      body: "{}",
      keepalive: true,
    }).catch(() => {});
  }, []);

  // Ranije započet razgovor se vraća pri učitavanju stranice
  useEffect(() => {
    token.current = readToken();
    if (!token.current) restored.current = true;
    else void poll();
  }, [poll]);

  useEffect(() => {
    const first = open ? window.setTimeout(() => void poll(), 0) : undefined;
    const id = window.setInterval(
      () => {
        if (document.hidden) return;
        if (queue.current.length) void flush();
        if (open || now() - lastActivity.current < FRESH_MS) void poll();
      },
      open ? OPEN_MS : CLOSED_MS,
    );
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, [open, poll, flush]);

  return { messages, meta, pending, error, send, end, bookClicked };
}
