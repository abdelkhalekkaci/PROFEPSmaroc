#!/usr/bin/env node
/**
 * Génère une page explicative en arabe pour chaque texte officiel décrit dans
 * scripts/doc-pages/*.mjs, à partir de la coquille de
 * public/ar-modakira-014-24-machrouaa-moassassa-mondamij-pei.html (design « arch- »).
 *
 *   node scripts/build-doc-pages.mjs            # toutes les pages
 *   node scripts/build-doc-pages.mjs <slug>...  # seulement celles-ci
 *
 * Inscrit les pages dans sitemap.xml, VALID_HTML_SLUGS et llms.txt.
 * Le contenu de chaque fiche est rédigé à partir de la lecture intégrale du PDF.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const PUB = path.join(ROOT, 'public');
const SLUGS = new Set();
const DATA = path.join(ROOT, 'scripts', 'doc-pages');
const SITE = 'https://profeps.ma';
const TODAY = new Date().toISOString().slice(0, 10);
const HUB = 'textes-officiels-eps-sport-scolaire-maroc.html';
const ONLY = process.argv.slice(2);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = (s) => String(s).replace(/<[^>]+>/g, '');

// ---------------------------------------------------------------------------
// Coquille
// ---------------------------------------------------------------------------
const TPL = 'ar-modakira-014-24-machrouaa-moassassa-mondamij-pei.html';
const tpl = fs.readFileSync(path.join(PUB, TPL), 'utf8');
const cut = (a, b) => {
  const i = tpl.indexOf(a);
  const j = tpl.indexOf(b, i);
  if (i < 0 || j < 0) throw new Error(`Repère introuvable : ${a} / ${b}`);
  return tpl.slice(i, j + b.length);
};
const tplHead = cut('<!DOCTYPE html>', '</head>');
const tplNav = cut('<body', '<!-- PROFEPS_UNIFIED_NAVBAR_END -->');
const tplFooter = cut('<footer class="footer" id="profeps-unified-footer"', '</footer>');

const EXTRA_CSS = `
.dp-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:.75rem;margin:1.25rem 0}
.dp-stat{background:linear-gradient(135deg,#eef2ff,#f8fafc);border:1px solid #c7d2fe;border-radius:16px;padding:1rem;text-align:center}
.dp-stat b{display:block;font-size:1.65rem;font-weight:900;color:#3347D6;line-height:1.1;font-family:'Cairo',sans-serif}
.dp-stat span{font-size:.85rem;color:#334155;font-weight:700}
.dp-steps{list-style:none;margin:1rem 0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:.85rem;counter-reset:dp}
.dp-steps li{position:relative;background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:1.1rem 1rem .95rem;counter-increment:dp}
.dp-steps li::before{content:counter(dp);position:absolute;top:-14px;right:14px;width:30px;height:30px;border-radius:50%;background:#3347D6;color:#fff;font-weight:900;display:flex;align-items:center;justify-content:center;font-size:.9rem;box-shadow:0 4px 10px rgba(51,71,214,.3)}
.dp-steps li b{display:block;font-weight:800;color:#0f172a;margin:.35rem 0 .3rem;font-size:.98rem}
.dp-steps li p{margin:0;font-size:.88rem;color:#475569;line-height:1.65}
.dp-tl{position:relative;margin:1rem 0;padding:0 1.6rem 0 0;list-style:none}
.dp-tl::before{content:"";position:absolute;right:.45rem;top:.3rem;bottom:.3rem;width:3px;background:linear-gradient(#3347D6,#f97316);border-radius:3px}
.dp-tl li{position:relative;margin:0 0 1rem}
.dp-tl li::before{content:"";position:absolute;right:-1.45rem;top:.35rem;width:13px;height:13px;border-radius:50%;background:#fff;border:3px solid #3347D6}
.dp-tl time{display:inline-block;font-weight:900;color:#3347D6;font-size:.86rem;background:#eef2ff;border-radius:8px;padding:.1rem .5rem;margin-bottom:.25rem}
.dp-tl b{display:block;color:#0f172a;font-weight:800}
.dp-tl p{margin:.15rem 0 0;color:#475569;font-size:.9rem;line-height:1.65}
.dp-table-wrap{overflow-x:auto;margin:1rem 0;border:1px solid #e2e8f0;border-radius:14px}
.dp-table{width:100%;border-collapse:collapse;font-size:.9rem;min-width:520px}
.dp-table th{background:#0f172a;color:#fff;font-weight:800;padding:.65rem .75rem;text-align:right}
.dp-table td{padding:.6rem .75rem;border-top:1px solid #e2e8f0;color:#1e293b;vertical-align:top}
.dp-table tr:nth-child(even) td{background:#f8fafc}
.dp-table caption{caption-side:bottom;font-size:.8rem;color:#64748b;padding:.5rem;text-align:right}
.dp-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:.85rem;margin:1rem 0}
.dp-card{background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:1rem;border-top:4px solid #3347D6}
.dp-card:nth-child(3n+2){border-top-color:#f97316}.dp-card:nth-child(3n){border-top-color:#10b981}
.dp-card .dp-ic{font-size:1.6rem;line-height:1}
.dp-card b{display:block;font-weight:800;color:#0f172a;margin:.45rem 0 .3rem}
.dp-card p{margin:0;font-size:.88rem;color:#475569;line-height:1.65}
.dp-callout{border-radius:14px;padding:.95rem 1.1rem;margin:1rem 0;font-size:.93rem;line-height:1.75;border:1px solid #fde68a;background:#fffbeb;color:#78350f}
.dp-callout.info{border-color:#bfdbfe;background:#eff6ff;color:#1e3a8a}
.dp-callout.ok{border-color:#a7f3d0;background:#ecfdf5;color:#064e3b}
.dp-check{list-style:none;padding:0;margin:1rem 0;display:grid;gap:.5rem}
.dp-check li{position:relative;padding:.6rem 2.3rem .6rem .8rem;background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;font-size:.92rem;color:#1e293b;line-height:1.65}
.dp-check li::before{content:"✓";position:absolute;right:.75rem;top:.55rem;width:22px;height:22px;border-radius:50%;background:#10b981;color:#fff;font-weight:900;font-size:.8rem;display:flex;align-items:center;justify-content:center}
.dp-dl-band{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem;margin:2rem 0;padding:1.2rem 1.4rem;border-radius:18px;background:linear-gradient(135deg,#3347D6,#2434A8);color:#fff}
.dp-dl-band b{font-size:1.1rem;font-weight:900}
.dp-dl-band span{display:block;font-size:.85rem;opacity:.85}
.dp-dl-band a{background:#fff;color:#2434A8;font-weight:900;border-radius:12px;padding:.7rem 1.2rem;text-decoration:none;white-space:nowrap}
.dp-toc{display:flex;flex-wrap:wrap;gap:.45rem;margin:1.25rem 0 0}
.dp-toc a{font-size:.82rem;font-weight:800;color:#1e293b;background:#fff;border:1px solid #cbd5e1;border-radius:999px;padding:.35rem .8rem;text-decoration:none}
.dp-src{font-size:.8rem;color:#64748b;margin-top:.5rem}
html[data-theme="dark"] .dp-stat{background:#111827;border-color:#334155}
html[data-theme="dark"] .dp-stat span,html[data-theme="dark"] .dp-steps li p,html[data-theme="dark"] .dp-tl p,html[data-theme="dark"] .dp-card p{color:#cbd5e1}
html[data-theme="dark"] .dp-steps li,html[data-theme="dark"] .dp-card,html[data-theme="dark"] .dp-check li,html[data-theme="dark"] .dp-toc a{background:#111827;border-color:#334155;color:#e2e8f0}
html[data-theme="dark"] .dp-steps li b,html[data-theme="dark"] .dp-tl b,html[data-theme="dark"] .dp-card b{color:#f1f5f9}
html[data-theme="dark"] .dp-tl li::before{background:#0f172a}
html[data-theme="dark"] .dp-tl time{background:#1e293b;color:#a5b4fc}
html[data-theme="dark"] .dp-table td{color:#e2e8f0;border-color:#334155}
html[data-theme="dark"] .dp-table tr:nth-child(even) td{background:#111827}
html[data-theme="dark"] .dp-table-wrap{border-color:#334155}
html[data-theme="dark"] .dp-callout{background:#422006;border-color:#92400e;color:#fde68a}
html[data-theme="dark"] .dp-callout.info{background:#172554;border-color:#1e40af;color:#bfdbfe}
html[data-theme="dark"] .dp-callout.ok{background:#052e16;border-color:#166534;color:#bbf7d0}
@media print{.dp-dl-band,.arch-actions,.dp-toc{display:none}}
`;

// ---------------------------------------------------------------------------
// Blocs de contenu
// ---------------------------------------------------------------------------
function renderBlock(b) {
  switch (b.type) {
    case 'prose': return `<div class="arch-prose">${b.html}</div>`;
    case 'stats': return `<div class="dp-stats">${b.items.map(([v, l]) => `<div class="dp-stat"><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('')}</div>`;
    case 'steps': return `<ol class="dp-steps">${b.items.map(([t, p]) => `<li><b>${esc(t)}</b><p>${p}</p></li>`).join('')}</ol>`;
    case 'timeline': return `<ol class="dp-tl">${b.items.map(([d, t, p]) => `<li><time>${esc(d)}</time><b>${esc(t)}</b>${p ? `<p>${p}</p>` : ''}</li>`).join('')}</ol>`;
    case 'table': return `<div class="dp-table-wrap"><table class="dp-table">${b.caption ? `<caption>${esc(b.caption)}</caption>` : ''}<thead><tr>${b.head.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${b.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    case 'cards': return `<div class="dp-cards">${b.items.map(([i, t, p]) => `<div class="dp-card"><span class="dp-ic" aria-hidden="true">${i}</span><b>${esc(t)}</b><p>${p}</p></div>`).join('')}</div>`;
    case 'check': return `<ul class="dp-check">${b.items.map((x) => `<li>${x}</li>`).join('')}</ul>`;
    case 'callout': return `<div class="dp-callout ${b.tone || ''}">${b.html}</div>`;
    default: throw new Error(`Bloc inconnu : ${b.type}`);
  }
}

function section(id, num, h2, inner) {
  return `    <section class="arch-section" id="${id}">
      <div class="arch-section-head">
        <h2 class="arch-h2">${esc(h2)}</h2>
        <span class="arch-section-num">${esc(num)}</span>
      </div>
      ${inner}
    </section>`;
}

// ---------------------------------------------------------------------------
// Construction d'une page
// ---------------------------------------------------------------------------
function build(d) {
  const url = `${SITE}/${d.slug}.html`;
  const pdfPath = path.join(PUB, d.pdf);
  if (!fs.existsSync(pdfPath)) throw new Error(`${d.slug} : PDF absent ${d.pdf}`);
  const size = fs.statSync(pdfPath).size;
  const mo = size >= 1048576 ? `${(size / 1048576).toFixed(1).replace('.', ',')} Mo` : `${Math.round(size / 1024)} Ko`;
  if (d.title.length > 70) throw new Error(`${d.slug} : titre trop long (${d.title.length})`);
  if (d.desc.length > 165) throw new Error(`${d.slug} : description trop longue (${d.desc.length})`);

  // --- head
  let h = tplHead;
  const set = (re, val) => {
    if (!re.test(h)) throw new Error(`Motif absent du head : ${re}`);
    h = h.replace(re, (_m, a) => a + val);
  };
  h = h.replace(/<title>[^<]*<\/title>/, `<title>${esc(d.title)}</title>`);
  set(/(<meta name="description" content=")[^"]*/, esc(d.desc));
  set(/(<meta name="keywords" content=")[^"]*/, esc(d.keywords || ''));
  set(/(<meta property="og:title" content=")[^"]*/, esc(d.title));
  set(/(<meta property="og:description" content=")[^"]*/, esc(d.desc));
  set(/(<meta property="og:url" content=")[^"]*/, url);
  set(/(<meta name="twitter:title" content=")[^"]*/, esc(d.title));
  set(/(<meta name="twitter:description" content=")[^"]*/, esc(d.desc));
  set(/(<link rel="canonical" href=")[^"]*/, url);
  h = h.replace(/(<link rel="alternate" hreflang="[^"]+" href=")[^"]*/g, `$1${url}`);

  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'الرئيسية ProfEPS', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'النصوص الرسمية للتربية البدنية والرياضة المدرسية', item: `${SITE}/${HUB}` },
          { '@type': 'ListItem', position: 3, name: d.crumb, item: url },
        ],
      },
      {
        '@type': 'Article', '@id': `${url}#article`, headline: strip(d.h1).slice(0, 110), description: d.desc, inLanguage: 'ar',
        url, mainEntityOfPage: url, datePublished: TODAY, dateModified: TODAY,
        author: { '@type': 'Person', name: 'Abdelkhalek ELBOUDANI', url: `${SITE}/a-propos.html` },
        publisher: { '@id': `${SITE}/#organization` }, image: `${SITE}/images/og-profeps-banner.png`,
        about: { '@type': 'Legislation', name: d.official, legislationDate: d.isoDate || undefined, inLanguage: 'ar', encoding: { '@type': 'MediaObject', contentUrl: SITE + d.pdf, encodingFormat: 'application/pdf' } },
      },
      { '@type': 'FAQPage', mainEntity: d.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) },
    ],
  };
  const blocks = [...h.matchAll(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g)].map((m) => m[0]);
  if (!blocks.length) throw new Error('JSON-LD du gabarit absent');
  h = h.replace(blocks[0], () => `<script type="application/ld+json">${JSON.stringify(ld)}</script>`);
  for (const b of blocks.slice(1)) h = h.replace(b, '');
  h = h.replace('</head>', `  <style id="profeps-doc-pages-css">${EXTRA_CSS}</style>\n</head>`);
  if (h.includes(TPL.replace('.html', ''))) throw new Error('Reste du gabarit dans le head');

  // --- corps
  const meta = d.meta.map(([k, v]) => `        <div class="arch-meta-item"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('\n');
  const sections = [];
  sections.push(section('khulasa', '01 · الخلاصة', 'ملخص الوثيقة في دقيقتين',
    `${d.stats ? renderBlock({ type: 'stats', items: d.stats }) : ''}
      <div class="arch-prose">${d.summary.map((p) => `<p>${p}</p>`).join('')}</div>
      ${d.points ? `<div class="arch-points-grid">${d.points.map(([n, t, p]) => `<article class="arch-point-card"><span class="arch-point-num">${esc(n)}</span><h3 class="arch-point-title">${esc(t)}</h3><p class="arch-point-text">${p}</p></article>`).join('')}</div>` : ''}`));
  d.sections.forEach((s, i) => {
    sections.push(section(s.id, `${String(i + 2).padStart(2, '0')} · ${s.num}`, s.h2, s.blocks.map(renderBlock).join('\n      ')));
  });
  const n = d.sections.length + 2;
  sections.push(section('pdf', `${String(n).padStart(2, '0')} · النص الكامل`, 'تصفح النص الرسمي الكامل (PDF)',
    `<div class="arch-pdf-frame-wrap"><iframe class="arch-pdf-object" src="${d.pdf}#view=FitH" loading="lazy" title="${esc(d.official)}" style="width:100%;height:78vh;border:0;border-radius:14px;background:#f1f5f9"></iframe></div>
      <p class="dp-src">إذا لم يظهر القارئ على هاتفك، <a href="${d.pdf}" target="_blank" rel="noopener">افتح الملف PDF مباشرة</a>.</p>`));
  sections.push(section('faq', `${String(n + 1).padStart(2, '0')} · أسئلة شائعة`, 'أسئلة وأجوبة حول الوثيقة',
    `<div class="arch-faq-list">${d.faq.map(([q, a], i) => `<details class="arch-faq-item"${i === 0 ? ' open' : ''}><summary>${esc(q)}</summary><div class="arch-faq-answer"><p>${a}</p></div></details>`).join('')}</div>`));
  for (const [href] of d.related) if (!SLUGS.has(href.replace(/\.html$/, "")) && !fs.existsSync(path.join(PUB, href))) throw new Error(`${d.slug} : lien associé absent ${href}`);
  sections.push(section('marajie', `${String(n + 2).padStart(2, '0')} · وثائق مرتبطة`, 'نصوص ومحتويات مرتبطة',
    `<div class="arch-links-grid">${d.related.map(([href, t, k]) => `<a class="arch-rel-card" href="/${href}"><span class="arch-rel-kicker">${esc(k || 'ProfEPS')}</span><span class="arch-rel-title">${esc(t)}</span><span class="arch-rel-cta">اقرأ ←</span></a>`).join('')}</div>`));

  const toc = [['khulasa', 'الخلاصة'], ...d.sections.map((s) => [s.id, s.toc || s.h2]), ['pdf', 'النص الكامل'], ['faq', 'أسئلة شائعة']];
  const main = `
  <main class="arch-main" lang="ar" dir="rtl">
    <nav class="arch-breadcrumb" aria-label="Fil d'Ariane">
      <a href="/">الرئيسية</a>
      <span class="arch-bc-sep" aria-hidden="true">/</span>
      <a href="/${HUB}">النصوص الرسمية للتربية البدنية والرياضة المدرسية</a>
      <span class="arch-bc-sep" aria-hidden="true">/</span>
      <span>${esc(d.crumb)}</span>
    </nav>

    <header class="arch-hero">
      <span class="arch-kicker">${esc(d.kicker)}</span>
      <h1 class="arch-h1">${esc(d.h1)}</h1>
      <p class="arch-alt-title" dir="ltr" lang="fr">${esc(d.fr)}</p>
      <p class="arch-lead">${d.lead}</p>
      <dl class="arch-meta-dl">
${meta}
        <div class="arch-meta-item"><dt>الملف</dt><dd>PDF · ${d.pages} صفحة · ${mo}</dd></div>
      </dl>
      <div class="arch-actions">
        <a href="${d.pdf}" download class="arch-btn arch-btn-primary"><span>📥 تحميل الوثيقة PDF (${mo})</span></a>
        <a href="${d.pdf}" target="_blank" rel="noopener" class="arch-btn"><span>فتح في نافذة جديدة</span></a>
        <button type="button" class="arch-btn" id="copyCitationBtn" data-citation="${esc(d.official)} — ${url}"><span>نسخ المرجع والرابط</span></button>
      </div>
      <nav class="dp-toc" aria-label="محتويات الصفحة">${toc.map(([id, t]) => `<a href="#${id}">${esc(t)}</a>`).join('')}</nav>
    </header>

${sections.join('\n\n')}

    <div class="dp-dl-band"><div><b>${esc(d.crumb)}</b><span>النص الرسمي الكامل · ${d.pages} صفحة · ${mo} · مجاناً</span></div><a href="${d.pdf}" download>📥 تحميل PDF</a></div>
    <p class="dp-src">هذه الصفحة شرح مبسط أعدّه فريق ProfEPS.ma اعتماداً على النص الرسمي. في حال وجود اختلاف، يُعتمد النص الصادر عن الوزارة أو المنشور في الجريدة الرسمية. آخر تحديث: ${TODAY.split('-').reverse().join('/')}.</p>
  </main>

  <div class="arch-toast" id="archToast" role="status" aria-live="polite">تم نسخ المرجع والرابط</div>
  <script>
    (function(){
      var b=document.getElementById('copyCitationBtn'),t=document.getElementById('archToast');
      if(!b)return;
      b.addEventListener('click',function(){
        var s=b.getAttribute('data-citation');
        var ok=function(){if(t){t.classList.add('visible');setTimeout(function(){t.classList.remove('visible');},2200);}};
        if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(s).then(ok,ok);}else{ok();}
      });
    })();
  </script>
