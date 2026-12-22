// Grille d'évaluation sommative unifiée, conforme au barème officiel des OP (OP 2009 collège, OP 2007 lycée)
// et aux décisions de l'auteur du site :
//   - 4 composantes : performance + processus + comportemental + conceptuel (toujours 3) = 20 ;
//   - sports collectifs : performance = jeu individuel, processus = jeu collectif (mêmes points) ;
//   - sports de renvoi : performance = maîtrise technique, processus = gestion tactique du duel ;
//   - athlétisme : performance = résultat mesuré (produit), processus = exécution technique.
// La gymnastique au lycée suit l'annexe 4 des OP 2007 (difficultés 7 + composition 2 + exécution) : voir GYM_LYCEE.

export const NIVEAUX = {
  '1AC': { court: '1AC', perf: 6, proc: 8, comp: 3, conc: 3 },
  '2AC': { court: '2AC', perf: 6, proc: 7, comp: 4, conc: 3 },
  '3AC': { court: '3AC', perf: 6, proc: 6, comp: 5, conc: 3 },
  TC: { court: 'TC', perf: 6, proc: 6, comp: 5, conc: 3 },
  '1BAC': { court: '1re Bac', perf: 6, proc: 7, comp: 4, conc: 3 },
  '2BAC': { court: '2e Bac', perf: 7, proc: 7, comp: 3, conc: 3 },
};
export const COLLEGE = ['1AC', '2AC', '3AC'];
export const LYCEE = ['TC', '1BAC', '2BAC'];
export const TOUS = [...COLLEGE, ...LYCEE];

// Gymnastique au lycée (annexe 4, OP 2007) : contrat de 7 éléments (2×0,5 + 3×1 + 2×1,5 = 7 points).
export const GYM_LYCEE = {
  TC: { contrat: '2A + 3B + 2C', diff: 7, compo: 2, exec: 3, total: 12 },
  '1BAC': { contrat: '2B + 3C + 2D', diff: 7, compo: 2, exec: 4, total: 13 },
  '2BAC': { contrat: '2C + 3D + 2E', diff: 7, compo: 2, exec: 5, total: 14 },
};
// Gymnastique au collège (OP 2009) : note motrice globale 14 / 13 / 12, difficultés sur 6.
export const GYM_COLLEGE = {
  '1AC': { contrat: '3A + 2B', elements: 5 },
  '2AC': { contrat: '3A + 2B + 1C', elements: 6 },
  '3AC': { contrat: '2A + 4B + 1C', elements: 7 },
};

const LABELS = {
  collectif: { perf: 'Performance individuelle', proc: 'Processus collectif' },
  renvoi: { perf: 'Performance (maîtrise technique)', proc: 'Processus (gestion tactique du duel)' },
  athle: { perf: 'Performance (résultat mesuré)', proc: 'Processus (exécution technique)' },
};
const COMP = 'Comportemental (rôles sociaux)';
const CONC = 'Conceptuel (connaissances)';

const esc = (t) => String(t);
const pts = (lv, k) => lv.map((n) => NIVEAUX[n][k]).join(' · ');
const sameAll = (lv, k) => lv.every((n) => NIVEAUX[n][k] === NIVEAUX[lv[0]][k]);

// Ligne de barème courte : « 1AC 6 + 8 + 3 + 3 · 2AC 6 + 7 + 4 + 3 … »
export function baremeTexte(lv = TOUS) {
  return lv.map((n) => { const x = NIVEAUX[n]; return `${x.court} : ${x.perf} + ${x.proc} + ${x.comp} + ${x.conc}`; }).join(' · ');
}

/**
 * @param {object} o
 * @param {'collectif'|'renvoi'|'athle'} o.famille
 * @param {string[]} o.niveaux   clés de NIVEAUX
 * @param {{perf:[string,string][], proc:[string,string][], comp:[string,string][], conc:[string,string][]}} o.lignes
 *        pour chaque composante, une ou plusieurs lignes [critère, indicateurs] (HTML autorisé)
 * @param {string} [o.tableOpen]  balise <table …> d'origine à réutiliser (classes du site)
 * @param {string} [o.caption]
 */
export function grilleOP({ id, famille, niveaux, lignes, tableOpen = '<table>', caption = '' }) {
  const L = LABELS[famille];
  const head = `Points (${niveaux.map((n) => NIVEAUX[n].court).join(' · ')})`;
  const rows = [];
  for (const [k, label] of [['perf', L.perf], ['proc', L.proc], ['comp', COMP], ['conc', CONC]]) {
    const ls = lignes[k];
    if (!ls || !ls.length) throw new Error('grilleOP : composante ' + k + ' sans critère');
    const p = sameAll(niveaux, k) ? String(NIVEAUX[niveaux[0]][k]) : pts(niveaux, k);
    ls.forEach(([crit, ind], i) => {
      const rs = ls.length > 1 ? ` rowspan="${ls.length}"` : '';
      rows.push('<tr>' + (i === 0 ? `<td${rs}><strong>${label}</strong></td>` : '') + `<td>${esc(crit)}</td><td>${esc(ind)}</td>` + (i === 0 ? `<td${rs}><strong>${p}</strong></td>` : '') + '</tr>');
    });
  }
  rows.push(`<tr><td colspan="3"><strong>Total</strong></td><td><strong>20</strong></td></tr>`);
  const cap = caption ? `<caption>${caption}</caption>` : '';
  return `<!-- GRILLE_OP_START ${id} -->${tableOpen}${cap}<thead><tr><th>Composante</th><th>Critères observés</th><th>Indicateurs de réussite</th><th>${head}</th></tr></thead><tbody>${rows.join('')}</tbody></table>${noteOP(niveaux)}<!-- GRILLE_OP_END ${id} -->`;
}

export function noteOP(niveaux = TOUS) {
  const op = niveaux.every((n) => COLLEGE.includes(n)) ? 'OP 2009, collège' : niveaux.every((n) => LYCEE.includes(n)) ? 'OP 2007, lycée' : 'OP 2009 au collège, OP 2007 au lycée';
  return `<p class="grille-op-note"><!-- GRILLE_OP_NOTE -->Barème officiel (${op}), dans l’ordre performance + processus + comportemental + conceptuel : ${baremeTexte(niveaux)}. Le <a href="/calculateur-note-eps-maroc.html">calculateur de notes EPS</a> applique ce barème niveau par niveau.</p>`;
}
