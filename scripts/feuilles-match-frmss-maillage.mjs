/**
 * feuilles-match-frmss-maillage.mjs — wires the page feuilles-de-match-frmss-sport-scolaire-pdf.html
 * (2026-12-25). Idempotent (markers FM_FRMSS_LINK / checks before inserting).
 *  - functions/_middleware.js VALID_HTML_SLUGS, public/sitemap.xml
 *  - public/blog.html card (top of the documents)
 *  - scripts/build-hub-all-docs.mjs TERRAIN list (4 PDFs -> the page); then run that script
 *  - link boxes on the 4 generic match sheet pages, article-competition-scolaire, article-association-sportive
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUB = path.join(ROOT, 'public');
const SLUG = 'feuilles-de-match-frmss-sport-scolaire-pdf';
const PAGE = `${SLUG}.html`;
const log = [];
const edit = (file, fn) => {
  const p = path.join(ROOT, file);
  const src = fs.readFileSync(p, 'utf8');
  const out = fn(src);
  if (out !== src) { fs.writeFileSync(p, out); log.push(`updated ${file}`); } else log.push(`unchanged ${file}`);
};
const insertOnce = (src, marker, anchorRe, html, before = true) => {
  if (src.includes(marker)) return src;
  const m = src.match(anchorRe);
  if (!m) throw new Error(`anchor not found: ${anchorRe}`);
  const i = src.indexOf(m[0]);
  return before ? src.slice(0, i) + html + src.slice(i) : src.slice(0, i + m[0].length) + html + src.slice(i + m[0].length);
};

// 1) middleware slug list
edit('functions/_middleware.js', (s) => s.includes(`'${SLUG}'`) ? s
  : s.replace("  'feuille-de-match-volleyball-pdf',\n", () => `  'feuille-de-match-volleyball-pdf',\n  '${SLUG}',\n`));

// 2) sitemap
edit('public/sitemap.xml', (s) => s.includes(`/${PAGE}<`) ? s
  : s.replace(/(<url>\s*<loc>https:\/\/profeps\.ma\/feuille-de-match-volleyball-pdf\.html<\/loc>[\s\S]*?<\/url>)/, (m) =>
    `${m}\n  <url>\n    <loc>https://profeps.ma/${PAGE}</loc>\n    <lastmod>2026-12-25</lastmod>\n    <changefreq>yearly</changefreq>\n    <priority>0.75</priority>\n  </url>`));

// 3) blog card, placed before the "Guide du projet pédagogique" card
const CARD = `<!-- FM_FRMSS_LINK: blog card -->
                <article class="article-card" data-category="documents" data-extra-themes="aps">
                    <div class="article-visual article-didactique">
                        <span class="category-badge category-didactique">📄 4 PDF · Sport scolaire</span>
                        <div class="article-icon">
                            <svg viewBox="0 0 24 24" fill="none"><rect x="4" y="3" width="16" height="18" rx="2" stroke="#3347D6" stroke-width="2"/><path d="M8 8h8M8 12h8M8 16h5" stroke="#3347D6" stroke-width="2" stroke-linecap="round"/></svg>
                        </div>
                    </div>
                    <div class="article-content">
                        <h3 class="article-title">Feuilles de match FRMSS en PDF : football, basketball, handball et volleyball</h3>
                        <p class="article-excerpt">Les 4 feuilles de match du sport scolaire (ورقة المباراة) à imprimer en A4, avec la traduction de chaque case et un guide pour les remplir avant, pendant et après le match.</p>
                        <div class="article-footer">
                            <span class="article-date">25 Déc 2026 · Sport scolaire</span>
                            <a href="${PAGE}" class="read-more">Télécharger les feuilles de match →</a>
                        </div>
                    </div>
                </article>
                `;
edit('public/blog.html', (s) => insertOnce(s, 'FM_FRMSS_LINK', /<article class="article-card"[^>]*>\s*<div class="article-visual article-didactique">\s*<span class="category-badge category-didactique">📘 Guide PDF · 28 pages/, CARD));

// 4) PDF hub list
const HUB_ROWS = [
  ['football', 'Feuille de match FRMSS football (كرة القدم)', '18 joueurs, changements, tirs au but, équipe d’arbitrage'],
  ['basketball', 'Feuille de match FRMSS basketball (كرة السلة)', 'Marque courante 1-120, fautes, temps morts'],
  ['handball', 'Feuille de match FRMSS handball (كرة اليد)', 'Buts, exclusions 2 min, jets de 7 m, rapport des arbitres'],
  ['volleyball', 'Feuille de match FRMSS volleyball (الكرة الطائرة)', '5 sets, rotation I-VI, libéro, résultats par set'],
].map(([id, t, d]) => `  ['/pdf/feuilles-match-frmss/feuille-de-match-frmss-${id}.pdf', '${PAGE}', '${t}', '${d}', '2026', false],\n`).join('');
edit('scripts/build-hub-all-docs.mjs', (s) => s.includes('feuilles-match-frmss') ? s
  : s.replace(/(const TERRAIN = \[\n)/, (m) => m + HUB_ROWS));

// 5) link boxes on related pages
const box = (txt) => `<!-- FM_FRMSS_LINK --><div style="margin:1.5rem 0;padding:1rem 1.15rem;background:#eef2ff;border:1px solid #c7d2fe;border-left:5px solid #3347D6;border-radius:12px;font-size:.95rem;line-height:1.55;color:#1e293b;">${txt}</div>\n`;
const FR_TXT = `<strong>📄 Feuilles de match FRMSS (sport scolaire) :</strong> pour les rencontres de l’association sportive et les championnats scolaires, téléchargez les <a href="${PAGE}" style="color:#3347D6;font-weight:700;">4 feuilles de match FRMSS en PDF</a> (football, basketball, handball, volleyball), en arabe, avec un guide en français.`;
for (const sport of ['basketball', 'futsal', 'handball', 'volleyball']) {
  edit(`public/feuille-de-match-${sport}-pdf.html`, (s) => insertOnce(s, 'FM_FRMSS_LINK', /<section class="arch-section" id="faq"/, box(FR_TXT)));
}
edit('public/article-competition-scolaire.html', (s) => insertOnce(s, 'FM_FRMSS_LINK', /<div class="read-also">/, box(FR_TXT)));
edit('public/article-association-sportive.html', (s) => insertOnce(s, 'FM_FRMSS_LINK', /<h2>6\. Foire Aux Questions/, box(FR_TXT)));

console.log(log.join('\n'));
