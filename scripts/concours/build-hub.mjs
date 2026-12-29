/**
 * build-hub.mjs — builds the Concours Taalim hub (concours-crmef-hub.html) and one page per type of exam
 * (sujets-corriges-*.html) from data/annales/*.json and scripts/concours/types.mjs.
 *   - the hub keeps its own shell (navbar, footer, end ad); the exam pages reuse it with their own head and content
 *   - the paid pack promo and the ebook strip already in the hub are kept as they are
 *   - writes public/assets/concours-index.json (hub search), adds the pages to the middleware and the sitemap
 * Every PDF link opens the document page (#telecharger), never the file.
 * Fails if a paper has no group or a linked page is missing. Idempotent.  node scripts/concours/build-hub.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { TYPES, DOCS, COMMON, QCM } from './types.mjs';
import { EPS, epsHtml } from './agregation-eps.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const PUB = path.join(ROOT, 'public');
const HUB = 'concours-crmef-hub.html';
const { sessions, next: NEXT } = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/concours/sessions.json'), 'utf8'));
const AGE = sessions.find(s => s.id === 'crmef-2026-11').ageMax;
const date = a => (a.session.match(/\d{4}(?:-\d{2})?/) || ['0'])[0];
const ANNALES = fs.readdirSync(path.join(ROOT, 'data/annales')).filter(f => f.endsWith('.json'))
  .map(f => JSON.parse(fs.readFileSync(path.join(ROOT, 'data/annales', f), 'utf8')))
  .sort((a, b) => date(b).localeCompare(date(a)) || a.id.localeCompare(b.id));

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const h1 = s => esc(s).replace(/ :/g, '&nbsp;:');
const MONTHS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const when = a => { const [y, m] = date(a).split('-'); return m ? `${MONTHS[m - 1]} ${y}` : y; };
const plural = (n, w) => `${n} ${w}${n > 1 ? 's' : ''}`;
const span = list => { const y = list.map(a => date(a).slice(0, 4)).sort(); return y[0] === y.at(-1) ? y[0] : `${y[0]} à ${y.at(-1)}`; };
const PAGES = [...TYPES.filter(t => t.page).map(t => t.page), EPS.file.replace('.html', '')];
const NEW = new Set(PAGES.map(p => `${p}.html`));
const page = f => { if (!NEW.has(f) && !fs.existsSync(path.join(PUB, f))) throw new Error(`Page absente : ${f}`); return `/${f}`; };
const ver = f => crypto.createHash('md5').update(fs.readFileSync(path.join(PUB, f), 'utf8').replace(/\r\n/g, '\n')).digest('hex').slice(0, 8);
const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16M13 5l7 7-7 7"/></svg>';
const keys = a => `${a.id.replace(/-/g, ' ')} ${a.specialite}${a.id.includes('sciences-sociales') ? ' histoire geographie' : ''}${a.id.includes('maths') ? ' mathematiques' : ''}`;

// ---- papers per type and per group
const orphan = ANNALES.filter(a => !TYPES.some(t => t.serie === a.serie));
if (orphan.length) throw new Error(`Série inconnue : ${orphan.map(a => a.id).join(', ')}`);
for (const t of TYPES) {
  t.list = ANNALES.filter(a => a.serie === t.serie);
  const left = new Set(t.list);
  t.sets = t.groups.map(([label, test], i) => {
    const list = [...left].filter(test);
    list.forEach(a => left.delete(a));
    if (!list.length) throw new Error(`Groupe vide : ${t.id} / ${label}`);
    return { label, list, id: `partie-${i + 1}` };
  });
  if (left.size) throw new Error(`Sujets sans groupe (${t.id}) : ${[...left].map(a => a.id).join(', ')}`);
}
const CRMEF = TYPES[0];

// ---- shared pieces
const row = a => {
  const ar = a.lang === 'ar', n = a.questions.length, url = page(`${a.slug}.html`);
  return `<li data-k="${esc(keys(a))}"><span class="when">${when(a)}</span><a class="what" href="${url}"${ar ? ' lang="ar" dir="rtl"' : ''}>${esc(a.h1)}</a><span class="info">${a.sansCorrige ? `${plural(n, 'question')}, sans corrigé` : n ? `${plural(n, 'question')}, à faire en ligne` : 'Sujet rédigé, avec plan corrigé'}${ar ? ', en arabe' : ''}</span><a class="pdf" href="${url}#telecharger" aria-label="${esc(`PDF : ${a.h1}`)}">PDF</a></li>`;
};
const groups = (t, open) => t.sets.map((g, i) => `<details class="cx-group" id="${t.page ? '' : 'crmef-'}${g.id}"${open(i) ? ' open' : ''}><summary>${esc(g.label)} <span>${plural(g.list.length, 'sujet')}, ${span(g.list)}</span></summary>
<ul class="cx-list">
${g.list.map(row).join('\n')}
</ul></details>`).join('\n');
const docs = list => `<ul class="cx-docs">
${list.map(k => { const [slug, title, note] = DOCS[k]; return `<li><a href="${page(`${slug}.html`)}">${esc(title)}<span>${esc(note)}</span></a></li>`; }).join('\n')}
</ul>`;
const links = list => `<ul class="cx-links">${list.map(([h, l, ar]) => `<li><a href="${page(h)}"${ar ? ' lang="ar" dir="rtl"' : ''}>${esc(l)}</a></li>`).join('')}</ul>`;
const faq = list => `<div class="cx-faq">
${list.map(([q, r, ar]) => `<details${ar ? ' lang="ar" dir="rtl"' : ''}><summary>${esc(q)}</summary><p>${esc(r)}</p></details>`).join('\n')}
</div>`;
const typeUrl = t => t.page ? page(`${t.page}.html`) : `#${t.id}`;

// ---- hub content
const CORR = ANNALES.filter(a => !a.sansCorrige).length, SANS = ANNALES.length - CORR; // papers with / without an answer key
const HUB_TITLE = `Concours Taalim ${NEXT.year} (CRMEF) : sujets corrigés en PDF`; // the only place with the next session year
const HUB_DESC = `Préparez le concours Taalim (CRMEF) : ${CORR} sujets corrigés en PDF, descriptif officiel des épreuves et QCM. Inspection, administration, examen pro.`;
const HUB_FAQ = [
  ['Comment s’inscrire au concours Taalim (CRMEF) ?', `L’inscription se fait uniquement en ligne, sur le portail officiel wolouj.men.gov.ma, pendant la période fixée par l’annonce du ministère. Vérifiez les conditions dans cette annonce : à la dernière session, l’âge maximum était de ${AGE} ans.`],
  ['Où trouver le descriptif (tawsif, التوصيف) du concours Taalim en PDF ?', 'Le tawsif, ou cadre de référence, fixe les domaines de chaque épreuve et leur poids. Les cadres de l’EPS et des sciences de l’éducation sont dans la section « Concours CRMEF » de cette page, avec une explication et le PDF officiel. Ceux des autres matières sont publiés sur men.gov.ma.'],
  ['Où consulter les résultats du concours Taalim ?', 'Chaque académie régionale (AREF) publie ses listes : présélection, admissibles à l’oral, puis admis. Elles sont relayées sur wolouj.men.gov.ma.'],
  ['Les corrigés sont-ils officiels ?', 'Non, sauf mention contraire. Les corrigés sont rédigés par ProfEPS et peuvent contenir des erreurs. Quand les éléments de réponse officiels existent, la page du sujet le précise.'],
  ['ما هي التوجيهات التربوية المعتمدة في مباراة التعليم تخصص التربية البدنية؟', 'التوجيهات التربوية لسنة 2009 بالنسبة للثانوي الإعدادي، والتوجيهات التربوية لسنة 2007 بالنسبة للثانوي التأهيلي، إضافة إلى الإطار المرجعي الرسمي لكل اختبار.', 1],
];

const hubHtml = (ebook, pack, v) => `<main class="cx">
<header class="cx-hero cx-hero--hub"><div class="cx-wrap">
<h1>Concours Taalim (CRMEF)&nbsp;: <mark>${CORR} sujets corrigés</mark> en PDF</h1>
<p>Tous les concours et examens du ministère de l’Éducation nationale au Maroc, ${SANS ? `${SANS} sujets de plus sans corrigé, ` : ''}avec le descriptif officiel des épreuves (<span lang="ar">التوصيف</span>) et des QCM par matière.</p>
<div class="cx-search">
<label for="cx-q">Chercher un sujet</label>
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg>
<input type="search" id="cx-q" data-v="${v}" placeholder="Matière, année, épreuve" autocomplete="off">
<div class="cx-found" id="cx-found" aria-live="polite" hidden></div>
</div>
<div class="cx-chips">${['EPS', 'Maths', 'SVT', 'Français', 'Primaire', 'Psychologie', '2025'].map(x => `<button type="button" data-q="${x}">${x}</button>`).join('')}</div>
</div></header>
<div class="cx-wrap">
<nav id="preparer-par-metier" aria-label="Types d’examen"><ul class="cx-tiles">
${TYPES.map(t => `<li data-tone="${t.tone}"${t.page ? ` id="${t.id}"` : ''}><a class="cx-tile" href="${typeUrl(t)}"><h2>${esc(t.nav)}</h2><p class="ar" lang="ar" dir="rtl">${t.ar}</p><p class="who">${esc(t.who)}</p><p class="n"><span><b>${t.list.length}</b> sujets</span>${ARROW}</p></a></li>`).join('\n')}
</ul></nav>

<section class="cx-sec" id="${CRMEF.id}">
<h2>Concours CRMEF&nbsp;: épreuves et sujets par matière</h2>
<p>Le concours comprend un écrit, puis un oral pour les candidats admissibles. Voici le poids des trois épreuves écrites au secondaire, à la session 2026. En EPS, les candidats passent aussi des épreuves pratiques.</p>
<ul class="cx-bar">
<li style="--w:20" data-tone="blue"><b>20</b><span>Spécialité, 4 heures</span></li>
<li style="--w:12" data-tone="teal"><b>12</b><span>Didactique, 2 heures</span></li>
<li style="--w:8" data-tone="amber"><b>8</b><span>Sciences de l’éducation, 2 heures</span></li>
</ul>
<p>Ouvrez votre matière pour trouver ses sujets. Quand un sujet n’a pas encore de corrigé, la liste l’indique. L’épreuve de sciences de l’éducation est la même pour toutes les matières du secondaire. Le primaire a ses propres épreuves. Pour vous entraîner davantage, utilisez les <a href="#specialites-section">QCM par spécialité</a>.</p>
<h3>Sujets par matière</h3>
${groups(CRMEF, () => false)}
<h3>Descriptif officiel et documents</h3>
${docs(CRMEF.docs)}
${links(CRMEF.guides)}
</section>

<section class="cx-sec" id="specialites-section">
<h2>QCM par spécialité</h2>
<p>Des questions d’entraînement écrites par ProfEPS, avec une explication pour chaque réponse. Elles ne viennent pas des sessions passées.</p>
<ul class="cx-qcm">
${QCM.map(([s, l]) => `<li><h3>${l}</h3><div><a href="${page(`qcm-didactique-${s}-maroc.html`)}" aria-label="QCM de didactique, ${l}">Didactique</a><a href="${page(`qcm-specialite-${s}-maroc.html`)}" aria-label="QCM de spécialité, ${l}">Spécialité</a></div></li>`).join('\n')}
</ul>
${links([['qcm-sciences-education-crmef.html', 'QCM de sciences de l’éducation'], ['qcm-150-questions-crmef-eps.html', '150 QCM pour le concours EPS'], ['qcm-concours-crmef.html', 'Simulateur QCM général']])}
${ebook}
</section>

<section class="cx-sec" id="tronc-commun">
<h2>Documents communs à tous les concours</h2>
<p>Les sciences de l’éducation, la législation scolaire et les textes de la réforme reviennent d’un concours à l’autre.</p>
${docs(COMMON)}
${links([['bibliotheque-sciences-education-crmef-pdf-maroc.html', 'Bibliothèque PDF des sciences de l’éducation'], ['textes-officiels-eps-sport-scolaire-maroc.html', 'Tous les textes officiels en PDF']])}
</section>

<section class="cx-sec" id="questions">
<h2>Questions fréquentes</h2>
${faq(HUB_FAQ)}
</section>

${pack}
</div>
</main>`;

// ---- exam page content
const pageHtml = (t, pack) => {
  const online = t.list.filter(a => a.questions.length && !a.sansCorrige).length, coef = t.format.some(f => f[2]);
  return `<main class="cx">
<header class="cx-hero cx-hero--page" data-tone="${t.tone}"><div class="cx-wrap">
<nav class="cx-crumb" aria-label="Fil d’Ariane"><a href="/">Accueil</a><span aria-hidden="true">/</span><a href="/${HUB}">Concours Taalim</a><span aria-hidden="true">/</span><span aria-current="page">${esc(t.nav)}</span></nav>
<h1>${h1(t.h1)}</h1>
<p class="ar" lang="ar" dir="rtl">${t.ar}</p>
<p>${esc(t.lead)}</p>
<ul class="cx-facts"><li><b>${t.list.length}</b>sujets corrigés</li><li><b>${span(t.list)}</b>sessions</li>${online ? `<li><b>${online}</b>à faire en ligne</li>` : ''}</ul>
</div></header>
<div class="cx-wrap cx-page">
<div class="cx-main">
<section id="sujets">
<h2>Les sujets</h2>
${t.list.length > 10 ? `<div class="cx-filter"><label for="cx-filter">Filtrer les sujets</label><input type="search" id="cx-filter" placeholder="Matière, année, thème" autocomplete="off"><p id="cx-status" role="status"></p></div>
` : ''}${groups(t, i => i === 0)}
</section>
<section id="epreuves">
<h2>Les épreuves</h2>
<table><thead><tr><th scope="col">Épreuve</th><th scope="col">Durée</th>${coef ? '<th scope="col"><abbr title="Coefficient">Coef.</abbr></th>' : ''}</tr></thead><tbody>
${t.format.map(([e, d, c]) => `<tr><th scope="row">${esc(e)}</th><td>${d}</td>${coef ? `<td>${c || '–'}</td>` : ''}</tr>`).join('\n')}
</tbody></table>
<p>${esc(t.formatNote)}</p>
</section>
${t.body.map(([h, html]) => `<section class="cx-text"><h2>${esc(h)}</h2>
${html}</section>`).join('\n')}
<section id="documents">
<h2>Textes officiels à connaître</h2>
${docs(t.docs)}
</section>
<section id="questions">
<h2>Questions fréquentes</h2>
${faq(t.faq)}
</section>
</div>
<aside class="cx-side">
<nav aria-label="Sujets par épreuve"><h3>Aller à</h3><ul>${t.sets.map(g => `<li><a href="#${g.id}">${esc(g.label)}<span>${g.list.length}</span></a></li>`).join('')}</ul></nav>
${t.guides.length ? `<nav aria-label="Guides"><h3>Guides et QCM</h3><ul>${t.guides.map(([h, l, ar]) => `<li><a href="${page(h)}"${ar ? ' lang="ar" dir="rtl"' : ''}>${esc(l)}</a></li>`).join('')}</ul></nav>` : ''}
</aside>
</div>
<div class="cx-wrap">
${t.serie === 'examen-pro' ? pack : ''}
<section class="cx-sec">
<h2>Les autres concours</h2>
<ul class="cx-next">${TYPES.filter(x => x !== t).map(x => `<li data-tone="${x.tone}"><a href="${x.page ? typeUrl(x) : `/${HUB}#${x.id}`}">${esc(x.nav)}<span>${plural(x.list.length, 'sujet')}</span></a></li>`).join('')}</ul>
</section>
</div>
</main>`;
};

// ---- shell
let hub = fs.readFileSync(path.join(PUB, HUB), 'utf8').replace(/\r\n/g, '\n');
const block = name => { const m = hub.match(new RegExp(`<!-- ${name}_START -->[\\s\\S]*?<!-- ${name}_END -->`)); if (!m) throw new Error(`Bloc absent : ${name}`); return m[0]; };
const EBOOK = block('PROFEPS_EBOOK_STRIP'), PACK = block('PROFEPS_PACK_2026_PROMO');

const INDEX = JSON.stringify(TYPES.flatMap(t => t.list.map(a => ({ t: a.h1, u: page(`${a.slug}.html`), s: `${t.nav}, ${when(a)}`, k: keys(a), ...(a.lang === 'ar' ? { ar: 1 } : {}) }))).concat({ t: `Agrégation d’EPS : ${EPS.n} sujets d’écrit (concours français)`, u: page(EPS.file), s: 'Agrégation EPS', k: 'agregation eps externe interne ecrit' }));
fs.writeFileSync(path.join(PUB, 'assets/concours-index.json'), INDEX);
const INDEX_V = ver('assets/concours-index.json');

function fill(shell, { file, title, desc, crumbs, faqs, html }) {
  const url = `https://profeps.ma/${file}`;
  const from = shell.indexOf('<!-- HUB_CONCOURS_HERO -->');
  const to = [shell.indexOf('<!-- PEPS_AD:end -->', from), shell.indexOf('<footer class="footer"', from)].find(i => i > 0);
  if (from < 0 || !to) throw new Error('content region not found');
  let h = `${shell.slice(0, from)}<!-- HUB_CONCOURS_HERO -->\n<link rel="stylesheet" href="/assets/concours.css?v=${ver('assets/concours.css')}">\n${html}\n<script src="/assets/concours.js?v=${ver('assets/concours.js')}" defer></script>\n<!-- /HUB_CONCOURS_HERO -->\n\n${shell.slice(to)}`;
  const sub = (re, fn) => { if (!re.test(h)) throw new Error(`head: ${re}`); h = h.replace(re, fn); };
  sub(/<title>[^<]*<\/title>/, () => `<title>${esc(title)}</title>`);
  for (const [ks, v] of [[['og:title', 'twitter:title'], title], [['description', 'og:description', 'twitter:description'], desc], [['og:url'], url]])
    for (const k of ks) sub(new RegExp(`(<meta (?:property|name)="${k}" content=")[^"]*"`), (m, a) => `${a}${esc(v)}"`);
  sub(/(<link rel="canonical" href=")[^"]*"/, (m, a) => `${a}${url}"`);
  h = h.replace(/(<link rel="alternate" hreflang="[^"]*" href=")[^"]*"/g, (m, a) => `${a}${url}"`);
  const ld = o => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...o })}</script>`;
  const swap = (type, o) => sub(new RegExp(`<script type="application/ld\\+json">\\{"@context":"https://schema.org","@type":"${type}"[\\s\\S]*?</script>`), () => ld(o));
  swap('CollectionPage', { '@type': 'CollectionPage', name: title, description: desc, url, author: { '@type': 'Person', name: 'Abdelkhalek ELBOUDANI', '@id': 'https://profeps.ma/a-propos.html#author', url: 'https://profeps.ma/a-propos.html' } });
  swap('BreadcrumbList', { '@type': 'BreadcrumbList', itemListElement: crumbs.map(([name, f], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `https://profeps.ma/${f}` })) });
  swap('FAQPage', { '@type': 'FAQPage', mainEntity: faqs.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) });
  fs.writeFileSync(path.join(PUB, file), h);
  return h;
}

const HOME = ['Accueil ProfEPS Maroc', ''], TOP = ['Concours Taalim', HUB];
hub = fill(hub, { file: HUB, title: HUB_TITLE, desc: HUB_DESC, crumbs: [HOME, TOP], faqs: HUB_FAQ, html: hubHtml(EBOOK, PACK, INDEX_V) });
for (const t of TYPES.filter(x => x.page)) {
  const n = t.list.length;
  fill(hub, { file: `${t.page}.html`, title: t.title(n), desc: t.desc(n), crumbs: [HOME, TOP, [t.nav, `${t.page}.html`]], faqs: t.faq, html: pageHtml(t, PACK) });
}

const AGREG = TYPES.find(t => t.id === 'agregation');
fill(hub, { file: EPS.file, title: EPS.title, desc: EPS.desc, crumbs: [HOME, TOP, [AGREG.nav, `${AGREG.page}.html`], [EPS.nav, EPS.file]], faqs: EPS.faq, html: epsHtml({ hub: `/${HUB}`, agreg: typeUrl(AGREG), faq: faq(EPS.faq) }) });

// ---- middleware + sitemap
const edit = (f, fn) => { const p = path.join(ROOT, f), s = fs.readFileSync(p, 'utf8'), o = fn(s); if (o !== s) fs.writeFileSync(p, o); };
const today = new Date().toISOString().slice(0, 10);
for (const p of PAGES) {
  edit('functions/_middleware.js', s => s.includes(`'${p}'`) ? s : s.replace(/^(\s*)'concours-crmef-hub',\r?\n/m, (m, i) => `${m}${i}'${p}',\n`));
  edit('public/sitemap.xml', s => s.includes(`/${p}.html<`) ? s : s.replace(/<url>\s*<loc>https:\/\/profeps\.ma\/concours-crmef-hub\.html<\/loc>[\s\S]*?<\/url>/, m => `${m}\n  <url>\n    <loc>https://profeps.ma/${p}.html</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.9</priority>\n  </url>`));
}
console.log('hub + pages:', TYPES.map(t => `${t.page || HUB} ${t.list.length}`).join(', '));
