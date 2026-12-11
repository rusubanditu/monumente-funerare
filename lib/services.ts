/**
 * Services beyond the catalogue (vault, plaques, on-site lettering,
 * demolition) and the step-by-step projects photographed on site.
 *
 * Project photos live in assets/photos/inainte-dupa/ and go through the same
 * `npm run images` pipeline as the catalogue.
 */

export type Stage = "inainte" | "in-lucru" | "dupa";

export const stageLabel: Record<Stage, string> = { inainte: "Înainte", "in-lucru": "În lucru", dupa: "După" };

export type ProjectPhoto = { key: string; stage: Stage; alt: string; caption: string };

export type Project = {
  id: string;
  title: string;
  story: string;
  kind: "complet" | "cavou" | "demolare";
  photos: ProjectPhoto[];
};

function ph(file: string, stage: Stage, alt: string, caption: string): ProjectPhoto {
  return { key: `inainte-dupa/${file}`, stage, alt, caption };
}

export type Service = {
  id: string;
  name: string;
  /** Short line under the name. */
  lede: string;
  text: string[];
  points: string[];
  /** Project photo shown beside the text, if there is one. */
  photo?: string;
  focus?: string;
};

export const services: Service[] = [
  {
    id: "cavou",
    name: "Cavouri (gropi betonate)",
    lede: "Pentru 1, 2 sau 4 persoane, turnate pe loc.",
    text: [
      "Cavoul este groapa betonată de sub mormânt, împărțită în camere. Îl construim pentru 1, 2 sau 4 persoane: săpătura, cofrajul, betonul și cadrul de granit de deasupra.",
      "Pe cavou montăm apoi mormântul ales din galerie, așa că totul este lucrat de aceeași echipă și acoperit de aceeași garanție.",
    ],
    points: ["Pentru 1, 2 sau 4 persoane", "Camere din beton turnat, cu cadru de granit", "Mormântul se montează direct deasupra"],
    photo: "inainte-dupa/renovare-03-in-lucru-camere-cavou-beton-interior-a",
    focus: "50% 55%",
  },
  {
    id: "demolare",
    name: "Demolarea mormântului vechi",
    lede: "Facem loc pentru mormântul nou.",
    text: [
      "Dacă pe loc există un mormânt vechi, crăpat sau lăsat, îl demolăm, ducem resturile și pregătim terenul. Apoi turnăm fundația pentru mormântul nou.",
    ],
    points: ["Demolare și curățarea locului", "Mormintele vecine rămân neatinse", "Fundație nouă, turnată pe loc"],
    photo: "inainte-dupa/renovare-01-inainte-groapa-demolata-casa-acoperis-rosu",
    focus: "50% 60%",
  },
  {
    id: "placi-comemorative",
    name: "Plăci comemorative din granit",
    lede: "Cu text, date și simboluri, la dimensiunea dorită.",
    text: [
      "Executăm plăci comemorative din granit, cu text, date, simboluri sau portret gravat. Le facem la dimensiunea cerută; spuneți-ne unde va sta placa și vă recomandăm piatra potrivită.",
    ],
    points: ["Granit negru, gri sau altă culoare", "Text, simboluri sau portret gravat", "Dimensiune la comandă"],
  },
  {
    id: "scris-la-pozitie",
    name: "Scris la poziție, în cimitir",
    lede: "Gravăm direct pe crucea existentă.",
    text: [
      "Când trebuie adăugat un nume sau o dată pe un monument care există deja, venim în cimitir și scriem direct pe cruce. Monumentul nu se demontează și nu pleacă de la locul lui.",
      "Potrivim literele cu cele existente, ca inscripția nouă să arate la fel ca prima.",
    ],
    points: ["Direct pe cruce, la mormânt", "Fără demontare", "Litere potrivite cu cele existente"],
  },
];

