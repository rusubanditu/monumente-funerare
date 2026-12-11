/**
 * Social share images (Open Graph, 1200x630) for every page type: granite
 * background, gilded title, the phone number, and a real monument in an
 * arched frame, with the 30-year seal. Written to public/og/<name>.jpg.
 *
 * Text is set in Palatino Linotype when present (Windows), else Georgia or
 * any serif: the images are made once and committed, so the machine that
 * runs this decides the font.
 *
 * Run: npm run og   (after npm run images)
 */
import { mkdir } from "node:fs/promises";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const manifest = JSON.parse(readFileSync(path.join(root, "lib", "photos.json"), "utf8"));

const W = 1200;
const H = 630;
const FRAME = { x: 690, y: 44, w: 450, h: 542 };
const FONT = "Palatino Linotype, Book Antiqua, Georgia, serif";

const pages = [
  { name: "acasa", title: ["Monumente funerare", "din granit,"], accent: "garantate 30 de ani.", photo: "morminte-duble/mormant-dublu-granit-negru-inimi-cruce-lanterne-06", focus: [0.4, 0.5] },
  { name: "cruci", title: ["Monumente simple", "din granit"], accent: "24 de modele, garanție 30 de ani", photo: "cruci/cruce-granit-negru-inima-inger-cruce-08", focus: [0.5, 0.4] },
  { name: "cruci-duble", title: ["Monumente duble", "din granit"], accent: "pentru cei care rămân împreună", photo: "cruci-duble/cruce-dubla-granit-negru-cruce-trepte-01", focus: [0.55, 0.6] },
  { name: "morminte", title: ["Morminte simple", "din granit"], accent: "economic sau premium", photo: "morminte/mormant-granit-negru-alb-icoana-madona-05", focus: [0.42, 0.5] },
  { name: "morminte-duble", title: ["Morminte duble", "din granit"], accent: "economic sau premium, montate ca un întreg", photo: "morminte-duble/mormant-dublu-granit-negru-icoane-maica-domnului-07", focus: [0.38, 0.5] },
  { name: "monumente", title: ["109 modele", "de monumente"], accent: "fiecare, o lucrare reală", photo: "morminte-duble/mormant-dublu-granit-negru-lustruit-crucifix-10", focus: [0.4, 0.5] },
  { name: "servicii", title: ["Cavouri, plăci,", "scris și demolări"], accent: "de la groapă la literă", photo: "inainte-dupa/renovare-02-dupa-mormant-granit-gri-stela-neagra-cruce-aproape", focus: [0.5, 0.5] },
  { name: "garantie", title: ["Garanție scrisă", "30 de ani."], accent: "o garanție nescrisă nu e garanție", photo: "morminte-duble/mormant-dublu-granit-negru-cruce-dubla-inscriptii-albe-03", focus: [0.5, 0.5] },
  { name: "ghid", title: ["Cum alegeți", "un monument funerar"], accent: "ghid simplu, de la piatră la montaj", photo: "cruci/cruce-granit-albastru-violet-cruce-lampa-01", focus: [0.5, 0.4] },
  { name: "contact", title: ["Vorbim", "fără grabă."], accent: "showroom în Recea, lângă Baia Mare", photo: "showroom/showroom-monumente-onisa-recea", focus: [0.42, 0.5] },
];

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const defs = `
  <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#f7ebc8"/><stop offset=".45" stop-color="#e2c787"/>
    <stop offset=".75" stop-color="#b98f46"/><stop offset="1" stop-color="#ead49c"/>
  </linearGradient>
  <radialGradient id="bg" cx="85%" cy="-10%" r="120%">
    <stop offset="0" stop-color="#2a2722"/><stop offset=".45" stop-color="#151517"/><stop offset="1" stop-color="#0b0b0c"/>
  </radialGradient>
  <filter id="grain" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="7" stitchTiles="stitch"/>
    <feColorMatrix values="0 0 0 0 1  0 0 0 0 .97  0 0 0 0 .92  0 0 0 7 -5.1"/>
  </filter>`;

/** Arched frame outline, same proportions as the site's `.arch` frames. */
function archPath({ x, y, w, h }, r = 16) {
  const ry = h * 0.26;
  return `M${x} ${y + ry} A${w / 2} ${ry} 0 0 1 ${x + w} ${y + ry} V${y + h - r} Q${x + w} ${y + h} ${x + w - r} ${y + h} H${x + r} Q${x} ${y + h} ${x} ${y + h - r} Z`;
}

