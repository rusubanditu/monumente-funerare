import type { NextConfig } from "next";

/*
 * Static export: `npm run build` writes a complete site to /out that any host
 * can serve (Vercel, Netlify, cPanel/Apache, Nginx). Photos are pre-encoded by
 * scripts/optimize-images.mjs (AVIF + progressive JPEG, several widths), so no image
 * server is needed. trailingSlash gives /contact/index.html, which plain
 * hosting serves without rewrite rules.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
