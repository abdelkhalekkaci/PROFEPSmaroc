#!/usr/bin/env node
/**
 * Intègre les outils du « Kit ProfEPS outils et ressources » dans le gabarit du site.
 *
 * Pour chaque outil : reprend la coquille d'une page outil existante (head commun, navbar,
 * footer, bandeau cookies), remplace titre / description / canonical / JSON-LD / fil d'Ariane,
 * insère le contenu du kit avec un CSS limité à `.kt` et un script isolé (IIFE),
 * puis met à jour sitemap.xml, VALID_HTML_SLUGS (functions/_middleware.js) et llms.txt.
 *
 * Usage : node scripts/integrate-kit-tools.mjs "<chemin du dossier Kit>" [slug ...]
 * Idempotent : relancer réécrit les pages et ne duplique pas les entrées des registres.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const PUB = path.join(ROOT, 'public');
const KIT = process.argv[2];
const ONLY = process.argv.slice(3);
const TEMPLATE = 'calculateur-indice-endurance.html';
const TODAY = new Date().toISOString().slice(0, 10);
const SITE = 'https://profeps.ma';

if (!KIT || !fs.existsSync(KIT)) {
  console.error('Chemin du kit manquant ou introuvable.');
  process.exit(1);
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---------------------------------------------------------------------------
// Configuration des outils
// ---------------------------------------------------------------------------
const TOOLS = [
  {
    slug: 'bande-son-vameval-luc-leger',
    title: 'Bande son VAMEVAL et Luc Léger gratuite : MP3 et paliers',
    desc: 'Bande son VAMEVAL et Luc Léger (navette 20 m) à jouer en ligne ou en MP3 : bips, annonce des paliers, relevé des élèves et fiche PDF. Gratuit.',
    badge: '🔊 Test VMA · Bande son en ligne',
    name: 'Bande son VAMEVAL et Luc Léger',
    related: [
      ['article-test-vameval-vma.html', 'Test VAMEVAL : protocole, paliers et VMA'],
      ['article-test-cooper-12-minutes.html', 'Test de Cooper (12 min) : VMA et VO2max'],
      ['article-test-demi-cooper-vma.html', 'Test demi-Cooper (6 min)'],
      ['calculateur-vma.html', 'Calculateur VMA : Cooper, VAMEVAL, Léger'],
    ],
    // La page du kit n'a ni FAQ ni JSON-LD : on les fournit ici.
    faq: [
      ['Comment utiliser la bande son VAMEVAL en ligne ?', "Choisissez le test, le palier de départ et la distance entre les plots, branchez une enceinte puis touchez Démarrer. Les bips sont produits par le navigateur et une voix annonce chaque nouveau palier."],
      ['Quelle est la différence entre le VAMEVAL et le Luc Léger ?', "Le VAMEVAL se court sur une piste avec des plots tous les 20 m. Le Luc Léger est une course navette en aller-retour sur 20 m. Ici, les deux partent à 8,5 km/h et la vitesse augmente de 0,5 km/h à chaque palier d'une minute."],
      ['Peut-on télécharger la bande son en MP3 ?', "Oui. Les deux bandes son sont téléchargeables en MP3 (22 minutes pour le VAMEVAL, 21 minutes pour le Luc Léger) pour les jouer sans connexion sur une enceinte."],
      ['Comment obtenir la VMA à partir du palier ?', "Pour le VAMEVAL, la VMA est proche de la vitesse du dernier palier terminé. Pour le Luc Léger, le calculateur VMA de ProfEPS convertit le palier atteint en VMA et en allures d'entraînement."],
    ],
    extraHtml: `
<section class="tool" style="margin-top:18px">
 <h2 style="margin-top:0">Télécharger les bandes son et les fiches de relevé</h2>
 <p class="note">Pour tester sans connexion ou sur une sono : les MP3 contiennent les mêmes bips que l'outil en ligne.</p>
 <div class="row" style="margin-top:10px">
  <a class="kt-dl" href="/audio/vameval-bande-son-20m-paliers-1-22.mp3" download>⬇ VAMEVAL, MP3 (22 min)</a>
  <a class="kt-dl" href="/audio/luc-leger-navette-20m-paliers-1-21.mp3" download>⬇ Luc Léger, MP3 (21 min)</a>
  <a class="kt-dl sec" href="/pdf/fiche-releve-vameval.pdf" target="_blank" rel="noopener">📄 Fiche de relevé VAMEVAL (PDF)</a>
  <a class="kt-dl sec" href="/pdf/fiche-releve-luc-leger.pdf" target="_blank" rel="noopener">📄 Fiche de relevé Luc Léger (PDF)</a>
 </div>
</section>`,
    patches: [
      [/<button id="dark"[^>]*>[\s\S]*?<\/button>/, '', 'body'],
      ["$('dark').onclick=()=>document.body.classList.toggle('dark');", '', 'script'],
      ['<td>${n}</td>', '<td>${esc(n)}</td>', 'script'],
    ],
  },
  {
    slug: 'convertisseur-allure-vitesse-course',
    title: 'Convertisseur allure ↔ vitesse (min/km, km/h) et temps',
    badge: '⏱️ Course à pied · Allures',
    name: 'Convertisseur allure ↔ vitesse et prédiction de temps',
    related: [
      ['calculateur-vdot-asr-endurance.html', 'Calculateur VO2max et VDOT'],
      ['article-calcul-allures-vma.html', 'Calculer ses allures à partir de la VMA'],
      ['article-mas-pace-chart-track-lap-splits.html', 'MAS pace chart: lap times by % VMA'],
      ['calculateur-vma.html', 'Calculateur VMA'],
    ],
  },
  {
    slug: 'chronometre-minuteur-eps',
    title: "Chronomètre multi-coureurs et minuteur d'intervalles EPS",
    badge: '⏲️ Outil de terrain · EPS',
    name: "Chronomètre multi-coureurs et minuteur d'intervalles",
    related: [
      ['generateur-intermittent-hiit-cod.html', 'Générateur intermittent HIIT et COD'],
      ['bande-son-vameval-luc-leger.html', 'Bande son VAMEVAL et Luc Léger'],
      ['article-course-duree-eps.html', 'Course de durée EPS : cycle et barème'],
      ['tables-de-marque-eps.html', 'Tables de marque EPS'],
    ],
    patches: [["`<button class=\"${laps[n]?'sec':''}\" data-i=\"${i}\" style=\"padding:16px\">${n}<br>", "`<button class=\"${laps[n]?'sec':''}\" data-i=\"${i}\" style=\"padding:16px\">${esc(n)}<br>", 'script']],
  },
  {
    slug: 'tirage-au-sort-equipes',
    title: "Tirage au sort d'équipes équilibrées en ligne (EPS)",
    badge: '🎲 Sports collectifs · Équipes',
    name: "Tirage au sort d'équipes",
    related: [
      ['tables-de-marque-eps.html', 'Tables de marque EPS (6 sports)'],
      ['table-de-marque-handball-eps.html', 'Table de marque handball'],
      ['table-de-marque-basketball-eps.html', 'Table de marque basketball'],
      ['hub-aps-sports-eps-maroc.html', 'Toutes les APS en EPS'],
    ],
    patches: [['${t.map(p=>p.n).join', '${t.map(p=>esc(p.n)).join', 'script']],
  },
  {
    slug: 'test-ruffier-dickson-calcul',
    title: 'Test de Ruffier-Dickson : calcul en ligne et interprétation',
    badge: '❤️ Santé · Fréquence cardiaque',
    name: 'Test de Ruffier-Dickson',
    related: [
      ['calculateur-frequence-cardiaque-karvonen.html', 'Zones cardiaques Karvonen'],
      ['calculateur-imc-sportif-masse-grasse.html', 'IMC sportif et masse grasse'],
      ['calculateur-vma.html', 'Calculateur VMA'],
      ['hub-outils-sport-performance.html', 'Tous les outils sportifs'],
    ],
  },
  {
    slug: 'calculateur-1rm-force-maximale',
    title: 'Calculateur 1RM : estimer sa charge maximale (Epley)',
    badge: '🏋️ Musculation · Force',
    name: 'Calculateur 1RM : charge maximale estimée',
    related: [
      ['calculateur-charge-rpe-foster-acwr.html', "Charge d'entraînement RPE et ACWR"],
      ['calculateur-imc-sportif-masse-grasse.html', 'IMC sportif et masse grasse'],
      ['article-echauffement-eps.html', "L'échauffement en EPS"],
      ['hub-outils-sport-performance.html', 'Tous les outils sportifs'],
    ],
  },
];

// ---------------------------------------------------------------------------
// Utilitaires
// ---------------------------------------------------------------------------
function between(src, start, end, { inclusive = true, from = 0 } = {}) {
  const a = src.indexOf(start, from);
  if (a < 0) throw new Error(`Repère introuvable : ${start}`);
  const b = src.indexOf(end, a + start.length);
  if (b < 0) throw new Error(`Repère introuvable : ${end}`);
  return inclusive ? src.slice(a, b + end.length) : src.slice(a + start.length, b);
}

/** Limite chaque règle CSS du kit au conteneur `.kt`. */
function scopeCss(css) {
  css = css.replace(/\/\*[\s\S]*?\*\//g, '');
  let out = '';
  let i = 0;
  while (i < css.length) {
    const open = css.indexOf('{', i);
    if (open < 0) break;
    const sel = css.slice(i, open).trim();
    let depth = 1;
    let j = open + 1;
    while (depth && j < css.length) {
      if (css[j] === '{') depth++;
      else if (css[j] === '}') depth--;
      j++;
    }
    const body = css.slice(open + 1, j - 1);
    if (sel.startsWith('@media')) out += `${sel}{${scopeCss(body)}}\n`;
    else if (sel.startsWith('@keyframes')) out += `${sel}{${body}}\n`;
    else out += `${sel.split(',').map(mapSel).join(',')}{${body}}\n`;
    i = j;
  }
  return out;
}
function mapSel(s) {
  s = s.trim();
  if (s === ':root' || s === 'body') return '.kt';
  if (s === 'body.dark') return 'html[data-theme="dark"] .kt';
  if (s === '*') return '.kt *';
  return `.kt ${s}`;
}

function ids(html) {
  return new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
}

// ---------------------------------------------------------------------------
// Coquille du gabarit
// ---------------------------------------------------------------------------
const tpl = fs.readFileSync(path.join(PUB, TEMPLATE), 'utf8');
const tplHead = between(tpl, '<!DOCTYPE html>', '</head>');
const tplNav = between(tpl, '<body', '<!-- PROFEPS_UNIFIED_NAVBAR_END -->');
const tplFooter = between(tpl, '<footer class="footer" id="profeps-unified-footer">', '</footer>');
const tplTail = tpl.slice(tpl.indexOf('<!-- BANDEAU DE CONSENTEMENT'));
if (!tplTail.startsWith('<!-- BANDEAU')) throw new Error('Bandeau de consentement introuvable dans le gabarit');
const tplRelated = between(tpl, '<!-- PROFEPS_RELATED_MESH_START -->', '<!-- PROFEPS_RELATED_MESH_END -->');
const linkStyle = tplRelated.match(/<a href="[^"]+" (style="[^"]+")/)[1];

