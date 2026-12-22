// Supprime des 13 pages APS les grilles sommatives par niveau (1AC → 2e Bac) et les anciennes grilles
// collège / lycée : elles répètent le calculateur (/calculateur-note-eps-maroc.html), qui contient les grilles
// d'évaluation de toutes les APS. Les fiches propres à chaque APS (observation, feuille de match, élève dispensé)
// sont conservées. Remplace les générateurs grilles-par-niveau.mjs et grilles-niveaux-individuels.mjs. Idempotent.
import fs from 'node:fs';

const TEAM = ['aps-handball-eps-maroc.html', 'aps-basketball-eps-maroc.html', 'aps-football-eps-maroc.html', 'aps-volleyball-eps-maroc.html'];
const B = ['aps-course-duree-demi-fond-eps-maroc.html', 'aps-course-vitesse-relais-eps-maroc.html', 'aps-gymnastique-sol-eps-maroc.html'];
const C = ['aps-lancer-poids-eps-maroc.html', 'aps-saut-hauteur-fosbury-eps-maroc.html', 'aps-saut-longueur-triple-saut-eps-maroc.html'];
const D = ['aps-course-haies-eps-maroc.html', 'aps-badminton-tennis-table-eps-maroc.html', 'aps-rugby-scolaire-tag-eps-maroc.html'];

const cut = (s, a, b) => s.slice(0, a) + s.slice(b);

for (const file of [...TEAM, ...B, ...C, ...D]) {
  const p = 'public/' + file;
  let s = fs.readFileSync(p, 'utf8');
  const before = s.length;
  // variantes par niveau + boutons (générées) + anciens boutons collège / lycée
  s = s.replace(/\/\*NIVEAUX_START\*\/[\s\S]*?\/\*NIVEAUX_END\*\/\s*/, '');
  s = s.replace(/(?:\/\*NIV_START\*\/|<!-- NIV_START -->)[\s\S]*?(?:\/\*NIV_END\*\/|<!-- NIV_END -->)\s*/, '');
  s = s.replace(/<!-- NIVEAUX?_BTN_START -->[\s\S]*?<!-- NIVEAUX?_BTN_END -->\s*<!--NIVEAUX?_OLD [\s\S]*? NIVEAUX?_OLD-->\s*/, '');
  s = s.replace(/<!-- NIV_BTN_START -->[\s\S]*?<!-- NIV_BTN_END -->\s*<!--NIV_OLD [\s\S]*? NIV_OLD-->\s*/, '');
  if (TEAM.includes(file)) {
    for (const key of ['college', 'lycee']) {
      s = s.replace(new RegExp(`"${key}": '(?:[^'\\\\]|\\\\.)*'(?:\\s*\\+\\s*'(?:[^'\\\\]|\\\\.)*')*,?\\s*`), '');
    }
  } else if (B.includes(file)) {
    const a = s.indexOf('"G2": {'), c = s.indexOf('"G4": {');
    if (a > 0 && c > a) s = cut(s, a, c);
  } else if (C.includes(file)) {
    const a = s.indexOf('} else if (g === "college") {');
    const c = a > 0 ? s.indexOf('} else {', s.indexOf('} else if (g === "lycee") {')) : -1;
    if (a > 0 && c > a) s = cut(s, a, c);
  } else {
    const a = s.indexOf('<template data-niv-base>');
    if (a > 0) { const e = s.indexOf('</template>', a); s = cut(s, a, s.indexOf('\n', e) + 1); }
  }
  if (/NIVEAUX?_(START|OLD|BTN)|NIV_(START|OLD|BTN)|data-niv-base/.test(s)) throw new Error(file + ' : marqueurs restants');
  fs.writeFileSync(p, s);
  console.log(file, before - s.length, 'caractères retirés');
}

