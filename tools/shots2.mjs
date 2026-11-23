import { chromium } from 'playwright';
const U = 'http://127.0.0.1:4510/sitefront/het-handelshuis-kaatsheuvel/';
let b; try { b = await chromium.launch(); } catch { b = await chromium.launch({ channel: 'chrome' }); }
for (const [w, h] of [[1440, 900], [1024, 768], [390, 844], [320, 640]]) {
  const p = await (await b.newContext({ viewport: { width: w, height: h }, isMobile: w < 500, hasTouch: w < 500, deviceScaleFactor: 1 })).newPage();
  await p.goto(U, { waitUntil: 'networkidle' });
  await p.waitForTimeout(600);
  await p.screenshot({ path: `shots/view-${w}.png` });
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise(r => setTimeout(r, 100)); } scrollTo(0, 0); });
  await p.evaluate(() => document.querySelectorAll('.rijs').forEach(e => e.classList.add('in')));
  await p.waitForTimeout(1200);
  if (w === 1440 || w === 390) {
    await p.screenshot({ path: `shots/full-${w}.png`, fullPage: true });
    for (const id of ['service', 'vragen']) await p.locator('#' + id).screenshot({ path: `shots/${id}-${w}.png` });
  }
  console.log(w, await p.evaluate(() => [document.documentElement.scrollWidth, document.body.scrollHeight]));
}
await b.close();
