import { chromium } from 'playwright';
const U = 'http://localhost:4510/sitefront/het-handelshuis-kaatsheuvel/';
let b; try { b = await chromium.launch(); } catch { b = await chromium.launch({ channel: 'chrome' }); }
for (const w of [1024, 390, 320]) {
  const p = await (await b.newContext({ viewport: { width: w, height: 800 } })).newPage();
  await p.goto(U, { waitUntil: 'networkidle' });
  const r = await p.evaluate((w) => [...document.querySelectorAll('body *')].filter(e => e.getBoundingClientRect().right > w + 1 && !e.closest('.sr-only')).slice(0, 8).map(e => `${e.tagName}.${String(e.className).slice(0, 70)} r=${Math.round(e.getBoundingClientRect().right)} | ${e.textContent.trim().slice(0, 40)}`), w);
  console.log(w, r.join('\n   '));
}
await b.close();
