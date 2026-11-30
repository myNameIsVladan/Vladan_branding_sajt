// Posrednik između sajta i Hermes agenta „webchat“.
// Radi u mrežnom prostoru Hermes kontejnera (jedino tako vidi API server na 127.0.0.1) i drži njegov ključ.
// Sajt do njega dolazi samo preko Unix soketa na zajedničkom volumenu: nema mrežnog porta.
// Prima isključivo tekst razgovora i uvijek zove samo profil webchat, bez alata. Tekst poruka se ne loguje.
import { chmodSync, existsSync, unlinkSync } from "node:fs";
import { createServer, request } from "node:http";

const SOCKET = process.env.MOST_SOCKET || "/run/most/most.sock";
const HERMES = new URL(process.env.HERMES_URL || "http://127.0.0.1:8642");
const KEY = process.env.HERMES_WEBCHAT_KEY || "";
// Čuva Codex limit, koji dijele i Vladanovi agenti.
const PER_HOUR = Number(process.env.LIMIT_SAT || 60);
const PER_DAY = Number(process.env.LIMIT_DAN || 250);
const PARALLEL = 2;
const MAX_BODY = 64 * 1024;
const MAX_MESSAGES = 24;
const MAX_TEXT = 2000;
const HANDOFF = "[[PREDAJA]]";
// Hermesov API server umije da učita sliku sa diska ako je agent pomene (MEDIA:putanja).
// Zato se odbacuje svaki odgovor koji liči na fajl, putanju ili ključ.
const LEAK = /data:[a-z]+\/[a-z0-9.+-]+;|MEDIA\s*:|\/opt\/|\/etc\/|\/root\/|API_SERVER_KEY|\bsk-[A-Za-z0-9_-]{16,}|\b[a-f0-9]{48,}\b|\b\d{8,10}:[A-Za-z0-9_-]{30,}/i;

let used = [];
let running = 0;

function allow() {
  const now = Date.now();
  used = used.filter((t) => now - t < 86_400_000);
  if (used.length >= PER_DAY) return false;
  if (used.filter((t) => now - t < 3_600_000).length >= PER_HOUR) return false;
  used.push(now);
  return true;
}

function hermes(method, path, body, timeoutMs) {
  return new Promise((resolve, reject) => {
    const data = body ? Buffer.from(JSON.stringify(body)) : null;
    const req = request(
      {
        host: HERMES.hostname,
        port: HERMES.port,
        method,
        path: "/p/webchat" + path,
        headers: {
          authorization: "Bearer " + KEY,
          ...(data ? { "content-type": "application/json", "content-length": data.length } : {}),
        },
        timeout: timeoutMs,
      },
      (res) => {
        const chunks = [];
        let size = 0;
        res.on("data", (c) => {
          size += c.length;
          if (size > 512 * 1024) req.destroy(new Error("prevelik odgovor"));
          else chunks.push(c);
        });
        res.on("end", () => resolve({ status: res.statusCode, text: Buffer.concat(chunks).toString("utf8") }));
      },
    );
    req.on("timeout", () => req.destroy(new Error("isteklo vrijeme")));
    req.on("error", reject);
    req.end(data ?? undefined);
  });
}

// Od sajta prihvata samo { jezik, poruke: [{ od, tekst }] }. Sve ostalo se zanemaruje.
function buildMessages(input) {
  if (!input || !Array.isArray(input.poruke) || !input.poruke.length) return null;
  const en = input.jezik === "en";
  const out = [];
  for (const m of input.poruke.slice(-MAX_MESSAGES)) {
    if (!m || typeof m.tekst !== "string" || !m.tekst.trim()) return null;
    const text = m.tekst.slice(0, MAX_TEXT);
    if (m.od === "posjetilac") out.push({ role: "user", content: text });
    else if (m.od === "hermes") out.push({ role: "assistant", content: text });
    else if (m.od === "vladan") out.push({ role: "assistant", content: "[Vladan je lično odgovorio:] " + text });
    else return null;
  }
  if (out.at(-1).role !== "user") return null;
  const note = en
    ? "The visitor is using the English version of the website. Reply in English unless they write in another language."
    : "Posjetilac je na crnogorskoj verziji sajta. Odgovori na crnogorskom (ijekavica, latinica), osim ako piše drugim jezikom.";
  return [{ role: "system", content: note }, ...out];
}

function clean(raw) {
  const handoff = raw.includes(HANDOFF);
  let text = raw.split(HANDOFF).join("").replace(/\*\*|__|^#+\s*/gm, "").trim();
  if (text.length > 1500) text = text.slice(0, 1500).trimEnd() + "…";
  return { text, handoff };
}

async function answer(input) {
  const messages = buildMessages(input);
  if (!messages) return [400, { ok: false, greska: "zahtjev" }];
  if (running >= PARALLEL) return [429, { ok: false, greska: "zauzet" }];
  if (!allow()) return [429, { ok: false, greska: "limit" }];
  running++;
  try {
    const res = await hermes("POST", "/v1/chat/completions", { model: "hermes-agent", messages, stream: false }, 75_000);
    if (res.status !== 200) {
      console.error("most: Hermes status", res.status);
      return [502, { ok: false, greska: "hermes" }];
    }
    const choice = JSON.parse(res.text)?.choices?.[0];
    const raw = choice?.message?.content;
    // Greške modela Hermes ume da vrati kao tekst odgovora; to posjetilac ne smije vidjeti.
    if (typeof raw !== "string" || !raw.trim() || choice.finish_reason === "error" || /^(⚠|❌|API call failed|Error:)/i.test(raw.trim())) {
      console.error("most: prazan ili neispravan odgovor");
      return [502, { ok: false, greska: "hermes" }];
    }
    if (LEAK.test(raw)) {
      console.error("most: odgovor odbačen (liči na fajl, putanju ili ključ)");
      return [502, { ok: false, greska: "odbaceno" }];
    }
    const { text, handoff } = clean(raw);
    if (!text) return [502, { ok: false, greska: "hermes" }];
    return [200, { ok: true, tekst: text, predaja: handoff }];
  } catch (e) {
    console.error("most:", e.message);
    return [502, { ok: false, greska: "hermes" }];
  } finally {
    running--;
  }
}

function send(res, status, body) {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(body));
}

const server = createServer((req, res) => {
  if (req.method === "GET" && req.url === "/zdravlje") {
    hermes("GET", "/v1/models", null, 8_000)
      .then((r) => send(res, r.status === 200 ? 200 : 503, { ok: r.status === 200 }))
      .catch(() => send(res, 503, { ok: false }));
    return;
  }
  if (req.method !== "POST" || req.url !== "/odgovor") return send(res, 404, { ok: false });
  const chunks = [];
  let size = 0;
  req.on("data", (c) => {
    size += c.length;
    if (size > MAX_BODY) req.destroy();
    else chunks.push(c);
  });
  req.on("end", async () => {
    let input;
    try {
      input = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    } catch {
      return send(res, 400, { ok: false, greska: "zahtjev" });
    }
    send(res, ...(await answer(input)));
  });
});

if (!KEY) {
  console.error("most: nema HERMES_WEBCHAT_KEY");
  process.exit(1);
}
if (existsSync(SOCKET)) unlinkSync(SOCKET);
server.listen(SOCKET, () => {
  chmodSync(SOCKET, 0o666); // volumen vide samo most i sajt
  console.log("most: sluša na soketu");
});
for (const s of ["SIGTERM", "SIGINT"]) process.on(s, () => server.close(() => process.exit(0)));
