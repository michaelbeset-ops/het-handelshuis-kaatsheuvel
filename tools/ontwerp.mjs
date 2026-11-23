// Screenshot per ontwerp op de keuzepagina /ontwerp/ (desktop en mobiel).
import { chromium } from 'playwright';
let b; try { b = await chromium.launch(); } catch { b = await chromium.launch({ channel: 'chrome' }); }
for (const w of [1440, 390]) {
  const p = await (await b.newContext({ viewport: { width: w, height: 900 }, isMobile: w < 500 })).newPage();
  await p.goto('http://localhost:4510/ontwerp/', { waitUntil: 'networkidle' });
  await p.evaluate(() => document.querySelectorAll('img').forEach((i) => { i.loading = 'eager'; }));
  await p.waitForLoadState('networkidle'); await p.waitForTimeout(1200);
  console.log(w, await p.evaluate(() => document.documentElement.scrollWidth));
  for (const o of ['a', 'b', 'c']) await p.locator(`[data-ontwerp="${o}"]`).screenshot({ path: `shots/ontwerp-${o}-${w}.png` });
  await p.close();
}
await b.close();
