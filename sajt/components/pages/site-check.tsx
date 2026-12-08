"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "@/i18n/navigation";
import "./site-check.css";

export type SiteCheckTexts = {
  site: string; sitePlaceholder: string; email: string; consent: string; privacy: string; send: string; sending: string;
  doneTitle: string; done: string; errors: { invalid: string; limit: string; down: string };
};

const now = () => Date.now(); // van komponente, zbog pravila react-hooks/purity

// Forma stranice /provjera-sajta. Tekstovi dolaze sa servera, pa ne ulaze u i18n/client-messages.ts.
export function SiteCheckForm({ t, mail }: { t: SiteCheckTexts; mail: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const opened = useRef(0);
  useEffect(() => { opened.current = now(); }, []);

  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state === "sending") return;
    const data = new FormData(e.currentTarget);
    setState("sending");
    setError("");
    let status = 0;
    try {
      const res = await fetch("/api/provjera", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          site: data.get("site"), email: data.get("email"), consent: data.get("consent") === "on",
          website: data.get("website"), elapsed: now() - opened.current,
        }),
        signal: AbortSignal.timeout(25_000),
      });
      status = res.status;
    } catch {
      // mreža: ostaje status 0
    }
    if (status === 200) return setState("done");
    setState("idle");
    setError((status === 400 ? t.errors.invalid : status === 429 ? t.errors.limit : t.errors.down).replace("{email}", mail));
  };

  if (state === "done") {
    return (
      <div className="sc-box" role="status">
        <h2>{t.doneTitle}</h2>
        <p>{t.done}</p>
      </div>
    );
  }
  return (
    <form className="sc-box" onSubmit={send}>
      <label>
        <span>{t.site}</span>
        <input type="text" name="site" inputMode="url" autoCapitalize="none" autoComplete="url" placeholder={t.sitePlaceholder} maxLength={300} required />
      </label>
      <label>
        <span>{t.email}</span>
        <input type="email" name="email" autoComplete="email" maxLength={160} required />
      </label>
      {/* zamka za botove */}
      <input className="sc-trap" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label className="sc-consent">
        <input type="checkbox" name="consent" required />
        <span>{t.consent} <Link href="/privatnost">{t.privacy}</Link></span>
      </label>
      {error && <p className="sc-error" role="alert">{error}</p>}
      <button className="btn btn-lime" type="submit" disabled={state === "sending"}>
        {state === "sending" ? t.sending : t.send}
      </button>
    </form>
  );
}
