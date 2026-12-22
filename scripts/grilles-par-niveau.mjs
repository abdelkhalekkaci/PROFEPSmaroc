// Grilles sommatives par niveau (1AC → 2e Bac) pour les pages APS de la famille « HB_GRILLES_HTML »
// (handball, basketball, football, volleyball) : la grille collège d'origine (6/6/5/3, exacte pour la 3AC)
// sert de base au collège, la grille lycée (7/7/3/3, exacte pour la 2e Bac) sert de base au lycée.
// Les points de chaque critère sont recalculés (pas de 0,5, somme exacte) selon le barème confirmé par l'auteur.
// Idempotent : clés g1AC… ajoutées entre /*NIVEAUX_START*/ et /*NIVEAUX_END*/, boutons entre <!-- NIVEAUX_BTN_START/END -->.
import fs from 'node:fs';

const LEVELS = [
  // clé, libellé, base, performance, processus, comportemental, conceptuel
  ['g1AC', '1re année collège (1AC)', 'college', 6, 8, 3, 3],
  ['g2AC', '2e année collège (2AC)', 'college', 6, 7, 4, 3],
  ['g3AC', '3e année collège (3AC)', 'college', 6, 6, 5, 3],
  ['gTC', 'Tronc commun (TC)', 'lycee', 6, 6, 5, 3],
  ['g1BAC', '1re année du baccalauréat', 'lycee', 6, 7, 4, 3],
  ['g2BAC', '2e année du baccalauréat', 'lycee', 7, 7, 3, 3],
];
const SHORT = { g1AC: '1AC', g2AC: '2AC', g3AC: '3AC', gTC: 'TC', g1BAC: '1re Bac', g2BAC: '2e Bac' };

const fr = (x) => String(Math.round(x * 100) / 100).replace('.', ',');
const num = (s) => parseFloat(s.replace(',', '.'));

// Répartit total en parts proportionnelles aux poids, par pas de 0,5, somme exacte (plus forts restes).
// Poids égaux → pas de 0,5 (3,5 + 3,5) ; poids inégaux → points entiers (1 + 1 + 2).
function share(weights, total) {
  const sum = weights.reduce((a, b) => a + b, 0);
  const k = weights.every((w) => w === weights[0]) ? 2 : 1;
  const raw = weights.map((w) => (w / sum) * total * k);
  const fl = raw.map(Math.floor);
  let rest = total * k - fl.reduce((a, b) => a + b, 0);
  raw.map((r, i) => [r - fl[i], i]).sort((a, b) => (b[0] - a[0]) || (weights[b[1]] - weights[a[1]])).forEach(([, i]) => { if (rest > 0) { fl[i]++; rest--; } });
  return fl.map((x) => x / k);
}
const r5 = (x) => Math.round(x * 2) / 2;

// Réécrit une ligne de composante : barème, sous-critères « (N pt[s]) », échelle « a à b pts », « 0 à N points ».
function rescaleRow(row, oldMax, newMax) {
  if (oldMax === newMax) return row;
  const f = newMax / oldMax;
  // sous-critères
  const subs = [...row.matchAll(/\((\d+(?:,\d+)?) pts?\)/g)].map((m) => num(m[1]));
  if (subs.length) {
    const parts = share(subs, newMax);
    let k = 0;
    row = row.replace(/\((\d+(?:,\d+)?) pts?\)/g, () => { const v = parts[k++]; return `(${fr(v)} pt${v >= 2 ? 's' : ''})`; });
  }
  // échelles « a à b pts » et « 0 à N points »
  let prev = -Infinity;
  row = row.replace(/(\d+(?:,\d+)?) à (\d+(?:,\d+)?) (pts|points)/g, (m, a, b, u) => {
    const lo = num(a) === 0 ? 0 : Math.max(r5(num(a) * f), prev + 0.5);
    const hi = Math.max(lo, Math.min(newMax, r5(num(b) * f)));
    prev = hi;
    return lo === hi ? `${fr(hi)} ${u}` : `${fr(lo)} à ${fr(hi)} ${u}`;
  });
  row = row.replace(/Barème progressif de 0 à \d+ points/, `Barème progressif de 0 à ${newMax} points`);
  // barème « 0N Points »
  row = row.replace(/<strong>0?\d+ Points<\/strong>/, `<strong>${String(newMax).padStart(2, '0')} Points</strong>`);
  return row;
}

