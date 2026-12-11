import { JsonLd } from "@/components/seo/json-ld";
import type { Faq } from "@/lib/faq";
import { faqLd } from "@/lib/seo";

/**
 * Native <details> rows: work without JavaScript, open smoothly where the
 * browser supports ::details-content, and carry FAQPage structured data.
 */
export function FaqList({ items, schema = true, firstOpen = false }: { items: Faq[]; schema?: boolean; firstOpen?: boolean }) {
  return (
    <>
      {schema ? <JsonLd data={faqLd(items)} /> : null}
      <div className="faq" data-reveal-group>
        {items.map((item, i) => (
          <details key={item.q} open={firstOpen && i === 0}>
            <summary>
              <span>{item.q}</span>
              <span className="faq-icon" aria-hidden="true" />
            </summary>
            <div className="faq-answer">
              <p>{item.a}</p>
            </div>
          </details>
        ))}
      </div>
    </>
  );
}