`;
  const page = `${h}\n${tplNav.replace(/data-current-file="[^"]*"/, `data-current-file="${d.slug}.html"`)}\n${main}\n  ${tplFooter}\n</body>\n</html>\n`;
  fs.writeFileSync(path.join(PUB, `${d.slug}.html`), page);
  return { url, title: d.title, desc: d.desc };
}

// ---------------------------------------------------------------------------
const files = fs.readdirSync(DATA).filter((f) => f.endsWith('.mjs')).sort();
const docs = [];
for (const f of files) {
  const d = (await import(pathToFileURL(path.join(DATA, f)).href)).default;
  docs.push(d);
}
const slugs = SLUGS;
for (const d of docs) {
  if (slugs.has(d.slug)) throw new Error(`Slug en double : ${d.slug}`);
  slugs.add(d.slug);
}
const built = [];
for (const d of docs) {
  if (ONLY.length && !ONLY.includes(d.slug)) continue;
  built.push({ slug: d.slug, ...build(d) });
  console.log(`✔ ${d.slug}.html (${d.title.length} car.)`);
}

// Registre lu par le hub et la bibliothèque : PDF -> page.
fs.writeFileSync(path.join(DATA, 'index.json'), JSON.stringify(docs.map((d) => ({ slug: d.slug, pdf: d.pdf, crumb: d.crumb, cat: d.cat || '' })), null, 1));

