"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { HeaderLogo } from "@/components/brand/logo";
import { MobileMenu, type MenuThumb } from "@/components/layout/mobile-menu";
import { TextSizeControl } from "@/components/layout/text-size";
import { MapPinIcon, PhoneIcon, StarIcon } from "@/components/ui/icons";
import { isActive, mainNav } from "@/lib/nav";
import { mapsUrl, site, telHref } from "@/lib/site";

/**
 * Two rows on desktop: a thin granite strip with the facts people look for
 * first (where, how well rated, text size), then the sticky bar with logo,
 * the six destinations and the phone number. Narrower screens, or larger
 * text: logo, "Sunați", "Meniu", stepping down as room runs out.
 */
export function Header({ thumbs }: { thumbs: MenuThumb[] }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <a href="#continut" className="skip-link">
        Treceți la conținut
      </a>

      <div className="hidden bg-granite-900 text-[0.95rem] text-on-dark-2 lg:block">
        <div className="wrap flex min-h-11 items-center justify-between gap-6">
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-on-dark">
            <MapPinIcon className="size-[1.15rem] text-gold-2" />
            Showroom: {site.address.street}, {site.address.locality} · lângă Baia Mare
          </a>
          <div className="flex items-center gap-7">
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-on-dark">
              <span className="inline-flex text-gold-2" aria-hidden="true">
                {Array.from({ length: 5 }, (_, i) => (
                  <StarIcon key={i} className="size-4" />
                ))}
              </span>
              <span>
                <strong className="font-semibold text-on-dark">{site.rating.value}</strong> pe Google · {site.rating.count} de recenzii
              </span>
            </a>
            <TextSizeControl dark />
          </div>
        </div>
      </div>

      {/*
       * The bar is a container: what it shows depends on the room it has,
       * measured in rem, so the steps follow the chosen text size too.
       *   narrowest      words + Meniu       (the call bar and hero carry the phone)
       *   >= 27.5rem     + "Sunați"
       *   >= 39.5rem     "Sunați" becomes the full phone number
       *   >= 71rem       the seven links replace Meniu (nowrap; gaps widen at 80rem)
       * The logo's own steps live in HeaderLogo (components/brand/logo.tsx).
       */}
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="wrap @container flex h-[var(--header-h)] items-center justify-between gap-3">
          <Link href="/" className="min-w-0 rounded-md text-ink" aria-label={`${site.brand}, pagina principală`}>
            <HeaderLogo />
          </Link>

          <nav aria-label="Meniu principal" className="hidden @min-[71rem]:block">
            <ul className="flex items-center gap-4 @min-[80rem]:gap-6">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="nav-link" aria-current={isActive(pathname, item.href) ? "page" : undefined}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a href={telHref} className="btn btn-primary hidden !min-h-[3.25rem] @min-[39.5rem]:inline-flex" data-cta="call">
              <PhoneIcon />
              <span className="tabular-nums">{site.phoneDisplay}</span>
            </a>
            <a href={telHref} className="btn btn-primary hidden !min-h-12 !px-4 @min-[27.5rem]:inline-flex @min-[39.5rem]:hidden" data-cta="call">
              <PhoneIcon />
              <span>Sunați</span>
            </a>
            <MobileMenu thumbs={thumbs} />
          </div>
        </div>
      </header>
    </>
  );
}
