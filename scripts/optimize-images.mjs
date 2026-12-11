/**
 * Responsive image pipeline.
 *
 * Reads the original photos from assets/photos/<category>/<name>.(jpg|png) and
 * writes, for every photo, AVIF + JPEG at several widths into
 * public/photos/<category>/<name>-<width>.<ext>. It also writes
 * lib/photos.json: intrinsic size, available widths, a blurred placeholder and
 * the dominant colour, which <Photo> uses to reserve space (no layout shift)
 * and paint something calm while the real image loads on slow phones.
 *
 * Re-running is cheap: a variant is only re-encoded when its source changed.
 *   npm run images          (add --force to rebuild everything)
 */
import { createHash } from "node:crypto";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "assets", "photos");
const OUT = path.join(ROOT, "public", "photos");
const MANIFEST = path.join(ROOT, "lib", "photos.json");
const FORCE = process.argv.includes("--force");

/* Breakpoints the layouts actually ask for (cards ~400-600 CSS px at 2-3x DPR, lightbox up to 1600). 640 exists for phones: a 3x grid thumbnail needs ~550 px and would otherwise pull the 800. */
const WIDTHS = [480, 640, 800, 1200, 1600];
/*
 * AVIF for every current browser, progressive mozjpeg for the rest (older
 * iPhones). WebP was measured and dropped: on granite speckle, gravel and
 * foliage it came out larger than mozjpeg at the same visual quality.
 */
const FORMATS = {
  avif: (img) => img.avif({ quality: 50, effort: 5 }),
  jpg: (img) => img.jpeg({ quality: 74, mozjpeg: true, progressive: true }),
};

sharp.concurrency(Math.max(1, Math.floor(os.cpus().length / 2)));

async function listSources() {
  const out = [];
  for (const dir of await fs.readdir(SRC, { withFileTypes: true })) {
    if (!dir.isDirectory()) continue;
    for (const file of await fs.readdir(path.join(SRC, dir.name))) {
      if (!/\.(jpe?g|png)$/i.test(file)) continue;
      out.push({ category: dir.name, file, key: `${dir.name}/${file.replace(/\.(jpe?g|png)$/i, "")}` });
    }
  }
  return out.sort((a, b) => a.key.localeCompare(b.key));
}

async function isFresh(target, sourceMtime) {
  if (FORCE) return false;
  try {
    const stat = await fs.stat(target);
    return stat.mtimeMs >= sourceMtime;
  } catch {
    return false;
  }
}

/** Gaussian-blurred SVG wrapper around a tiny WebP: the same trick next/image uses for "blur". */
function blurSvg(base64, w, h) {
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${w} ${h}'>` +
    `<filter id='b' color-interpolation-filters='sRGB'><feGaussianBlur stdDeviation='${Math.max(1, Math.round(Math.min(w, h) / 16))}'/>` +
    `<feComponentTransfer><feFuncA type='discrete' tableValues='1 1'/></feComponentTransfer></filter>` +
    `<image filter='url(#b)' x='0' y='0' width='100%' height='100%' preserveAspectRatio='none' href='data:image/webp;base64,${base64}'/></svg>`;
  return `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}")`;
}

async function processOne(src, previous) {
  const input = path.join(SRC, src.category, src.file);
  const { mtimeMs } = await fs.stat(input);
  const base = sharp(input, { failOn: "none" }).rotate().flatten({ background: "#ffffff" }).toColourspace("srgb");
  const meta = await base.clone().metadata();
  const w = meta.autoOrient?.width ?? meta.width;
  const h = meta.autoOrient?.height ?? meta.height;

  const widths = WIDTHS.filter((x) => x < w);
  const top = Math.min(w, WIDTHS[WIDTHS.length - 1]);
  if (!widths.includes(top)) widths.push(top);

  await fs.mkdir(path.join(OUT, src.category), { recursive: true });
  let encoded = 0;
  let bytes = 0;
  for (const width of widths) {
    const resized = base.clone().resize({ width, withoutEnlargement: true, kernel: "lanczos3" });
    /* Downscaling softens engraved letters; a light unsharp mask brings the inscriptions back. */
    const sharpened = width < w ? resized.sharpen({ sigma: 0.55, m1: 0.6, m2: 2 }) : resized;
    for (const [ext, encode] of Object.entries(FORMATS)) {
      const target = path.join(OUT, `${src.key}-${width}.${ext}`);
      if (!(await isFresh(target, mtimeMs))) {
        await encode(sharpened.clone()).toFile(target);
        encoded++;
      }
      bytes += (await fs.stat(target)).size;
    }
  }

  let placeholder = previous?.placeholder;
  let color = previous?.color;
  if (!placeholder || !color || encoded > 0) {
    const tiny = await base.clone().resize({ width: 16 }).webp({ quality: 40 }).toBuffer();
    const tinyMeta = await sharp(tiny).metadata();
    placeholder = blurSvg(tiny.toString("base64"), tinyMeta.width, tinyMeta.height);
    const { dominant } = await base.clone().stats();
    color = `#${[dominant.r, dominant.g, dominant.b].map((c) => c.toString(16).padStart(2, "0")).join("")}`;
  }

  return { key: src.key, entry: { w, h, widths, color, placeholder }, encoded, bytes };
}

async function main() {
  const started = Date.now();
  const sources = await listSources();
  let previous = {};
  try {
    previous = JSON.parse(await fs.readFile(MANIFEST, "utf8"));
  } catch {
    /* first run */
  }

  const manifest = {};
  let totalEncoded = 0;
  let totalBytes = 0;
  const queue = [...sources];
  const workers = Array.from({ length: 3 }, async () => {
    while (queue.length) {
      const src = queue.shift();
      const result = await processOne(src, previous[src.key]);
      manifest[result.key] = result.entry;
      totalEncoded += result.encoded;
      totalBytes += result.bytes;
      process.stdout.write(`${result.encoded ? "+" : "="} ${result.key} (${result.entry.widths.join("/")})\n`);
    }
  });
  await Promise.all(workers);

  /* Remove variants nothing points to any more (old formats, renamed or deleted photos). */
  const expected = new Set(
    Object.entries(manifest).flatMap(([key, entry]) =>
      entry.widths.flatMap((w) => Object.keys(FORMATS).map((ext) => path.join(OUT, `${key}-${w}.${ext}`))),
    ),
  );
  let removed = 0;
  for (const dir of await fs.readdir(OUT, { withFileTypes: true })) {
    if (!dir.isDirectory()) continue;
    for (const file of await fs.readdir(path.join(OUT, dir.name))) {
      const full = path.join(OUT, dir.name, file);
      if (!expected.has(full)) {
        await fs.rm(full);
        removed++;
      }
    }
  }
  if (removed) console.log(`removed ${removed} stale files`);

  const sorted = Object.fromEntries(Object.keys(manifest).sort().map((k) => [k, manifest[k]]));
  const json = `${JSON.stringify(sorted, null, 2)}\n`;
  const hash = createHash("sha1").update(json).digest("hex").slice(0, 8);
  await fs.writeFile(MANIFEST, json);
  console.log(
    `\n${sources.length} photos, ${totalEncoded} files encoded, ${(totalBytes / 1024 / 1024).toFixed(1)} MB in public/photos, manifest ${hash}, ${((Date.now() - started) / 1000).toFixed(1)}s`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
