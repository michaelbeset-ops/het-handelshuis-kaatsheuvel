// Kop op meerdere breedtes, plus het uitklapmenu en het mobiele menu.
import { chromium } from 'playwright';
let b; try { b = await chromium.launch(); } catch { b = await chromium.launch({ channel: 'chrome' }); }
for (const [w, h] of [[1440, 900], [1280, 720], [1024, 768], [820, 1180], [390, 844]]) {
  const p = await (await b.newContext({ viewport: { width: w, height: h }, isMobile: w < 500 })).newPage();
  p.on('pageerror', (e) => console.log('FOUT', e.message));
  await p.goto('http://localhost:4510/', { waitUntil: 'networkidle' });
  console.log(w, await p.evaluate(() => [document.documentElement.scrollWidth, document.querySelector('[data-kop-status]')?.textContent].join(' | ')));
  if (w >= 1024) { await p.hover('nav[aria-label="Hoofdmenu"] li.group > a'); await p.waitForTimeout(400); }
  else { await p.click('[data-menu-knop]'); await p.waitForTimeout(300); }
  await p.screenshot({ path: `shots/kop-${w}.png`, clip: { x: 0, y: 0, width: w, height: w >= 1024 ? 480 : Math.min(h, 760) } });
  await p.close();
}
await b.close();
