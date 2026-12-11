"use client";

import { EASE, EASE_IN_OUT, gsap, MOTION_OK, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";

/**
 * The site's motion director. Server components only declare intent with
 * data attributes; this scans the page and wires each effect once. It lives
 * inside PageShell, which re-mounts it with every new page, so it always runs
 * after that page's markup is in place:
 *
 *   data-intro="0.2"   plays on load (hero), after the given delay in seconds
 *   data-lines         heading lines rise out of a mask
 *   data-reveal        block rises softly and fades in
 *   data-reveal-group  direct children do the same, one after another
 *   data-frame         photo frame uncovers from the bottom (like stone being
 *                      set), photo settles from 1.14x; `.sheen` frames then
 *                      catch one pass of light, like polished granite
 *   data-sheen         just the pass of light, when scrolled into view
 *   data-count="30"    number counts up once
 *   data-draw          SVG ornament: stalks draw, grains appear
 *
 * Calm on purpose: no scroll hijacking, no pinning, nothing loops except the
 * very slow warranty seal. With prefers-reduced-motion nothing runs and
 * everything is simply there.
 */
export function MotionDirector() {
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      const splits: SplitText[] = [];

      media.add(MOTION_OK, () => {
        const scroll = (el: Element, start = "top 88%") => ({ trigger: el, start, once: true });

        const splitLines = (el: HTMLElement, delay: number, onScroll: boolean) => {
          const split = SplitText.create(el, {
            type: "lines",
            mask: "lines",
            linesClass: "line",
            autoSplit: true,
            onSplit(self) {
              gsap.set(el, { visibility: "visible" });
              return gsap.from(self.lines, {
                yPercent: 108,
                duration: 1.15,
                ease: EASE,
                stagger: 0.1,
                delay,
                scrollTrigger: onScroll ? scroll(el) : undefined,
              });
            },
          });
          splits.push(split);
        };

        const revealFrame = (frame: HTMLElement, delay: number, onScroll: boolean) => {
          const inner = frame.querySelector<HTMLElement>("[data-frame-inner]") ?? frame;
          const img = frame.querySelector("img");
          const tl = gsap.timeline({
            delay,
            scrollTrigger: onScroll ? scroll(frame, "top 90%") : undefined,
            onComplete: () => frame.classList.add("is-lit"),
          });
          gsap.set(frame, { visibility: "visible" });
          tl.fromTo(inner, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.35, ease: EASE_IN_OUT });
          if (img) tl.fromTo(img, { scale: 1.14 }, { scale: 1, duration: 1.9, ease: EASE }, 0);
        };

        /* ---- intro: plays on load ---- */
        gsap.utils.toArray<HTMLElement>("[data-intro]").forEach((el) => {
          const delay = parseFloat(el.dataset.intro || "0") || 0;
          if (el.hasAttribute("data-lines")) splitLines(el, delay, false);
          else if (el.hasAttribute("data-frame")) revealFrame(el, delay, false);
          else gsap.fromTo(el, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 1, ease: EASE, delay });
        });

        /* ---- on scroll ---- */
        gsap.utils.toArray<HTMLElement>("[data-lines]:not([data-intro])").forEach((el) => splitLines(el, 0, true));

        gsap.utils.toArray<HTMLElement>("[data-reveal]:not([data-intro])").forEach((el) => {
          gsap.from(el, {
            y: 26,
            autoAlpha: 0,
            duration: 1,
            ease: EASE,
            delay: parseFloat(el.dataset.revealDelay ?? "0") || 0,
            scrollTrigger: scroll(el, "top 90%"),
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
          const items = Array.from(group.children).filter((c) => c.tagName !== "SCRIPT");
          gsap.from(items, {
            y: 30,
            autoAlpha: 0,
            duration: 0.95,
            ease: EASE,
            stagger: 0.09,
            scrollTrigger: scroll(group, "top 88%"),
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-frame]:not([data-intro])").forEach((frame) => revealFrame(frame, 0, true));

        gsap.utils.toArray<HTMLElement>("[data-sheen]").forEach((el) => {
          ScrollTrigger.create({ trigger: el, start: "top 78%", once: true, onEnter: () => el.classList.add("is-lit") });
        });

        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          const target = parseFloat(el.dataset.count ?? "0");
          const state = { value: 0 };
          el.textContent = "0";
          gsap.to(state, {
            value: target,
            duration: 2.2,
            ease: "power2.out",
            scrollTrigger: scroll(el, "top 90%"),
            onUpdate: () => {
              el.textContent = String(Math.round(state.value));
            },
          });
        });

        gsap.utils.toArray<SVGElement>("[data-draw]").forEach((svg) => {
          const strokes = svg.querySelectorAll<SVGGeometryElement>("path, line");
          const grains = svg.querySelectorAll("ellipse, rect");
          const tl = gsap.timeline({ scrollTrigger: scroll(svg, "top 92%") });
          strokes.forEach((s) => {
            const length = s.getTotalLength();
            gsap.set(s, { strokeDasharray: length, strokeDashoffset: length });
          });
          tl.to(strokes, { strokeDashoffset: 0, duration: 1.4, ease: EASE_IN_OUT, stagger: 0.05 });
          tl.from(grains, { autoAlpha: 0, scale: 0.4, transformOrigin: "50% 50%", duration: 0.5, ease: EASE, stagger: 0.012 }, 0.45);
        });

        return () => {
          splits.forEach((s) => s.revert());
        };
      });

      /* Web fonts change line breaks and heights: re-measure once they are in. */
      document.fonts?.ready.then(() => ScrollTrigger.refresh());

      return () => media.revert();
    },
    { dependencies: [] },
  );

  return null;
}
