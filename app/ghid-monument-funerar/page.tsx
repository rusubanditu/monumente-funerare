import type { Metadata } from "next";
import Link from "next/link";
import { ContactCta } from "@/components/sections/contact-cta";
import { PageHeader } from "@/components/sections/page-header";
import { JsonLd } from "@/components/seo/json-ld";
import { CallButton, LinkButton } from "@/components/ui/cta";
import { Photo } from "@/components/ui/photo";
import { categoryPath, photo } from "@/lib/catalog";
import { careFaq } from "@/lib/faq";
import { largestJpeg, media } from "@/lib/media";
import { pageMetadata } from "@/lib/seo";
import { absUrl, site } from "@/lib/site";

const path = "/ghid-monument-funerar/";
const title = "Cum alegeți un monument funerar: ghid simplu, de la piatră la montaj";
const description =
  "Când se montează monumentul, cruce sau mormânt, granit sau marmură, ce culoare, litere gravate sau vopsite, fundația și prețul. Sfaturi de la un producător din Maramureș.";
const published = "2026-12-10";

export const metadata: Metadata = pageMetadata({ path, title: "Ghid: cum alegeți un monument funerar", description, image: "/og/ghid.jpg" });

const toc = [
  { id: "cand", label: "Când se montează" },
  { id: "tip", label: "Monument sau mormânt?" },
  { id: "piatra", label: "Granit sau marmură?" },
  { id: "culoare", label: "Ce culoare de granit" },
  { id: "litere", label: "Litere gravate sau vopsite" },
  { id: "fundatie", label: "Fundația" },
  { id: "text", label: "Ce se scrie pe monument" },
  { id: "pret", label: "Cât costă" },
  { id: "intretinere", label: "Întreținerea" },
  { id: "pe-scurt", label: "Pe scurt" },
];

const swatches = [
  { key: "morminte-duble/mormant-dublu-granit-negru-lustruit-crucifix-10", label: "Granit negru" },
  { key: "morminte/mormant-granit-gri-stela-cruce-model-08", label: "Granit gri" },
  { key: "cruci/cruce-granit-rosu-multicolor-cruce-flacara-13", label: "Granit roșu multicolor" },
];

