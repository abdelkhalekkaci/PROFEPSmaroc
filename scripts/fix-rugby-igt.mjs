// Rugby (aps-rugby-scolaire-tag-eps-maroc.html), volet 2 :
//  - calculateur d'indice de gagne-terrain (IGT) : barème par niveau (performance individuelle / processus
//    collectif : 1AC 6+8, 2AC 6+7, 3AC 6+6, TC 6+6, 1re Bac 6+7, 2e Bac 7+7) au lieu de 7+5 au collège et 8+6 au lycée ;
//    affichage « Performance x / y + Processus x / y » au lieu d'une projection sur 20 ;
//  - le tableau de marque embarqué est retiré (la page table-de-marque-rugby-scolaire-eps.html le garde) :
//    le calculateur IGT prend toute la largeur. Les outils de match sont ajoutés par scripts/silo-hub.mjs.
// Idempotent. Usage : node scripts/fix-rugby-igt.mjs
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const F = path.join(ROOT, 'public', 'aps-rugby-scolaire-tag-eps-maroc.html');
let h = fs.readFileSync(F, 'utf8').replace(/\r\n/g, '\n');

function R(from, to, who, done) {
  if (typeof from === 'string') {
    if (h.includes(from)) { h = h.split(from).join(to); return; }
    if (!h.includes(to)) throw new Error('absent : ' + who);
    return;
  }
  if (from.test(h)) { h = h.replace(from, to); return; }
  if (!h.includes(done)) throw new Error('absent : ' + who);
}

// 1. Barème du calculateur IGT
R(`        const isCollege = (grade === "1AC" || grade === "2AC" || grade === "3AC");
        const maxMoteur = isCollege ? 12 : 14;
        const maxIndiv = isCollege ? 7 : 8;
        const maxColl = isCollege ? 5 : 6;`,
`        // Barème officiel : performance individuelle + processus collectif, selon le niveau
        const BAREME_RG = { "1AC": [6, 8], "2AC": [6, 7], "3AC": [6, 6], "TC": [6, 6], "1BAC": [6, 7], "2BAC": [7, 7] };
        const maxIndiv = (BAREME_RG[grade] || [6, 6])[0];
        const maxColl = (BAREME_RG[grade] || [6, 6])[1];
        const maxMoteur = maxIndiv + maxColl;`, 'barème');
R('        // Note collective (sur 5 au Collège / sur 6 au Lycée)', '        // Note du processus collectif (6 à 8 points selon le niveau)', 'commentaire');
R('        const equiv20 = Math.min(20, Math.round((totalMoteur / maxMoteur) * 20 * 2) / 2);\n', '', 'equiv20');
R('Indiv ${noteIndiv} + Coll ${noteColl} (≈ ${equiv20}/20)', 'Performance ${noteIndiv} / ${maxIndiv} + Processus ${noteColl} / ${maxColl}', 'affichage');
R('Indiv 8 + Coll 6 (≈ 20/20)', 'Performance 7 / 7 + Processus 7 / 7', 'aperçu');
R('Note Motrice (2BAC)', 'Note motrice (2BAC)', 'aperçu titre');

// 2. Tableau de marque embarqué retiré, calculateur en pleine largeur
const a = h.indexOf('<!-- OUTIL 2 : SIMULATEUR DE SCORE WORLD RUGBY');
if (a >= 0) {
  const sec = h.indexOf('\n        </section>', a);
  // fin du bloc « content-card » de l'outil 2 : dernière ligne « </div> » à 16 espaces avant la fermeture de la grille
  const end = h.lastIndexOf('\n                </div>', h.lastIndexOf('\n            </div>', sec));
  if (end < a) throw new Error('fin de l’outil 2 introuvable');
  h = h.slice(0, h.lastIndexOf('\n', a)) + h.slice(end + '\n                </div>'.length);
}
if (!h.includes('<div class="rg-igt-wrap">')) R(/(<section id="volet-calculateur-rugby"[^>]*>[\s\S]*?)<div class="grid-2">/, '$1<div class="rg-igt-wrap">', 'grille', '<div class="rg-igt-wrap">');

// 3. En-tête du volet
R(/<h2>🧮 Volet 2 : Calculateur d'Indice de Gagne-Terrain \(IGT\) &amp; Simulateur d'Arbitrage World Rugby \/ Compteur des 6 Tags<\/h2>/,
  '<h2>🧮 Volet 2 : Calculateur d’indice de gagne-terrain (IGT) et note motrice</h2>', 'h2', 'note motrice</h2>');
R(/(<p class="section-subtitle">)Deux outils interactifs de terrain :[^<]*<strong>1\) Calculateur[\s\S]*?<\/p>/,
  '$1Saisissez les possessions, les franchissements et les essais de l’équipe : le calculateur donne l’<strong>indice de gagne-terrain</strong>, l’efficacité offensive et la note motrice du niveau choisi (performance individuelle + processus collectif). Pour arbitrer un match, utilisez la table de marque en ligne.</p>', 'sous-titre', 'utilisez la table de marque en ligne.</p>');
R('<h3>📈 1. Calculateur d\'Indice de Gagne-Terrain (IGT), Continuité &amp; Note (/20)</h3>', '<h3>📈 Calculateur d’indice de gagne-terrain (IGT) et de continuité</h3>', 'h3');

fs.writeFileSync(F, h);
console.log('✔ aps-rugby-scolaire-tag-eps-maroc.html');

// 4. Même calculateur IGT sur la page table de marque : même barème
{
  const T = path.join(ROOT, 'public', 'table-de-marque-rugby-scolaire-eps.html');
  let t = fs.readFileSync(T, 'utf8').replace(/\r\n/g, '\n');
  const OLD = `        var isCollege = (grade === "1AC" || grade === "2AC" || grade === "3AC");
        var maxMoteur = isCollege ? 12 : 14;
        var maxIndiv = isCollege ? 7 : 8;
        var maxColl = isCollege ? 5 : 6;`;
  const NEW = `        // Barème officiel : performance individuelle + processus collectif, selon le niveau
        var BAREME_RG = { "1AC": [6, 8], "2AC": [6, 7], "3AC": [6, 6], "TC": [6, 6], "1BAC": [6, 7], "2BAC": [7, 7] };
        var maxIndiv = (BAREME_RG[grade] || [6, 6])[0];
        var maxColl = (BAREME_RG[grade] || [6, 6])[1];
        var maxMoteur = maxIndiv + maxColl;`;
  const pairs = [
    [OLD, NEW],
    ['        var equiv20 = Math.min(20, Math.round((totalMoteur / maxMoteur) * 20 * 2) / 2);\n', ''],
    [`Indiv ' + noteIndiv + ' + Coll ' + noteColl + ' (≈ ' + equiv20 + '/20)</div>'`, `Performance ' + noteIndiv + ' / ' + maxIndiv + ' + Processus ' + noteColl + ' / ' + maxColl + '</div>'`],
  ];
  for (const [from, to] of pairs) {
    if (t.includes(from)) t = t.split(from).join(to);
    else if (to && !t.includes(to)) throw new Error('table de marque : absent ' + from.slice(0, 50));
  }
  fs.writeFileSync(T, t);
  console.log('✔ table-de-marque-rugby-scolaire-eps.html');
}
