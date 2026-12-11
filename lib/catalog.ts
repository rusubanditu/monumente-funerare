/**
 * The catalogue: the four kinds of work and every photographed model.
 *
 * Photos live in assets/photos/<folder>/<file>.jpg and are encoded by
 * `npm run images`. Each model gets a short code (C-07, MD-03...) taken from
 * its file number: visitors can say the code on the phone instead of
 * describing a monument, which is how most of these sales actually close.
 *
 * The slug is the photo folder (and the code prefix's origin); `path` is the
 * public URL segment. They differ because the client renamed the categories
 * after the photos were sorted: "cruci" are sold as "Monumente simple".
 */

export type CategorySlug = "cruci" | "cruci-duble" | "morminte" | "morminte-duble";

export type Photo = {
  /** "<folder>/<file name without extension>": manifest key and URL stem. */
  key: string;
  code: string;
  category: CategorySlug | "showroom";
  title: string;
  alt: string;
  caption: string;
  /** object-position when the photo is cropped into a frame. */
  focus?: string;
};

export type Tier = { name: string; text: string; points: string[] };

export type Category = {
  slug: CategorySlug;
  /** URL segment under /monumente/. */
  path: string;
  /** Old URL segment, kept only to redirect links shared before the rename. */
  oldPath: string;
  prefix: string;
  name: string;
  /** H1 and main search phrase. */
  title: string;
  singular: string;
  lede: string;
  seoTitle: string;
  seoDescription: string;
  intro: string[];
  options: string[];
  /** Economic / premium stone choice, shown for complete graves. */
  tiers?: Tier[];
  faq: { q: string; a: string }[];
  cover: string;
};

const graveTiers: Tier[] = [
  {
    name: "Culoare economică",
    text: "Granit gri, în nuanțe deschise. Același cadru, aceeași lespede și același montaj: se schimbă doar piatra, deci și prețul.",
    points: ["Granit gri sau gri-roz", "Stelă neagră sau gri, la alegere", "Cel mai bun raport preț–durabilitate"],
  },
  {
    name: "Culoare premium",
    text: "Granit negru lustruit ca oglinda sau culori rare. Inscripțiile se văd de departe și piatra se curăță foarte ușor.",
    points: ["Granit negru absolut, albastru sau roșu multicolor", "Litere aurii, portrete și icoane gravate", "Stele sculptate și lanterne"],
  },
];

export const categories: Category[] = [
  {
    slug: "cruci",
    path: "monumente-simple",
    oldPath: "cruci",
    prefix: "C",
    name: "Monumente simple",
    title: "Monumente funerare simple din granit",
    singular: "monument simplu",
    lede: "Monumentul (crucea sau stela) pentru un loc de veci: sculptat, gravat sau simplu, în granit negru, gri, roșu sau în marmură albă.",
    seoTitle: "Monumente funerare simple din granit – cruci și stele, Baia Mare",
    seoDescription:
      "Monumente funerare simple din granit și marmură: cruci și stele cu înger sculptat, icoană sau portret gravat. Execuție, montaj și garanție scrisă 30 de ani. Recea, lângă Baia Mare.",
    intro: [
      "Monumentul este primul lucru pe care îl vedeți când ajungeți la mormânt. De aceea îl lucrăm ca pe o piesă făcută pe comandă: piatra o alegeți dumneavoastră, forma o potrivim locului, iar textul îl gravăm literă cu literă.",
      "Fiecare model de mai jos este o lucrare reală, făcută de noi. Oricare poate fi adaptat ca mărime, culoare sau ornamente. La telefon ne ajunge codul modelului, de exemplu C-07.",
    ],
    options: [
      "Granit negru, gri, roșu, verde, multicolor sau marmură albă",
      "Cruce sculptată, în relief sau decupată în piatră",
      "Înger sculptat, icoană sau portret gravat",
      "Nume, versuri sau un citat ales de familie",
      "Vaze, candelă și soclu în trepte",
      "Montaj făcut de echipa noastră, cu garanție de 30 de ani",
    ],
    faq: [
      {
        q: "Care este diferența dintre un monument și un mormânt?",
        a: "Monumentul (crucea sau stela) este piesa verticală, cu numele și inscripția. Mormântul complet are în plus cadrul și lespedea care acoperă locul de veci. Puteți comanda acum doar monumentul și mai târziu restul, sau totul deodată.",
      },
      {
        q: "Pot alege un model din galerie, dar în altă culoare sau mărime?",
        a: "Da. Aproape orice model se poate lucra în altă culoare de granit sau la altă mărime. Spuneți-ne codul modelului și ce ați dori să fie diferit.",
      },
      {
        q: "Se poate monta monumentul pe un mormânt care există deja?",
        a: "De cele mai multe ori, da. Ne uităm întâi la baza existentă (ne puteți trimite și o fotografie) și vă spunem sincer dacă este bună sau trebuie refăcută.",
      },
    ],
    cover: "cruci/cruce-granit-negru-inima-inger-cruce-08",
  },
  {
    slug: "cruci-duble",
    path: "monumente-duble",
    oldPath: "cruci-duble",
    prefix: "CD",
    name: "Monumente duble",
    title: "Monumente funerare duble din granit",
    singular: "monument dublu",
    lede: "Pentru soți, părinți sau frați care rămân împreună: o singură piatră, două nume, aceeași grijă.",
    seoTitle: "Monumente funerare duble din granit pentru soți – Baia Mare",
    seoDescription:
      "Monumente duble din granit, în formă de carte deschisă sau cu cruce în centru, cu două inscripții, icoane sau portrete. Garanție scrisă 30 de ani. Recea, lângă Baia Mare.",
    intro: [
      "Un monument dublu unește două nume pe aceeași piatră, de obicei soț și soție, uneori părinți sau frați. Cele mai cerute forme sunt cartea deschisă, cu câte o pagină pentru fiecare, și stela dublă cu cruce în centru.",
      "Multe familii îl comandă din timp, cu ambele nume. A doua dată se gravează mai târziu, cu aceleași litere, ca totul să arate unitar și peste ani.",
    ],
    options: [
      "Formă de carte deschisă sau stelă dublă cu cruce",
      "Două inscripții, două portrete sau două icoane",
      "Granit negru, gri, roz sau albastru",
      "Se poate face din timp, cu data completată ulterior",
      "Vaze și candelă integrate în soclu",
      "Garanție scrisă de 30 de ani",
    ],
    faq: [
      {
        q: "Se poate grava acum un singur nume și al doilea mai târziu?",
        a: "Da. Pregătim de la început locul pentru ambele inscripții, astfel încât literele să arate la fel și peste ani. A doua inscripție o putem scrie direct în cimitir, fără să demontăm monumentul.",
      },
      {
        q: "Ce mărime are un monument dublu?",
        a: "Depinde de lățimea locului de veci și de model. Vă recomandăm dimensiunile potrivite după ce aflăm cât loc aveți la dispoziție.",
      },
    ],
    cover: "cruci-duble/cruce-dubla-granit-negru-cruce-trepte-01",
  },
  {
    slug: "morminte",
    path: "morminte-simple",
    oldPath: "morminte",
    prefix: "M",
    name: "Morminte simple",
    title: "Morminte simple din granit",
    singular: "mormânt simplu",
    lede: "Mormântul complet pentru un loc de veci (cadru, lespede și monument), în culoare economică sau premium.",
    seoTitle: "Morminte simple din granit, economic sau premium – Baia Mare",
    seoDescription:
      "Morminte simple din granit, complete: cadru, lespede și monument, în culoare economică (gri) sau premium (negru lustruit). Producător în Recea, lângă Baia Mare. Garanție scrisă 30 de ani.",
    intro: [
      "Un mormânt complet înseamnă cadrul care închide locul de veci, lespedea de deasupra și monumentul. Când toate sunt lucrate și montate de aceeași echipă, piesele se potrivesc între ele, iar garanția acoperă întregul ansamblu.",
      "Îl puteți face în culoare economică, din granit gri, sau premium, din granit negru lustruit ori culori rare. Construcția și montajul sunt aceleași; diferă piatra.",
    ],
    options: [
      "Cadru, lespede și monument lucrate împreună",
      "Culoare economică (gri) sau premium (negru, albastru, roșu)",
      "Lespede lustruită sau pietriș decorativ",
      "Icoană sau portret gravat, sculptură, litere albe sau aurii",
      "Demolarea mormântului vechi și fundația, dacă e nevoie",
      "Garanție scrisă de 30 de ani pentru tot ansamblul",
    ],
    tiers: graveTiers,
    faq: [
      {
        q: "Care este diferența dintre economic și premium?",
        a: "Doar piatra. Cadrul, lespedea, fundația și montajul sunt la fel, cu aceeași garanție de 30 de ani. Granitul gri costă mai puțin; granitul negru lustruit sau culorile rare costă mai mult și arată mai deosebit.",
      },
      {
        q: "Când se poate face mormântul după înmormântare?",
        a: "De regulă după ce pământul s-a așezat, de cele mai multe ori după 6–12 luni. Vă spunem sincer când este momentul potrivit pentru locul dumneavoastră.",
      },
      {
        q: "Pot alege monumentul dintr-un model și mormântul din altul?",
        a: "Da. Putem combina stela dintr-un model cu cadrul și lespedea din altul. Spuneți-ne codurile și vă spunem dacă se potrivesc.",
      },
    ],
    cover: "morminte/mormant-granit-negru-alb-icoana-madona-05",
  },
  {
    slug: "morminte-duble",
    path: "morminte-duble",
    oldPath: "morminte-duble",
    prefix: "MD",
    name: "Morminte duble",
    title: "Morminte duble din granit",
    singular: "mormânt dublu",
    lede: "Pentru două locuri de veci alăturate: un singur ansamblu, în culoare economică sau premium, lucrat și montat ca un întreg.",
    seoTitle: "Morminte duble din granit, economic sau premium – Baia Mare",
    seoDescription:
      "Morminte duble din granit gri (economic) sau negru lustruit (premium): stele unite, două inimi, carte deschisă, icoane și portrete gravate. Garanție scrisă 30 de ani.",
    intro: [
      "Mormântul dublu așază două locuri de veci sub același cadru, cu stele unite sau separate și o cruce care le leagă. Îl puteți face în granit gri, varianta economică, sau în granit negru lustruit, care se curăță ușor și ale cărui inscripții se văd de departe.",
      "Pe o suprafață atât de mare, fundația și montajul contează enorm: o lespede care se lasă cu un centimetru se vede imediat. Aici garanția de 30 de ani face cea mai mare diferență.",
    ],
    options: [
      "Două locuri sub același cadru",
      "Culoare economică (gri) sau premium (negru lustruit)",
      "Stele unite, două inimi sau carte deschisă",
      "Portrete și icoane gravate pentru fiecare",
      "Cavou betonat dedesubt, pentru 2 sau 4 persoane",
      "Garanție scrisă de 30 de ani",
    ],
    tiers: graveTiers,
    faq: [
      {
        q: "Pot face mormântul dublu acum, chiar dacă deocamdată e ocupat un singur loc?",
        a: "Da, este o alegere frecventă. Lucrăm ansamblul complet, iar a doua inscripție se completează ulterior, direct în cimitir.",
      },
      {
        q: "Care este diferența dintre economic și premium?",
        a: "Doar piatra. Cadrul, lespedea, fundația și montajul sunt la fel, cu aceeași garanție de 30 de ani. Granitul gri costă mai puțin; granitul negru lustruit costă mai mult și arată mai deosebit.",
      },
      {
        q: "Cât durează realizarea unui mormânt dublu?",
        a: "Depinde de model și de anotimp. Vă spunem un termen clar atunci când stabilim detaliile.",
      },
    ],
    cover: "morminte-duble/mormant-dublu-granit-negru-icoane-maica-domnului-07",
  },
];


