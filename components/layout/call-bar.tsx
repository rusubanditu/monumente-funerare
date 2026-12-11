"use client";

import { useEffect, useState } from "react";
import { MessageIcon, PhoneIcon } from "@/components/ui/icons";
import { messageHref, messageLabel, site, telHref } from "@/lib/site";

/**
 * Phones and tablets: once the first screen is behind, two thumb-sized
 * actions stay at the bottom edge. Hidden (and inert, so it can't be reached
 * by keyboard or screen reader) while the page top is still in view.
 * The bar is a container: on a narrow phone, or with larger text, the
 * message icon, the word "acum" and finally the phone icon give way
 * before any label is cut off.
 */
export function CallBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div role="group" aria-label="Contact rapid" className={`callbar no-print ${visible ? "is-visible" : ""}`} inert={!visible}>
      <a href={telHref} className="btn btn-gold" data-cta="call">
        <PhoneIcon className="hidden @min-[15rem]:block" />
        <span>
          Sunați<span className="hidden @min-[20rem]:inline"> acum</span>
        </span>
      </a>
      <a
        href={messageHref("Bună ziua! Aș dori informații despre un monument funerar.")}
        target={site.whatsapp ? "_blank" : undefined}
        rel={site.whatsapp ? "noopener noreferrer" : undefined}
        className="btn btn-outline-dark"
        data-cta="message"
      >
        <MessageIcon className="hidden @min-[17.25rem]:block" />
        <span>{messageLabel}</span>
      </a>
    </div>
  );
}
