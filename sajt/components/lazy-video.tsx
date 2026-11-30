"use client";

import { useEffect, useRef } from "react";
import { preload } from "react-dom";
import { whenNear } from "@/lib/near";

/**
 * Video koji se učitava tek kad mu se približiš i vrti se samo dok je u ekranu. Uz „smanji pokrete“ ostaje poster.
 * Poster odmah dobija samo video na vrhu stranice (`eager`); ostali kad priđu, da ne usporavaju prvi prikaz.
 */
export function LazyVideo({ src, poster, label, eager }: { src: string; poster: string; label: string; eager?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  // poster na vrhu je glavna slika stranice: traži se odmah i sa prednošću
  if (eager) preload(poster, { as: "image", fetchPriority: "high" });
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const near = eager
      ? () => {}
      : whenNear(v, () => {
          v.poster = poster;
        });
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return near;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (!v.src) v.src = src;
        v.play().catch(() => {});
      } else v.pause();
    }, { rootMargin: "200px 0px" });
    // video se ne traži dok stranica ne učita slike i fontove; do tada stoji poster
    let timer = 0;
    const start = () => (timer = window.setTimeout(() => io.observe(v), 1200));
    if (document.readyState === "complete") io.observe(v);
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      clearTimeout(timer);
      io.disconnect();
      near();
    };
  }, [src, poster, eager]);
  return <video ref={ref} poster={eager ? poster : undefined} muted loop playsInline preload="none" aria-label={label} />;
}
