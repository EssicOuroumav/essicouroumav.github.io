// Mesures de mise en page dans un vrai navigateur (Chrome sans fenêtre, protocole DevTools).
// Prérequis : `npm run build` (dossier out/) et Google Chrome installé.
// `node tests/layout.test.mjs` lance tout ; `node tests/layout.test.mjs t10` lance un seul groupe.
import { createServer } from "node:http";
import { readFile, writeFile, stat, mkdtemp, rm } from "node:fs/promises";
import { join, extname } from "node:path";
import { tmpdir } from "node:os";
import { spawn } from "node:child_process";

const OUT = "out";
const only = process.argv[2];
const errors = [];
const fail = (id, msg) => errors.push(`[${id}] ${msg}`);

const CHROME =
  process.env.CHROME_PATH ||
  ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium"].find(
    (p) => {
      try {
        return !!process.getBuiltinModule("node:fs").statSync(p);
      } catch {
        return false;
      }
    }
  );

const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".json": "application/json" };

function serve() {
  const server = createServer(async (req, res) => {
    let p = join(OUT, decodeURIComponent(new URL(req.url, "http://x").pathname));
    try {
      if ((await stat(p)).isDirectory()) p = join(p, "index.html");
      res.writeHead(200, { "content-type": TYPES[extname(p)] || "application/octet-stream" });
      res.end(await readFile(p));
    } catch {
      res.writeHead(404);
      res.end();
    }
  });
  return new Promise((ok) => server.listen(0, "127.0.0.1", () => ok(server)));
}

async function launch() {
  const dir = await mkdtemp(join(tmpdir(), "layout-"));
  const proc = spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${dir}`, "--no-first-run", "--hide-scrollbars", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
  const wsUrl = await new Promise((ok, ko) => {
    let buf = "";
    proc.stderr.on("data", (d) => {
      buf += d;
      const m = buf.match(/ws:\/\/[^\s]+/);
      if (m) ok(m[0]);
    });
    setTimeout(() => ko(new Error("Chrome ne démarre pas")), 15000);
  });
  const port = new URL(wsUrl).port;
  const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  const target = list.find((t) => t.type === "page");
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((ok) => ws.addEventListener("open", ok));
  let id = 0;
  const pending = new Map();
  const listeners = [];
  ws.addEventListener("message", (e) => {
    const msg = JSON.parse(e.data);
    if (msg.id && pending.has(msg.id)) {
      pending.get(msg.id)(msg);
      pending.delete(msg.id);
    } else listeners.forEach((l) => l(msg));
  });
  const send = (method, params = {}) =>
    new Promise((ok, ko) => {
      const n = ++id;
      pending.set(n, (m) => (m.error ? ko(new Error(m.error.message)) : ok(m.result)));
      ws.send(JSON.stringify({ id: n, method, params }));
    });
  const once = (method) => new Promise((ok) => listeners.push((m) => m.method === method && ok(m)));
  await send("Page.enable");
  const close = async () => {
    ws.close();
    proc.kill();
    await rm(dir, { recursive: true, force: true }).catch(() => {});
  };
  return { send, once, close };
}

async function open(b, url, width, height = 900) {
  await b.send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false });
  const loaded = b.once("Page.loadEventFired");
  await b.send("Page.navigate", { url });
  await loaded;
  await new Promise((r) => setTimeout(r, 400));
}

async function evaluate(b, fn) {
  const r = await b.send("Runtime.evaluate", { expression: `(${fn})()`, returnByValue: true, awaitPromise: true });
  return r.result.value;
}

// Rectangles des pastilles décoratives et du texte du haut de page, à la position de repos (sans inclinaison).
// L'animation « floaty » soulève les pastilles de 10 px au plus : on mesure au repos et on agrandit leur boîte vers le haut.
const heroBoxes = () => {
  const st = document.createElement("style");
  st.textContent = "*,*::before,*::after{animation:none!important;transition:none!important}";
  document.head.append(st);
  const rect = (el) => {
    const r = el.getBoundingClientRect();
    return { x: r.left, y: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height };
  };
  const visible = (el) => {
    const s = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return s.display !== "none" && s.visibility !== "hidden" && +s.opacity > 0 && r.width > 0 && r.height > 0;
  };
  const deco = [...document.querySelectorAll(".nx-chip-code, .nx-chip-hex, .nx-cursor, .nx-frame")].filter(visible).map((el) => ({ name: el.className, ...rect(el) }));
  const text = [...document.querySelectorAll(".nx-headline, .nx-quote-mobile, .nx-tag, .nx-title, .nx-lead, .nx-ctas a")].filter(visible).map((el) => ({ name: el.className, ...rect(el) }));
  return { deco, text, scroll: document.documentElement.scrollWidth, inner: window.innerWidth };
};

const overlaps = (a, b) => a.x < b.r - 0.5 && b.x < a.r - 0.5 && a.y < b.b - 0.5 && b.y < a.b - 0.5;

const tests = {
  async t10(b, base) {
    for (const w of [768, 900, 1024, 1180]) {
      await open(b, `${base}/`, w);
      const { deco, text, scroll, inner } = await evaluate(b, heroBoxes);
      if (!text.some((t) => /nx-title/.test(t.name))) fail("t10", `${w} px : titre .nx-title introuvable`);
      for (const d of deco) for (const t of text) if (overlaps({ ...d, y: d.y - (/nx-frame/.test(d.name) ? 0 : 10) }, t)) fail("t10", `${w} px : « ${d.name} » chevauche « ${t.name} »`);
      if (scroll !== inner) fail("t10", `${w} px : largeur de défilement ${scroll} ≠ fenêtre ${inner}`);
    }
    // À 1440 px, rien ne bouge : positions relevées avant le ticket (tests/fixtures/hero-1440.json).
    await open(b, `${base}/`, 1440);
    const now = await evaluate(b, heroBoxes);
    const FIX = "tests/fixtures/hero-1440.json";
    if (process.env.WRITE_FIXTURE) await writeFile(FIX, JSON.stringify(now, null, 1));
    const ref = JSON.parse(await readFile(FIX, "utf8"));
    const flat = (o) => [...o.deco, ...o.text].map((e) => `${e.name} ${[e.x, e.y, e.w, e.h].map(Math.round).join(",")}`);
    const a = flat(ref), c = flat(now);
    if (a.length !== c.length) fail("t10", `1440 px : ${c.length} éléments au lieu de ${a.length}`);
    a.forEach((v, i) => v !== c[i] && fail("t10", `1440 px : « ${c[i]} » au lieu de « ${v} »`));
  },
};

const server = await serve();
const base = `http://127.0.0.1:${server.address().port}`;
const b = await launch();
try {
  for (const [id, fn] of Object.entries(tests)) if (!only || only === id) await fn(b, base);
} finally {
  await b.close();
  server.close();
}
if (errors.length) {
  console.error(errors.join("\n"));
  console.error(`\n${errors.length} échec(s)`);
  process.exit(1);
}
console.log("OK");