// ---------- textes du volet : il reste 2 fiches (observation / feuille de match + élève dispensé) ----------
const NOTE = 'Les grilles d’évaluation sommative de chaque niveau (1AC à 2e Bac) sont dans le calculateur de notes.';
const TXT = [
  [/4\. Grille Élève Dispensé/g, '2. Grille Élève Dispensé'],
  [/Grille 4 · Élève Dispensé/g, 'Grille 2 · Élève Dispensé'],
  [/ &amp; 4 Grilles d'Évaluation Sommative \(\/20\)<\/h2>/, ' &amp; Grille Élève Dispensé (/20)</h2>'],
  [/ &amp; 4 Grilles d'Évaluation \(\/20\)<\/h2>/, ' &amp; Grille Élève Dispensé (/20)</h2>'],
  [/ &amp; 4 Grilles \(\/20\)<\/h2>/, ' &amp; Grille Élève Dispensé (/20)</h2>'],
  [/ &amp; Grilles de Régularité \(\/20\)<\/h2>/, ' &amp; Grille de Régularité (/20)</h2>'],
  [/ &amp; Grilles d'Évaluation \(\/20\)<\/h2>/, ' &amp; Grilles d’Observation (/20)</h2>'],
  [/Fiche Projet d'Enchaînement &amp; Grilles Officielles d'Évaluation \(\/20 — Collège OP 2009 &amp; Lycée OP 2007\)/, 'Fiche Projet d’Enchaînement &amp; Grille Élève Dispensé (/20)'],
  [/Grilles Officielles d'Observation &amp; d'Évaluation Sommative /, 'Fiche d’Observation &amp; Grille Élève Dispensé — '],
  [/Sélectionnez l'une des 4 grilles( prêtes à l'emploi)? ci-dessous pour la visualiser au format A4 officiel et la télécharger en Word \(\.doc\) ou PDF\./, `Sélectionnez l’une des 2 fiches ci-dessous pour la visualiser au format A4 et la télécharger en Word (.doc) ou PDF. ${NOTE}`],
  [/, Collège OP 2009, Lycée\/Bac OP 2007 ou Élève Dispensé/, ' ou Élève Dispensé'],
  [/(Sélectionnez la grille d'évaluation souhaitée \([^)]*\) pour la visualiser en format A4 et la télécharger en <strong>Word \(\.doc\)<\/strong> ou <strong>PDF A4<\/strong>\.)<\/p>/, `$1 ${NOTE}</p>`],
  [/Grilles officielles conformes aux Orientations Pédagogiques <strong>OP 2009 \(collège\)<\/strong> et <strong>OP 2007 \(lycée\)<\/strong>, avec le barème de chaque niveau \(performance \+ processus \+ comportemental \+ conceptuel\) pour le Badminton et le Tennis de Table, exportables/, `Feuille de match et grille de l’élève dispensé pour le Badminton et le Tennis de Table, exportables`],
  [/Feuille de match 5c5\/7c7 et grilles officielles conformes aux <strong>OP 2009 \(collège\)<\/strong> et <strong>OP 2007 \(lycée\)<\/strong>, avec le barème de chaque niveau \(performance \+ processus \+ comportemental \+ conceptuel\) exportables/, 'Feuille de match 5c5/7c7 et grille de l’élève dispensé, exportables'],
  [/barèmes chiffrés Collège\/Lycée \(G &amp; F\) et grilles d'évaluation sommative exportables/, 'barèmes chiffrés Collège/Lycée (G &amp; F) et grille de l’élève dispensé, exportables'],
  [/(exportables en <strong>Word \(\.doc\)<\/strong> et <strong>PDF A4<\/strong>\.)<\/p>/, `$1 ${NOTE}</p>`],
  [/(Prêtes à imprimer en A4 ou télécharger en Word\.)<\/p>/, `$1 ${NOTE}</p>`],
];
for (const file of [...TEAM, ...B, ...C, ...D]) {
  const p = 'public/' + file;
  let s = fs.readFileSync(p, 'utf8');
  let n = 0;
  for (const [re, to] of TXT) s = s.replace(re, (...a) => { n++; return a[0].replace(new RegExp(re.source), to); });
  // la note ne doit figurer qu'une fois par page
  const parts = s.split(NOTE);
  if (parts.length > 2) s = parts[0] + NOTE + parts.slice(1).join('');
  fs.writeFileSync(p, s);
  console.log(file, n, 'textes');
}
