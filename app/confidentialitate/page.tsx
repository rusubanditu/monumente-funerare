import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

const path = "/confidentialitate/";

export const metadata: Metadata = pageMetadata({
  path,
  title: "Confidențialitate",
  description: "Ce date colectează site-ul Monumente Onișa (pe scurt: niciuna), cum funcționează harta și mesajele pe WhatsApp sau SMS.",
});

/*
 * Accurate for the site as built: static pages, no cookies, no analytics, no
 * form backend. TODO before launch: if analytics, a contact form or ads are
 * ever added, this page (and a consent banner) must be updated first.
 */
export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        crumbs={[
          { name: "Acasă", path: "/" },
          { name: "Confidențialitate", path },
        ]}
        eyebrow="Pe scurt: nu vă urmărim"
        title={["Confidențialitate"]}
        lead="Site-ul acesta nu folosește cookie-uri, nu are statistici de trafic și nu păstrează nimic din ce scrieți în el."
      />
      <section className="section stone">
        <div className="wrap-narrow article prose t-lead">
          <h2>Cine suntem</h2>
          <p>
            {site.name}, {site.address.street}, {site.address.postalCode} {site.address.locality}, județul {site.address.region}. Telefon:{" "}
            <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>.
          </p>

          <h2>Ce date colectăm prin site</h2>
          <p>
            Niciuna. Site-ul nu are formulare care trimit date către noi, nu folosește cookie-uri și nu are programe de statistică sau de
            reclamă. Singurul lucru salvat în browserul dumneavoastră este mărimea textului aleasă (A, A+ sau A++), ca să rămână aceeași la
            următoarea vizită; ea nu pleacă nicăieri.
          </p>

          <h2>Mesajele pe WhatsApp sau SMS</h2>
          <p>
            Butoanele „Scrieți pe WhatsApp” și „Trimiteți prin SMS”, inclusiv cel de la „Cereți o ofertă”, doar deschid aplicația de mesaje de pe
            telefonul dumneavoastră, cu un text gata scris. Mesajul îl trimiteți dumneavoastră, dacă doriți. Ce ne scrieți folosim doar ca să vă
            răspundem și să vă facem oferta.
          </p>

          <h2>Harta Google</h2>
          <p>
            Harta nu se încarcă automat. Doar dacă apăsați „Afișați harta”, ea se încarcă de la Google, iar de atunci se aplică regulile de
            confidențialitate ale Google. La fel și pentru linkurile către Google Maps sau Facebook.
          </p>

          <h2>Găzduirea</h2>
          <p>
            Ca orice site, și acesta este găzduit pe un server care poate înregistra tehnic adresa IP și pagina cerută, pentru securitate și
            funcționare. Aceste date nu sunt folosite de noi pentru a vă identifica.
          </p>

          <h2>Drepturile dumneavoastră</h2>
          <p>
            Pentru orice întrebare despre datele dumneavoastră (de exemplu, dacă doriți să ștergem conversația noastră), sunați-ne la{" "}
            <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>. Aveți și dreptul de a vă adresa Autorității Naționale de Supraveghere a
            Prelucrării Datelor cu Caracter Personal (
            <a href="https://www.dataprotection.ro/" target="_blank" rel="noopener noreferrer">
              dataprotection.ro
            </a>
            ).
          </p>
        </div>
      </section>
    </>
  );
}
