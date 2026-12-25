/**
 * calc-classes-inject.mjs — wires saved classes + official Massar export into the note calculator (2026-12-25). Idempotent.
 * Adds before </body> of calculateur-note-eps-maroc.html:
 *   /assets/profeps-massar.js (read/fill Massar export_notesCC files) and /assets/profeps-calc-classes.js (UI + export flow).
 *   node scripts/calc-classes-inject.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FILE = path.join(ROOT, 'public/calculateur-note-eps-maroc.html');
const V = '2026122502';
const TAGS = `<!-- PEPS_CALC_CLASSES --><script src="/assets/profeps-massar.js?v=${V}" defer></script><script src="/assets/profeps-calc-classes.js?v=${V}" defer></script><!-- /PEPS_CALC_CLASSES -->`;

let h = fs.readFileSync(FILE, 'utf8');
if (h.includes('PEPS_CALC_CLASSES')) {
  h = h.replace(/<!-- PEPS_CALC_CLASSES -->[\s\S]*?<!-- \/PEPS_CALC_CLASSES -->/, () => TAGS);
} else {
  const b = h.lastIndexOf('</body>');
  if (b < 0) throw new Error('no </body>');
  h = h.slice(0, b) + '  ' + TAGS + '\n' + h.slice(b);
}
fs.writeFileSync(FILE, h);
console.log('calculator wired');
