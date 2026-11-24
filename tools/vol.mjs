// Volledige pagina op mobiel, verkleind, om kleurvlakken te controleren.
import { chromium } from 'playwright';
let b; try { b = await chromium.launch(); } catch { b = await chromium.launch({ channel: 'chrome' }); }
for (const pad of ['', 'privacy/', 'contact/']) {
  const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, deviceScaleFactor: 0.5 })).newPage();
  await p.goto('http://localhost:4510/' + pad, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.querySelectorAll('.rijs').forEach((e) => e.classList.add('is-zicht', 'in')));
  await p.waitForTimeout(500);
  await p.screenshot({ path: `shots/vol-${pad.replace('/', '') || 'home'}.png`, fullPage: true });
  await p.close();
}
await b.close();
