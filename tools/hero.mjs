// Meet of kop + hero precies het scherm vullen en of de hero-inhoud erin past.
import { chromium } from 'playwright';
const U = 'http://localhost:4510/';
let b; try { b = await chromium.launch(); } catch { b = await chromium.launch({ channel: 'chrome' }); }
const maten = [[1920, 1080], [1440, 900], [1366, 768], [1280, 720], [1024, 768], [820, 1180], [768, 1024], [430, 932], [390, 844], [375, 667], [360, 640], [320, 568]];
for (const [w, h] of maten) {
  const p = await (await b.newContext({ viewport: { width: w, height: h }, isMobile: w < 500, hasTouch: w < 1000 })).newPage();
  await p.goto(U, { waitUntil: 'networkidle' });
  const r = await p.evaluate(() => {
    const s = document.querySelector('section'); const c = s.querySelector('.wrap'); const balk = innerWidth < 768 ? 56 : 0;
    const laatste = [...c.querySelectorAll('h1, p, a, ul')].filter((e) => e.offsetParent).map((e) => e.getBoundingClientRect().bottom);
    return { heroOnder: Math.round(s.getBoundingClientRect().bottom), scherm: innerHeight, inhoudBoven: Math.round(c.firstElementChild.getBoundingClientRect().top - s.getBoundingClientRect().top), ruimteOnder: Math.round(innerHeight - balk - Math.max(...laatste)), breed: document.documentElement.scrollWidth };
  });
  console.log(`${w}x${h}`, JSON.stringify(r), r.heroOnder === r.scherm && r.inhoudBoven >= 8 && r.ruimteOnder >= 8 && r.breed === w ? 'OK' : 'FOUT');
  if ([1440, 1366, 390, 375, 320].includes(w)) await p.screenshot({ path: `shots/h-${w}x${h}.png` });
  await p.close();
}
await b.close();
