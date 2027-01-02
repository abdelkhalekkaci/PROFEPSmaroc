#!/usr/bin/env node
/**
 * ProfEPS.ma — Générateur automatique de l'index de recherche instantanée
 * Usage : node scripts/generate-search-index.mjs
 * Produit : public/assets/search-index.json
 * Catégories : "APS et cycles" | "Outils" | "Ebooks" | "OP" | "QCM et CRMEF" | "Articles"
 */
import fs from 'node:fs';
import path from 'node:path';

const PUBLIC_DIR = path.resolve('public');
const OUT_FILE = path.join(PUBLIC_DIR, 'assets', 'search-index.json');

const EXCLUDED_FILES = new Set([
  'recherche.html',
  'espace-membre-ebook.html',
  '404.html',
  'google-verification.html',
  'offline.html',
  'admin.html',
  'sitemap.html'
]);

const ENTITY_MAP = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#39;': "'",
  '&apos;': "'",
  '&nbsp;': ' ',
  '&rsquo;': "'",
  '&lsquo;': "'",
  '&laquo;': '«',
  '&raquo;': '»',
  '&ndash;': '–',
  '&mdash;': '—',
  '&times;': '×',
  '&eacute;': 'é',
  '&egrave;': 'è',
  '&ecirc;': 'ê',
  '&agrave;': 'à',
  '&acirc;': 'â',
  '&ccedil;': 'ç',
  '&icirc;': 'î',
  '&iuml;': 'ï',
  '&ocirc;': 'ô',
  '&ugrave;': 'ù',
  '&ucirc;': 'û',
  '&oelig;': 'œ',
  '&euro;': '€'
};

