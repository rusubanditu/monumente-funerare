import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/icons";
import { Photo } from "@/components/ui/photo";
import { type CategorySlug, categories, categoryPath, photo, photosOf } from "@/lib/catalog";
import { media } from "@/lib/media";

/** The four kinds of monument as tall arched cards, shaped like the steles themselves. */
export function CategoryCards({ exclude, className = "" }: { exclude?: CategorySlug; className?: string }) {
  const list = categories.filter((c) => c.slug !== exclude);
  return (
    <ul className={`grid gap-x-6 gap-y-12 sm:grid-cols-2 ${list.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"} ${className}`} data-reveal-group>
      {list.map((c) => {
        const cover = photo(c.cover);
        return (
          <li key={c.slug}>
            <Link href={categoryPath(c.slug)} className="group block rounded-[var(--radius)]">
              <div className="frame arch sheen sheen-hover aspect-[3/4] shadow-[0_30px_50px_-36px_rgb(40_30_20/0.7)]">
                <Photo
                  src={media(c.cover)}
                  alt={cover.alt}
                  focus={cover.focus}
                  sizes="(min-width: 1024px) 24vw, (min-width: 640px) 45vw, 92vw"
                  className="transition-transform duration-[1.2s] ease-[var(--ease)] group-hover:scale-[1.045]"
                />
                <span className="absolute inset-x-0 bottom-0 z-[2] h-2/5 bg-gradient-to-t from-black/60 to-transparent" />
                <span className="code-tag absolute bottom-4 left-4 z-[3]">{photosOf(c.slug).length} modele</span>
              </div>
              <div className="mt-5 flex items-center justify-between gap-3">
                <h3 className="t-h3 transition-colors group-hover:text-gold-4">{c.name}</h3>
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-line transition-all duration-500 group-hover:border-granite-900 group-hover:bg-granite-900 group-hover:text-gold-2">
                  <ArrowRightIcon className="size-5" />
                </span>
              </div>
              <p className="mt-2 text-muted">{c.lede}</p>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
