"use client";

import { PrintIcon } from "@/components/ui/icons";

/** Prints only the checklist (see `body[data-print]` in the print stylesheet). */
export function PrintButton({ label = "Tipăriți lista", className = "" }: { label?: string; className?: string }) {
  function print() {
    document.body.dataset.print = "checklist";
    window.addEventListener("afterprint", () => delete document.body.dataset.print, { once: true });
    window.print();
  }
  return (
    <button type="button" className={`btn btn-outline no-print ${className}`} onClick={print}>
      <PrintIcon />
      <span>{label}</span>
    </button>
  );
}
