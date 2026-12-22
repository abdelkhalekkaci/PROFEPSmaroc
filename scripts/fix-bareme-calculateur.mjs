// Aligne le calculateur sur le barème officiel (OP 2007 / 2009). Idempotent.
// Athlétisme 1re Bac : 6 perf + 7 processus (13).
// Gymnastique lycée (OP 2007) : difficultés 7 + composition 2 (4 familles) + exécution, à tous les niveaux :
//   TC 7 + 2 + 3 = 12 · 1re Bac 7 + 2 + 4 = 13 · 2e Bac 7 + 2 + 5 = 14
//   (motricité 12 / 13 / 14 : comportemental 5 / 4 / 3, conceptuel 3, total 20).
// Remet aussi en place les contrats gym TC / 1re Bac qu'une version précédente de ce script avait passés à 6.
import fs from 'node:fs';
const f = 'public/calculateur-note-eps-maroc.html';
let s = fs.readFileSync(f, 'utf8');
const GYM_TC = "'TC':  { contrat: '2A + 3B + 2C', totalElements: 7, detail: '2 élém. A + 3 élém. B + 2 élém. C (2×0,5 + 3×1 + 2×1,5 = 7 pts)', diffMax: 7, compMax: 5, execMax: 3, procTotal: 12, procWeights: [1.6, 0.4, 1.5, 1.5] }";
const GYM_1B = "'1AB': { contrat: '2B + 3C + 2D', totalElements: 7, detail: '2 élém. B + 3 élém. C + 2 élém. D (2×0,5 + 3×1 + 2×1,5 = 7 pts)', diffMax: 7, compMax: 4, execMax: 4, procTotal: 13, procWeights: [1.6, 0.4, 2, 2] }";
const R = [
  // gym : retour aux contrats OP 2007 (difficultés 7)
  ["'TC':  { contrat: '2A + 3B + 2C', totalElements: 7, detail: '2 élém. A + 3 élém. B + 2 élém. C (2×0,5 + 3×0,8 + 2×1,3 = 6 pts)', diffMax: 6, compMax: 5, execMax: 4, procTotal: 12, procWeights: [1.6, 0.4, 2, 2] }", GYM_TC],
  ["'1AB': { contrat: '2B + 3C + 2D', totalElements: 7, detail: '2 élém. B + 3 élém. C + 2 élém. D (2×0,5 + 3×0,8 + 2×1,3 = 6 pts)', diffMax: 6, compMax: 4, execMax: 5, procTotal: 13, procWeights: [1.6, 0.4, 2.5, 2.5] }", GYM_1B],
  ["const execHalf = niveau === 'TC' ? 2 : 2.5;", "const execHalf = niveau === 'TC' ? 1.5 : (niveau === '1AB' ? 2 : 2.5);"],
  ["<td><strong>12 pts</strong> (6 Diff. 2A+3B+2C + 2 Comp. + 4 Exéc.)</td>", "<td><strong>12 pts</strong> (7 Diff. 2A+3B+2C + 2 Comp. + 3 Exéc.)</td>"],
  ["<td><strong>13 pts</strong> (6 Diff. 2B+3C+2D + 2 Comp. + 5 Exéc.)</td>", "<td><strong>13 pts</strong> (7 Diff. 2B+3C+2D + 2 Comp. + 4 Exéc.)</td>"],
  // athlétisme 1re Bac : 6 + 7
  ["} else if (niveau === '1AB') {\n          officialProcTotal = 13; officialPerfMax = 7; officialProcMax = 6;",
   "} else if (niveau === '1AB') {\n          officialProcTotal = 13; officialPerfMax = 6; officialProcMax = 7;"],
  ["<td><strong>13 pts</strong> (7 Perf + 6 Processus)</td>", "<td><strong>13 pts</strong> (6 Perf + 7 Processus)</td>"],
  // FAQ
  ["(6+6 dans toutes les APS : Athlétisme, Gymnastique, Sports Co/Renvoi)",
   "(6+6 en Athlétisme et Sports Co/Renvoi ; en Gymnastique, 7 difficultés + 5 composition et exécution, TC : 7 + 2 + 3)"],
  ["(6+6 en Athlétisme et Sports Co/Renvoi, 7+5 ou 6+6 en Gymnastique)",
   "(6+6 en Athlétisme et Sports Co/Renvoi ; en Gymnastique, 7 difficultés + 5 composition et exécution, TC : 7 + 2 + 3)"],
  ["(6+7 dans toutes les APS : Athlétisme, Gymnastique, Sports Co/Renvoi)",
   "(6+7 en Athlétisme et Sports Co/Renvoi ; en Gymnastique au lycée, 7 difficultés + 6 composition et exécution, 1re Bac : 7 + 2 + 4)"],
  ["(6+7 en 2AC et 1Bac Sports Co/Renvoi, 7+6 en 1Bac Athlétisme, 6+7 ou 7+6 en Gymnastique)",
   "(6+7 en Athlétisme et Sports Co/Renvoi ; en Gymnastique au lycée, 7 difficultés + 6 composition et exécution, 1re Bac : 7 + 2 + 4)"],
];
const nl = s.includes('\r\n') ? '\r\n' : '\n';
let n = 0;
for (const [a0, b0] of R) {
  const a = a0.replace(/\n/g, nl), b = b0.replace(/\n/g, nl);
  if (s.includes(a)) { s = s.split(a).join(b); n++; }
}
for (const must of [GYM_TC, GYM_1B, 'officialPerfMax = 6; officialProcMax = 7;', '(6 Perf + 7 Processus)', 'TC : 7 + 2 + 3', '1re Bac : 7 + 2 + 4'])
  if (!s.includes(must)) throw new Error('état final manquant : ' + must.slice(0, 70));
fs.writeFileSync(f, s);
console.log('remplacements:', n);
