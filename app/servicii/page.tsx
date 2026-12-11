import type { Metadata } from "next";
import { ContactCta } from "@/components/sections/contact-cta";
import { PageHeader } from "@/components/sections/page-header";
import { PhotoStrip } from "@/components/sections/photo-strip";
import { CallButton, LinkButton } from "@/components/ui/cta";
import { ChiselIcon, PenIcon } from "@/components/ui/icons";
import { Photo } from "@/components/ui/photo";
import { SectionHeading } from "@/components/ui/section-heading";
import { media } from "@/lib/media";
import { pageMetadata } from "@/lib/seo";
import { projects, services, stageLabel } from "@/lib/services";

const path = "/servicii/";

export const metadata: Metadata = pageMetadata({
  path,
  title: "Cavouri, plăci comemorative, scris în cimitir și demolări",
  description:
    "Cavouri betonate pentru 1, 2 sau 4 persoane, plăci comemorative din granit, scris la poziție direct pe cruce în cimitir și demolarea mormântului vechi. Recea, lângă Baia Mare.",
  image: "/og/servicii.jpg",
});

const NoPhotoIcon = { "placi-comemorative": ChiselIcon, "scris-la-pozitie": PenIcon } as const;

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        crumbs={[
          { name: "Acasă", path: "/" },
          { name: "Servicii", path },
        ]}
        eyebrow="Pe lângă monumente"
        title={["Tot ce ține de loc,", { text: "de la groapă la literă.", className: "italic-accent t-gold-deep" }]}
        lead="Cavouri betonate, plăci comemorative, scris direct pe cruce în cimitir și demolarea mormântului vechi. Mai jos, și câteva lucrări fotografiate pas cu pas."
      >
        <nav aria-label="Servicii pe această pagină" className="flex flex-wrap gap-2">
          {services.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="btn btn-outline !min-h-11 !px-4 !py-2 !text-[0.95rem]">
              {s.name}
            </a>
          ))}
          <a href="#pas-cu-pas" className="btn btn-outline !min-h-11 !px-4 !py-2 !text-[0.95rem]">
            Lucrări pas cu pas
          </a>
        </nav>
      </PageHeader>

      {services.map((s, i) => {
        const Icon = s.id in NoPhotoIcon ? NoPhotoIcon[s.id as keyof typeof NoPhotoIcon] : null;
        return (
          <section key={s.id} id={s.id} className={`section scroll-mt-28 ${i % 2 ? "stone-2" : "stone"}`} aria-labelledby={`${s.id}-title`}>
            <div className={`wrap grid items-center gap-10 lg:gap-16 ${s.photo ? "lg:grid-cols-[1fr_0.8fr]" : "lg:grid-cols-[1fr_0.6fr]"}`}>
              <div>
                <SectionHeading id={`${s.id}-title`} eyebrow={s.lede} title={s.name} />
                <div className="t-lead mt-6 grid gap-4 text-ink-2" data-reveal-group>
                  {s.text.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
                <ul className="ticks mt-7">
                  {s.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <CallButton />
                  <LinkButton href="/contact/#oferta">Cereți o ofertă</LinkButton>
                </div>
              </div>
              {s.photo ? (
                <div className="frame arch-soft arch aspect-[4/5] shadow-[0_30px_50px_-36px_rgb(40_30_20/0.7)]" data-reveal>
                  <Photo src={media(s.photo)} alt={s.name} focus={s.focus} sizes="(min-width: 1024px) 34vw, 92vw" />
                </div>
              ) : Icon ? (
                <div className="card hidden items-center justify-center self-stretch p-10 text-gold-4 lg:flex" aria-hidden="true">
                  <Icon className="size-24" />
                </div>
              ) : null}
            </div>
          </section>
        );
      })}

      <section id="pas-cu-pas" className="section scroll-mt-28 granite on-dark" aria-labelledby="pas-title">
        <div className="wrap">
          <SectionHeading
            id="pas-title"
            eyebrow="Înainte, în lucru, după"
            title={
              <>
                Lucrări fotografiate <span className="italic-accent t-gold">pas cu pas.</span>
              </>
            }
            lead="Fotografii făcute de noi în cimitir, de la mormântul vechi demolat până la monumentul montat. Glisați spre stânga ca să vedeți tot; apăsați pe o fotografie ca s-o vedeți mare."
          />
          <div className="mt-14 grid gap-16">
            {projects.map((p) => (
              <article key={p.id} id={p.id} aria-labelledby={`${p.id}-t`} className="min-w-0 scroll-mt-28">
                <h3 id={`${p.id}-t`} className="t-h3">
                  {p.title}
                </h3>
                <p className="mt-2 mb-6 max-w-3xl text-on-dark-2">
                  {p.story} <span className="text-on-dark-muted">({p.photos.length} fotografii)</span>
                </p>
                <PhotoStrip
                  label={p.title}
                  items={p.photos.map((x) => ({ key: x.key, alt: x.alt, label: stageLabel[x.stage] }))}
                />
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactCta message="Bună ziua! Aș dori informații despre un cavou / demolare / scris în cimitir." />
    </>
  );
}
