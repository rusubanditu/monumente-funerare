import type { ReactNode } from "react";

/**
 * Eyebrow + title + optional lead. Titles rise line by line on scroll
 * (data-lines, handled by the motion director); the rest fades in.
 */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  as: Tag = "h2",
  id,
  className = "",
  titleClassName = "t-h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
  /** Put on the heading itself (sections point aria-labelledby at it). */
  id?: string;
  className?: string;
  titleClassName?: string;
}) {
  const center = align === "center";
  return (
    <header className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {eyebrow ? (
        <p className={`eyebrow ${center ? "justify-center" : ""}`} data-reveal>
          {eyebrow}
        </p>
      ) : null}
      <Tag id={id} className={`${titleClassName} mt-4`} data-lines>
        {title}
      </Tag>
      {lead ? (
        <div className={`t-lead t-muted mt-5 ${center ? "mx-auto" : ""} max-w-2xl`} data-reveal>
          {lead}
        </div>
      ) : null}
    </header>
  );
}
