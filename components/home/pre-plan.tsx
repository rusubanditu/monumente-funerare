import { CallButton, MessageButton } from "@/components/ui/cta";
import { Photo } from "@/components/ui/photo";
import { photo } from "@/lib/catalog";
import { media } from "@/lib/media";

const ANGEL = "cruci/cruce-granit-negru-inger-sculptat-aripi-07";

/** Choosing one's own monument, the way one chooses furniture made to measure. With a little smile. */
export function PrePlan() {
  const angel = photo(ANGEL);
  return (
    <section className="section walnut-wash overflow-hidden" aria-labelledby="din-timp-title">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <figure className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="frame arch sheen aspect-[4/5] shadow-[0_40px_70px_-40px_rgb(60_40_20/0.75)]" data-frame>
            <Photo src={media(ANGEL)} alt={angel.alt} focus={angel.focus} sizes="(min-width: 1024px) 36vw, (min-width: 640px) 28rem, 92vw" />
          </div>
          <figcaption className="mt-4 t-small text-muted">
            <span className="code-tag mr-2 align-middle">{angel.code}</span>
            {angel.title}
          </figcaption>
        </figure>

        <div>
          <p className="eyebrow" data-reveal>
            Din timp, pentru dumneavoastră
          </p>
          <h2 id="din-timp-title" className="t-h2 mt-4" data-lines>
            Fiecare lucru din casă l-ați ales cu grijă. <span className="italic-accent t-gold-deep">De ce nu și acesta?</span>
          </h2>
          <div className="t-lead mt-7 grid gap-5 text-ink-2" data-reveal-group>
            <p>
              Mulți oameni preferă să-și aleagă monumentul din timp, așa cum ar comanda o mobilă făcută pe măsură: piatra, forma, ornamentele,
              textul. Cu o singură diferență: aceasta trebuie să țină mai mult decât o canapea.
            </p>
            <p>
              Copiii nu mai trebuie să ghicească, într-un moment greu, „ce i-ar fi plăcut”. Gravăm acum numele și anul nașterii, iar restul se
              completează mai târziu, cu aceleași litere.
            </p>
            <p className="text-muted italic">Și da, despre asta se poate vorbi și cu zâmbetul pe buze.</p>
          </div>
          <ul className="ticks mt-8" data-reveal-group>
            <li>Alegeți totul fără grabă, cu familia alături.</li>
            <li>Știți prețul de la început, cu montaj inclus.</li>
            <li>Garanția de 30 de ani începe de la montaj.</li>
          </ul>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap" data-reveal>
            <CallButton label="Vorbim fără grabă" />
            <MessageButton text="Bună ziua! Aș dori să-mi aleg un monument din timp. Când putem vorbi?" />
          </div>
        </div>
      </div>
    </section>
  );
}
