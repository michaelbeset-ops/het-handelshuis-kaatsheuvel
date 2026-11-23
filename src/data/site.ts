// Feiten (bekeken 12 oktober 2026), bronnen in bron/:
// - Google-profiel: "Het handelshuis", Meubelwinkel, 4,6 uit 154 reviews, Jan de Rooijstraat 47B, 5171 DR Kaatsheuvel,
//   06 21705972, Bezorging. Geen website ("Website toevoegen").
// - Marktplaats "het Handelshuis" (eigen advertenties, oktober 2026): "Grote showroom 1500 m2", "Relaxstoelen keuze uit
//   meer dan 100 modellen", "Dinsdag tot zaterdag 11-17:30 uur open", maatwerk "op de cm", "De koffie staat klaar".
//   Let op: Google zegt zaterdag 11:00-17:00; hier staan de tijden uit hun eigen advertenties.
// - Facebook "Het Handelshuis Kaatsheuvel": "Vriendelijk geprijsde meubels sinds 1990!"
// - Eigenaarsnaam staat niet in een eigen bron (alleen in reviews/krant), dus niet getoond.
// NAP komt uit seo.config.json (één bron voor site, schema, robots en llms.txt).
import { business, isDemo, telHref, phoneDisplay, whatsappHref } from '../lib/site';
export const site = {
  naam: business.name,
  plaats: business.city,
  straat: business.street,
  postcode: business.postalCode,
  tel: phoneDisplay,
  telHref,
  wa: whatsappHref,
  route: 'https://www.google.com/maps/dir/?api=1&destination=Jan+de+Rooijstraat+47B%2C+5171+DR+Kaatsheuvel',
  reviews: business.gbpUrl,
  facebook: 'https://www.facebook.com/HetHandelshuisInKaatsheuvel/',
  instagram: 'https://www.instagram.com/handelshuis_kaatsheuvel/',
  marktplaats: 'https://www.marktplaats.nl/u/het-handelshuis/7353345/',
  google: { score: '4,6', aantal: 154 },
  // 0 = zondag. Tijden van hun Google-profiel: dinsdag t/m vrijdag 11.00 tot 17.30 uur, zaterdag 11.00 tot 17.00 uur.
  open: { dagen: [2, 3, 4, 5, 6], van: 11, tot: 17.5, totZa: 17, tekst: '11.00 tot 17.30 uur', tekstZa: '11.00 tot 17.00 uur', kort: 'Di t/m vr 11.00 tot 17.30, za tot 17.00 uur' },
  // Ophaalservice (opgave Michael, 23-11-2026): klanten zonder vervoer worden binnen 20 km van de winkel thuis opgehaald.
  ophaalKm: 20,
  // Plaatsen binnen 20 km hemelsbreed van de winkel (ophaalservice).
  buurt: ['Loon op Zand', 'Sprang-Capelle', 'Waalwijk', 'Waspik', 'Drunen', 'Udenhout', 'Dongen', 'Tilburg', 'Rijen', 'Oosterhout'],
  // Regio waarin de winkel gevonden wil worden: plaatsen binnen 40 km hemelsbreed (seo.config.json).
  regio: business.areaServed.filter((p) => p !== business.city),
  email: business.email,
  themeColor: '#222222',
  voorstel: isDemo,
};

// Veelgestelde vragen: alleen feiten uit hun eigen advertenties, Google-profiel en opgave van de eigenaar.
export const faq = [
  { q: 'Wanneer is Het Handelshuis open?', a: 'De showroom is open van dinsdag tot en met vrijdag van 11.00 tot 17.30 uur en op zaterdag van 11.00 tot 17.00 uur. Op zondag en maandag is de winkel gesloten.' },
  { q: 'Waar zit de meubelwinkel?', a: 'Aan de Jan de Rooijstraat 47B in Kaatsheuvel (5171 DR). De showroom is 1500 m² groot.' },
  { q: 'Kan ik een bank direct meenemen?', a: 'Ja. Veel hoekbanken en bankstellen staan op voorraad en zijn direct leverbaar. U kunt ze dezelfde dag meenemen met een busje of aanhangwagen.' },
  { q: 'Ik heb geen vervoer. Kan ik toch langskomen?', a: 'Ja. Woont u binnen 20 km van de winkel, dan halen we u thuis op, bijvoorbeeld in Waalwijk, Loon op Zand, Dongen of Tilburg. Bel of app naar 06 21 70 59 72 om een moment af te spreken.' },
  { q: 'Bezorgen jullie ook thuis?', a: 'Ja, we bezorgen meubels thuis. Staat een meubel op voorraad, dan kunt u het ook direct zelf meenemen.' },
  { q: 'Verkopen jullie sta-op stoelen?', a: 'Ja. In de showroom staan sta-op stoelen in microleder, echt leder en stof, in diverse kleuren en ook met relaxfunctie. U kunt ze ter plekke uitproberen.' },
  { q: 'Maken jullie banken op maat?', a: 'Ja. Uit de vaste collectie maken we banken op de centimeter in de gewenste maat en in uw kleur, bijvoorbeeld met een lounge-gedeelte, extra brede zittingen of een hogere rug.' },
  { q: 'Welke meubels staan er in de showroom?', a: 'Sta-op stoelen en meer dan 100 modellen relaxstoelen, hoekbanken en bankstellen in leder, stof en microleer, draaistoelen, eettafels van mango hout, eetkamerstoelen, salontafels, kasten en dressoirs. Voor de slaapkamer zijn er boxsprings, medische boxsprings en hoog-laag bedden.' },
  { q: 'Voor welke regio is Het Handelshuis?', a: "De showroom staat in Kaatsheuvel, tussen Tilburg, Waalwijk, Oosterhout, Breda en 's-Hertogenbosch. De ophaalservice geldt binnen 20 km van de winkel." },
];


