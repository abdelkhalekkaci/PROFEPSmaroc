// Mini-calculateurs des pages silo qui appliquaient « 12 au collège / 14 au lycée » :
//  - course de haies (aps-course-haies-eps-maroc.html) : performance 6/7 + technique 6/7 ;
//  - badminton et tennis de table (aps-badminton-tennis-table-eps-maroc.html, table-de-marque-badminton-eps.html).
// Ils suivent maintenant le barème de chaque niveau (performance + processus) :
// 1AC 6+8 · 2AC 6+7 · 3AC 6+6 · TC 6+6 · 1re Bac 6+7 · 2e Bac 7+7, et affichent
// « Performance x / y + Processus x / y » au lieu d'une projection sur 20.
// Badminton : performance = résultat en poule ; processus = service + efficacité tactique (zones bonus).
// Idempotent. Usage : node scripts/fix-mini-calculateurs.mjs
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const BAR = '{ "1AC": [6, 8], "2AC": [6, 7], "3AC": [6, 6], "TC": [6, 6], "1BAC": [6, 7], "2BAC": [7, 7] }';

function patch(file, pairs) {
  const F = path.join(ROOT, 'public', file);
  let h = fs.readFileSync(F, 'utf8').replace(/\r\n/g, '\n');
  for (const [from, to] of pairs) {
    if (h.includes(from)) h = h.split(from).join(to);
    else if (to && !h.includes(to) && !h.includes('ATHLE_TOOL_PROMO_START')) throw new Error(`${file} : absent ${from.slice(0, 70)}`);
  }
  fs.writeFileSync(F, h);
  console.log('✔', file);
}

// Course de haies
patch('aps-course-haies-eps-maroc.html', [
  [`        const maxPerfPts = isCollege ? 6 : 7;
        const maxTechPts = isCollege ? 6 : 7;
        const maxMoteur = isCollege ? 12 : 14;`,
   `        // Barème officiel : performance (chrono) + processus (technique de franchissement), selon le niveau
        const BAREME_H = ${BAR};
        const maxPerfPts = (BAREME_H[grade] || [6, 6])[0];
        const maxTechPts = (BAREME_H[grade] || [6, 6])[1];
        const maxMoteur = maxPerfPts + maxTechPts;`],
  ['        const equiv20 = Math.min(20, Math.round((totalMoteur / maxMoteur) * 20 * 2) / 2);\n', ''],
  ['Perf ${notePerf} + Tech ${noteTech} (≈ ${equiv20}/20)', 'Performance ${notePerf} / ${maxPerfPts} + Processus ${noteTech} / ${maxTechPts}'],
  ['Perf 6 + Tech 6.5 (≈ 18/20)', 'Performance 6 / 7 + Processus 6.5 / 7'],
]);