export const projects: Project[] = [
  {
    id: "lucrarea-02",
    title: "De la mormânt vechi la mormânt nou",
    story: "Lucrarea completă: demolarea mormântului vechi, cofrajul și fundația turnată, apoi mormântul nou din granit gri cu stelă neagră și cruce.",
    kind: "complet",
    photos: [
    ph("renovare-02-inainte-groapa-demolata-vecini-cu-flori-a", "inainte", "Groapă după demolarea unui mormânt vechi într-un cimitir aglomerat", "Mormânt vechi demolat: groapă dreptunghiulară în pământ cu urme de beton, vecini cu flori și lespezi în jur, cimitir aglomerat."),
    ph("renovare-02-inainte-groapa-demolata-vecini-cu-flori-b", "inainte", "Groapă a mormântului vechi demolat între morminte cu flori", "Groapă a unui mormânt vechi demolat, între morminte cu flori colorate; fund cu pământ și resturi de beton."),
    ph("renovare-02-inainte-groapa-demolata-vecini-cu-flori-c", "inainte", "Groapă a mormântului vechi demolat, vedere din apropiere", "Groapă mare a unui mormânt vechi demolat în fața unor trepte de beton și flori galbene; vedere din apropiere."),
    ph("renovare-02-in-lucru-cofraj-lemn-fundatie-in-groapa", "in-lucru", "Cofraj de lemn pentru fundația noului mormânt, în groapa demolată", "Cofraj de lemn așezat în groapa mormântului demolat, cu loc pentru fundație; morminte cu flori în jur."),
    ph("renovare-02-in-lucru-fundatie-turnata-cu-cofraj", "in-lucru", "Fundație turnată cu cofraj pentru un mormânt nou, în cimitir", "Fundație turnată în beton, cu cofraj de lemn în jur și spațiu interior pentru mormânt; cimitir aglomerat cu flori."),
    ph("renovare-02-dupa-mormant-granit-gri-stela-neagra-cruce-copac", "dupa", "Mormânt nou din granit gri cu stelă neagră cu cruce, lângă un copac", "Mormânt nou din granit gri deschis cu lespede monobloc și stelă neagră cu cruce și inscripție; copac fără frunze și cimitir în fundal."),
    ph("renovare-02-dupa-mormant-granit-gri-stela-neagra-cruce-cos-fum", "dupa", "Mormânt nou din granit gri cu stelă neagră, vedere diagonală", "Mormânt nou din granit gri deschis cu stelă neagră cu cruce și inscripție, vedere diagonală; coș industrial în fundal, cimitir."),
    ph("renovare-02-dupa-mormant-granit-gri-stela-neagra-cruce-frontal", "dupa", "Mormânt nou din granit gri cu stelă neagră și flori în prim-plan", "Mormânt nou din granit gri deschis cu stelă neagră cu cruce și flori colorate în prim-plan; blocuri în fundal."),
    ph("renovare-02-dupa-mormant-granit-gri-stela-neagra-cruce-aproape", "dupa", "Mormânt nou din granit gri cu lespede mare și stelă neagră, vedere apropiată", "Mormânt nou din granit gri deschis cu lespede mare, văzut de aproape, stelă neagră cu cruce, flori în stânga; cimitir și cer înnorat."),
    ],
  },
  {
    id: "lucrarea-04",
    title: "Fundație pe deal și mormânt dublu",
    story: "Fundație cu cofraj de lemn pe un deal, toamna, și mormântul dublu din granit gri deschis lucrat pe același deal.",
    kind: "complet",
    photos: [
    ph("renovare-04-in-lucru-fundatie-cofraj-deal-toamna-a", "in-lucru", "Fundație cu cofraj de lemn pe un deal de cimitir, toamna", "Fundație din beton cu cofraj de lemn și bordură interioară pe un deal de cimitir toamna, cu cruci albe în depărtare."),
    ph("renovare-04-in-lucru-fundatie-cofraj-deal-toamna-b", "in-lucru", "Fundație cu cofraj de lemn pe un deal de cimitir, toamna", "Fundație din beton cu cofraj de lemn și bordură interioară pe un deal de cimitir toamna, cu cruci albe în depărtare."),
    ph("renovare-04-in-lucru-fundatie-cofraj-deal-toamna-c", "in-lucru", "Fundație cu cofraj de lemn pe un deal de cimitir, toamna", "Fundație din beton cu cofraj de lemn și bordură interioară pe un deal de cimitir toamna, cu cruci albe în depărtare."),
    ph("renovare-04-in-lucru-fundatie-cofraj-deal-toamna-d", "in-lucru", "Fundație cu cofraj de lemn pe un deal de cimitir, toamna", "Fundație din beton cu cofraj de lemn și bordură interioară pe un deal de cimitir toamna, cu cruci albe în depărtare."),
    ph("renovare-04-in-lucru-fundatie-cofraj-deal-toamna-e", "in-lucru", "Fundație cu cofraj de lemn pe un deal de cimitir, toamna", "Fundație din beton cu cofraj de lemn și bordură interioară pe un deal de cimitir toamna, cu cruci albe în depărtare."),
    ph("renovare-04-dupa-mormant-dublu-granit-gri-deschis-cruce-deal", "dupa", "Mormânt dublu nou din granit gri deschis cu stelă cu cruce, pe deal", "Mormânt dublu nou din granit gri deschis cu lespede din două părți, stelă cu cruce și soclu în trepte; deal cu copaci de toamnă în spate, o cruce albă în dreapta."),
    ph("renovare-04-dupa-mormant-dublu-granit-gri-deschis-cruce-flori-liliachii", "dupa", "Mormânt dublu nou din granit gri deschis, pe deal cu flori și copaci de toamnă", "Mormânt dublu nou din granit gri deschis cu stelă cu cruce și lespede din două părți; flori liliachii, cruci albe și deal cu pădure de toamnă în spate."),
    ],
  },
  {
    id: "lucrarea-03",
    title: "Cavou betonat, cu stele montate",
    story: "Cofrajul fundației (fotografiat seara), camerele cavoului din beton cu cadru de granit și stelele duble montate deasupra, înainte de lespede.",
    kind: "cavou",
    photos: [
    ph("renovare-03-in-lucru-stele-montate-cavou-deschis-a", "in-lucru", "Stele duble din granit gri montate pe bază de beton, înainte de lespede", "Stele duble din granit gri cu cruce în spațiul gol dintre ele, cu inscripții, montate pe bază de blocuri de beton; lespedea încă lipsește, duba albă cu sigla „Monumente Onișa” alături, copaci de toamnă."),
    ph("renovare-03-in-lucru-stele-montate-cavou-deschis-b", "in-lucru", "Stele duble din granit gri montate pe bază de beton, înainte de lespede", "Stele duble din granit gri cu cruce în spațiul gol dintre ele, cu inscripții, montate pe bază de blocuri de beton; lespedea încă lipsește, duba albă cu sigla „Monumente Onișa” alături, copaci de toamnă."),
    ph("renovare-03-in-lucru-cofraj-fundatie-cavou-noapte-a", "in-lucru", "Cofraj pentru fundația unui cavou, fotografiat noaptea", "Cofraj de lemn și plăci OSB pentru fundația și camerele unui cavou, la lumina nopții; șuruburi și grinzi de sprijin, cimitir în fundal."),
    ph("renovare-03-in-lucru-cofraj-fundatie-cavou-noapte-b", "in-lucru", "Cofraj pentru fundația unui cavou, fotografiat noaptea", "Cofraj de lemn și plăci OSB pentru fundația și camerele unui cavou, la lumina nopții; șuruburi și grinzi de sprijin, cimitir în fundal."),
    ph("renovare-03-in-lucru-cofraj-fundatie-cavou-noapte-c", "in-lucru", "Cofraj pentru fundația unui cavou, fotografiat noaptea", "Cofraj de lemn și plăci OSB pentru fundația și camerele unui cavou, la lumina nopții; șuruburi și grinzi de sprijin, cimitir în fundal."),
    ph("renovare-03-in-lucru-cofraj-fundatie-cavou-noapte-d", "in-lucru", "Cofraj pentru fundația unui cavou, fotografiat noaptea", "Cofraj de lemn și plăci OSB pentru fundația și camerele unui cavou, la lumina nopții; șuruburi și grinzi de sprijin, cimitir în fundal."),
    ph("renovare-03-in-lucru-camere-cavou-beton-interior-a", "in-lucru", "Interiorul camerelor unui cavou din beton, cu cadru de granit", "Cavou prefabricat din beton, camere goale cu fundul ceruit, cadru de granit gri deasupra; vedere de sus în gropile pregătite."),
    ph("renovare-03-in-lucru-stele-montate-cavou-deschis-c", "in-lucru", "Stele duble din granit gri montate pe bază de beton, înainte de lespede", "Stele duble din granit gri cu cruce în spațiul gol dintre ele, cu inscripții, montate pe bază de blocuri de beton; lespedea încă lipsește, duba albă cu sigla „Monumente Onișa” alături, copaci de toamnă."),
    ph("renovare-03-in-lucru-camere-cavou-beton-interior-b", "in-lucru", "Interiorul camerelor unui cavou din beton, cu cadru de granit", "Cavou prefabricat din beton, camere goale cu fundul ceruit, cadru de granit gri deasupra; vedere de sus în gropile pregătite."),
    ph("renovare-03-in-lucru-camere-cavou-beton-interior-c", "in-lucru", "Interiorul camerelor unui cavou din beton, cu cadru de granit", "Cavou prefabricat din beton, camere goale cu fundul ceruit, cadru de granit gri deasupra; vedere de sus în gropile pregătite."),
    ph("renovare-03-in-lucru-camere-cavou-beton-interior-d", "in-lucru", "Interiorul camerelor unui cavou din beton, cu cadru de granit", "Cavou prefabricat din beton, camere goale cu fundul ceruit, cadru de granit gri deasupra; vedere de sus în gropile pregătite."),
    ph("renovare-03-in-lucru-camere-cavou-beton-interior-e", "in-lucru", "Interiorul camerelor unui cavou din beton, cu cadru de granit", "Cavou prefabricat din beton, camere goale cu fundul ceruit, cadru de granit gri deasupra; vedere de sus în gropile pregătite."),
    ph("renovare-03-in-lucru-camere-cavou-beton-interior-f", "in-lucru", "Interiorul camerelor unui cavou din beton, cu cadru de granit", "Cavou prefabricat din beton, camere goale cu fundul ceruit, cadru de granit gri deasupra; vedere de sus în gropile pregătite."),
    ],
  },
  {
    id: "lucrarea-01",
    title: "Demolare și fundație nouă",
    story: "Mormântul vechi a fost demolat până la pământ, apoi am turnat o fundație nouă, în trepte, pe care se așază monumentul.",
    kind: "demolare",
    photos: [
    ph("renovare-01-inainte-groapa-demolata-mormant-vechi", "inainte", "Locul unui mormânt vechi demolat, înainte de construcția noului monument", "Locul unui mormânt vechi, complet demolat: groapa deschisă în pământ cu resturi de beton și iarbă, cu alte morminte din cimitir în fundal; cer cu nori."),
    ph("renovare-01-inainte-groapa-demolata-mormant-vechi-movila", "inainte", "Teren dezgolit după demolarea mormântului vechi, cu movilă de pământ", "Teren dezgolit după demolarea unui mormânt vechi: groapă cu movilă de pământ și contur de beton, cimitir cu cipreși și monumente în fundal."),
    ph("renovare-01-inainte-groapa-demolata-casa-acoperis-rosu", "inainte", "Loc de mormânt demolat, cu clădire cu acoperiș roșu în fundal", "Demolare mormânt vechi: suprafață de pământ cu resturi de piatră și beton, clădire cu acoperiș roșu și cruce în fundal, cimitir de câmpie."),
    ph("renovare-01-in-lucru-fundatie-cofraj-cu-trepte-prelata-albastra", "in-lucru", "Fundație în trepte cu cofraj de lemn pentru un monument nou", "Fundație turnată în trepte cu cofraj din scânduri și bordură interioară, umplută cu pământ; prelată albastră lângă loc, cimitir și case în fundal."),
    ph("renovare-01-in-lucru-fundatie-cofraj-cu-trepte-casa-acoperis-rosu", "in-lucru", "Fundație în trepte cu cofraj, cu casa cu acoperiș roșu în spate", "Fundație în trepte cu cofraj de lemn și bordură interioară, vedere din fața unei clădiri cu acoperiș roșu și cruce; cimitir cu alte morminte."),
    ],
  },
];

export const projectPhotos = projects.flatMap((p) => p.photos);
