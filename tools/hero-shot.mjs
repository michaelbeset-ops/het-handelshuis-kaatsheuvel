// Screenshot van kop + hero op desktop, tablet en mobiel.
import { chromium } from 'playwright';
let b; try { b = await chromium.launch(); } catch { b = await chromium.launch({ channel: 'chrome' }); }
for (const [w, h] of [[1440, 900], [820, 1180], [390, 844]]) {
  const p = await (await b.newContext({ viewport: { width: w, height: h }, isMobile: w < 500 })).newPage();
  await p.goto('http://localhost:4510/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(900);
  await p.screenshot({ path: `shots/hero-${w}.png` });
  await p.close();
}
await b.close();
