// Grilles sommatives par niveau (1AC → 2e Bac) pour les 9 pages APS à grilles « collège / lycée » :
// course de durée, vitesse-relais, gymnastique (GRIDS_DATA), lancer du poids, saut en hauteur, saut en longueur
// (renderEvaluationGrid), haies, badminton/tennis de table, rugby (panneaux statiques).
// Chaque grille de base (collège 6/6/5/3, lycée 7/7/3/3) est déclinée en 6 grilles au barème du niveau
// (cf. scripts/lib/bareme-scale.mjs). Idempotent : variantes entre marqueurs NIV_START/NIV_END, anciens boutons
// conservés en commentaire NIV_OLD et restaurés avant chaque passage.
import fs from 'node:fs';
import { LEVELS, scaleSegment, levelLabels, share, fr } from './lib/bareme-scale.mjs';

const BASE = { college: { perf: 6, proc: 6, comp: 5 }, lycee: { perf: 7, proc: 7, comp: 3 } };

function R(t, find, repl) {
  if (typeof find === 'string' ? !t.includes(find) : !find.test(t)) throw new Error('introuvable : ' + String(find).slice(0, 90));
  if (find instanceof RegExp) find.lastIndex = 0;
  return t.replace(find, repl);
}

// Applique les segments [début, fin, composante] ou [RegExp, composante]. Composante : 'perf' | 'proc' | 'comp' | (L) => [ancien, nouveau].
function applySegments(t, segs, base, L) {
  for (const sg of segs) {
    const comp = sg[sg.length - 1];
    const [o, n] = typeof comp === 'function' ? comp(L) : [BASE[base][comp], L[comp]];
    if (sg[0] instanceof RegExp) {
      const re = sg[0];
      if (!re.test(t)) throw new Error('segment regex introuvable : ' + re);
      re.lastIndex = 0;
      t = t.replace(re, (m) => scaleSegment(m, o, n));
    } else {
      const [a, b] = sg;
      const i = t.indexOf(a);
      if (i < 0) throw new Error('segment introuvable : ' + a);
      const j = t.indexOf(b, i + a.length);
      if (j < 0) throw new Error('fin de segment introuvable : ' + b);
      t = t.slice(0, i) + scaleSegment(t.slice(i, j), o, n) + t.slice(j);
    }
  }
  return t;
}

const M = (L) => L.perf + L.proc;

// ---------- configurations ----------
const C_COMMON = {
  college: {
    segs: [['<th style="width:26%;">Niveau 1', '</thead>', 'proc'], ['<td><strong>Processus Technique', '</tr>', 'proc'], ['<td><strong>Attitudes, Sécurité', '</tr>', 'comp']],
    edits: (t, L) => {
      t = R(t, 'Pondération Officielle : 12 pts Motricité + 3 pts Connaissances + 5 pts Attitudes = /20', `Barème ${L.short} : ${M(L)} pts Motricité (${L.perf} Produit + ${L.proc} Processus) + 3 pts Connaissances + ${L.comp} pts Attitudes = /20`);
      t = R(t, 'Grille du PROCESSUS Moteur (/6 pts), des Connaissances (/3 pts) et des Attitudes/Sécurité (/5 pts)', `Grille du PROCESSUS Moteur (/${L.proc} pts), des Connaissances (/3 pts) et des Attitudes/Sécurité (/${L.comp} pts)`);
      return t;
    },
  },
  lycee: {
    segs: [['Note PRODUIT (/7', 'PROCESSUS Moteur', 'perf'], ['PROCESSUS Moteur (/7 points)', '</tbody>', 'proc']],
    edits: (t, L) => {
      t = R(t, 'Pondération Officielle : 14 pts Motricité (7 Produit + 7 Processus) + 3 pts Connaissances + 3 pts Comportement = /20', `Barème ${L.short} : ${M(L)} pts Motricité (${L.perf} Produit + ${L.proc} Processus) + 3 pts Connaissances + ${L.comp} pts Comportement = /20`);
      // la grille lycée d'origine ne détaille pas connaissances et comportement : ligne de rappel au barème du niveau
      t = R(t, /('<\/tbody>' \+\s*'<\/table>';)\s*$/, `'</tbody>' +\n                    '</table>' +\n                    '<p style="margin:0.5rem 0 0;font-size:0.82rem;"><strong>3. Connaissances conceptuelles (/3 pts)</strong> · <strong>4. Comportement &amp; rôles sociaux (/${L.comp} pts)</strong> — total ${L.short} : ${L.perf} + ${L.proc} + ${L.comp} + 3 = 20 points.</p>';`);
      return t;
    },
  },
};

