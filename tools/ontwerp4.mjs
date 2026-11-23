// Screenshot van de vier kop-varianten op /ontwerp/ (desktop), onder elkaar in één beeld.
import { chromium } from 'playwright';
let b; try { b = await chromium.launch(); } catch { b = await chromium.launch({ channel: 'chrome' }); }
const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
await p.goto('http://localhost:4510/ontwerp/', { waitUntil: 'networkidle' });
await p.evaluate(() => document.querySelectorAll('img').forEach((i) => { i.loading = 'eager'; }));
await p.waitForLoadState('networkidle'); await p.waitForTimeout(900);
console.log(await p.evaluate(() => document.documentElement.scrollWidth));
await p.locator('main').screenshot({ path: 'shots/kop-varianten.png' });
await b.close();
