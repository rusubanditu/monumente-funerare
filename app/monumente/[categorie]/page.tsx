import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/gallery/gallery";
import { CategoryCards } from "@/components/sections/category-cards";
import { ContactCta } from "@/components/sections/contact-cta";
import { PageHeader } from "@/components/sections/page-header";
import { WarrantyBand } from "@/components/sections/warranty-band";
import { JsonLd } from "@/components/seo/json-ld";
import { CallButton, LinkButton } from "@/components/ui/cta";
import { FaqList } from "@/components/ui/faq-list";
import { SectionHeading } from "@/components/ui/section-heading";
import { categories, category, categoryPath, photosOf } from "@/lib/catalog";
import { careFaq } from "@/lib/faq";
import { galleryItems } from "@/lib/gallery";
import { categoryServiceLd, galleryLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ categorie: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ categorie: c.path }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = category((await params).categorie);
  if (!c) return {};
  return pageMetadata({
    path: categoryPath(c.slug),
    title: c.seoTitle,
    description: c.seoDescription,
    image: `/og/${c.slug}.jpg`,
    absoluteTitle: true,
  });
}

/** "Monumente funerare simple din granit" → plain words, then "din granit" in gilded italics. */
function titleParts(title: string) {
  const tail = " din granit";
  return title.endsWith(tail) ? [title.slice(0, -tail.length), { text: tail.trim(), className: "italic-accent t-gold-deep" }] : [title];
}

export default async function CategoryPage({ params }: Props) {
  const c = category((await params).categorie);
  if (!c) notFound();

  const list = photosOf(c.slug);
  const path = categoryPath(c.slug);

  return (
    <>
      <JsonLd data={galleryLd({ path, name: c.title, description: c.seoDescription, items: list })} />
      <JsonLd data={categoryServiceLd(c)} />

      <PageHeader
        crumbs={[
          { name: "Acasă", path: "/" },
          { name: "Modele", path: "/monumente/" },
          { name: c.name, path },
        ]}
        eyebrow={`${list.length} modele · garanție scrisă ${site.warrantyYears} de ani`}
        title={titleParts(c.title)}
        lead={c.lede}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <CallButton />
          <LinkButton href="/contact/#oferta">Cereți o ofertă</LinkButton>
        </div>
      </PageHeader>

      <section className="section-tight stone" aria-label={`Galerie: ${c.name}`}>
        <div className="wrap">
          <p className="mb-8 max-w-3xl text-muted">
            Apăsați pe o fotografie ca s-o vedeți mare. La telefon ne ajunge codul modelului, de exemplu{" "}
            <span className="code-tag align-middle">{list[0]?.code}</span>.
          </p>
          <Gallery items={galleryItems(list)} priorityCount={2} />
        </div>
      </section>

      <section className="section stone-2" aria-labelledby="despre-title">
        <div className="wrap grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div>
            <SectionHeading
              id="despre-title"
              eyebrow="Pe scurt"
              title={
                <>
                  {c.name} lucrate <span className="italic-accent t-gold-deep">ca la carte.</span>
                </>
              }
            />
            <div className="t-lead mt-7 grid gap-5 text-ink-2" data-reveal-group>
              {c.intro.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>
          <div className="card self-start p-7 sm:p-9" data-reveal>
            <h2 className="t-h3">Ce puteți alege</h2>
            <ul className="ticks mt-6">
              {c.options.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {c.tiers ? (
        <section className="section-tight stone" aria-labelledby="culoare-title">
          <div className="wrap">
            <SectionHeading
              id="culoare-title"
              eyebrow="Culoare economică sau premium"
              title="Aceeași lucrare, altă piatră"
              lead="Cadrul, lespedea, fundația, montajul și garanția sunt la fel. Diferă doar granitul, deci și prețul. Mostrele le vedeți la showroom."
            />
            <ul className="mt-10 grid gap-5 md:grid-cols-2" data-reveal-group>
              {c.tiers.map((t, i) => (
                <li key={t.name} className={`${i ? "card-dark on-dark" : "card"} p-7 sm:p-9`}>
                  <h3 className="t-h3">{t.name}</h3>
                  <p className={`mt-3 ${i ? "text-on-dark-2" : "text-ink-2"}`}>{t.text}</p>
                  <ul className="ticks mt-6">
                    {t.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <WarrantyBand />

      <section className="section stone" aria-labelledby="cat-faq-title">
        <div className="wrap-narrow">
          <SectionHeading id="cat-faq-title" eyebrow="Întrebări" title={`Întrebări despre ${c.name.toLowerCase()}`} />
          <div className="mt-10">
            <FaqList items={[...c.faq, careFaq]} />
          </div>
        </div>
      </section>

      <section className="section stone-2" aria-labelledby="alte-title">
        <div className="wrap">
          <SectionHeading id="alte-title" eyebrow="Alte modele" title="Poate căutați altceva" />
          <CategoryCards exclude={c.slug} className="mt-12" />
        </div>
      </section>

      <ContactCta message={`Bună ziua! Aș dori informații despre ${c.name.toLowerCase()} din granit.`} />
    </>
  );
}
