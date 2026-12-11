"use client";

import Link from "next/link";
import { type PointerEvent, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CloseIcon,
  MessageIcon,
  PenIcon,
  PhoneIcon,
  ZoomIcon,
  ZoomOutIcon,
} from "@/components/ui/icons";
import { Photo } from "@/components/ui/photo";
import { EASE, Flip, gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import type { PhotoSource } from "@/lib/media";
import { messageHref, messageLabel, site, telHref } from "@/lib/site";

export type GalleryItem = {
  key: string;
  code: string;
  title: string;
  alt: string;
  caption: string;
  category: string;
  categoryName: string;
  src: PhotoSource;
  focus?: string;
};

type Filter = { id: string; label: string };

const ALL = "toate";

function motionOk() {
  return typeof window !== "undefined" && window.matchMedia(MOTION_OK).matches;
}

/**
 * Model gallery: arched thumbnails with their code, optional filters by
 * kind (animated with GSAP Flip), and a full-screen viewer built on the
 * native <dialog> (focus trap, Esc, back button on Android all for free).
 *
 * In the viewer: big labelled buttons, arrow keys, swipe, zoom, and the
 * three ways to act on a model: call (saying its code), write, or ask for an
 * offer with the code already filled in. `#C-07` in the address opens that
 * model directly, so a link to one model can be sent to the family.
 */
export function Gallery({
  items,
  filters,
  showCategory = false,
  sizes = "(min-width: 1280px) 300px, (min-width: 768px) 31vw, 47vw",
  priorityCount = 0,
}: {
  items: GalleryItem[];
  filters?: Filter[];
  showCategory?: boolean;
  sizes?: string;
  priorityCount?: number;
}) {
  const [filter, setFilter] = useState(ALL);
  const [current, setCurrent] = useState<number | null>(null);
  const [zoom, setZoom] = useState(false);

  const root = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLUListElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const flipState = useRef<ReturnType<typeof Flip.getState> | null>(null);
  const lazyReveal = useRef<ScrollTrigger[]>([]);
  const swipe = useRef<{ x: number; y: number } | null>(null);

  const visible = useMemo(() => (filter === ALL ? items : items.filter((i) => i.category === filter)), [items, filter]);
  const counts = useMemo(() => {
    const map: Record<string, number> = { [ALL]: items.length };
    for (const i of items) map[i.category] = (map[i.category] ?? 0) + 1;
    return map;
  }, [items]);

  const item = current === null ? null : visible[current];

  /* ---------- soft reveal of thumbnails below the first screen ---------- */
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const cells = gsap.utils.toArray<HTMLElement>(".g-item:not([hidden])", grid.current);
        const below = cells.filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.95);
        if (!below.length) return;
        gsap.set(below, { autoAlpha: 0, y: 34 });
        lazyReveal.current = ScrollTrigger.batch(below, {
          start: "top 94%",
          once: true,
          onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.95, ease: EASE, stagger: 0.08, overwrite: true }),
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  /** Before re-arranging, finish any pending reveal so nothing stays invisible. */
  const settleReveals = useCallback(() => {
    lazyReveal.current.forEach((t) => t.kill());
    lazyReveal.current = [];
    const cells = grid.current?.querySelectorAll(".g-item");
    if (cells) gsap.set(cells, { clearProps: "opacity,visibility,transform" });
  }, []);

  function choose(id: string) {
    if (id === filter) return;
    settleReveals();
    if (grid.current && motionOk()) flipState.current = Flip.getState(grid.current.querySelectorAll(".g-item"));
    setFilter(id);
  }

  useLayoutEffect(() => {
    const state = flipState.current;
    if (!state) return;
    flipState.current = null;
    Flip.from(state, {
      duration: 0.75,
      ease: "power3.inOut",
      absolute: true,
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: EASE, stagger: 0.035, delay: 0.15 }),
      onLeave: (els) => gsap.to(els, { autoAlpha: 0, scale: 0.94, duration: 0.35, ease: "power2.in" }),
      onComplete: () => ScrollTrigger.refresh(),
    });
  }, [filter]);

  /* ---------- viewer ---------- */
  const setHash = useCallback((code: string | null) => {
    const url = `${window.location.pathname}${window.location.search}${code ? `#${code}` : ""}`;
    window.history.replaceState(window.history.state, "", url);
  }, []);

  const openAt = useCallback((index: number) => {
    setCurrent(index);
    setZoom(false);
  }, []);

  /* Open the native modal once the chosen model is rendered inside it. */
  useLayoutEffect(() => {
    const d = dialog.current;
    if (current !== null && d && !d.open) d.showModal();
  }, [current]);

  const go = useCallback(
    (delta: number) => {
      setZoom(false);
      setCurrent((i) => (i === null ? i : (i + delta + visible.length) % visible.length));
    },
    [visible.length],
  );

  /* Keep the address in step with the model on screen. */
  useEffect(() => {
    if (item) setHash(item.code);
  }, [item, setHash]);

  /* Open the model named in the address (#C-07) on arrival. */
  useEffect(() => {
    const code = decodeURIComponent(window.location.hash.slice(1));
    if (!code) return;
    const index = items.findIndex((i) => i.code === code);
    if (index >= 0) openAt(index);
    // Run once, on arrival.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function onClose() {
    setCurrent(null);
    setZoom(false);
    setHash(null);
  }

  /* Zoom: twice the width, scrolled to the middle so the detail is where the eye already is. */
  useLayoutEffect(() => {
    const s = stage.current;
    if (!s || !zoom) return;
    requestAnimationFrame(() => {
      s.scrollLeft = (s.scrollWidth - s.clientWidth) / 2;
      s.scrollTop = (s.scrollHeight - s.clientHeight) / 2;
    });
  }, [zoom, current]);

  function onPointerDown(e: PointerEvent) {
    if (zoom || e.pointerType === "mouse") return;
    swipe.current = { x: e.clientX, y: e.clientY };
  }
  function onPointerUp(e: PointerEvent) {
    const start = swipe.current;
    swipe.current = null;
    if (!start || zoom) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) go(dx < 0 ? 1 : -1);
  }

  const askText = item ? `Bună ziua! Mă interesează modelul ${item.code} (${item.title}). Aș dori mai multe detalii și un preț.` : "";

  return (
    <div ref={root}>
      {filters ? (
        <div role="group" aria-label="Alegeți tipul de monument" className="-mx-[var(--gutter)] mb-8 overflow-x-auto px-[var(--gutter)] pb-2 sm:mx-0 sm:px-0">
          <div className="flex w-max gap-2.5 sm:w-auto sm:flex-wrap">
            {[{ id: ALL, label: "Toate" }, ...filters].map((f) => (
              <button key={f.id} type="button" className="chip" aria-pressed={filter === f.id} onClick={() => choose(f.id)}>
                {f.label}
                <span className="count">{counts[f.id] ?? 0}</span>
              </button>
            ))}
          </div>
        </div>
      ) : null}

      <p className="sr-only" aria-live="polite">
        {filters ? `${visible.length} modele afișate` : ""}
      </p>

      <ul ref={grid} className="grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 md:grid-cols-3 xl:grid-cols-4 xl:gap-x-6">
        {items.map((it, i) => {
          const shown = filter === ALL || it.category === filter;
          const index = shown ? visible.indexOf(it) : -1;
          return (
            <li key={it.key} id={it.code} className="g-item scroll-mt-32" hidden={!shown}>
              <button
                type="button"
                aria-haspopup="dialog"
                className="group block w-full rounded-[var(--radius)] text-left"
                onClick={() => openAt(index)}
              >
                <span className="frame arch sheen sheen-hover block aspect-[4/5] shadow-[0_24px_40px_-30px_rgb(40_30_20/0.55)]">
                  <Photo
                    src={it.src}
                    alt={it.alt}
                    sizes={sizes}
                    focus={it.focus}
                    priority={i < priorityCount}
                    className="transition-transform duration-[1.2s] ease-[var(--ease)] group-hover:scale-[1.045]"
                  />
                  <span className="code-tag absolute bottom-3 left-3 z-[3]">{it.code}</span>
                  <span className="photo-badge absolute right-3 bottom-3 z-[3]">
                    <ZoomIcon />
                  </span>
                </span>
                <span className="mt-3 block px-0.5 text-[1.05rem] font-bold leading-snug text-ink transition-colors group-hover:text-gold-4 sm:text-[1.1rem]">
                  {it.title}
                </span>
                {showCategory ? <span className="mt-0.5 block px-0.5 t-small text-muted">{it.categoryName}</span> : null}
                <span className="sr-only">, deschide fotografia mare</span>
              </button>
            </li>
          );
        })}
      </ul>

      <dialog ref={dialog} className="sheet" aria-labelledby="viewer-title" onClose={onClose} onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}>
        {item ? (
          <div className="flex h-full flex-col bg-granite-950 text-on-dark">
            {/* top bar */}
            <div className="flex items-center justify-between gap-3 border-b border-line-dark px-4 py-2.5 sm:px-6">
              <p className="flex items-center gap-3 text-on-dark-2">
                <span className="code-tag !text-[0.95rem]">{item.code}</span>
                <span className="tabular-nums">
                  {current! + 1} din {visible.length}
                </span>
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="btn btn-outline-dark !min-h-12 !px-3.5"
                  aria-pressed={zoom}
                  onClick={() => setZoom((z) => !z)}
                >
                  {zoom ? <ZoomOutIcon /> : <ZoomIcon />}
                  <span className="hidden sm:inline">{zoom ? "Micșorați" : "Măriți"}</span>
                </button>
                <button type="button" className="btn btn-gold !min-h-12 !px-4" onClick={() => dialog.current?.close()} autoFocus>
                  <CloseIcon />
                  <span>Închide</span>
                </button>
              </div>
            </div>

            {/* photo */}
            <div className="relative min-h-0 flex-1">
              <div
                ref={stage}
                className={`h-full ${zoom ? "overflow-auto overscroll-contain" : "overflow-hidden"}`}
                style={{ touchAction: zoom ? "auto" : "pan-y" }}
                onPointerDown={onPointerDown}
                onPointerUp={onPointerUp}
                onPointerCancel={() => (swipe.current = null)}
              >
                <div
                  key={item.key}
                  className={`lb-photo ${zoom ? "w-[200%] max-w-none" : "h-full w-full p-2 sm:p-5"}`}
                  style={{
                    backgroundImage: zoom ? undefined : item.src.placeholder || undefined,
                    backgroundSize: "contain",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                    backgroundOrigin: "content-box",
                    backgroundClip: "content-box",
                  }}
                >
                  <Photo
                    src={item.src}
                    alt={item.alt}
                    sizes={zoom ? "200vw" : "100vw"}
                    fit="contain"
                    className={zoom ? "block h-auto w-full" : "block h-full w-full"}
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={() => go(-1)}
                className="photo-badge absolute top-1/2 left-3 hidden !size-14 -translate-y-1/2 md:inline-flex"
                aria-label="Modelul anterior"
              >
                <ArrowLeftIcon />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                className="photo-badge absolute top-1/2 right-3 hidden !size-14 -translate-y-1/2 md:inline-flex"
                aria-label="Modelul următor"
              >
                <ArrowRightIcon />
              </button>
            </div>

            {/* details + actions */}
            <div className="border-t border-line-dark bg-granite-900 px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6">
              <div className="mx-auto grid max-w-6xl gap-4 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-8">
                <div className="min-w-0">
                  <h2 id="viewer-title" className="font-display text-[1.55rem] leading-tight font-semibold sm:text-[1.8rem]">
                    {item.title}
                  </h2>
                  <p className="mt-1 line-clamp-2 text-on-dark-2 sm:line-clamp-none">{item.caption}</p>
                </div>
                <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap lg:justify-end">
                  <a href={telHref} className="btn btn-gold col-span-2 sm:col-span-1" data-cta="call">
                    <PhoneIcon />
                    <span>
                      Sunați și spuneți <span className="font-inscription">{item.code}</span>
                    </span>
                  </a>
                  <a
                    href={messageHref(askText)}
                    target={site.whatsapp ? "_blank" : undefined}
                    rel={site.whatsapp ? "noopener noreferrer" : undefined}
                    className="btn btn-outline-dark"
                    data-cta="message"
                  >
                    <MessageIcon />
                    <span>{messageLabel}</span>
                  </a>
                  <Link href={`/contact/?model=${encodeURIComponent(item.code)}#oferta`} className="btn btn-outline-dark">
                    <PenIcon />
                    <span>Cereți ofertă</span>
                  </Link>
                </div>
              </div>
              <div className="mx-auto mt-3 flex max-w-6xl items-center justify-between gap-2 md:hidden">
                <button type="button" className="btn btn-quiet !text-on-dark" onClick={() => go(-1)}>
                  <ArrowLeftIcon />
                  <span>Anterior</span>
                </button>
                <span className="t-small text-on-dark-muted">sau glisați</span>
                <button type="button" className="btn btn-quiet !text-on-dark" onClick={() => go(1)}>
                  <span>Următorul</span>
                  <ArrowRightIcon />
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
