#!/usr/bin/env node
/**
 * Plan SEO 2027 v2, section 3 : réécriture des titres et descriptions (lot du 21/12/2026).
 * Met à jour <title>, og:title, twitter:title (et description, og:description,
 * twitter:description si une description est fournie), le « headline » JSON-LD
 * s'il reprend l'ancien titre, et les remplacements de contenu listés par page.
 * Refuse un titre > 60 caractères ou une description > 155.
 */
import fs from 'node:fs';
import path from 'node:path';

const PUB = path.resolve('public');
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"');
const enc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

const PAGES = [
  {
    f: 'index.html',
    title: "EPS Maroc : cours, OP, concours et outils pour profs d'EPS",
    desc: "EPS Maroc : générateur gratuit de cycles et séances EPS, Orientations Pédagogiques 2007/2009, QCM CRMEF, concours Taalim, calculateurs sportifs et ebooks.",
  },
  {
    f: 'concours.html',
    title: 'Concours EPS Maroc 2026/2027 : annales PDF, QCM et oral',
    desc: "Concours EPS Maroc 2026/2027 (CRMEF) : annales PDF corrigées, 150 QCM de didactique et de sciences de l'éducation, méthode de l'écrit et de l'oral.",
    content: [
      ['Concours EPS Maroc (CRMEF) : Annales PDF, QCM &amp; Oral MSP</h1>', 'Concours EPS Maroc 2026/2027 (CRMEF) : annales PDF, QCM et oral MSP</h1>'],
      ['Concours EPS Maroc (CRMEF 2025/2026) : Guide Complet', 'Concours EPS Maroc (CRMEF 2026/2027) : Guide Complet'],
      ['Concours CRMEF EPS · Sessions 2025 / 2026 · Maroc', 'Concours CRMEF EPS · Sessions 2026 / 2027 · Maroc'],
    ],
  },
  {
    f: 'ar-concours-crmef-eps-maroc.html',
    title: 'مباراة التعليم 2026 التربية البدنية: التوصيف والديداكتيك',
    desc: 'دليل مباراة التعليم 2026 تخصص التربية البدنية (CRMEF): التوصيف الرسمي، ديداكتيك المادة، علوم التربية، القوانين الفدرالية وQCM تفاعلي.',
  },
  {
    f: 'article-structure-seance.html',
    title: "Structure d'une séance d'EPS : modèle, fiche et exemple",
    desc: "Structurer une séance d'EPS selon les OP 2007/2009 : 3 parties en 55 min, fiche de préparation à 7 colonnes et situation d'apprentissage, avec exemples.",
  },
  {
    f: 'article-course-duree-eps.html',
    title: 'Course de durée EPS : cycle collège et lycée, barème /20',
    desc: "Cycle de course de durée en EPS au Maroc (collège OP 2009, lycée OP 2007) : test VMA, gestion des allures, séances, grille d'évaluation et barème /20.",
  },
  {
    f: 'article-orientation-prof-eps.html',
    title: "Devenir prof d'EPS au Maroc : études, diplômes, concours",
  },
  {
    f: 'programme-eps-maroc.html',
    title: 'Programme EPS Maroc officiel : horaires, collège et lycée',
  },
  {
    f: 'article-criteres.html',
    title: 'Critères de réalisation et de réussite EPS : exemples APS',
  },
  {
    f: 'calculateur-vma.html',
    title: 'Calculateur VMA gratuit : Cooper, VAMEVAL, Léger, 6 min',
    // Le script de langue réécrit document.title au chargement : on aligne la version FR.
    content: [['metaTitle: "Calculateur VMA en Ligne : Tableau, Demi-Cooper, Luc Léger & 10km"', 'metaTitle: "Calculateur VMA gratuit : Cooper, VAMEVAL, Léger, 6 min"']],
  },
  {
    f: 'article-mas-pace-chart-track-lap-splits.html',
    title: 'MAS pace chart: lap times by % VMA (100 to 400 m)',
  },
];

const log = [];
for (const p of PAGES) {
  const file = path.join(PUB, p.f);
  let h = fs.readFileSync(file, 'utf8');
  if (p.title.length > 60) throw new Error(`${p.f} : titre de ${p.title.length} caractères`);
  if (p.desc && p.desc.length > 155) throw new Error(`${p.f} : description de ${p.desc.length} caractères`);

  const oldTitle = decode(h.match(/<title>([^<]*)<\/title>/)[1]);
  const set = (re, val, required = true) => {
    if (!re.test(h)) { if (required) throw new Error(`${p.f} : motif absent ${re}`); return; }
    h = h.replace(re, (_m, a) => a + val);
  };
  h = h.replace(/<title>[^<]*<\/title>/, `<title>${enc(p.title)}</title>`);
  set(/(<meta property="og:title"[^>]*content=")[^"]*/, enc(p.title));
  set(/(<meta name="twitter:title"[^>]*content=")[^"]*/, enc(p.title), false);
  if (p.desc) {
    set(/(<meta name="description"[^>]*content=")[^"]*/, enc(p.desc));
    set(/(<meta property="og:description"[^>]*content=")[^"]*/, enc(p.desc), false);
    set(/(<meta name="twitter:description"[^>]*content=")[^"]*/, enc(p.desc), false);
  }
  // JSON-LD : headline / name identiques à l'ancien titre (sans le suffixe de marque).
  const bare = oldTitle.replace(/\s*\|\s*ProfEPS.*$/, '');
  for (const key of ['headline', 'name']) {
    for (const t of new Set([oldTitle, bare])) {
      h = h.split(`"${key}": "${t}"`).join(`"${key}": "${p.title}"`).split(`"${key}":"${t}"`).join(`"${key}":"${p.title}"`);
    }
  }
  for (const [from, to] of p.content || []) {
    if (!h.includes(from)) throw new Error(`${p.f} : contenu absent : ${from.slice(0, 60)}`);
    h = h.split(from).join(to);
  }
  fs.writeFileSync(file, h);
  log.push(`| ${p.f} | ${oldTitle} | ${p.title} |${p.desc ? ' oui' : ' non'} |`);
}
console.log('| Page | Ancien titre | Nouveau titre | Description changée |\n|---|---|---|---|\n' + log.join('\n'));
