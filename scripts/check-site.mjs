/**
 * Checks the built site in /out before it goes live:
 *   - every internal link and asset points to a file that exists
 *   - every page has one <h1>, a <title>, a meta description and a canonical
 *   - every <img> has an alt attribute
 *   - every JSON-LD block is valid JSON
 *   - no duplicate id="" on a page
 *
 * Run: npm run build && npm run check
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "out");
if (!existsSync(root)) {
  console.error("No /out folder: run npm run build first.");
  process.exit(1);
}

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

const files = walk(root);
/* Error pages are not indexed and carry no canonical: skip 404.html, 404/index.html and _not-found. */
const isErrorPage = (f) => /(^|[\\/])(404\.html|404[\\/]index\.html)$/.test(path.relative(root, f)) || path.relative(root, f).startsWith("_");
const pages = files.filter((f) => f.endsWith(".html") && !isErrorPage(f));

function targetExists(url) {
  const clean = decodeURIComponent(url.split("#")[0].split("?")[0]);
  if (!clean) return true;
  const rel = clean.replace(/^\//, "");
  const full = path.join(root, rel);
  if (clean.endsWith("/")) return existsSync(path.join(full, "index.html"));
  return existsSync(full) || existsSync(`${full}.html`) || existsSync(path.join(full, "index.html"));
}

const problems = [];
let links = 0;
let assets = 0;
let ld = 0;

for (const file of pages) {
  const page = `/${path.relative(root, file).replace(/\\/g, "/").replace(/index\.html$/, "")}`;
  const html = readFileSync(file, "utf8");
  const report = (msg) => problems.push(`${page}: ${msg}`);

  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) report(`${h1} <h1> elements (expected 1)`);
  if (!/<title>[^<]{10,}<\/title>/.test(html)) report("missing or short <title>");
  if (!/<meta name="description" content="[^"]{50,}"/.test(html)) report("missing or short meta description");
  if (!/<link rel="canonical" href="https?:\/\/[^"]+"/.test(html)) report("missing canonical");

  for (const [, tag] of html.matchAll(/(<img\b[^>]*>)/g)) {
    if (!/\salt="/.test(tag)) report(`<img> without alt: ${tag.slice(0, 90)}…`);
  }

  for (const [, url] of html.matchAll(/\shref="(\/[^"/][^"]*|\/)"/g)) {
    links++;
    if (!targetExists(url)) report(`broken link ${url}`);
  }
  for (const [, url] of html.matchAll(/\ssrc="(\/[^"]+)"/g)) {
    assets++;
    if (!targetExists(url)) report(`missing asset ${url}`);
  }
  for (const [, set] of html.matchAll(/\ssrcset="([^"]+)"/gi)) {
    for (const candidate of set.split(",")) {
      const url = candidate.trim().split(/\s+/)[0];
      if (!url.startsWith("/")) continue;
      assets++;
      if (!targetExists(url)) report(`missing srcset image ${url}`);
    }
  }

  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    ld++;
    try {
      JSON.parse(json);
    } catch (e) {
      report(`invalid JSON-LD: ${e.message}`);
    }
  }

  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const dupes = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
  if (dupes.length) report(`duplicate id: ${dupes.join(", ")}`);
}

for (const required of ["sitemap.xml", "robots.txt", "manifest.webmanifest", "favicon.ico", "icon-512.png", "og/acasa.jpg"]) {
  if (!existsSync(path.join(root, required))) problems.push(`missing /${required}`);
}

console.log(`${pages.length} pages · ${links} internal links · ${assets} image/script references · ${ld} JSON-LD blocks`);
if (problems.length) {
  console.log(`\n${problems.length} problem(s):`);
  for (const p of problems) console.log(`  - ${p}`);
  process.exit(1);
}
console.log("All good.");
