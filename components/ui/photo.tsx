import type { PhotoSource } from "@/lib/media";

export function srcSet(src: PhotoSource, ext: "avif" | "jpg") {
  return src.widths.map((w) => `/photos/${src.key}-${w}.${ext} ${w}w`).join(", ");
}

/**
 * Responsive photo: AVIF first, progressive JPEG fallback, every width the
 * pipeline produced, explicit width/height (no layout shift) and a blurred
 * placeholder painted underneath until the real image decodes.
 *
 * Rendered with `display: contents` on <picture>, so the <img> fills its
 * frame directly. `priority` is for the one image that is the LCP.
 */
export function Photo({
  src,
  alt,
  sizes,
  focus = "50% 50%",
  priority = false,
  fit = "cover",
  className = "",
}: {
  src: PhotoSource;
  alt: string;
  sizes: string;
  focus?: string;
  priority?: boolean;
  fit?: "cover" | "contain";
  className?: string;
}) {
  const fallback = src.widths.find((w) => w >= 800) ?? src.widths[src.widths.length - 1];
  return (
    <picture className="contents">
      <source type="image/avif" srcSet={srcSet(src, "avif")} sizes={sizes} />
      <img
        src={`/photos/${src.key}-${fallback}.jpg`}
        srcSet={srcSet(src, "jpg")}
        sizes={sizes}
        width={src.w}
        height={src.h}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        className={`ph ${className}`}
        style={{
          objectFit: fit,
          objectPosition: focus,
          backgroundImage: fit === "cover" && src.placeholder ? src.placeholder : undefined,
          backgroundPosition: focus,
          backgroundColor: fit === "cover" ? src.color : undefined,
        }}
      />
    </picture>
  );
}
