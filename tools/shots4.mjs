import { chromium } from 'playwright';
const U = 'http://localhost:4510/';
let b; try { b = await chromium.launch(); } catch { b = await chromium.launch({ channel: 'chrome' }); }
const pages = [['home', ''], ['faq', 'veelgestelde-vragen/'], ['priv', 'privacy/'], ['staop', 'sta-op-stoelen/'], ['contact', 'contact/'], ['hoek', 'hoekbanken/'], ['relax', 'relaxstoelen/'], ['bed', 'boxsprings-en-bedden/'], ['bank', 'bankstellen/'], ['draai', 'draaistoelen/']];
for (const w of [1440, 1024, 390, 320]) {
  const c = await b.newContext({ viewport: { width: w, height: w > 500 ? 900 : 844 }, isMobile: w < 500 });
  for (const [n, path] of pages) {
    const p = await c.newPage();
    await p.goto(U + path, { waitUntil: 'networkidle' });
    if (w === 1440 || w === 390) await p.screenshot({ path: `shots/v-${n}-${w}.png` });
    await p.evaluate(() => { document.querySelectorAll('.rijs').forEach(e => e.classList.add('in')); document.querySelectorAll('img').forEach(i => i.loading = 'eager'); });
    await p.waitForLoadState('networkidle'); await p.waitForTimeout(1000);
    const over = await p.evaluate((w) => [...document.querySelectorAll('body *')].filter(e => !e.closest('.band,[data-band],.veeg') && e.getBoundingClientRect().right > w + 1 && getComputedStyle(e).position !== 'fixed').slice(0, 3).map(e => e.tagName + '.' + String(e.className).slice(0, 40)), w);
    console.log(w, n, await p.evaluate(() => [document.documentElement.scrollWidth, document.body.scrollHeight, document.querySelectorAll('h1').length]).then(String), over.join(' | '));
    if (w === 1440 || w === 390) await p.screenshot({ path: `shots/f-${n}-${w}.png`, fullPage: true });
    await p.close();
  }
}
await b.close();
