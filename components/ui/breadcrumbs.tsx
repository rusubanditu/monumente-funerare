import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbLd } from "@/lib/seo";

/** Visible trail + BreadcrumbList structured data from the same list. */
export function Breadcrumbs({ items, dark = false }: { items: { name: string; path: string }[]; dark?: boolean }) {
  return (
    <nav aria-label="Sunteți aici" className="t-small">
      <JsonLd data={breadcrumbLd(items)} />
      <ol className={`flex flex-wrap items-center gap-x-2 gap-y-1 ${dark ? "text-on-dark-muted" : "text-muted"}`}>
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className={dark ? "text-on-dark" : "text-ink"}>
                  {item.name}
                </span>
              ) : (
                <>
                  <Link href={item.path} className="underline decoration-1 underline-offset-4 hover:no-underline">
                    {item.name}
                  </Link>
                  <span aria-hidden="true">/</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
