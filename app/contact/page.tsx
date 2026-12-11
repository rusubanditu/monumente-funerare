import type { Metadata } from "next";
import { RequestBuilder } from "@/components/contact/request-builder";
import { MapFacade } from "@/components/sections/map-facade";
import { PageHeader } from "@/components/sections/page-header";
import { FaqList } from "@/components/ui/faq-list";
import { DirectionsIcon, FacebookIcon, MapPinIcon, MessageIcon, PhoneIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { PhotoStrip } from "@/components/sections/photo-strip";
import { showroomPhoto, showroomYard } from "@/lib/catalog";
import { homeFaq } from "@/lib/faq";
import { media } from "@/lib/media";
import { pageMetadata } from "@/lib/seo";
import { directionsUrl, mapsUrl, messageHref, messageLabel, site, telHref } from "@/lib/site";

const path = "/contact/";

export const metadata: Metadata = pageMetadata({
  path,
  title: "Contact și showroom în Recea, lângă Baia Mare",
  description: `Sunați la ${site.phoneDisplay}, scrieți-ne pe ${site.whatsapp ? "WhatsApp" : "SMS"} sau veniți la showroom: ${site.address.street}, ${site.address.locality}, lângă Baia Mare. Cereți o ofertă într-un minut.`,
  image: "/og/contact.jpg",
});

const visitFaq = homeFaq.filter((f) => /showroom|viu|Recea|zone|Lucrați doar/i.test(f.q + f.a)).slice(0, 2);

export default function ContactPage() {
  const ways = [
    {
      Icon: PhoneIcon,
      title: "Sunați-ne",
      text: "Cel mai simplu. Vă spunem pe loc ce se poate face și cât costă.",
      action: (
        <a href={telHref} className="btn btn-gold btn-lg btn-block" data-cta="call">
          <PhoneIcon />
          <span className="tabular-nums">{site.phoneDisplay}</span>
        </a>
      ),
    },
    {
      Icon: MessageIcon,
      title: `Scrieți-ne pe ${messageLabel}`,
      text: "Ne puteți trimite și fotografii: locul de veci, un model văzut, poza pentru portret.",
      action: (
        <a
          href={messageHref("Bună ziua! Aș dori informații despre un monument funerar.")}
          target={site.whatsapp ? "_blank" : undefined}
          rel={site.whatsapp ? "noopener noreferrer" : undefined}
          className="btn btn-outline-dark btn-lg btn-block"
          data-cta="message"
        >
          <MessageIcon />
          <span>Deschideți {messageLabel}</span>
        </a>
      ),
    },
    {
      Icon: MapPinIcon,
      title: "Veniți la showroom",
      text: `${site.address.street}, ${site.address.postalCode} ${site.address.locality}. Vă rugăm să sunați înainte, ca să vă putem primi cum se cuvine.`,
      action: (
        <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark btn-lg btn-block">
          <DirectionsIcon />
          <span>Indicații rutiere</span>
        </a>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        tone="dark"
        crumbs={[
          { name: "Acasă", path: "/" },
          { name: "Contact", path },
        ]}
        eyebrow="Contact și showroom"
        title={["Vorbim", { text: "fără grabă.", className: "italic-accent t-gold" }]}
        lead="La telefon, pe mesaj sau la showroom, în Recea, lângă Baia Mare. Ne spuneți ce v-ați dori, iar noi vă spunem sincer ce se poate face și cât costă."
      >
        {/* Three columns only when each card has room for the full phone number, whatever the text size. */}
        <div className="@container">
          <ul className="grid gap-4 @min-[52rem]:grid-cols-3" aria-label="Cum ne contactați">
            {ways.map(({ Icon, title, text, action }) => (
              <li key={title} className="card-dark flex flex-col p-6">
                <span className="inline-flex size-11 items-center justify-center rounded-full bg-white/5 text-gold-2 ring-1 ring-white/10">
                  <Icon className="size-5" />
                </span>
                <h2 className="t-h4 mt-4 text-on-dark">{title}</h2>
                <p className="mt-1.5 mb-6 text-on-dark-2">{text}</p>
                <div className="mt-auto">{action}</div>
              </li>
            ))}
          </ul>
        </div>
      </PageHeader>

      <section id="oferta" className="section stone scroll-mt-24" aria-labelledby="oferta-title">
        <div className="wrap">
          <SectionHeading
            id="oferta-title"
            eyebrow="Cereți o ofertă"
            title={
              <>
                Șapte întrebări scurte, <span className="italic-accent t-gold-deep">un mesaj gata scris.</span>
              </>
            }
            lead="Alegeți ce știți deja; restul îl lămurim împreună. La final trimiteți mesajul de pe telefonul dumneavoastră, cu o singură apăsare."
          />
          <div className="mt-12">
            <RequestBuilder />
          </div>
        </div>
      </section>

      <section className="section stone-2" aria-labelledby="showroom-title">
        <div className="wrap grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div data-reveal>
            <MapFacade photo={media(showroomPhoto.key)} alt={showroomPhoto.alt} />
          </div>
          <div>
            <SectionHeading id="showroom-title" eyebrow="Showroom" title="Ne găsiți în Recea, lângă Baia Mare" />
            <address className="t-lead mt-7 grid gap-4 not-italic text-ink-2" data-reveal-group>
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-gold-4">
                <MapPinIcon className="mt-1 size-6 shrink-0 text-gold-4" />
                <span>
                  {site.address.street}
                  <br />
                  {site.address.postalCode} {site.address.locality}, județul {site.address.region}
                </span>
              </a>
              <a href={telHref} className="flex items-center gap-3 font-bold text-ink hover:text-gold-4" data-cta="call">
                <PhoneIcon className="size-6 shrink-0 text-gold-4" />
                <span className="tabular-nums">{site.phoneDisplay}</span>
              </a>
              <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-gold-4">
                <FacebookIcon className="size-6 shrink-0 text-gold-4" />
                <span>Pagina noastră de Facebook</span>
              </a>
            </address>
            <p className="mt-7 rounded-[12px] border border-line bg-white/60 p-5 text-ink-2" data-reveal>
              <strong className="text-ink">Înainte să veniți:</strong> sunați-ne și stabilim împreună o oră potrivită, ca să fim cu siguranță la
              showroom și să avem timp pentru dumneavoastră.
            </p>
            {visitFaq.length ? (
              <div className="mt-10">
                <FaqList items={visitFaq} schema={false} />
              </div>
            ) : null}
          </div>
        </div>
        <div className="wrap mt-16">
          <h3 className="t-h3">Curtea de expoziție</h3>
          <p className="mt-2 mb-6 max-w-3xl text-muted">
            Modelele de afară se pot vedea și atinge înainte să alegeți. Glisați spre stânga pentru toate cele {showroomYard.length} fotografii.
          </p>
          <PhotoStrip label="Curtea de expoziție din Recea" items={showroomYard.map((p) => ({ key: p.key, alt: p.alt }))} />
        </div>
      </section>
    </>
  );
}