const smPath = path.join(PUB, 'sitemap.xml');
let sm = fs.readFileSync(smPath, 'utf8');
const mwPath = path.join(ROOT, 'functions', '_middleware.js');
let mw = fs.readFileSync(mwPath, 'utf8');
const llPath = path.join(PUB, 'llms.txt');
let ll = fs.readFileSync(llPath, 'utf8');
for (const b of built) {
  if (!sm.includes(`<loc>${b.url}</loc>`)) sm = sm.replace('</urlset>', `  <url>\n    <loc>${b.url}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>yearly</changefreq>\n    <priority>0.80</priority>\n  </url>\n</urlset>`);
  if (!mw.includes(`'${b.slug}'`)) {
    mw = mw.replace(/'(\r?\n)\]\);(\s*const LEGACY_REDIRECTS)/, (_m, nl, rest) => `',${nl}  '${b.slug}'${nl}]);${rest}`);
    if (!mw.includes(`'${b.slug}'`)) throw new Error('Insertion dans VALID_HTML_SLUGS impossible');
  }
  if (!ll.includes(b.url)) ll = `${ll.trimEnd()}\n- [${b.title}](${b.url}): ${b.desc}\n`;
}
fs.writeFileSync(smPath, sm);
fs.writeFileSync(mwPath, mw);
fs.writeFileSync(llPath, ll);
console.log(`Registres mis à jour (${built.length} page(s)).`);