const PREFIX: Record<CategorySlug, string> = { cruci: "C", "cruci-duble": "CD", morminte: "M", "morminte-duble": "MD" };

function item(category: CategorySlug, file: string, title: string, alt: string, caption: string, focus?: string): Photo {
  const number = file.match(/-(\d{2})$/)?.[1] ?? "00";
  return { key: `${category}/${file}`, code: `${PREFIX[category]}-${number}`, category, title, alt, caption, focus };
}

export const photos: Photo[] = [
  /* ---------- Cruci ---------- */
  item("cruci", "cruce-granit-albastru-violet-cruce-lampa-01", "Stelă cu cruce, granit albastru-violet", "Stelă din granit albastru-violet cu cruce și lanternă pe soclu în trepte", "Stelă din granit albastru-violet cu cruce integrată, soclu masiv în trepte și candelă alăturată.", "50% 40%"),
  item("cruci", "cruce-granit-negru-icoana-trepte-02", "Icoană gravată, granit negru", "Stelă din granit negru cu icoana Maicii Domnului pe soclu în trepte", "Stelă din granit negru cu icoana Maicii Domnului gravată, pe soclu din granit gri în trepte.", "40% 62%"),
  item("cruci", "cruce-granit-negru-inger-sculptat-03", "Înger sculptat și cruce gravată", "Stelă din granit negru cu înger sculptat și cruce gravată", "Stelă din granit negru cu înger sculptat în granit deschis, cruce gravată și vaze laterale.", "50% 45%"),
  item("cruci", "cruce-granit-negru-aripi-citat-04", "Stelă „aripi” cu citat gravat", "Stelă mare din granit negru cu formă de aripi și citat gravat", "Stelă înaltă din granit negru, cu partea de sus în formă de aripi și un citat gravat cu litere albe.", "50% 45%"),
  item("cruci", "cruce-granit-gri-cruce-disc-floral-05", "Cruce cu medalion și flori, granit gri", "Stelă din granit gri cu cruce, disc și motive florale", "Granit gri cu cruce în relief, medalion lustruit pentru inscripție și ornament floral sculptat."),
  item("cruci", "cruce-granit-negru-inima-ingeri-06", "Inimă cu îngeri sculptați", "Stelă din granit negru în formă de inimă cu îngeri copii sculptați", "Stelă din granit negru cu inimă lustruită și doi îngeri copii sculptați deasupra.", "50% 40%"),
  item("cruci", "cruce-granit-negru-inger-sculptat-aripi-07", "Înger cu aripi, sculptat în granit", "Stelă din granit negru cu înger sculptat cu aripi", "Înger cu aripi mari, sculptat în granit gri, aplecat peste o stelă din granit negru.", "50% 30%"),
  item("cruci", "cruce-granit-negru-inima-inger-cruce-08", "Inimă cu înger gravat și cruce", "Stelă din granit negru cu inimă, înger gravat și cruce", "Inimă din granit negru cu înger gravat în detaliu, cruce ornamentală și aripi sculptate pe margine.", "50% 40%"),
  item("cruci", "cruce-granit-roz-cruce-frunze-09", "Cruce cu frunze de laur, granit roz", "Stelă din granit roz cu cruce și frunze sculptate", "Granit roz-gri cu cruce în relief, frunze de laur sculptate și contur în formă de flacără."),
  item("cruci", "cruce-granit-roz-maroniu-cruce-val-10", "Cruce în relief, granit roz-maroniu", "Stelă din granit roz-maroniu cu cruce în relief", "Granit roz-maroniu cu cruce mare în relief și linii ondulate pe margine."),
  item("cruci", "cruce-granit-multicolor-cruce-decupata-11", "Cruce decupată, granit multicolor", "Stelă din granit multicolor cu cruce decupată", "Granit multicolor cu vene roșiatice, cruce decupată în piatră și contur în formă de flacără."),
  item("cruci", "cruce-granit-maro-cruce-disc-flori-12", "Cruce cu medalion și flori, granit maro", "Stelă din granit maro cu cruce, disc și flori sculptate", "Granit gri-maro cu cruce, medalion central și flori sculptate."),
  item("cruci", "cruce-granit-rosu-multicolor-cruce-flacara-13", "Cruce „flacără”, granit roșu", "Stelă din granit roșu multicolor cu cruce și formă de flacără", "Granit roșu multicolor cu cruce în relief și contur în formă de flacără.", "45% 50%"),
  item("cruci", "cruce-marmura-alba-cruce-14", "Cruce din marmură albă", "Stelă din marmură albă cu cruce", "Stelă din marmură albă cu cruce separată și placă pentru inscripție."),
  item("cruci", "cruce-granit-bej-roz-val-15", "Stelă ondulată, granit bej-roz", "Stelă din granit bej-roz cu formă ondulată", "Stelă din granit bej-roz cu formă ondulată și pliuri sculptate la bază, fără cruce."),
  item("cruci", "cruce-granit-gri-cruce-val-16", "Cruce înaltă cu val, granit gri", "Stelă din granit gri cu cruce înaltă și val sculptat", "Granit gri cu cruce înaltă și val sculptat în relief."),

  item("cruci", "cruce-granit-negru-crucifix-soclu-memorial-17", "Granit negru cu crucifix alb pe soclu cu inscripție", "Cruce din granit negru cu crucifix alb pe soclu cu inscripție", "Cruce înaltă din granit negru cu Hristos răstignit în relief alb, așezată pe soclu înalt cu inscripție lungă gravată; amplasată în câmp deschis, cer albastru, pe platformă de beton."),
  item("cruci", "cruce-granit-negru-cruce-soclu-inscriptii-laterale-18", "Granit negru pe soclu cu nume gravate pe lateral", "Cruce din granit negru pe soclu cu nume gravate pe lateral", "Cruce simplă din granit negru pe soclu înalt, cu nume gravate pe latura soclului; fotografiată din spate/lateral, cu un pod în fundal și pietriș la bază."),
  item("cruci", "cruce-granit-roz-cruce-ornamentala-evantai-19", "Granit roz cu cruce ornamentală și pliuri laterale", "Stelă din granit roz cu cruce ornamentală și pliuri laterale", "Stelă din granit roz-gri cu cruce ornamentală în vârf, formă înaltă și pliuri laterale tip evantai; model de expoziție, în fața unui gard metalic."),
  item("cruci", "cruce-granit-verde-inchis-cruce-frunza-20", "Granit verde închis în formă de frunză cu cruce", "Stelă din granit verde închis în formă de frunză cu cruce", "Stelă în formă de frunză din granit verde-măsliniu cu cruce în relief și accent de granit deschis pe margine; model de expoziție."),
  item("cruci", "cruce-granit-liliachiu-cruce-frunza-21", "Granit liliachiu în formă de frunză cu cruce", "Stelă din granit liliachiu în formă de frunză cu cruce", "Stelă în formă de frunză din granit liliachiu-violet cu cruce în relief și linie decorativă deschisă pe margine; model de expoziție."),
  item("cruci", "cruce-granit-gri-roz-cruce-frunza-inscriptie-22", "Granit gri-roz cu cruce și inscripție gravată", "Stelă din granit gri-roz cu cruce și inscripție gravată", "Stelă în formă de frunză din granit gri-roz cu cruce, inscripție gravată cu două nume (exemplu de text) și soclu; model de expoziție."),
  item("cruci", "cruce-granit-rosu-multicolor-val-fara-cruce-23", "Granit roșu multicolor cu formă ondulată", "Stelă din granit roșu multicolor cu formă ondulată", "Stelă din granit roșu multicolor cu vene accentuate, formă ondulată, fără cruce; model de expoziție, alte stele în fundal."),
  item("cruci", "cruce-granit-gri-cruce-frunza-model-24", "Granit gri în formă de frunză cu cruce", "Stelă din granit gri în formă de frunză cu cruce", "Stelă în formă de frunză din granit gri-pătat cu cruce în relief și detaliu de bandă deschisă; model de expoziție, gard în fundal."),

  /* ---------- Cruci duble ---------- */
  item("cruci-duble", "cruce-dubla-granit-negru-cruce-trepte-01", "Cruce dublă cu cruce centrală", "Stelă dublă din granit negru cu cruce pe soclu din granit gri în trepte", "Cruce dublă din granit negru cu cruce în centru, două inscripții și vaze, pe soclu din granit gri în trepte.", "55% 62%"),
  item("cruci-duble", "cruce-dubla-granit-albastru-gri-carte-deschisa-02", "Carte deschisă, granit albastru-gri", "Stelă dublă în formă de carte deschisă din granit albastru-gri", "Cruce dublă în formă de carte deschisă din granit albastru-gri, cu stâlpi laterali și soclu în trepte.", "45% 55%"),
  item("cruci-duble", "cruce-dubla-granit-roz-cruce-doua-madone-03", "Două icoane gravate și cruce", "Stelă dublă din granit roz cu cruce și două icoane gravate", "Cruce dublă din granit roz-gri cu cruce înaltă în centru și două icoane gravate ale Maicii Domnului.", "62% 50%"),
  item("cruci-duble", "cruce-dubla-granit-gri-inchis-doua-stele-cruce-decupata-04", "Două stele cu cruci decupate", "Stelă dublă din granit gri-închis cu două plăci și cruci decupate", "Două stele verticale din granit gri-închis, cu decupaje care formează câte o cruce."),
  item("cruci-duble", "cruce-dubla-granit-roz-carte-deschisa-cruce-05", "Carte deschisă cu cruce, granit roz", "Stelă dublă din granit roz în formă de carte deschisă cu cruce", "Carte deschisă din granit roz-gri, cu cruce înaltă în centru."),

  item("cruci-duble", "cruce-dubla-granit-gri-doua-stele-cruce-inscriptii-06", "Granit gri cu cruce între două plăci inscripționate", "Stelă dublă din granit gri cu cruce între două plăci inscripționate", "Stelă dublă din granit gri cu cruce înaltă între două plăci cu motiv floral și inscripții, pe soclu simplu, în cimitir pe un deal."),
  item("cruci-duble", "cruce-dubla-granit-gri-cruce-doua-icoane-gravate-07", "Granit gri cu cruce și două icoane gravate", "Stelă dublă din granit gri cu cruce și două icoane gravate", "Stelă dublă din granit gri cu cruce în centru și două icoane gravate (Maica Domnului și Iisus), pe soclu cu stâlpi mici laterali; cer cu nori, dealuri."),

  /* ---------- Morminte ---------- */
  item("morminte", "mormant-granit-negru-inima-trandafiri-01", "Inimă cu trandafiri sculptați", "Monument inimă din granit negru cu trandafiri sculptați și vaze laterale", "Monument în formă de inimă din granit negru lustruit, cu trandafiri sculptați, vaze laterale și un mesaj ales de familie.", "38% 50%"),
  item("morminte", "mormant-granit-albastru-gri-bloc-stela-cruce-03", "Mormânt masiv, granit albastru-gri", "Mormânt din granit albastru-gri cu stelă și cruce într-un cimitir", "Mormânt masiv din granit albastru-gri închis, cu blat lustruit și stelă cu cruce.", "50% 55%"),
  item("morminte", "mormant-granit-albastru-pietris-alb-cruce-04", "Cadru de granit cu pietriș alb", "Mormânt simplu cu cadru din granit albastru-gri, pietriș alb și stelă cu cruce", "Cadru din granit albastru-gri cu pat de pietriș alb, stelă cu cruce și candelă.", "50% 40%"),
  item("morminte", "mormant-granit-negru-alb-icoana-madona-05", "Granit negru și alb, cu icoană", "Mormânt din granit negru și alb cu icoana Maicii Domnului gravată", "Mormânt din granit negru și alb, cu stelă înaltă și icoana Maicii Domnului gravată.", "42% 50%"),
  item("morminte", "mormant-granit-gri-stela-cerc-cruce-06", "Lespede în pantă și medalion", "Mormânt din granit gri cu stelă cu cerc și cruce", "Mormânt din granit gri cu lespede în pantă și stelă cu medalion, cruce și flori.", "50% 55%"),
  item("morminte", "mormant-granit-rosu-multicolor-stela-flacara-07", "Granit roșu multicolor", "Mormânt din granit roșu multicolor cu stelă flacără și cruce", "Mormânt din granit roșu multicolor cu lespede lustruită și stelă cu cruce în formă de flacără.", "50% 60%"),
  item("morminte", "mormant-granit-gri-stela-cruce-model-08", "Stelă-cruce, granit gri deschis", "Mormânt din granit gri deschis cu stelă în formă de cruce", "Mormânt din granit gri deschis cu stelă în formă de cruce și lespede în pantă.", "50% 60%"),
  item("morminte", "mormant-granit-gri-stela-val-model-09", "Stelă ondulată, granit gri", "Mormânt din granit gri deschis cu stelă ondulată", "Mormânt din granit gri deschis cu stelă ondulată, fără cruce.", "50% 60%"),
  item("morminte", "mormant-granit-gri-stela-val-beton-10", "Stelă ondulată cu stâlpi laterali", "Mormânt din granit gri deschis cu stelă ondulată pe platformă de beton", "Mormânt din granit gri deschis cu stelă ondulată și stâlpi laterali.", "50% 60%"),
  item("morminte", "mormant-granit-gri-stela-cu-cruce-in-lucru-02", "În atelier, înainte de montaj", "Mormânt simplu din granit gri cu stelă și cruce, fotografiat în lucru", "Mormânt din granit gri cu stelă ovală, cruce și stâlpi laterali, fotografiat în atelier înainte de montaj.", "60% 50%"),

  item("morminte", "mormant-granit-gri-stela-neagra-cruce-felinar-11", "Granit gri cu stelă neagră, cruce și felinar", "Mormânt din granit gri cu stelă neagră, cruce și felinar", "Mormânt din granit gri-pătat cu soclu în trepte, stelă neagră cu cruce și felinar lateral; în lucru, pe platformă de beton proaspăt, cimitir în fundal."),
  item("morminte", "mormant-granit-gri-stela-neagra-carte-vaza-12", "Granit gri cu stelă neagră, carte deschisă și vază", "Mormânt din granit gri cu stelă neagră, carte deschisă și vază", "Mormânt din granit gri cu două lespezi, stelă neagră cu cruce, carte deschisă și vază din granit pe lespede; lucrare finalizată în cimitir, în fața unei case cu acoperiș roșu."),
  item("morminte", "mormant-granit-gri-lespede-doua-parti-carte-deschisa-13", "Granit gri cu carte deschisă, vază și stelă neagră", "Mormânt din granit gri cu carte deschisă, vază și stelă neagră", "Vedere de sus a unui mormânt din granit gri cu lespede în două părți, carte deschisă și vază din granit, stelă neagră cu cruce și felinare; beton proaspăt la bază."),
  item("morminte", "mormant-granit-negru-inima-portret-spate-14", "Granit negru cu stelă inimă, văzut din lateral", "Mormânt din granit negru cu stelă inimă, văzut din lateral", "Mormânt din granit negru lustruit cu stelă în formă de inimă cu portret gravat, văzut din spate/lateral, pe platformă de beton, în cimitir cu vegetație."),
  item("morminte", "mormant-granit-negru-inima-portret-lateral-stanga-15", "Granit negru lustruit cu stelă inimă și portret gravat", "Mormânt din granit negru lustruit cu stelă inimă și portret gravat", "Mormânt din granit negru lustruit cu stelă în formă de inimă cu portret gravat și inscripție, pe platformă de beton; vedere diagonală, cer albastru."),
  item("morminte", "mormant-granit-negru-inima-portret-unghi-jos-16", "Granit negru cu stelă inimă, văzut de jos, cu cer albastru", "Mormânt din granit negru cu stelă inimă, văzut de jos, cu cer albastru", "Mormânt din granit negru lustruit cu stelă inimă și lespede cu reflexii, fotografiat de jos, cu flori galbene în prim-plan; cer albastru."),
  item("morminte", "mormant-granit-gri-trepte-stela-neagra-icoana-17", "Granit gri cu stelă neagră cu icoană și înger alb alături", "Mormânt din granit gri cu stelă neagră cu icoană și înger alb alături", "Mormânt din granit gri cu soclu în trepte și stelă neagră cu icoană gravată, alături de un al doilea mormânt cu înger din marmură albă; cimitir de țară."),
  item("morminte", "mormant-granit-gri-doua-morminte-stela-neagra-inger-alb-18", "Două morminte din granit gri, cu stelă neagră și înger din marmură albă", "Două morminte din granit gri, cu stelă neagră și înger din marmură albă", "Două morminte alăturate din granit gri, unul cu stelă neagră cu portret gravat, altul cu statuie de înger din marmură albă; cimitir cu cruci și vegetație în jur."),
  item("morminte", "mormant-granit-gri-lespede-stela-neagra-inger-gravat-19", "Granit gri cu stelă neagră cu înger gravat", "Mormânt din granit gri cu stelă neagră cu înger gravat", "Mormânt din granit gri cu soclu în trepte, lespede lucioasă și stelă neagră cu înger gravat și cruce; cimitir aglomerat în spate."),
  item("morminte", "mormant-granit-gri-stela-neagra-simpla-beton-proaspat-20", "Mormânt simplu din granit gri cu stelă neagră pe platformă de beton", "Mormânt simplu din granit gri cu stelă neagră pe platformă de beton", "Mormânt simplu din granit gri-deschis cu stelă neagră simplă, vase laterale, pe platformă de beton proaspăt; pământ și cer albastru în jur, casă cu acoperiș roșu în fundal."),
  item("morminte", "mormant-granit-gri-stela-neagra-cruce-gravata-21", "Granit gri cu stelă neagră cu cruce gravată", "Mormânt din granit gri cu stelă neagră cu cruce gravată", "Mormânt din granit gri cu stelă neagră cu cruce albă gravată și inscripție, pe platformă de beton; câmp și cer albastru."),
  item("morminte", "mormant-granit-negru-inima-portret-frontal-22", "Granit negru cu stelă inimă și lespede gravată, vedere frontală", "Mormânt din granit negru cu stelă inimă și lespede gravată, vedere frontală", "Mormânt din granit negru lustruit cu stelă inimă cu portret gravat, lespede cu portret/sculptură gravată și bordură; vedere frontală de sus, pe platformă de beton."),
  item("morminte", "mormant-granit-gri-stela-cruce-lespede-simpla-23", "Granit gri cu stelă cu cruce și lespede simplă", "Mormânt din granit gri cu stelă cu cruce și lespede simplă", "Mormânt din granit gri cu o lespede simplă, stelă cu cruce și pavaj de beton; fundal cu copaci și alte monumente."),
  item("morminte", "mormant-granit-gri-stela-sculptata-flori-aproape-24", "Granit gri cu stelă sculptată decorativ și flori", "Mormânt din granit gri cu stelă sculptată decorativ și flori", "Mormânt din granit gri cu două lespezi, stelă sculptată cu motive decorative și flori albe în vârf; vedere apropiată în cimitir."),
  item("morminte", "mormant-granit-gri-stela-sculptata-cruce-unghi-25", "Granit gri cu stelă sculptată și cruce", "Mormânt din granit gri cu stelă sculptată și cruce", "Mormânt din granit gri cu soclu în trepte, stelă cu cruce și ornamente sculptate (valuri/frunze), într-un cimitir urban; cer cu nori."),
  item("morminte", "mormant-granit-gri-stela-sculptata-cruce-copac-26", "Granit gri cu stelă cu cruce și model sculptat", "Mormânt din granit gri cu stelă cu cruce și model sculptat", "Mormânt din granit gri cu stelă cu cruce și model sculptat, lespede în două părți; copac mare în spate, cimitir cu alte morminte."),
  item("morminte", "mormant-granit-gri-lespede-stele-in-rand-27", "Granit gri cu lespede lucioasă într-un rând de monumente", "Mormânt din granit gri cu lespede lucioasă într-un rând de monumente", "Mormânt nou din granit gri cu lespede lucioasă și bordură, într-un rând de morminte cu stele din granit alb-gri cu cruce; lumină bună, vegetație în fundal."),
  item("morminte", "mormant-granit-gri-cadru-pat-floral-inger-alb-28", "Mormânt cu bordură din granit gri, pat floral și înger alb pe stelă neagră", "Mormânt cu bordură din granit gri, pat floral și înger alb pe stelă neagră", "Mormânt cu bordură din granit gri umplut cu pat floral (plante verzi și flori), stelă neagră cu înger din marmură albă în spate; pe platformă de beton, în natură."),
  item("morminte", "mormant-granit-gri-cadru-pat-flori-crizanteme-29", "Mormânt cu cadru din granit gri și crizanteme, cu stelă inscripționată", "Mormânt cu cadru din granit gri și crizanteme, cu stelă inscripționată", "Mormânt cu cadru din granit gri umplut cu pământ și crizanteme roz și galbene, stelă gri-închis cu nume; cimitir cu copaci în fundal."),
  item("morminte", "mormant-granit-negru-stela-inalta-cadru-gri-flori-30", "Mormânt cu cadru de granit gri și stelă înaltă neagră cu inscripție", "Mormânt cu cadru de granit gri și stelă înaltă neagră cu inscripție", "Mormânt cu cadru din granit gri-deschis, pat cu crizanteme, stelă înaltă neagră cu inscripție lungă și vaze negre; cimitir cu brazi în fundal."),
  item("morminte", "mormant-granit-gri-stela-neagra-cadru-flori-roz-31", "Mormânt cu cadru din granit gri, flori roz și stelă neagră", "Mormânt cu cadru din granit gri, flori roz și stelă neagră", "Mormânt cu cadru din granit gri, pat cu crizanteme roz și galbene, stelă neagră cu inscripții și vârf din piatră gri; cimitir cu copaci."),
  item("morminte", "mormant-granit-gri-stela-cruce-flori-felinare-32", "Granit gri cu stelă cu cruce, flori și felinare", "Mormânt din granit gri cu stelă cu cruce, flori și felinare", "Mormânt din granit gri cu bordură, stelă ondulată cu cruce și inscripții, flori galbene și roșii și felinare; furgonetă albă parțial vizibilă în stânga."),
  item("morminte", "mormant-granit-gri-roz-stela-frunza-bordura-pamant-33", "Granit gri cu stelă picătură cu cruce și bordură", "Mormânt din granit gri cu stelă picătură cu cruce și bordură", "Mormânt din granit gri-roz cu stelă în formă de picătură cu cruce, benzi de protecție galbene, bordură de beton și pat cu pământ; cer albastru, cimitir în fundal."),
  item("morminte", "mormant-granit-negru-lespede-lucioasa-stela-neagra-cos-34", "Granit negru lustruit cu stelă neagră pe platformă de beton", "Mormânt din granit negru lustruit cu stelă neagră pe platformă de beton", "Mormânt din granit negru lustruit cu lespede lucioasă și stelă neagră, pe platformă de beton; coș industrial și cimitir în fundal."),
  item("morminte", "mormant-granit-negru-lespede-lucioasa-stela-neagra-duba-35", "Granit negru lustruit cu stelă neagră într-un cimitir aglomerat", "Mormânt din granit negru lustruit cu stelă neagră într-un cimitir aglomerat", "Mormânt din granit negru lustruit cu stelă neagră, pe platformă de beton; cimitir aglomerat, dubă albă cu sigla firmei în fundal."),
  item("morminte", "mormant-granit-negru-lespede-dubla-stela-cruce-lateral-36", "Granit negru lustruit cu stelă cu cruce în cimitir", "Mormânt din granit negru lustruit cu stelă cu cruce în cimitir", "Mormânt din granit negru lustruit cu lespede în două straturi și stelă cu cruce, în cimitir, cu alte morminte în jur și clădiri în fundal."),
  item("morminte", "mormant-granit-negru-lespede-lucioasa-stela-cruce-casa-galbena-37", "Granit negru lustruit cu stelă cu cruce și casă galbenă în fundal", "Mormânt din granit negru lustruit cu stelă cu cruce și casă galbenă în fundal", "Mormânt din granit negru lustruit cu stelă cu cruce, vedere diagonală din colțul cimitirului; casă galbenă și copaci fără frunze în fundal."),

  /* ---------- Morminte duble ---------- */
  item("morminte-duble", "mormant-dublu-granit-negru-cruce-stele-unite-01", "Stele unite cu cruce, granit negru", "Mormânt dublu din granit negru lustruit cu cruce și două stele unite", "Mormânt dublu din granit negru lustruit: două stele unite cu cruce în centru și lespede cu margini ondulate."),
  item("morminte-duble", "mormant-dublu-granit-negru-stela-separata-02", "Stele duble și stelă separată", "Mormânt dublu din granit negru cu stele duble, cruce și stelă separată", "Mormânt dublu din granit negru cu stele duble, cruce și o stelă separată, pe soclu din granit gri."),
  item("morminte-duble", "mormant-dublu-granit-negru-cruce-dubla-inscriptii-albe-03", "Cruce peste două stele", "Mormânt dublu din granit negru cu cruce, două stele și inscripții gravate", "Mormânt dublu din granit negru lustruit, cu cruce deasupra a două stele cu inscripții albe."),
  item("morminte-duble", "mormant-dublu-granit-gri-deschis-cruce-stele-gemene-04", "Stele gemene, granit gri deschis", "Mormânt dublu din granit gri deschis cu stele gemene și cruce", "Mormânt dublu din granit gri deschis, cu stele gemene, cruce în centru și soclu în trepte."),
  item("morminte-duble", "mormant-dublu-granit-rosu-negru-stela-carte-cruce-05", "Carte cu cruce, granit negru-roșiatic", "Mormânt dublu din granit negru-roșiatic cu stelă carte și cruce", "Mormânt dublu din granit negru-roșiatic, cu lespede din două plăci și stelă în formă de carte cu cruce.", "40% 50%"),
  item("morminte-duble", "mormant-dublu-granit-negru-inimi-cruce-lanterne-06", "Două inimi cu portrete și lanterne", "Mormânt dublu din granit negru cu două inimi, portrete gravate și cruce", "Mormânt dublu din granit negru lustruit, cu două inimi și portrete gravate, cruce și lanterne.", "42% 50%"),
  item("morminte-duble", "mormant-dublu-granit-negru-icoane-maica-domnului-07", "Două icoane gravate și cruce", "Mormânt dublu din granit negru cu icoane gravate și cruce", "Mormânt dublu din granit negru, cu două icoane gravate ale Maicii Domnului și cruce în centru.", "38% 50%"),
  item("morminte-duble", "mormant-dublu-granit-negru-doua-stele-vaze-prim-plan-08", "Două stele cu vaze, detaliu", "Două stele din granit negru cu inscripții și vaze, prim-plan", "Detaliu: două stele din granit negru cu inscripții albe și vaze laterale."),
  item("morminte-duble", "mormant-dublu-granit-negru-doua-inimi-crucifix-sigla-09", "Două inimi și crucifix auriu", "Mormânt dublu din granit negru cu două inimi și crucifix", "Mormânt dublu din granit negru cu două inimi, crucifix auriu și îngeri pe lespede.", "42% 50%"),
  item("morminte-duble", "mormant-dublu-granit-negru-lustruit-crucifix-10", "Granit negru lustruit ca oglinda", "Mormânt dublu din granit negru lustruit cu crucifix și lanterne", "Mormânt dublu din granit negru lustruit ca oglinda, cu crucifix și lanterne.", "40% 50%"),
  item("morminte-duble", "mormant-dublu-granit-negru-cruce-aripi-cruci-incrustate-11", "Stelă „aripi” și cruci încrustate", "Mormânt dublu cu stelă neagră în formă de aripi și cruci incrustate pe lespezi", "Mormânt dublu cu stelă neagră în formă de aripi, cruce mare și cruci negre încrustate în lespezi deschise."),
  item("morminte-duble", "mormant-dublu-granit-negru-inima-lespede-lucioasa-12", "Inimă și lespede lucioasă", "Mormânt din granit negru cu stelă în formă de inimă și lespede lucioasă", "Stelă în formă de inimă din granit negru, cu două nume și lespede neagră lucioasă."),
  item("morminte-duble", "mormant-dublu-granit-negru-doua-stele-cruce-ornamente-frontal-13", "Granit negru cu două stele ornamentale și cruce", "Mormânt dublu din granit negru cu două stele ornamentale și cruce", "Mormânt dublu din granit negru lustruit cu două stele cu ornament în formă de frunză/aripi și cruce în centru, pe platformă largă de beton; cer albastru, cimitir în fundal."),
  item("morminte-duble", "mormant-dublu-granit-negru-doua-stele-lespede-lucioasa-lateral-14", "Granit negru cu lespede lucioasă și stele ornamentale", "Mormânt dublu din granit negru cu lespede lucioasă și stele ornamentale", "Mormânt dublu din granit negru cu lespede lucioasă în două părți, stele cu ornamente și cruce; vedere laterală pe platformă de beton, în cimitir."),
  item("morminte-duble", "mormant-dublu-granit-negru-doua-stele-cruce-vaze-frontal-aproape-15", "Granit negru cu cruce mare și vaze, vedere frontală", "Două stele din granit negru cu cruce mare și vaze, vedere frontală", "Prim-plan frontal pe două stele din granit negru cu cruce mare în centru, vaze laterale și inscripții cu nume; soclu negru în trepte pe platformă de beton."),
  item("morminte-duble", "mormant-dublu-granit-negru-doua-lespezi-stele-ornamentale-furgoneta-16", "Granit negru cu lespezi lucioase și stele ornamentale", "Mormânt dublu din granit negru cu lespezi lucioase și stele ornamentale", "Mormânt dublu din granit negru cu două lespezi lucioase și stele cu ornamente și cruce, văzut lateral; furgonetă albă și vegetație în fundal."),
  item("morminte-duble", "mormant-dublu-granit-negru-inimi-cruce-felinare-apus-17", "Granit negru cu stele inimă, cruce și felinare, la apus", "Mormânt dublu din granit negru cu stele inimă, cruce și felinare, la apus", "Mormânt dublu din granit negru cu două stele inimă, cruce deasupra, felinare aprinse și flori, pe platformă de granit alb-gri; cer întunecat de furtună/seară."),
  item("morminte-duble", "mormant-dublu-granit-gri-doua-inimi-portrete-treptele-18", "Granit gri cu două stele negre inimă cu portrete", "Mormânt dublu din granit gri cu două stele negre inimă cu portrete", "Mormânt dublu din granit gri deschis cu lespede în două părți, soclu în trepte și două stele negre în formă de inimă cu portrete gravate; cimitir cu copaci."),
  item("morminte-duble", "mormant-dublu-granit-gri-deschis-stela-dubla-cruce-cer-albastru-19", "Granit gri deschis cu stelă dublă și cruce", "Mormânt dublu din granit gri deschis cu stelă dublă și cruce", "Mormânt dublu din granit gri deschis cu două lespezi, stelă dublă cu cruce, soclu în trepte; cer albastru cu nori, cimitir nou în jur."),
  item("morminte-duble", "mormant-dublu-granit-gri-stela-cruce-frunza-doua-nume-frontal-20", "Granit gri cu stelă cu cruce și frunză, două nume", "Mormânt din granit gri cu stelă cu cruce și frunză, două nume", "Mormânt din granit gri cu stelă lată cu cruce și motiv de frunză, două nume; lespede mare, soclu în trepte, vedere frontală."),
  item("morminte-duble", "mormant-dublu-granit-gri-stela-cruce-frunza-doua-nume-unghi-21", "Granit gri cu stelă cu cruce și frunză, vedere diagonală", "Mormânt din granit gri cu stelă cu cruce și frunză, vedere diagonală", "Mormânt din granit gri cu stelă cu cruce și motiv de frunză, două nume, lespede lată și soclu în trepte; cer albastru cu nori."),
  item("morminte-duble", "mormant-dublu-granit-gri-stela-cruce-lespede-lata-furgonete-22", "Granit gri cu stelă cu cruce și lespede lată", "Mormânt din granit gri cu stelă cu cruce și lespede lată", "Mormânt din granit gri deschis cu lespede lată, stelă cu cruce, pe platformă; pietriș și două furgonete în fundal, nori mari."),
  item("morminte-duble", "mormant-dublu-granit-gri-lespede-dubla-grinzi-lemn-furgoneta-23", "Granit gri în lucru, cu grinzi de lemn", "Mormânt dublu din granit gri în lucru, cu grinzi de lemn", "Mormânt dublu din granit gri cu două lespezi lustruite, stelă ovală; în lucru, cu grinzi de lemn de sprijin, furgonetă albă și oameni în fundal."),
  item("morminte-duble", "mormant-dublu-granit-roz-gri-lespede-dubla-stela-lemn-stalpi-curent-24", "Granit roz-gri în lucru, cu stele și grinzi de lemn", "Mormânt dublu din granit roz-gri în lucru, cu stele și grinzi de lemn", "Mormânt dublu din granit roz-gri cu lespede în două părți, stelă ovală înaltă și grinzi de lemn de sprijin; stâlpi de înaltă tensiune în fundal."),
  item("morminte-duble", "mormant-dublu-granit-gri-lespede-dubla-stela-mica-cerc-albastru-25", "Granit gri cu două lespezi și stelă mică", "Mormânt dublu din granit gri cu două lespezi și stelă mică", "Mormânt dublu din granit gri cu două lespezi, stelă mică și soclu în trepte; sat/cimitir în fundal, un camion la dreapta."),
  item("morminte-duble", "mormant-dublu-granit-gri-stela-dubla-copac-foto-vertical-26", "Granit gri cu stelă dublă și cruce", "Mormânt dublu din granit gri cu stelă dublă și cruce", "Mormânt dublu din granit gri cu lespede din două plăci și stelă dublă cu cruce, copac mare în fundal; cimitir însorit."),
  item("morminte-duble", "mormant-dublu-granit-gri-stela-dubla-cruce-cimitir-27", "Granit gri cu stelă dublă și cruce în cimitir", "Mormânt dublu din granit gri cu stelă dublă și cruce în cimitir", "Mormânt dublu din granit gri deschis cu lespede mare, stelă dublă cu cruce, soclu în trepte; cimitir cu cruce înaltă în spate și flori albe în stânga."),
  item("morminte-duble", "mormant-dublu-granit-negru-doua-stele-cruce-lespede-albastruie-28", "Granit negru și gri cu stele cu portrete și cruce", "Mormânt dublu din granit negru și gri cu stele cu portrete și cruce", "Mormânt dublu cu stele negre cu portrete, cruce neagră în vârf și lespede din granit gri-albastru cu două straturi; peisaj de deal cu cer senin."),
  item("morminte-duble", "mormant-dublu-granit-negru-stela-cruce-ornamente-aurii-trepte-29", "Mormânt dublu cu stelă neagră cu cruce și ornamente aurii", "Mormânt dublu cu stelă neagră cu cruce și ornamente aurii", "Mormânt dublu cu stelă neagră cu cruce și ornamente aurii, două nume, pe soclu din granit gri-deschis în trepte; câmp verde în spate."),
  item("morminte-duble", "mormant-dublu-granit-gri-lespede-dubla-stela-dubla-cruce-ortodoxa-30", "Granit gri cu stelă dublă și cruce ortodoxă", "Mormânt dublu din granit gri cu stelă dublă și cruce ortodoxă", "Mormânt dublu din granit gri deschis cu lespede din două plăci, soclu în trepte și stelă dublă cu cruce ortodoxă; dealuri și casă din lemn în fundal."),
  item("morminte-duble", "mormant-dublu-granit-gri-lespede-dubla-stela-dubla-lateral-stanga-31", "Granit gri cu stelă dublă, vedere din lateral", "Mormânt dublu din granit gri cu stelă dublă, vedere din lateral", "Mormânt dublu din granit gri deschis cu lespede din două plăci și stelă dublă cu cruce, văzut din stânga; peisaj de deal cu un mic pavilion din lemn."),
  item("morminte-duble", "mormant-dublu-granit-gri-lespede-dubla-stela-dubla-vedere-spate-32", "Granit gri cu stelă dublă, văzut din spate", "Mormânt dublu din granit gri cu stelă dublă, văzut din spate", "Mormânt dublu din granit gri deschis cu stelă dublă înaltă cu cruce, văzut din spate, cu bandă portocalie de protecție pe soclu; iarbă și pietriș în fundal."),
  item("morminte-duble", "mormant-dublu-granit-negru-doua-stele-cruce-pietris-salcie-33", "Granit negru cu două stele și cruce, pe pietriș", "Mormânt dublu din granit negru cu două stele și cruce, pe pietriș", "Mormânt dublu din granit negru lustruit cu două stele și cruce, pe platformă cu pietriș; salcie și gard din lemn în fundal, cer albastru."),
  item("morminte-duble", "mormant-dublu-granit-negru-litere-aurii-cruce-oglinda-34", "Granit negru cu litere aurii și lespede oglindă", "Mormânt dublu din granit negru cu litere aurii și lespede oglindă", "Mormânt dublu din granit negru cu litere aurii, stele tip carte cu cruce, lespede lucioasă cu reflexii; vedere diagonală în cimitir."),
  item("morminte-duble", "mormant-dublu-granit-negru-litere-aurii-cruce-frontal-35", "Granit negru cu litere aurii, vedere frontală", "Mormânt dublu din granit negru cu litere aurii, vedere frontală", "Mormânt dublu din granit negru cu stele tip carte, litere aurii, cruce neagră și lespede lucioasă cu reflexie; casa albă în fundal."),
  item("morminte-duble", "mormant-dublu-granit-gri-deschis-stele-aripi-cruce-expozitie-36", "Granit gri deschis cu stele aripi și cruce, model de expoziție", "Mormânt dublu din granit gri deschis cu stele aripi și cruce, model de expoziție", "Mormânt dublu din granit gri deschis cu două stele sculptate în formă de aripi și cruce în centru, lespede mare lustruită; model de expoziție pe pietriș, în fața unui gard."),
  item("morminte-duble", "mormant-dublu-granit-gri-stela-dubla-lespede-doua-parti-frontal-37", "Granit gri cu stelă dublă cu cruce, vedere frontală", "Mormânt dublu din granit gri cu stelă dublă cu cruce, vedere frontală", "Mormânt dublu din granit gri cu lespede din două plăci lustruite, stelă dublă cu cruce, soclu în trepte; cer cu nori, case în fundal."),
  item("morminte-duble", "mormant-dublu-granit-gri-stela-dubla-carte-cruce-lateral-38", "Granit gri cu stelă dublă tip carte și cruce", "Mormânt dublu din granit gri cu stelă dublă tip carte și cruce", "Mormânt dublu din granit gri cu stelă dublă tip carte, cruce, lespede din două plăci și soclu în trepte; vedere laterală, cimitir cu câmp în fundal."),
  item("morminte-duble", "mormant-dublu-granit-gri-lespede-lata-doua-parti-stela-ondulata-39", "Granit gri cu lespede lată din două părți și stelă ondulată", "Mormânt din granit gri cu lespede lată din două părți și stelă ondulată", "Mormânt din granit gri deschis cu lespede foarte lată din două părți, soclu în trepte și stelă ondulată în spate; cimitir cu alte monumente."),
  item("morminte-duble", "mormant-dublu-granit-negru-doua-stele-picatura-cruci-40", "Granit negru cu două stele în picătură și cruci", "Mormânt dublu din granit negru cu două stele în picătură și cruci", "Mormânt dublu din granit negru, două stele în formă de picătură cu cruci și detalii deschise, nume gravate, vaze negre; soclu din granit gri, cer albastru."),
  item("morminte-duble", "mormant-dublu-granit-negru-doua-stele-picatura-vedere-spate-41", "Granit negru cu stele în picătură, vedere din spate", "Mormânt dublu din granit negru cu stele în picătură, vedere din spate", "Mormânt dublu din granit negru: spatele celor două stele în picătură cu cruci, cu două lespezi de granit gri în față; copaci și cer albastru."),
];

