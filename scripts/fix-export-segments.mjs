/**
 * Works around a Next.js static-export bug that only shows up when building
 * on Windows.
 *
 * The client router prefetches each page segment from a flat file such as
 *   /monumente/__next.monumente.__PAGE__.txt
 * but on Windows `next build` keeps a backslash in the segment path and writes
 *   /monumente/__next.monumente/__PAGE__.txt   (a folder instead of a dot)
 * so every prefetch of a nested page answers 404 and navigation loses its
 * instant transitions.
 *
 * This moves every file found under an `__next.*` folder back to the flat
 * name the router asks for. Builds on Linux or macOS have no such folders, so
 * there it does nothing. Runs automatically after `npm run build` (postbuild).
 */
import { existsSync, readdirSync, renameSync, rmSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "out");
if (!existsSync(root)) process.exit(0);

function filesUnder(dir, prefix = []) {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    return statSync(full).isDirectory() ? filesUnder(full, [...prefix, name]) : [{ full, parts: [...prefix, name] }];
  });
}

let moved = 0;

function visit(dir) {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (!statSync(full).isDirectory()) continue;
    if (name.startsWith("__next.")) {
      for (const file of filesUnder(full)) {
        const flat = path.join(dir, [name, ...file.parts].join("."));
        renameSync(file.full, flat);
        moved++;
      }
      rmSync(full, { recursive: true, force: true });
    } else {
      visit(full);
    }
  }
}

visit(root);
if (moved) console.log(`fix-export-segments: flattened ${moved} prefetch file(s) (Windows build).`);
