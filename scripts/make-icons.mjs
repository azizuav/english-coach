// Dev-only: draws the app icon (white speech bubble with a blue "E" on --primary)
// and writes PNGs to icons/. Uses only Node built-ins.  Run: node scripts/make-icons.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { deflateSync } from 'node:zlib';

const PRIMARY = [0x1f, 0x6f, 0xeb];
const WHITE = [0xff, 0xff, 0xff];
const SIZES = { 'icon-180.png': 180, 'icon-192.png': 192, 'icon-512.png': 512, 'apple-touch-icon.png': 180 };

const inRect = (x, y, x0, y0, x1, y1) => x >= x0 && x <= x1 && y >= y0 && y <= y1;

function inRoundRect(x, y, x0, y0, x1, y1, r) {
  if (!inRect(x, y, x0, y0, x1, y1)) return false;
  const cx = Math.min(Math.max(x, x0 + r), x1 - r);
  const cy = Math.min(Math.max(y, y0 + r), y1 - r);
  return (x - cx) ** 2 + (y - cy) ** 2 <= r * r;
}

// Tail: triangle (0.30,0.66) (0.30,0.84) (0.48,0.66)
const inTail = (x, y) => x >= 0.3 && y >= 0.66 && (x - 0.3) + (y - 0.66) <= 0.18;

const inBubble = (x, y) => inRoundRect(x, y, 0.16, 0.18, 0.84, 0.7, 0.13) || inTail(x, y);

const inLetterE = (x, y) =>
  inRect(x, y, 0.38, 0.29, 0.46, 0.59) ||
  inRect(x, y, 0.38, 0.29, 0.63, 0.36) ||
  inRect(x, y, 0.38, 0.405, 0.59, 0.475) ||
  inRect(x, y, 0.38, 0.52, 0.63, 0.59);

function colorAt(x, y) {
  return inBubble(x, y) && !inLetterE(x, y) ? WHITE : PRIMARY;
}

function render(size, ss = 4) {
  const rows = [];
  for (let py = 0; py < size; py++) {
    const row = Buffer.alloc(1 + size * 3); // filter byte 0 + RGB
    for (let px = 0; px < size; px++) {
      const acc = [0, 0, 0];
      for (let sy = 0; sy < ss; sy++) {
        for (let sx = 0; sx < ss; sx++) {
          const c = colorAt((px + (sx + 0.5) / ss) / size, (py + (sy + 0.5) / ss) / size);
          for (let i = 0; i < 3; i++) acc[i] += c[i];
        }
      }
      for (let i = 0; i < 3; i++) row[1 + px * 3 + i] = Math.round(acc[i] / (ss * ss));
    }
    rows.push(row);
  }
  return Buffer.concat(rows);
}

const CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});

function crc32(buf) {
  let c = 0xffffffff;
  for (const b of buf) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}

function png(size) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // colour type RGB
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(render(size), { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

const outDir = new URL('../icons/', import.meta.url);
mkdirSync(outDir, { recursive: true });
for (const [name, size] of Object.entries(SIZES)) {
  writeFileSync(new URL(name, outDir), png(size));
  console.log(`icons/${name} ${size}x${size}`);
}