function buildLevel(base, isCollege, [key, label, , perf, proc, comp, conc]) {
  const old = isCollege ? { perf: 6, proc: 6, comp: 5, conc: 3 } : { perf: 7, proc: 7, comp: 3, conc: 3 };
  let h = base;
  const rows = h.split('<tr><td><strong>');
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    // Sports collectifs (décision de l'auteur) : performance = jeu individuel, processus = jeu collectif.
    // Ligne 1 (maîtrise technico-tactique individuelle) → Performance individuelle ; ligne 2 (efficacité, gain des matchs) → Processus collectif.
    if (/^\d\. Habiletés Motrices — Processus/.test(r)) rows[i] = rescaleRow(r, old.proc, perf)
      .replace(/^1\. Habiletés Motrices — Processus(?: Technico-Tactique| \(Maîtrise technique &amp; tactique individuelle\))/, '1. Performance individuelle (maîtrise technique &amp; tactique du joueur)');
    else if (/^\d\. Habiletés Motrices — Produit/.test(r)) rows[i] = rescaleRow(r, old.perf, proc)
      .replace(/^2\. Habiletés Motrices — Produit \([^)]*\)/, '2. Processus collectif (organisation et efficacité de l’équipe)')
      .replace("Indice d'efficacité individuelle (", 'Indice de contribution au jeu collectif (')
      .replace('Efficacité individuelle (', 'Contribution au jeu collectif (');
    else if (/^\d\. Connaissances Comportementales/.test(r)) rows[i] = rescaleRow(r, old.comp, comp);
    else if (/^\d\. Connaissances Conceptuelles/.test(r)) rows[i] = rescaleRow(r, old.conc, conc);
  }
  h = rows.join('<tr><td><strong>');
  h = h.replace(/\(\/1[24] pts moteurs\)/g, `(/${perf + proc} pts moteurs)`);
  h = h.replace(/Barème OP 200[79]/, `Barème ${SHORT[key]}`);
  h = h.replace(/(<h3>[^<]*?) — CYCLE [^<(]*\(\/20\)<\/h3>/, `$1 — ${label.toUpperCase()} (/20)</h3>`);
  h = h.replace(/(<\/h3><p>)[^<]*(<\/p>)/, `$1Barème du niveau : performance individuelle ${perf} + processus collectif ${proc} + comportemental ${comp} + conceptuel ${conc} = 20 points (OP ${isCollege ? '2009' : '2007'})$2`);
  h = h.replace(/NOTE SOMMATIVE TOTALE [^:<]*:/, `NOTE SOMMATIVE TOTALE — ${label.toUpperCase()} :`);
  return h;
}

function check(h, key) {
  // contrôle : les barèmes des 4 composantes font 20
  const pts = [...h.matchAll(/<strong>(\d+) Points<\/strong>/g)].map((m) => +m[1]);
  const tot = pts.reduce((a, b) => a + b, 0);
  if (tot !== 20) throw new Error(`${key} : total ${tot} (${pts.join('+')})`);
}

const PAGES = [
  ['aps-handball-eps-maroc.html', 'HB_GRILLES_HTML', 'selectHandballGrille'],
  ['aps-basketball-eps-maroc.html', null, null],
  ['aps-football-eps-maroc.html', null, null],
  ['aps-volleyball-eps-maroc.html', null, null],
];

for (const [file] of PAGES) {
  const p = 'public/' + file;
  let s = fs.readFileSync(p, 'utf8');
  s = s.replace(/\/\*NIVEAUX_START\*\/[\s\S]*?\/\*NIVEAUX_END\*\/\s*/, '').replace(/<!-- NIVEAUX_BTN_START -->[\s\S]*?<!-- NIVEAUX_BTN_END -->\s*<!--NIVEAUX_OLD ([\s\S]*?) NIVEAUX_OLD-->/, '$1');
  // valeurs « college » et « lycee » : chaînes JS concaténées
  const grab = (key) => {
    const m = s.match(new RegExp(`"${key}": ('(?:[^'\\\\]|\\\\.)*'(?:\\s*\\+\\s*'(?:[^'\\\\]|\\\\.)*')*)`));
    if (!m) throw new Error(file + ' : grille ' + key + ' introuvable');
    return { src: m[0], val: Function('return ' + m[1])() };
  };
  const col = grab('college');
  const lyc = grab('lycee');
  const out = LEVELS.map((L) => {
    const h = buildLevel(L[2] === 'college' ? col.val : lyc.val, L[2] === 'college', L);
    check(h, file + ' ' + L[0]);
    return `"${L[0]}": ${JSON.stringify(h)},`;
  });
  // insérer les nouvelles clés juste avant "college"
  s = s.replace(col.src, `/*NIVEAUX_START*/${out.join('\n        ')}/*NIVEAUX_END*/\n        ${col.src}`);

  // boutons : remplacer les 2 boutons collège / lycée par 6 boutons de niveau
  const btnRe = /(<button type="button" class="practice-tab" data-grille="college" onclick="(\w+)\('college', this\)">[\s\S]*?<\/button>\s*<button type="button" class="practice-tab" data-grille="lycee"[^>]*>[\s\S]*?<\/button>)/;
  const bm = s.match(btnRe);
  if (!bm) throw new Error(file + ' : boutons collège/lycée introuvables');
  const fn = bm[2];
  const btns = LEVELS.map(([k, label, , a, b, c, d]) => `<button type="button" class="practice-tab" data-grille="${k}" onclick="${fn}('${k}', this)"><strong>Grille sommative ${SHORT[k]} (/20)</strong><span>${label} : ${a} + ${b} + ${c} + ${d}</span></button>`).join('\n                        ');
  s = s.replace(btnRe, `<!-- NIVEAUX_BTN_START -->${btns}<!-- NIVEAUX_BTN_END -->\n                        <!--NIVEAUX_OLD ${bm[1]} NIVEAUX_OLD-->`);
  fs.writeFileSync(p, s);
  console.log('✔', file, '6 grilles');
}
