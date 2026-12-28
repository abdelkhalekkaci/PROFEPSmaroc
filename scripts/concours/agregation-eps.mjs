/**
 * agregation-eps.mjs — content of public/sujets-agregation-eps.html (French agrégation d'EPS papers, no Moroccan one exists online).
 * The papers are in data/concours/agregation-eps.json, copied from the official papers. Page built by build-hub.mjs.
 * Run directly to rebuild the PDF:  NODE_PATH=<dir with puppeteer-core> node scripts/concours/agregation-eps.mjs <browserPath>
 */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const SUBJECTS = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/concours/agregation-eps.json'), 'utf8'));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const TESTS = [ // [key, label, duration, what it asks]
  ['e1', 'Agrégation externe, première épreuve', '6 heures', 'Activités physiques sportives et artistiques et civilisations. La question porte sur l’évolution de l’EPS à partir d’une citation.'],
  ['e2', 'Agrégation externe, seconde épreuve', '7 heures', 'Éducation physique et sportive et développement de la personne. La question porte sur les apprentissages des élèves.'],
  ['i1', 'Agrégation interne, première épreuve', '6 heures', 'Dissertation sur l’évolution de l’EPS et du métier d’enseignant.'],
  ['i2', 'Agrégation interne, seconde épreuve', '6 heures', 'Composition à partir d’un dossier d’établissement. Le dossier n’est pas reproduit ici.'],
];
const n = SUBJECTS.length, years = SUBJECTS.map(s => s.year), from = Math.min(...years), to = Math.max(...years);
const PDF = 'pdf/annales/agregation-eps-sujets.pdf';
const list = k => SUBJECTS.filter(s => s.test === k);
const subject = s => `${s.quote ? `<blockquote><p>${esc(s.quote)}</p>${s.source ? `<footer>${esc(s.source)}</footer>` : ''}</blockquote>` : s.source ? `<p class="ctx">${esc(s.source)}.</p>` : ''}<p class="ask">${esc(s.ask)}</p>`;
const FRANCE = 'Ces sujets viennent du concours français. Ils ne sont pas des sujets marocains.';

export const EPS = {
  file: 'sujets-agregation-eps.html', n, nav: 'Agrégation EPS',
  title: `Agrégation EPS : ${n} sujets d’écrit ${from}-${to} en PDF`,
  desc: `${n} sujets d’écrit de l’agrégation d’EPS, externe et interne, de ${from} à ${to}, en PDF. Questions exactes, durées et situation de l’agrégation d’EPS au Maroc.`,
  faq: [
    ['L’agrégation d’EPS existe-t-elle au Maroc ?', 'Elle a existé : un document du ministère compte 107 agrégés d’EPS jusqu’à la session 1999. En revanche, les annonces de septembre 2025 pour l’entrée au cycle de préparation ne citent pas l’EPS. Vérifiez chaque année les notes publiées sur men.gov.ma.'],
    ['Existe-t-il un sujet marocain d’agrégation en EPS ?', 'Nous n’en avons trouvé aucun en ligne. Si vous en avez un, envoyez-le à ProfEPS : nous le publierons avec un corrigé.'],
    ['Ces sujets ont-ils un corrigé ?', 'Pas encore sur cette page. En France, le jury publie chaque année un rapport qui explique ce qu’il attendait. Ces rapports sont sur devenirenseignant.gouv.fr.'],
  ],
};
export const epsHtml = ({ hub, agreg, faq }) => `<main class="cx">
<header class="cx-hero cx-hero--page" data-tone="slate"><div class="cx-wrap">
<nav class="cx-crumb" aria-label="Fil d’Ariane"><a href="/">Accueil</a><span aria-hidden="true">/</span><a href="${hub}">Concours Taalim</a><span aria-hidden="true">/</span><a href="${agreg}">Agrégation</a><span aria-hidden="true">/</span><span aria-current="page">EPS</span></nav>
<h1>Agrégation d’EPS&nbsp;: ${n} sujets d’écrit en PDF</h1>
<p>Les sujets du concours français, externe et interne, pour s’entraîner à la dissertation en EPS. Nous n’avons trouvé aucun sujet marocain en ligne.</p>
<ul class="cx-facts"><li><b>${n}</b>sujets</li><li><b>${from} à ${to}</b>sessions</li></ul>
</div></header>
<div class="cx-wrap cx-page">
<div class="cx-main">
<section id="telecharger">
<h2>Tous les sujets en un PDF</h2>
<p>${FRANCE} Les questions sont reprises mot à mot ; trois textes d’appui sont résumés ou signalés comme incomplets, et les dossiers d’établissement ne sont pas reproduits.</p>
<p><a class="cx-dl" href="/${PDF}" download>Télécharger le PDF (${Math.round(fs.statSync(path.join(ROOT, 'public', PDF)).size / 1024)} Ko)</a></p>
</section>
<section id="sujets">
<h2>Les sujets</h2>
${TESTS.map(([k, label, , what], i) => `<details class="cx-group" id="${k}"${i ? '' : ' open'}><summary>${label} <span>${list(k).length} sujets</span></summary>
<div class="cx-subjects"><p>${what}</p>
${list(k).map(s => `<article><h3>Session ${s.year}</h3>${subject(s)}</article>`).join('\n')}
</div></details>`).join('\n')}
</section>
<section id="epreuves">
<h2>Les épreuves écrites</h2>
<table><thead><tr><th scope="col">Épreuve</th><th scope="col">Durée</th></tr></thead><tbody>
${TESTS.map(([, l, d]) => `<tr><th scope="row">${l}</th><td>${d}</td></tr>`).join('\n')}
</tbody></table>
</section>
<section class="cx-text" id="maroc">
<h2>L’agrégation d’EPS au Maroc</h2>
<ul><li>Un document du ministère compte 107 agrégés d’EPS jusqu’à la session 1999.</li><li>À cette époque, les présidents des jurys préparaient l’écrit d’EPS après concertation avec les jurys mixtes maroco-français. Les sujets n’étaient donc pas ceux du concours français.</li><li>En septembre 2025, l’entrée au cycle de préparation était ouverte en mathématiques, sciences physiques, français, économie et gestion, sciences industrielles et informatique. L’EPS n’y figurait pas.</li></ul>
</section>
<section id="questions">
<h2>Questions fréquentes</h2>
${faq}
</section>
</div>
<aside class="cx-side">
<nav aria-label="Sujets par épreuve"><h3>Aller à</h3><ul>${TESTS.map(([k, l]) => `<li><a href="#${k}">${l.replace('Agrégation ', '').replace(/^./, c => c.toUpperCase())}<span>${list(k).length}</span></a></li>`).join('')}</ul></nav>
<nav aria-label="Guides"><h3>À lire aussi</h3><ul><li><a href="${agreg}">Agrégation, autres disciplines</a></li><li><a href="/sujets-corriges-concours-inspection.html">Sujets d’inspection</a></li><li><a href="/qcm-didactique-eps-maroc.html">QCM de didactique de l’EPS</a></li></ul></nav>
</aside>
</div>
</main>`;

