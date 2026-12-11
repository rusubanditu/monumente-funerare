import { Photo } from "@/components/ui/photo";
import { SectionHeading } from "@/components/ui/section-heading";
import { photo } from "@/lib/catalog";
import { media } from "@/lib/media";

const HEART = "morminte/mormant-granit-negru-inima-trandafiri-01";
const ANGEL = "cruci/cruce-granit-negru-inima-inger-cruce-08";
const ICONS = "cruci-duble/cruce-dubla-granit-roz-cruce-doua-madone-03";

const engraving = ["Portrete după fotografie", "Icoane", "Cruci și ornamente", "Versuri și citate", "Litere albe sau aurii"];

/** Letters last longer than any of us: what we engrave, and how a family once chose to sign off with a smile. */
export function Inscriptions() {
  const heart = photo(HEART);
  const angel = photo(ANGEL);
  const icons = photo(ICONS);

  return (
    <section className="section stone-2" aria-labelledby="inscriptii-title">
      <div className="wrap">
        <SectionHeading
          id="inscriptii-title"
          eyebrow="Inscripții și gravură"
          title={
            <>
              Cuvintele stau pe piatră mai mult decât <span className="italic-accent t-gold-deep">oricare dintre noi.</span>
            </>
          }
          lead="De aceea le gravăm adânc, nu le pictăm doar la suprafață. Un portret după fotografie, o icoană, un vers drag sau chiar o glumă, dacă așa a fost omul."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-[1.55fr_1fr] lg:gap-6">
          <figure className="relative">
            <div className="frame sheen aspect-[4/3]" data-frame>
              <Photo src={media(HEART)} alt={heart.alt} focus={heart.focus} sizes="(min-width: 1024px) 58vw, 92vw" />
            </div>
            <blockquote
              className="card relative z-[3] -mt-16 ml-4 max-w-md p-6 sm:-mt-24 sm:ml-8 sm:p-8 lg:absolute lg:bottom-8 lg:left-8 lg:m-0"
              data-reveal
            >
              <p className="font-display text-[1.6rem] leading-snug italic sm:text-[1.85rem]">„A bientot! Vă supraveghez cu drag și puțin sarcasm!”</p>
              <footer className="mt-3 text-[0.98rem] text-muted">Gravat la dorința familiei, pe un monument în formă de inimă. Fiecare își ia rămas-bun în felul lui.</footer>
            </blockquote>
          </figure>

          <div className="grid grid-cols-2 gap-5 lg:grid-cols-1 lg:gap-6">
            <figure>
              <div className="frame arch sheen aspect-[4/5] lg:aspect-[5/4]" data-frame>
                <Photo src={media(ANGEL)} alt={angel.alt} focus={angel.focus} sizes="(min-width: 1024px) 36vw, 46vw" />
              </div>
              <figcaption className="mt-3 t-small text-muted">Înger și cruce gravate în granit negru</figcaption>
            </figure>
            <figure>
              <div className="frame arch sheen aspect-[4/5] lg:aspect-[5/4]" data-frame>
                <Photo src={media(ICONS)} alt={icons.alt} focus={icons.focus} sizes="(min-width: 1024px) 36vw, 46vw" />
              </div>
              <figcaption className="mt-3 t-small text-muted">Două icoane gravate, pe o cruce dublă</figcaption>
            </figure>
          </div>
        </div>

        <ul className="mt-12 flex flex-wrap gap-2.5" data-reveal-group>
          {engraving.map((e) => (
            <li key={e} className="rounded-full border border-line bg-white/60 px-4 py-2 font-semibold text-ink-2">
              {e}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
