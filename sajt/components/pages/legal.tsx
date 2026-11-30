"use client";

import { useEffect, useState, type ReactNode } from "react";
import "./pages.css";

// Dijelovi stranice /privatnost. Tekst je u content/privatnost/<jezik>.tsx.
export function Toc({ label, items }: { label: string; items: { id: string; label: string }[] }) {
  const [on, setOn] = useState(items[0]?.id);
  // označava sekciju koja se trenutno čita
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setOn(e.target.id)),
      { rootMargin: "-30% 0px -60% 0px" },
    );
    document.querySelectorAll(".legal article section").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
  return (
    <nav className="toc" aria-label={label}>
      <span className="lbl">{label}</span>
      <ol>
        {items.map((i) => (
          <li key={i.id}><a href={`#${i.id}`} className={on === i.id ? "on" : undefined}>{i.label}</a></li>
        ))}
      </ol>
    </nav>
  );
}

export type Block = { id: string; toc: string; title: string; body: ReactNode };
