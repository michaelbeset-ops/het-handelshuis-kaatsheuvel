// Meet of een sectie in één scherm past: hoogte van de sectie tegen de vrije schermhoogte
// (scherm min de vaste kop op desktop en min de bel-balk op mobiel). Gebruik: node tools/past.mjs "#op-maat"
import { chromium } from 'playwright';
const sel = process.argv[2] || '#op-maat';
let b; try { b = await chromium.launch(); } catch { b = await chromium.launch({ channel: 'chrome' }); }
const maten = [[1920, 1080], [1920, 910], [1440, 900], [1366, 768], [1280, 720], [1024, 768], [820, 1180], [768, 1024], [430, 932], [390, 844], [375, 667], [360, 640], [320, 568]];
let fout = 0;
for (const [w, h] of maten) {
  const p = await (await b.newContext({ viewport: { width: w, height: h }, isMobile: w < 500, hasTouch: w < 1000 })).newPage();
  await p.goto('http://localhost:4510/' + (process.argv[3] || ''), { waitUntil: 'networkidle' });
  const r = await p.evaluate((sel) => {
    const s = document.querySelector(sel); s.scrollIntoView();
    const kop = innerWidth >= 1024 ? 72 : 0; const balk = innerWidth < 768 ? document.querySelector('.fixed.bottom-0')?.getBoundingClientRect().height ?? 0 : 0;
    return { sectie: Math.round(s.getBoundingClientRect().height), vrij: Math.round(innerHeight - kop - balk), breed: document.documentElement.scrollWidth };
  }, sel);
  const ok = r.sectie <= r.vrij && r.breed === w; if (!ok) fout++;
  console.log(`${w}x${h}`, JSON.stringify(r), ok ? 'OK' : `FOUT (${r.sectie - r.vrij} te hoog)`);
  if ([1440, 1366, 390, 375, 320].includes(w)) { await p.evaluate(() => document.querySelectorAll('.rijs').forEach((e) => e.classList.add('in'))); await p.waitForTimeout(700); await p.screenshot({ path: `shots/past${process.argv[4] || ''}-${w}x${h}.png` }); }
  await p.close();
}
await b.close();
console.log(fout ? `${fout} formaten passen niet` : 'alles past');
