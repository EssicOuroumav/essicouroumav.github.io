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

export async function withBrowser(run) {
  if (!CHROME) throw new Error("Google Chrome introuvable (variable CHROME_PATH)");
  const server = await serve();
  const base = `http://127.0.0.1:${server.address().port}`;
  const dir = await mkdtemp(join(tmpdir(), "allege-"));
  const proc = spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${dir}`, "--no-first-run", "--hide-scrollbars", ...(process.env.CI ? ["--no-sandbox"] : []), "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
  try {
    const wsUrl = await new Promise((ok, ko) => {
      let buf = "";
      proc.stderr.on("data", (d) => {
        buf += d;
        const m = buf.match(/ws:\/\/[^\s]+/);
        if (m) ok(m[0]);
      });
      setTimeout(() => ko(new Error("Chrome ne démarre pas")), 20000).unref();
    });
    const pages = await (await fetch(`http://127.0.0.1:${new URL(wsUrl).port}/json/list`)).json();
    const ws = new WebSocket(pages.find((t) => t.type === "page").webSocketDebuggerUrl);
    await new Promise((ok) => ws.addEventListener("open", ok));
    let id = 0;
    const pending = new Map();
    const waiting = [];
    const logs = [];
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
      if (m.method === "Log.entryAdded" && m.params.entry.level === "error") logs.push(`${m.params.entry.text} ${m.params.entry.url || ""}`);
      for (let i = waiting.length - 1; i >= 0; i--) if (waiting[i].method === m.method) waiting.splice(i, 1)[0].ok();
    });
    const send = (method, params = {}) =>
      new Promise((ok, ko) => {
        pending.set(++id, [ok, ko]);
        ws.send(JSON.stringify({ id, method, params }));
      });
    await Promise.all([send("Page.enable"), send("Runtime.enable"), send("Log.enable")]);
    const media = (scheme, motion = "reduce") => send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: scheme }, { name: "prefers-reduced-motion", value: motion }] });
    await media("light");
    await run({
      base,
      logs,
      send,
      media,
      async open(path, width, height = 900) {
        await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false });
        const loaded = new Promise((ok) => waiting.push({ method: "Page.loadEventFired", ok }));
        // Passage par une page vide : un simple changement d'ancre ne rechargerait pas la page.
        await send("Page.navigate", { url: "about:blank" });
        await loaded;
        const again = new Promise((ok) => waiting.push({ method: "Page.loadEventFired", ok }));
        await send("Page.navigate", { url: base + path });
        await again;
        await new Promise((r) => setTimeout(r, 300));
      },
      async evaluate(fn, ...args) {
        const r = await send("Runtime.evaluate", { expression: `(${fn})(...${JSON.stringify(args)})`, returnByValue: true, awaitPromise: true });
        if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
        return r.result.value;
      },
      async key(key, code = key, vk = 0) {
        for (const type of ["keyDown", "keyUp"]) await send("Input.dispatchKeyEvent", { type, key, code, windowsVirtualKeyCode: vk });
      },
    });
    ws.close();
  } finally {
    const gone = new Promise((ok) => proc.once("exit", ok));
    proc.kill();
    await gone;
    await rm(dir, { recursive: true, force: true }).catch(() => {});
    server.close();
  }
}