if (path.resolve(process.argv[1] || '') === fileURLToPath(import.meta.url)) {
  const puppeteer = createRequire(import.meta.url)('puppeteer-core');
  const css = 'body{font:10.5pt/1.5 "Segoe UI",Arial,sans-serif;color:#0f172a;margin:0}h1{font-size:18pt;margin:0 0 4px}h2{font-size:13pt;color:#3347D6;margin:0 0 4px}section+section{break-before:page}article{break-inside:avoid;margin:14px 0 0}h3{font-size:11pt;margin:0 0 4px}blockquote{margin:0 0 6px;padding:8px 12px;background:#f1f5f9;border-radius:6px}blockquote p,.ctx{margin:0}blockquote footer,.ctx{font-size:9pt;color:#475569}.ask{font-weight:600;margin:4px 0 0}';
  const html = `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>Agrégation d’EPS, sujets d’écrit ${from} à ${to}</title><style>${css}</style></head><body><h1>Agrégation d’EPS&nbsp;: sujets d’écrit ${from} à ${to}</h1><p>${FRANCE} Énoncés publiés par le ministère français de l’Éducation nationale, repris par ProfEPS.</p>${TESTS.map(([k, l, d, w]) => `<section><h2>${l} (${d})</h2><p>${w}</p>${list(k).map(s => `<article><h3>Session ${s.year}</h3>${subject(s)}</article>`).join('')}</section>`).join('')}</body></html>`;
  const bar = 'width:100%;font:8pt Arial,sans-serif;padding:0 14mm;color:#475569;display:flex;justify-content:space-between';
  const b = await puppeteer.launch({ executablePath: process.argv[2], headless: true });
  const p = await b.newPage();
  await p.setContent(html, { waitUntil: 'load' });
  await p.pdf({ path: path.join(ROOT, 'public', PDF), format: 'A4', printBackground: true, displayHeaderFooter: true, headerTemplate: `<div style="${bar}"><b>ProfEPS.ma</b><span>Agrégation d’EPS</span></div>`, footerTemplate: `<div style="${bar}"><span>profeps.ma, gratuit</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`, margin: { top: '20mm', bottom: '18mm', left: '14mm', right: '14mm' } });
  await b.close();
}