function decodeEntities(str) {
  if (!str) return '';
  return str
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/&[a-zA-Z0-9#]+;/g, (m) => ENTITY_MAP[m] ?? m);
}

function stripTags(html) {
  if (!html) return '';
  return decodeEntities(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
  )
    .replace(/\s+/g, ' ')
    .trim();
}

function classifyPage(file) {
  const f = file.toLowerCase();
  if (f === 'ebooks.html' || f === 'ebook.html' || f.startsWith('ebook-') || f.startsWith('collection-') || f.startsWith('pack-')) {
    return 'Ebooks';
  }
  if (f.startsWith('orientations-pedagogiques-') || f === 'ar-orientations-pedagogiques-eps-maroc.html' || f.includes('loi-cadre') || f.includes('vision-strategique') || f.includes('feuille-de-route') || f.startsWith('textes-officiels-')) {
    return 'OP';
  }
  if (f.startsWith('qcm-') || f.startsWith('concours') || f.includes('crmef') || f.includes('examen-pro') || f.includes('examen-sortie') || f.includes('inspection-primaire') || f.includes('administration-educative') || f.includes('orientation-planification')) {
    return 'QCM et CRMEF';
  }
  if (f.startsWith('calculateur-') || f.startsWith('generateur') || f === 'hub-outils-sport-performance.html' || f === 'tables-de-marque-eps.html' || f.startsWith('table-de-marque-') || f.startsWith('cahier-')) {
    return 'Outils';
  }
  if (f.startsWith('aps-') || f.startsWith('cycle-') || f === 'hub-aps-sports-eps-maroc.html' || f === 'cycles-eps-maroc.html') {
    return 'APS et cycles';
  }
  return 'Articles';
}

function buildKeywords(file, title, desc) {
  const f = file.toLowerCase();
  const extra = [];
  if (f.includes('course-duree') || f.includes('demi-fond') || f.includes('vma') || f.includes('cooper') || f.includes('vameval') || f.includes('endurance') || f.includes('vdot') || f.includes('allure-juste')) {
    extra.push('endurance', 'VMA', 'course de durée', 'course en durée', 'demi-fond', 'cross', 'allures', 'aérobie', 'VO2max', '1000m', '600m');
  }
  if (f.includes('vitesse') || f.includes('relais')) extra.push('sprint', 'départ', 'témoin', '100m', '60m', 'vitesse', 'relais', 'athlétisme');
  if (f.includes('haies')) extra.push('franchissement', 'inter-haies', 'rythme', 'athlétisme', 'haies');
  if (f.includes('longueur') || f.includes('triple-saut')) extra.push('impulsion', 'planche', 'ramené', 'saut en longueur', 'triple saut', 'athlétisme');
  if (f.includes('hauteur') || f.includes('fosbury')) extra.push('fosbury', 'esquive', 'barre', 'impulsion', 'saut en hauteur', 'athlétisme');
  if (f.includes('lancer-poids') || f.includes('lancers')) extra.push('lancer', 'poids', 'translation', 'sécurité', 'athlétisme', 'mesure');
  if (f.includes('handball')) extra.push('handball', 'hand', 'sport collectif', 'zone', 'gardien', 'tir', 'dribble', 'IHF', 'évaluation', 'cycle');
  if (f.includes('basketball') || f.includes('basket')) extra.push('basket', 'basketball', 'basket-ball', '3x3', 'pick and roll', 'FIBA', 'panier', 'sport collectif', 'évaluation');
  if (f.includes('volleyball') || f.includes('volley') || f.includes('beach-volley')) extra.push('volley', 'volleyball', 'volley-ball', 'manchette', 'passe', 'service', 'smash', 'FIVB', 'rotation', '5-1', '4-2', '6-2');
  if (f.includes('football') || f.includes('futsal')) extra.push('foot', 'football', 'futsal', 'sport collectif', 'passe', 'tir', 'jeu réduit', 'IFAB', 'FIFA');
  if (f.includes('gymnastique')) extra.push('gym', 'gymnastique', 'sol', 'roulade', 'ATR', 'roue', 'équilibre', 'enchaînement', 'FIG', 'code pointage');
  if (f.includes('badminton') || f.includes('tennis-de-table')) extra.push('badminton', 'raquette', 'volant', 'tennis de table', 'ping-pong', 'ITTF', 'BWF', 'duel', 'opposition');
  if (f.includes('rugby')) extra.push('rugby', 'tag', 'plaquage', 'essai', 'passe arrière', 'sport collectif', 'World Rugby');
  if (f.includes('note-eps') || f.includes('bareme') || f.includes('evaluation')) extra.push('notation', 'note sur 20', 'barème', 'grille', 'évaluation', 'bac sport', 'processus', 'produit', 'comportement');
  if (f.includes('generateur')) extra.push('générateur', 'cycle', 'séance', 'fiche', 'Word', 'PDF', 'grille', 'gratuit', 'projet de cycle', 'préparation');
  if (f.includes('orientations-pedagogiques') || f === 'article-op.html') extra.push('OP', 'OP 2007', 'OP 2009', 'orientations pédagogiques', 'التوجيهات التربوية', 'PDF', 'collège', 'lycée', 'programme');
  if (f.includes('crmef') || f.includes('concours') || f.includes('qcm')) extra.push('CRMEF', 'concours', 'QCM', 'oral', 'MSP', 'sciences de l\'éducation', 'didactique', 'corrigé', 'مباراة التعليم');
  if (f.includes('pack-examen') || f.includes('examen-pro')) extra.push('examen professionnel', 'الكفاءة المهنية', '1360 QCM', 'الوضعية المهنية', '24 leçons', '133 DH', 'دليل');
  if (f.includes('rpe') || f.includes('acwr') || f.includes('charge')) extra.push('RPE', 'Foster', 'ACWR', 'charge', 'monotonie', 'contrainte', 'blessure', 'fatigue');
  if (f.includes('karvonen')) extra.push('fréquence cardiaque', 'FC', 'zones cardiaques', 'réserve', 'Karvonen', 'cardio');
  if (f.includes('imc') || f.includes('deurenberg')) extra.push('IMC', 'masse grasse', 'Deurenberg', 'corpulence', 'santé');
  if (f.includes('chaleur') || f.includes('rosee') || f.includes('altitude')) extra.push('chaleur', 'point de rosée', 'WBGT', 'hydratation', 'altitude', 'sécurité');
  if (f.includes('gap') || f.includes('pente') || f.includes('minetti')) extra.push('pente', 'GAP', 'allure ajustée', 'trail', 'dénivelé', 'nutrition');
  if (f.includes('faq')) extra.push('FAQ', 'question', 'aide', 'comment', 'télécharger', 'commander', 'gratuit', 'WhatsApp');
  if (f.includes('ebook')) extra.push('ebook', 'PDF', 'livre', 'manuel', 'guide', 'pack', 'télécharger', 'WhatsApp');
  if (f === 'index.html') extra.push('accueil', 'ProfEPS', 'Maroc', 'EPS', 'générateur', 'ebooks', 'OP', 'CRMEF');
  return Array.from(new Set(extra)).join(', ');
}

function extractMetaContent(raw, name) {
  const re1 = new RegExp(`<meta[^>]*name=["']${name}["'][^>]*content="([^"]*)"`, 'i');
  const re2 = new RegExp(`<meta[^>]*name=["']${name}["'][^>]*content='([^']*)'`, 'i');
  const re3 = new RegExp(`<meta[^>]*content="([^"]*)"[^>]*name=["']${name}["']`, 'i');
  const re4 = new RegExp(`<meta[^>]*content='([^']*)'[^>]*name=["']${name}["']`, 'i');
  const m = raw.match(re1) || raw.match(re2) || raw.match(re3) || raw.match(re4);
  return m ? m[1] : '';
}

const PRIORITY_URLS = new Set([
  '/generateur.html',
  '/hub-aps-sports-eps-maroc.html',
  '/orientations-pedagogiques-toutes-matieres.html',
  '/orientations-pedagogiques-eps-2007-2009.html',
  '/concours-crmef-hub.html',
  '/ebooks.html',
  '/ebook.html',
  '/collection-tout-pour-enseigner-eps.html',
  '/pack-examen-professionnel-2026.html',
  '/ebook-allure-juste.html',
  '/calculateur-vma.html',
  '/calculateur-note-eps-maroc.html',
  '/hub-outils-sport-performance.html',
  '/faq.html'
]);

function extractEntry(file) {
  const fullPath = path.join(PUBLIC_DIR, file);
  const raw = fs.readFileSync(fullPath, 'utf8');
  const titleMatch = raw.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const rawDesc = extractMetaContent(raw, 'description');

  let title = titleMatch ? stripTags(titleMatch[1]) : file.replace('.html', '');
  title = title.replace(/\s*\|\s*ProfEPS(?:\.ma|\s*Maroc)?\s*$/i, '').trim();

  const desc = stripTags(rawDesc).slice(0, 220);

  const mainMatch = raw.match(/<main[\s\S]*?<\/main>/i);
  const scope = mainMatch ? mainMatch[0] : raw;

  const hMatches = [...scope.matchAll(/<h[123][^>]*>([\s\S]*?)<\/h[123]>/gi)];
  const headings = [];
  const seenH = new Set();
  for (const hm of hMatches) {
    const clean = stripTags(hm[1]);
    if (clean && clean.length >= 3 && clean.length <= 120 && !seenH.has(clean.toLowerCase())) {
      seenH.add(clean.toLowerCase());
      headings.push(clean);
      if (headings.length >= 10) break;
    }
  }

  const url = file === 'index.html' ? '/' : `/${file}`;
  const group = classifyPage(file);
  const keywords = buildKeywords(file, title, desc);

  const entry = {
    u: url,
    t: title || file,
    g: group,
    d: desc,
    h: headings.join(' · ').slice(0, 280),
    k: keywords
  };
  if (PRIORITY_URLS.has(url)) entry.p = 1;
  return entry;
}

const files = fs.readdirSync(PUBLIC_DIR)
  .filter((f) => f.endsWith('.html') && !EXCLUDED_FILES.has(f) && !f.startsWith('google'))
  .sort();

const entries = files.map(extractEntry);

// Sort so key hubs appear naturally higher on ties
entries.sort((a, b) => {
  const pa = PRIORITY_URLS.has(a.u) ? 0 : 1;
  const pb = PRIORITY_URLS.has(b.u) ? 0 : 1;
  if (pa !== pb) return pa - pb;
  return a.t.localeCompare(b.t, 'fr');
});

fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
fs.writeFileSync(OUT_FILE, JSON.stringify({ generatedAt: new Date().toISOString().slice(0, 10), count: entries.length, items: entries }));

const byGroup = {};
for (const e of entries) byGroup[e.g] = (byGroup[e.g] || 0) + 1;
const kb = (fs.statSync(OUT_FILE).size / 1024).toFixed(1);
console.log(`Generated ${OUT_FILE}: ${entries.length} pages (${kb} KB)`);
console.log('Groups:', byGroup);
