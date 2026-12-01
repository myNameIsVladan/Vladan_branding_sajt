"use client";

import { useEffect, useRef } from "react";
import { preload } from "react-dom";
import { useLocale, useTranslations } from "next-intl";
import { gsap, useGSAP } from "@/lib/gsap";
import { Link } from "@/i18n/navigation";
import "./hero.css";

/*
  S.00 Hero (dizajn/pocetna.html, funkcija layout() i sočivo).
  - Riječi se raspoređuju oko glave i ramena portreta i dobijaju najveću veličinu koja staje.
  - Sočivo „sistema“ prati miš sa kašnjenjem (lerp 0.14), a ispod je portret od koda (canvas).
  - Telefon i dodir: bez sočiva i paralaksa. Smanji pokrete: sočivo samo na klik, bez kašnjenja.
  Uvodne animacije dolaze u fazi 10.
*/

// gdje su glava i ramena na izdvojenom portretu (udio širine/visine slike)
const HEAD = { l: 0.405, r: 0.7, y: 0.215 };
const BODY = { l: 0.235, r: 0.895, y: 0.565 };
// Kod u sočivu i u portretu od koda, na jeziku stranice.
const CODE = {
  cnr: "const upit=await forma.primi();posalji(potvrda,upit.mejl);telegram.javi(upit);kalendar.zakazi(upit.termin);hermes.odgovori();<Sajt radi={true}/>vladandjurovic.me//",
  en: "const lead=await form.receive();send(receipt,lead.email);telegram.notify(lead);calendar.book(lead.slot);hermes.reply();<Site works={true}/>vladandjurovic.me//",
};
const CODE_BG = {
  cnr: `const upit = await forma.primi();
posalji(potvrda, upit.mejl);
telegram.javi('Novi upit: ' + upit.ime);
kalendar.zakazi(upit.termin);   // ✓
if (!vlasnik.online) hermes.odgovori(upit);
export default function Sajt() { return <RadiUmjestoVas /> }
`.repeat(16),
  en: `const lead = await form.receive();
send(receipt, lead.email);
telegram.notify('New inquiry: ' + lead.name);
calendar.book(lead.slot);   // ✓
if (!owner.online) hermes.reply(lead);
export default function Site() { return <WorksForYou /> }
`.repeat(16),
};
// Korak 04 je u visini drugog reda naslova, pa mora ostati u procjepu između „umjesto“ i „vas.“
// (udio 0,31–0,82 širine pozornice, vidi BODY); inače ga prekriju slova, a na nižim ekranima i dugmad.
const TAG_POS = [
  { left: "2%", top: "16%" },
  { left: "62%", top: "10%" },
  { left: "74%", top: "40%" },
  { left: "40%", top: "66%" },
];
const TOPO = Array.from({ length: 14 }, (_, i) => {
  const o = i * 70;
  return `M-50 ${80 + o} C 300 ${20 + i * 63}, 520 ${150 + o}, 820 ${70 + o} S 1300 ${i * 75}, 1600 ${100 + o}`;
});

function Words({ t }: { t: ReturnType<typeof useTranslations> }) {
  return (
    <>
      <div className="words">
        <div className="w w1l"><span className="w-clip"><span className="in">{t("w1l")}</span></span></div>
        <div className="w w1r"><span className="w-clip"><span className="in"><em className="s">{t("w1r")}</em></span></span></div>
      </div>
    </>
  );
}

function FrontWords({ t }: { t: ReturnType<typeof useTranslations> }) {
  return (
    <div className="words front">
      <div className="w w2l"><span className="w-clip"><span className="in"><span className="mark">{t("w2l")}</span></span></span></div>
      <div className="w w2r"><span className="w-clip"><span className="in"><span className="mark">{t("w2r")}</span></span></span></div>
    </div>
  );
}

