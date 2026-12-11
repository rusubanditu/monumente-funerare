/**
 * Serves the static build in /out the way a static host would:
 *   /contact      -> 308 to /contact/ (the site uses trailing slashes)
 *   /contact/     -> out/contact/index.html
 *   anything else -> the file, or out/404.html with status 404
 *
 * No dependencies, nothing downloaded. Local preview only, not a production server.
 *
 * Run: npm run build && npm start   (then open http://localhost:4173)
 */
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "out");
const port = Number(process.env.PORT) || 4173;

if (!existsSync(root)) {
  console.error("No /out folder: run npm run build first.");
  process.exit(1);
}

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
};

const isFile = (p) => existsSync(p) && statSync(p).isFile();

/** Maps a URL path to a file inside /out, or null. Never leaves /out. */
function resolveFile(pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  const file = path.resolve(root, `.${path.posix.normalize(decoded)}`);
  if (file !== root && !file.startsWith(root + path.sep)) return null;
  if (decoded.endsWith("/")) return isFile(path.join(file, "index.html")) ? path.join(file, "index.html") : null;
  return isFile(file) ? file : null;
}

function send(res, file, status = 200) {
  const ext = path.extname(file).toLowerCase();
  const immutable = file.includes(`${path.sep}_next${path.sep}static${path.sep}`);
  res.writeHead(status, {
    "Content-Type": types[ext] ?? "application/octet-stream",
    "Cache-Control": immutable ? "public, max-age=31536000, immutable" : "no-cache",
    "X-Content-Type-Options": "nosniff",
  });
  createReadStream(file).pipe(res);
}

createServer((req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  const { pathname } = url;

  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }

  /* Folder URLs without the trailing slash, like a static host configured with trailingSlash. */
  if (!pathname.endsWith("/") && !path.posix.extname(pathname) && resolveFile(`${pathname}/`)) {
    res.writeHead(308, { Location: `${pathname}/${url.search}` }).end();
    return;
  }

  const file = resolveFile(pathname);
  if (file) return send(res, file);
  const notFound = path.join(root, "404.html");
  if (isFile(notFound)) return send(res, notFound, 404);
  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("Not found");
}).listen(port, () => {
  console.log(`Serving /out at http://localhost:${port}`);
});
