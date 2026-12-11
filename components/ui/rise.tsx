import { type CSSProperties, Fragment } from "react";

type Part = string | { text: string; className?: string };

/** Style for an `.intro` / `.intro-frame` element: start after `seconds`. */
export function introDelay(seconds: number) {
  return { "--d": `${seconds}s` } as CSSProperties;
}

/**
 * A heading whose words rise out of a mask, one after another, in pure CSS
 * (.rise-word / .rise-in in globals.css). It plays at first paint, before any
 * JavaScript, so the page's main heading is never hidden waiting for a script.
 *
 * Screen readers get the sentence whole (aria-label); the animated word
 * pieces are hidden from them.
 */
export function Rise({
  as: Tag = "h1",
  parts,
  delay = 0,
  className = "",
  id,
}: {
  as?: "h1" | "h2" | "p";
  parts: Part[];
  /** Seconds before the first word starts. */
  delay?: number;
  className?: string;
  id?: string;
}) {
  const normalized = parts.map((p) => (typeof p === "string" ? { text: p, className: "" } : { className: "", ...p }));
  const label = normalized.map((p) => p.text).join(" ");
  let index = 0;

  return (
    <Tag id={id} className={className} aria-label={label} style={{ "--d": `${delay}s` } as CSSProperties}>
      {normalized.map((part, p) => (
        <Fragment key={p}>
          {p > 0 ? " " : null}
          {part.text
            .split(/\s+/)
            .filter(Boolean)
            .map((word, w) => {
              const i = index++;
              return (
                <Fragment key={w}>
                  {w > 0 ? " " : null}
                  <span className="rise-word" aria-hidden="true">
                    <span className={`rise-in ${part.className}`} style={{ "--i": i } as CSSProperties}>
                      {word}
                    </span>
                  </span>
                </Fragment>
              );
            })}
        </Fragment>
      ))}
    </Tag>
  );
}
