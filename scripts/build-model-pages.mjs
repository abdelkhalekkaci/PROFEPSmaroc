#!/usr/bin/env node
/**
 * Génère une page en français pour chaque modèle ProfEPS à imprimer décrit dans
 * scripts/model-pages/*.mjs (fiche de séance, cycle, cours, feuilles de match).
 * Sur le hub des textes officiels, la carte d'un modèle mène à cette page, et le
 * téléchargement se fait depuis la page.
 *
 * Coquille : public/loi-cadre-51-17-systeme-education-formation-maroc.html (design « arch- », LTR).
 *
 *   node scripts/build-model-pages.mjs            # toutes les pages
 *   node scripts/build-model-pages.mjs <slug>...  # seulement celles-ci
 *
 * Inscrit les pages dans sitemap.xml, VALID_HTML_SLUGS et llms.txt, et écrit
 * scripts/model-pages/index.json (PDF -> page) lu par build-textes-officiels.mjs.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { EXTRA_CSS, renderBlock, esc } from './lib/doc-blocks.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const PUB = path.join(ROOT, 'public');
const DATA = path.join(ROOT, 'scripts', 'model-pages');
const SITE = 'https://profeps.ma';
const TODAY = new Date().toISOString().slice(0, 10);
const HUB = 'textes-officiels-eps-sport-scolaire-maroc.html';
const HUB_NAME = 'Textes officiels et modèles EPS';
const ONLY = process.argv.slice(2);
const strip = (s) => String(s).replace(/<[^>]+>/g, '');

// ---------------------------------------------------------------------------
// Coquille
// ---------------------------------------------------------------------------
const TPL = 'loi-cadre-51-17-systeme-education-formation-maroc.html';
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

// Les blocs partagés sont dessinés pour l'arabe (RTL) : on les retourne en LTR.
const LTR_CSS = `
.arch-main[dir="ltr"] .dp-steps li::before{right:auto;left:14px}
.arch-main[dir="ltr"] .dp-tl{padding:0 0 0 1.6rem}
.arch-main[dir="ltr"] .dp-tl::before{right:auto;left:.45rem}
.arch-main[dir="ltr"] .dp-tl li::before{right:auto;left:-1.45rem}
.arch-main[dir="ltr"] .dp-table th,.arch-main[dir="ltr"] .dp-table caption{text-align:left}
.arch-main[dir="ltr"] .dp-check li{padding:.6rem .8rem .6rem 2.3rem}
.arch-main[dir="ltr"] .dp-check li::before{right:auto;left:.75rem}
.dp-hero-dl{display:flex;flex-wrap:wrap;gap:.6rem;align-items:center;margin-top:1rem}
.dp-hero-dl small{color:#64748b;font-size:.82rem}
`;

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
function build(d, slugs) {
  const url = `${SITE}/${d.slug}.html`;
  // Page sans PDF unique (hub) : d.cta = [[href, libellé], ...] remplace les boutons de téléchargement.
  const hasPdf = Boolean(d.pdf);
  if (hasPdf && !fs.existsSync(path.join(PUB, d.pdf))) throw new Error(`${d.slug} : PDF absent ${d.pdf}`);
  if (d.alsoPdf && !fs.existsSync(path.join(PUB, d.alsoPdf[0]))) throw new Error(`${d.slug} : PDF absent ${d.alsoPdf[0]}`);
  if (!hasPdf && !(d.cta && d.cta.length)) throw new Error(`${d.slug} : ni pdf ni cta`);
  const size = hasPdf ? fs.statSync(path.join(PUB, d.pdf)).size : 0;
  const mo = size >= 1048576 ? `${(size / 1048576).toFixed(1).replace('.', ',')} Mo` : `${Math.round(size / 1024)} Ko`;
  if (d.title.length > 70) throw new Error(`${d.slug} : titre trop long (${d.title.length})`);
  if (d.desc.length > 165) throw new Error(`${d.slug} : description trop longue (${d.desc.length})`);
  const pages = `${d.pages} page${d.pages > 1 ? 's' : ''}`;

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
          { '@type': 'ListItem', position: 1, name: 'Accueil ProfEPS', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: HUB_NAME, item: `${SITE}/${HUB}` },
          { '@type': 'ListItem', position: 3, name: d.crumb, item: url },
        ],
      },
      {
        '@type': 'Article', '@id': `${url}#article`, headline: strip(d.h1).slice(0, 110), description: d.desc, inLanguage: 'fr',
        url, mainEntityOfPage: url, datePublished: TODAY, dateModified: TODAY,
        author: { '@type': 'Person', name: 'Abdelkhalek ELBOUDANI', url: `${SITE}/a-propos.html` },
        publisher: { '@id': `${SITE}/#organization` }, image: `${SITE}/images/og-profeps-banner.png`,
        ...(hasPdf ? { associatedMedia: { '@type': 'DigitalDocument', name: d.crumb, encodingFormat: 'application/pdf', contentUrl: SITE + d.pdf, inLanguage: 'fr', isAccessibleForFree: true } } : {}),
      },
      { '@type': 'FAQPage', mainEntity: d.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) },
    ],
  };
  const blocks = [...h.matchAll(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g)].map((m) => m[0]);
  if (!blocks.length) throw new Error('JSON-LD du gabarit absent');
  h = h.replace(blocks[0], () => `<script type="application/ld+json">${JSON.stringify(ld)}</script>`);
  for (const b of blocks.slice(1)) h = h.replace(b, '');
  h = h.replace('</head>', `  <style id="profeps-doc-pages-css">${EXTRA_CSS}${LTR_CSS}</style>\n</head>`);
  if (/51[.-]17/.test(h)) throw new Error('Reste du gabarit dans le head');

  // --- corps
  const meta = d.meta.map(([k, v]) => `        <div class="arch-meta-item"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('\n');
  const sections = [];
  sections.push(section('essentiel', '01 · L’essentiel', d.summaryH2 || 'Ce que contient le modèle',
    `${d.stats ? renderBlock({ type: 'stats', items: d.stats }) : ''}
      <div class="arch-prose">${d.summary.map((p) => `<p>${p}</p>`).join('')}</div>
      ${d.points ? `<div class="arch-points-grid">${d.points.map(([n, t, p]) => `<article class="arch-point-card"><span class="arch-point-num">${esc(n)}</span><h3 class="arch-point-title">${esc(t)}</h3><p class="arch-point-text">${p}</p></article>`).join('')}</div>` : ''}`));
  d.sections.forEach((s, i) => {
    sections.push(section(s.id, `${String(i + 2).padStart(2, '0')} · ${s.num}`, s.h2, s.blocks.map(renderBlock).join('\n      ')));
  });
  const n = d.sections.length + 2;
  if (hasPdf) sections.push(section('apercu', `${String(n).padStart(2, '0')} · Aperçu`, 'Aperçu du PDF',
    `<div class="arch-pdf-frame-wrap"><iframe class="arch-pdf-object" src="${d.pdf}#view=FitH" loading="lazy" title="${esc(d.crumb)} (PDF)" style="width:100%;height:78vh;border:0;border-radius:14px;background:#f1f5f9"></iframe></div>
      <p class="dp-src">Si l’aperçu ne s’affiche pas sur votre téléphone, <a href="${d.pdf}" target="_blank" rel="noopener">ouvrez le PDF directement</a>.</p>`));
  const nf = hasPdf ? n + 1 : n;
  sections.push(section('faq', `${String(nf).padStart(2, '0')} · Questions`, 'Questions fréquentes',
    `<div class="arch-faq-list">${d.faq.map(([q, a], i) => `<details class="arch-faq-item"${i === 0 ? ' open' : ''}><summary>${esc(q)}</summary><div class="arch-faq-answer"><p>${a}</p></div></details>`).join('')}</div>`));
  for (const [href] of d.related) if (!slugs.has(href.replace(/\.html$/, '')) && !fs.existsSync(path.join(PUB, href))) throw new Error(`${d.slug} : lien associé absent ${href}`);
  sections.push(section('liens', `${String(nf + 1).padStart(2, '0')} · Pour aller plus loin`, 'Pages et outils liés',
    `<div class="arch-links-grid">${d.related.map(([href, t, k]) => `<a class="arch-rel-card" href="/${href}"><span class="arch-rel-kicker">${esc(k || 'ProfEPS')}</span><span class="arch-rel-title">${esc(t)}</span><span class="arch-rel-cta">Voir →</span></a>`).join('')}</div>`));

  const toc = [['essentiel', 'L’essentiel'], ...d.sections.map((s) => [s.id, s.toc || s.h2]), ...(hasPdf ? [['apercu', 'Aperçu']] : []), ['faq', 'Questions']];
  const main = `
  <main class="arch-main" lang="fr" dir="ltr">
    <nav class="arch-breadcrumb" aria-label="Fil d'Ariane">
      <a href="/">Accueil</a>
      <span class="arch-bc-sep" aria-hidden="true">/</span>
      <a href="/${HUB}">${esc(HUB_NAME)}</a>
      <span class="arch-bc-sep" aria-hidden="true">/</span>
      <span>${esc(d.crumb)}</span>
    </nav>

    <header class="arch-hero">
      <span class="arch-kicker">${esc(d.kicker)}</span>
      <h1 class="arch-h1">${esc(d.h1)}</h1>
      ${d.ar ? `<p class="arch-alt-title" dir="rtl" lang="ar">${esc(d.ar)}</p>` : ''}
      <p class="arch-lead">${d.lead}</p>
      <dl class="arch-meta-dl">
${meta}
${hasPdf ? `        <div class="arch-meta-item"><dt>Fichier</dt><dd>PDF · ${pages} · ${mo}</dd></div>` : ''}
      </dl>
      <div class="arch-actions">
${hasPdf ? `        <a href="${d.pdf}" download class="arch-btn arch-btn-primary"><span>📥 ${esc(d.pdfLabel || 'Télécharger le PDF')} (${mo})</span></a>
${d.alsoPdf ? `        <a href="${d.alsoPdf[0]}" download class="arch-btn arch-btn-primary"><span>📥 ${esc(d.alsoPdf[1])}</span></a>` : `        <a href="${d.pdf}" target="_blank" rel="noopener" class="arch-btn"><span>Ouvrir pour imprimer</span></a>`}`
          : d.cta.map(([href, t], i) => `        <a href="/${href}" class="arch-btn${i === 0 ? ' arch-btn-primary' : ''}"><span>${esc(t)}</span></a>`).join('\n')}
        <button type="button" class="arch-btn" id="copyCitationBtn" data-citation="${esc(d.crumb)} (ProfEPS.ma) : ${url}"><span>Copier le lien</span></button>
      </div>
      <nav class="dp-toc" aria-label="Sommaire de la page">${toc.map(([id, t]) => `<a href="#${id}">${esc(t)}</a>`).join('')}</nav>
    </header>

${sections.join('\n\n')}

    ${hasPdf ? `<div class="dp-dl-band"><div><b>${esc(d.crumb)}</b><span>PDF · ${pages} · ${mo} · gratuit, format A4</span></div><a href="${d.pdf}" download>📥 ${esc(d.pdfLabel || 'Télécharger le PDF')}</a>${d.alsoPdf ? `<a href="${d.alsoPdf[0]}" download style="margin-left:.5rem">📥 ${esc(d.alsoPdf[1])}</a>` : ''}</div>`
      : `<div class="dp-dl-band"><div><b>${esc(d.crumb)}</b><span>${esc(d.ctaNote || 'Gratuit, à imprimer')}</span></div><a href="/${d.cta[0][0]}">${esc(d.cta[0][1])}</a></div>`}
    <p class="dp-src">${d.note || 'Modèle original ProfEPS.ma, libre d’utilisation en classe et en club avec mention de la source.'} Dernière mise à jour : ${TODAY.split('-').reverse().join('/')}.</p>
  </main>

  <div class="arch-toast" id="archToast" role="status" aria-live="polite">Lien copié</div>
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
const docs = [];
for (const f of fs.readdirSync(DATA).filter((x) => x.endsWith('.mjs')).sort()) {
  docs.push((await import(pathToFileURL(path.join(DATA, f)).href)).default);
}
const slugs = new Set();
for (const d of docs) {
  if (slugs.has(d.slug)) throw new Error(`Slug en double : ${d.slug}`);
  slugs.add(d.slug);
}
const built = [];
for (const d of docs) {
  if (ONLY.length && !ONLY.includes(d.slug)) continue;
  built.push({ slug: d.slug, ...build(d, slugs) });
  console.log(`✔ ${d.slug}.html (${d.title.length} car.)`);
}

// Registre lu par le hub : PDF -> page.
fs.writeFileSync(path.join(DATA, 'index.json'), JSON.stringify(docs.filter((d) => d.pdf).flatMap((d) => [d.pdf, ...(d.alsoPdf ? [d.alsoPdf[0]] : [])].map((pdf) => ({ slug: d.slug, pdf, crumb: d.crumb }))), null, 1));

const smPath = path.join(PUB, 'sitemap.xml');
let sm = fs.readFileSync(smPath, 'utf8');
const mwPath = path.join(ROOT, 'functions', '_middleware.js');
let mw = fs.readFileSync(mwPath, 'utf8');
const llPath = path.join(PUB, 'llms.txt');
let ll = fs.readFileSync(llPath, 'utf8');
for (const b of built) {
  if (!sm.includes(`<loc>${b.url}</loc>`)) sm = sm.replace('</urlset>', `  <url>\n    <loc>${b.url}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>yearly</changefreq>\n    <priority>0.70</priority>\n  </url>\n</urlset>`);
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
