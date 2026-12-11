import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/lib/services";

/** The four services beyond the catalogue, as plain text cards (no photos: this band costs nothing to load). */
export function ServicesBand({ className = "" }: { className?: string }) {
  return (
    <section className={`section-tight stone-2 ${className}`} aria-labelledby="servicii-title">
      <div className="wrap">
        <SectionHeading id="servicii-title" eyebrow="Și în afară de monumente" title="Cavouri, plăci, scris în cimitir, demolări" />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-reveal-group>
          {services.map((s) => (
            <li key={s.id}>
              <Link href={`/servicii/#${s.id}`} className="card group flex h-full flex-col gap-2 p-6 transition-colors hover:border-granite-900">
                <h3 className="t-h3 !text-[1.25rem] transition-colors group-hover:text-gold-4">{s.name}</h3>
                <p className="text-muted">{s.lede}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-3 font-semibold text-ink">
                  Detalii <ArrowRightIcon className="size-4" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
