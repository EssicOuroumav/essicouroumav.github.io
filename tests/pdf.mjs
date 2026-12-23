// Texte d'un PDF écrit par Chrome : polices à table ToUnicode, textes en hexadécimal.
import { readFileSync } from "node:fs";
import { inflateSync } from "node:zlib";

export const pdfText = (file) => {
  const raw = readFileSync(file).toString("latin1");
  const objs = {};
  for (const m of raw.matchAll(/(?:^|\n)(\d+) 0 obj\s([\s\S]*?)\nendobj/g)) objs[m[1]] = m[2];
  const stream = (o) => {
    const m = /stream\r?\n([\s\S]*?)\r?\nendstream/.exec(o);
    const data = Buffer.from(m[1], "latin1");
    return (/FlateDecode/.test(o.slice(0, m.index)) ? inflateSync(data) : data).toString("latin1");
  };
  const str = (hex) => (hex.match(/.{4}/g) || []).map((h) => String.fromCharCode(parseInt(h, 16))).join("");
  const table = (id) => {
    const t = {};
    const cmap = stream(objs[id]);
    for (const [, block] of cmap.matchAll(/beginbfchar([\s\S]*?)endbfchar/g)) for (const [, a, b] of block.matchAll(/<(\w+)>\s*<(\w+)>/g)) t[parseInt(a, 16)] = str(b);
    for (const [, block] of cmap.matchAll(/beginbfrange([\s\S]*?)endbfrange/g))
      for (const [, a, z, b] of block.matchAll(/<(\w+)>\s*<(\w+)>\s*<(\w+)>/g)) for (let i = parseInt(a, 16); i <= parseInt(z, 16); i++) t[i] = String.fromCharCode(parseInt(b, 16) + i - parseInt(a, 16));
    return t;
  };
  const pages = Object.values(objs).filter((o) => /\/Type\s*\/Page\b(?!s)/.test(o));
  let text = "";
  for (const page of pages) {
    const fonts = {};
    for (const [, name, id] of page.matchAll(/\/(F\d+)\s+(\d+) 0 R/g)) {
      const u = /\/ToUnicode\s+(\d+) 0 R/.exec(objs[id] || "");
      if (u) fonts[name] = table(u[1]);
    }
    let font = {};
    for (const m of stream(objs[/\/Contents\s+(\d+)/.exec(page)[1]]).matchAll(/\/(F\d+)\s+[\d.]+\s+Tf|<([\da-fA-F]+)>|\bET\b/g)) {
      if (m[1]) font = fonts[m[1]] || {};
      else if (m[2]) text += (m[2].match(/.{4}/g) || []).map((h) => font[parseInt(h, 16)] ?? "").join("");
      else text += " ";
    }
  }
  return { pages: pages.length, text: text.normalize("NFKC").replace(/\s+/g, " ") };
};
