import type { Metadata } from "next";
import { CallButton, LinkButton } from "@/components/ui/cta";
import { Ornament } from "@/components/ui/ornament";
import { introDelay, Rise } from "@/components/ui/rise";

/* Next.js adds <meta name="robots" content="noindex"> to this page by itself. */
export const metadata: Metadata = {
  title: "Pagina nu a fost găsită",
};

export default function NotFound() {
  return (
    <section className="section stone">
      <div className="wrap-narrow text-center">
        <p className="eyebrow intro justify-center">Eroare 404</p>
        <Rise
          className="t-h1 mt-5"
          parts={["Pagina aceasta nu mai există.", { text: "Monumentele noastre, da.", className: "italic-accent t-gold-deep" }]}
          delay={0.1}
        />
        <p className="t-lead t-muted intro mx-auto mt-6 max-w-xl" style={introDelay(0.5)}>
          Paginile se mai mută. Ce montăm noi stă neclintit 30 de ani, cu garanție scrisă. Alegeți de aici încotro mergem mai departe.
        </p>
        <div className="intro mt-10 flex flex-wrap justify-center gap-3" style={introDelay(0.7)}>
          <LinkButton href="/" tone="primary">
            Pagina principală
          </LinkButton>
          <LinkButton href="/monumente/">Toate modelele</LinkButton>
          <CallButton tone="outline" />
        </div>
        <Ornament className="mt-16" />
      </div>
    </section>
  );
}
