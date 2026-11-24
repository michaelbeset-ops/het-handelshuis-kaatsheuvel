// Mobiel menu: dicht en met Collectie uitgeklapt.
import { chromium } from 'playwright';
let b; try { b = await chromium.launch(); } catch { b = await chromium.launch({ channel: 'chrome' }); }
const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })).newPage();
await p.goto('http://localhost:4510/', { waitUntil: 'networkidle' });
await p.click('[data-menu-knop]'); await p.waitForTimeout(300);
await p.screenshot({ path: 'shots/menu-a.png' });
await p.click('.menu-uitklap summary'); await p.waitForTimeout(300);
await p.screenshot({ path: 'shots/menu-b.png' });
console.log(await p.evaluate(() => [...document.querySelectorAll('#menu-nav a, #menu-nav summary')].filter((e) => e.offsetHeight && e.offsetHeight < 48).length));
await b.close();
