"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { HeaderLogo } from "@/components/brand/logo";
import { TextSizeControl } from "@/components/layout/text-size";
import { ArrowRightIcon, CloseIcon, MapPinIcon, MenuIcon, MessageIcon, PhoneIcon } from "@/components/ui/icons";
import { Photo } from "@/components/ui/photo";
import type { PhotoSource } from "@/lib/media";
import { isActive } from "@/lib/nav";
import { messageHref, messageLabel, site, telHref } from "@/lib/site";

export type MenuThumb = { href: string; label: string; src: PhotoSource; focus?: string };

const LINKS = [
  { href: "/servicii/", label: "Cavouri, plăci, scris, demolări" },
  { href: "/garantie-30-ani/", label: "Garanția de 30 de ani" },
  { href: "/monumente/", label: "Toate modelele" },
  { href: "/ghid-monument-funerar/", label: "Ghid: cum alegeți un monument" },
  { href: "/contact/", label: "Contact și showroom" },
];

/**
 * Phone/tablet menu: a native modal <dialog> (focus stays inside, Esc and
 * the "Închide" button close it). Big picture tiles for the four model
 * types, because people recognise a monument faster than a word.
 */
export function MobileMenu({ thumbs }: { thumbs: MenuThumb[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    dialog.current?.close();
  }, [pathname]);

  return (
    <>
      <button
        type="button"
        className="btn btn-outline !min-h-12 !px-3.5 @min-[71rem]:hidden"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <MenuIcon />
        <span>Meniu</span>
      </button>

      <dialog
        ref={dialog}
        className="sheet"
        aria-label="Meniu"
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className="ml-auto flex h-full w-full max-w-lg flex-col overflow-y-auto bg-ivory text-ink shadow-2xl">
          <div className="@container sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-line bg-ivory/95 px-5 py-3 backdrop-blur">
            <span className="min-w-0">
              <HeaderLogo />
            </span>
            <button type="button" className="btn btn-outline !min-h-12 shrink-0 !px-3.5" onClick={() => dialog.current?.close()}>
              <CloseIcon />
              <span>Închide</span>
            </button>
          </div>

          <nav aria-label="Meniu" className="px-5 pt-6 pb-4">
            <p className="eyebrow">Modele</p>
            <ul className="mt-4 grid grid-cols-2 gap-3">
              {thumbs.map((t) => (
                <li key={t.href}>
                  <Link
                    href={t.href}
                    aria-current={isActive(pathname, t.href) ? "page" : undefined}
                    className="group block rounded-[14px] border border-line-soft bg-white p-2 aria-[current=page]:border-ink"
                  >
                    <span className="frame arch block aspect-[4/5]">
                      <Photo src={t.src} alt="" sizes="(min-width: 512px) 230px, 45vw" focus={t.focus} />
                    </span>
                    <span className="mt-2 flex min-h-11 items-center justify-between gap-1 px-1 font-bold leading-tight">
                      {t.label}
                      <ArrowRightIcon className="size-5 shrink-0 text-gold-4" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <ul className="mt-6 border-t border-line">
              {LINKS.map((l) => (
                <li key={l.href} className="border-b border-line">
                  <Link
                    href={l.href}
                    aria-current={isActive(pathname, l.href) ? "page" : undefined}
                    className="flex min-h-15 items-center justify-between gap-3 py-3 text-[1.15rem] font-bold aria-[current=page]:text-gold-4"
                  >
                    {l.label}
                    <ArrowRightIcon className="size-5 text-gold-4" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto grid gap-3 bg-ivory-2 px-5 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
            <a href={telHref} className="btn btn-primary btn-lg btn-block" data-cta="call">
              <PhoneIcon />
              <span>
                Sunați: <span className="tabular-nums">{site.phoneDisplay}</span>
              </span>
            </a>
            <a
              href={messageHref("Bună ziua! Aș dori informații despre un monument funerar.")}
              target={site.whatsapp ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="btn btn-outline btn-block"
              data-cta="message"
            >
              <MessageIcon />
              <span>Scrieți pe {messageLabel}</span>
            </a>
            <p className="mt-1 flex items-start gap-2 t-small text-muted">
              <MapPinIcon className="mt-0.5 size-5 shrink-0 text-gold-4" />
              <span>
                Showroom: {site.address.street}, {site.address.locality} (lângă Baia Mare). Sunați înainte să veniți.
              </span>
            </p>
            <div className="mt-1 t-small">
              <TextSizeControl />
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