// Letterlijk van Google (alle 5 sterren). Naam: voornaam + initiaal. "…" = ingekort.
export const reviews = [
  { naam: 'Ruben B.', wanneer: 'oktober 2026', tekst: 'Een mooie eettafel gekocht, met goede service, voor een scherpe prijs. Bovendien is de kwaliteit uitstekend! Zeer tevreden met mijn aankoop.' },
  { naam: 'Anja V.', wanneer: '2 maanden geleden', tekst: 'We werden goed geholpen . We kregen koffie en het was niks teveel. Fijne verkoper!!' },
  { naam: 'Thea D.', wanneer: '4 maanden geleden', tekst: 'Goede ervaring en super verkopers alles wordt netjes thuisgebracht en in elkaar gezet mijn complimenten voor de goede service' },
  { naam: 'Kelly L.', wanneer: 'een jaar geleden', tekst: 'Wij hebben een prachtige bank volledig in onze smaak gekocht. De levering verliep top en alles werd netjes achtergelaten en opgeruimd. …' },
  { naam: 'Karina T.', wanneer: '3 jaar geleden', tekst: 'De bank die wij wilden was eigenlijk niet in de kleur beschikbaar die wij mooi vonden. Maar Het Handelshuis heeft voor ons geregeld dat de bank er kwam, in de stof die we wilden. …' },
  { naam: 'Maja V.', wanneer: '2 jaar geleden', tekst: 'Prettig geholpen, alle tijd en geen druk gezet' },
];

export const url = (p = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p.replace(/^\//, '')}`;
export const waMet = (tekst: string) => `${site.wa}?text=${encodeURIComponent(tekst)}`;
export const waHoi = waMet('Hallo Het Handelshuis, ik heb een vraag over een meubel.');

/** Openingstijd van een dag (0 = zondag) als tekst, of 'Gesloten'. */
export const tijdVan = (dag: number) => (!site.open.dagen.includes(dag) ? 'Gesloten' : dag === 6 ? site.open.tekstZa : site.open.tekst);

// Vragen op de pagina sta-op stoelen. Feiten uit hun advertenties ("Sta-op stoelen Microleder", "Opsta stoelen alle kleuren",
// "Microleder Opsta + Relax div kl.", "Sta-op stoel echt leder") en opgave van de eigenaar.
export const faqStaop = [
  { q: 'Wat is een sta-op stoel?', a: 'Een sta-op stoel is een fauteuil met een motor die de zitting omhoog en naar voren kantelt. Zo helpt de stoel u bij het opstaan en bij het gaan zitten.' },
  { q: 'In welke materialen en kleuren zijn de sta-op stoelen er?', a: 'In microleder, echt leder en stof, in diverse kleuren. Er zijn ook modellen met relaxfunctie.' },
  { q: 'Kan ik een sta-op stoel eerst proberen?', a: 'Ja. De stoelen staan in de showroom in Kaatsheuvel. U kunt gaan zitten, de bediening proberen en rustig vergelijken.' },
  { q: 'Ik heb geen vervoer. Hoe kom ik bij de showroom?', a: 'Woont u binnen 20 km van de winkel, dan halen we u thuis op. Bel of app naar 06 21 70 59 72 om een moment af te spreken.' },
  { q: 'Komen jullie ook bij mij thuis langs?', a: 'Ja. Bent u niet goed ter been of kunt u niet van huis, dan komen we bij u thuis langs met diverse modellen sta-op stoelen. We demonstreren ze en u kunt ze meteen uittesten. Bel 06 21 70 59 72 voor een afspraak.' },
  { q: 'Kan ik de stoel direct meenemen?', a: 'Staat de stoel op voorraad, dan kunt u hem direct meenemen. We kunnen hem ook bij u thuis bezorgen.' },
];
