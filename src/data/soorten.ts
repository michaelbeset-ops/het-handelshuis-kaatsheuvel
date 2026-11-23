// Productsoorten met een eigen pagina (src/pages/[soort].astro) en een tegel op de homepage.
// Alleen feiten uit hun eigen advertenties (bron/mp), hun Facebook-pagina (bron/fb) en opgave van de eigenaar.
// Geen prijzen: het aanbod en de acties wisselen.
import type { ImageMetadata } from 'astro';
import cHoek from '../assets/c-hoek.jpg';
import cBank from '../assets/c-bank.jpg';
import cRelax from '../assets/c-relax.jpg';
import cTafel from '../assets/c-tafel.jpg';
import cMango from '../assets/c-mango.jpg';
import cDraai from '../assets/c-draai.jpg';
import sRelax from '../assets/s-relax.jpg';
import sTafels from '../assets/s-tafels.jpg';
import sFauteuil from '../assets/s-fauteuil.jpg';
import sLeer from '../assets/s-leer.jpg';
import maatwerk from '../assets/maatwerk.jpg';
import rGrijs from '../assets/r-grijs.jpg';
import mKast from '../assets/m-kast.jpg';
import bBox from '../assets/b-box.jpg';
import rOranje from '../assets/r-oranje.jpg';
import rGroep from '../assets/r-groep.jpg';
import tRond from '../assets/t-rond.jpg';
import dGroen from '../assets/d-groen.jpg';
import hGroen from '../assets/h-groen.jpg';
import dBeige from '../assets/d-beige.jpg';
import hGrijs from '../assets/h-grijs.jpg';
import mOpen from '../assets/m-open.jpg';
import mDressoir from '../assets/m-dressoir.jpg';
import tBank from '../assets/t-bank.jpg';
import hWit from '../assets/h-wit.jpg';
import hGrijs2 from '../assets/h-grijs2.jpg';
import dGrijs from '../assets/d-grijs.jpg';
import mTv from '../assets/m-tv.jpg';
import bkGroen from '../assets/bk-groen.jpg';
import bkLicht from '../assets/bk-licht.jpg';

export type Foto = { src: ImageMetadata; alt: string };
export type Soort = {
  slug: string;
  naam: string; // op tegels en in het menu
  enkel: string; // "een relaxstoel"
  h1: string;
  title: string;
  description: string;
  kort: string; // één zin, voor tegel, schema en llms.txt
  intro: string;
  punten: [string, string][];
  fotos: Foto[];
  opMaat?: boolean;
  faq: { q: string; a: string }[];
  zoek: string[];
};

const mee = (wat: string, enkel: string) => ({
  q: `Kan ik ${enkel} direct meenemen?`,
  a: `Staat ${wat} op voorraad, dan kunt u ${wat === 'het' ? 'het' : 'hem'} direct meenemen met een busje of aanhangwagen. We kunnen ook bij u thuis bezorgen.`,
});
const kijken = (meervoud: string) => ({
  q: `Waar kan ik ${meervoud} bekijken?`,
  a: 'In onze showroom van 1500 m² aan de Jan de Rooijstraat 47B in Kaatsheuvel. We zijn open van dinsdag tot en met vrijdag van 11.00 tot 17.30 uur en op zaterdag van 11.00 tot 17.00 uur.',
});
const vervoer = {
  q: 'Ik heb geen vervoer. Kan ik toch langskomen?',
  a: 'Ja. Woont u binnen 20 km van de winkel, dan halen we u thuis op. Bel of app naar 06 21 70 59 72 om een moment af te spreken.',
};
const maat = (wat: string) => ({
  q: `Kan ${wat} op maat gemaakt worden?`,
  a: 'Ja. Uit de vaste collectie maken we banken in de gewenste maat en kleur. Denk aan een lounge-gedeelte, extra brede zittingen, een hogere rug of een andere zitdiepte.',
});

