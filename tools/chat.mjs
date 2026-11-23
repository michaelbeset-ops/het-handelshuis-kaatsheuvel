// Test: op mobiel een andere vraag kiezen in de chat.
import { chromium } from 'playwright';
let b; try { b = await chromium.launch(); } catch { b = await chromium.launch({ channel: 'chrome' }); }
const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })).newPage();
p.on('pageerror', (e) => console.log('FOUT', e.message));
await p.goto('http://localhost:4510/', { waitUntil: 'networkidle' });
const zicht = () => p.evaluate(() => [...document.querySelectorAll('#vragen [data-paar]')].filter((x) => x.offsetParent).map((x) => x.querySelector('p').textContent).join(' || '));
console.log('begin:', await zicht());
await p.evaluate(() => document.querySelector('#vragen [data-chat-knop="1"]').click()); await p.waitForTimeout(500);
console.log('na klik:', await zicht());
await p.evaluate(() => document.querySelector('#vragen').scrollIntoView()); await p.waitForTimeout(600);
await p.screenshot({ path: 'shots/chat-390.png' });
await b.close();
