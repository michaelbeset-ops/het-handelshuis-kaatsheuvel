// Mobiele beelden: hero, open menu, collectie-einde, reviews (na vegen), vragen.
import { chromium } from 'playwright';
let b; try { b = await chromium.launch(); } catch { b = await chromium.launch({ channel: 'chrome' }); }
const p = await (await b.newContext({ viewport: { width: 390, height: 760 }, isMobile: true, hasTouch: true })).newPage();
p.on('pageerror', (e) => console.log('FOUT', e.message));
await p.goto('http://localhost:4510/', { waitUntil: 'networkidle' });
await p.evaluate(() => { document.querySelectorAll('.rijs').forEach((e) => e.classList.add('in')); document.querySelectorAll('img').forEach((i) => { i.loading = 'eager'; }); });
await p.waitForTimeout(900);
await p.screenshot({ path: 'shots/m1-hero.png' });
await p.click('[data-menu-knop]'); await p.waitForTimeout(700); await p.screenshot({ path: 'shots/m2-menu.png' });
await p.click('[data-menu-knop]');
const naar = async (sel, naam, dy = 0) => { await p.evaluate(({ sel, dy }) => { const e = document.querySelector(sel); scrollTo(0, e.getBoundingClientRect().top + scrollY + dy); }, { sel, dy }); await p.waitForTimeout(700); await p.screenshot({ path: `shots/${naam}.png` }); };
await naar('#op-maat', 'm3-ook', -430);
await naar('#reviews', 'm4-reviews');
const r = await p.evaluate(() => { const bnd = document.querySelector('#reviews .band'); const voor = bnd.scrollLeft; bnd.scrollLeft = 600; return [getComputedStyle(bnd).overflowX, voor, bnd.scrollLeft, bnd.scrollWidth, getComputedStyle(bnd.querySelector('.band-spoor')).animationName].join(' | '); });
console.log('reviews band:', r);
await naar('#vragen', 'm5-vragen', -330);
console.log('vaste balk:', await p.evaluate(() => [...document.querySelectorAll('.fixed')].filter((e) => e.offsetParent !== null || getComputedStyle(e).display !== 'none').map((e) => e.className.slice(0, 40)).join(' ; ')));
await b.close();
