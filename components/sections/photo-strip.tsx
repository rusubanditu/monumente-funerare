import { Photo } from "@/components/ui/photo";
import { media } from "@/lib/media";

export type StripPhoto = { key: string; alt: string; caption?: string; label?: string; focus?: string };

/**
 * A row of photos that scrolls sideways (snap) instead of growing the page:
 * long sets such as a 13-photo project stay one screen tall on a phone, and
 * only the photos that come into view are downloaded (native lazy loading).
 * `sizes` asks for ~2/3 of the real width: on a 3x phone that fetches the 640
 * rung instead of the 1200 (a third of the bytes) and still looks sharp.
 * No JavaScript: tapping a photo opens the 1200 px JPEG in the browser's own
 * viewer, where pinch-zoom works everywhere.
 */
export function PhotoStrip({ items, label, eager = 0 }: { items: StripPhoto[]; label: string; eager?: number }) {
  return (
    <ul
      aria-label={label}
      className="-mx-[var(--gutter)] flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-4 overflow-x-auto overscroll-x-contain px-[var(--gutter)] pb-4 [scrollbar-width:thin]"
    >
      {items.map((p, i) => {
        const src = media(p.key);
        const big = src.widths.find((w) => w >= 1200) ?? src.widths[src.widths.length - 1];
        return (
          <li key={p.key} className="w-[72vw] max-w-[22rem] shrink-0 snap-start sm:w-[16rem]">
            <a href={`/photos/${p.key}-${big}.jpg`} className="group block rounded-[var(--radius)]" aria-label={`${p.alt} (fotografie mare)`}>
              <figure>
                <div className="frame aspect-[3/4] shadow-[0_24px_40px_-32px_rgb(40_30_20/0.7)]">
                  <Photo
                    src={{ ...src, placeholder: "" }}
                    alt={p.alt}
                    focus={p.focus}
                    priority={i < eager}
                    sizes="(min-width: 640px) 11rem, 48vw"
                    className="transition-transform duration-700 ease-[var(--ease)] group-hover:scale-[1.03]"
                  />
                  {p.label ? <span className="code-tag absolute bottom-3 left-3 z-[3]">{p.label}</span> : null}
                </div>
                {p.caption ? <figcaption className="mt-3 t-small text-muted">{p.caption}</figcaption> : null}
              </figure>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
