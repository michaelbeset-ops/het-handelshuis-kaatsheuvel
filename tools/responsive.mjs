// Responsive-controle over alle pagina's en schermformaten:
// 1. horizontale overflow, 2. elementen die buiten beeld steken, 3. tikvlakken kleiner dan 48 px op touch,
// 4. afbeeldingen die breder zijn dan hun vak, 5. viewport-meta.
// Gebruik: node tools/responsive.mjs [--kort]
import { chromium } from 'playwright';
const B = 'http://localhost:4510/';
const paginas = ['', 'sta-op-stoelen/', 'hoekbanken/', 'bankstellen/', 'relaxstoelen/', 'draaistoelen/', 'eettafels/', 'mango-houten-meubels/', 'boxsprings-en-bedden/', 'contact/', 'veelgestelde-vragen/', 'privacy/'];
// [breedte, hoogte, touch]
const maten = [
  [320, 568, 1], [360, 640, 1], [375, 667, 1], [390, 844, 1], [414, 896, 1], [430, 932, 1],
  [568, 320, 1], [667, 375, 1], [844, 390, 1], [932, 430, 1],
  [768, 1024, 1], [820, 1180, 1], [1024, 768, 1], [1180, 820, 1],
  [1280, 720, 0], [1366, 768, 0], [1440, 900, 0], [1536, 864, 0], [1920, 1080, 0], [2560, 1440, 0],
];
let b; try { b = await chromium.launch(); } catch { b = await chromium.launch({ channel: 'chrome' }); }
const tel = { overflow: 0, buiten: 0, tik: 0, img: 0 }; const tikSoorten = new Map(); const meld = [];
for (const [w, h, touch] of maten) {
  const c = await b.newContext({ viewport: { width: w, height: h }, isMobile: !!touch && w < 1000, hasTouch: !!touch });
  for (const pad of paginas) {
    const p = await c.newPage();
    await p.goto(B + pad, { waitUntil: 'domcontentloaded' });
    await p.evaluate(() => document.querySelectorAll('.rijs').forEach((e) => e.classList.add('in')));
    const r = await p.evaluate(({ w, touch }) => {
      const zicht = (e) => { const s = getComputedStyle(e); return e.offsetParent !== null && s.visibility !== 'hidden' && s.opacity !== '0'; };
      const naam = (e) => `${e.tagName.toLowerCase()}.${String(e.className?.baseVal ?? e.className).split(' ').slice(0, 3).join('.')}|${(e.textContent || e.getAttribute('aria-label') || '').trim().slice(0, 22)}`;
      const inScroller = (e) => e.closest('.veeg, .band, [data-menu], dialog, .plak');
      const buiten = [...document.querySelectorAll('body *')].filter((e) => zicht(e) && !inScroller(e) && getComputedStyle(e).position !== 'fixed' && (e.getBoundingClientRect().right > w + 1 || e.getBoundingClientRect().left < -1)).slice(0, 3).map(naam);
      const tik = !touch ? [] : [...document.querySelectorAll('a, button, summary, input, select, label.keuze')].filter((e) => {
        if (!zicht(e) || e.matches('.sr-only') || e.closest('.plak, dialog, [data-menu].hidden')) return false;
        if (e.matches('p a, li > span a, .link') && !e.matches('.knop')) return false; // lopende tekstlinks
        const q = e.getBoundingClientRect(); return q.width > 0 && (q.height < 47.5 || q.width < 47.5);
      }).map((e) => { const q = e.getBoundingClientRect(); return `${naam(e).split('|')[0]} ${Math.round(q.width)}x${Math.round(q.height)}`; });
      const img = [...document.querySelectorAll('img')].filter((i) => zicht(i) && !inScroller(i) && i.getBoundingClientRect().width > w + 1).length;
      return { sw: document.documentElement.scrollWidth, buiten, tik, img, meta: document.querySelector('meta[name=viewport]')?.content };
    }, { w, touch });
    if (r.sw > w) { tel.overflow++; meld.push(`OVERFLOW ${w}x${h} /${pad} scrollWidth ${r.sw}`); }
    if (r.buiten.length) { tel.buiten++; meld.push(`BUITEN ${w}x${h} /${pad} ${r.buiten.join(' ; ')}`); }
    if (r.img) { tel.img++; meld.push(`IMG ${w}x${h} /${pad} ${r.img}`); }
    if (r.meta !== 'width=device-width, initial-scale=1') meld.push(`META /${pad} ${r.meta}`);
    for (const t of r.tik) { tel.tik++; const k = t.replace(/ \d+x\d+$/, ''); tikSoorten.set(k, (tikSoorten.get(k) || 0) + 1); if (!tikSoorten.has(k + '#')) tikSoorten.set(k + '#', t); }
    await p.close();
  }
  await c.close();
}
await b.close();
console.log(`gemeten: ${paginas.length} pagina's x ${maten.length} formaten`);
console.log(JSON.stringify(tel));
meld.slice(0, 25).forEach((m) => console.log(m));
[...tikSoorten].filter(([k]) => !k.endsWith('#')).sort((a, b) => b[1] - a[1]).slice(0, 30).forEach(([k, n]) => console.log(`TIK ${n}x ${tikSoorten.get(k + '#')}`));
