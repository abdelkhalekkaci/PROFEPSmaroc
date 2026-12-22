// Barre « outils et autres tests » en haut des pages VAMEVAL, Cooper et demi-Cooper (plan SEO v2, mois 2).
// Idempotent : bloc entre VMA_TESTS_NAV_START/END, inséré avant le premier <h2> de l'article.
import fs from 'node:fs';
const TESTS = [
  ['article-test-vameval-vma.html', 'Test VAMEVAL (paliers, bande son)'],
  ['article-test-cooper-12-minutes.html', 'Test de Cooper (12 min)'],
  ['article-test-demi-cooper-vma.html', 'Test demi-Cooper (6 min)'],
];
const TOOLS = [
  ['bande-son-vameval-luc-leger.html', '🔊 Bande son VAMEVAL / Luc Léger', '#f97316'],
  ['calculateur-vma.html', '⚡ Calculateur VMA et allures', '#065E77'],
  ['chronometre-minuteur-eps.html', '⏱️ Chronomètre multi-coureurs', '#3347D6'],
  ['fiche-releve-vameval-luc-leger-pdf.html', '📄 Fiches de relevé (PDF)', '#0f766e'],
];
const btn = (h, t, c) => `<a href="/${h}" style="display:inline-flex;align-items:center;gap:.4rem;background:${c};color:#fff !important;font-weight:700;font-size:.86rem;padding:.5rem .9rem;border-radius:9px;text-decoration:none">${t}</a>`;
for (const [self] of TESTS) {
  const p = 'public/' + self;
  let h = fs.readFileSync(p, 'utf8').replace(/<!-- VMA_TESTS_NAV_START -->[\s\S]*?<!-- VMA_TESTS_NAV_END -->\n?/, '');
  const others = TESTS.filter(([s]) => s !== self).map(([s, t]) => `<a href="/${s}" style="font-weight:700;color:#065E77;text-decoration:underline">${t}</a>`).join(' · ');
  const block = `<!-- VMA_TESTS_NAV_START --><nav aria-label="Outils et autres tests de VMA" style="margin:1.25rem 0 1.5rem;padding:1rem 1.1rem;border:1px solid #cbd5e1;border-left:5px solid #f97316;border-radius:12px;background:rgba(148,163,184,.08)"><p style="margin:0 0 .6rem;font-weight:800">Outils pour faire passer le test</p><div style="display:flex;flex-wrap:wrap;gap:.5rem">${TOOLS.map((x) => btn(...x)).join('')}</div><p style="margin:.75rem 0 0">Autres tests de VMA : ${others} · <a href="/article-test-vma-eps.html" style="font-weight:700;color:#065E77;text-decoration:underline">comparer les tests de VMA en EPS</a></p></nav><!-- VMA_TESTS_NAV_END -->\n`;
  const iMain = h.indexOf('<main id="main-content">');
  const iH2 = h.indexOf('<h2', iMain);
  if (iMain < 0 || iH2 < 0) throw new Error(self + ' : ancre absente');
  const ls = h.lastIndexOf('\n', iH2) + 1;
  h = h.slice(0, ls) + '        ' + block + h.slice(ls);
  fs.writeFileSync(p, h);
  console.log('✔', self);
}
