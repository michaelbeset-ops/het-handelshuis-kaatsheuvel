import { chromium } from 'playwright';
const U = 'http://127.0.0.1:4510/sitefront/het-handelshuis-kaatsheuvel/';
let b; try { b = await chromium.launch(); } catch { b = await chromium.launch({ channel: 'chrome' }); }
for (const w of [1440, 390]) {
  const p = await (await b.newContext({ viewport: { width: w, height: 900 }, isMobile: w < 500 })).newPage();
  await p.goto(U, { waitUntil: 'networkidle' });
  await p.evaluate(() => { document.querySelectorAll('.rijs').forEach(e => e.classList.add('in')); document.querySelectorAll('img').forEach(i => i.loading = 'eager'); });
  await p.waitForLoadState('networkidle'); await p.waitForTimeout(1500);
  console.log(w, JSON.stringify(await p.evaluate(() => [...document.querySelectorAll('main > section, footer')].map(s => [s.id || s.getAttribute('aria-label') || s.tagName, Math.round(s.getBoundingClientRect().height)]))));
  console.log(await p.evaluate(() => [...document.querySelectorAll('#showroom img')].map(i => [i.complete, i.naturalWidth, Math.round(i.getBoundingClientRect().width), Math.round(i.getBoundingClientRect().height)].join('/')).join(' ')));
  await p.locator('#showroom').screenshot({ path: `shots/showroom-${w}.png` });
}
await b.close();
