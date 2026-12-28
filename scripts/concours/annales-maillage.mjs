/**
 * annales-maillage.mjs — wires every annale page of data/annales/*.json into the site. Idempotent.
 *  - functions/_middleware.js VALID_HTML_SLUGS (after 'concours-crmef-hub')
 *  - public/sitemap.xml (after the hub entry)
 *  - one link box listing all EPS annales on the EPS QCM pages and the Arabic CRMEF EPS guide (marker ANNALES_BOX)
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
}

// One link box per page listing every EPS annale (marker ANNALES_BOX, rebuilt on each run; replaces the old
// one-box-per-annale ANNALE_LINK:<id> boxes, which are removed).
const key = (a) => (a.session.match(/\d{4}(?:-\d{2})?/) || ["0"])[0];
const eps = annales.filter((a) => !["examen-pro", "administration", "inspection", "orientation"].includes(a.serie) && /physique et sportive/i.test(a.specialite)).sort((x, y) => key(y).localeCompare(key(x)));
const style = "margin:1.5rem 0;padding:1rem 1.15rem;background:#eef2ff;border:1px solid #c7d2fe;border-left:5px solid #3347D6;border-radius:12px;font-size:.95rem;line-height:1.6;color:#1e293b;";
const kind = (a) => (a.module ? a.module === "didactique" : /didactique/i.test(a.epreuve)) ? "didactique" : "spécialité";
const kindAr = (a) => kind(a) === "didactique" ? "ديداكتيك" : "مادة التخصص";
const conc = (a) => /^crmef/.test(a.id) ? "CRMEF" : "concours de l’enseignement";
const concAr = (a) => /^crmef/.test(a.id) ? "مباراة المراكز الجهوية" : "مباراة التعليم";
const item = (a) => `<li><a href="/${a.slug}.html" style="color:#3347D6;font-weight:700;">${a.sessionLabel.replace(/^Session /, "")}</a> · ${conc(a)}, ${kind(a)}${a.questions.length ? ` (${a.questions.length} QCM)` : " (rédaction)"}</li>`;
const itemAr = (a) => `<li><a href="/${a.slug}.html" style="color:#3347D6;font-weight:700;">${arSession(a.sessionLabel)}</a> · ${concAr(a)}، ${kindAr(a)}</li>`;
const ul = "margin:.5rem 0 0;padding-inline-start:1.2rem;columns:2 16rem;column-gap:1.5rem";
const fr = `<!-- ANNALES_BOX --><div style="${style}"><strong>📝 Sujets réels corrigés :</strong> entraînez-vous sur les vrais sujets EPS des concours, retapés en PDF avec un corrigé expliqué. <a href="/concours-crmef-hub.html#sujets-corriges" style="color:#3347D6;font-weight:700;">Tous les sujets →</a><ul style="${ul}">${eps.map(item).join("")}</ul></div><!-- /ANNALES_BOX -->\n`;
const ar = `<!-- ANNALES_BOX --><div dir="rtl" lang="ar" style="${style.replace("border-left", "border-right")}"><strong>📝 مواضيع حقيقية مصححة :</strong> تدرب على مواضيع التربية البدنية الحقيقية للمباريات مع تصحيح مفسر وملف PDF مجاني.<ul style="${ul}">${eps.map(itemAr).join("")}</ul></div><!-- /ANNALES_BOX -->\n`;
const place = (anchorRe, html) => (src) => {
  let s = src.replace(/<!-- ANNALE_LINK:[^>]*-->.*\r?\n/g, "").replace(/<!-- ANNALES_BOX -->[\s\S]*?<!-- \/ANNALES_BOX -->\r?\n?/, "");
  return eps.length ? insertBefore(s, "\u0000", anchorRe, html) : s;
};
edit("public/qcm-didactique-eps-maroc.html", place(/<!-- GUIDE MÉTHODOLOGIQUE & SYNTHÈSE DIDACTIQUE/, fr));
edit("public/qcm-specialite-eps-maroc.html", place(/<section[^>]*>\s*<h2[^>]*>📘 Synthèse Scientifique/, fr));
edit("public/ar-concours-crmef-eps-maroc.html", place(/<h2 id="descriptif-officiel">/, ar));
// Examen professionnel box (marker EXAMPRO_BOX) on the French examen pro guide and the Arabic examen pro pack.
const pro = annales.filter((a) => a.serie === "examen-pro").sort((x, y) => key(y).localeCompare(key(x)));
const cyc = (a) => /qualifiant|التأهيلي/i.test(a.concours) ? "lycée qualifiant" : "collège";
const cycAr = (a) => /qualifiant|التأهيلي/i.test(a.concours) ? "الثانوي التأهيلي" : "الثانوي الإعدادي";
const itemP = (a) => `<li><a href="/${a.slug}.html" style="color:#3347D6;font-weight:700;">${a.sessionLabel.replace(/^Session /, "")}</a> · ${cyc(a)}${a.questions.length ? ` (${a.questions.length} QCM)` : ""}</li>`;
const itemPAr = (a) => `<li><a href="/${a.slug}.html" style="color:#3347D6;font-weight:700;">${arSession(a.sessionLabel)}</a> · ${cycAr(a)}</li>`;
const frP = `<!-- EXAMPRO_BOX --><div style="${style}"><strong>📝 Sujets réels corrigés de l’examen professionnel :</strong> les sujets de didactique de l’EPS des sessions passées, retapés en PDF gratuit avec un plan corrigé et le barème. <a href="/sujets-corriges-examen-professionnel-eps.html" style="color:#3347D6;font-weight:700;">Tous les sujets →</a><ul style="${ul}">${pro.map(itemP).join("")}</ul></div><!-- /EXAMPRO_BOX -->\n`;
const arP = `<!-- EXAMPRO_BOX --><div dir="rtl" lang="ar" style="${style.replace("border-left", "border-right")}"><strong>📝 مواضيع امتحان الكفاءة المهنية مصححة :</strong> مواضيع ديداكتيك التربية البدنية للدورات السابقة مع تصميم مصحح وسلم التنقيط وملف PDF مجاني. <a href="/sujets-corriges-examen-professionnel-eps.html" style="color:#3347D6;font-weight:700;">كل المواضيع ←</a><ul style="${ul}">${pro.map(itemPAr).join("")}</ul></div><!-- /EXAMPRO_BOX -->\n`;
const placeP = (anchorRe, html) => (src) => {
  const s = src.replace(/<!-- EXAMPRO_BOX -->[\s\S]*?<!-- \/EXAMPRO_BOX -->\r?\n?/, "");
  return pro.length ? insertBefore(s, "\u0000", anchorRe, html) : s;
};
edit("public/article-examen-pro.html", placeP(/<h2>Quels sont les conseils stratégiques pour réussir l'examen professionnel EPS \?<\/h2>/, frP));
edit("public/pack-examen-professionnel-2026.html", placeP(/<section class="pk-section" id="faq">/, arP));
// Other careers (marker CAREER_BOX): one box per guide page, listing that career's annales (Arabic or French).
const CAREER = {
  administration: ['l’administration éducative', 'sujets-corriges-concours-administration-educative.html', [['public/article-concours-administration-educative.html', /<h2>4\. Conseils pour réussir/]]],
  inspection: ['l’inspection (CFIE)', 'sujets-corriges-concours-inspection.html', [['public/article-concours-inspection-primaire.html', /<h2>4\. Conseils pour réussir/]]],
  orientation: ['l’orientation et la planification (COPE)', 'sujets-corriges-concours-orientation-planification.html', [['public/article-concours-orientation-planification.html', /<h2>4\. Conseils pour réussir/]]],
};
const itemC = (a) => `<li><a href="/${a.slug}.html" style="color:#3347D6;font-weight:700;"${a.lang === 'ar' ? ' lang="ar" dir="rtl"' : ''}>${a.h1}</a>${a.questions.length ? ` (${a.questions.length} QCM)` : ' (rédaction)'}</li>`;
const allCareer = annales.filter((a) => CAREER[a.serie]);
const boxC = (list, label, hub) => `<!-- CAREER_BOX --><div style="${style}"><strong>📝 Sujets réels corrigés du concours de ${label} :</strong> les vrais sujets des sessions passées, retapés en PDF gratuit avec un corrigé ProfEPS. <a href="/${hub}" style="color:#3347D6;font-weight:700;">Tous les sujets →</a><ul style="margin:.5rem 0 0;padding-inline-start:1.2rem">${list.map(itemC).join('')}</ul></div><!-- /CAREER_BOX -->\n`;
for (const [k, [label, hub, pages]] of Object.entries(CAREER)) {
  const list = allCareer.filter((a) => a.serie === k).sort((x, y) => key(y).localeCompare(key(x)));
  for (const [file, re] of pages) edit(file, (src) => {
    const t = src.replace(/<!-- CAREER_BOX -->[\s\S]*?<!-- \/CAREER_BOX -->\r?\n?/, '');
    return list.length ? insertBefore(t, '\u0000', re, boxC(list, label, hub)) : t;
  });
}
// The 300-QCM career page lists every career annale.
edit('public/concours-inspection-orientation-administration-maroc.html', (src) => {
  const t = src.replace(/<!-- CAREER_BOX -->[\s\S]*?<!-- \/CAREER_BOX -->\r?\n?/, '');
  return allCareer.length ? insertBefore(t, '\u0000', /<h2[^>]*>📚 Référentiel Juridique/, boxC(allCareer.sort((x, y) => key(y).localeCompare(key(x))), 'l’inspection, de l’orientation et de l’administration', 'sujets-corriges-concours-inspection.html')) : t;
});
console.log(log.join('\n'));
