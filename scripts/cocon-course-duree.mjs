// Cocon « course de durée » : une page pilier (article-course-duree-eps) et 3 pages satellites à angle distinct.
// Idempotent : encadré entre COCON_CD_START/END inséré avant le premier <h2> qui suit le <h1>.
import fs from 'node:fs';
const PAGES = [
  ['article-course-duree-eps.html', 'Course de durée en EPS : le guide complet', 'Définition, zones d’effort, contrat d’allure, cycle collège et lycée, barème /20', true],
  ['aps-course-duree-demi-fond-eps-maroc.html', 'Demi-fond et VMA : barèmes, fiches A4 et calculateur', 'Barèmes 1000 m, 800 m et 600 m, studio de fiches par niveau, ATD'],
  ['vma-differencier-course-duree-eps.html', 'Différencier avec des groupes de VMA', 'Demi-Cooper, matrice des allures, 4 groupes, « portes du temps »'],
  ['cycle-course-de-duree-eps-college-lycee-pdf.html', 'Cycle de course de durée en PDF', '10 séances collège et 10 séances lycée, grille sur 20'],
];
// Métadonnées des satellites (la page pilier n’est pas modifiée).
const META = {
  'aps-course-duree-demi-fond-eps-maroc.html': {
    title: 'Demi-fond EPS : barèmes 1000 m et 600 m, fiches et VMA',
    desc: 'Demi-fond et VMA en EPS au Maroc (1AC à 2Bac) : barèmes 1000 m, 800 m et 600 m, studio de fiches A4 par niveau, calculateur VMA et ATD.',
    h1: [/(<h1 class="silo-title">)[^<]*(<\/h1>)/, 'Demi-fond et VMA en EPS au Maroc (الجري نصف الطويل) : barèmes, fiches A4 et calculateur (1AC → 2Bac)'],
  },
  'vma-differencier-course-duree-eps.html': {
    title: 'Groupes de VMA en course de durée : différencier (demi-Cooper)',
  },
};
const esc = (t) => t.replace(/&/g, '&amp;');
for (const [self] of PAGES) {
  const p = 'public/' + self;
  let h = fs.readFileSync(p, 'utf8').replace(/<!-- COCON_CD_START -->[\s\S]*?<!-- COCON_CD_END -->\n?/, '');
  const items = PAGES.filter(([s]) => s !== self).map(([s, t, d, pil]) => `<li style="margin:.35rem 0"><a href="/${s}" style="font-weight:700;color:#065E77;text-decoration:underline">${esc(t)}</a>${pil ? ' <span style="font-size:.75rem;font-weight:800;color:#f97316">PAGE PRINCIPALE</span>' : ''}<br><span style="font-size:.88rem;color:#64748b">${esc(d)}</span></li>`).join('');
  const block = `<!-- COCON_CD_START --><nav aria-label="Dossier course de durée" style="margin:1.25rem 0 1.5rem;padding:1rem 1.15rem;border:1px solid #cbd5e1;border-left:5px solid #065E77;border-radius:12px;background:rgba(148,163,184,.08);text-align:left"><p style="margin:0 0 .4rem;font-weight:800">📚 Dossier course de durée sur ProfEPS</p><ul style="list-style:none;margin:0;padding:0">${items}</ul></nav><!-- COCON_CD_END -->\n`;
  const iH1 = h.indexOf('<h1');
  const iH2 = h.indexOf('<h2', iH1);
  if (iH1 < 0 || iH2 < 0) throw new Error(self + ' : ancre absente');
  const ls = h.lastIndexOf('\n', iH2) + 1;
  h = h.slice(0, ls) + block + h.slice(ls);
  const m = META[self];
  if (m) {
    const set = (re, v) => { h = h.replace(re, (x, a) => a + v); };
    if (m.title) {
      h = h.replace(/<title>[^<]*<\/title>/, `<title>${esc(m.title)}</title>`);
      set(/(<meta property="og:title" content=")[^"]*/, esc(m.title));
      set(/(<meta name="twitter:title" content=")[^"]*/, esc(m.title));
    }
    if (m.desc) {
      set(/(<meta name="description" content=")[^"]*/, esc(m.desc));
      set(/(<meta property="og:description" content=")[^"]*/, esc(m.desc));
      set(/(<meta name="twitter:description" content=")[^"]*/, esc(m.desc));
    }
    if (m.h1) h = h.replace(m.h1[0], (x, a, b) => a + m.h1[1] + b);
  }
  fs.writeFileSync(p, h);
  console.log('✔', self, m?.title ? `(titre ${m.title.length} car.)` : '');
}
