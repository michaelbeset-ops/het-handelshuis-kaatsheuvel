// Favicon-PNG's en logo uit het beeldmerk (sharp).
import sharp from 'sharp'; import fs from 'node:fs';
const fav = fs.readFileSync('public/favicon.svg');
await sharp(fav, { density: 600 }).resize(48, 48).png().toFile('public/favicon-48x48.png');
await sharp(fav, { density: 900 }).resize(180, 180).png().toFile('public/apple-touch-icon.png');
await sharp(fav, { density: 1800 }).resize(512, 512).png().toFile('public/logo.png');
console.log('iconen klaar');
