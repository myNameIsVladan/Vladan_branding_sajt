"use client";

/*
  Animacija koja se odvija dok se skroluje (kadrovi na platnu), kao na sajtu Dental Studio.
  - Sekcija je viša od ekrana, sadržaj stoji (sticky), a položaj skrola bira kadar i korak.
  - Kadrovi se skidaju tek kad sekcija priđe ekranu; na telefonu svaki drugi, da se potroši manje podataka.
  - Uz „smanji pokrete“ nema platna ni visoke sekcije: vidi se završna slika i svi koraci (scroll-frames.css).
*/
import { useEffect, useRef, type ReactNode } from "react";
import "./scroll-frames.css";

type Step = { at: number; title: string; text: string };

export function ScrollFrames({ label, title, dir, count, width, height, alt, steps }: { label: string; title: ReactNode; dir: string; count: number; width: number; height: number; alt: string; steps: Step[] }) {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const digits = String(count - 1).length;
  const src = (i: number) => `${dir}/${String(i).padStart(digits, "0")}.webp`;

  useEffect(() => {
    const el = root.current;
    const ctx = canvas.current?.getContext("2d");
    if (!el || !ctx || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const stride = matchMedia("(max-width: 860px)").matches ? 2 : 1;
    const last = Math.floor((count - 1) / stride);
    const frames: HTMLImageElement[] = [];
    const items = [...el.querySelectorAll<HTMLElement>("[data-at]")];
    const now = el.querySelector<HTMLElement>("[data-now]");
    let drawn = -1;
    let step = -1;
    let raf = 0;
    let stopped = false;

    const ready = (i: number) => frames[i]?.complete && frames[i].naturalWidth > 0;
    const draw = () => {
      raf = 0;
      const box = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -box.top / Math.max(1, box.height - innerHeight)));
      el.style.setProperty("--p", String(p));

      let s = 0;
      items.forEach((item, i) => { if (Number(item.dataset.at) <= p) s = i; });
      if (s !== step) {
        step = s;
        items.forEach((item, i) => { item.classList.toggle("on", i === s); item.classList.toggle("done", i < s); });
        if (now) now.textContent = String(s + 1).padStart(2, "0");
      }

      // dok traženi kadar ne stigne, stoji najbliži koji je stigao
      const want = Math.round(p * last);
      let hit = -1;
      for (let k = 0; k <= last && hit < 0; k++) hit = ready(want - k) ? want - k : ready(want + k) ? want + k : -1;
      if (hit < 0 || hit === drawn) return;
      ctx.drawImage(frames[hit], 0, 0, width, height);
      drawn = hit;
    };
    const ask = () => { raf ||= requestAnimationFrame(draw); };
    const load = (i: number) => {
      if (frames[i]) return;
      const img = new Image();
      img.onload = ask;
      img.src = `${dir}/${String(i * stride).padStart(digits, "0")}.webp`;
      frames[i] = img;
    };

    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      near.disconnect();
      // prvo rijetki kadrovi kroz cijelu animaciju, pa ostali između
      for (let i = 0; i <= last; i += 8) load(i);
      const rest = (i: number) => {
        if (stopped || i > last) return;
        load(i);
        setTimeout(rest, 12, i + 1);
      };
      rest(0);
    }, { rootMargin: "400px" });
    near.observe(el);

    el.classList.add("live");
    draw();
    addEventListener("scroll", ask, { passive: true });
    addEventListener("resize", ask);
    return () => {
      stopped = true;
      near.disconnect();
      cancelAnimationFrame(raf);
      removeEventListener("scroll", ask);
      removeEventListener("resize", ask);
      el.classList.remove("live");
    };
  }, [count, digits, dir, height, width]);

  return (
    <section className="sf" ref={root}>
      <div className="sf-pin">
        <div className="wrap sf-in">
          <div className="sf-text">
            <div className="lbl">{label}</div>
            <h2 className="sf-h">{title}</h2>
            <ol>
              {steps.map((s, i) => (
                <li key={s.title} data-at={s.at}>
                  <span className="n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <div><h3>{s.title}</h3><p>{s.text}</p></div>
                </li>
              ))}
            </ol>
          </div>
          <div className="sf-pic" style={{ aspectRatio: `${width} / ${height}` }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src(count - 1)} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
            <canvas ref={canvas} width={width} height={height} aria-hidden="true" />
            <div className="sf-count" aria-hidden="true"><b data-now>01</b> / {String(steps.length).padStart(2, "0")}</div>
            <div className="sf-bar" aria-hidden="true"><i /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
