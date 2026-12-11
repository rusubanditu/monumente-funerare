import type { Metadata } from "next";
import { Gallery } from "@/components/gallery/gallery";
import { ContactCta } from "@/components/sections/contact-cta";
import { PageHeader } from "@/components/sections/page-header";
import { WarrantyBand } from "@/components/sections/warranty-band";
import { JsonLd } from "@/components/seo/json-ld";
import { photos } from "@/lib/catalog";
import { galleryFilters, galleryItems } from "@/lib/gallery";
import { galleryLd, pageMetadata } from "@/lib/seo";

const path = "/monumente/";
const title = "Modele de monumente funerare din granit";
const description = `${photos.length} de lucrări reale: monumente și morminte din granit, simple sau duble,, lucrate și montate de noi lângă Baia Mare. Fiecare are un cod: spuneți-l la telefon.`;

export const metadata: Metadata = pageMetadata({ path, title: `${title} – ${photos.length} de lucrări`, description, image: "/og/monumente.jpg" });

export default function ModelsPage() {
  return (
    <>
      <JsonLd data={galleryLd({ path, name: title, description, items: photos })} />

      <PageHeader
        crumbs={[
          { name: "Acasă", path: "/" },
          { name: "Modele", path },
        ]}
        eyebrow={`Galerie · ${photos.length} de lucrări`}
        title={["Modele de monumente", { text: "funerare", className: "italic-accent t-gold-deep" }]}
        lead="Fiecare fotografie de aici e un monument real, făcut și montat de noi. Alegeți tipul, apăsați pe o fotografie ca s-o vedeți mare și spuneți-ne codul ei la telefon."
      />

      <section className="section-tight stone" aria-label="Galerie de modele">
        <div className="wrap">
          <Gallery items={galleryItems(photos)} filters={galleryFilters} showCategory priorityCount={2} />
        </div>
      </section>

      <WarrantyBand />
      <ContactCta />
    </>
  );
}
