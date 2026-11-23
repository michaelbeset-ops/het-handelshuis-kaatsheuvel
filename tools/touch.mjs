// Beelden op touch-formaten: telefoon staand en liggend, tablet staand en liggend, groot scherm.
import { chromium } from 'playwright';
let b; try { b = await chromium.launch(); } catch { b = await chromium.launch({ channel: 'chrome' }); }
for (const [n, w, h, t] of [['tel', 390, 844, 1], ['lig', 844, 390, 1], ['tab', 820, 1180, 1], ['tablig', 1180, 820, 1], ['groot', 2560, 1440, 0]]) {
  const c = await b.newContext({ viewport: { width: w, height: h }, isMobile: !!t && w < 1000, hasTouch: !!t });
  for (const [pn, pad] of [['home', ''], ['hoek', 'hoekbanken/']]) {
    const p = await c.newPage();
    await p.goto('http://localhost:4510/' + pad, { waitUntil: 'networkidle' });
    await p.evaluate(() => { document.querySelectorAll('.rijs').forEach((e) => e.classList.add('in')); document.querySelectorAll('img').forEach((i) => { i.loading = 'eager'; }); });
    await p.waitForLoadState('networkidle'); await p.waitForTimeout(900);
    await p.screenshot({ path: `shots/t-${n}-${pn}.png`, fullPage: true });
    await p.close();
  }
  await c.close();
}
await b.close();
