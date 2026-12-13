import sharp from 'sharp';
import { writeFileSync } from 'node:fs';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#0B5CC4"/>
  <rect x="0" y="546" width="1200" height="84" fill="#0B1F3A"/>
  <rect x="72" y="72" width="112" height="12" fill="#F2C230"/>
  <text x="72" y="190" font-family="sans-serif" font-weight="800" font-size="62" fill="#FFFFFF">Leadership training your</text>
  <text x="72" y="266" font-family="sans-serif" font-weight="800" font-size="62" fill="#FFFFFF">team does, not just hears.</text>
  <text x="72" y="356" font-family="sans-serif" font-weight="400" font-size="30" fill="#EEF2F7">Richard K Franklin — Outbound corporate trainer</text>
  <text x="72" y="400" font-family="sans-serif" font-weight="400" font-size="28" fill="#EEF2F7">Develop leaders · Build teams · Customer-facing teams</text>
  <text x="72" y="598" font-family="sans-serif" font-weight="700" font-size="24" fill="#F2C230">A task first. The lesson comes out of it.</text>
</svg>`;

const png = await sharp(Buffer.from(svg)).png().toBuffer();
writeFileSync('public/og-image.png', png);
console.log('Generated public/og-image.png:', png.length, 'bytes');
