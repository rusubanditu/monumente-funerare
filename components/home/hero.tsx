import { Seal } from "@/components/brand/seal";
import { CallButton, LinkButton } from "@/components/ui/cta";
import { ShieldIcon, StoreIcon } from "@/components/ui/icons";
import { Photo } from "@/components/ui/photo";
import { introDelay, Rise } from "@/components/ui/rise";
import { Stars } from "@/components/ui/stars";
import { heroKey, photo, photos } from "@/lib/catalog";
import { media } from "@/lib/media";
import { site } from "@/lib/site";

/**
 * First screen, on polished granite: the promise in one sentence, the phone
 * number as the main button, and a finished monument at dusk. Everything
 * here animates in CSS only, so it paints immediately.
 */
export function Hero() {
  const p = photo(heroKey);
  return (
    <section className="granite on-dark overflow-hidden" aria-labelledby="hero-title">
      <div className="wrap grid items-center gap-14 pt-10 pb-20 sm:pt-14 lg:grid-cols-[1.08fr_1fr] lg:gap-16 lg:pt-20 lg:pb-28">
        <div>
          <p className="eyebrow intro" style={introDelay(0.05)}>
            Monumente funerare · Recea, lângă Baia Mare
          </p>
          <Rise
            id="hero-title"
            className="t-hero mt-6"
            delay={0.15}
            parts={["Monumente funerare din granit,", { text: `garantate ${site.warrantyYears} de ani.`, className: "t-gold italic-accent" }]}
          />
          <p className="t-lead intro mt-7 max-w-xl text-on-dark-2" style={introDelay(0.7)}>
            Monumente și morminte din granit, simple sau duble, cavouri și plăci comemorative, lucrate și montate de noi. Preț de producător și o garanție scrisă pe care o vor
            putea citi și nepoții.
          </p>
          <div className="intro mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={introDelay(0.9)}>
            <CallButton tone="gold" size="lg" />
            <LinkButton href="/monumente/" tone="outline-dark" size="lg">
              Vedeți cele {photos.length} de modele
            </LinkButton>
          </div>
          <ul className="intro mt-10 grid gap-x-8 gap-y-3 text-on-dark-2 sm:flex sm:flex-wrap" style={introDelay(1.1)}>
            <li className="flex items-center gap-2.5">
              <Stars />
              <span>
                <strong className="text-on-dark">{site.rating.value}</strong> pe Google · {site.rating.count} de recenzii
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
        </div>

        <div className="relative mx-auto w-full max-w-[34rem] lg:max-w-none">
          <figure>
            <div className="frame arch arch-soft sheen intro-frame aspect-[10/11] shadow-[0_40px_80px_-40px_rgb(0_0_0/0.9)]" style={introDelay(0.25)}>
              <Photo src={media(heroKey)} alt={p.alt} priority focus="40% 50%" sizes="(min-width: 1280px) 600px, (min-width: 1024px) 46vw, (min-width: 640px) 34rem, 92vw" />
              <span className="code-tag absolute right-4 bottom-4 z-[3]">{p.code}</span>
            </div>
            <figcaption className="intro mt-4 pl-1 text-[0.95rem] text-on-dark-muted" style={introDelay(1.3)}>
              {p.caption}
            </figcaption>
          </figure>
          <div className="intro absolute -top-5 -left-3 w-28 sm:-left-6 sm:w-36 lg:-top-8 lg:-left-10 lg:w-44" style={introDelay(1.05)}>
            <Seal id="hero-seal" className="drop-shadow-[0_18px_28px_rgb(0_0_0/0.6)]" />
          </div>
        </div>
      </div>
    </section>
  );
}
