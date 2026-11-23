// Test: foto in de showroomband openen, volgende, sluiten.
import { chromium } from 'playwright';
let b; try { b = await chromium.launch(); } catch { b = await chromium.launch({ channel: 'chrome' }); }
const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
p.on('pageerror', (e) => console.log('FOUT', e.message));
await p.goto('http://localhost:4510/', { waitUntil: 'networkidle' });
await p.evaluate(() => document.querySelector('#showroom [data-open="2"]').click());
await p.waitForTimeout(700);
const s = () => p.evaluate(() => { const d = document.querySelector('[data-lichtbak]'); const i = d.querySelector('img'); return [d.open, i.naturalWidth, i.alt.slice(0, 30)].join(' | '); });
console.log('open:', await s());
await p.click('.lichtbak-volgende'); await p.waitForTimeout(600); console.log('volgende:', await s());
await p.screenshot({ path: 'shots/lichtbak.png' });
await p.click('.lichtbak-sluit'); await p.waitForTimeout(200); console.log('dicht:', await s());
await b.close();
