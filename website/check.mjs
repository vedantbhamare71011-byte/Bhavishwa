// Run after build: node check.mjs. Fails if a link is broken or any copy from the old site went missing.
import fs from "node:fs"; import path from "node:path"; import assert from "node:assert";
const D = path.join(import.meta.dirname, "dist"), OLD = path.join(import.meta.dirname, "../site-analysis/reference/source/index.html");
const files = fs.readdirSync(D, { recursive: true }).filter(f => f.endsWith(".html"));
const norm = s => s.replace(/<\/span><i>/g, "").replace(/<(script|style)[\s\S]*?<\/\1>/g, " ").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/\s+/g, " ").replace(/ ([.,])/g, "$1").toLowerCase();
const broken = [], heads = []; let corpus = "", links = 0;
for (const f of files) {
  const h = fs.readFileSync(path.join(D, f), "utf8"); corpus += norm(h) + " " + [...h.matchAll(/(?:data-text|data-link|data-rotator|aria-label)="([^"]*)"/g)].map(m => norm(m[1])).join(" ");
  for (const [, u] of h.matchAll(/(?:href|src|poster)="(\/[^"]*)"/g)) { links++; const p = u.split(/[?#]/)[0]; if (!fs.existsSync(path.join(D, p.endsWith("/") ? p + "index.html" : p))) broken.push(`${f}: ${u}`); }
  if (!f.includes("semi/") && (h.match(/<h1/g) || []).length !== 1) heads.push(f);
}
const old = fs.readFileSync(OLD, "utf8"), start = old.indexOf("<script>\nconst FIGS");
const want = new Set([...old.slice(old.indexOf("<body>"), start).matchAll(/>([^<]+)</g)].map(m => norm(m[1]).trim()));
(function walk(x) { if (typeof x === "string") want.add(norm(x).trim()); else if (x && typeof x === "object") Object.entries(x).forEach(([k, v]) => ["id", "aliases", "tone", "frontiers", "ventures", "interest", "href"].includes(k) || walk(v)); })(JSON.parse(fs.readFileSync(path.join(import.meta.dirname, "src/data.json"), "utf8")));
// Replaced on purpose: old control labels and hints whose behaviour changed.
const dropped = ["read the essay", "menu", "close", "hover or tab through the orbit to trace each path from our core.", "tap a node to trace its path. tap it again to open it.", "see semiconductor tech", "our vision:"];
const missing = [...want].filter(t => t && !corpus.includes(t) && !dropped.includes(t));
console.log(`${files.length} files, ${links} links, ${want.size} pieces of copy`);
assert.deepEqual({ broken, heads, missing }, { broken: [], heads: [], missing: [] });
console.log("ok");
