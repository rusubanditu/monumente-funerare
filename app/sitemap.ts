import type { MetadataRoute } from "next";
import { categories, categoryPath, featuredKeys, heroKey, photos, photosOf } from "@/lib/catalog";
import { largestJpeg } from "@/lib/media";
import { absUrl } from "@/lib/site";

export const dynamic = "force-static";

/* Bump when content changes meaningfully (Google uses lastmod only when it is honest). */
const updated = new Date("2026-12-10");

const img = (keys: string[]) => keys.map((k) => absUrl(largestJpeg(k)));

/** Sitemap with image entries: model photos are what people search for in Google Images. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absUrl("/"), lastModified: updated, changeFrequency: "monthly", priority: 1, images: img([heroKey, ...featuredKeys]) },
    ...categories.map((c) => ({
      url: absUrl(categoryPath(c.slug)),
      lastModified: updated,
      changeFrequency: "monthly" as const,
      priority: 0.9,
      images: img(photosOf(c.slug).map((p) => p.key)),
    })),
    { url: absUrl("/monumente/"), lastModified: updated, changeFrequency: "monthly", priority: 0.8, images: img(photos.map((p) => p.key)) },
    { url: absUrl("/garantie-30-ani/"), lastModified: updated, changeFrequency: "yearly", priority: 0.8 },
    { url: absUrl("/ghid-monument-funerar/"), lastModified: updated, changeFrequency: "yearly", priority: 0.7 },
    { url: absUrl("/contact/"), lastModified: updated, changeFrequency: "yearly", priority: 0.7 },
    { url: absUrl("/confidentialitate/"), lastModified: updated, changeFrequency: "yearly", priority: 0.2 },
  ];
}
