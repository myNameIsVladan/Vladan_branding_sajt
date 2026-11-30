"use client";

// Jedan razgovor iz ugla Vladana. Tekst posjetioca se crta samo kao tekst, nikad kao HTML ni kao link.
import { useCallback, useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import type { ChatState, ChatView, SystemCode } from "@/lib/chat/types";

type Data = ChatView & { broj: number; jezik: "cnr" | "en"; stranica: string; mejl: string | null };

const STATE: Record<ChatState, string> = { ceka: "Čeka odgovor", hermes: "Vodi Hermes", vladan: "Vodiš ti", zatvoren: "Završen" };
const WHO = { posjetilac: "Posjetilac", vladan: "Ti", hermes: "Hermes (AI)" } as const;
const SYSTEM: Record<SystemCode, string> = {
  hermes_preuzeo: "Hermes je preuzeo razgovor",
  vladan_ukljucio: "Uključio si se",
  hermes_nedostupan: "Hermes nije mogao da odgovori",
  mejl_sacuvan: "Posjetilac je ostavio mejl",
  razgovor_zavrsen: "Razgovor je završen",
};

const time = (iso: string) => new Date(iso).toLocaleTimeString("sr-Latn-ME", { hour: "2-digit", minute: "2-digit" });

export function Conversation() {
  const [data, setData] = useState<Data | null>(null);
  const [expired, setExpired] = useState(false);
  const [problem, setProblem] = useState("");
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [confirmEnd, setConfirmEnd] = useState(false);
  const token = useRef("");
  /** Link za koji je razgovor već preuzet pri otvaranju: „Vrati Hermesu“ poslije toga važi. */
  const claimed = useRef("");
  const list = useRef<HTMLDivElement>(null);

  const load = useCallback(async () => {
    const asked = token.current;
    try {
      const res = await fetch("/api/chat/link", { headers: { "x-chat-link": asked }, cache: "no-store" });
      if (asked !== token.current) return;
      if (res.status === 401 || res.status === 404) return setExpired(true);
      if (!res.ok) return setProblem("Sajt trenutno ne odgovara. Pokušavam ponovo…");
      const next = (await res.json()) as Data;
      setData(next);
      setExpired(false);
      setProblem("");
    } catch {
      setProblem("Nema veze. Pokušavam ponovo…");
    }
  }, []);

  useEffect(() => {
    // Drugi link otvoren u istoj kartici mijenja samo dio iza #, bez novog učitavanja.
    const read = () => {
      token.current = window.location.hash.slice(1);
      setData(null);
      setExpired(false);
      setText("");
      void load();
    };
    const first = window.setTimeout(read, 0);
    const id = window.setInterval(() => {
      if (!document.hidden) void load();
    }, 3000);
    window.addEventListener("hashchange", read);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
      window.removeEventListener("hashchange", read);
    };
  }, [load]);

  // Otvoren link iz obavještenja znači da je Vladan pročitao: preuzima razgovor (jednom po otvaranju).
  useEffect(() => {
    const link = token.current;
    if (!data || document.hidden || claimed.current === link) return;
    claimed.current = link;
    if (data.stanje !== "ceka" && data.stanje !== "hermes") return;
    const retry = () => {
      claimed.current = "";
    };
    fetch("/api/chat/link", {
      method: "POST",
      headers: { "content-type": "application/json", "x-chat-link": link },
      body: JSON.stringify({ akcija: "preuzmi" }),
      signal: AbortSignal.timeout(15_000),
    }).then((res) => (res.ok ? load() : retry()), retry);
  }, [data, load]);

  const count = data?.poruke.length ?? 0;
  useEffect(() => {
    const el = list.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [count]);

  const act = async (akcija: "poruka" | "preuzmi" | "hermes" | "zatvori", tekst = "") => {
    if (busy) return;
    setBusy(true);
    setConfirmEnd(false);
    try {
      const res = await fetch("/api/chat/link", {
        method: "POST",
        headers: { "content-type": "application/json", "x-chat-link": token.current },
        body: JSON.stringify({ akcija, tekst }),
        signal: AbortSignal.timeout(15_000),
      });
      if (!res.ok) throw new Error();
      if (akcija === "poruka") setText("");
      await load();
    } catch {
      setProblem(akcija === "poruka" ? "Poruka nije poslata. Probaj ponovo." : "Nije uspjelo. Probaj ponovo.");
    } finally {
      setBusy(false);
    }
  };

  const submit = (e?: FormEvent) => {
    e?.preventDefault();
    if (text.trim()) void act("poruka", text.trim());
  };
  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    // na telefonu Enter pravi novi red, a šalje se dugmetom
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing && window.matchMedia("(pointer: fine)").matches) submit(e);
  };

  if (expired)
    return (
      <main className="od od-empty">
        <h1>Link više ne važi</h1>
        <p>Važi 24 sata, a prestaje i ako je razgovor obrisan. Otvori link iz novije poruke o ovom chatu.</p>
      </main>
    );
  if (!data)
    return (
      <main className="od od-empty">
        <p role="status">{problem || "Učitavam…"}</p>
      </main>
    );

  return (
    <main className="od">
      <header className="od-head">
        <div>
          <h1>Chat #{data.broj}</h1>
          <p>
            <b>{data.trebaVladana ? "Treba te" : STATE[data.stanje]}</b>
            {` · ${data.jezik === "en" ? "engleski" : "crnogorski"} · ${data.stranica}`}
            {data.mejl && <span className="od-mail">{data.mejl}</span>}
          </p>
        </div>
        <div className="od-actions">
          {data.stanje !== "vladan" && <button type="button" disabled={busy} onClick={() => act("preuzmi")}>Preuzmi</button>}
          {data.stanje !== "hermes" && <button type="button" disabled={busy} onClick={() => act("hermes")}>Vrati Hermesu</button>}
          {data.stanje !== "zatvoren" && (
            <button type="button" disabled={busy} className={confirmEnd ? "danger" : ""} onClick={() => (confirmEnd ? act("zatvori") : setConfirmEnd(true))}>
              {confirmEnd ? "Potvrdi kraj" : "Završi"}
            </button>
          )}
        </div>
      </header>

      <div className="od-list" ref={list} role="log" aria-live="polite">
        {data.poruke.map((m) =>
          m.od === "sistem" ? (
            <div className="od-sys" key={m.id}>{SYSTEM[m.tekst as SystemCode] ?? m.tekst} · {time(m.stigla)}</div>
          ) : (
            <div className={`od-msg ${m.od}`} key={m.id}>
              <small>{WHO[m.od]} · {time(m.stigla)}{m.predaja && " · predaja tebi"}</small>
              <div>{m.tekst}</div>
            </div>
          ),
        )}
        {data.pise && <div className="od-sys">Hermes piše…</div>}
      </div>

      <form className="od-form" onSubmit={submit}>
        {problem && <p role="alert">{problem}</p>}
        <div>
          <textarea
            value={text}
            rows={2}
            maxLength={2000}
            aria-label="Tvoj odgovor"
            placeholder="Tvoj odgovor posjetiocu…"
            onChange={(e) => setText(e.target.value)}
            onKeyDown={onKeyDown}
          />
          <button type="submit" disabled={busy || !text.trim()}>Pošalji</button>
        </div>
      </form>
    </main>
  );
}
