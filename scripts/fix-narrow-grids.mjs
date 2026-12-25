/**
 * fix-narrow-grids.mjs — makes wide auto-fit grids safe on very small phones (320 px).
 * `minmax(280px,1fr)` forces a 280 px column even when the content box is only ~250 px wide
 * (320 px screen minus paddings), which pushes the page sideways. `minmax(min(280px,100%),1fr)`
 * keeps the same layout on wide screens and shrinks the column to the box on narrow ones.
 * Applies to every column floor >= 160 px in public pages, public CSS/JS and the generator scripts.
 * Idempotent.  node scripts/fix-narrow-grids.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const RE = /minmax\((\s*)(\d{3})px(\s*),(\s*)1fr\)/g;
const EXT = /\.(html|css|js|mjs|cjs|py)$/;
const SKIP = /[\\/](node_modules|vendor|\.git)[\\/]|\.min\.js$|profeps-auth\.js$/;
let files = 0, hits = 0;
function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (SKIP.test(p + (e.isDirectory() ? path.sep : ''))) continue;
    if (e.isDirectory()) walk(p);
    else if (EXT.test(e.name) && p !== fileURLToPath(import.meta.url)) {
      const src = fs.readFileSync(p, 'utf8');
      let n = 0;
      const out = src.replace(RE, (m, a, px, b, c) => (+px >= 160 ? (n++, `minmax(${a}min(${px}px,100%)${b},${c}1fr)`) : m));
      if (n) { fs.writeFileSync(p, out); files++; hits += n; }
    }
  }
}
for (const d of ['public', 'scripts', 'src']) if (fs.existsSync(path.join(ROOT, d))) walk(path.join(ROOT, d));
console.log(`fix-narrow-grids: ${hits} grid(s) in ${files} file(s)`);