export const showroomPhoto: Photo = {
  key: "showroom/showroom-monumente-onisa-recea",
  code: "",
  category: "showroom",
  title: "Showroom-ul din Recea",
  alt: "Showroom-ul Monumente Onișa din Recea, Strada Aeroportului 1, cu sigla „Memorie pentru o viață”",
  caption: "Showroom-ul nostru din Recea, pe Strada Aeroportului nr. 1.",
  focus: "50% 50%",
};

function show(file: string, alt: string, caption: string): Photo {
  return { key: `showroom/${file}`, code: "", category: "showroom", title: alt, alt, caption };
}

/** The display yard in Recea: every model there can be seen and touched before choosing. */
export const showroomYard: Photo[] = [
  show("showroom-curte-modele-granit-negru-gri-brazi-01", "Modele de morminte din granit negru și gri în curtea de expoziție", "Curtea de expoziție cu mai multe modele de morminte din granit negru și gri aliniate pe pietriș, stele cu cruce, brazi și gard în fundal."),
  show("showroom-curte-modele-granit-negru-doua-cruci-02", "Două monumente din granit negru în curtea de expoziție", "Curtea de expoziție cu două monumente din granit negru (unul dublu cu stelă cu cruce, altul cu cruce înaltă) pe pietriș, copaci în fundal."),
  show("showroom-curte-modele-granit-albastru-gri-doua-modele-03", "Două modele de morminte din granit albastru-gri în curtea de expoziție", "Două modele de morminte din granit albastru-gri (stelă dublă cu cruce și stelă cu val) pe ramă de lemn, în curtea de expoziție, pe pietriș."),
  show("showroom-curte-modele-granit-gri-sirul-din-fata-04", "Rând de modele de morminte din granit gri în curtea de expoziție", "Rând de modele de morminte din granit gri deschis în curtea de expoziție, cu stele diferite (cruce, val, aripi) în prim-plan, pietriș ud și copaci."),
  show("showroom-curte-modele-granit-gri-stele-cruce-val-05", "Modele de morminte din granit gri cu stele diferite în curtea de expoziție", "Mai multe modele de morminte din granit gri cu stele cu cruce, val și oval, aliniate în curtea de expoziție; gard negru și copaci în spate."),
  show("showroom-curte-modele-granit-gri-stele-cerc-cruce-06", "Trei modele de morminte din granit gri în curtea de expoziție", "Trei modele de morminte din granit gri în curtea de expoziție: stelă cu cerc și flori, stelă dublă cu cruce și o stelă înaltă cu cruce; gard și copaci în spate."),
  show("showroom-curte-modele-granit-gri-sir-unghi-07", "Șir de modele de morminte din granit gri în curtea de expoziție", "Șir de modele de morminte din granit gri în curtea de expoziție, văzute în diagonală, cu stele cu cruce și val; dealuri în depărtare."),
  show("showroom-curte-modele-granit-negru-sir-lung-08", "Șir de morminte din granit negru în curtea de expoziție", "Șir lung de morminte negre cu lespezi lucioase și două cruci negre înalte în capăt, în curtea de expoziție, pe pietriș; pereți și copaci în spate."),
  show("showroom-curte-modele-granit-gri-stele-diferite-09", "Modele de morminte din granit gri alb în curtea de expoziție", "Mai multe modele de morminte din granit gri alb în curtea de expoziție, cu stele diferite (cerc, cruce, val) în rând, văzute din față; copaci și dealuri în spate."),
  show("showroom-curte-modele-granit-gri-sir-perspectiva-10", "Perspectivă pe șirul de modele din curtea de expoziție", "Perspectivă pe șirul de modele de morminte din granit gri din curtea de expoziție; stele cu cruce și val, copaci cu frunze de toamnă în spate."),
  show("showroom-curte-modele-granit-gri-sir-primplan-11", "Primele modele din șirul de morminte din curtea de expoziție", "Primele modele din șirul de morminte din granit gri din curtea de expoziție, cu stele cu cruce și val și lespezi în două părți."),
];

