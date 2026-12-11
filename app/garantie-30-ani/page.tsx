import type { Metadata } from "next";
import { Seal } from "@/components/brand/seal";
import { CompareTable } from "@/components/sections/compare-table";
import { ContactCta } from "@/components/sections/contact-cta";
import { PageHeader } from "@/components/sections/page-header";
import { WarrantyTimeline } from "@/components/sections/warranty-timeline";
import { CallButton, LinkButton } from "@/components/ui/cta";
import { FaqList } from "@/components/ui/faq-list";
import { AlertIcon, CheckIcon, PhoneIcon, ShieldIcon, StoreIcon } from "@/components/ui/icons";
import { PrintButton } from "@/components/ui/print-button";
import { SectionHeading } from "@/components/ui/section-heading";
import { warrantyFaq } from "@/lib/faq";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

const path = "/garantie-30-ani/";

export const metadata: Metadata = pageMetadata({
  path,
  title: `Garanție scrisă ${site.warrantyYears} de ani pentru monumente funerare`,
  description:
    "Ce acoperă garanția de 30 de ani pentru monumentele montate de noi, cum o folosiți și 7 întrebări de pus oricui, înainte să plătiți un monument funerar.",
  image: "/og/garantie.jpg",
});

/*
 * TODO before launch: the owner confirms the exact terms in "covered" and
 * "notCovered" (they must match the written warranty certificate).
 */
const covered = [
  "Lăsarea sau înclinarea monumentului din cauza fundației ori a montajului.",
  "Fisurile și desprinderile apărute din execuție.",
  "Prinderea pieselor montate de noi: cruce, stele, vaze, candelă.",
  "Rosturile și lipiturile dintre plăci.",
];
const notCovered = [
  "Deteriorările produse de alții: lovituri, vandalism, lucrări la mormintele vecine.",
  "Modificările făcute ulterior de altcineva la monument sau la fundație.",
  "Întreținerea obișnuită: curățenia pietrei și a literelor.",
  "Calamitățile naturale (cutremure, alunecări de teren, inundații).",
];

const how = [
  { Icon: ShieldIcon, title: "Primiți certificatul", text: "La predarea monumentului, în scris, cu datele lucrării și semnătura noastră." },
  { Icon: StoreIcon, title: "Îl păstrați", text: "La un loc cu actele locului de veci. O fotografie pe telefon ajută și ea." },
  { Icon: PhoneIcon, title: "Ne sunați", text: "Dacă observați ceva în neregulă: oricine din familie, oricând în cei 30 de ani." },
  { Icon: CheckIcon, title: "Venim și remediem", text: "Verificăm la fața locului. Dacă ține de execuție sau de montaj, reparăm pe cheltuiala noastră." },
];

const questions = [
  "Primesc garanția în scris? Pe câți ani?",
  "Primesc factură, cu numele și adresa firmei?",
  "Ce grosime au plăcile și din ce piatră sunt?",
  "Literele sunt gravate în piatră sau doar vopsite?",
  "Cum se face fundația și cât se lasă să se întărească?",
  "Cine face montajul și cine răspunde dacă monumentul se lasă?",
  "Unde vă găsesc peste 5 ani, dacă apare o problemă?",
];

