import { ChiselIcon, ShieldIcon, StoreIcon, TagIcon } from "@/components/ui/icons";
import { site } from "@/lib/site";

const facts = [
  {
    Icon: ShieldIcon,
    title: `Garanție scrisă ${site.warrantyYears} de ani`,
    text: "Pentru execuție și montaj. O primiți pe hârtie, la predare.",
  },
  {
    Icon: TagIcon,
    title: "Preț de producător",
    text: "Lucrăm piatra noi, fără intermediari. Prețul îl aflați de la început, cu montaj.",
  },
  {
    Icon: ChiselIcon,
    title: "Montaj făcut de noi",
    text: "Fundația și montajul le face echipa noastră, nu „cine se nimerește”.",
  },
  {
    Icon: StoreIcon,
    title: `Showroom în ${site.address.locality}`,
    text: `${site.address.short}, lângă Baia Mare. Ne găsiți oricând la aceeași adresă.`,
  },
];

/** Four facts right under the first screen: the reasons people choose us, in the order they ask about them. */
export function TrustBar() {
  return (
    <section className="stone border-b border-line" aria-label="De ce Monumente Onișa">
      <ul className="wrap grid gap-x-10 gap-y-8 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:py-14" data-reveal-group>
        {facts.map(({ Icon, title, text }) => (
          <li key={title} className="flex gap-4">
            <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-granite-900 text-gold-2 shadow-[0_10px_24px_-12px_rgb(17_17_19/0.8)]">
              <Icon className="size-6" />
            </span>
            <div>
              <p className="t-h4">{title}</p>
              <p className="mt-1 text-[1.02rem] leading-relaxed text-muted">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