function buildHead(t, jsonLd, kitCss) {
  const url = `${SITE}/${t.slug}.html`;
  let h = tplHead;
  const set = (re, val) => {
    if (!re.test(h)) throw new Error(`Motif absent du head : ${re}`);
    h = h.replace(re, val);
  };
  set(/<title>[^<]*<\/title>/, `<title>${esc(t.title)}</title>`);
  set(/(<meta name="description" content=")[^"]*/, `$1${esc(t.desc)}`);
  set(/(<meta property="og:title" content=")[^"]*/, `$1${esc(t.title)}`);
  set(/(<meta property="og:description" content=")[^"]*/, `$1${esc(t.desc)}`);
  set(/(<meta property="og:url" content=")[^"]*/, `$1${url}`);
  set(/(<meta name="twitter:title" content=")[^"]*/, `$1${esc(t.title)}`);
  set(/(<meta name="twitter:description" content=")[^"]*/, `$1${esc(t.desc)}`);
  set(/(<link rel="canonical" href=")[^"]*/, `$1${url}`);
  h = h.replace(/(<link rel="alternate" hreflang="[^"]+" href=")[^"]*/g, `$1${url}`);
  // JSON-LD : WebApplication du gabarit -> celui de l'outil ; fil d'Ariane reconstruit.
  const blocks = [...h.matchAll(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g)].map((m) => m[0]);
  const app = blocks.find((b) => b.includes('"WebApplication"'));
  const crumb = blocks.find((b) => b.includes('"BreadcrumbList"'));
  if (!app || !crumb) throw new Error('JSON-LD WebApplication ou BreadcrumbList absent du gabarit');
  h = h.replace(app, () => `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`);
  const bc = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil ProfEPS Maroc', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Outils et calculateurs sportifs', item: `${SITE}/hub-outils-sport-performance.html` },
      { '@type': 'ListItem', position: 3, name: t.name, item: url },
    ],
  };
  h = h.replace(crumb, () => `<script type="application/ld+json">${JSON.stringify(bc)}</script>`);
  if (h.includes(TEMPLATE.replace('.html', ''))) throw new Error('Reste du slug du gabarit dans le head');
  return h.replace('</head>', `  <style id="profeps-kit-tool-css">\n${kitCss}</style>\n</head>`);
}