export default function WarrantyPage() {
  return (
    <>
      <PageHeader
        tone="dark"
        crumbs={[
          { name: "Acasă", path: "/" },
          { name: "Garanție 30 de ani", path },
        ]}
        eyebrow="Garanția noastră"
        title={["Garanție scrisă", { text: `${site.warrantyYears} de ani.`, className: "italic-accent t-gold" }]}
        lead={
          <>
            Un monument se montează o dată. Garanția noastră ține cât o generație: dacă, din vina execuției sau a montajului, monumentul se lasă,
            se înclină sau se fisurează, venim și îl reparăm pe cheltuiala noastră.
          </>
        }
        aside={
          <div className="mx-auto w-56 sm:w-72 lg:w-full lg:max-w-sm">
            <Seal id="page-seal" className="drop-shadow-[0_30px_40px_rgb(0_0_0/0.6)]" />
          </div>
        }
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <CallButton tone="gold" />
          <LinkButton href="#intrebari-de-pus" tone="outline-dark">
            7 întrebări de pus înainte să plătiți
          </LinkButton>
        </div>
      </PageHeader>

      <section className="section stone" aria-labelledby="acopera-title">
        <div className="wrap">
          <SectionHeading
            id="acopera-title"
            eyebrow="Pe față"
            title={
              <>
                Ce acoperă garanția, <span className="italic-accent t-gold-deep">și ce nu.</span>
              </>
            }
            lead="O garanție valorează cât de clar e scrisă. Așa că o spunem direct, fără litere mici."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            <div className="card p-7 sm:p-9" data-reveal>
              <h3 className="t-h3 flex items-center gap-3">
                <span className="inline-flex size-10 items-center justify-center rounded-full bg-granite-900 text-gold-2">
                  <CheckIcon className="size-5" />
                </span>
                Acoperă
              </h3>
              <ul className="ticks mt-6">
                {covered.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            <div className="card p-7 sm:p-9" data-reveal>
              <h3 className="t-h3 flex items-center gap-3">
                <span className="inline-flex size-10 items-center justify-center rounded-full border border-line text-muted">
                  <AlertIcon className="size-5" />
                </span>
                Nu acoperă
              </h3>
              <ul className="mt-6 grid gap-3.5">
                {notCovered.map((c) => (
                  <li key={c} className="flex gap-3 text-ink-2">
                    <span className="mt-[0.7em] h-px w-4 shrink-0 bg-muted" aria-hidden="true" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-tight stone-2" aria-labelledby="cum-title">
        <div className="wrap">
          <SectionHeading id="cum-title" eyebrow="Cum funcționează" title="Patru lucruri simple" />
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" data-reveal-group>
            {how.map(({ Icon, title, text }, i) => (
              <li key={title} className="card p-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex size-11 items-center justify-center rounded-full bg-granite-900 text-gold-2">
                    <Icon className="size-5" />
                  </span>
                  <span className="font-display text-[2.2rem] leading-none font-semibold text-gold-4/70">{i + 1}</span>
                </div>
                <h3 className="mt-5 t-h4">{title}</h3>
                <p className="mt-1.5 text-ink-2">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section granite on-dark" aria-labelledby="diferenta-title">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
            <SectionHeading
              id="diferenta-title"
              eyebrow="Chiar dacă piatra e de la noi"
              title={
                <>
                  Piatra poate fi aceeași. <span className="italic-accent t-gold">Garanția, nu.</span>
                </>
              }
            />
            <div className="t-lead grid content-start gap-5 text-on-dark-2" data-reveal-group>
              <p>
                Se întâmplă ca monumentul oferit „mai ieftin” la cimitir să fie chiar din piatra noastră, cumpărată de la noi. Piatra e aceeași.
                Diferența e la tot restul: fundația, montajul, grosimea plăcilor, literele.
              </p>
              <p>
                De aceea garanția de {site.warrantyYears} de ani o dăm doar pentru lucrările montate de noi: răspundem doar pentru ce am făcut cu
                mâna noastră. Iar pentru asta răspundem în scris.
              </p>
            </div>
          </div>
          <CompareTable className="mt-14" />
          <div className="mt-24">
            <WarrantyTimeline />
          </div>
        </div>
      </section>

      <section id="intrebari-de-pus" className="section stone print-target scroll-mt-28" aria-labelledby="lista-title">
        <div className="wrap-narrow">
          <div className="card p-6 sm:p-12" data-reveal>
            <p className="eyebrow">De pus oricui, înainte să plătiți</p>
            <h2 id="lista-title" className="t-h2 mt-4">
              7 întrebări pentru orice monument funerar
            </h2>
            <p className="t-lead t-muted mt-5">
              Le puteți tipări și lua cu dumneavoastră. Un meșter serios răspunde la toate, în scris. Noi răspundem, oricând.
            </p>
            <ol className="mt-9 grid gap-0">
              {questions.map((q, i) => (
                <li key={q} className="flex items-start gap-5 border-t border-line py-4 last:border-b">
                  <span className="font-display text-[1.9rem] leading-none font-semibold text-gold-4">{i + 1}</span>
                  <span className="pt-1 text-[1.12rem] font-semibold text-ink">{q}</span>
                  <span className="ml-auto mt-1 inline-block size-6 shrink-0 rounded-md border-2 border-line" aria-hidden="true" />
                </li>
              ))}
            </ol>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <PrintButton />
              <CallButton label="Întrebați-ne pe noi" />
            </div>
            <p className="mt-6 hidden text-[0.95rem] print:block">
              {site.name} · {site.address.street}, {site.address.locality} · Tel. {site.phoneDisplay}
            </p>
          </div>
        </div>
      </section>

      <section className="section stone-2" aria-labelledby="garantie-faq-title">
        <div className="wrap-narrow">
          <SectionHeading id="garantie-faq-title" eyebrow="Întrebări" title="Despre garanție, pe scurt" />
          <div className="mt-10">
            <FaqList items={warrantyFaq} />
          </div>
        </div>
      </section>

      <ContactCta
        title="Vreți garanția pe hârtie? Începem cu un telefon."
        message="Bună ziua! Aș dori detalii despre garanția de 30 de ani și o ofertă pentru un monument."
      />
    </>
  );
}
