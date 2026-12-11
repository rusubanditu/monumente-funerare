"use client";

import { useEffect, useState } from "react";
import { ScrollTrigger } from "@/lib/gsap";

const SIZES = [
  { id: "normal", label: "A", name: "Text normal", className: "text-[0.95rem]" },
  { id: "mare", label: "A+", name: "Text mare", className: "text-[1.1rem]" },
  { id: "foarte-mare", label: "A++", name: "Text foarte mare", className: "text-[1.25rem]" },
] as const;

type SizeId = (typeof SIZES)[number]["id"];
const KEY = "text-size";

/**
 * "Mărimea textului": three steps that scale the whole site (everything is in
 * rem). Many visitors would never find the browser zoom; this sits in plain
 * sight. The choice is remembered and applied before first paint (layout.tsx).
 */
export function TextSizeControl({ dark = false, showLabel = true }: { dark?: boolean; showLabel?: boolean }) {
  const [size, setSize] = useState<SizeId>("normal");

  useEffect(() => {
    const current = document.documentElement.dataset.text as SizeId | undefined;
    if (current) setSize(current);
  }, []);

  function choose(id: SizeId) {
    setSize(id);
    const root = document.documentElement;
    try {
      if (id === "normal") {
        delete root.dataset.text;
        localStorage.removeItem(KEY);
      } else {
        root.dataset.text = id;
        localStorage.setItem(KEY, id);
      }
    } catch {
      /* private mode: still applies for this visit */
    }
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }

  return (
    <div role="group" aria-label="Mărimea textului" className="inline-flex items-center gap-2">
      {showLabel ? <span className={dark ? "text-on-dark-muted" : "text-muted"}>Mărimea textului:</span> : null}
      <span className={`inline-flex rounded-[10px] p-0.5 ${dark ? "bg-white/5 ring-1 ring-white/10" : "bg-ivory-2 ring-1 ring-line"}`}>
        {SIZES.map((s) => {
          const active = size === s.id;
          return (
            <button
              key={s.id}
              type="button"
              aria-pressed={active}
              aria-label={s.name}
              title={s.name}
              onClick={() => choose(s.id)}
              className={`min-h-9 min-w-11 rounded-[8px] px-2 font-bold leading-none transition-colors ${s.className} ${
                active
                  ? dark
                    ? "bg-gold-2 text-granite-950"
                    : "bg-granite-900 text-on-dark"
                  : dark
                    ? "text-on-dark-2 hover:bg-white/10"
                    : "text-ink-2 hover:bg-white"
              }`}
            >
              {s.label}
            </button>
          );
        })}
      </span>
    </div>
  );
}
