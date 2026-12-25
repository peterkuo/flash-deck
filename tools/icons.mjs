// Original layered flashcard artwork for FlashDeck (pure Node.js PNG generator, zero dependencies).
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function u32(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([u32(data.length), input, u32(crc32(input))]);
}

function clamp(v, lo = 0, hi = 1) {
  return v < lo ? lo : v > hi ? hi : v;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function blend(dst, src, alpha) {
  const a = clamp(alpha);
  return [
    Math.round(lerp(dst[0], src[0], a)),
    Math.round(lerp(dst[1], src[1], a)),
    Math.round(lerp(dst[2], src[2], a))
  ];
}

// Signed distance to a rounded rectangle centered at (0,0) with half-size (hw, hh) and corner radius r.
function sdRoundRect(px, py, hw, hh, r) {
  const qx = Math.abs(px) - hw + r;
  const qy = Math.abs(py) - hh + r;
  const ox = Math.max(qx, 0);
  const oy = Math.max(qy, 0);
  return Math.hypot(ox, oy) + Math.min(Math.max(qx, qy), 0) - r;
}

function rot(px, py, angleRad) {
  const c = Math.cos(angleRad);
  const s = Math.sin(angleRad);
  return [px * c - py * s, px * s + py * c];
}

function aa(dist, pxSize) {
  return clamp(0.5 - dist / pxSize);
}

mkdirSync('icons', { recursive: true });

for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  const pxSize = 1.2 / n;

  for (let y = 0; y < n; y++) {
    const row = y * (n * 3 + 1);
    data[row] = 0;
    const ny = (y + 0.5) / n - 0.5;

    for (let x = 0; x < n; x++) {
      const nx = (x + 0.5) / n - 0.5;

      // Full-bleed indigo gradient backdrop (#4F46E5 -> #6366F1 -> #4338CA)
      const grad = clamp((nx + ny + 1) * 0.5);
      let col = [
        Math.round(lerp(67, 109, grad)),
        Math.round(lerp(56, 104, grad)),
        Math.round(lerp(202, 245, grad))
      ];

      // Subtle warm highlight glow at top-left
      const glow = clamp(1 - Math.hypot(nx + 0.28, ny + 0.28) * 1.45);
      col = blend(col, [129, 140, 248], glow * 0.35);

      // Back stacked card (tilted +9 deg, soft indigo-tinted white)
      const [bx, by] = rot(nx - 0.055, ny - 0.035, 0.16);
      const backShadow = sdRoundRect(bx - 0.01, by - 0.025, 0.255, 0.2, 0.048);
      col = blend(col, [30, 27, 75], clamp(0.28 - backShadow * 2.8) * 0.4);
      const backDist = sdRoundRect(bx, by, 0.255, 0.2, 0.048);
      col = blend(col, [224, 231, 255], aa(backDist, pxSize));

      // Front primary index card (tilted -5 deg, crisp white)
      const [fx, fy] = rot(nx + 0.03, ny + 0.01, -0.09);
      const frontShadow = sdRoundRect(fx - 0.01, fy - 0.028, 0.265, 0.205, 0.05);
      col = blend(col, [30, 27, 75], clamp(0.22 - frontShadow * 2.5) * 0.35);
      const frontDist = sdRoundRect(fx, fy, 0.265, 0.205, 0.05);
      const frontAlpha = aa(frontDist, pxSize);
      col = blend(col, [255, 255, 255], frontAlpha);

      // Inside front card: indigo accent bar + two clean notebook lines
      if (frontAlpha > 0.01) {
        const headerBar = sdRoundRect(fx + 0.085, fy + 0.095, 0.11, 0.026, 0.013);
        col = blend(col, [79, 70, 229], aa(headerBar, pxSize) * frontAlpha);

        const dot = Math.hypot(fx - 0.165, fy + 0.095) - 0.022;
        col = blend(col, [16, 185, 129], aa(dot, pxSize) * frontAlpha);

        const line1 = sdRoundRect(fx, fy - 0.005, 0.19, 0.017, 0.0085);
        col = blend(col, [199, 210, 254], aa(line1, pxSize) * frontAlpha);

        const line2 = sdRoundRect(fx + 0.045, fy - 0.075, 0.145, 0.017, 0.0085);
        col = blend(col, [224, 231, 255], aa(line2, pxSize) * frontAlpha);
      }

      const off = row + 1 + x * 3;
      data[off] = col[0];
      data[off + 1] = col[1];
      data[off + 2] = col[2];
    }
  }

  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([u32(n), u32(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync(`icons/app-${n}.png`, png);
}
console.log('Generated FlashDeck icons (180, 192, 512)');
