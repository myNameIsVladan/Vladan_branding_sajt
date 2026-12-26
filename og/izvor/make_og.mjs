// Slike za dijeljenje linkova (Open Graph), 1200 × 630, u oba jezika → sajt/public/og/*.jpg
// Pokretanje iz korijena projekta:  node og/izvor/make_og.mjs  (sve kartice; uz imena, npr. „taman“, samo te)
// Crta ih sistemski Chrome (bez prozora), sa lokalnim fontom Mona Sans, kao logo i potpis.
import { spawn } from "node:child_process";
import { readFileSync, writeFileSync, mkdirSync, rmSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "../..");
const OUT = join(ROOT, "sajt/public/og");
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const data = (path, type) => `data:${type};base64,${readFileSync(join(ROOT, path)).toString("base64")}`;

const FONT = data("fonts/MonaSans[wdth,wght].ttf", "font/ttf");
const LOGO = data("sajt/public/logo/logo-tamna-pozadina.svg", "image/svg+xml");
const img = (name) => data(`sajt/public/images/${name}.webp`, "image/webp");

// [riječi koje idu na limeta traku su u {…}]; tekstovi su isti kao na sajtu
const CARDS = {
  pocetna: {
    portrait: img("hero-portret-tamna"),
    cnr: { kicker: "Sajt + automatizacija za male biznise", title: "Sajt koji radi {umjesto vas.}" },
    en: { kicker: "Websites + automation for small businesses", title: "A website that works {for you.}" },
  },
  radovi: {
    shot: img("rad-stara-varos"),
    cnr: { kicker: "Sajtovi, aplikacija i moj AI sistem", title: "{Radovi}" },
    en: { kicker: "Websites, an app and my AI system", title: "{Work}" },
  },
  "stara-varos": {
    shot: img("rad-stara-varos"),
    cnr: { kicker: "Studija slučaja · Stambena zgrada · Nikšić", title: "Stara {Varoš}" },
    en: { kicker: "Case study · Residential building · Nikšić", title: "Stara {Varoš}" },
  },
  frizeraj: {
    shot: img("rad-frizeraj"),
    cnr: { kicker: "Studija slučaja · Berbernica · Nikšić", title: "{Frizeraj}" },
    en: { kicker: "Case study · Barbershop · Nikšić", title: "{Frizeraj}" },
  },
  "dental-studio": {
    shot: img("rad-dental"),
    cnr: { kicker: "Studija slučaja · Demo za ordinaciju", title: "Dental {Studio}" },
    en: { kicker: "Case study · Dental practice demo", title: "Dental {Studio}" },
  },
  "fitness-coaching": {
    shot: img("rad-luka"),
    cnr: { kicker: "Studija slučaja · Online trener", title: "Luka {Glavčić}" },
    en: { kicker: "Case study · Online coach", title: "Luka {Glavčić}" },
  },
  ognjiste: {
    shot: img("rad-ognjiste"),
    cnr: { kicker: "Studija slučaja · Demo za montažne kuće", title: "{Ognjište}" },
    en: { kicker: "Case study · Prefab house demo", title: "{Ognjište}" },
  },
  okucnica: {
    shot: img("rad-okucnica"),
    cnr: { kicker: "Studija slučaja · Demo za montažne kuće", title: "{Okućnica}" },
    en: { kicker: "Case study · Prefab house demo", title: "{Okućnica}" },
  },
  taman: {
    shot: img("rad-taman"),
    cnr: { kicker: "Studija slučaja · Demo za kuhinje po mjeri", title: "{Taman}" },
    en: { kicker: "Case study · Custom kitchen demo", title: "{Taman}" },
  },
  hermes: {
    shot: img("hm-dash-pregled"),
    // dashboard je sa probnim podacima, pa to piše i na slici (kao na sajtu)
    cnr: { kicker: "Moj AI tim", title: "{Hermes}", note: "Prikaz sa probnim podacima" },
    en: { kicker: "My AI team", title: "{Hermes}", note: "Shown with sample data" },
  },
};

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const page = (card, t) => `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: Mona; src: url(${FONT}); font-weight: 200 900; font-stretch: 75% 125%; }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; overflow: hidden; position: relative; background: #171a12; color: #f3f1eb; font-family: Mona;
  background-image: linear-gradient(to right, rgba(243,241,235,.06) 1px, transparent 1px); background-size: 100px 100%; }
.logo { position: absolute; left: 70px; top: 58px; height: 64px; }
.text { position: absolute; left: 70px; bottom: 112px; width: ${card.portrait ? 700 : 520}px; z-index: 2; }
.kicker { font-size: 21px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: #a3a698; line-height: 1.4; margin-bottom: 26px; }
h1 { font-size: ${card.portrait ? 86 : 82}px; font-weight: 900; font-stretch: 110%; letter-spacing: -.035em; line-height: 1.22; }
h1 mark { background: #c6f432; color: #141414; padding: 0 .1em; box-decoration-break: clone; -webkit-box-decoration-break: clone; }
.url { position: absolute; left: 70px; bottom: 50px; font-size: 22px; font-weight: 600; color: #c6f432; z-index: 2; }
.portrait { position: absolute; right: -60px; bottom: -150px; height: 860px; }
.fog { position: absolute; right: 0; bottom: 0; width: 520px; height: 190px; background: linear-gradient(to bottom, transparent, #171a12 92%); }
.shot { position: absolute; left: 640px; top: 130px; width: 760px; height: 470px; object-fit: cover; object-position: left top; border-radius: 18px;
  border: 1px solid rgba(243,241,235,.18); box-shadow: 0 40px 80px -30px #000; transform: rotate(-3deg); }
.note { position: absolute; right: 40px; bottom: 30px; font-size: 15px; font-weight: 600; letter-spacing: .05em; text-transform: uppercase; background: #171a12; color: #a3a698; padding: 6px 12px; border-radius: 999px; z-index: 3; }
</style>
<img class="logo" src="${LOGO}">
${card.portrait ? `<img class="portrait" src="${card.portrait}"><div class="fog"></div>` : `<img class="shot" src="${card.shot}">`}
<div class="text"><p class="kicker">${esc(t.kicker)}</p><h1>${esc(t.title).replace(/\{(.+?)\}/, "<mark>$1</mark>")}</h1></div>
<p class="url">vladandjurovic.me</p>
${t.note ? `<p class="note">${esc(t.note)}</p>` : ""}`;

