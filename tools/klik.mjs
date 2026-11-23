import { chromium } from 'playwright';
let b; try { b = await chromium.launch(); } catch { b = await chromium.launch({ channel: 'chrome' }); }
const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
await p.goto('http://localhost:4510/sitefront/het-handelshuis-kaatsheuvel/sta-op-stoelen/', { waitUntil: 'networkidle' });
await p.click('[data-kies="2"]'); await p.waitForTimeout(900);
console.log('stand', await p.evaluate(() => [document.querySelector('.stand.is-aan').dataset.stand, document.querySelector('[data-uitleg]').textContent, document.querySelector('[data-kies="2"]').getAttribute('aria-pressed')].join(' | ')));
await p.screenshot({ path: 'shots/v-staop-opstaan.png' });
await p.goto('http://localhost:4510/sitefront/het-handelshuis-kaatsheuvel/', { waitUntil: 'networkidle' });
console.log('reviewlinks', await p.evaluate(() => [...document.querySelectorAll('.band a')].filter(a => a.href.includes('google.com/maps')).length), 'anim', await p.evaluate(() => getComputedStyle(document.querySelector('.band-spoor')).animationName));
console.log('errors', errs.length, errs.slice(0, 3).join(' || '));
await b.close();
