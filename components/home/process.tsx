import { ChiselIcon, PenIcon, PhoneIcon, ShieldIcon } from "@/components/ui/icons";
import { Photo } from "@/components/ui/photo";
import { photo } from "@/lib/catalog";
import { media } from "@/lib/media";
import { site } from "@/lib/site";

const WORKSHOP = "morminte/mormant-granit-gri-stela-cu-cruce-in-lucru-02";

const steps = [
  {
    Icon: PhoneIcon,
    title: "Ne sunați sau treceți pe la showroom",
    text: "Ne spuneți ce v-ați dori. O fotografie a locului de veci ne ajută să vă spunem din prima ce se poate face.",
  },
  {
    Icon: PenIcon,
    title: "Alegem împreună",
    text: "Piatra, forma, textul și ornamentele. Primiți prețul complet, cu montaj inclus, înainte să hotărâți ceva.",
  },
  {
    Icon: ChiselIcon,
    title: "Lucrăm piatra",
    text: "Tăiem, șlefuim și gravăm în atelierul nostru, fără grabă, fiecare literă la locul ei.",
  },
  {
    Icon: ShieldIcon,
    title: "Montăm și vă dăm garanția",
    text: `Fundația și montajul le face echipa noastră. La predare primiți garanția scrisă pe ${site.warrantyYears} de ani.`,
  },
];

/** Four steps, no surprises. People who are grieving want to know exactly what happens next. */
export function Process() {
  const workshop = photo(WORKSHOP);
  return (
    <section className="section stone" aria-labelledby="pasi-title">
      <div className="wrap grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)] lg:self-start">
          <p className="eyebrow" data-reveal>
            Cum lucrăm
          </p>
          <h2 id="pasi-title" className="t-h2 mt-4" data-lines>
            Patru pași, <span className="italic-accent t-gold-deep">nicio surpriză.</span>
          </h2>
          <p className="t-lead t-muted mt-6 max-w-lg" data-reveal>
            Știți de la început ce urmează, cât costă și când e gata. Iar dacă aveți o întrebare pe drum, ne sunați.
          </p>
          <figure className="mt-10 hidden lg:block">
            <div className="frame sheen aspect-[5/4]" data-frame>
              <Photo src={media(WORKSHOP)} alt={workshop.alt} focus={workshop.focus} sizes="40vw" />
            </div>
            <figcaption className="mt-3 t-small text-muted">{workshop.caption}</figcaption>
          </figure>
        </div>

        <ol className="relative grid gap-5" data-reveal-group>
          {steps.map(({ Icon, title, text }, i) => (
            <li key={title} className="card flex gap-5 p-6 sm:p-8">
              <div className="flex flex-col items-center">
                <span className="font-display text-[2.6rem] leading-none font-semibold text-gold-4">{String(i + 1).padStart(2, "0")}</span>
                <span className="mt-3 inline-flex size-11 items-center justify-center rounded-full bg-granite-900 text-gold-2">
                  <Icon className="size-5" />
                </span>
              </div>
              <div>
                <h3 className="t-h3">{title}</h3>
                <p className="mt-2 text-ink-2">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
