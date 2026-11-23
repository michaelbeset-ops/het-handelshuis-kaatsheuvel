// Test: meubel zoeken. Soort wisselen, maat aanpassen, WhatsApp-link en melding controleren.
import { chromium } from 'playwright';
let b; try { b = await chromium.launch(); } catch { b = await chromium.launch({ channel: 'chrome' }); }
const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
p.on('pageerror', (e) => console.log('FOUT', e.message));
await p.goto('http://localhost:4510/hoekbanken/', { waitUntil: 'networkidle' });
const stand = () => p.evaluate(() => { const f = document.querySelector('[data-zoek]'); return [f.querySelector('[data-past]').textContent, '-', f.querySelector('input[name=a]').value, decodeURIComponent(f.querySelector('[data-verstuur]').href.split('text=')[1] || '').replace(/\n/g, ' / '), f.querySelector('[data-svg]').children.length].join(' | '); });
console.log('begin:', await stand());

await p.fill('input[name=a]', '400'); console.log('a=400:', await stand());
await b.close();
