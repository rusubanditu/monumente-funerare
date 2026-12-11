import type { Metadata } from "next";
import { Gallery } from "@/components/gallery/gallery";
import { HonestPrice } from "@/components/home/honest-price";
import { Hero } from "@/components/home/hero";
import { Inscriptions } from "@/components/home/inscriptions";
import { PrePlan } from "@/components/home/pre-plan";
import { Process } from "@/components/home/process";
import { Reviews } from "@/components/home/reviews";
import { TrustBar } from "@/components/home/trust-bar";
import { CategoryCards } from "@/components/sections/category-cards";
import { ContactCta } from "@/components/sections/contact-cta";
import { CallButton, LinkButton } from "@/components/ui/cta";
import { FaqList } from "@/components/ui/faq-list";
import { Ornament } from "@/components/ui/ornament";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServicesBand } from "@/components/sections/services-band";
import { featuredKeys, photo, photos } from "@/lib/catalog";
import { homeFaq } from "@/lib/faq";
import { galleryItems } from "@/lib/gallery";
import { pageMetadata, siteDescription } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: `Monumente funerare din granit, Baia Mare | Garanție ${site.warrantyYears} de ani`,
  description: siteDescription,
  absoluteTitle: true,
});

export default function HomePage() {
  const featured = galleryItems(featuredKeys.map(photo));

  return (
    <>
      <Hero />
      <TrustBar />

      <section className="section stone" aria-labelledby="modele-title">
        <div className="wrap">
          <SectionHeading
            id="modele-title"
            eyebrow="Modele"
            title={
              <>
                Patru feluri de a păstra <span className="italic-accent t-gold-deep">o amintire.</span>
              </>
            }
            lead="Alegeți tipul de monument. Fiecare fotografie e o lucrare făcută și montată de noi, cu un cod pe care ni-l puteți spune la telefon."
          />
          <CategoryCards className="mt-14" />
        </div>
      </section>

      <ServicesBand />

      <HonestPrice />

      <section className="section stone" aria-labelledby="lucrari-title">
        <div className="wrap">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              id="lucrari-title"
              eyebrow="Lucrări recente"
              title={
                <>
                  Câteva dintre monumentele <span className="italic-accent t-gold-deep">montate de noi.</span>
                </>
              }
              lead="Apăsați pe oricare ca să-l vedeți mare. Codul din colțul fotografiei e tot ce trebuie să ne spuneți la telefon."
            />
            <div className="shrink-0" data-reveal>
              <LinkButton href="/monumente/">Toate cele {photos.length} de modele</LinkButton>
            </div>
          </div>
          <div className="mt-12">
            <Gallery items={featured} showCategory />
          </div>
        </div>
      </section>

      <Inscriptions />
      <PrePlan />
      <Process />
      <Reviews />

      <section className="section stone" aria-labelledby="intrebari-title">
        <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)] lg:self-start">
            <SectionHeading id="intrebari-title" eyebrow="Întrebări" title="Ce ne întreabă oamenii cel mai des" />
            <p className="t-lead t-muted mt-6" data-reveal>
              Nu ați găsit răspunsul? E mai simplu la telefon.
            </p>
            <div className="mt-7" data-reveal>
              <CallButton />
            </div>
          </div>
          <FaqList items={homeFaq} firstOpen />
        </div>
        <Ornament className="mt-20" />
      </section>

      <ContactCta />
    </>
  );
}
