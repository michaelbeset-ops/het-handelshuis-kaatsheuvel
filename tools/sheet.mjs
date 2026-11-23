import sharp from 'sharp'; import fs from 'node:fs';
const ads = JSON.parse(fs.readFileSync('bron/mp/ads-alle.json', 'utf8')); const idx = JSON.parse(fs.readFileSync('bron/mp/img/index.json', 'utf8'));
const want = [/draaistoel/i, /Sta-op stoelen Micro/i, /Relaxstoelen en Sta op/i, /Doge/i, /bedden en mango/i];
const pick = []; for (const a of ads) if (want.some(r => r.test(a.title))) for (const id of a.im) { const m = idx.find(x => x.id === id || x.id.endsWith(id)); if (m && !pick.includes(m.name)) pick.push(m.name); }
console.log(pick.join(' '));
const W = 300, H = 225, cols = 6, rows = Math.ceil(pick.length / cols);
const comp = await Promise.all(pick.map(async (n, i) => ({ input: await sharp('bron/mp/img/' + n).resize(W, H, { fit: 'cover' }).composite([{ input: Buffer.from(`<svg width="${W}" height="26"><rect width="100%" height="100%" fill="black"/><text x="6" y="19" fill="yellow" font-size="18">${n}</text></svg>`), top: 0, left: 0 }]).jpeg().toBuffer(), left: (i % cols) * W, top: Math.floor(i / cols) * H })));
await sharp({ create: { width: W * cols, height: H * rows, channels: 3, background: '#fff' } }).composite(comp).jpeg({ quality: 80 }).toFile('shots/sheet-nieuw.jpg');
