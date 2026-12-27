// Studio des cycles (lancer du poids, saut en hauteur, saut en longueur) : champ « ponderation » de chaque niveau
// et aperçu statique (1AC) alignés sur le barème officiel par niveau. Idempotent.
import fs from 'node:fs';
const B = { '1AC': [6, 8, 3], '2AC': [6, 7, 4], '3AC': [6, 6, 5], TC: [6, 6, 5], '1BAC': [7, 6, 4], '2BAC': [7, 7, 3] }; // athlétisme : 1re Bac performance 7 + processus 6 (2026-12-27)
const txt = (k) => { const [p, r, c] = B[k]; return `Motricité : ${p + r} pts (${p} Produit + ${r} Processus) · Connaissances : 3 pts · Comportement & rôles sociaux : ${c} pts (/20)`; };
for (const f of ['aps-lancer-poids-eps-maroc.html', 'aps-saut-hauteur-fosbury-eps-maroc.html', 'aps-saut-longueur-triple-saut-eps-maroc.html']) {
  const p = 'public/' + f;
  let s = fs.readFileSync(p, 'utf8'), n = 0;
  s = s.replace(/("(1AC|2AC|3AC|TC|1BAC|2BAC)": \{[^{}]*?ponderation: ")[^"]*"/g, (m, a, k) => { n++; return a + txt(k) + '"'; });
  s = s.replace(/(Pondération Évaluation<\/th><td colspan="3"><strong>)(?!' \+)[^<]*/, (m, a) => { n++; return a + txt('1AC'); });
  if (n !== 7) throw new Error(f + ' : ' + n + ' remplacements (7 attendus)');
  fs.writeFileSync(p, s);
  console.log('✔', f, n);
}
