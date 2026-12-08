// One-off migration (2026-12-08) to the « Burgundy & Cream » identity: palette, square corners, Josefin Sans titles.
// Run once from the repo root: node tools/retoken-2026-12.cjs  (sources are backed up in ../backups/2026-12-08_before_redesign)
const fs = require('fs');
const path = require('path');
const R = path.join(__dirname, '..', '..');
const FILES = ['orvya-redesign-preview.html', 'orvya-theme/src/orvya.css', 'orvya-theme/src/orvya.js', 'orvya-theme/src/shell.js', 'orvya-theme/src/legal.js', 'head-code/headcode_source.html'];
const HEX = {
  '630000': '30050E', '810100': '4D0C12', '4A0000': '4D0C12', '420303': '30050E', '310202': '23030A', '350202': '23030A',
  '2E0303': '30050E', '5C0303': '30050E', '4E0202': '30050E', '6B0404': '4D0C12',
  'FFFCEF': 'FFFFFF', 'FCF6ED': 'FFFFFF', 'FBF7EE': 'FFFFFF', 'F5EFE4': 'F6F3E4', 'FAF4E4': 'F6F3E4', 'F6F0E6': 'F6F3E4',
  'F5EEDB': 'F6F3E4', 'EDE3D4': 'ECE6D2', 'EFE8DB': 'ECE6D2', '1D1D1B': '1E100F'
};
const RGB = { '99,0,0': '48,5,14', '29,29,27': '30,16,15', '46,3,3': '48,5,14', '255,252,239': '255,255,255', '251,247,238': '255,255,255', '245,239,228': '246,243,228', '246,240,230': '246,243,228' };
for (const f of FILES) {
  const p = path.join(R, f);
  let s = fs.readFileSync(p, 'utf8');
  const before = s;
  s = s.replace(/#([0-9A-Fa-f]{6})\b/g, (m, h) => HEX[h.toUpperCase()] ? '#' + HEX[h.toUpperCase()] : m);
  s = s.replace(/%23([0-9A-Fa-f]{6})/g, (m, h) => HEX[h.toUpperCase()] ? '%23' + HEX[h.toUpperCase()] : m);
  s = s.replace(/rgba?\((\d+),\s*(\d+),\s*(\d+)/g, (m, a, b, c) => { const k = `${a},${b},${c}`; return RGB[k] ? m.replace(/\(.*/, '(' + RGB[k]) : m; });
  // square geometry: every radius in px / rem / var(--rayon*) becomes 0 ; circles (50%) stay (badges, swatches, radio)
  s = s.replace(/(border-radius:\s*)([^;}"'`!<>]+)/g, (m, k, v) => /^\s*50%\s*$/.test(v) ? m : k + '0');
  s = s.replace(/--rayon(-lg)?:\s*[^;]+/g, (m, lg) => `--rayon${lg || ''}:0`);
  s = s.replace(/\brx="[\d.]+"/g, 'rx="0"');
  // titles: Josefin Sans (typography reference « Bestsellers »), body stays Jost
  s = s.replace(/family=Cormorant\+Garamond:ital,wght@[0-9,;]+/g, 'family=Josefin+Sans:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400');
  s = s.replace(/"Cormorant Garamond","Cormorant",Garamond,"Times New Roman",serif/g, '"Josefin Sans","Josefin Fallback","Century Gothic",Futura,sans-serif');
  s = s.replace(/'Cormorant Garamond','Cormorant Fallback',Georgia,serif/g, "'Josefin Sans','Josefin Fallback','Century Gothic',sans-serif");
  s = s.replace(/@font-face\{font-family:'Cormorant Fallback';src:local\('Georgia'\);[^}]*\}/g, "@font-face{font-family:'Josefin Fallback';src:local('Century Gothic'),local('Arial');size-adjust:96%;ascent-override:75%;descent-override:25%;line-gap-override:0%}");
  if (s !== before) { fs.writeFileSync(p, s); console.log('updated', f); } else console.log('unchanged', f);
}
