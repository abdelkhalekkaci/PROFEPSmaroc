// Outils de mise à l'échelle des barèmes (grilles sommatives EPS) — utilisé par grilles-niveaux-individuels.mjs.
// Barème officiel confirmé par l'auteur (performance / processus / comportemental / conceptuel).
export const LEVELS = [
  { key: 'n1AC', short: '1AC', label: '1re année collège (1AC)', base: 'college', perf: 6, proc: 8, comp: 3, conc: 3 },
  { key: 'n2AC', short: '2AC', label: '2e année collège (2AC)', base: 'college', perf: 6, proc: 7, comp: 4, conc: 3 },
  { key: 'n3AC', short: '3AC', label: '3e année collège (3AC)', base: 'college', perf: 6, proc: 6, comp: 5, conc: 3 },
  { key: 'nTC', short: 'TC', label: 'Tronc commun (TC)', base: 'lycee', perf: 6, proc: 6, comp: 5, conc: 3 },
  { key: 'n1BAC', short: '1re Bac', label: '1re année du baccalauréat', base: 'lycee', perf: 6, proc: 7, comp: 4, conc: 3 },
  { key: 'n2BAC', short: '2e Bac', label: '2e année du baccalauréat', base: 'lycee', perf: 7, proc: 7, comp: 3, conc: 3 },
];

export const fr = (x) => String(Math.round(x * 100) / 100).replace('.', ',');
export const num = (s) => parseFloat(String(s).replace(',', '.'));
const rnd = (x, step) => Math.round(x / step) * step;
const N = '(\\d+(?:,\\d+)?)';

// Répartit total proportionnellement aux poids (poids égaux → pas de 0,5 ; inégaux → entiers), somme exacte.
export function share(weights, total) {
  const sum = weights.reduce((a, b) => a + b, 0);
  const k = weights.every((w) => w === weights[0]) ? 2 : 1;
  const raw = weights.map((w) => (w / sum) * total * k);
  const fl = raw.map(Math.floor);
  let rest = Math.round(total * k - fl.reduce((a, b) => a + b, 0));
  raw.map((r, i) => [r - fl[i], i]).sort((a, b) => (b[0] - a[0]) || (weights[b[1]] - weights[a[1]])).forEach(([, i]) => { if (rest > 0) { fl[i]++; rest--; } });
  return fl.map((x) => x / k);
}

// Période minimale d'une liste dont la période somme à total (titre + corps répètent les mêmes sous-critères).
function periodOf(list, total) {
  for (let n = 1; n <= list.length; n++) {
    if (list.length % n) continue;
    const p = list.slice(0, n);
    if (Math.abs(p.reduce((a, b) => a + b, 0) - total) > 1e-9) continue;
    if (list.every((v, i) => v === p[i % n])) return n;
  }
  return 0;
}

// Mise à l'échelle d'éléments chiffrés dans un morceau de texte (facteur f, plafond max).
function scaleItems(t, f, max, step = 0.5) {
  if (f === 1) return t;
  let prev = -Infinity, prevO = null;
  const lo = (a) => { const v = num(a) === 0 ? 0 : Math.max(rnd(num(a) * f, step), step); return v; };
  // « = N pt(s) », « <strong>N pts :</strong> », « (N pt) »
  t = t.replace(new RegExp(`= ${N} (pts?)\\b`, 'g'), (m, a) => { const v = Math.min(max, lo(a)); return `= ${fr(v)} pt${v >= 2 ? 's' : ''}`; });
  t = t.replace(new RegExp(`<strong>${N} pts? :</strong>`, 'g'), (m, a) => { const v = Math.min(max, lo(a)); return `<strong>${fr(v)} pt${v >= 2 ? 's' : ''} :</strong>`; });
  t = t.replace(new RegExp(`\\(${N} pts?\\)`, 'g'), (m, a) => { const v = Math.min(max, Math.max(rnd(num(a) * f, 0.25), 0.25)); return `(${fr(v)} pt${v >= 2 ? 's' : ''})`; });
  // plages « a à b pts » / « a–b pts » (monotones, sans chevauchement)
  t = t.replace(new RegExp(`${N}\\s*(à|–|-)\\s*${N}(\\s*(?:pts?|points)\\b)`, 'g'), (m, a, sep, b, tail) => {
    // listes croissantes contiguës (1–2 / 3–4 / 5) : la plage suivante démarre juste après la précédente
    const asc = prevO !== null && num(a) > prevO && num(a) - prevO <= 1;
    let A = num(a) === 0 ? 0 : asc ? prev + step : Math.max(rnd(num(a) * f, step), step);
    let B = Math.min(max, Math.max(A, rnd(num(b) * f, step)));
    prev = B; prevO = num(b);
    return A === B ? `${fr(B)}${tail}` : `${fr(A)}${sep === 'à' ? ' à ' : '–'}${fr(B)}${tail}`;
  });
  return t;
}

