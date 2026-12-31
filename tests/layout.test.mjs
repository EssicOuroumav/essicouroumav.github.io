// Mesures de mise en page dans un vrai navigateur (Chrome sans fenêtre, protocole DevTools).
// Prérequis : `npm run build` (dossier out/) et Google Chrome installé.
// `node tests/layout.test.mjs` lance tout ; `node tests/layout.test.mjs t10` lance un seul groupe.
import { createServer } from "node:http";
import { readFile, stat, mkdtemp, rm } from "node:fs/promises";
import { join, extname } from "node:path";
import { tmpdir } from "node:os";
import { spawn } from "node:child_process";
import { contrastReport, missingStyles, outside, revealAll } from "./navigateur.mjs";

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
    proc.stderr.destroy();
    await rm(dir, { recursive: true, force: true }).catch(() => {});
  };
  return { send, once, close };
}

async function open(b, url, width, height = 900) {
  await b.send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false });
  // Style non reçu : un seul nouvel essai, puis échec clair (voir navigateur.mjs).
  let lost;
  for (let i = 0; i < 2; i++) {
    const loaded = b.once("Page.loadEventFired");
    await b.send("Page.navigate", { url });
    await loaded;
    await new Promise((r) => setTimeout(r, 400));
    lost = await evaluate(b, missingStyles);
    if (!lost.length) return;
    console.error(`${url} : style non reçu (${lost.join(", ")})`);
  }
  throw new Error(`${url} : feuille de style absente`);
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
  const text = [...document.querySelectorAll(".nx-quote-mobile, .nx-founder, .nx-tag, .nx-title, .nx-lead, .nx-ctas a")].filter(visible).map((el) => ({ name: el.className, ...rect(el) }));
  return { deco, text, scroll: document.documentElement.scrollWidth, inner: window.innerWidth };
};

// Liens et boutons visibles plus petits que 24 × 24 px (sauf liens au fil d'une phrase).
const smallTargets = () => {
  const out = [];
  for (const el of document.querySelectorAll("a[href], button, [role='button'], input, select, textarea")) {
    const s = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    if (s.visibility === "hidden" || s.display === "none" || r.width === 0 || r.height === 0) continue;
    if (el.closest("[aria-hidden='true']") || el.tabIndex < 0) continue;
    const p = el.parentElement;
    const inline = s.display === "inline" && p && /^(P|LI|SPAN|SMALL)$/.test(p.tagName) && p.textContent.trim().length > el.textContent.trim().length + 2;
    if (inline) continue;
    if (r.width < 23.5 || r.height < 23.5) out.push(`${el.tagName.toLowerCase()}.${String(el.className).split(" ")[0]} « ${(el.textContent.trim() || el.getAttribute("aria-label") || "").slice(0, 30)} » ${Math.round(r.width)}×${Math.round(r.height)}`);
  }
  return out;
};

const focusInfo = () => {
  const el = document.activeElement;
  if (!el || el === document.body) return null;
  const s = getComputedStyle(el);
  const r = el.getBoundingClientRect();
  const visible = (s.outlineStyle !== "none" && parseFloat(s.outlineWidth) >= 1) || s.boxShadow !== "none";
  return { tag: el.tagName, cls: String(el.className), href: el.getAttribute("href") || "", id: el.id, y: r.top + scrollY, x: r.left, visible, inContact: !!el.closest("#contact"), inMenu: !!el.closest(".menu-panel"), fixed: (() => { for (let n = el; n; n = n.parentElement) if (getComputedStyle(n).position === "fixed") return true; return false; })() };
};

const overlaps = (a, b) => a.x < b.r - 0.5 && b.x < a.r - 0.5 && a.y < b.b - 0.5 && b.y < a.b - 0.5;

