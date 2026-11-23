// Test: op mobiel volgen de stippen de veegkaarten, per veeglijst op de homepage.
import { chromium } from 'playwright';
let b; try { b = await chromium.launch(); } catch { b = await chromium.launch({ channel: 'chrome' }); }
const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })).newPage();
p.on('pageerror', (e) => console.log('FOUT', e.message));
await p.goto('http://localhost:4510/', { waitUntil: 'networkidle' });
const n = await p.evaluate(() => document.querySelectorAll('[data-veeg]').length);
for (let i = 0; i < n; i++) {
  const stand = () => p.evaluate((i) => { const l = document.querySelectorAll('[data-veeg]')[i]; return [...l.parentElement.querySelectorAll('[data-stippen] span')].map((s) => (s.className.includes('bg-merk') ? 'x' : '.')).join(''); }, i);
  const voor = await stand();
  await p.evaluate((i) => { const l = document.querySelectorAll('[data-veeg]')[i]; l.scrollIntoView(); l.scrollLeft = l.scrollWidth; }, i);
  await p.waitForTimeout(600);
  console.log('lijst', i, voor, '->', await stand());
}
await b.close();
