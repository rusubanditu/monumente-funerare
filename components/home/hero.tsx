import { Seal } from "@/components/brand/seal";
import { CallButton } from "@/components/ui/cta";
import { FacebookIcon, ShieldIcon, StoreIcon } from "@/components/ui/icons";
import { Photo } from "@/components/ui/photo";
import { introDelay, Rise } from "@/components/ui/rise";
import { Stars } from "@/components/ui/stars";
import { showroomPhoto } from "@/lib/catalog";
import { media } from "@/lib/media";
import { site } from "@/lib/site";

/**
 * First screen, on polished granite: the showroom photo first, then the promise in one sentence, the phone
 * number as the main button. People see a real shop before they call. Everything here animates in CSS only, so it
 * paints immediately.
 */
export function Hero() {
  const p = showroomPhoto;
  return (
    <>
      <section
        className="granite on-dark overflow-hidden"
        aria-labelledby="hero-title"
      >
        <div className="wrap grid items-center gap-10 pt-10 pb-16 sm:pt-14 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:pt-20 lg:pb-24">
          <div className="relative mx-auto w-full max-w-[40rem] lg:max-w-none">
            <figure>
              {/* Landscape shop front: 4:3 on phones keeps the whole facade and sign; a touch taller on desktop to match the text column. */}
              <div
                className="frame sheen intro-frame aspect-[4/3] rounded-2xl shadow-[0_40px_80px_-40px_rgb(0_0_0/0.9)] ring-1 ring-gold-2/25 lg:aspect-[5/4]"
                style={introDelay(0.25)}
              >
                <Photo
                  src={media(p.key)}
                  alt={p.alt}
                  priority
                  focus="50% 48%"
                  sizes="(min-width: 1280px) 600px, (min-width: 1024px) 46vw, (min-width: 640px) 40rem, 92vw"
                />
              </div>
              <figcaption
                className="intro mt-4 pl-1 text-[0.95rem] text-on-dark-muted"
                style={introDelay(1.3)}
              >
                {p.caption}
              </figcaption>
            </figure>
            <div
              className="intro absolute -top-6 -left-3 w-24 sm:-left-6 sm:w-32 lg:-top-9 lg:-left-6 lg:w-40"
              style={introDelay(1.05)}
            >
              <Seal
                id="hero-seal"
                className="drop-shadow-[0_18px_28px_rgb(0_0_0/0.6)]"
              />
            </div>
          </div>
          <div>
            <Rise
              id="hero-title"
              className="t-hero"
              delay={0.15}
              parts={[
                "Monumente funerare din granit,",
                {
                  text: `garantate ${site.warrantyYears} de ani.`,
                  className: "t-gold italic-accent",
                },
              ]}
            />
            <p
              className="t-lead intro mt-7 max-w-xl text-on-dark-2"
              style={introDelay(0.7)}
            >
              Monumente și morminte din granit, simple sau duble, cavouri și
              plăci comemorative, lucrate și montate de noi. Preț de producător
              și o garanție scrisă pe care o vor putea citi și nepoții.
            </p>
            <div
              className="intro mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
              style={introDelay(0.9)}
            >
              <CallButton tone="gold" size="lg" />
              <a
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-dark btn-lg"
                data-cta="facebook"
              >
                <FacebookIcon className="size-5" />
                <span>Urmărește pagina de Facebook</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Proof line, kept out of the first screen so the photo and the promise have it to themselves. */}
      <section
        className="granite on-dark border-t border-white/10"
        aria-label="Recenzii, garanție și showroom"
      >
        <ul className="wrap grid gap-x-10 gap-y-3 py-6 text-on-dark-2 sm:flex sm:flex-wrap sm:items-center sm:justify-center">
          <li className="flex items-center gap-2.5">
            <Stars />
            <span>
              <strong className="text-on-dark">{site.rating.value}</strong> pe
              Google · {site.rating.count} de recenzii
            </span>
          </li>
          <li className="flex items-center gap-2.5">
            <ShieldIcon className="size-5 text-gold-2" />
            Garanție scrisă, {site.warrantyYears} de ani
          </li>
          <li className="flex items-center gap-2.5">
            <StoreIcon className="size-5 text-gold-2" />
            Showroom în {site.address.locality}
          </li>
        </ul>
      </section>
    </>
  );
}
