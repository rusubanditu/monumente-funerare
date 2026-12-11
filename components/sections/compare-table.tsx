import { AlertIcon, CheckIcon } from "@/components/ui/icons";
import { site } from "@/lib/site";

/*
 * The comparison is about what an offer *without a written warranty* leaves
 * uncovered, never about people: the right column says what can go wrong and
 * who pays for it, not who is dishonest.
 */
const rows = [
  {
    topic: "Prețul",
    us: "Preț de producător, spus de la început, cu montajul inclus.",
    them: "Pare mai mic. Diferența apare, de obicei, mai târziu.",
  },
  {
    topic: "Fundația",
    us: "Turnată cum trebuie și lăsată să se întărească înainte de montaj.",
    them: "Adesea făcută în grabă, ca lucrarea să fie gata într-o zi.",
  },
  {
    topic: "Piatra",
    us: "Grosimea și piatra alese de dumneavoastră, trecute pe hârtie.",
    them: "Plăci mai subțiri sau piatră mai slabă, greu de verificat pe loc.",
  },
  {
    topic: "Literele",
    us: "Gravate adânc în piatră, ca să se citească și peste ani.",
    them: "Uneori doar vopsite la suprafață: pălesc după câteva ierni.",
  },
  {
    topic: "Garanția",
    us: `Scrisă, pe ${site.warrantyYears} de ani, cu numele și adresa noastră pe ea.`,
    them: "Cel mult o promisiune spusă din gură.",
  },
  {
    topic: "Peste 10 ani",
    us: `Ne găsiți tot aici: ${site.address.street}, ${site.address.locality}.`,
    them: "Rămâneți cu un număr de telefon care poate nu mai răspunde.",
  },
];

export function CompareTable({ className = "" }: { className?: string }) {
  return (
    <div className={`card-dark p-3 sm:p-5 ${className}`} data-reveal>
      <table className="compare">
        <caption className="sr-only">Ce primiți de la noi, comparat cu o ofertă fără garanție scrisă</caption>
        <thead>
          <tr>
            <th scope="col">Ce comparați</th>
            <th scope="col" className="col-us">
              La noi, cu garanție
            </th>
            <th scope="col" className="col-them">
              Ce riscați fără garanție
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.topic}>
              <th scope="row">{r.topic}</th>
              <td className="col-us" data-label="La noi, cu garanție">
                <span className="flex gap-3">
                  <CheckIcon className="mt-1 size-5 shrink-0 text-gold-2" />
                  <span>{r.us}</span>
                </span>
              </td>
              <td className="col-them" data-label="Fără garanție">
                <span className="flex gap-3">
                  <AlertIcon className="mt-1 size-5 shrink-0 text-on-dark-muted" />
                  <span>{r.them}</span>
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