const byKey = new Map(photos.map((p) => [p.key, p]));

export function photo(key: string): Photo {
  const found = byKey.get(key);
  if (!found) throw new Error(`Unknown photo: ${key}`);
  return found;
}

export function photosOf(slug: CategorySlug) {
  return photos.filter((p) => p.category === slug);
}

/** Looks a category up by URL segment (or folder slug). */
export function category(segment: string) {
  return categories.find((c) => c.path === segment || c.slug === segment);
}

export const categoryPath = (slug: CategorySlug) => `/monumente/${categories.find((c) => c.slug === slug)?.path ?? slug}/`;

/** Hand-picked for the home page: the strongest photo of every kind, in a calm rhythm. */
export const featuredKeys = [
  "morminte-duble/mormant-dublu-granit-negru-lustruit-crucifix-10",
  "cruci/cruce-granit-negru-inger-sculptat-aripi-07",
  "cruci-duble/cruce-dubla-granit-negru-cruce-trepte-01",
  "morminte/mormant-granit-negru-alb-icoana-madona-05",
  "morminte-duble/mormant-dublu-granit-negru-icoane-maica-domnului-07",
  "cruci/cruce-granit-negru-inima-inger-cruce-08",
  "morminte-duble/mormant-dublu-granit-negru-cruce-dubla-inscriptii-albe-03",
  "cruci/cruce-granit-albastru-violet-cruce-lampa-01",
];

export const heroKey = "morminte-duble/mormant-dublu-granit-negru-inimi-cruce-lanterne-06";
