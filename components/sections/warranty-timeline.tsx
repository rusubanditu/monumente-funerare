"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const STEPS = [
  { at: 0, label: "Anul 0", text: "La montaj, cele două arată la fel. Diferența e sub pământ și pe hârtie." },
  { at: 3, label: "Anul 3", text: "Câteva ierni pun fundația la încercare. Cea subțire începe să cedeze." },
  { at: 10, label: "Anul 10", text: "Literele vopsite pălesc, piatra se înclină. Fără garanție, reparația e a dumneavoastră." },
  { at: 30, label: "Anul 30", text: "Nepoții găsesc monumentul drept și literele întregi. Iar dacă apare ceva, ne sună." },
];

/** One stele in cross-section: the ground, the foundation you never see, the stone you always see. */
function Scene({ kind }: { kind: "ok" | "risk" }) {
  const ok = kind === "ok";
  const id = `tl-${kind}`;
  return (
    <svg viewBox="0 0 220 250" className="h-auto w-full" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-stone`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3a3a40" />
          <stop offset="0.45" stopColor="#18181b" />
          <stop offset="1" stopColor="#0b0b0c" />
        </linearGradient>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7ebc8" />
          <stop offset="0.5" stopColor="#dcc07e" />
          <stop offset="1" stopColor="#b98f46" />
        </linearGradient>
        <pattern id={`${id}-soil`} width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="3" r="0.7" fill="#5c5247" />
          <circle cx="6" cy="7" r="0.5" fill="#4a4239" />
        </pattern>
      </defs>

      {/* soil, cut open */}
      <rect x="0" y="200" width="220" height="50" fill="#221f1c" />
      <rect x="0" y="200" width="220" height="50" fill={`url(#${id}-soil)`} />

      {/* foundation: thick and wide, or thin and short */}
      {ok ? (
        <rect x="34" y="201" width="152" height="38" rx="2" fill="#77736b" stroke="#9a958b" strokeWidth="1" />
      ) : null}

      <g className={ok ? undefined : "tl-risk-stone"} data-risk-stone={ok ? undefined : true}>
        {ok ? null : <rect x="56" y="201" width="108" height="9" rx="1.5" fill="#6b675f" />}
        {/* plinth */}
        <rect x="48" y="183" width="124" height="18" rx="2" fill={`url(#${id}-stone)`} stroke="#4a4a50" strokeWidth="0.8" />
        {/* stele */}
        <path d="M70 183V82a40 40 0 0 1 80 0v101Z" fill={`url(#${id}-stone)`} stroke="#55555c" strokeWidth="1" />
        <path d="M76 178V84a34 34 0 0 1 22-31.7" fill="none" stroke="rgb(255 255 255 / 0.12)" strokeWidth="2" strokeLinecap="round" />
        {/* engraving */}
        <g className={ok ? undefined : "tl-risk-letters"} data-risk-letters={ok ? undefined : true} fill={`url(#${id}-gold)`}>
          <rect x="108" y="58" width="4" height="34" rx="1" />
          <rect x="99" y="67" width="22" height="4" rx="1" />
          <rect x="88" y="108" width="44" height="5" rx="2" />
          <rect x="95" y="120" width="30" height="4" rx="2" />
          <rect x="90" y="140" width="40" height="4" rx="2" />
          <rect x="97" y="151" width="26" height="4" rx="2" />
        </g>
        {ok ? null : (
          <path
            className="tl-crack"
            data-crack
            d="M150 112l-9 13 6 9-11 15 5 8-8 12"
            fill="none"
            stroke="#d6cfc2"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="70"
            strokeDashoffset="70"
            opacity="0.75"
          />
        )}
      </g>

      {/* ground line, drawn over everything so sinking shows */}
      <path d="M0 200.5H220" stroke="#8d8576" strokeWidth="1.4" />
      {/* grass ticks */}
      <path d="M12 200l2-5M16 200l1-4M196 200l2-5M201 200l1-4M206 200l-1-4" stroke="#6f7a5a" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

/**
 * The warranty, told in thirty years of scrolling: the same stone set twice,
 * once with a proper foundation and a written warranty, once without. As the
 * reader scrolls, the years count up and the second one settles and leans.
 *
 * Scrubbed by scroll (not pinned, never hijacked). Without motion (or
 * without JavaScript) the final state, year 30, is simply shown.
 */
export function WarrantyTimeline() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(el);
        const year = q("[data-year]")[0] as HTMLElement;
        const steps = q(".tl-step") as HTMLElement[];
        const state = { year: 0 };
        el.classList.add("tl-dim");

        const paint = () => {
          const y = Math.round(state.year);
          year.textContent = String(y);
          let active = 0;
          STEPS.forEach((s, i) => {
            if (y >= s.at) active = i;
          });
          steps.forEach((s, i) => s.classList.toggle("is-active", i === active));
        };

        gsap.set(q("[data-risk-stone]"), { svgOrigin: "48 201" });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: el, start: "top 72%", end: "bottom 55%", scrub: 0.8 },
        });
        tl.fromTo(state, { year: 0 }, { year: 30, duration: 1, onUpdate: paint }, 0)
          .fromTo(q("[data-progress]"), { scaleX: 0 }, { scaleX: 1, duration: 1, transformOrigin: "0% 50%" }, 0)
          .fromTo(q("[data-risk-letters]"), { opacity: 1 }, { opacity: 0.2, duration: 0.45 }, 0.3)
          .fromTo(q("[data-risk-stone]"), { rotation: 0, y: 0 }, { rotation: 6.5, y: 5, duration: 0.7, ease: "power2.in" }, 0.12)
          .fromTo(q("[data-crack]"), { strokeDashoffset: 70 }, { strokeDashoffset: 0, duration: 0.3 }, 0.42);

        paint();
        return () => el.classList.remove("tl-dim");
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="tl" data-reveal>
      <div className="flex flex-col items-center text-center">
        <p className="eyebrow justify-center">Același monument, 30 de ani mai târziu</p>
        <p className="mt-3 font-display text-[clamp(3.2rem,9vw,5.5rem)] leading-none font-semibold" aria-hidden="true">
          <span className="text-on-dark-muted">Anul </span>
          <span className="t-gold tabular-nums" data-year>
            30
          </span>
        </p>
        <div className="mt-5 h-[3px] w-full max-w-md overflow-hidden rounded-full bg-white/10" aria-hidden="true">
          <div className="h-full w-full rounded-full" style={{ background: "var(--foil-h)" }} data-progress />
        </div>
      </div>

      <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-4 sm:gap-10">
        <figure className="text-center">
          <figcaption className="mb-3">
            <span className="block font-bold text-gold-1 sm:text-[1.15rem]">Cu garanție scrisă</span>
            <span className="block text-[0.92rem] text-on-dark-muted sm:text-[1rem]">fundație solidă, litere gravate</span>
          </figcaption>
          <Scene kind="ok" />
        </figure>
        <figure className="text-center">
          <figcaption className="mb-3">
            <span className="block font-bold text-on-dark-2 sm:text-[1.15rem]">Fără garanție</span>
            <span className="block text-[0.92rem] text-on-dark-muted sm:text-[1rem]">fundație subțire, litere vopsite</span>
          </figcaption>
          <Scene kind="risk" />
        </figure>
      </div>

      <ol className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s) => (
          <li key={s.at} className="tl-step rounded-[12px] border border-line-dark p-5">
            <p className="font-inscription text-[0.85rem] font-semibold tracking-[0.14em] text-gold-2">{s.label}</p>
            <p className="mt-2 text-on-dark-2">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
