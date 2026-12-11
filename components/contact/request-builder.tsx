"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { MessageIcon, PhoneIcon } from "@/components/ui/icons";
import { site, smsHref, telHref, whatsappHref } from "@/lib/site";

const KINDS = ["Cruce", "Cruce dublă", "Mormânt", "Mormânt dublu", "Nu știu încă"] as const;

const STONES = [
  { id: "granit negru", label: "Granit negru", swatch: "linear-gradient(135deg,#3a3a40,#0b0b0c)" },
  { id: "granit gri", label: "Granit gri", swatch: "linear-gradient(135deg,#c9c6bf,#8d8a84)" },
  { id: "granit roșu sau roz", label: "Roșu sau roz", swatch: "linear-gradient(135deg,#c48b7c,#8a4b3d)" },
  { id: "granit albastru-gri", label: "Albastru-gri", swatch: "linear-gradient(135deg,#7d8796,#47505d)" },
  { id: "marmură albă", label: "Marmură albă", swatch: "linear-gradient(135deg,#ffffff,#e4e0d8)" },
  { id: "", label: "Vreau să mă sfătuiți", swatch: "conic-gradient(#0b0b0c 0 25%,#9d9a94 0 50%,#a8665a 0 75%,#efece6 0)" },
] as const;

const ENGRAVING = ["Nume și date", "Portret după fotografie", "Icoană", "Cruce sau ornament", "Versuri sau un citat"] as const;

const WHEN = ["Cât mai curând", "În lunile următoare", "Din timp, pentru mine", "Nu știu încă"] as const;

/** A model code from the gallery (C-07, MD-03...) tells us the kind of monument. */
function kindFromCode(code: string): (typeof KINDS)[number] | null {
  const prefix = code.toUpperCase().match(/^(MD|CD|M|C)-\d+/)?.[1];
  return prefix === "MD" ? "Mormânt dublu" : prefix === "CD" ? "Cruce dublă" : prefix === "M" ? "Mormânt" : prefix === "C" ? "Cruce" : null;
}

/**
 * "Cereți o ofertă": a few big choices that write the message for the
 * visitor, sent from their own phone by WhatsApp or SMS. Nothing is stored
 * or sent by the website itself: no form backend, no personal data kept.
 */
