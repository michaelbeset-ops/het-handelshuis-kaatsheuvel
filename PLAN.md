# Het Handelshuis, Kaatsheuvel: ontwerpvoorstel (12-10-2026)

## Concept
Hun eigen zin "1500 m2 aan meubels" is het uitgangspunt: een grote, warme meubelhal (bakstenen wand, cognac leer,
mango hout) waar de koffie klaarstaat. Kleur: cognac (leer) als enige merkkleur, verder espresso en linnen.
Schibsted Grotesk 900 voor koppen, Public Sans voor tekst, zachte hoeken (12px) zoals meubels.
Hero = Unsplash-sfeerfoto van een leren hoekbank in strijklicht (eigen foto's zijn 1024 px, te klein voor fullscreen).
Eigen foto's (uit hun Marktplaats-advertenties) in collectie, maatwerk en showroom.
Wow: "Meubel zoeken": kies soort, materiaal, voorraad of op maat, vul maat en muurbreedte in en zie op schaal of
hij past; het verzoek staat daarna vooraf ingevuld klaar in WhatsApp.

## Secties
hero > cijferrij > collectie (6 fotokaarten + chips) > direct mee / op maat (donker) > showroom (fotogrid) >
werkwijze 01-04 > meubel zoeken (wow, donker) > reviews > openingstijden + contact > slotbalk > footer.

## Bronnen
Google (bron/google), Marktplaats-profiel + 25 advertenties (bron/mp), Facebook (bron/fb), archief oude site
(bron/archief, 2022, oud adres: NIET gebruikt voor feiten). Geen eigen site: bron/web.

## Update 23-11-2026
Toegevoegd: ophaalservice binnen 20 km (opgave Michael) in hero, USP-balk, sectie "Bezorgen en ophalen", werkwijze, FAQ en footer;
FAQ-sectie; contactpagina; 404; reviews op mobiel schuifbaar. SEO via sitefront-seo: seo.config.json (een bron voor NAP),
SEO.astro (canonical, robots, og, JSON-LD FurnitureStore + FAQPage), robots.txt, llms.txt, sitemap zonder privacy.
Klantmodus testen: `PUBLIC_VOORSTEL=0 npx astro build --outDir dist-klant` + `.seo/seo_audit.py --dist dist-klant`.
Bij livegang: in seo.config.json site/base/mode aanpassen en in astro.config.mjs site/base.
Open: wat de ophaalservice precies inhoudt, domein, KvK, e-mail, bewaartermijn, over-ons (eigenaar + foto), zaterdagtijd (Google zegt 17.00).
