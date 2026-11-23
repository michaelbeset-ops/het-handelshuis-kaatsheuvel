// Screenshot van één ontwerp op /ontwerp/ (desktop en mobiel) plus een klik-test van de lichtbak.
import { chromium } from 'playwright';
let b; try { b = await chromium.launch(); } catch { b = await chromium.launch({ channel: 'chrome' }); }
for (const w of [1440, 390]) {
  const p = await (await b.newContext({ viewport: { width: w, height: 900 }, isMobile: w < 500 })).newPage();
  p.on('pageerror', (e) => console.log('FOUT', e.message));
  await p.goto('http://localhost:4510/ontwerp/', { waitUntil: 'networkidle' });
  await p.evaluate(() => document.querySelectorAll('img').forEach((i) => { i.loading = 'eager'; }));
  await p.waitForLoadState('networkidle'); await p.waitForTimeout(1200);
  const el = p.locator('[data-ontwerp="a"]');
  console.log(w, 'breed', await p.evaluate(() => document.documentElement.scrollWidth), 'hoog', Math.round((await el.boundingBox()).height));
  await el.screenshot({ path: `shots/ontwerp-a-${w}.png` });
  if (w === 1440) {
    await p.evaluate(() => document.querySelector('[data-groot]').click());
    await p.waitForTimeout(900);
    console.log('lichtbak open:', await p.evaluate(() => document.querySelector('[data-lichtbak]').open), await p.evaluate(() => document.querySelector('[data-lichtbak-foto]').naturalWidth));
    await p.screenshot({ path: 'shots/ontwerp-lichtbak.png' });
  }
  await p.close();
}
await b.close();
