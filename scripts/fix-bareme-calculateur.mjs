// Aligne le calculateur sur le barème officiel (OP 2007/2009) :
// Gym TC = 6 diff + 6 processus ; Gym 1Bac = 6 + 7 ; Athlé 1Bac = 6 perf + 7 processus.
import fs from 'node:fs';
const f = 'public/calculateur-note-eps-maroc.html';
let s = fs.readFileSync(f, 'utf8');
const R = [
  ["'TC':  { contrat: '2A + 3B + 2C', totalElements: 7, detail: '2 élém. A + 3 élém. B + 2 élém. C (2×0,5 + 3×1 + 2×1,5 = 7 pts)', diffMax: 7, compMax: 5, execMax: 3, procTotal: 12, procWeights: [1.6, 0.4, 1.5, 1.5] }",
   "'TC':  { contrat: '2A + 3B + 2C', totalElements: 7, detail: '2 élém. A + 3 élém. B + 2 élém. C (2×0,5 + 3×0,8 + 2×1,3 = 6 pts)', diffMax: 6, compMax: 5, execMax: 4, procTotal: 12, procWeights: [1.6, 0.4, 2, 2] }"],
  ["'1AB': { contrat: '2B + 3C + 2D', totalElements: 7, detail: '2 élém. B + 3 élém. C + 2 élém. D (2×0,5 + 3×1 + 2×1,5 = 7 pts)', diffMax: 7, compMax: 4, execMax: 4, procTotal: 13, procWeights: [1.6, 0.4, 2, 2] }",
   "'1AB': { contrat: '2B + 3C + 2D', totalElements: 7, detail: '2 élém. B + 3 élém. C + 2 élém. D (2×0,5 + 3×0,8 + 2×1,3 = 6 pts)', diffMax: 6, compMax: 4, execMax: 5, procTotal: 13, procWeights: [1.6, 0.4, 2.5, 2.5] }"],
  ["const execHalf = niveau === 'TC' ? 1.5 : (niveau === '1AB' ? 2 : 2.5);",
   "const execHalf = niveau === 'TC' ? 2 : 2.5;"],
  ["} else if (niveau === '1AB') {\n          officialProcTotal = 13; officialPerfMax = 7; officialProcMax = 6;",
   "} else if (niveau === '1AB') {\n          officialProcTotal = 13; officialPerfMax = 6; officialProcMax = 7;"],
  ["<td><strong>12 pts</strong> (7 Diff. 2A+3B+2C + 2 Comp. + 3 Exéc.)</td>",
   "<td><strong>12 pts</strong> (6 Diff. 2A+3B+2C + 2 Comp. + 4 Exéc.)</td>"],
  ["<td><strong>13 pts</strong> (7 Perf + 6 Processus)</td>",
   "<td><strong>13 pts</strong> (6 Perf + 7 Processus)</td>"],
  ["<td><strong>13 pts</strong> (7 Diff. 2B+3C+2D + 2 Comp. + 4 Exéc.)</td>",
   "<td><strong>13 pts</strong> (6 Diff. 2B+3C+2D + 2 Comp. + 5 Exéc.)</td>"],
  ["(6+6 en Athlétisme et Sports Co/Renvoi, 7+5 ou 6+6 en Gymnastique)",
   "(6+6 dans toutes les APS : Athlétisme, Gymnastique, Sports Co/Renvoi)"],
  ["(6+7 en 2AC et 1Bac Sports Co/Renvoi, 7+6 en 1Bac Athlétisme, 6+7 ou 7+6 en Gymnastique)",
   "(6+7 dans toutes les APS : Athlétisme, Gymnastique, Sports Co/Renvoi)"],
];
let n = 0;
for (const [a, b] of R) {
  const A = a.replace(/\n/g, s.includes('\r\n') ? '\r\n' : '\n');
  const B = b.replace(/\n/g, s.includes('\r\n') ? '\r\n' : '\n');
  const c = s.split(A).length - 1;
  if (c > 0) { s = s.split(A).join(B); n += c; }
  else if (!s.includes(B)) throw new Error('introuvable: ' + a.slice(0, 80));
}
fs.writeFileSync(f, s);
console.log('remplacements:', n);
