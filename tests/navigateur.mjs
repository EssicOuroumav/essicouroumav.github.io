// Chrome sans fenêtre (protocole DevTools) et petit serveur pour out/. Aucune dépendance.
import { createServer } from "node:http";
import { existsSync } from "node:fs";
import { readFile, stat, mkdtemp, rm } from "node:fs/promises";
import { join, extname } from "node:path";
import { tmpdir } from "node:os";
import { spawn } from "node:child_process";

const CHROME = [process.env.CHROME_PATH, "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium"].find((p) => p && existsSync(p));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".woff2": "font/woff2" };

const serve = () => {
  const server = createServer(async (req, res) => {
    let p = join("out", decodeURIComponent(new URL(req.url, "http://x").pathname));
    try {
      if ((await stat(p)).isDirectory()) p = join(p, "index.html");
      const body = await readFile(p);
      res.writeHead(200, { "content-type": TYPES[extname(p)] || "application/octet-stream" });
      res.end(body);
    } catch {
      res.writeHead(404);
      res.end();
    }
  });
  return new Promise((ok) => server.listen(0, "127.0.0.1", () => ok(server)));
};

// Attente bornée : un Chrome bloqué fait échouer le contrôle au lieu de le suspendre.
const within = (promise, ms, what) => {
  let timer;
  const late = new Promise((_, ko) => (timer = setTimeout(() => ko(new Error(`${what} : rien après ${ms / 1000} s`)), ms)));
  return Promise.race([promise, late]).finally(() => clearTimeout(timer));
};

// Feuilles de style demandées par la page mais non arrivées.
export const missingStyles = () => [...document.querySelectorAll('link[rel="stylesheet"]')].filter((l) => !l.sheet?.cssRules.length).map((l) => l.getAttribute("href"));