export default function GuidePage() {
  const cover = "morminte-duble/mormant-dublu-granit-negru-lustruit-crucifix-10";
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: title,
          description,
          image: [absUrl(largestJpeg(cover))],
          datePublished: published,
          dateModified: published,
          inLanguage: site.locale,
          mainEntityOfPage: absUrl(path),
          author: { "@type": "Organization", name: site.name, url: absUrl("/") },
          publisher: { "@id": absUrl("/#business") },
        }}
      />

      <PageHeader
        crumbs={[
          { name: "Acasă", path: "/" },
          { name: "Ghid", path },
        ]}
        eyebrow="Ghid · 10 minute de citit"
        title={["Cum alegeți", { text: "un monument funerar.", className: "italic-accent t-gold-deep" }]}
        lead="Tot ce ne întreabă oamenii la showroom, pe rând și pe înțeles: de la momentul potrivit pentru montaj până la ce scrieți pe piatră. Fără grabă, fără termeni de specialitate."
      />

      <div className="section stone">
        <div className="wrap grid gap-12 lg:grid-cols-[16rem_1fr] lg:gap-20">
          <aside className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start" aria-label="Cuprins">
            <p className="eyebrow">Cuprins</p>
            <ol className="toc mt-5 grid">
              {toc.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`}>{t.label}</a>
                </li>
              ))}
            </ol>
            <div className="mt-8 hidden lg:block">
              <CallButton label="Întrebați-ne" className="w-full" />
            </div>
          </aside>

          <article className="article prose t-lead max-w-3xl">
            <h2 id="cand">Când se montează monumentul</h2>
            <p>
              După înmormântare, pământul are nevoie de timp să se așeze. De cele mai multe ori durează între <strong>6 și 12 luni</strong>, uneori
              mai mult, după cât de argilos e terenul și cât de ploioase au fost iernile. Până atunci rămâne crucea provizorie.
            </p>
            <p>
              Multe familii aleg să monteze monumentul înainte de pomenirea de un an. E un reper bun, cu o condiție: pământul să fie deja așezat.
              Un monument pus prea devreme se poate lăsa, oricât de bine ar fi lucrat. Noi vă spunem sincer dacă e momentul sau dacă mai e bine
              să așteptați.
            </p>

            <h2 id="tip">Monument sau mormânt, simplu sau dublu?</h2>
            <ul>
              <li>
                <strong>Monumentul simplu</strong> (crucea sau stela) este piesa verticală, cu numele și inscripția. Se poate monta singură, pe un soclu, sau ca parte
                dintr-un mormânt. <Link href={categoryPath("cruci")}>Monumente simple</Link>.
              </li>
              <li>
                <strong>Monumentul dublu</strong> unește două nume pe aceeași piatră, de obicei soț și soție: carte deschisă sau stele unite.{" "}
                <Link href={categoryPath("cruci-duble")}>Monumente duble</Link>.
              </li>
              <li>
                <strong>Mormântul simplu</strong> complet adaugă cadrul și lespedea care acoperă locul de veci, în culoare economică sau premium. Arată
                îngrijit tot anul și nu mai lasă buruienile să crească. <Link href={categoryPath("morminte")}>Morminte simple</Link>.
              </li>
              <li>
                <strong>Mormântul dublu</strong> așază două locuri alăturate sub același ansamblu, lucrat ca un întreg. Dedesubt se poate face un{" "}
                <Link href="/servicii/#cavou">cavou betonat</Link> pentru 2 sau 4 persoane.{" "}
                <Link href={categoryPath("morminte-duble")}>Morminte duble</Link>.
              </li>
            </ul>
            <p>
              Se poate și în etape: acum monumentul, mai târziu cadrul și lespedea. Dacă știți de la început că așa veți face, spuneți-ne, ca piesele
              să se potrivească între ele și peste ani.
            </p>

            <h2 id="piatra">Granit sau marmură?</h2>
            <p>
              <strong>Granitul</strong> este una dintre cele mai dure pietre folosite la monumente. Nu se teme de îngheț, de ploaie sau de soare,
              iar luciul lui ține zeci de ani. Pentru iernile din Maramureș, e alegerea cea mai sigură.
            </p>
            <p>
              <strong>Marmura</strong> albă este frumoasă și luminoasă, dar mai moale și mai poroasă: absoarbe apa, se poate păta și își pierde
              luciul mai repede afară. O recomandăm pentru detalii, sau pentru cine o vrea cu tot dragul, știind la ce să se aștepte.
            </p>

            <h2 id="culoare">Ce culoare de granit să alegeți</h2>
            <div className="grid grid-cols-3 gap-3 sm:gap-5">
              {swatches.map((s) => {
                const p = photo(s.key);
                return (
                  <figure key={s.key}>
                    <div className="frame arch aspect-[3/4]">
                      <Photo src={media(s.key)} alt={p.alt} focus={p.focus} sizes="(min-width: 1024px) 15rem, 30vw" />
                    </div>
                    <figcaption className="mt-2 t-small text-muted">{s.label}</figcaption>
                  </figure>
                );
              })}
            </div>
            <ul>
              <li>
                <strong>Negru:</strong> elegant, cu literele albe sau aurii vizibile de departe. Pe el se văd mai repede praful și urmele de apă,
                dar se șterg ușor.
              </li>
              <li>
                <strong>Gri:</strong> discret, ascunde murdăria și arată bine și după mulți ani.
              </li>
              <li>
                <strong>Roșu, roz sau multicolor:</strong> cald, cu un desen natural al pietrei; fiecare placă e unică.
              </li>
              <li>
                <strong>Albastru-gri:</strong> mai rar, cu reflexe frumoase în lumina soarelui.
              </li>
            </ul>
            <p>Culorile se pot și combina: stelă neagră pe cadru gri, de exemplu. Cel mai sigur e să le vedeți pe viu, la showroom.</p>

            <h2 id="litere">Litere gravate, aurite sau vopsite</h2>
            <p>
              Literele bune sunt <strong>gravate</strong>, adică săpate în piatră. Chiar dacă vopseaua din ele se estompează cu anii, textul rămâne
              lizibil, iar culoarea se poate reîmprospăta.
            </p>
            <p>
              Literele doar pictate pe suprafață, fără gravură, sunt mai ieftine de făcut și pălesc primele. Pentru auriu, foița de aur rezistă mult
              mai bine decât vopseaua aurie obișnuită. Întrebați întotdeauna cum anume se fac literele.
            </p>

            <h2 id="fundatie">Fundația: partea pe care n-o vedeți</h2>
            <p>
              Sub orice monument se toarnă o fundație de beton. N-o vede nimeni după montaj, dar ea decide dacă monumentul stă drept peste 10, 20
              sau 30 de ani. O fundație făcută în grabă sau prea subțire este cea mai des întâlnită cauză a monumentelor înclinate.
            </p>
            <div className="callout">
              <p>
                <strong>Întrebarea care contează:</strong> cine răspunde dacă monumentul se lasă peste câțiva ani? La noi, răspunsul e scris pe
                certificatul de garanție, pentru {site.warrantyYears} de ani. <Link href="/garantie-30-ani/">Ce acoperă garanția</Link>.
              </p>
            </div>

            <h2 id="text">Ce se scrie pe un monument</h2>
            <p>
              De obicei: numele și prenumele, anii sau datele nașterii și ale morții și o formulă ca „Aici odihnește”. Mulți adaugă o cruce, o
              icoană, un portret după fotografie sau un vers ales de familie. Iar unii, cu tot respectul, aleg o vorbă cu zâmbet, dacă așa a fost
              omul.
            </p>
            <p>
              Verificați de două ori numele și datele: o literă greșită în granit nu se mai poate șterge. De aceea, înainte de gravare, textul se
              verifică împreună, literă cu literă.
            </p>

            <h2 id="pret">Cât costă un monument funerar</h2>
            <p>Prețul depinde de câteva lucruri concrete:</p>
            <ul>
              <li>tipul lucrării: cruce, cruce dublă, mormânt sau mormânt dublu;</li>
              <li>dimensiunile și grosimea pieselor;</li>
              <li>piatra și culoarea ei;</li>
              <li>ornamentele: sculptură, portret, icoană, litere aurite;</li>
              <li>fundația, transportul și montajul.</li>
            </ul>
            <p>
              Când comparați oferte, comparați-le complete: cu fundație, montaj și garanție. Un preț fără montaj nu e încă un preț. Noi vă spunem
              prețul complet de la început, la telefon sau la showroom.
            </p>

            <h2 id="intretinere">Întreținerea</h2>
            <p>{careFaq.a}</p>
            <p>O spălare primăvara și una toamna sunt, de obicei, de ajuns ca granitul să arate ca în ziua montajului.</p>

            <h2 id="pe-scurt">Pe scurt</h2>
            <ul className="ticks">
              <li>Montați monumentul după ce pământul s-a așezat, de obicei după 6–12 luni.</li>
              <li>Alegeți granit pentru iernile din Maramureș.</li>
              <li>Cereți litere gravate, nu doar vopsite.</li>
              <li>Întrebați ce fundație se face și cine o garantează.</li>
              <li>Comparați prețuri complete, cu montaj și garanție scrisă.</li>
            </ul>
            <div className="flex flex-col gap-3 pt-4 sm:flex-row sm:flex-wrap">
              <CallButton />
              <LinkButton href="/monumente/">Vedeți modelele</LinkButton>
            </div>
          </article>
        </div>
      </div>

      <ContactCta title="Aveți o întrebare care nu e aici? Sunați-ne." />
    </>
  );
}
