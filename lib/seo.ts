import type { Metadata } from "next";
import { type Category, categories, categoryPath, type Photo } from "@/lib/catalog";
import type { Faq } from "@/lib/faq";
import { largestJpeg } from "@/lib/media";
import { absUrl, mapsUrl, site } from "@/lib/site";

export const siteDescription =
  "Monumente și morminte din granit, simple sau duble, cavouri și plăci comemorative, lucrate și montate de noi, cu garanție scrisă 30 de ani. Showroom în Recea, lângă Baia Mare. Tel. 0742 904 162.";

/** Per-page metadata: title, description, canonical and social cards. */
export function pageMetadata({
  path,
  title,
  description,
  image = "/og/acasa.jpg",
  absoluteTitle = false,
}: {
  path: string;
  title: string;
  description: string;
  image?: string;
  absoluteTitle?: boolean;
}): Metadata {
  const url = absUrl(path);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: site.name,
      locale: "ro_RO",
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

const warranty = {
  "@type": "WarrantyPromise",
  durationOfWarranty: { "@type": "QuantitativeValue", value: site.warrantyYears, unitCode: "ANN" },
};

/**
 * The business. "Store" is the closest LocalBusiness type for a monument
 * maker with a showroom. No aggregateRating on purpose: Google ignores
 * self-served review markup and may treat it as spam.
 */
export function businessLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Store",
    "@id": absUrl("/#business"),
    name: site.name,
    alternateName: site.brand,
    slogan: site.tagline,
    description: siteDescription,
    url: absUrl("/"),
    telephone: site.phone,
    image: [absUrl("/og/acasa.jpg"), absUrl(largestJpeg("showroom/showroom-monumente-onisa-recea"))],
    logo: absUrl("/icon-512.png"),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      postalCode: site.address.postalCode,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: mapsUrl,
    areaServed: [
      { "@type": "City", name: "Baia Mare" },
      { "@type": "City", name: "Recea" },
      { "@type": "AdministrativeArea", name: "Județul Maramureș" },
    ],
    sameAs: [site.facebook],
    knowsAbout: [
      "monumente funerare",
      "monumente funerare simple",
      "monumente funerare duble",
      "cruci funerare din granit",
      "morminte din granit",
      "morminte duble",
      "cavouri betonate",
      "plăci comemorative din granit",
      "scris pe cruce în cimitir",
      "demolare mormânt vechi",
      "gravură pe granit",
      "portrete gravate",
      "montaj monumente funerare",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Monumente funerare din granit",
      itemListElement: categories.map((c) => ({
        "@type": "Offer",
        url: absUrl(categoryPath(c.slug)),
        itemOffered: { "@type": "Service", name: c.title, description: c.lede, provider: { "@id": absUrl("/#business") } },
        warranty,
      })),
    },
  };
}

export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absUrl("/#website"),
    name: site.name,
    alternateName: site.brand,
    url: absUrl("/"),
    inLanguage: site.locale,
    publisher: { "@id": absUrl("/#business") },
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absUrl(item.path),
    })),
  };
}

export function faqLd(items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

/** A gallery page: the photographed models as ImageObjects (helps Google Images, where people browse models). */
export function galleryLd({ path, name, description, items }: { path: string; name: string; description: string; items: Photo[] }) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": absUrl(`${path}#page`),
    url: absUrl(path),
    name,
    description,
    inLanguage: site.locale,
    isPartOf: { "@id": absUrl("/#website") },
    about: { "@id": absUrl("/#business") },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "ImageObject",
          contentUrl: absUrl(largestJpeg(p.key)),
          name: `${p.code} · ${p.title}`,
          caption: p.caption,
          description: p.alt,
          creditText: site.name,
          creator: { "@type": "Organization", name: site.name },
          copyrightNotice: site.name,
        },
      })),
    },
  };
}

export function categoryServiceLd(c: Category) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: c.title,
    description: c.seoDescription,
    serviceType: "Execuție și montaj monumente funerare",
    provider: { "@id": absUrl("/#business") },
    areaServed: { "@type": "AdministrativeArea", name: "Județul Maramureș" },
    url: absUrl(categoryPath(c.slug)),
    offers: { "@type": "Offer", warranty },
  };
}