/*
  Portret je pozadina iz hero.css, pa bi ga pregledač tražio tek kad učita CSS. Zato se traži odmah, i to
  varijanta za početnu (tamnu) temu: ko je na računaru izabrao svijetlu, preuzme i jednu sliku viška.
  Mijenja se zajedno sa hero.css.
*/
const PORTRAITS = [
  ["/images/hero-portret.webp", "(max-width: 860px)"],
  ["/images/hero-portret-tamna.webp", "(min-width: 861px)"],
] as const;

export function Hero() {
  const t = useTranslations("Home.hero");
  const lang = useLocale() === "en" ? "en" : "cnr";
  const heroRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tags = t.raw("tags") as string[];
  for (const [href, media] of PORTRAITS) preload(href, { as: "image", fetchPriority: "high", media });

  // Portret blago kasni za skrolom (plan-animacija.md, S.00). Pomjeraju se obje pozornice (i ona u sočivu),
  // svojstvom translate, da se ne sudari sa paralaksom miša koja koristi transform.
  useGSAP(() => {
    const hero = heroRef.current!;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 861px) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const stages = [...hero.querySelectorAll<HTMLElement>(".stage")];
      const shift = (p: number) => stages.forEach((s) => (s.style.translate = `0 ${(p * 8).toFixed(2)}%`));
      gsap.to({}, { ease: "none", scrollTrigger: { trigger: hero, start: "top top+=84", end: "bottom top", scrub: true, onUpdate: (st) => shift(st.progress), onRefresh: (st) => shift(st.progress) } });
      return () => stages.forEach((s) => (s.style.translate = ""));
    });
  });

  useEffect(() => {
    const hero = heroRef.current, stage = stageRef.current, cv = canvasRef.current;
    if (!hero || !stage || !cv) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = () => innerWidth <= 860;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cleanups: (() => void)[] = [];
    let alive = true; // efekat može biti ugašen prije nego što se fontovi učitaju

    // ── Raspored riječi oko portreta ──
    // veličina heroja se mjeri samo pri rasporedu: mjerenje u svakoj sličici sočiva tjera pregledač da sve računa ponovo
    const size = { w: 0, h: 0 };
    function layout() {
      const words = hero!.querySelectorAll<HTMLElement>(".w");
      // sadržaj sočiva mora biti iste veličine kao hero (i na telefonu)
      const H = hero!.getBoundingClientRect();
      size.w = H.width; size.h = H.height;
      const li = hero!.querySelector<HTMLElement>(".lens")!;
      li.style.width = H.width + "px"; li.style.height = H.height + "px";
      if (mobile()) { words.forEach((w) => (w.style.cssText = "")); hero!.style.removeProperty("--fs"); hero!.classList.add("ready"); return; }
      const S = stage!.getBoundingClientRect();
      const pad = parseFloat(getComputedStyle(hero!).getPropertyValue("--padL")) || 40;
      const sl = S.left - H.left, st = S.top - H.top, sw = S.width, sh = S.height, W = H.width;
      const g = Math.max(22, sw * 0.04);
      const ov = sw * 0.07; // drugi red ulazi preko ivica tijela (stoji ispred figure)
      const hl = sl + HEAD.l * sw - g, hr = sl + HEAD.r * sw + g, bl = sl + BODY.l * sw + ov, br = sl + BODY.r * sw - ov;
      hero!.style.setProperty("--fs", "100px");
      const base = hero!.querySelector(".layer.base")!;
      const m = (k: string) => base.querySelector(k)!.getBoundingClientRect().width;
      const fit = Math.min((hl - pad) / m(".w1l"), (W - pad - hr) / m(".w1r"), (bl - pad) / m(".w2l"), (W - pad - br) / m(".w2r")) * 100;
      const fs = Math.max(54, Math.min(168, fit));
      hero!.style.setProperty("--fs", fs + "px");
      hero!.classList.add("ready");
      const y1 = st + HEAD.y * sh - fs * 0.55, y2 = st + BODY.y * sh - fs * 0.52;
      const place = (sel: string, side: "left" | "right", x: number, y: number) =>
        hero!.querySelectorAll<HTMLElement>(sel).forEach((e) => { e.style[side] = x + "px"; e.style.top = y + "px"; });
      place(".w1l", "right", W - hl, y1);
      place(".w1r", "left", hr, y1);
      place(".w2l", "right", W - bl, y2);
      place(".w2r", "left", br, y2);
    }

    // ── Portret od koda: svaki znak je dio portreta, svjetlina lica = jači znak ──
    const src = new Image();
    src.src = "/images/hero-kod.webp";
    // Svaki znak se nacrta samo jednom (atlas), a portret se slaže kopiranjem sličica (drawImage) u dijelovima
    // po sličicama: hiljade poziva fillText su u Firefoxu zamrzavale stranicu i po nekoliko sekundi.
    type Cell = { x: number; y: number; o: number; g: number };
    const code = CODE[lang];
    const CHARS = [...new Set(code)];
    const glyph = (ch: string) => CHARS.indexOf(ch);
    let cells: Cell[] = [];
    let cctx: CanvasRenderingContext2D | null = null;
    let atlas: HTMLCanvasElement | null = null;
    let cs = 8, dpr = 1, buildRaf = 0;
    const mono = getComputedStyle(document.documentElement).getPropertyValue("--font-jetbrains").trim() || "ui-monospace";
    function drawCell(c: Cell, g: number) {
      const a = cs * dpr;
      cctx!.clearRect(c.x, c.y, cs, cs);
      cctx!.globalAlpha = c.o;
      cctx!.drawImage(atlas!, g * a, 0, a, a, c.x, c.y, cs, cs);
    }
    function buildCode() {
      cancelAnimationFrame(buildRaf);
      if (!src.complete || !src.naturalWidth) return;
      const r = cv!.getBoundingClientRect();
      if (!r.width) return;
      dpr = Math.min(2, devicePixelRatio || 1);
      cv!.width = r.width * dpr; cv!.height = r.height * dpr;
      cctx = cv!.getContext("2d");
      if (!cctx) return;
      cctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cs = Math.max(5, Math.round(r.width / 112));
      // atlas: svi znakovi u jednom redu, svaki u kvadratu cs × cs
      atlas = document.createElement("canvas");
      atlas.width = CHARS.length * cs * dpr; atlas.height = cs * dpr;
      const ac = atlas.getContext("2d")!;
      ac.setTransform(dpr, 0, 0, dpr, 0, 0);
      ac.font = `600 ${Math.round(cs * 1.08)}px ${mono}`;
      ac.textBaseline = "top";
      ac.fillStyle = "#c6f432";
      CHARS.forEach((ch, i) => ac.fillText(ch, i * cs, 0));
      // svjetlina portreta po ćeliji
      const cols = Math.floor(r.width / cs), rows = Math.floor(r.height / cs);
      const tmp = document.createElement("canvas"); tmp.width = cols; tmp.height = rows;
      const tc = tmp.getContext("2d", { willReadFrequently: true })!;
      tc.drawImage(src, 0, 0, cols, rows);
      const d = tc.getImageData(0, 0, cols, rows).data;
      cells = [];
      let k = 0;
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
        const i = (y * cols + x) * 4, a = d[i + 3] / 255;
        if (a < 0.25) continue;
        const lum = (d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11) / 255;
        cells.push({ x: x * cs, y: y * cs, o: Math.min(1, 0.07 + Math.pow(lum, 2) * 1.9) * a, g: glyph(code[k++ % code.length]) });
      }
      // crtanje u dijelovima od 900 ćelija po sličici, da nijedan dio ne blokira telefon
      let n = 0;
      const step = () => {
        const end = Math.min(cells.length, n + 900);
        for (; n < end; n++) drawCell(cells[n], cells[n].g);
        buildRaf = n < cells.length ? requestAnimationFrame(step) : 0;
      };
      buildRaf = requestAnimationFrame(step);
    }
    // Safari nema requestIdleCallback
    const idle = (fn: () => void) => {
      if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(fn, { timeout: 1500 });
      else globalThis.setTimeout(fn, 200);
    };

    // ── Sočivo i paralaksa (glatko praćenje) ──
    const cur = { x: 0, y: 0, r: 0, px: 0, py: 0 }, tgt = { ...cur };
    let user = false, raf = 0, visible = true, sweepRaf = 0;
    // Pokret ide samo kroz transform i clip-path, direktno na elementima (bez CSS promjenljivih na roditelju,
    // koje bi pri svakoj sličici preračunavale stil cijelog heroja).
    const lensWin = hero.querySelector<HTMLElement>(".lens-win")!;
    const lensIn = hero.querySelector<HTMLElement>(".lens")!;
    const LR = 190; // najveći poluprečnik sočiva = pola prozora
    const ringEl = hero.querySelector<HTMLElement>(".ring")!;
    const ringLbl = hero.querySelector<HTMLElement>(".ring-lbl")!;
    const par = (sel: string, kx: number, ky: number, base = "") =>
      [...hero.querySelectorAll<HTMLElement>(sel)].map((el) => ({ el, kx, ky, base }));
    const parallax = [
      ...par(".topo-wrap", -26, -18), ...par(".words:not(.front)", -14, -8),
      ...par(".words.front", -24, -12), ...par(".stage", 10, 6, "-50%"),
    ];
    let lensOn = false;
    function set() {
      const on = cur.r >= 1;
      if (on !== lensOn) { lensOn = on; hero!.classList.toggle("lens-off", !on); }
      if (on) {
        const ox = (cur.x - LR).toFixed(1), oy = (cur.y - LR).toFixed(1);
        lensWin.style.transform = `translate(${ox}px, ${oy}px)`;
        lensWin.style.clipPath = `circle(${Math.min(LR, cur.r).toFixed(1)}px at ${LR}px ${LR}px)`;
        lensIn.style.transform = `translate(${-ox}px, ${-oy}px)`;
        ringEl.style.transform = `translate(${cur.x.toFixed(1)}px, ${cur.y.toFixed(1)}px) scale(${(cur.r / 190).toFixed(4)})`;
        ringLbl.style.transform = `translate(${cur.x.toFixed(1)}px, ${(cur.y + cur.r + 10).toFixed(1)}px) translateX(-50%)`;
        ringLbl.style.opacity = Math.min(1, cur.r / 140).toFixed(2);
      }
      if (mobile()) return;
      for (const { el, kx, ky, base } of parallax) {
        const x = (cur.px * kx).toFixed(2), y = (cur.py * ky).toFixed(2);
        el.style.transform = base ? `translate(calc(${base} + ${x}px), ${y}px)` : `translate(${x}px, ${y}px)`;
      }
    }
    function tick() {
      const k = reduce ? 1 : 0.14;
      let moving = false;
      for (const p of Object.keys(cur) as (keyof typeof cur)[]) {
        const d = tgt[p] - cur[p];
        if (Math.abs(d) > 0.01) moving = true;
        cur[p] += d * (p === "r" && !reduce ? 0.12 : k);
      }
      set();
      raf = moving && visible ? requestAnimationFrame(tick) : 0;
    }
    const kick = () => { if (!raf && visible) raf = requestAnimationFrame(tick); };
    const overStage = (x: number, y: number) => {
      const H = hero!.getBoundingClientRect(), S = stage!.getBoundingClientRect();
      return x > S.left - H.left + S.width * 0.15 && x < S.right - H.left - S.width * 0.08 && y > S.top - H.top + S.height * 0.08;
    };

    if (fine) {
      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== "mouse" || mobile() || reduce) return;
        user = true;
        if (sweepRaf) { cancelAnimationFrame(sweepRaf); sweepRaf = 0; }
        const H = hero.getBoundingClientRect(), x = e.clientX - H.left, y = e.clientY - H.top;
        tgt.x = x; tgt.y = y; tgt.r = overStage(x, y) ? 190 : 120;
        tgt.px = (x / H.width - 0.5) * 2; tgt.py = (y / H.height - 0.5) * 2;
        kick();
      };
      const onLeave = () => { tgt.r = 0; tgt.px = 0; tgt.py = 0; kick(); };
      // Smanji pokrete: sočivo se pali i gasi klikom, bez praćenja i kašnjenja
      const onClick = (e: MouseEvent) => {
        if (!reduce || mobile() || (e.target as HTMLElement).closest("a,button")) return;
        const H = hero.getBoundingClientRect(), x = e.clientX - H.left, y = e.clientY - H.top;
        if (cur.r > 0) tgt.r = 0; else { tgt.x = x; tgt.y = y; tgt.r = 190; }
        kick();
      };
      hero.addEventListener("pointermove", onMove);
      hero.addEventListener("pointerleave", onLeave);
      hero.addEventListener("click", onClick);
      cleanups.push(() => { hero.removeEventListener("pointermove", onMove); hero.removeEventListener("pointerleave", onLeave); hero.removeEventListener("click", onClick); });
    }

    // filmski nagovještaj: sočivo jednom pređe preko lica (samo miš, bez smanjenih pokreta)
    function sweep() {
      const t0 = performance.now(), D = 1900;
      const step = (now: number) => {
        if (user) { sweepRaf = 0; return; }
        const H = hero!.getBoundingClientRect(), S = stage!.getBoundingClientRect();
        const p = Math.min(1, (now - t0) / D), sl = S.left - H.left, st = S.top - H.top;
        tgt.x = sl + S.width * (0.25 + 0.6 * p);
        tgt.y = st + S.height * (0.22 + 0.03 * Math.sin(p * Math.PI));
        tgt.r = p < 0.15 ? 170 * (p / 0.15) : p > 0.82 ? 170 * (1 - (p - 0.82) / 0.18) : 170;
        kick();
        if (p < 1) sweepRaf = requestAnimationFrame(step);
        else { tgt.r = 0; sweepRaf = 0; kick(); }
      };
      sweepRaf = requestAnimationFrame(step);
    }

    // ── Telefon i tablet (nema miša): sočivo se kreće samo ──
    // Uđe sa lijeve ivice ekrana, glatko prelazi sa koraka na korak toka (Upit → Auto odgovor →
    // Obavještenje → Termin) i na svakom kratko stane, pa sporo luta po heroju dok je hero na ekranu.
    // Uz „smanji pokrete“ ne kreće se.
    type P = { x: number; y: number };
    const autoMode = !reduce && (!fine || mobile());
    let autoRaf = 0, autoPaused = false, started = false;
    let path: P[] = [], seg = 0, segStart = 0, segDur = 1000, pauseAt = 0;
    const autoR = () => Math.min(150, Math.max(70, size.w * 0.2));
    const speed = () => Math.max(230, size.w * 0.45); // px u sekundi
    function tagPoints(): P[] {
      const H = hero!.getBoundingClientRect();
      return [...hero!.querySelectorAll<HTMLElement>(".lens .tag")].map((el) => {
        const r = el.getBoundingClientRect();
        return { x: r.left - H.left + r.width / 2, y: r.top - H.top + r.height / 2 };
      });
    }
    function randomPoint(prev: P): P {
      const any = () => ({ x: size.w * (0.14 + Math.random() * 0.72), y: size.h * (0.1 + Math.random() * 0.6) });
      for (let i = 0; i < 12; i++) {
        const p = any();
        if (Math.hypot(p.x - prev.x, p.y - prev.y) > size.w * 0.3) return p;
      }
      return any();
    }
    const durOf = (a: P, b: P) => Math.max(650, (Math.hypot(b.x - a.x, b.y - a.y) / speed()) * 1000);
    const cr = (p0: number, p1: number, p2: number, p3: number, t: number) =>
      0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t);
    // Faza 1 (koraci): ulazak sa lijeve ivice do koraka 01, pa redom do 04. Između koraka je fina
    // tranzicija (easeInOut, bez skoka), a na svakom koraku sočivo kratko stane.
    // Faza 2 (lutanje): sporo i neprekidno kroz nasumične tačke (Catmull-Rom putanja).
    const HOLD = 750; // ms na svakom koraku
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    let stepPts: P[] = [], stepI = 0, phase: "move" | "hold" | "wander" = "move";
    function startAuto(now: number) {
      const tags = tagPoints();
      if (!tags.length) return;
      const R = autoR();
      const entry = { x: -R - 30, y: tags[0].y }; // van ekrana, lijevo
      stepPts = [entry, ...tags];
      stepI = 0; phase = "move";
      segStart = now; segDur = durOf(stepPts[0], stepPts[1]) * 1.15;
      Object.assign(cur, { x: entry.x, y: entry.y, r: R }); Object.assign(tgt, cur);
      started = true;
    }
    function startWander(now: number, from?: P) {
      const last = from ?? stepPts[stepPts.length - 1];
      path = [last, last];
      seg = 1; segStart = now;
      while (path.length < seg + 3) path.push(randomPoint(path[path.length - 1]));
      segDur = durOf(path[1], path[2]) / WANDER;
      phase = "wander";
    }
    const WANDER = 0.4; // lutanje ide sporije od prelaza između koraka
    function autoLoop(now: number) {
      if (!visible) { autoPaused = true; pauseAt = now; autoRaf = 0; return; }
      if (!started) startAuto(now);
      tgt.r = autoR();
      if (phase === "move" || phase === "hold") {
        let t = (now - segStart) / segDur;
        if (phase === "move" && t >= 1) { phase = "hold"; segStart = now; segDur = HOLD; t = 0; }
        if (phase === "hold" && t >= 1) {
          stepI++;
          if (stepI >= stepPts.length - 1) startWander(now);
          else { phase = "move"; segStart = now; segDur = durOf(stepPts[stepI], stepPts[stepI + 1]) * 1.15; }
        }
        if (phase === "move") {
          const a = stepPts[stepI], b = stepPts[stepI + 1], e = ease(Math.min(1, (now - segStart) / segDur));
          tgt.x = a.x + (b.x - a.x) * e; tgt.y = a.y + (b.y - a.y) * e;
        } else if (phase === "hold") {
          const b = stepPts[stepI + 1]; tgt.x = b.x; tgt.y = b.y;
        }
      }
      if (phase === "wander") {
        let t = (now - segStart) / segDur;
        while (t >= 1) {
          segStart += segDur; seg++;
          while (path.length < seg + 3) path.push(randomPoint(path[path.length - 1]));
          if (seg > 8) { path.splice(0, seg - 2); seg = 2; } // putanja ne raste beskonačno
          segDur = durOf(path[seg], path[seg + 1]) / WANDER;
          t = (now - segStart) / segDur;
        }
        const [a, b, c, d] = [path[seg - 1], path[seg], path[seg + 1], path[seg + 2]];
        tgt.x = cr(a.x, b.x, c.x, d.x, t);
        tgt.y = cr(a.y, b.y, c.y, d.y, t);
      }
      kick();
      autoRaf = requestAnimationFrame(autoLoop);
    }
    const resumeAuto = () => {
      if (!autoPaused || manual) return;
      autoPaused = false;
      autoRaf = requestAnimationFrame((now) => { segStart += now - pauseAt; autoLoop(now); });
    };

    // ── Dodir: sočivo prati prst (telefon, tablet, ekrani na dodir) ──
    // Stranica se i dalje normalno skroluje (osluškivači su pasivni). Kad se prst podigne, poslije 2,5 s
    // sočivo nastavi da sporo luta od mjesta gdje je ostalo; bez automatskog kretanja se zatvori.
    let manual = false, resumeT = 0;
    const onTouch = (e: TouchEvent) => {
      const tp = e.touches[0];
      if (!tp) return;
      manual = true; user = true;
      clearTimeout(resumeT);
      if (autoRaf) { cancelAnimationFrame(autoRaf); autoRaf = 0; }
      if (sweepRaf) { cancelAnimationFrame(sweepRaf); sweepRaf = 0; }
      const H = hero.getBoundingClientRect();
      const x = tp.clientX - H.left, y = tp.clientY - H.top;
      if (cur.r < 1) { cur.x = x; cur.y = y; } // prvi dodir: sočivo se otvara ispod prsta
      tgt.x = x; tgt.y = y; tgt.r = autoR();
      kick();
    };
    const onTouchEnd = () => {
      if (!manual) return;
      clearTimeout(resumeT);
      resumeT = window.setTimeout(() => {
        manual = false;
        if (autoMode) {
          started = true; autoPaused = false;
          autoRaf = requestAnimationFrame((now) => { startWander(now, { x: cur.x, y: cur.y }); autoLoop(now); });
        } else { tgt.r = 0; kick(); }
      }, 2500);
    };
    hero.addEventListener("touchstart", onTouch, { passive: true });
    hero.addEventListener("touchmove", onTouch, { passive: true });
    hero.addEventListener("touchend", onTouchEnd, { passive: true });
    hero.addEventListener("touchcancel", onTouchEnd, { passive: true });
    cleanups.push(() => {
      hero.removeEventListener("touchstart", onTouch); hero.removeEventListener("touchmove", onTouch);
      hero.removeEventListener("touchend", onTouchEnd); hero.removeEventListener("touchcancel", onTouchEnd);
      clearTimeout(resumeT);
    });

    // kod u portretu se mijenja dok je sočivo otvoreno
    const flicker = reduce ? 0 : window.setInterval(() => {
      if (!cells.length || cur.r < 1 || !cctx) return;
      if (buildRaf) return;
      for (let n = 0; n < 70; n++) drawCell(cells[(Math.random() * cells.length) | 0], (Math.random() * CHARS.length) | 0);
    }, 90);

    // stalni pokret i petlja staju kad hero nije u ekranu
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      hero.classList.toggle("paused", !visible);
      if (visible) { kick(); resumeAuto(); }
    });
    io.observe(hero);

    let rt = 0;
    const onResize = () => { layout(); clearTimeout(rt); rt = window.setTimeout(buildCode, 200); };
    addEventListener("resize", onResize);

    let sweepT = 0, layoutT = 0;
    const drawWhenIdle = () => idle(() => { if (alive) buildCode(); });
    // prvi put se crta čim slika stigne (u dijelovima, pa ne blokira), da sočivo ne krene prazno
    src.onload = () => { if (alive) buildCode(); };
    document.fonts.ready.then(() => {
      if (!alive) return;
      layout();
      layoutT = window.setTimeout(() => { layout(); drawWhenIdle(); }, 300);
      // Telefon: sočivo kreće čim se uvod odigra. Uvod počinje sa prvim crtanjem (CSS), pa se na sporoj vezi,
      // gdje JS stigne kasnije od uvoda, ne čeka ništa dodatno; nikad se ne čeka duže od 900 ms.
      const painted = performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? 0;
      const lensWait = Math.min(900, Math.max(300, painted + 1500 - performance.now()));
      if (autoMode) sweepT = window.setTimeout(() => { if (!manual) autoRaf = requestAnimationFrame(autoLoop); }, lensWait);
      else if (fine && !reduce) sweepT = window.setTimeout(() => { if (!user) sweep(); }, 1700);
    });
    set();

    // za provjeru rendera (headless Chrome): postavi sočivo bez kašnjenja
    (window as unknown as { __hero?: (x: number, y: number, r: number) => void }).__hero = (x, y, r) => {
      user = true;
      Object.assign(cur, { x, y, r }); Object.assign(tgt, { x, y, r });
      set();
    };

    return () => {
      alive = false;
      cleanups.forEach((f) => f());
      io.disconnect();
      removeEventListener("resize", onResize);
      cancelAnimationFrame(raf); cancelAnimationFrame(sweepRaf); cancelAnimationFrame(buildRaf); cancelAnimationFrame(autoRaf);
      clearInterval(flicker); clearTimeout(rt); clearTimeout(sweepT); clearTimeout(layoutT);
      src.onload = null;
    };
  }, [lang]);

  return (
    <section className="hero-sec" aria-labelledby="hero-title">
      <div className="hero lens-off" id="hero" ref={heroRef}>
        <h1 className="sr-only" id="hero-title">{t("title")}</h1>

        {/* normalni pogled */}
        <div className="layer base" aria-hidden="true">
          <div className="topo-wrap">
            <svg className="topo" viewBox="0 0 1600 1000" preserveAspectRatio="none">
              {TOPO.map((d) => <path key={d} d={d} />)}
            </svg>
          </div>
          <Words t={t} />
          <div className="stage" ref={stageRef}>
            {/* portret sa unaprijed nacrtanom sjenkom; slika zavisi od teme i širine ekrana (hero.css), pa se učitava samo jedna */}
            <div className="portrait" />
          </div>
          <div className="fog" />
          <FrontWords t={t} />
        </div>

        {/* „sistem“ pogled, vidljiv samo kroz sočivo */}
        {/* Sočivo je mali prozor (380 × 380) koji putuje za mišem; sadržaj veličine heroja se u njemu pomjera
            u suprotnom smjeru, pa svaki znak ostaje na svom mjestu. Isijeca se i crta samo krug, a ne cijeli ekran. */}
        <div className="lens-win" aria-hidden="true">
        <div className="lens">
          <pre className="codebg">{CODE_BG[lang]}</pre>
          <div className="grid" />
          <Words t={t} />
          <div className="stage">
            <canvas className="codeport" ref={canvasRef} />
            <svg className="flowsys" viewBox="0 0 1300 1755" preserveAspectRatio="none">
              <path d="M120 360 C 330 200, 640 330, 900 260 S 1240 520, 1150 760 S 880 900, 660 1100 S 880 1420, 1180 1330" />
              <circle cx="120" cy="360" r="11" /><circle cx="900" cy="260" r="11" /><circle cx="1150" cy="760" r="11" /><circle cx="660" cy="1100" r="11" />
            </svg>
            {tags.map((tag, i) => <span key={tag} className="tag" style={TAG_POS[i]}>{tag}</span>)}
          </div>
          <FrontWords t={t} />
        </div>
        </div>

        <div className="ring" aria-hidden="true" />
        <span className="ring-lbl" aria-hidden="true">{t("ring")}</span>
        <div className="grain" aria-hidden="true" />

        <div className="meta lbl">{t("meta")}</div>
        <div className="foot">
          <div>
            <p className="lead">{t("lead")}</p>
            <div className="ctas">
              <Link className="btn btn-p" href="/#kontakt">{t("ctaMain")}</Link>
              <Link className="btn btn-s" href="/#kontakt">{t("ctaCall")}</Link>
            </div>
            <div className="lbl note">{t("note")}</div>
          </div>
          <div className="hint" aria-hidden="true">
            <span className="lbl">{t("hint1")}</span>
            <span className="lbl">{t("hint2")}</span>
            <span className="lbl">{t("hint3")}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
