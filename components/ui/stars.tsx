import { StarIcon } from "@/components/ui/icons";

/** Five gold stars (decorative: the rating is always written out next to them). */
export function Stars({ className = "size-4" }: { className?: string }) {
  return (
    <span className="inline-flex text-gold-2" aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <StarIcon key={i} className={className} />
      ))}
    </span>
  );
}