export function RequestBuilder() {
  const uid = useId();
  const [kind, setKind] = useState<string>("");
  const [model, setModel] = useState("");
  const [stone, setStone] = useState<string | null>(null);
  const [engraving, setEngraving] = useState<string[]>([]);
  const [place, setPlace] = useState("");
  const [when, setWhen] = useState("");
  const [notes, setNotes] = useState("");
  const [name, setName] = useState("");

  /* Arriving from a model ("Cereți ofertă" in the gallery): /contact/?model=MD-07#oferta */
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("model")?.trim().slice(0, 12) ?? "";
    if (!code) return;
    setModel(code.toUpperCase());
    const k = kindFromCode(code);
    if (k) setKind(k);
  }, []);

  function onModel(value: string) {
    setModel(value);
    const k = kindFromCode(value.trim());
    if (k) setKind(k);
  }

  const text = useMemo(() => {
    const lines = ["Bună ziua! Aș dori o ofertă pentru un monument funerar."];
    if (kind) lines.push(`• Tip: ${kind.toLowerCase()}`);
    if (model.trim()) lines.push(`• Model din galerie: ${model.trim()}`);
    if (stone !== null) lines.push(`• Piatră: ${stone || "aș vrea să mă sfătuiți"}`);
    if (engraving.length) lines.push(`• Gravură: ${engraving.map((e) => e.toLowerCase()).join(", ")}`);
    if (place.trim()) lines.push(`• Cimitirul / localitatea: ${place.trim()}`);
    if (when) lines.push(`• Când: ${when.toLowerCase()}`);
    if (notes.trim()) lines.push(`• Detalii: ${notes.trim()}`);
    lines.push(name.trim() ? `Mulțumesc! ${name.trim()}` : "Mulțumesc!");
    return lines.join("\n");
  }, [kind, model, stone, engraving, place, when, notes, name]);

  const toggleEngraving = (e: string) => setEngraving((list) => (list.includes(e) ? list.filter((x) => x !== e) : [...list, e]));

  return (
    <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
      <form className="grid gap-9" onSubmit={(e) => e.preventDefault()} aria-describedby={`${uid}-privacy`}>
        <fieldset>
          <legend className="field-label">1. Ce doriți să faceți?</legend>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {KINDS.map((k) => (
              <label key={k} className="choice">
                <input type="radio" name={`${uid}-kind`} value={k} checked={kind === k} onChange={() => setKind(k)} />
                {k}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor={`${uid}-model`} className="field-label">
            2. Codul modelului <span className="font-normal text-muted">(dacă ați ales unul din galerie)</span>
          </label>
          <input
            id={`${uid}-model`}
            className="input max-w-xs font-inscription tracking-wider uppercase"
            placeholder="de exemplu C-07"
            value={model}
            onChange={(e) => onModel(e.target.value)}
            autoComplete="off"
            maxLength={12}
          />
        </div>

        <fieldset>
          <legend className="field-label">3. Ce piatră vă place?</legend>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {STONES.map((s) => (
              <label key={s.label} className="choice">
                <input type="radio" name={`${uid}-stone`} value={s.id} checked={stone === s.id} onChange={() => setStone(s.id)} />
                <span className="swatch" style={{ background: s.swatch }} aria-hidden="true" />
                {s.label}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="field-label">
            4. Ce să fie gravat? <span className="font-normal text-muted">(puteți alege mai multe)</span>
          </legend>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {ENGRAVING.map((e) => (
              <label key={e} className="choice">
                <input type="checkbox" checked={engraving.includes(e)} onChange={() => toggleEngraving(e)} />
                {e}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor={`${uid}-place`} className="field-label">
              5. În ce cimitir?
            </label>
            <input
              id={`${uid}-place`}
              className="input"
              placeholder="cimitirul sau localitatea"
              value={place}
              onChange={(e) => setPlace(e.target.value)}
              maxLength={80}
            />
          </div>
          <div>
            <label htmlFor={`${uid}-when`} className="field-label">
              6. Când ar trebui să fie gata?
            </label>
            <select id={`${uid}-when`} className="input" value={when} onChange={(e) => setWhen(e.target.value)}>
              <option value="">Alegeți…</option>
              {WHEN.map((w) => (
                <option key={w} value={w}>
                  {w}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor={`${uid}-notes`} className="field-label">
            7. Altceva ce ar trebui să știm? <span className="font-normal text-muted">(opțional)</span>
          </label>
          <textarea
            id={`${uid}-notes`}
            className="input min-h-28 resize-y"
            placeholder="de exemplu: dimensiunea locului, un text anume, o fotografie pe care o trimiteți după"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            maxLength={500}
          />
        </div>

        <div>
          <label htmlFor={`${uid}-name`} className="field-label">
            Numele dumneavoastră <span className="font-normal text-muted">(opțional)</span>
          </label>
          <input
            id={`${uid}-name`}
            className="input max-w-md"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            maxLength={60}
          />
        </div>
      </form>

      <aside className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:self-start" aria-label="Mesajul dumneavoastră">
        <div className="card-dark on-dark p-6 sm:p-7">
          <p className="eyebrow">Mesajul se scrie singur</p>
          <div className="mt-5 rounded-[16px] rounded-tr-[4px] bg-[#1f3b2d] p-4 text-[1.02rem] leading-relaxed whitespace-pre-line text-[#e9f5ec] shadow-inner">
            {text}
          </div>
          <div className="mt-5 grid gap-2.5">
            {site.whatsapp ? (
              <a href={whatsappHref(text)} target="_blank" rel="noopener noreferrer" className="btn btn-gold btn-block" data-cta="message">
                <MessageIcon />
                <span>Trimiteți pe WhatsApp</span>
              </a>
            ) : null}
            <a href={smsHref(text)} className={`btn btn-block ${site.whatsapp ? "btn-outline-dark" : "btn-gold"}`} data-cta="message">
              <MessageIcon />
              <span>Trimiteți prin SMS</span>
            </a>
            <a href={telHref} className="btn btn-outline-dark btn-block" data-cta="call">
              <PhoneIcon />
              <span>
                Sau sunați: <span className="tabular-nums">{site.phoneDisplay}</span>
              </span>
            </a>
          </div>
          <p id={`${uid}-privacy`} className="mt-5 text-[0.92rem] text-on-dark-muted">
            Site-ul nu păstrează nimic din ce scrieți aici: mesajul pleacă din telefonul dumneavoastră, direct la noi.
          </p>
        </div>
      </aside>
    </div>
  );
}
