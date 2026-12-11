/**
 * Questions people actually ask before ordering a monument. Rendered as
 * open/close rows and as FAQPage structured data. Answers stay factual:
 * prices depend on the job, so they are explained, never invented.
 */
export type Faq = { q: string; a: string };

export const homeFaq: Faq[] = [
  {
    q: "Cât costă un monument funerar din granit?",
    a: "Prețul depinde de câteva lucruri concrete: tipul lucrării (cruce, cruce dublă, mormânt sau mormânt dublu), dimensiunile și grosimea pietrei, culoarea granitului, ornamentele (sculptură, portret, icoană) și montajul. Ne spuneți ce vă doriți, iar noi vă spunem prețul complet, cu montaj cu tot, înainte să hotărâți ceva.",
  },
  {
    q: "Cineva de la cimitir mi-a oferit același monument mai ieftin. De ce aș alege la voi?",
    a: "Pentru că diferența de câteva sute de lei se plătește, de obicei, mai târziu: o fundație făcută în grabă, litere care pălesc, o placă mai subțire. La noi primiți garanție scrisă pe 30 de ani, factură și o adresă fixă unde ne găsiți oricând. Dacă apare o problemă din vina execuției, o remediem pe cheltuiala noastră.",
  },
  {
    q: "Ce acoperă garanția de 30 de ani?",
    a: "Garanția acoperă execuția și montajul făcute de noi: dacă monumentul se lasă, se înclină, se fisurează sau se desprinde ceva din vina lucrării, venim și remediem fără costuri. O primiți în scris, la predare.",
  },
  {
    q: "Când se poate monta monumentul după înmormântare?",
    a: "De regulă, după ce pământul s-a așezat, cel mai des după 6–12 luni. Vă spunem sincer care este momentul potrivit pentru locul dumneavoastră, ca lucrarea să nu se lase ulterior.",
  },
  {
    q: "Pot să-mi fac monumentul din timp, pentru mine?",
    a: "Da, și mulți clienți aleg asta. Alegeți piatra, forma și textul, gravăm numele și anul nașterii, iar restul se completează mai târziu. Copiii nu mai trebuie să aleagă în grabă, într-un moment greu.",
  },
  {
    q: "Puteți grava portrete, icoane sau un text ales de noi?",
    a: "Da. Gravăm portrete după fotografie, icoane, cruci, versuri sau orice text alege familia. Fotografia ne-o puteți trimite pe telefon sau o aduceți la showroom.",
  },
  {
    q: "Pot vedea modelele pe viu?",
    a: "Da. Vă așteptăm la showroom, pe Strada Aeroportului nr. 1 din Recea, lângă Baia Mare. Sunați-ne înainte să veniți, ca să vă putem primi cum se cuvine.",
  },
  {
    q: "Lucrați doar în Recea și Baia Mare?",
    a: "Showroom-ul este în Recea, lângă Baia Mare, și lucrăm cu familii din tot județul Maramureș. Pentru alte zone, sunați-ne și vedem împreună ce se poate face.",
  },
];

/* TODO before launch: have the owner confirm every answer below (they describe the written warranty terms). */
export const warrantyFaq: Faq[] = [
  {
    q: "Cât costă garanția de 30 de ani?",
    a: "Nimic în plus. Este inclusă în prețul oricărui monument lucrat și montat de noi.",
  },
  {
    q: "Ce trebuie să păstrez?",
    a: "Certificatul de garanție pe care îl primiți la predare. O fotografie a lui pe telefon este un bun început, dar păstrați și originalul, la un loc cu actele locului de veci.",
  },
  {
    q: "Garanția rămâne valabilă și pentru copii sau nepoți?",
    a: "Da. Garanția ține de monument, nu de persoană: oricine din familie se ocupă de mormânt ne poate suna, cu certificatul de garanție.",
  },
  {
    q: "Am cumpărat piatra de la voi, dar a montat-o altcineva. Am garanție?",
    a: "Pentru piatră răspundem ca orice vânzător, conform legii. Garanția de 30 de ani acoperă însă execuția și montajul, așa că o putem da doar pentru monumentele montate de echipa noastră.",
  },
  {
    q: "Ce se întâmplă dacă observ o problemă?",
    a: "Ne sunați, stabilim împreună o zi și venim să vedem. Dacă problema ține de execuție sau de montaj, o remediem pe cheltuiala noastră.",
  },
];

export const careFaq: Faq = {
  q: "Cum se întreține un monument din granit?",
  a: "Simplu: apă, un burete moale și, la nevoie, puțin detergent neutru. Evitați acizii, clorul, praful de curățat și periile de sârmă, care pot păta sau zgâria luciul pietrei.",
};
