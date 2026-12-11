import { site } from "@/lib/site";

/*
 * The showroom sign, redrawn as SVG: a stele with a chamfered top on a
 * plinth, flanked by wheat ears (resurrection, in the Orthodox tradition),
 * above a long rule. Wordmark in inscription capitals.
 */

type Point = [number, number];

/** One wheat ear: a stalk and paired grains on its outer part, ending in a tip grain. */
function ear(from: Point, to: Point, grains: number, start = 0.35) {
  const [x1, y1] = from;
  const [x2, y2] = to;
  const len = Math.hypot(x2 - x1, y2 - y1);
  const dx = (x2 - x1) / len;
  const dy = (y2 - y1) / len;
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  const out: { cx: number; cy: number; rot: number }[] = [];
  for (let i = 0; i < grains; i++) {
    const t = start + ((1 - start) * i) / grains;
    const px = x1 + (x2 - x1) * t;
    const py = y1 + (y2 - y1) * t;
    for (const side of [-1, 1]) {
      out.push({
        cx: +(px - dy * 2.1 * side + dx * 1.6).toFixed(2),
        cy: +(py + dx * 2.1 * side + dy * 1.6).toFixed(2),
        rot: +(angle - 38 * side).toFixed(1),
      });
    }
  }
  out.push({ cx: +(x2 + dx * 1.4).toFixed(2), cy: +(y2 + dy * 1.4).toFixed(2), rot: +angle.toFixed(1) });
  return { stalk: `M${x1} ${y1} L${x2} ${y2}`, grains: out };
}

const EARS = [
  ear([63, 51], [58, 17], 5, 0.3),
  ear([97, 51], [102, 17], 5, 0.3),
  ear([67, 53.5], [24, 31], 6, 0.42),
  ear([93, 53.5], [136, 31], 6, 0.42),
];

export function Wheat({ className = "", drawn = false }: { className?: string; drawn?: boolean }) {
  return (
    <g className={className} data-wheat={drawn || undefined}>
      {EARS.map((e, i) => (
        <g key={i}>
          <path d={e.stalk} fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" />
          {e.grains.map((g, j) => (
            <ellipse key={j} cx={g.cx} cy={g.cy} rx={3.1} ry={1.25} transform={`rotate(${g.rot} ${g.cx} ${g.cy})`} fill="currentColor" />
          ))}
        </g>
      ))}
    </g>
  );
}

/** Stele + wheat + rule. viewBox 160x60. */
export function LogoMark({ className = "", title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 160 60" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} focusable="false">
      {title ? <title>{title}</title> : null}
      <Wheat />
      <path d="M68.5 50V15.5L74 8.5h12l5.5 7V50Z" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinejoin="round" />
      <path d="M72 48.2V16.8L75.8 12h8.4l3.8 4.8v31.4Z" fill="currentColor" />
      <rect x="64" y="50" width="32" height="3.4" rx="0.6" fill="currentColor" />
      <path d="M4 57.2H156" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
    </svg>
  );
}

/**
 * Header lockup that adapts to the room it has. It must sit inside an
 * `@container` (the header bar). The steps are in rem, so they follow the
 * visitor's text size (A, A+, A++): bigger text, simpler lockup, and the bar
 * never runs off the screen.
 *   narrowest        the words only, on two lines
 *   >= 19.75rem      + the mark
 *   >= 33.5rem       the words on one line, + the tagline
 *   >= 39.5rem       larger mark and words
 * Keep in step with the button steps in components/layout/header.tsx.
 */
export function HeaderLogo() {
  return (
    <span className="flex items-center gap-[0.6rem] @min-[33.5rem]:gap-3">
      <LogoMark className="hidden h-auto w-[3.4rem] shrink-0 @min-[19.75rem]:block @min-[33.5rem]:w-[3.9rem] @min-[39.5rem]:w-[4.4rem]" />
      <span className="flex min-w-0 flex-col">
        <span className="w-min font-inscription text-[1.02rem] leading-[1.08] font-bold tracking-[0.03em] @min-[33.5rem]:w-auto @min-[33.5rem]:text-[1.12rem] @min-[33.5rem]:leading-none @min-[39.5rem]:text-[1.28rem]">
          MONUMENTE ONIȘA
        </span>
        <span className="mt-1.5 hidden font-inscription text-[0.6rem] leading-none font-semibold tracking-[0.16em] whitespace-nowrap @min-[33.5rem]:block @min-[39.5rem]:text-[0.66rem]">
          {site.tagline.toUpperCase()}
        </span>
      </span>
    </span>
  );
}

/** Header/footer lockup. `stacked` centres the mark above the words (footer), otherwise side by side. */
export function Logo({ stacked = false, className = "" }: { stacked?: boolean; className?: string }) {
  if (stacked) {
    return (
      <span className={`inline-flex flex-col items-center text-center ${className}`}>
        <LogoMark className="h-auto w-36" />
        <span className="mt-2 font-inscription text-[1.6rem] font-bold leading-none tracking-[0.04em]">MONUMENTE ONIȘA</span>
        <span className="mt-2 font-inscription text-[0.72rem] font-semibold tracking-[0.18em]">• {site.tagline.toUpperCase()} •</span>
      </span>
    );
  }
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark className="h-auto w-[3.9rem] shrink-0 sm:w-[4.4rem]" />
      <span className="flex flex-col">
        <span className="font-inscription text-[1.12rem] font-bold leading-none tracking-[0.03em] sm:text-[1.28rem]">MONUMENTE ONIȘA</span>
        <span className="mt-1.5 font-inscription text-[0.6rem] font-semibold leading-none tracking-[0.16em] sm:text-[0.66rem]">
          {site.tagline.toUpperCase()}
        </span>
      </span>
    </span>
  );
}
