"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

/* One registration point. Import gsap from here, never from "gsap" directly. */
gsap.registerPlugin(ScrollTrigger, SplitText, Flip, useGSAP);

if (typeof window !== "undefined") {
  /* Phone address bars showing/hiding must not re-layout every trigger. */
  ScrollTrigger.config({ ignoreMobileResize: true });
}

/*
 * Motion vocabulary: slow, settling, never bouncy. Things arrive the way a
 * stone is set down: a little rise, then stillness.
 */
export const EASE = "power3.out";
export const EASE_IN_OUT = "power2.inOut";
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

export { Flip, gsap, ScrollTrigger, SplitText, useGSAP };
