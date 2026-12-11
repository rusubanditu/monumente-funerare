/**
 * App icons from one drawing: a gilded stele (the showroom sign's mark) on
 * polished granite.
 *
 *   app/icon.svg          modern browsers (crisp at any size)
 *   app/favicon.ico       16/32/48 px, for everything else
 *   app/apple-icon.png    180 px, iPhone/iPad home screen
 *   public/icon-192.png   web manifest
 *   public/icon-512.png   web manifest + JSON-LD logo
 *
 * Run: npm run icons
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const gold = `<linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#f7ebc8"/><stop offset=".45" stop-color="#e2c787"/>
  <stop offset=".75" stop-color="#b98f46"/><stop offset="1" stop-color="#ead49c"/></linearGradient>`;
const face = `<radialGradient id="f" cx="50%" cy="28%" r="80%">
  <stop offset="0" stop-color="#2e2e33"/><stop offset=".6" stop-color="#151517"/><stop offset="1" stop-color="#0b0b0c"/></radialGradient>`;

/** Simple mark for tiny sizes: just the stele with an engraved cross, on its plinth. */
function smallSvg(rounded = true) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs>${gold}${face}</defs>
  <rect width="64" height="64" rx="${rounded ? 14 : 0}" fill="url(#f)"/>
  <path d="M21 51V20l6-8h10l6 8v31Z" fill="url(#g)"/>
  <path d="M31 18h2v15h-2zM27 22h10v2H27z" fill="#151517"/>
  <rect x="16" y="51" width="32" height="4.5" rx="1" fill="url(#g)"/>
</svg>`;
}

/* Wheat ears, the same geometry as components/brand/logo.tsx. */
function ear(from, to, grains, start = 0.35) {
  const [x1, y1] = from;
  const [x2, y2] = to;
  const len = Math.hypot(x2 - x1, y2 - y1);
  const dx = (x2 - x1) / len;
  const dy = (y2 - y1) / len;
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  let out = `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="url(#g)" stroke-width="1.3" stroke-linecap="round" fill="none"/>`;
  for (let i = 0; i < grains; i++) {
    const t = start + ((1 - start) * i) / grains;
    const px = x1 + (x2 - x1) * t;
    const py = y1 + (y2 - y1) * t;
    for (const side of [-1, 1]) {
      const cx = (px - dy * 2.1 * side + dx * 1.6).toFixed(2);
      const cy = (py + dx * 2.1 * side + dy * 1.6).toFixed(2);
      out += `<ellipse cx="${cx}" cy="${cy}" rx="3.1" ry="1.25" transform="rotate(${(angle - 38 * side).toFixed(1)} ${cx} ${cy})" fill="url(#g)"/>`;
    }
  }
  const tx = (x2 + dx * 1.4).toFixed(2);
  const ty = (y2 + dy * 1.4).toFixed(2);
  out += `<ellipse cx="${tx}" cy="${ty}" rx="3.1" ry="1.25" transform="rotate(${angle.toFixed(1)} ${tx} ${ty})" fill="url(#g)"/>`;
  return out;
}

/** Full mark (stele + wheat + rule) for the larger icons. Content stays inside the maskable safe zone. */
function largeSvg() {
  const wheat = [ear([63, 51], [58, 17], 5, 0.3), ear([97, 51], [102, 17], 5, 0.3), ear([67, 53.5], [24, 31], 6, 0.42), ear([93, 53.5], [136, 31], 6, 0.42)].join("");
  /* A horizontal line has a zero-height box, so a bounding-box gradient would paint nothing: solid gold for the rule. */
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs>${gold}${face}</defs>
  <rect width="512" height="512" fill="url(#f)"/>
  <g transform="translate(64 124) scale(2.4)">
    ${wheat}
    <path d="M68.5 50V15.5L74 8.5h12l5.5 7V50Z" fill="none" stroke="url(#g)" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M72 48.2V16.8L75.8 12h8.4l3.8 4.8v31.4Z" fill="url(#g)"/>
    <rect x="64" y="50" width="32" height="3.4" rx=".6" fill="url(#g)"/>
    <path d="M22 57.2H138" stroke="#d2b06a" stroke-width="1.5" stroke-linecap="round"/>
  </g>
  <text x="256" y="352" text-anchor="middle" font-family="Palatino Linotype, Georgia, serif" font-weight="700" font-size="54" letter-spacing="9" fill="url(#g)">ONIȘA</text>
</svg>`;
}

function ico(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  const dir = Buffer.alloc(16 * images.length);
  let offset = 6 + dir.length;
  images.forEach(({ size, buf }, i) => {
    const o = i * 16;
    dir.writeUInt8(size >= 256 ? 0 : size, o);
    dir.writeUInt8(size >= 256 ? 0 : size, o + 1);
    dir.writeUInt16LE(1, o + 4);
    dir.writeUInt16LE(32, o + 6);
    dir.writeUInt32LE(buf.length, o + 8);
    dir.writeUInt32LE(offset, o + 12);
    offset += buf.length;
  });
  return Buffer.concat([header, dir, ...images.map((i) => i.buf)]);
}

const png = (svg, size) => sharp(Buffer.from(svg), { density: 384 }).resize(size, size).png({ compressionLevel: 9 }).toBuffer();

await mkdir(path.join(root, "public"), { recursive: true });

await writeFile(path.join(root, "app", "icon.svg"), smallSvg());
const small = await Promise.all([16, 32, 48].map(async (size) => ({ size, buf: await png(smallSvg(), size) })));
await writeFile(path.join(root, "app", "favicon.ico"), ico(small));
await writeFile(path.join(root, "app", "apple-icon.png"), await png(largeSvg(), 180));
await writeFile(path.join(root, "public", "icon-192.png"), await png(largeSvg(), 192));
await writeFile(path.join(root, "public", "icon-512.png"), await png(largeSvg(), 512));

console.log("icons: app/icon.svg, app/favicon.ico, app/apple-icon.png, public/icon-192.png, public/icon-512.png");
