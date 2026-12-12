// Genera los íconos de la app (Byte con gorro de detective) usando Playwright.
// Uso: node tools/gen-icons.js
const fs = require('fs');
const path = require('path');
const { Resvg } = require('@resvg/resvg-js');
const parrot = (stroke = false) => `
  <path d="M52 92 L40 118 L56 108 L60 118 L66 98 Z" fill="#1D4ED8"/>
  <path d="M58 94 L54 116 L64 104 Z" fill="#DC2626"/>
  <ellipse cx="62" cy="78" rx="27" ry="30" fill="#16A34A"/>
  <ellipse cx="66" cy="84" rx="15" ry="20" fill="#FDE047"/>
  <path d="M40 70 Q30 92 50 104 Q46 86 54 74 Z" fill="#15803D"/>
  <circle cx="64" cy="44" r="25" fill="#22C55E"/>
  <ellipse cx="74" cy="50" rx="12" ry="11" fill="#F8FAFC"/>
  <path d="M80 44 Q100 44 96 62 Q90 54 80 56 Z" fill="#F59E0B"/>
  <path d="M80 56 Q88 56 92 62 Q86 64 80 60 Z" fill="#B45309"/>
  <circle cx="72" cy="45" r="8" fill="#FFFFFF" stroke="#0F172A" stroke-width="1.5"/>
  <circle cx="74" cy="45" r="5" fill="#0F172A"/>
  <path d="M40 28 Q64 0 88 28 Z" fill="#92400E"/>
  <path d="M36 28 L92 28 L96 32 L32 32 Z" fill="#78350F"/>`;
const mono = parrot().replace(/fill="#[0-9A-Fa-f]{6}"/g, 'fill="#FFFFFF"').replace(/stroke="#0F172A"/g, 'stroke="#000"');
const svg = (inner, { bg = '#0B1020', scale = 0.86, ring = true } = {}) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="1024" height="1024">
  ${bg ? `<rect width="120" height="120" fill="${bg}"/>` : ''}
  ${ring ? '<circle cx="60" cy="60" r="52" fill="#18223F" stroke="#22C55E" stroke-width="3"/>' : ''}
  <g transform="translate(${60 - 60 * scale + 4} ${60 - 60 * scale - 3}) scale(${scale})">${inner}</g>
</svg>`;
const files = {
  'icon.png': [svg(parrot()), 1024],
  'splash-icon.png': [svg(parrot(), { bg: null }), 512],
  'android-icon-foreground.png': [svg(parrot(), { bg: null, ring: false, scale: 0.6 }), 1024],
  'android-icon-monochrome.png': [svg(mono, { bg: null, ring: false, scale: 0.6 }), 1024],
  'favicon.png': [svg(parrot()), 64],
};
for (const [name, [s, size]] of Object.entries(files)) {
  const png = new Resvg(s, { fitTo: { mode: 'width', value: size }, background: 'rgba(0,0,0,0)' }).render().asPng();
  fs.writeFileSync(path.join(__dirname, '../assets', name), png);
  console.log(name, png.length);
}
