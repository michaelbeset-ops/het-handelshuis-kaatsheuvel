import { chromium } from 'playwright';
const U = 'http://localhost:4510/sitefront/het-handelshuis-kaatsheuvel/';
let b; try { b = await chromium.launch(); } catch { b = await chromium.launch({ channel: 'chrome' }); }
for (const w of [1440, 390, 320]) {
  const c = await b.newContext({ viewport: { width: w, height: 900 }, isMobile: w < 500 });
  for (const [n, path] of [['contact', 'contact/'], ['home', '']]) {
    const p = await c.newPage();
    await p.goto(U + path, { waitUntil: 'networkidle' });
    await p.evaluate(() => { document.querySelectorAll('.rijs').forEach(e => e.classList.add('in')); document.querySelectorAll('img').forEach(i => i.loading = 'eager'); });
    await p.waitForLoadState('networkidle'); await p.waitForTimeout(1200);
    console.log(w, n, await p.evaluate(() => [document.documentElement.scrollWidth, document.body.scrollHeight, document.querySelectorAll('h1').length]));
    if (w === 320) continue;
    if (n === 'contact') await p.screenshot({ path: `shots/contact-${w}.png`, fullPage: true });
    else { await p.screenshot({ path: `shots/full-${w}.png`, fullPage: true }); if (w === 390) for (const id of ['service', 'reviews', 'vragen']) await p.locator('#' + id).screenshot({ path: `shots/${id}-${w}.png` }); }
  }
}
await b.close();