const tests = {
  async t10(b, base) {
    for (const w of [360, 390, 768, 900, 1024, 1180, 1440, 1920]) {
      await open(b, `${base}/`, w);
      const { deco, text, scroll, inner } = await evaluate(b, heroBoxes);
      if (!text.some((t) => /nx-title/.test(t.name))) fail("t10", `${w} px : titre .nx-title introuvable`);
      for (const d of deco) for (const t of text) if (overlaps({ ...d, y: d.y - (/nx-frame/.test(d.name) ? 0 : 10) }, t)) fail("t10", `${w} px : « ${d.name} » chevauche « ${t.name} »`);
      if (scroll !== inner) fail("t10", `${w} px : largeur de défilement ${scroll} ≠ fenêtre ${inner}`);
      for (const x of (await evaluate(b, outside)).slice(0, 5)) fail("t10", `${w} px : ${x} dépasse de l'écran`);
    }
    // À 1440 px, le haut de page est celui de l'ancien site (positions relevées dans tests/fixtures/hero-1440.json).
    // Décor : au pixel près. Textes : même place et même largeur ; la hauteur suit les textes changés depuis.
    await open(b, `${base}/`, 1440);
    const now = await evaluate(b, heroBoxes);
    const ref = JSON.parse(await readFile("tests/fixtures/hero-1440.json", "utf8"));
    const names = (o) => [...o.deco, ...o.text].map((e) => e.name).join();
    if (names(now) !== names(ref)) return fail("t10", `1440 px : éléments ${names(now)} au lieu de ${names(ref)}`);
    ref.deco.forEach((e, k) => { for (const m of ["x", "y", "w", "h"]) if (Math.abs(e[m] - now.deco[k][m]) > 0.6) fail("t10", `1440 px : ${e.name} ${m} ${now.deco[k][m]} au lieu de ${e[m]}`); });
    // L'accroche suit le titre, qui a une ligne de plus : on contrôle l'écart entre les deux.
    const gap = (o) => o.text.find((e) => /nx-lead/.test(e.name)).y - o.text.find((e) => /nx-title/.test(e.name)).b;
    if (Math.abs(gap(now) - gap(ref)) > 0.6) fail("t10", `1440 px : accroche à ${gap(now)} px du titre au lieu de ${gap(ref)}`);
    ref.text.forEach((e, k) => {
      const n = now.text[k];
      const same = { x: 0.6, ...(/nx-quote/.test(e.name) ? {} : { w: 0.6 }), ...(/nx-title/.test(e.name) ? { y: 2 } : /nx-lead/.test(e.name) ? {} : { y: 2, h: 0.6 }) };
      for (const [m, gap] of Object.entries(same)) if (Math.abs(e[m] - n[m]) > gap) fail("t10", `1440 px : ${e.name} ${m} ${n[m]} au lieu de ${e[m]}`);
    });
  },
};

tests.t11 = async (b, base) => {
  const { readdir } = await import("node:fs/promises");
  const slug = (await readdir(join(OUT, "projets"), { withFileTypes: true })).find((d) => d.isDirectory()).name;
  const pages = ["/", "/projets/", `/projets/${slug}/`, "/civart/", "/mentions-legales/"];
  for (const scheme of ["light", "dark"]) {
    await b.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: scheme }, { name: "prefers-reduced-motion", value: "reduce" }] });
    for (const w of [375, 1280]) {
      for (const p of pages) {
        await open(b, `${base}${p}`, w);
        await evaluate(b, revealAll);
        const { bad, checked } = await evaluate(b, contrastReport);
        if (checked < 10) fail("t11", `${p} ${scheme} ${w} px : trop peu de textes mesurés (${checked})`);
        for (const x of bad) fail("t11", `${p} ${scheme} ${w} px : contraste ${x}`);
      }
    }
  }
  await b.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: "light" }] });

  // Zones à toucher en 375 px
  for (const p of pages) {
    await open(b, `${base}${p}`, 375);
    await evaluate(b, revealAll);
    for (const x of await evaluate(b, smallTargets)) fail("t11", `${p} 375 px : zone à toucher trop petite ${x}`);
  }

  // Parcours au clavier de l'accueil en 375 px
  await open(b, `${base}/`, 375);
  await evaluate(b, revealAll);
  const seq = [];
  for (let i = 0; i < 120; i++) {
    for (const type of ["keyDown", "keyUp"]) await b.send("Input.dispatchKeyEvent", { type, key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
    const f = await evaluate(b, focusInfo);
    if (!f) continue;
    if (seq.length && seq[0].y === f.y && seq[0].cls === f.cls && seq[0].href === f.href) break;
    seq.push(f);
  }
  const find = (pred) => seq.findIndex(pred);
  const steps = [
    ["menu", find((f) => /menu-btn/.test(f.cls))],
    ["devis du haut", find((f) => /nx-quote-mobile/.test(f.cls))],
    ["offres", find((f) => /offer-quote/.test(f.cls))],
    ["contact", find((f) => f.inContact)],
  ];
  for (const [n, i] of steps) if (i < 0) fail("t11", `clavier : « ${n} » jamais atteint`);
  for (let k = 1; k < steps.length; k++) if (steps[k - 1][1] >= 0 && steps[k][1] >= 0 && steps[k][1] < steps[k - 1][1]) fail("t11", `clavier : « ${steps[k][0]} » atteint avant « ${steps[k - 1][0]} »`);
  if (seq.filter((f) => /offer-quote/.test(f.cls)).length < 3) fail("t11", "clavier : les trois boutons de devis des offres ne sont pas tous atteints");
  for (const f of seq) if (!f.visible) fail("t11", `clavier : focus invisible sur ${f.tag.toLowerCase()}.${f.cls.split(" ")[0]} ${f.href}`);
  for (let k = 1; k < seq.length; k++) if (!seq[k].inMenu && !seq[k - 1].inMenu && !seq[k].fixed && !seq[k - 1].fixed && seq[k].y < seq[k - 1].y - 60) fail("t11", `clavier : retour en arrière de ${Math.round(seq[k - 1].y - seq[k].y)} px vers ${seq[k].cls.split(" ")[0]} ${seq[k].href}`);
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
