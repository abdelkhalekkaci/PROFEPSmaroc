// Mise en conformité des articles arabes « Législation » avec les textes officiels :
// décret 2.24.140 (statut particulier, BO 7277 du 26 février 2024, p. 1366-1386) et décret 2.25.539
// (heures supplémentaires, septembre 2025, modifiant le décret 2.05.1012).
// Chaque correction = [ancien, nouveau]. Idempotent : une paire déjà appliquée est ignorée.
// Usage : node scripts/fix-legislation-ar.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import FIXES_AR from './legislation-ar/index.mjs';
import FIXES_FR from './legislation-fr/index.mjs';
const FIXES = { ...FIXES_AR, ...FIXES_FR };

const PUB = path.join(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), 'public');
let errors = 0;
for (const [file, pairs] of Object.entries(FIXES)) {
  const fp = path.join(PUB, file);
  let s = fs.readFileSync(fp, 'utf8').replace(/\r\n/g, '\n');
  let n = 0;
  for (const [from, to] of pairs) {
    // Une insertion (to contient from) est déjà faite si to est présent : ne pas la répéter.
    if (to && to.includes(from) && s.includes(to)) continue;
    if (s.includes(from)) { s = s.split(from).join(to); n++; }
    else if (to && !s.includes(to)) { console.error(`✖ ${file} : introuvable « ${from.slice(0, 80)} »`); errors++; }
  }
  fs.writeFileSync(fp, s);
  console.log(`✔ ${file} (${n} corrections appliquées)`);
}
if (errors) process.exit(1);