export async function withBrowser(run) {
  if (!CHROME) throw new Error("Google Chrome introuvable (variable CHROME_PATH)");
  const server = await serve();
  const base = `http://127.0.0.1:${server.address().port}`;
  const dir = await mkdtemp(join(tmpdir(), "allege-"));
  const proc = spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${dir}`, "--no-first-run", "--hide-scrollbars", ...(process.env.CI ? ["--no-sandbox"] : []), "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
  // Écouté dès le lancement : Chrome peut s'arrêter avant la fin du contrôle.
  const gone = new Promise((ok) => proc.once("exit", ok).once("error", ok));
  try {
    const started = new Promise((ok) => {
      let buf = "";
      proc.stderr.on("data", (d) => {
        buf += d;
        const m = buf.match(/ws:\/\/[^\s]+/);
        if (m) ok(m[0]);
      });
    });
    const crashed = gone.then(() => {
      throw new Error("Chrome s'est arrêté");
    });
    crashed.catch(() => {});
    const wsUrl = await within(Promise.race([started, crashed]), 30000, "Démarrage de Chrome");
    const pages = await (await fetch(`http://127.0.0.1:${new URL(wsUrl).port}/json/list`)).json();
    const ws = new WebSocket(pages.find((t) => t.type === "page").webSocketDebuggerUrl);
    await within(new Promise((ok) => ws.addEventListener("open", ok)), 10000, "Connexion à Chrome");
    let id = 0;
    const pending = new Map();
    const waiting = [];
    const logs = [];
    // Fichiers dont la connexion a été coupée (une réponse 404 n'en fait pas partie).
    const urls = new Map();
    const cuts = [];
    ws.addEventListener("message", (e) => {
      const m = JSON.parse(e.data);
      if (m.id) {
        const [ok, ko] = pending.get(m.id) || [];
        pending.delete(m.id);
        if (m.error) ko?.(new Error(m.error.message));
        else ok?.(m.result);
        return;
      }
      if (m.method === "Runtime.exceptionThrown") logs.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
      if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") logs.push(m.params.args.map((a) => a.value ?? a.description).join(" "));
      if (m.method === "Log.entryAdded" && m.params.entry.level === "error") logs.push(`${m.params.entry.text} ${m.params.entry.url || ""}`);
      if (m.method === "Network.requestWillBeSent") urls.set(m.params.requestId, m.params.request.url);
      if (m.method === "Network.loadingFailed" && m.params.type === "Script" && !m.params.canceled) cuts.push(`${urls.get(m.params.requestId)} ${m.params.errorText}`);
      for (let i = waiting.length - 1; i >= 0; i--) if (waiting[i].method === m.method) waiting.splice(i, 1)[0].ok();
    });
    const send = (method, params = {}) => {
      const answer = new Promise((ok, ko) => {
        pending.set(++id, [ok, ko]);
        ws.send(JSON.stringify({ id, method, params }));
      });
      return within(Promise.race([answer, crashed]), 60000, method);
    };
    await Promise.all([send("Page.enable"), send("Runtime.enable"), send("Log.enable"), send("Network.enable")]);
    // Navigateur toujours en français : le site suit la langue du visiteur, et le Chrome de GitHub est en anglais.
    const { userAgent } = await send("Browser.getVersion");
    await send("Emulation.setUserAgentOverride", { userAgent, acceptLanguage: "fr-FR,fr" });
    const media = (scheme, motion = "reduce") => send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: scheme }, { name: "prefers-reduced-motion", value: motion }] });
    await media("light");
    await run({
      base,
      logs,
      send,
      media,
      async open(path, width, height = 900) {
        // Style ou script non reçu (coupure passagère) : une seule nouvelle tentative, puis échec clair.
        // Sans cela, la page nue ou inactive serait mesurée et donnerait des dizaines de faux défauts.
        // Une page inactive alors que tous ses fichiers sont arrivés est un vrai défaut : échec immédiat.
        const before = logs.length;
        let lost = await this.load(path, width, height);
        if (lost.length) {
          console.error(`${path} : fichier non reçu (${lost.join(", ")}), nouvel essai`);
          logs.length = before; // Erreurs de cette coupure seulement ; un vrai défaut revient au second essai.
          lost = await this.load(path, width, height);
        }
        if (lost.length) throw new Error(`${path} : fichier absent (${lost.join(", ")})`);
      },
      // Ouvre la page et rend la liste de ses fichiers (styles, scripts) qui ne sont pas arrivés.
      async load(path, width, height) {
        await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false });
        const loaded = new Promise((ok) => waiting.push({ method: "Page.loadEventFired", ok }));
        // Passage par une page vide : un simple changement d'ancre ne rechargerait pas la page.
        await send("Page.navigate", { url: "about:blank" });
        await within(loaded, 30000, "Page vide");
        const first = logs.length;
        cuts.length = 0;
        const again = new Promise((ok) => waiting.push({ method: "Page.loadEventFired", ok }));
        await send("Page.navigate", { url: base + path });
        await within(again, 30000, `Chargement de ${path}`);
        // La langue gardée s'applique après le chargement : on attend qu'elle soit affichée.
        const ready = await this.evaluate(async () => {
          const want = localStorage.getItem("lang") || "fr";
          // Page active : React a pris la main sur l'en-tête, les effets ont pu s'exécuter.
          const live = () => Object.keys(document.querySelector("header button") || {}).some((k) => k.startsWith("__react"));
          const ok = () => live() && document.documentElement.lang === want;
          for (let i = 0; i < 200 && !ok(); i++) await new Promise((r) => setTimeout(r, 50));
          return ok();
        });
        if (!ready && !cuts.length) throw new Error(`${path} : page inactive ou langue choisie non affichée ${logs.slice(first).join(" | ")}`);
        if (!ready) return [...cuts];
        await new Promise((r) => setTimeout(r, 300));
        return this.evaluate(missingStyles);
      },
      // Même page, autre largeur : sans la recharger.
      async resize(width, height = 900) {
        await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false });
        await new Promise((r) => setTimeout(r, 200));
      },
      async evaluate(fn, ...args) {
        const r = await send("Runtime.evaluate", { expression: `(${fn})(...${JSON.stringify(args)})`, returnByValue: true, awaitPromise: true });
        if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
        return r.result.value;
      },
      async key(key, code = key, vk = 0) {
        for (const type of ["keyDown", "keyUp"]) await send("Input.dispatchKeyEvent", { type, key, code, windowsVirtualKeyCode: vk, ...(key === "Enter" && type === "keyDown" ? { text: "\r" } : {}) });
      },
    });
    ws.close();
  } finally {
    proc.kill();
    await within(gone, 5000, "Arrêt de Chrome").catch(() => proc.kill("SIGKILL"));
    // Un programme lancé par Chrome (mise à jour de Google) peut garder ce canal ouvert et empêcher Node de finir.
    proc.stderr.destroy();
    await rm(dir, { recursive: true, force: true }).catch(() => {});
    server.close();
  }
}

// Éléments visibles qui dépassent de l'écran. La page rogne ce qui dépasse (overflow-x: clip),
// donc sa largeur de défilement ne dit rien : on mesure le bord de chaque élément.
export const outside = () => {
  const out = [];
  for (const el of document.querySelectorAll("body *")) {
    if (el.closest(".sr-only, script, style, svg")) continue;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height || (r.right <= innerWidth + 0.5 && r.left >= -0.5)) continue;
    // Ignorés : rangées qui défilent, images recadrées, éléments fixes (curseur, bouton WhatsApp).
    let inside = getComputedStyle(el).position === "fixed";
    for (let n = el.parentElement; n && n !== document.body; n = n.parentElement) {
      const s = getComputedStyle(n);
      if (/auto|scroll|hidden/.test(s.overflowX) || s.position === "fixed") inside = true;
    }
    if (!inside) out.push(`${el.tagName.toLowerCase()}.${String(el.className).split(" ")[0]} (${Math.round(r.left)} à ${Math.round(r.right)} px)`);
  }
  return out;
};

// Fait défiler toute la page pour déclencher les apparitions au défilement, puis revient en haut.
export const revealAll = () =>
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
export const contrastReport = (all = 0) => {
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
    const need = all || (large ? 3 : 4.5);
    const cr = ratio(col, bg);
    checked++;
    if (cr < need - 0.005) bad.push(`${el.tagName.toLowerCase()}.${String(el.className).split(" ")[0]} « ${t.textContent.trim().slice(0, 30)} » ${cr.toFixed(2)}:1 (min ${need})`);
  }
  return { bad, checked, skipped };
};
