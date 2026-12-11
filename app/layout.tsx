import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond, Source_Sans_3 } from "next/font/google";
import type { ReactNode } from "react";
import { CallBar } from "@/components/layout/call-bar";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import type { MenuThumb } from "@/components/layout/mobile-menu";
import { PageShell } from "@/components/motion/page-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { categories, categoryPath, photo } from "@/lib/catalog";
import { media } from "@/lib/media";
import { businessLd, siteDescription, websiteLd } from "@/lib/seo";
import { site } from "@/lib/site";
import "./globals.css";

/* All three with latin-ext: Romanian needs ă â î ș ț. */
const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const source = Source_Sans_3({
  subsets: ["latin", "latin-ext"],
  variable: "--font-source",
  display: "swap",
});
const cinzel = Cinzel({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} – monumente și morminte din granit, Recea, lângă Baia Mare`,
    template: `%s · ${site.brand}`,
  },
  description: siteDescription,
  applicationName: site.brand,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "Monumente funerare",
  formatDetection: { telephone: false, address: false, email: false },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "ro_RO",
    url: site.url,
    images: [{ url: "/og/acasa.jpg", width: 1200, height: 630, alt: site.name }],
  },
  other: {
    "geo.region": "RO-MM",
    "geo.placename": `${site.address.locality}, ${site.address.region}`,
    "geo.position": `${site.geo.lat};${site.geo.lng}`,
    ICBM: `${site.geo.lat}, ${site.geo.lng}`,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f7f4ee",
  colorScheme: "light",
};

/*
 * Runs before first paint: restores the chosen text size (no jump) and turns
 * on scroll reveals only for visitors whose system allows motion.
 */
const bootScript = `(function(){var d=document.documentElement;try{var t=localStorage.getItem("text-size");if(t==="mare"||t==="foarte-mare")d.setAttribute("data-text",t)}catch(e){}if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: no-preference)").matches)d.classList.add("js-motion")})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  const thumbs: MenuThumb[] = categories.map((c) => ({
    href: categoryPath(c.slug),
    label: c.name,
    src: media(c.cover),
    focus: photo(c.cover).focus,
  }));

  return (
    <html lang="ro" className={`${cormorant.variable} ${source.variable} ${cinzel.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <JsonLd data={businessLd()} />
        <JsonLd data={websiteLd()} />
        <Header thumbs={thumbs} />
        <main id="continut" tabIndex={-1} className="outline-none">
          <PageShell>{children}</PageShell>
        </main>
        <Footer />
        <CallBar />
      </body>
    </html>
  );
}
