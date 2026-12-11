/**
 * Business facts in one place. Pages, structured data (JSON-LD), CTAs and the
 * footer all read from here, so a change (domain, phone, rating) is one edit.
 *
 * Name, address and phone match the Google Business Profile exactly
 * (consistent NAP across the web is the backbone of local SEO).
 */
export const site = {
  /* Exact Google Business Profile name. */
  name: "Monumente Funerare Onișa",
  /* Brand as written on the showroom sign. */
  brand: "Monumente Onișa",
  tagline: "Memorie pentru o viață",
  /* TODO before launch: set the production domain (canonical URLs, sitemap, Open Graph). */
  url: "https://monumenteonisa.ro",
  locale: "ro-RO",

  phone: "+40742904162",
  phoneDisplay: "0742 904 162",
  /* TODO: confirm the number is on WhatsApp. If not, set false: every "WhatsApp" button becomes SMS. */
  whatsapp: true,

  address: {
    street: "Strada Aeroportului 1",
    postalCode: "437225",
    locality: "Recea",
    region: "Maramureș",
    country: "RO",
    /* Short form for tight spaces. */
    short: "Str. Aeroportului 1, Recea",
  },
  /* From the Google Maps listing (Plus Code JGP6+RQ Recea). */
  geo: { lat: 47.6370592, lng: 23.5119316 },
  plusCode: "JGP6+RQ Recea",
  googleCid: "8035480723684566288",

  /* Shown as text only (never as review markup: Google ignores self-served ratings). Update now and then. */
  rating: { value: "5,0", count: 24, checkedOn: "decembrie 2026" },

  facebook: "https://www.facebook.com/onisamonumentefunerare",

  warrantyYears: 30,
  /* Google lists no opening hours, so the site invites a call before a visit instead of inventing a schedule. */
  hours: null as null | { days: string; time: string }[],

  areaServed: ["Recea", "Baia Mare", "județul Maramureș"],

  /* TODO before launch: legal entity as on the invoices. Shown in the footer only when filled in. */
  legal: {
    company: null as string | null, // e.g. "ONIȘA MONUMENTE SRL"
    cui: null as string | null, // e.g. "RO12345678"
    regCom: null as string | null, // e.g. "J24/123/2010"
  },
} as const;

export const telHref = `tel:${site.phone}`;
export const mapsUrl = `https://www.google.com/maps?cid=${site.googleCid}`;
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${site.geo.lat}%2C${site.geo.lng}`;
export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(`${site.name}, ${site.address.street}, ${site.address.locality}`)}&ll=${site.geo.lat},${site.geo.lng}&z=15&hl=ro&output=embed`;

const waNumber = site.phone.replace(/\D/g, "");

/** WhatsApp chat link, optionally with a prefilled message. */
export function whatsappHref(text?: string) {
  return `https://wa.me/${waNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

/** SMS link with a prefilled body. "?&body=" is the form both iOS and Android accept. */
export function smsHref(text?: string) {
  return `sms:${site.phone}${text ? `?&body=${encodeURIComponent(text)}` : ""}`;
}

/** The "write to us" link: WhatsApp when the number has it, SMS otherwise. */
export function messageHref(text?: string) {
  return site.whatsapp ? whatsappHref(text) : smsHref(text);
}

export const messageLabel = site.whatsapp ? "WhatsApp" : "SMS";

/** Absolute URL for a site path (canonical, sitemap, JSON-LD). Keeps the trailing slash the export uses. */
export function absUrl(pathname = "/") {
  const withSlash = pathname === "/" || pathname.endsWith("/") || /\.[a-z0-9]+$/i.test(pathname) ? pathname : `${pathname}/`;
  return new URL(withSlash, site.url).toString();
}