export const soorten: Soort[] = [
  {
    slug: 'relaxstoelen', naam: 'Relaxstoelen', enkel: 'een relaxstoel',
    h1: 'Relaxstoelen in Kaatsheuvel, meer dan 100 modellen.',
    title: 'Relaxstoelen Kaatsheuvel en omgeving | Het Handelshuis',
    description: 'Relaxstoel kopen in de regio Tilburg, Waalwijk en Breda? Meer dan 100 modellen in de showroom in Kaatsheuvel. Veel op voorraad en direct mee.',
    kort: 'Keuze uit meer dan 100 modellen relaxstoelen, voor betaalbare prijzen.',
    intro: 'In onze showroom kiest u uit meer dan 100 modellen relaxstoelen. Moderne stoelen voor betaalbare prijzen, ook elektrisch verstelbaar en draaibaar. Ga zitten en vergelijk ze naast elkaar.',
    punten: [
      ['Meer dan 100 modellen', 'Een grote keuze aan relaxstoelen, naast elkaar in de showroom.'],
      ['Elektrisch en draaibaar', 'Er staan ook relaxstoelen die elektrisch verstelbaar en draaibaar zijn.'],
      ['Leder en stof', 'Relaxstoelen in leder en in stof, in diverse kleuren.'],
      ['Direct mee of thuisbezorgd', 'Staat de stoel op voorraad, dan kan hij direct mee. Bezorgen kan ook.'],
    ],
    fotos: [
      { src: cRelax, alt: 'Rij relaxstoelen in warme kleuren voor een rode bakstenen wand' },
      { src: rOranje, alt: 'Relaxstoel in cognac leder met draaivoet voor de bakstenen wand' },
      { src: rGrijs, alt: 'Grijze relaxstoel in stof met uitgeklapte voetensteun in de showroom' },
      { src: rGroep, alt: 'Relaxstoelen in grijs, wit en cognac bij elkaar in de showroom' },
      { src: sRelax, alt: 'Relaxstoelen in blauw, grijs en rood rond een salontafel voor de bakstenen wand' },
    ],
    faq: [kijken('relaxstoelen'), mee('de stoel', 'een relaxstoel'), vervoer],
    zoek: ['relaxstoel kaatsheuvel', 'relaxstoel tilburg', 'relaxstoel waalwijk', 'relaxfauteuil kopen brabant'],
  },
  {
    slug: 'hoekbanken', naam: 'Hoekbanken', enkel: 'een hoekbank',
    h1: 'Hoekbanken in Kaatsheuvel, direct mee of op maat.',
    title: 'Hoekbanken Kaatsheuvel, ook op maat | Het Handelshuis',
    description: 'Hoekbank kopen in de regio Tilburg, Waalwijk en Breda? In leder, stof en microleer. Veel op voorraad in Kaatsheuvel, of op maat en in uw kleur.',
    kort: 'Hoekbanken in leder, stof en microleer. Veel op voorraad, of in alle maten en kleuren.',
    intro: 'Hoekbanken in leder, stof en microleer. Veel modellen staan op voorraad en kunnen direct mee. Past de maat niet, dan maken we de hoekbank in uw maat en in uw kleur.',
    punten: [
      ['Leder, stof en microleer', 'Hoekbanken in drie soorten bekleding, in diverse kleuren.'],
      ['Veel op voorraad', 'Veel hoekbanken staan in de showroom en kunnen direct mee.'],
      ['Op maat en in uw kleur', 'Lounge-gedeelte, extra brede zittingen, een hogere rug of een andere zitdiepte.'],
      ['Verstelbaar', 'Ook met verstelbare armleuning en verplaatsbare hoofdsteun.'],
    ],
    fotos: [
      { src: cHoek, alt: 'Lichte hoekbank met longchair voor de bakstenen wand in de showroom' },
      { src: hGroen, alt: 'Groene hoekbank in stof met ronde bijzettafels' },
      { src: hGrijs, alt: 'Antraciet hoekbank met houten salontafel voor de bakstenen wand' },
      { src: hWit, alt: 'Witte hoekbank met longchair voor de bakstenen wand' },
      { src: hGrijs2, alt: 'Grijze hoekbank met verstelbare hoofdsteunen en hocker' },
    ],
    opMaat: true,
    faq: [maat('een hoekbank'), mee('de hoekbank', 'een hoekbank'), kijken('hoekbanken'), vervoer],
    zoek: ['hoekbank kaatsheuvel', 'hoekbank tilburg', 'hoekbank waalwijk', 'hoekbank op maat brabant'],
  },
  {
    slug: 'bankstellen', naam: 'Bankstellen', enkel: 'een bankstel',
    h1: 'Bankstellen in Kaatsheuvel, 3+2 zits of op maat.',
    title: 'Bankstellen Kaatsheuvel, ook op maat | Het Handelshuis',
    description: 'Bankstel kopen in de regio Tilburg, Waalwijk en Breda? 3+2 zits of een losse bank, in leder, stof en microleer. Showroom in Kaatsheuvel.',
    kort: 'Bankstellen 3+2 zits of een losse bank. Ook op maat, in diverse kleuren.',
    intro: 'Een bankstel 3+2 zits of een losse bank, in leder, stof en microleer. Veel bankstellen staan op voorraad. We leveren ook op maat, in diverse kleuren of volledig in één kleur.',
    punten: [
      ['3+2 zits of los', 'Als set van een driezits en een tweezits, of als losse bank.'],
      ['Leder, stof en microleer', 'In drie soorten bekleding en in diverse kleuren.'],
      ['Op maat leverbaar', 'In de gewenste maat, in diverse kleuren of volledig in één kleur.'],
      ['Stevig gebouwd', 'Met koudschuim vullingen en stalen nosagvering.'],
    ],
    fotos: [
      { src: cBank, alt: 'Grijs bankstel 3+2 zits tegen een witte bakstenen wand' },
      { src: bkGroen, alt: 'Groene bank in stof met plaid' },
      { src: maatwerk, alt: 'Witte U-vormige bank in de showroom, met glazen salontafel' },
      { src: bkLicht, alt: 'Lichtgrijze bank in stof met losse kussens' },
    ],
    opMaat: true,
    faq: [maat('een bankstel'), mee('het bankstel', 'een bankstel'), kijken('bankstellen'), vervoer],
    zoek: ['bankstel kaatsheuvel', 'bankstel tilburg', 'bankstel waalwijk', 'bankstel op maat brabant'],
  },
  {
    slug: 'draaistoelen', naam: 'Draaistoelen', enkel: 'draaistoelen',
    h1: 'Draaistoelen in Kaatsheuvel, direct leverbaar.',
    title: 'Draaistoelen Kaatsheuvel, direct leverbaar | Het Handelshuis',
    description: 'Draaistoelen kopen in de regio Tilburg, Waalwijk en Breda? Luxe draaibare stoelen in diverse kleuren, uit voorraad leverbaar in Kaatsheuvel.',
    kort: 'Luxe draaistoelen in diverse kleuren. Direct leverbaar.',
    intro: 'Luxe draaistoelen in diverse kleuren, voor aan de eettafel of als fauteuil in de kamer. Er staat een grote partij in de showroom en ze zijn uit voorraad leverbaar.',
    punten: [
      ['Direct leverbaar', 'De draaistoelen staan op voorraad en kunnen direct mee.'],
      ['Diverse kleuren', 'In stof, in kleuren als groen, grijs, taupe en wit.'],
      ['Voor eetkamer en woonkamer', 'Als eetkamerstoel aan tafel of als draaifauteuil.'],
      ['Uitproberen in de showroom', 'Ga zitten en vergelijk de stoelen naast elkaar.'],
    ],
    fotos: [
      { src: cDraai, alt: 'Vier draaistoelen in grijs, groen, wit en taupe op een rij in de showroom' },
      { src: dGroen, alt: 'Donkergroene draaistoel in stof met zwart kruisvoet' },
      { src: dBeige, alt: 'Beige draaistoel in geweven stof met zwart kruisvoet' },
      { src: dGrijs, alt: 'Grijze en witte draaifauteuils op een rij in de showroom' },
    ],
    faq: [kijken('draaistoelen'), { q: 'Zijn de draaistoelen direct leverbaar?', a: 'Ja, de draaistoelen staan op voorraad. U kunt ze direct meenemen of thuis laten bezorgen.' }, vervoer],
    zoek: ['draaistoelen kaatsheuvel', 'draaistoel tilburg', 'draaibare eetkamerstoelen waalwijk', 'draaifauteuil brabant'],
  },
  {
    slug: 'eettafels', naam: 'Eettafels en stoelen', enkel: 'een eettafel of eetkamerstoelen',
    h1: 'Eettafels en eetkamerstoelen in Kaatsheuvel.',
    title: 'Eettafels en eetkamerstoelen Kaatsheuvel | Het Handelshuis',
    description: 'Eettafel kopen in de regio Tilburg, Waalwijk en Breda? Eettafels van mango hout, ovaal of rond, met eetkamerstoelen in diverse kleuren.',
    kort: 'Eettafels van mango hout, ovaal of rond, en eetkamerstoelen in diverse kleuren.',
    intro: 'Eettafels van mango hout, ovaal of rond, en boomstam tafels. Met eetkamerstoelen in diverse kleuren erbij. In de showroom ziet u de tafels met de stoelen eraan.',
    punten: [
      ['Mango hout', 'Eettafels van mango hout, in ovaal en rond.'],
      ['Boomstam tafels', 'Tafels met een natuurlijke rand, elke tafel is anders.'],
      ['Eetkamerstoelen', 'Stoelen in diverse kleuren, ook draaibaar.'],
      ['Direct mee of thuisbezorgd', 'Staat de tafel op voorraad, dan kan hij direct mee. Bezorgen kan ook.'],
    ],
    fotos: [
      { src: cTafel, alt: 'Boomstam eettafel met groene eetkamerstoelen' },
      { src: tRond, alt: 'Ronde mango houten eettafel met beige draaistoelen' },
      { src: tBank, alt: 'Ovale mango houten eettafel met eetkamerbank en stoel' },
      { src: sTafels, alt: 'Boomstam eettafels met eetkamerstoelen' },
    ],
    faq: [kijken('eettafels'), mee('de tafel', 'een eettafel'), vervoer],
    zoek: ['eettafel kaatsheuvel', 'eettafel mango hout tilburg', 'eetkamerstoelen waalwijk', 'boomstam tafel brabant'],
  },
  {
    slug: 'mango-houten-meubels', naam: 'Mango houten meubels', enkel: 'mango houten meubels',
    h1: 'Mango houten meubels in Kaatsheuvel.',
    title: 'Mango houten meubels Kaatsheuvel | Het Handelshuis',
    description: 'Mango houten meubels kopen in de regio Tilburg, Waalwijk en Breda? Salontafels, kasten, dressoirs en tv-meubels in de showroom in Kaatsheuvel.',
    kort: 'Salontafels, kasten, dressoirs en tv-meubels van mango hout, voor scherpe prijzen.',
    intro: 'Salontafels, kasten, dressoirs en tv-meubels van mango hout, vaak met zwart staal. Voor scherpe prijzen en veel uit voorraad.',
    punten: [
      ['Salontafels', 'Losse salontafels en sets, van mango hout met zwart staal.'],
      ['Kasten en dressoirs', 'Vitrinekasten, dressoirs en tv-meubels.'],
      ['Past bij elkaar', 'Tafels en kasten in dezelfde stijl, om te combineren.'],
      ['Direct mee of thuisbezorgd', 'Staat het op voorraad, dan kan het direct mee. Bezorgen kan ook.'],
    ],
    fotos: [
      { src: cMango, alt: 'Mango houten tv-meubel en salontafels met zwart staal' },
      { src: mDressoir, alt: 'Dressoir van mango hout met schuifdeuren en laden' },
      { src: mOpen, alt: 'Open wandkast van mango hout met zwart staal' },
      { src: mTv, alt: 'Mango houten vitrinekast en tv-meubel voor de bakstenen wand' },
      { src: mKast, alt: 'Mango houten vitrinekast met zwart staal voor de bakstenen wand' },
    ],
    faq: [kijken('mango houten meubels'), mee('het', 'mango houten meubels'), vervoer],
    zoek: ['mango houten meubels kaatsheuvel', 'mango hout salontafel tilburg', 'mango houten kast waalwijk', 'mango dressoir brabant'],
  },
  {
    slug: 'boxsprings-en-bedden', naam: 'Boxsprings en bedden', enkel: 'een boxspring of hoog-laag bed',
    h1: 'Boxsprings en hoog-laag bedden in Kaatsheuvel.',
    title: 'Boxsprings en hoog-laag bedden Kaatsheuvel | Het Handelshuis',
    description: 'Boxspring, medische boxspring of hoog-laag bed kopen in de regio Tilburg, Waalwijk en Breda? Vraag in Kaatsheuvel wat er staat.',
    kort: 'Boxsprings, medische boxsprings en hoog-laag bedden.',
    intro: 'Naast meubels voor de woonkamer hebben we boxsprings, medische boxsprings en hoog-laag bedden. Het aanbod wisselt, dus bel of app even wat er nu staat.',
    punten: [
      ['Boxsprings', 'Boxsprings voor de slaapkamer.'],
      ['Medische boxsprings', 'Voor wie een aangepast bed nodig heeft.'],
      ['Hoog-laag bedden', 'Bedden die in hoogte verstelbaar zijn.'],
      ['Geen vervoer?', 'Woont u binnen 20 km, dan halen we u thuis op.'],
    ],
    fotos: [
      { src: bBox, alt: 'Boxspring met twee matrassen en gestoffeerd hoofdbord in de showroom' },
    ],
    faq: [kijken('boxsprings en hoog-laag bedden'), vervoer],
    zoek: ['boxspring kaatsheuvel', 'hoog-laag bed tilburg', 'medische boxspring waalwijk', 'hoog laag bed kopen brabant'],
  },
];
