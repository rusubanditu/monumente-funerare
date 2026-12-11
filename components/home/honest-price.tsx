import { CompareTable } from "@/components/sections/compare-table";
import { WarrantyTimeline } from "@/components/sections/warranty-timeline";
import { CallButton, LinkButton } from "@/components/ui/cta";

/**
 * The heart of the site: why the lowest price is not the cheapest offer.
 * Written to inform, not to accuse: it names what a cheaper offer usually
 * leaves out and what an unwritten warranty is worth, never who is at fault.
 */
export function HonestPrice() {
  return (
    <section id="pret-corect" className="section granite on-dark" aria-labelledby="price-title">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <div>
            <p className="eyebrow" data-reveal>
              Prețul corect
            </p>
            <h2 id="price-title" className="t-h2 mt-4" data-lines>
              Cel mai ieftin monument este cel pe care <span className="italic-accent t-gold">nu-l faceți de două ori.</span>
            </h2>
            <p className="mt-7 max-w-lg border-l-2 border-gold-3/60 pl-5 font-display text-[1.5rem] leading-snug text-gold-1 italic" data-reveal>
              Știm: nu e cea mai veselă cumpărătură. Tocmai de aceea merită făcută o singură dată, și ca lumea.
            </p>
          </div>
          <div className="t-lead grid content-start gap-5 text-on-dark-2" data-reveal-group>
            <p>
              Prețurile noastre sunt de producător: piatra o tăiem, o gravăm și o montăm noi, fără intermediari. Și totuși, la poarta
              cimitirului se găsește uneori cineva care vă promite „același monument, mai ieftin”. Uneori, chiar cu piatră cumpărată de la noi.
            </p>
            <p>
              Nu spunem că oricine vă abordează la cimitir este neserios. Spunem doar că diferența de câteva sute de lei trebuie să vină de
              undeva: dintr-o fundație turnată în grabă, dintr-o placă mai subțire, din litere vopsite în loc de gravate.
            </p>
            <p className="text-on-dark">
              Și că o garanție nescrisă <span className="text-gold-1">nu este o garanție</span>.
            </p>
          </div>
        </div>

        <CompareTable className="mt-16" />

        <div className="mt-24">
          <WarrantyTimeline />
        </div>

        <div className="mt-14 flex flex-col items-center gap-3 sm:flex-row sm:justify-center" data-reveal>
          <LinkButton href="/garantie-30-ani/" tone="gold" size="lg">
            Ce acoperă garanția
          </LinkButton>
          <CallButton tone="outline-dark" size="lg" label="Întrebați-ne" />
        </div>
      </div>
    </section>
  );
}
