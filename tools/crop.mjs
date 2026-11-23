import { chromium } from 'playwright'; import sharp from 'sharp';
const U = 'http://localhost:4510/sitefront/het-handelshuis-kaatsheuvel/';
let b; try { b = await chromium.launch(); } catch { b = await chromium.launch({ channel: 'chrome' }); }
const shots = [];
for (const w of [1440, 390]) {
  const p = await (await b.newContext({ viewport: { width: w, height: 900 }, isMobile: w < 500 })).newPage();
  await p.goto(U, { waitUntil: 'networkidle' });
  await p.evaluate(() => { document.querySelectorAll('.rijs').forEach(e => e.classList.add('in')); document.querySelectorAll('img').forEach(i => i.loading = 'eager'); });
  await p.waitForLoadState('networkidle'); await p.waitForTimeout(1200);
  for (const [n, sel, h] of [['lint', '.lint', 0], ['feat', '#collectie article', 0], ['rev', '#reviews', 0]]) {
    const f = `shots/c-${n}-${w}.png`; await p.locator(sel).first().screenshot({ path: f }); shots.push(f);
  }
  await p.evaluate(() => scrollTo(0, 1500)); await p.waitForTimeout(700);
  await p.screenshot({ path: `shots/c-plak-${w}.png`, clip: { x: 0, y: 0, width: w, height: 110 } });
}
await b.close();
