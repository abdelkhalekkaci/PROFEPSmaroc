/**
 * Nombre de pages d'un PDF sans dépendance : lit /Count du nœud /Pages racine,
 * y compris dans les flux d'objets compressés (FlateDecode).
 */
import fs from 'node:fs';
import zlib from 'node:zlib';

export function pdfPages(file) {
  const buf = fs.readFileSync(file);
  const texts = [buf.toString('latin1')];
  const raw = texts[0];
  const re = /stream\r?\n/g;
  let m;
  while ((m = re.exec(raw))) {
    const start = m.index + m[0].length;
    const end = raw.indexOf('endstream', start);
    if (end < 0) break;
    try { texts.push(zlib.inflateSync(buf.subarray(start, end)).toString('latin1')); } catch { /* flux non compressé ou image */ }
    re.lastIndex = end;
  }
  let max = 0;
  for (const t of texts) {
    for (const c of t.matchAll(/\/Type\s*\/Pages\b[^>]*?\/Count\s+(\d+)|\/Count\s+(\d+)[^>]*?\/Type\s*\/Pages\b/g)) max = Math.max(max, Number(c[1] || c[2]));
  }
  return max || null;
}
