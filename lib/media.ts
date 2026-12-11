import manifest from "@/lib/photos.json";

/**
 * Encoded photo data (from `npm run images`): intrinsic size, available
 * widths, blurred placeholder and dominant colour. Read on the server only;
 * client components receive what they need as props, so the manifest never
 * ships in a JavaScript bundle.
 */
export type PhotoSource = {
  key: string;
  w: number;
  h: number;
  widths: number[];
  color: string;
  placeholder: string;
};

type Entry = Omit<PhotoSource, "key">;
const data = manifest as Record<string, Entry>;

export function media(key: string): PhotoSource {
  const entry = data[key];
  if (!entry) throw new Error(`Photo "${key}" is not encoded yet: run npm run images`);
  return { key, ...entry };
}

/** Largest encoded JPEG: for Open Graph, JSON-LD and the image sitemap. */
export function largestJpeg(key: string) {
  const entry = media(key);
  return `/photos/${key}-${entry.widths[entry.widths.length - 1]}.jpg`;
}
