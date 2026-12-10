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
  const text = [...document.querySelectorAll(".nx-quote-mobile, .nx-founder, .nx-tag, .nx-title, .nx-lead, .nx-ctas a")].filter(visible).map((el) => ({ name: el.className, ...rect(el) }));
  return { deco, text, scroll: document.documentElement.scrollWidth, inner: window.innerWidth };
};

// Fait défiler toute la page pour déclencher les apparitions au défilement, puis revient en haut.
const revealAll = () =>
  new Promise(async (ok) => {
    const st = document.createElement("style");
    st.textContent = "*,*::before,*::after{animation:none!important;transition:none!important}";
    document.head.append(st);
    for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight / 2) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    await new Promise((r) => setTimeout(r, 600));
    scrollTo(0, 0);
    ok(true);
  });

// Contraste de chaque texte visible : couleur calculée posée sur le fond opaque le plus proche.
// Texte posé sur une image ou un dégradé : non mesurable ainsi, compté à part.
const contrastReport = () => {
  const parse = (c) => {
    const m = c.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const [r, g, b, a = 1] = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
    return [r, g, b, a];
  };
  const over = (top, under) => {
    const a = top[3];
    return [0, 1, 2].map((i) => top[i] * a + under[i] * (1 - a)).concat(1);
  };
  const lum = ([r, g, b]) => {
    const f = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const ratio = (a, b) => {
    const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
    return (x + 0.05) / (y + 0.05);
  };
  const bgOf = (el) => {
    const layers = [];
    for (let n = el; n; n = n.parentElement) {
      const s = getComputedStyle(n);
      if (s.backgroundImage !== "none") return null;
      const c = parse(s.backgroundColor);
      if (c && c[3] > 0) {
        layers.push(c);
        if (c[3] >= 1) break;
      }
    }
    let bg = [255, 255, 255, 1];
    for (const l of layers.reverse()) bg = over(l, bg);
    return bg;
  };
  const bad = [];
  let checked = 0, skipped = 0;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  for (let t = walker.nextNode(); t; t = walker.nextNode()) {
    const el = t.parentElement;
    if (!t.textContent.trim() || seen.has(el)) continue;
    seen.add(el);
    if (el.closest("[aria-hidden='true'], .sr-only, script, style, noscript")) continue;
    const s = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    if (s.visibility === "hidden" || r.width < 1 || r.height < 1) continue;
    let op = 1;
    for (let n = el; n; n = n.parentElement) op *= +getComputedStyle(n).opacity;
    if (op === 0) continue;
    const bg = bgOf(el);
    if (!bg) {
      skipped++;
      continue;
    }
    const fg = parse(s.color);
    const col = over([fg[0], fg[1], fg[2], fg[3] * op], bg);
    const size = parseFloat(s.fontSize);
    const large = size >= 24 || (size >= 18.66 && +s.fontWeight >= 700);
    const need = large ? 3 : 4.5;
    const cr = ratio(col, bg);
    checked++;
    if (cr < need - 0.005) bad.push(`${el.tagName.toLowerCase()}.${String(el.className).split(" ")[0]} « ${t.textContent.trim().slice(0, 30)} » ${cr.toFixed(2)}:1 (min ${need})`);
  }
  return { bad, checked, skipped };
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

tests.t11 = async (b, base) => {
  const { readdir } = await import("node:fs/promises");
  const slug = (await readdir(join(OUT, "projets"), { withFileTypes: true })).find((d) => d.isDirectory()).name;
  const pages = ["/", `/projets/${slug}/`, "/design-graphique/"];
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