// ---------------------------------------------------------------------------
// Construction des pages
// ---------------------------------------------------------------------------
const shellIds = ids(tplHead + tplNav + tplFooter + tplTail);
const built = [];

for (const t of TOOLS) {
  if (ONLY.length && !ONLY.includes(t.slug)) continue;
  const kit = fs.readFileSync(path.join(KIT, 'outils', `${t.slug}.html`), 'utf8');

  if (!t.desc) t.desc = kit.match(/<meta name="description" content="([^"]*)"/)[1];
  if (t.title.length > 60) throw new Error(`${t.slug} : titre trop long (${t.title.length})`);

  const h1 = kit.match(/<h1>([\s\S]*?)<\/h1>/)[1];
  const lead = kit.match(/<p class="lead">([\s\S]*?)<\/p>/)[1];
  const kitCss = scopeCss(between(kit, '<style>', '</style>', { inclusive: false })) +
    '.kt{--accent:#3347D6;--font:inherit;background:transparent}\n' +
    '.kt .kt-dl{display:inline-block;font-weight:700;border-radius:10px;padding:11px 16px;text-decoration:none;background:var(--accent);color:#fff}\n' +
    '.kt .kt-dl.sec{background:transparent;color:var(--ink);border:1px solid #c9d3dd}\n';

  let body = kit.slice(kit.indexOf('<body>') + 6, kit.indexOf('<script>', kit.indexOf('<body>')));
  body = body.replace(/<h1>[\s\S]*?<\/h1>/, '').replace(/<p class="lead">[\s\S]*?<\/p>/, '');
  let script = between(kit.slice(kit.indexOf('<body>')), '<script>', '</script>', { inclusive: false });

  for (const [from, to, where] of t.patches || []) {
    const target = where === 'body' ? body : script;
    const ok = from instanceof RegExp ? from.test(target) : target.includes(from);
    if (!ok) throw new Error(`${t.slug} : correctif introuvable : ${from}`);
    if (where === 'body') body = body.replace(from, to);
    else script = script.replace(from, () => to);
  }
  if (t.extraHtml) {
    const k = body.lastIndexOf('</div>');
    body = body.slice(0, k) + t.extraHtml + '\n' + body.slice(k);
  }
  if (t.faq) {
    const faqHtml = '<h2>Questions fréquentes</h2>' + t.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('');
    const k = body.lastIndexOf('</div>');
    body = body.slice(0, k) + faqHtml + '\n' + body.slice(k);
  }

  // JSON-LD : celui du kit s'il existe, sinon construit depuis la config.
  let jsonLd;
  const kitLd = kit.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (kitLd) jsonLd = JSON.parse(kitLd[1]);
  else {
    jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'WebApplication', name: t.name, url: `${SITE}/${t.slug}.html`, applicationCategory: 'HealthApplication', operatingSystem: 'Web', offers: { '@type': 'Offer', price: '0', priceCurrency: 'MAD' }, inLanguage: 'fr' },
        { '@type': 'FAQPage', mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      ],
    };
  }
  const app = jsonLd['@graph'].find((n) => n['@type'] === 'WebApplication');
  Object.assign(app, { description: t.desc, isAccessibleForFree: true, publisher: { '@id': `${SITE}/#organization` } });

  for (const [href] of t.related) {
    const exists = fs.existsSync(path.join(PUB, href)) || TOOLS.some((x) => `${x.slug}.html` === href);
    if (!exists) throw new Error(`${t.slug} : lien associé introuvable : ${href}`);
  }
  const clash = [...ids(body)].filter((id) => shellIds.has(id));
  if (clash.length) throw new Error(`${t.slug} : id en conflit avec la coquille : ${clash.join(', ')}`);

  const hero = `<header class="vma-hero">
    <div class="hero-badge">${t.badge}</div>
    <h1 style="font-size:clamp(1.55rem,3vw,2.25rem);font-weight:800;color:#0f172a;margin:0 auto 0.65rem auto;max-width:880px;line-height:1.22;">${h1}</h1>
    <p style="font-size:0.95rem;color:#475569;max-width:760px;margin:0 auto;line-height:1.6;">${lead}</p>
  </header>`;
  const related = `<!-- PROFEPS_RELATED_MESH_START -->
  <aside class="peps-related-mesh" style="max-width:1024px;margin:2rem auto;padding:1.25rem 1.5rem;background:#f8fafc;border:1px solid #e2e8f0;border-radius:18px;">
    <h2 style="font-size:0.95rem;font-weight:800;color:#0f172a;margin:0 0 0.85rem 0;">🔗 Outils et guides associés</h2>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr));gap:0.65rem;">
${t.related.map(([href, label]) => `        <a href="${href}" ${linkStyle}>${esc(label)}</a>`).join('\n')}
    </div>
  </aside>
  <!-- PROFEPS_RELATED_MESH_END -->`;

  const page = [
    buildHead(t, jsonLd, kitCss),
    tplNav.replace(/data-current-file="[^"]*"/, `data-current-file="${t.slug}.html"`),
    hero,
    '',
    '  <main class="flex-1 max-w-5xl w-full mx-auto px-4 py-8 space-y-6">',
    `  <div class="kt">${body}</div>`,
    '  </main>',
    '',
    `  ${related}`,
    `  ${tplFooter}`,
    `<script id="profeps-kit-tool-js">(()=>{const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));\n${script}\n})();</script>`,
    tplTail,
  ].join('\n');

  fs.writeFileSync(path.join(PUB, `${t.slug}.html`), page);
  built.push(t);
  console.log(`✔ ${t.slug}.html (${t.title.length} car.)`);
}