const port = 9300 + Math.floor(Math.random() * 400);
const profile = mkdtempSync(join(tmpdir(), "og-"));
const chrome = spawn(CHROME, ["--headless=new", "--hide-scrollbars", `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
try {
  let target;
  for (let i = 0; i < 60 && !target; i++) {
    try { target = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === "page"); } catch {}
    await sleep(200);
  }
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));
  let id = 0; const pending = new Map();
  ws.onmessage = (e) => { const m = JSON.parse(e.data); pending.get(m.id)?.(m); pending.delete(m.id); };
  const send = (method, params = {}) => new Promise((res) => { const i = ++id; pending.set(i, (m) => res(m.result)); ws.send(JSON.stringify({ id: i, method, params })); });
  await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
  mkdirSync(OUT, { recursive: true });
  const { frameTree } = await send("Page.getFrameTree");
  const only = process.argv.slice(2);
  for (const [name, card] of Object.entries(CARDS)) {
    if (only.length && !only.includes(name)) continue;
    for (const lang of ["cnr", "en"]) {
      await send("Page.setDocumentContent", { frameId: frameTree.frame.id, html: page(card, card[lang]) });
      await send("Runtime.evaluate", { expression: "Promise.all([document.fonts.ready, ...[...document.images].map(i=>i.decode())]).then(()=>1)", awaitPromise: true });
      await sleep(250);
      const shot = await send("Page.captureScreenshot", { format: "jpeg", quality: 86 });
      const file = join(OUT, `${name}-${lang}.jpg`);
      writeFileSync(file, Buffer.from(shot.data, "base64"));
      console.log(`${name}-${lang}.jpg  ${Math.round(Buffer.from(shot.data, "base64").length / 1024)} KB`);
    }
  }
  ws.close();
} finally {
  chrome.kill();
  await sleep(500);
  try { rmSync(profile, { recursive: true, force: true }); } catch {}
}
