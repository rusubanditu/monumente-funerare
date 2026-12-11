import { StarIcon } from "@/components/ui/icons";
import { mapsUrl, site } from "@/lib/site";

const themes = ["seriozitate", "profesionalism", "empatie", "finisaje îngrijite"];

/**
 * What clients say, without copying their words: the rating as Google shows
 * it, the themes that come up most, and a link to read the reviews there.
 * (No review markup on purpose: Google ignores self-served ratings.)
 */
export function Reviews() {
  return (
    <section className="section-tight stone-2" aria-labelledby="recenzii-title">
      <div className="wrap-narrow text-center">
        <p className="eyebrow justify-center" data-reveal>
          Recenzii Google
        </p>
        <h2 id="recenzii-title" className="mt-5 flex items-center justify-center gap-4" data-reveal>
          <span className="font-display text-[clamp(4rem,10vw,6rem)] leading-none font-semibold text-ink">{site.rating.value}</span>
          <span className="text-left">
            <span className="flex text-gold-3" aria-hidden="true">
              {Array.from({ length: 5 }, (_, i) => (
                <StarIcon key={i} className="size-6" />
              ))}
            </span>
            <span className="mt-1 block font-bold text-ink-2">din {site.rating.count} de recenzii pe Google</span>
          </span>
        </h2>
        <p className="t-lead mx-auto mt-8 max-w-2xl text-ink-2" data-reveal>
          Ce scriu clienții cel mai des despre noi:
        </p>
        <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 font-display text-[clamp(1.6rem,3.4vw,2.3rem)] italic" data-reveal-group>
          {themes.map((t, i) => (
            <li key={t} className="flex items-center gap-3">
              {i > 0 ? (
                <span className="text-gold-3 not-italic" aria-hidden="true">
                  ·
                </span>
              ) : null}
              <span className="t-gold-deep">{t}</span>
            </li>
          ))}
        </ul>
        <div className="mt-10" data-reveal>
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            <span>Citiți recenziile pe Google</span>
          </a>
          <p className="mt-4 t-small text-muted">Nota și numărul recenziilor, verificate în {site.rating.checkedOn}.</p>
        </div>
      </div>
    </section>
  );
}
