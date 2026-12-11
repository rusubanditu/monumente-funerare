import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { DirectionsIcon, FacebookIcon, MapPinIcon, MessageIcon, PhoneIcon, ShieldIcon } from "@/components/ui/icons";
import { categories, categoryPath, photosOf } from "@/lib/catalog";
import { directionsUrl, mapsUrl, messageHref, messageLabel, site, telHref } from "@/lib/site";

const info = [
  { href: "/servicii/", label: "Cavouri, plăci, scris, demolări" },
  { href: "/servicii/#pas-cu-pas", label: "Lucrări pas cu pas" },
  { href: "/garantie-30-ani/", label: "Garanția de 30 de ani" },
  { href: "/ghid-monument-funerar/", label: "Ghid: cum alegeți un monument" },
  { href: "/monumente/", label: "Toate modelele" },
  { href: "/contact/", label: "Contact și showroom" },
  { href: "/confidentialitate/", label: "Confidențialitate" },
];

/** Granite footer: the full address and phone again (people scroll down looking for them), every page one tap away. */
export function Footer() {
  const year = new Date().getFullYear();
  const { company, cui, regCom } = site.legal;

  return (
    <footer className="site-footer granite on-dark">
      <div className="wrap pt-16 pb-10 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr_1fr_1.35fr] lg:gap-10">
          <div className="max-w-sm">
            <Link href="/" className="inline-block rounded-md text-on-dark" aria-label={`${site.brand}, pagina principală`}>
              <Logo stacked className="text-gold-2" />
            </Link>
            <p className="mt-6 text-on-dark-2">
              Monumente și morminte din granit, simple sau duble, cavouri și plăci comemorative, lucrate și montate de noi, în Recea, lângă Baia Mare.
            </p>
            <p className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-line-dark px-4 py-2 text-[0.95rem] text-gold-1">
              <ShieldIcon className="size-5 text-gold-2" />
              Garanție scrisă {site.warrantyYears} de ani
            </p>
          </div>

          <nav aria-label="Modele">
            <h2 className="eyebrow">Modele</h2>
            <ul className="mt-5 grid gap-1">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link href={categoryPath(c.slug)} className="inline-flex min-h-11 items-center gap-2 text-on-dark-2 transition-colors hover:text-gold-1">
                    {c.name}
                    <span className="text-[0.9rem] text-on-dark-muted">({photosOf(c.slug).length})</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Informații">
            <h2 className="eyebrow">Informații</h2>
            <ul className="mt-5 grid gap-1">
              {info.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-flex min-h-11 items-center text-on-dark-2 transition-colors hover:text-gold-1">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow">Showroom</h2>
            <address className="mt-5 grid gap-4 not-italic">
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="group flex gap-3 text-on-dark-2 hover:text-on-dark">
                <MapPinIcon className="mt-1 size-5 shrink-0 text-gold-2" />
                <span>
                  {site.address.street}
                  <br />
                  {site.address.postalCode} {site.address.locality}, jud. {site.address.region}
                  <span className="mt-1 block text-[0.92rem] text-on-dark-muted">Vă rugăm să sunați înainte să veniți.</span>
                </span>
              </a>
              <a href={telHref} className="flex items-center gap-3 text-[1.35rem] font-bold text-on-dark hover:text-gold-1" data-cta="call">
                <PhoneIcon className="size-5 shrink-0 text-gold-2" />
                <span className="tabular-nums">{site.phoneDisplay}</span>
              </a>
              <span className="flex flex-wrap gap-x-6 gap-y-2">
                <a
                  href={messageHref("Bună ziua! Aș dori informații despre un monument funerar.")}
                  target={site.whatsapp ? "_blank" : undefined}
                  rel={site.whatsapp ? "noopener noreferrer" : undefined}
                  className="inline-flex min-h-11 items-center gap-2 text-on-dark-2 underline decoration-1 underline-offset-4 hover:text-gold-1"
                  data-cta="message"
                >
                  <MessageIcon className="size-5 text-gold-2" />
                  {messageLabel}
                </a>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 text-on-dark-2 underline decoration-1 underline-offset-4 hover:text-gold-1"
                >
                  <DirectionsIcon className="size-5 text-gold-2" />
                  Indicații rutiere
                </a>
                <a
                  href={site.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 text-on-dark-2 underline decoration-1 underline-offset-4 hover:text-gold-1"
                >
                  <FacebookIcon className="size-5 text-gold-2" />
                  Facebook
                </a>
              </span>
            </address>
          </div>
        </div>

        <div className="rule-gold mt-14" />

        <div className="mt-8 flex flex-col gap-4 text-[0.92rem] text-on-dark-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.name}
            {company ? ` · ${company}` : ""}
            {cui ? ` · CUI ${cui}` : ""}
            {regCom ? ` · ${regCom}` : ""}. Toate fotografiile sunt lucrări realizate de noi.
          </p>
          <p className="flex flex-wrap gap-x-6 gap-y-1">
            <Link href="/confidentialitate/" className="inline-flex min-h-11 items-center hover:text-on-dark">
              Confidențialitate
            </Link>
            <a href="https://anpc.ro/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-on-dark">
              ANPC
            </a>
          </p>
        </div>
      </div>
      <div className="callbar-spacer" aria-hidden="true" />
    </footer>
  );
}