// Fractions « X / OLD » (suivies de pts/points/balise) → « X' / NEW », dénominateurs seuls → NEW.
function scaleFractions(t, oldMax, newMax, step = 0.25) {
  if (oldMax === newMax) return t;
  const f = newMax / oldMax;
  const O = String(oldMax).replace('.', ',');
  const den = `\\s*/\\s*${O.replace(',', '\\,')}(?:,0)?(?=\\s*(?:pts?\\b|points\\b|<|\\)))`;
  t = t.replace(new RegExp(`${N}\\s*à\\s*${N}(${den})`, 'g'), (m, a, b) => `${fr(rnd(num(a) * f, 0.5))} à ${fr(Math.min(newMax, rnd(num(b) * f, 0.5)))} / ${fr(newMax)}`);
  t = t.replace(new RegExp(`${N}(${den})`, 'g'), (m, a) => { const v = num(a) * f; return `${(a.includes(',') ? fr(rnd(v, step)).replace(/^(\d+)$/, '$1,0') : fr(rnd(v, step)))} / ${fr(newMax)}`; });
  t = t.replace(new RegExp(`/\\s*${O}(?=\\s*(?:pts?\\b|points\\b))`, 'g'), (m) => m.replace(O, fr(newMax)));
  t = t.replace(new RegExp(`\\(\\s*/\\s*${O}\\s*(pts?|points)\\)`, 'g'), (m, u) => `(/${fr(newMax)} ${u})`);
  t = t.replace(new RegExp(`(sur|\\() ?${O} (points|pts)\\b`, 'g'), (m, w, u) => `${w === '(' ? '(' : 'sur '}${fr(newMax)} ${u}`);
  return t;
}

