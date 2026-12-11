import { MapFacade } from "@/components/sections/map-facade";
import { CallButton, MessageButton } from "@/components/ui/cta";
import { showroomPhoto } from "@/lib/catalog";
import { media } from "@/lib/media";
import { site, telHref } from "@/lib/site";

/** The closing block of every page: the number, big; a message; the showroom and how to get there. */
export function ContactCta({
  title = "Vorbim la telefon. Fără obligații, fără grabă.",
  lead = "Ne spuneți ce v-ați dori, iar noi vă spunem sincer ce se poate face și cât costă, cu montaj cu tot.",
  message = "Bună ziua! Aș dori informații despre un monument funerar.",
}: {
  title?: string;
  lead?: string;
  message?: string;
}) {
  return (
    <section className="section granite on-dark" aria-labelledby="contact-cta-title">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div>
          <p className="eyebrow" data-reveal>
            Contact
          </p>
          <h2 id="contact-cta-title" className="t-h2 mt-4" data-lines>
            {title}
          </h2>
          <p className="t-lead mt-6 max-w-xl text-on-dark-2" data-reveal>
            {lead}
          </p>
          <a
            href={telHref}
            className="mt-9 inline-block font-display text-[clamp(2.6rem,7vw,4.2rem)] leading-none font-semibold tabular-nums"
            data-cta="call"
            data-reveal
          >
            <span className="t-gold">{site.phoneDisplay}</span>
          </a>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap" data-reveal>
            <CallButton tone="gold" size="lg" label="Sunați acum" showNumber={false} />
            <MessageButton tone="outline-dark" size="lg" text={message} />
          </div>
        </div>
        <div data-reveal>
          <MapFacade photo={media(showroomPhoto.key)} alt={showroomPhoto.alt} />
        </div>
      </div>
    </section>
  );
}
