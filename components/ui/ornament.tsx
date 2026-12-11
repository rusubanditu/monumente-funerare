import { Wheat } from "@/components/brand/logo";

/**
 * Section ornament: the wheat ears from the showroom sign, between two gold
 * rules. Drawn stroke by stroke when it scrolls into view (data-draw).
 */
export function Ornament({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className="rule-gold h-px w-16 sm:w-28" />
      <svg viewBox="16 10 128 48" className="ornament h-9 w-auto" data-draw>
        <Wheat />
        <path d="M80 26v28M73 33h14" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" />
      </svg>
      <span className="rule-gold h-px w-16 sm:w-28" />
    </div>
  );
}
