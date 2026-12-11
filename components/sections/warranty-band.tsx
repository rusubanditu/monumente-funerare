import { Seal } from "@/components/brand/seal";
import { LinkButton } from "@/components/ui/cta";
import { site } from "@/lib/site";

/** Short warranty reminder between a gallery and the FAQ: the seal, one promise, one link. */
export function WarrantyBand({ id = "band-seal" }: { id?: string }) {
  return (
    <section className="section-tight granite on-dark" aria-labelledby={`${id}-title`}>
      <div className="wrap grid items-center gap-8 md:grid-cols-[auto_1fr] lg:grid-cols-[auto_1fr_auto] lg:gap-12">
        <div className="w-32 sm:w-40" data-reveal>
          <Seal id={id} />
        </div>
        <div data-reveal>
          <h2 id={`${id}-title`} className="t-h3">
            Tot ce montăm vine cu garanție scrisă pe {site.warrantyYears} de ani.
          </h2>
          <p className="mt-3 max-w-2xl text-on-dark-2">
            Dacă, din vina execuției sau a montajului, monumentul se lasă, se înclină sau se fisurează, venim și îl reparăm pe cheltuiala
            noastră. Fără „vedem atunci”.
          </p>
        </div>
        <div className="md:col-span-2 lg:col-span-1" data-reveal>
          <LinkButton href="/garantie-30-ani/" tone="gold">
            Detalii despre garanție
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
