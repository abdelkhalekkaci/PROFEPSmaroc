#!/usr/bin/env node
/**
 * Lot 2 du 21/12/2026 : « PDF » ajouté au titre des pages qui proposent un PDF sans le dire.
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
  { f: "orientations-pedagogiques-histoire-geographie-lycee-2007.html", title: "OP Histoire-Géographie Lycée 2007 : texte officiel PDF" },
  { f: "orientations-pedagogiques-histoire-geographie-college-2009.html", title: "OP Histoire-Géographie Collège 2009 : texte officiel PDF" },
  { f: "orientations-pedagogiques-physique-chimie-lycee-2007.html", title: "OP Physique-Chimie Lycée 2007 Maroc : texte officiel PDF" },
  { f: "orientations-pedagogiques-physique-chimie-college-2009.html", title: "OP Physique-Chimie Collège 2009 Maroc : texte officiel PDF" },
  { f: "orientations-pedagogiques-education-plastique-college-2009.html", title: "OP Éducation Plastique Collège 2009 : texte officiel PDF" },
  { f: "orientations-pedagogiques-technologie-industrielle-college-2009.html", title: "OP Technologie Industrielle Collège 2009 : PDF officiel" },
  { f: "orientations-pedagogiques-education-familiale-college-2009.html", title: "OP Éducation Familiale Collège 2009 : texte officiel PDF" },
  { f: "orientations-pedagogiques-economie-gestion-lycee-2007.html", title: "OP Économie et Gestion Lycée 2007 Maroc : texte officiel PDF" },
  { f: "bibliotheque-numerique-eps.html", title: "Bibliothèque EPS Maroc : OP 2007/2009, cahiers et guides PDF" },
  { f: "cahier-de-textes-obligations-horaires-professeur-eps-maroc.html", title: "Cahier de textes EPS : note 155 et obligations horaires PDF" },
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
