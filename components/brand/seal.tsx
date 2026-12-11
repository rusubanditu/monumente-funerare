import { site } from "@/lib/site";

/**
 * The warranty seal: a gilded "30" on polished granite, its ring of
 * inscription capitals turning very slowly (stops with reduced motion).
 * `id` keeps gradient/path ids unique when two seals share a page.
 */
export function Seal({ id = "seal", className = "" }: { id?: string; className?: string }) {
  const r = 79;
  const circumference = 2 * Math.PI * r;
  const ring = `GARANȚIE SCRISĂ • ${site.warrantyYears} DE ANI • MONUMENTE ONIȘA • `;
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label={`Garanție scrisă ${site.warrantyYears} de ani`}>
      <defs>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7ebc8" />
          <stop offset="0.4" stopColor="#e2c787" />
          <stop offset="0.66" stopColor="#b98f46" />
          <stop offset="1" stopColor="#ead49c" />
        </linearGradient>
        <radialGradient id={`${id}-face`} cx="50%" cy="30%" r="75%">
          <stop offset="0" stopColor="#34343a" />
          <stop offset="0.55" stopColor="#151517" />
          <stop offset="1" stopColor="#0a0a0b" />
        </radialGradient>
        <path id={`${id}-path`} d={`M100,100 m-${r},0 a${r},${r} 0 1,1 ${2 * r},0 a${r},${r} 0 1,1 -${2 * r},0`} />
      </defs>
      <circle cx="100" cy="100" r="98" fill={`url(#${id}-face)`} />
      <circle cx="100" cy="100" r="96.5" fill="none" stroke={`url(#${id}-gold)`} strokeWidth="2" />
      <circle cx="100" cy="100" r="63" fill="none" stroke={`url(#${id}-gold)`} strokeWidth="1" opacity="0.75" />
      <g className="seal-ring">
        <text fill={`url(#${id}-gold)`} fontSize="12.2" fontWeight="600" style={{ fontFamily: "var(--font-inscription)" }}>
          <textPath href={`#${id}-path`} textLength={circumference - 6} lengthAdjust="spacing">
            {ring}
          </textPath>
        </text>
      </g>
      <text x="100" y="78" textAnchor="middle" fontSize="10.5" letterSpacing="2.4" fill="#dcc07e" style={{ fontFamily: "var(--font-inscription)" }}>
        GARANȚIE
      </text>
      <text x="100" y="125" textAnchor="middle" fontSize="60" fontWeight="600" fill={`url(#${id}-gold)`} style={{ fontFamily: "var(--font-display)" }}>
        {site.warrantyYears}
      </text>
      <text x="100" y="144" textAnchor="middle" fontSize="11" letterSpacing="3" fill="#dcc07e" style={{ fontFamily: "var(--font-inscription)" }}>
        DE ANI
      </text>
    </svg>
  );
}