// ---------------------------------------------------------------------------
// Registres : sitemap, middleware, llms.txt
// ---------------------------------------------------------------------------
const smPath = path.join(PUB, 'sitemap.xml');
let sm = fs.readFileSync(smPath, 'utf8');
const mwPath = path.join(ROOT, 'functions', '_middleware.js');
let mw = fs.readFileSync(mwPath, 'utf8');
const llPath = path.join(PUB, 'llms.txt');
let ll = fs.readFileSync(llPath, 'utf8');

for (const t of built) {
  const url = `${SITE}/${t.slug}.html`;
  if (!sm.includes(`<loc>${url}</loc>`)) {
    sm = sm.replace('</urlset>', `  <url>\n    <loc>${url}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.90</priority>\n  </url>\n</urlset>`);
  }
  if (!mw.includes(`'${t.slug}'`)) {
    mw = mw.replace(/'(\r?\n)\]\);(\s*const LEGACY_REDIRECTS)/, (_m, nl, rest) => `',${nl}  '${t.slug}'${nl}]);${rest}`);
    if (!mw.includes(`'${t.slug}'`)) throw new Error('Insertion dans VALID_HTML_SLUGS impossible');
  }
  if (!ll.includes(url)) {
    const line = `- [${t.title}](${url}): ${t.desc}`;
    const anchor = ll.match(/^- \[Calculateur Indice d'Endurance[^\n]*$/m);
    ll = anchor ? ll.replace(anchor[0], `${anchor[0]}\n${line}`) : `${ll.trimEnd()}\n${line}\n`;
  }
}
fs.writeFileSync(smPath, sm);
fs.writeFileSync(mwPath, mw);
fs.writeFileSync(llPath, ll);
console.log(`Registres mis à jour pour ${built.length} page(s).`);