function backgroundSvg(page) {
  const [l1, l2] = page.title.map(esc);
  const long = Math.max(l1.length, l2.length) > 17;
  const size = long ? 58 : 70;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>${defs}</defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" filter="url(#grain)" opacity=".06"/>

  <text x="72" y="104" font-family="${FONT}" font-size="19" font-weight="700" letter-spacing="5" fill="#dcc07e">MONUMENTE ONIȘA</text>
  <path d="M72 124H136" stroke="#c2a05a" stroke-width="1.5" opacity=".8"/>
  <text x="150" y="130" font-family="${FONT}" font-size="17" letter-spacing="2.5" fill="#ada594">RECEA · LÂNGĂ BAIA MARE</text>

  <text font-family="${FONT}" font-weight="700" fill="#f3efe7" font-size="${size}">
    <tspan x="68" y="${long ? 250 : 262}">${l1}</tspan>
    <tspan x="68" y="${long ? 322 : 346}">${l2}</tspan>
  </text>
  <text x="72" y="${long ? 384 : 410}" font-family="${FONT}" font-style="italic" font-size="34" fill="url(#gold)">${esc(page.accent)}</text>

  <path d="M72 470H600" stroke="#c2a05a" stroke-width="1" opacity=".35"/>
  <text x="72" y="512" font-family="${FONT}" font-size="20" letter-spacing="3" fill="#ada594">SUNAȚI</text>
  <text x="70" y="566" font-family="${FONT}" font-size="50" font-weight="700" fill="url(#gold)">0742 904 162</text>

  <path d="${archPath(FRAME)}" fill="none" stroke="#c2a05a" stroke-opacity=".55" stroke-width="2" transform="translate(-10 10)"/>
</svg>`;
}

function sealSvg() {
  const s = 150;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 200 200">
  <defs>${defs}
    <radialGradient id="face" cx="50%" cy="30%" r="75%"><stop offset="0" stop-color="#34343a"/><stop offset=".55" stop-color="#151517"/><stop offset="1" stop-color="#0a0a0b"/></radialGradient>
  </defs>
  <circle cx="100" cy="100" r="98" fill="url(#face)"/>
  <circle cx="100" cy="100" r="95" fill="none" stroke="url(#gold)" stroke-width="3"/>
  <circle cx="100" cy="100" r="80" fill="none" stroke="#c2a05a" stroke-width="1" stroke-dasharray="2 5" opacity=".8"/>
  <text x="100" y="74" text-anchor="middle" font-family="${FONT}" font-size="14" font-weight="700" letter-spacing="3" fill="#dcc07e">GARANȚIE</text>
  <text x="100" y="128" text-anchor="middle" font-family="${FONT}" font-size="64" font-weight="700" fill="url(#gold)">30</text>
  <text x="100" y="152" text-anchor="middle" font-family="${FONT}" font-size="14" font-weight="700" letter-spacing="4" fill="#dcc07e">DE ANI</text>
</svg>`;
}

async function framedPhoto(key, [fx, fy]) {
  const entry = manifest[key];
  if (!entry) throw new Error(`Missing photo ${key}: run npm run images first`);
  const width = entry.widths.find((w) => w >= 1200) ?? entry.widths[entry.widths.length - 1];
  const file = path.join(root, "public", "photos", `${key}-${width}.jpg`);
  const img = sharp(file);
  const { width: iw, height: ih } = await img.metadata();
  const scale = Math.max(FRAME.w / iw, FRAME.h / ih);
  const rw = Math.round(iw * scale);
  const rh = Math.round(ih * scale);
  const left = Math.round((rw - FRAME.w) * fx);
  const top = Math.round((rh - FRAME.h) * fy);
  const mask = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${FRAME.w}" height="${FRAME.h}"><path d="${archPath({ x: 0, y: 0, w: FRAME.w, h: FRAME.h })}" fill="#fff"/></svg>`,
  );
  return sharp(file)
    .resize(rw, rh)
    .extract({ left: Math.max(0, left), top: Math.max(0, top), width: FRAME.w, height: FRAME.h })
    .modulate({ brightness: 1.02, saturation: 1.04 })
    .composite([{ input: mask, blend: "dest-in" }])
    .png()
    .toBuffer();
}

const out = path.join(root, "public", "og");
await mkdir(out, { recursive: true });

const seal = await sharp(Buffer.from(sealSvg())).png().toBuffer();

for (const page of pages) {
  const photo = await framedPhoto(page.photo, page.focus);
  const file = path.join(out, `${page.name}.jpg`);
  await sharp(Buffer.from(backgroundSvg(page)))
    .composite([
      { input: photo, left: FRAME.x, top: FRAME.y },
      { input: seal, left: FRAME.x - 62, top: FRAME.y + FRAME.h - 168 },
    ])
    .jpeg({ quality: 84, mozjpeg: true, progressive: true })
    .toFile(file);
  console.log(`og/${page.name}.jpg`);
}

if (!existsSync(path.join(root, "public", "icon-512.png"))) console.warn("Tip: run npm run icons too (the JSON-LD logo points to /icon-512.png).");
