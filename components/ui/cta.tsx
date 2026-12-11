import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRightIcon, MessageIcon, PhoneIcon } from "@/components/ui/icons";
import { messageHref, messageLabel, site, telHref } from "@/lib/site";

type Tone = "primary" | "gold" | "outline" | "outline-dark";

const toneClass: Record<Tone, string> = {
  primary: "btn-primary",
  gold: "btn-gold",
  outline: "btn-outline",
  "outline-dark": "btn-outline-dark",
};

/** The main action of the site: dial the shop. Shows the number, because people trust a visible number. */
export function CallButton({
  tone = "primary",
  size = "md",
  label = "Sunați",
  showNumber = true,
  className = "",
}: {
  tone?: Tone;
  size?: "md" | "lg";
  label?: string;
  showNumber?: boolean;
  className?: string;
}) {
  return (
    <a href={telHref} className={`btn ${toneClass[tone]} ${size === "lg" ? "btn-lg" : ""} ${className}`} data-cta="call">
      <PhoneIcon />
      <span>
        {label}
        {showNumber ? (
          <>
            {label ? ": " : ""}
            <span className="tabular-nums">{site.phoneDisplay}</span>
          </>
        ) : null}
      </span>
    </a>
  );
}

/** Write to the shop: WhatsApp when the number has it (site.whatsapp), SMS otherwise. */
export function MessageButton({
  text,
  tone = "outline",
  size = "md",
  label,
  className = "",
}: {
  text?: string;
  tone?: Tone;
  size?: "md" | "lg";
  label?: string;
  className?: string;
}) {
  return (
    <a
      href={messageHref(text)}
      target={site.whatsapp ? "_blank" : undefined}
      rel={site.whatsapp ? "noopener noreferrer" : undefined}
      className={`btn ${toneClass[tone]} ${size === "lg" ? "btn-lg" : ""} ${className}`}
      data-cta="message"
    >
      <MessageIcon />
      <span>{label ?? `Scrieți pe ${messageLabel}`}</span>
    </a>
  );
}

export function LinkButton({
  href,
  children,
  tone = "outline",
  size = "md",
  className = "",
}: {
  href: string;
  children: ReactNode;
  tone?: Tone;
  size?: "md" | "lg";
  className?: string;
}) {
  return (
    <Link href={href} className={`btn ${toneClass[tone]} ${size === "lg" ? "btn-lg" : ""} ${className}`}>
      <span>{children}</span>
      <ArrowRightIcon className="arrow" />
    </Link>
  );
}