const PAGES = [
  {
    file: 'aps-course-duree-demi-fond-eps-maroc.html', kind: 'B', fn: 'selectDureeGrid',
    college: {
      segs: [['Note Processus : Régularité', '</th>', 'proc'], ['<strong>1. Continuité', '</td></tr>', 'proc'], ['maîtrise de la régularité', '</p>', 'proc'], ['4. Compétences Comportementales', '</div>', 'comp']],
      edits: (t, L) => {
        t = R(t, 'Habiletés Motrices (12 pts : 6 pts Performance/% VMA + 6 pts Régularité) + Connaissances (3 pts) + Rôles Sociaux (5 pts)', `Habiletés Motrices (${M(L)} pts : ${L.perf} pts Performance/% VMA + ${L.proc} pts Régularité) + Connaissances (3 pts) + Rôles Sociaux (${L.comp} pts)`);
        return R(t, 'la note motrice sur <strong>12 points</strong>', `la note motrice sur <strong>${M(L)} points</strong>`);
      },
    },
    lycee: {
      segs: [['Note Produit Cycle (/7 pts)', '</th>', 'perf'], [/<td><strong>[\d,]+ \/ 7<\/strong><\/td>/g, 'perf'], [/\(<strong>[\d,]+ \/ 7 pts<\/strong>\)/g, 'proc'], ['Processus : Régularité Inter-Tours', '</th>', 'proc'], ['Détail Processus', '</div>', 'proc'], ['Rôles Sociaux &amp; Arbitrage (sur 3 pts)', '</div>', 'comp']],
      edits: (t, L) => {
        t = R(t, 'Produit (7 pts) + Processus/Régularité (7 pts) + Connaissances (3 pts) + Rôles (3 pts)', `Produit (${L.perf} pts) + Processus/Régularité (${L.proc} pts) + Connaissances (3 pts) + Rôles (${L.comp} pts)`);
        t = R(t, 'sur <strong>14 points</strong> additionne la <strong>Note Produit Chronométrique (sur 7 points)</strong>', `sur <strong>${M(L)} points</strong> additionne la <strong>Note Produit Chronométrique (sur ${L.perf} points)</strong>`);
        return R(t, 'Régularité Inter-Tours (sur 7 points)</strong>', `Régularité Inter-Tours (sur ${L.proc} points)</strong>`);
      },
    },
  },
  {
    file: 'aps-course-vitesse-relais-eps-maroc.html', kind: 'B', fn: 'selectSprintGrid',
    college: {
      segs: [['Critères du Processus', '</th>', 'proc'], ['<strong>1. Processus Sprint', '</td></tr>', 'proc'], ['Note Processus Biomécanique', '</strong>', 'proc'], ['4. Compétences Comportementales', '</div>', 'comp']],
      edits: (t, L) => {
        t = R(t, 'Habiletés Motrices (12 pts) + Connaissances (3 pts) + Rôles Sociaux (5 pts)', `Habiletés Motrices (${M(L)} pts : ${L.perf} performance + ${L.proc} processus) + Connaissances (3 pts) + Rôles Sociaux (${L.comp} pts)`);
        return R(t, 'sur <strong>12 points</strong>', `sur <strong>${M(L)} points</strong>`);
      },
    },
    lycee: {
      segs: [['Note Produit Cycle (/7 pts)', '</th>', 'perf'], [/<td><strong>[\d,]+ \/ 7<\/strong><\/td>/g, 'perf'], ['Processus Technique &amp; Relais (7 pts)', '</div>', 'proc'], ['Rôles Sociaux &amp; Arbitrage (3 pts)', '</div>', 'comp']],
      edits: (t, L) => {
        t = R(t, 'Produit (7 pts) + Processus/Relais (7 pts) + Connaissances (3 pts) + Rôles (3 pts)', `Produit (${L.perf} pts) + Processus/Relais (${L.proc} pts) + Connaissances (3 pts) + Rôles (${L.comp} pts)`);
        t = R(t, 'sur <strong>14 points</strong> additionne la <strong>Note Produit Chronométrique (sur 7 points)</strong>', `sur <strong>${M(L)} points</strong> additionne la <strong>Note Produit Chronométrique (sur ${L.perf} points)</strong>`);
        return R(t, 'Technique &amp; Relais (sur 7 points)</strong>', `Technique &amp; Relais (sur ${L.proc} points)</strong>`);
      },
    },
  },
  {
    file: 'aps-gymnastique-sol-eps-maroc.html', kind: 'B', fn: 'selectGymGrid',
    college: {
      segs: [["2. Note d'Exécution &amp; Composition", '</tr>', 'proc'], ['4. Compétences Comportementales', '</tr>', 'comp']],
      edits: (t, L) => {
        const [, cap] = share([2, 4], L.proc);
        t = R(t, 'Départ à 4,0 pts', `Départ à ${fr(cap)},0 pts`);
        t = R(t, 'Habiletés Motrices (12 pts) + Connaissances Conceptuelles (3 pts) + Rôles Sociaux / Parade & Jugement (5 pts)', `Habiletés Motrices (${M(L)} pts : difficulté ${L.perf} + exécution ${L.proc}) + Connaissances Conceptuelles (3 pts) + Rôles Sociaux / Parade & Jugement (${L.comp} pts)`);
        t = R(t, 'La note motrice sur <strong>12 points</strong>', `La note motrice sur <strong>${M(L)} points</strong>`);
        t = R(t, 'Composition E (sur 6 points)', `Composition E (sur ${L.proc} points)`);
        // ne garder que le contrat de difficulté du niveau
        const keep = { n1AC: '1ère AC', n2AC: '2ème AC', n3AC: '3ème AC' }[L.key];
        t = t.replace(/\s*• <strong>(1ère|2ème|3ème) AC \(Contrat[^<]*<\/strong>[^<]*(<br>)?/g, (m, w) => (m.includes(keep) ? '\n' + m.trim().replace(/<br>$/, '') : ''));
        return t;
      },
    },
    lycee: {
      segs: [["2. Note d'Exécution, Amplitude", '</tr>', 'proc'], ['4. Rôles Sociaux : Jury D/E', '</tr>', 'comp']],
      edits: (t, L) => {
        const [, cap] = share([2, 5], L.proc);
        t = R(t, 'Capital de 5,0 pts', `Capital de ${fr(cap)},0 pts`);
        t = R(t, 'Habiletés Motrices (14 pts) + Connaissances (3 pts) + Rôles Sociaux / Jury FIG (3 pts)', `Habiletés Motrices (${M(L)} pts : difficulté ${L.perf} + exécution ${L.proc}) + Connaissances (3 pts) + Rôles Sociaux / Jury FIG (${L.comp} pts)`);
        t = R(t, 'La note motrice sur <strong>14 points</strong> se décompose en <strong>Note de Difficulté D (sur 7 points)</strong>', `La note motrice sur <strong>${M(L)} points</strong> se décompose en <strong>Note de Difficulté D (sur ${L.perf} points)</strong>`);
        t = R(t, 'Composition E (sur 7 points)', `Composition E (sur ${L.proc} points)`);
        t = R(t, '1. Note de Difficulté (Jury D)<br>(sur 7 points)', `1. Note de Difficulté (Jury D)<br>(sur ${L.perf} points)`);
        t = R(t, /(1\. Note de Difficulté[\s\S]*?)<strong>\.\.\.\.\.\.\. \/ 7 pts<\/strong>/, `$1<strong>....... / ${L.perf} pts</strong>`);
        // contrats de difficulté recalibrés sur la note de difficulté du niveau
        const lines = {
          nTC: '• <strong>Tronc Commun (Contrat 3B + 2C = 6 pts) :</strong> B = 1,0 pt · C = 1,5 pt.',
          n1BAC: '• <strong>1ère Bac (Contrat 2B + 3C + 1D = 6 pts) :</strong> B = 0,75 pt · C = 1,0 pt · D = 1,5 pt.',
          n2BAC: null,
        };
        const keep = { nTC: 'Tronc Commun', n1BAC: '1ère Bac', n2BAC: '2ème Bac' }[L.key];
        t = t.replace(/\s*• <strong>(Tronc Commun|1ère Bac|2ème Bac) \(Contrat[^<]*<\/strong>[^<]*(<br>)?/g, (m, w) => (w === keep ? '\n' + (lines[L.key] || m.trim().replace(/<br>$/, '')) : ''));
        return t;
      },
    },
  },
  ...['aps-lancer-poids-eps-maroc.html', 'aps-saut-hauteur-fosbury-eps-maroc.html', 'aps-saut-longueur-triple-saut-eps-maroc.html'].map((file) => ({ file, kind: 'C', fn: 'selectEvaluationGrid', ...C_COMMON })),
  {
    file: 'aps-course-haies-eps-maroc.html', kind: 'D', fn: 'switchHaiesGridTab', ids: ['hgrid-college', 'hgrid-lycee'],
    college: {
      segs: [['B. Indice de Perte', '</tr>', 'proc'], ['3. Comportement', '</tr>', 'comp']],
      edits: (t, L) => R(t, '1. Habiletés Motrices<br>(12 points)', `1. Habiletés Motrices<br>(${M(L)} points)`),
    },
    lycee: {
      segs: [['A. Performance Chronométrique', '</tr>', 'perf'], ["B. Indice d'Obstacle", '</tr>', 'proc'], ['3. Comportement', '</tr>', 'comp']],
      edits: (t, L) => R(t, '1. Habiletés Motrices<br>(14 points)', `1. Habiletés Motrices<br>(${M(L)} points)`),
    },
  },
  {
    // sport individuel : technique (A service + B qualité) = processus ; résultat en poules (C) = performance
    file: 'aps-badminton-tennis-table-eps-maroc.html', kind: 'D', fn: 'switchGridTab', ids: ['grid-college', 'grid-lycee'],
    college: {
      segs: [
        ['A. Service réglementaire', '</tr>', (L) => [3, share([3, 5], L.proc)[0]]],
        ['B. Qualité technique', '</tr>', (L) => [5, share([3, 5], L.proc)[1]]],
        ['C. Gain des duels', '</tr>', (L) => [4, L.perf]],
        ['3. Comportement', '</tr>', 'comp'],
      ],
      edits: (t, L) => R(t, '(12 points)', `(${M(L)} points)`),
    },
    lycee: {
      segs: [['A. Efficacité Technico-Tactique', '</tr>', 'proc'], ['B. Performance en Tournoi', '</tr>', 'perf'], ["3. Comportement &amp; Rôles d'Officiel", '</tr>', 'comp']],
      edits: (t, L) => R(t, '(14 points)', `(${M(L)} points)`),
    },
  },
  {
    // sport collectif : maîtrise individuelle = performance ; efficacité collective (IGT) = processus (part la plus grande)
    file: 'aps-rugby-scolaire-tag-eps-maroc.html', kind: 'D', fn: 'switchRugbyGridTab', ids: ['rgrid-college', 'rgrid-lycee'],
    college: {
      segs: [['A. Maîtrise Individuelle', '</tr>', (L) => [7, L.perf]], ['B. Efficacité Collective', '</tr>', (L) => [5, L.proc]], ['3. Comportement', '</tr>', 'comp']],
      edits: (t, L) => R(R(R(t, '(12 points)', `(${M(L)} points)`), 'A. Maîtrise Individuelle', 'A. Performance individuelle — Maîtrise Individuelle'), 'B. Efficacité Collective', 'B. Processus collectif — Efficacité Collective'),
    },
    lycee: {
      segs: [['A. Efficacité Individuelle', '</tr>', (L) => [8, L.perf]], ['B. Organisation Collective', '</tr>', (L) => [6, L.proc]], ["3. Comportement &amp; Rôles d'Officiel", '</tr>', 'comp']],
      edits: (t, L) => R(R(R(t, '(14 points)', `(${M(L)} points)`), 'A. Efficacité Individuelle', 'A. Performance individuelle — Efficacité Individuelle'), 'B. Organisation Collective', 'B. Processus collectif — Organisation Collective'),
    },
  },
];

// ---------- extraction des grilles et insertion des variantes ----------
function regions(s, P) {
  if (P.kind === 'B') {
    const a = s.indexOf('"G2": {'), b = s.indexOf('"G3": {'), c = s.indexOf('"G4": {');
    if (a < 0 || b < 0 || c < 0) throw new Error(P.file + ' : GRIDS_DATA G2/G3/G4 introuvables');
    return { college: [a, b], lycee: [b, c], insertAt: c };
  }
  if (P.kind === 'C') {
    const a = s.indexOf('} else if (g === "college") {'), b = s.indexOf('} else if (g === "lycee") {');
    const c = s.indexOf('} else {', b);
    if (a < 0 || b < 0 || c < 0) throw new Error(P.file + ' : branches college/lycee introuvables');
    return { college: [a, b], lycee: [b, c], insertAt: a };
  }
  const a = s.indexOf('<!-- PANEL 2 :'), b = s.indexOf('<!-- PANEL 3 :'), c = s.indexOf('<!-- PANEL 4 :');
  if (a < 0 || b < 0 || c < 0) throw new Error(P.file + ' : panneaux 2/3/4 introuvables');
  // grilles de base enveloppées dans un <template> inerte (source des variantes, non affichées ni lues comme contenu)
  const tEnd = s.indexOf('</template>', b);
  return { college: [a, b], lycee: [b, tEnd > 0 && tEnd < c ? tEnd : c], insertAt: c };
}

function rekey(t, P, base, L) {
  if (P.kind === 'B') return t.replace(base === 'college' ? '"G2": {' : '"G3": {', `"${L.key}": {`);
  if (P.kind === 'C') return t.replace(`} else if (g === "${base}") {`, `} else if (g === "${L.key}") {`);
  const id = P.ids[base === 'college' ? 0 : 1];
  t = t.replace(/<!-- PANEL [23] :[^>]*-->/, `<!-- GRILLE ${L.short} (/20) -->`).replace(`id="${id}"`, `id="${id.replace(/college|lycee/, L.key)}"`);
  // identifiants des documents exportés + noms de fichiers
  t = t.replace(/(id="|exportElementToWord\('|printElementAsPDF\(')([A-Za-z]+Doc)\b/g, `$1$2${L.key}`);
  t = t.replace(/(Grille_Evaluation_)(College|Lycee_Bac)_/g, `$1${L.short.replace(/\s/g, '')}_`);
  t = t.replace(/(Grille Évaluation )(Collège|Lycée)/g, `$1${L.short}`);
  t = t.replace(/(Grille d'Évaluation Sommative )(Collège \(1AC, 2AC, 3AC\)|Lycée \(TC, 1Bac, 2Bac\))/, `$1${L.label}`);
  return t;
}

function buttons(s, P) {
  let re;
  if (P.kind === 'B') re = /(<button type="button" class="practice-btn" data-grid="G2"[\s\S]*?<\/button>\s*<button type="button" class="practice-btn" data-grid="G3"[\s\S]*?<\/button>)/;
  else if (P.kind === 'C') re = /(<button type="button" class="sub-tab-btn" data-grid="college"[\s\S]*?<\/button>\s*<button type="button" class="sub-tab-btn" data-grid="lycee"[\s\S]*?<\/button>)/;
  else re = new RegExp(`(<button type="button" class="sub-tab-btn" onclick="${P.fn}\\('${P.ids[0]}', this\\)">[\\s\\S]*?<\\/button>\\s*<button type="button" class="sub-tab-btn" onclick="${P.fn}\\('${P.ids[1]}', this\\)">[\\s\\S]*?<\\/button>)`);
  const m = s.match(re);
  if (!m) throw new Error(P.file + ' : boutons collège/lycée introuvables');
  const ind = '\n                        ';
  const btn = (L) => {
    const txt = `Grille sommative ${L.short} (/20)`, sub = `${L.perf} + ${L.proc} + ${L.comp} + 3`;
    if (P.kind === 'B') return `<button type="button" class="practice-btn" data-grid="${L.key}" onclick="${P.fn}('${L.key}')"><span class="practice-btn-top">${txt}</span><span class="practice-btn-name">${L.label} · ${sub} = /20</span></button>`;
    if (P.kind === 'C') return `<button type="button" class="sub-tab-btn" data-grid="${L.key}" onclick="${P.fn}('${L.key}')">${L.base === 'college' ? '🏫' : '🎓'} ${txt} · ${sub}</button>`;
    const id = P.ids[L.base === 'college' ? 0 : 1].replace(/college|lycee/, L.key);
    return `<button type="button" class="sub-tab-btn" onclick="${P.fn}('${id}', this)">${L.base === 'college' ? '🏫' : '🎓'} ${txt} · ${sub}</button>`;
  };
  return s.replace(re, `<!-- NIV_BTN_START -->${LEVELS.map(btn).join(ind)}<!-- NIV_BTN_END -->${ind}<!--NIV_OLD ${m[1]} NIV_OLD-->`);
}

for (const P of PAGES) {
  const path = 'public/' + P.file;
  let s = fs.readFileSync(path, 'utf8');
  // restauration (idempotence)
  s = s.replace(/(?:\/\*NIV_START\*\/|<!-- NIV_START -->)[\s\S]*?(?:\/\*NIV_END\*\/|<!-- NIV_END -->)\s*/, '');
  s = s.replace(/<!-- NIV_BTN_START -->[\s\S]*?<!-- NIV_BTN_END -->\s*<!--NIV_OLD ([\s\S]*?) NIV_OLD-->/, '$1');
  const rg = regions(s, P);
  const out = [];
  for (const L of LEVELS) {
    const base = L.base;
    let t = s.slice(...rg[base]);
    t = applySegments(t, P[base].segs, base, L);
    t = P[base].edits(t, L);
    t = levelLabels(t, L);
    t = rekey(t, P, base, L);
    out.push(t);
  }
  const [o1, o2] = P.kind === 'D' ? ['<!-- NIV_START -->\n', '<!-- NIV_END -->\n'] : ['/*NIV_START*/', '/*NIV_END*/'];
  s = s.slice(0, rg.insertAt) + o1 + out.join('') + o2 + s.slice(rg.insertAt);
  if (P.kind === 'D') {
    const a = s.indexOf('<!-- PANEL 2 :'), niv = s.indexOf('<!-- NIV_START -->');
    if (!/<template data-niv-base>\s*$/.test(s.slice(0, a))) s = s.slice(0, a) + '<template data-niv-base>\n' + s.slice(a, niv) + '</template>\n' + s.slice(niv);
  }
  s = buttons(s, P);
  fs.writeFileSync(path, s);
  console.log('✔', P.file);
}