// Badminton et tennis de table : page silo
patch('aps-badminton-tennis-table-eps-maroc.html', [
  [`        // Calcul de la note motrice (sur 12 au Collège OP 2009 / sur 14 au Lycée OP 2007)
        const isCollege = (grade === "1AC" || grade === "2AC" || grade === "3AC");
        const maxMoteur = isCollege ? 12 : 14;

        // Points de service (sur 3)
        const servGrade = (servOk / 10) * 3;
        // Points de poule / classement (sur 4 au collège, sur 6 au lycée)
        const pouleMax = isCollege ? 4 : 6;
        const pouleFactor = pouleRank === 1 ? 1.0 : (pouleRank === 2 ? 0.82 : (pouleRank === 3 ? 0.65 : 0.48));
        const pouleGrade = pouleMax * pouleFactor;
        // Points d'efficacité tactique zones bonus (sur 5)
        const bonusFactor = Math.min(1.0, (bonusHits / 6) * 0.7 + (tacticalRuptureRatio / 100) * 0.3);
        const tactGrade = 5 * Math.max(0.35, bonusFactor);

        const noteMotrice = Math.min(maxMoteur, Math.round((servGrade + pouleGrade + tactGrade) * 2) / 2);
        const noteSur20Estimee = Math.min(20, Math.round(( (noteMotrice / maxMoteur) * 20 ) * 2) / 2);`,
   `        // Barème officiel du niveau : performance (résultat en poule) + processus (service + efficacité tactique)
        const BAREME_RQ = ${BAR};
        const maxPerf = (BAREME_RQ[grade] || [6, 6])[0];
        const maxProc = (BAREME_RQ[grade] || [6, 6])[1];
        const maxMoteur = maxPerf + maxProc;
        const pouleFactor = pouleRank === 1 ? 1.0 : (pouleRank === 2 ? 0.82 : (pouleRank === 3 ? 0.65 : 0.48));
        const notePerf = Math.round(maxPerf * pouleFactor * 2) / 2;
        // Service (3 parts) + zones bonus (5 parts), ramenés au processus du niveau
        const bonusFactor = Math.min(1.0, (bonusHits / 6) * 0.7 + (tacticalRuptureRatio / 100) * 0.3);
        const procFactor = ((servOk / 10) * 3 + 5 * Math.max(0.35, bonusFactor)) / 8;
        const noteProc = Math.min(maxProc, Math.round(maxProc * procFactor * 2) / 2);
        const noteMotrice = notePerf + noteProc;`],
  ['Équivalent : ${noteSur20Estimee.toFixed(1)} / 20', 'Performance ${notePerf} / ${maxPerf} + Processus ${noteProc} / ${maxProc}'],
  ['Équivalent : 17.0 / 20', 'Performance 7 / 7 + Processus 6 / 7'],
]);

// Badminton et tennis de table : page table de marque
patch('table-de-marque-badminton-eps.html', [
  [`        var isCollege = (grade === "1AC" || grade === "2AC" || grade === "3AC");
        var maxMoteur = isCollege ? 12 : 14;
        var servGrade = (servOk / 10) * 3;
        var pouleMax = isCollege ? 4 : 6;
        var pouleFactor = pouleRank === 1 ? 1.0 : (pouleRank === 2 ? 0.82 : (pouleRank === 3 ? 0.65 : 0.48));
        var pouleGrade = pouleMax * pouleFactor;
        var bonusFactor = Math.min(1.0, (bonusHits / 6) * 0.7 + (tacticalRuptureRatio / 100) * 0.3);
        var tactGrade = 5 * Math.max(0.35, bonusFactor);

        var noteMotrice = Math.min(maxMoteur, Math.round((servGrade + pouleGrade + tactGrade) * 2) / 2);
        var noteSur20Estimee = Math.min(20, Math.round(((noteMotrice / maxMoteur) * 20) * 2) / 2);`,
   `        // Barème officiel du niveau : performance (résultat en poule) + processus (service + efficacité tactique)
        var BAREME_RQ = ${BAR};
        var maxPerf = (BAREME_RQ[grade] || [6, 6])[0];
        var maxProc = (BAREME_RQ[grade] || [6, 6])[1];
        var maxMoteur = maxPerf + maxProc;
        var pouleFactor = pouleRank === 1 ? 1.0 : (pouleRank === 2 ? 0.82 : (pouleRank === 3 ? 0.65 : 0.48));
        var notePerf = Math.round(maxPerf * pouleFactor * 2) / 2;
        var bonusFactor = Math.min(1.0, (bonusHits / 6) * 0.7 + (tacticalRuptureRatio / 100) * 0.3);
        var procFactor = ((servOk / 10) * 3 + 5 * Math.max(0.35, bonusFactor)) / 8;
        var noteProc = Math.min(maxProc, Math.round(maxProc * procFactor * 2) / 2);
        var noteMotrice = notePerf + noteProc;`],
  [`≈ ' + noteSur20Estimee.toFixed(1) + ' / 20</div>'`, `Perf. ' + notePerf + ' / ' + maxPerf + ' + Proc. ' + noteProc + ' / ' + maxProc + '</div>'`],
]);