// « (N pts) » qui somment à o → répartis sur n ; sinon mise à l'échelle n/o.
function shareOrScale(t, o, n) {
  if (o === n) return t;
  const P3 = new RegExp(`\\(${N} pts?\\)`, 'g');
  const it = [...t.matchAll(P3)].map((m) => num(m[1])).filter((v) => v < o);
  const p = it.length > 1 ? periodOf(it, o) : 0;
  if (p) {
    const ns = share(it.slice(0, p), n); let k = 0;
    t = t.replace(P3, (m, a) => { if (num(a) >= o) return m; const v = ns[(k++) % p]; return `(${fr(v)} pt${v >= 2 ? 's' : ''})`; });
    return scaleItems(t.replace(P3, (m) => m.replace('(', '(\u0000')), n / o, n).replace(/\(\u0000/g, '(');
  }
  return scaleItems(t, n / o, n);
}

// Met à l'échelle un segment d'une composante (oldMax → newMax), sous-critères compris.
export function scaleSegment(seg, oldMax, newMax) {
  if (oldMax === newMax) return seg;
  const f = newMax / oldMax;
  // 1) sous-critères en en-tête « <strong>… (S pts) :</strong> » ou « (/S pts) : »
  const H = new RegExp(`<strong>[^<]*?\\(/?${N} pts?\\)\\s*:\\s*</strong>`, 'g');
  const heads = [...seg.matchAll(H)].filter((m) => num(m[1]) < oldMax);
  let subs = heads.map((m) => num(m[1]));
  let p = subs.length ? periodOf(subs, oldMax) : 0;
  if (p) {
    const newSubs = share(subs.slice(0, p), newMax);
    let pre = seg.slice(0, heads[0].index);
    const preSl = [...pre.matchAll(new RegExp(`\\(/${N} pts?\\)`, 'g'))].map((m) => num(m[1])).filter((v) => v < oldMax);
    if (preSl.length && preSl.length % p === 0 && preSl.every((v, i) => v === subs[i % p])) {
      let k = 0;
      pre = pre.replace(new RegExp(`\\(/${N} pts?\\)`, 'g'), (m0, a0) => { if (num(a0) >= oldMax) return m0; const v = newSubs[(k++) % p]; return `(/${fr(v)} pt${v >= 2 ? 's' : ''})`; });
    } else pre = scaleItems(pre, f, newMax);
    let out = pre;
    heads.forEach((m, i) => {
      const o = subs[i], n = newSubs[i % p];
      const head = m[0].replace(new RegExp(`\\((/?)${N} pts?\\)`), (x, sl) => `(${sl}${fr(n)} pt${n >= 2 ? 's' : ''})`);
      const end = i + 1 < heads.length ? heads[i + 1].index : seg.length;
      let piece = seg.slice(m.index + m[0].length, end);
      piece = piece.replace(new RegExp(`(?:${N}\\s*à\\s*)?${N}\\s*/\\s*${String(o).replace('.', ',')}(?=\\s*pts?\\b)`, 'g'), (x, a, b) => (a ? `${fr(rnd(num(a) * n / o, 0.5))} à ` : '') + `${fr(Math.min(n, rnd(num(b) * n / o, 0.5)))} / ${fr(n)}`);
      out += head + shareOrScale(piece, o, n);
    });
    seg = out;
  } else {
    // 2) liste « <strong>N pts :</strong> » qui somme au maximum → répartition ; sinon échelle
    const S = new RegExp(`<strong>${N} pts? :</strong>`, 'g');
    const items = [...seg.matchAll(S)].map((m) => num(m[1]));
    const sumI = items.reduce((a, b) => a + b, 0);
    if (items.length > 1 && Math.abs(sumI - oldMax) < 1e-9) {
      const ns = share(items, newMax); let k = 0;
      seg = seg.replace(S, () => { const v = ns[k++]; return `<strong>${fr(v)} pt${v >= 2 ? 's' : ''} :</strong>`; });
    } else {
      // 3) liste « (N pts) » qui somme au maximum → répartition
      // 3) liste « (/N pts) » puis « (N pts) » qui somme au maximum → répartition
      const PS = new RegExp(`\\(/${N} pts?\\)`, 'g');
      const itS = [...seg.matchAll(PS)].map((m) => num(m[1])).filter((v) => v < oldMax);
      const pS = itS.length > 1 ? periodOf(itS, oldMax) : 0;
      if (pS) {
        const ns = share(itS.slice(0, pS), newMax); let k = 0;
        seg = scaleItems(seg, f, newMax); // en-têtes de niveaux, « (N pt) »… (les « (/N pts) » ne sont pas touchés)
        seg = seg.replace(PS, (m, a) => { if (num(a) >= oldMax) return m; const v = ns[(k++) % pS]; return `(/${fr(v)} pt${v >= 2 ? 's' : ''})`; });
      } else seg = shareOrScale(seg, oldMax, newMax);
    }
  }
  return scaleFractions(seg, oldMax, newMax);
}

// Libellés de niveau génériques (titres, totaux).
export function levelLabels(t, L) {
  const up = L.label.toUpperCase();
  return t
    .replace(/\(1AC\s*[–·,/-]\s*2AC\s*[–·,/-]\s*3AC\)/g, `(${L.short})`)
    .replace(/\(TC\s*[–·,/-]\s*1BAC\s*[–·,/-]\s*2BAC\)/gi, `(${L.short})`)
    .replace(/1AC\s*·\s*2AC\s*·\s*3AC/g, L.short)
    .replace(/TC\s*·\s*1BAC\s*·\s*2BAC/gi, L.short)
    .replace(/1AC-2AC-3AC/g, L.short)
    .replace(/TC-1Bac-2Bac/gi, L.short)
    .replace(/(NOTE TOTALE) (COLLÈGE|LYCÉE) \((?:1AC \/ 2AC \/ 3AC|TC \/ 1BAC \/ 2BAC)\)/g, `$1 — ${up}`);
}
