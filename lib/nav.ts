/** Flat navigation on purpose: every model type is one click away, no hover menus to chase. */
export const mainNav = [
  { href: "/monumente/monumente-simple/", label: "Monumente simple" },
  { href: "/monumente/monumente-duble/", label: "Monumente duble" },
  { href: "/monumente/morminte-simple/", label: "Morminte simple" },
  { href: "/monumente/morminte-duble/", label: "Morminte duble" },
  { href: "/servicii/", label: "Servicii" },
  { href: "/garantie-30-ani/", label: "Garanție" },
  { href: "/contact/", label: "Contact" },
] as const;

export const moreNav = [
  { href: "/monumente/", label: "Toate modelele" },
  { href: "/ghid-monument-funerar/", label: "Ghid: cum alegeți un monument" },
] as const;

/** Compare paths regardless of the trailing slash. */
export function samePath(a: string, b: string) {
  const strip = (p: string) => (p.length > 1 ? p.replace(/\/+$/, "") : p);
  return strip(a) === strip(b);
}

export function isActive(pathname: string, href: string) {
  if (samePath(href, "/")) return samePath(pathname, "/");
  return samePath(pathname, href) || pathname.startsWith(href);
}
