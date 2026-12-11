import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { introDelay, Rise } from "@/components/ui/rise";

type Part = string | { text: string; className?: string };

/**
 * Header of every inner page: breadcrumb trail, the page's single H1 (words
 * rising, CSS only), a lead and optional actions; optionally a picture or
 * seal on the side. Light (stone) or dark (granite).
 */
export function PageHeader({
  crumbs,
  eyebrow,
  title,
  lead,
  children,
  aside,
  tone = "light",
}: {
  crumbs: { name: string; path: string }[];
  eyebrow?: string;
  title: Part[];
  lead?: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <section className={dark ? "granite on-dark" : "stone border-b border-line"} aria-labelledby="page-title">
      <div
        className={`wrap grid gap-12 pt-8 pb-14 sm:pt-10 lg:pb-20 ${aside ? "lg:grid-cols-[1.25fr_0.75fr] lg:items-center lg:gap-16" : ""}`}
      >
        <div>
          <div className="intro">
            <Breadcrumbs items={crumbs} dark={dark} />
          </div>
          {eyebrow ? (
            <p className="eyebrow intro mt-9" style={introDelay(0.05)}>
              {eyebrow}
            </p>
          ) : null}
          <Rise id="page-title" className="t-h1 mt-5" parts={title} delay={0.12} />
          {lead ? (
            <div className={`t-lead intro mt-6 max-w-2xl ${dark ? "text-on-dark-2" : "t-muted"}`} style={introDelay(0.55)}>
              {lead}
            </div>
          ) : null}
          {children ? (
            <div className="intro mt-9" style={introDelay(0.75)}>
              {children}
            </div>
          ) : null}
        </div>
        {aside ? (
          <div className="intro" style={introDelay(0.35)}>
            {aside}
          </div>
        ) : null}
      </div>
    </section>
  );
}
