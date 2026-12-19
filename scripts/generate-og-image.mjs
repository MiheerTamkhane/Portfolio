// Generates public/og.png (1200×630), the social-sharing card.
// Run after changing your name or role:  node scripts/generate-og-image.mjs
import sharp from "sharp";
import { fileURLToPath } from "node:url";

const out = fileURLToPath(new URL("../public/og.png", import.meta.url));

const name = "Miheer Tamkhane";
const role = "Full-Stack Software Engineer";
const line = "Data-heavy product interfaces, and the APIs behind them.";

const grid = Array.from({ length: 22 }, (_, i) => i * 56)
  .map((x) => `<line x1="${x}" y1="0" x2="${x}" y2="630" />`)
  .concat(Array.from({ length: 12 }, (_, i) => `<line x1="0" y1="${i * 56}" x2="1200" y2="${i * 56}" />`))
  .join("");

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="fade" cx="20%" cy="30%" r="75%">
      <stop offset="0" stop-color="#fff" stop-opacity="1"/>
      <stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </radialGradient>
    <mask id="m"><rect width="1200" height="630" fill="url(#fade)"/></mask>
  </defs>
  <rect width="1200" height="630" fill="#050506"/>
  <g stroke="#ffffff" stroke-opacity="0.08" stroke-width="1" mask="url(#m)">${grid}</g>
  <line x1="96" y1="150" x2="96" y2="480" stroke="#ffffff" stroke-opacity="0.18"/>
  <circle cx="96" cy="190" r="7" fill="#fb923c"/>
  <text x="130" y="198" font-family="Inter, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="26" letter-spacing="3" fill="#9b9ba1">${role.toUpperCase()}</text>
  <text x="128" y="300" font-family="Inter, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="88" font-weight="600" fill="#f5f5f4">${name}</text>
  <text x="130" y="372" font-family="Inter, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="34" fill="#c4c4c4">${line}</text>
  <text x="130" y="470" font-family="Inter, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="26" fill="#fb923c">miheer.web.app</text>
</svg>`;

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log(`Wrote ${out}`);
