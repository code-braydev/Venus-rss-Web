/**
 * Builds the brand images from the Venus sphere: copper icons, favicon.ico and
 * the social share card. Run once after changing the palette:
 *   node scripts/brand.mjs <path-to-venus-512.png>
 */
import sharp from "sharp";
import { writeFile } from "node:fs/promises";

const source = process.argv[2];
if (!source) throw new Error("Usage: node scripts/brand.mjs <venus-512.png>");

const copper = await sharp(source)
  .modulate({ hue: -20, saturation: 0.95, brightness: 0.86 })
  .png()
  .toBuffer();

const icon = (size) => sharp(copper).resize(size, size).png().toBuffer();

for (const [name, size] of [
  ["android-chrome-512x512.png", 512],
  ["android-chrome-192x192.png", 192],
  ["apple-touch-icon.png", 180],
  ["favicon-32x32.png", 32],
  ["favicon-16x16.png", 16],
]) {
  await writeFile(`public/${name}`, await icon(size));
}

// favicon.ico: an ICO container around a 48px PNG.
const png = await icon(48);
const head = Buffer.alloc(22);
head.writeUInt16LE(1, 2); // type: icon
head.writeUInt16LE(1, 4); // one image
head.writeUInt8(48, 6);
head.writeUInt8(48, 7);
head.writeUInt16LE(1, 10); // planes
head.writeUInt16LE(32, 12); // bits per pixel
head.writeUInt32LE(png.length, 14);
head.writeUInt32LE(22, 18);
await writeFile("public/favicon.ico", Buffer.concat([head, png]));

const card = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs>
    <linearGradient id="t" x1="0" x2="1">
      <stop offset="0" stop-color="#fdf1e7"/><stop offset="1" stop-color="#cc7a4a"/>
    </linearGradient>
    <radialGradient id="g">
      <stop offset="0.55" stop-color="#b26034" stop-opacity="0.35"/>
      <stop offset="1" stop-color="#b26034" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#06070b"/>
  <circle cx="300" cy="315" r="250" fill="url(#g)"/>
  <g font-family="Inter, 'Segoe UI', 'DejaVu Sans', sans-serif">
    <text x="520" y="330" font-size="108" font-weight="800" fill="url(#t)">Venus RSS</text>
    <text x="524" y="398" font-size="38" fill="#c7b09d">RSS, Atom and JSON feeds</text>
  </g>
</svg>`);

await sharp(card)
  .composite([{ input: await icon(320), left: 140, top: 155 }])
  .jpeg({ quality: 90 })
  .toFile("public/og-image.jpg");
