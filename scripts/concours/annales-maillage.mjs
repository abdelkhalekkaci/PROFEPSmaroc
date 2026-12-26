/**
 * annales-maillage.mjs — wires every annale page of data/annales/*.json into the site. Idempotent.
 *  - functions/_middleware.js VALID_HTML_SLUGS (after 'concours-crmef-hub')
 *  - public/sitemap.xml (after the hub entry)
 *  - a link box on the EPS QCM pages and the Arabic CRMEF EPS guide (marker ANNALE_LINK:<id>),
 *    for annales whose specialite is EPS
 *   node scripts/concours/annales-maillage.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const log = [];
const edit = (file, fn) => {
  const p = path.join(ROOT, file);
  const src = fs.readFileSync(p, 'utf8');
  const out = fn(src);
  if (out !== src) { fs.writeFileSync(p, out); log.push(`updated ${file}`); } else log.push(`unchanged ${file}`);
};
const insertBefore = (src, marker, anchorRe, html) => {
  if (src.includes(marker)) return src;
  const m = src.match(anchorRe);
  if (!m) throw new Error(`anchor not found: ${anchorRe}`);
  return src.slice(0, m.index) + html + src.slice(m.index);
};

const MO_AR = { janvier: 'يناير', février: 'فبراير', mars: 'مارس', avril: 'أبريل', mai: 'ماي', juin: 'يونيو', juillet: 'يوليوز', août: 'غشت', septembre: 'شتنبر', octobre: 'أكتوبر', novembre: 'نونبر', décembre: 'دجنبر' };
const arSession = (l) => l.replace('Session ', '').replace(/[a-zéû]+/, (m) => MO_AR[m] || m);
const annales = fs.readdirSync(path.join(ROOT, 'data/annales')).filter((f) => f.endsWith('.json'))
  .map((f) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data/annales', f), 'utf8')));

for (const a of annales) {
  const page = `${a.slug}.html`;
  edit('functions/_middleware.js', (s) => s.includes(`'${a.slug}'`) ? s
    : s.replace(/^(\s*)'concours-crmef-hub',\r?\n/m, (m, ind) => `${m}${ind}'${a.slug}',\n`));
  edit('public/sitemap.xml', (s) => s.includes(`/${page}<`) ? s
    : s.replace(/(<url>\s*<loc>https:\/\/profeps\.ma\/concours-crmef-hub\.html<\/loc>[\s\S]*?<\/url>)/, (m) =>
      `${m}\n  <url>\n    <loc>https://profeps.ma/${page}</loc>\n    <lastmod>${a.dateModified || a.datePublished}</lastmod>\n    <changefreq>yearly</changefreq>\n    <priority>0.8</priority>\n  </url>`));

  if (!/physique et sportive/i.test(a.specialite)) continue;
  const mk = `ANNALE_LINK:${a.id}`;
  const style = 'margin:1.5rem 0;padding:1rem 1.15rem;background:#eef2ff;border:1px solid #c7d2fe;border-left:5px solid #3347D6;border-radius:12px;font-size:.95rem;line-height:1.6;color:#1e293b;';
  const fr = `<!-- ${mk} --><div style="${style}"><strong>📝 Sujet réel corrigé :</strong> entraînez-vous sur le <a href="/${page}" style="color:#3347D6;font-weight:700;">${a.h1.replace(/ : .*/, '')} (${a.epreuve.toLowerCase()})</a>, retapé en PDF ${a.questions.length ? `avec notre corrigé expliqué et un QCM en ligne de ${a.questions.length} questions` : "avec un plan détaillé, le barème et des exemples de rédaction"}.</div>\n`;
  const ar = `<!-- ${mk} --><div dir="rtl" lang="ar" style="${style.replace('border-left', 'border-right')}"><strong>📝 موضوع حقيقي مصحح :</strong> تدرب على <a href="/${page}" style="color:#3347D6;font-weight:700;">موضوع ديداكتيك التربية البدنية لمباراة التعليم (${arSession(a.sessionLabel)})</a> ${a.questions.length ? "مع التصحيح المفسر لكل سؤال" : "مع تصميم مفصل وسلم التنقيط"} وملف PDF مجاني.</div>\n`;
  edit('public/qcm-didactique-eps-maroc.html', (s) => insertBefore(s, mk, /<!-- GUIDE MÉTHODOLOGIQUE & SYNTHÈSE DIDACTIQUE/, fr));
  edit('public/qcm-specialite-eps-maroc.html', (s) => insertBefore(s, mk, /<section[^>]*>\s*<h2[^>]*>📘 Synthèse Scientifique/, fr));
  edit('public/ar-concours-crmef-eps-maroc.html', (s) => insertBefore(s, mk, /<h2 id="descriptif-officiel">/, ar));
}
console.log(log.join('\n'));
