#!/usr/bin/env node
/**
 * Hub « textes officiels » : TOUS les documents PDF du site, et chaque bouton
 * « Télécharger le PDF » mène à la page du document (le téléchargement se fait
 * depuis cette page).
 *
 *   node scripts/build-hub-all-docs.mjs
 *
 * 1. Chaque carte existante (.tx-card) : titre et bouton -> page du document.
 *    Le PDF de la carte est gardé dans data-pdf, ce qui rend le script rejouable.
 * 2. Ajoute (ou remplace) entre deux repères les sections des documents qui
 *    n'étaient pas sur le hub : législation et MENPS, OP de toutes les matières,
 *    cahiers d'EPS, fiches de terrain. Remplace l'ancienne section « autres textes ».
 * 3. Met à jour le sommaire et le compteur de documents.
 *
 * Lit scripts/doc-pages/index.json et scripts/model-pages/index.json (PDF -> page).
 * Lancer après build-doc-pages.mjs / build-model-pages.mjs, et après
 * build-textes-officiels.mjs si celui-ci est relancé.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pdfPages } from './lib/pdf-pages.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const PUB = path.join(ROOT, 'public');
const HUB = path.join(PUB, 'textes-officiels-eps-sport-scolaire-maroc.html');
const START = '<!-- PROFEPS_ALL_DOCS_START -->';
const END = '<!-- PROFEPS_ALL_DOCS_END -->';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const mo = (n) => (n / 1048576 >= 1 ? `${(n / 1048576).toFixed(1).replace('.', ',')} Mo` : `${Math.max(1, Math.round(n / 1024))} Ko`);
const exists = (p) => fs.existsSync(path.join(PUB, p));

// ---------------------------------------------------------------------------
// PDF -> page
// ---------------------------------------------------------------------------
const PAGE = new Map();
for (const f of ['doc-pages', 'model-pages']) {
  for (const x of JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts', f, 'index.json'), 'utf8'))) PAGE.set(x.pdf, x.slug + '.html');
}
for (const part of ['secondaire-partie-2', 'primaire-prescolaire']) PAGE.set(`/pdf/textes-officiels/liste-materiel-eps-2026-${part}-ar.pdf`, 'ar-qaimat-adawat-tarbiya-badaniya-2026.html');

// ---------------------------------------------------------------------------
// Nouvelles sections
// ---------------------------------------------------------------------------
const L = '/pdf/legislation/';
// [pdf, page, titre (ar ou fr), sous-titre fr, date, arabe ?]
const LEGISLATION = [
  [L + 'statut-particulier-menps-decret-2-24-140-bo-7277.pdf', 'ar-marsoum-2-24-140-nidam-assassi-modakhal-2024.html', 'المرسوم 2.24.140: النظام الأساسي الجديد لموظفي الوزارة', 'Statut particulier des fonctionnaires du MENPS (2024, BO 7277)', '2024', true],
  [L + 'loi-30-09-dahir-1-10-150-education-physique-sports-ar.pdf', 'ar-qanoun-30-09-tarbiya-badaniya-riyada.html', 'القانون 30.09 المتعلق بالتربية البدنية والرياضة (ظهير 1.10.150)', 'Loi 30-09 relative à l’éducation physique et aux sports (BO 5885)', '2010', true],
  [L + 'decret-2-10-628-loi-30-09-eps-sport-scolaire-maroc-bo-5997.pdf', 'ar-marsoum-2-10-628-qanoun-30-09-tarbiya-badaniya-riyada.html', 'المرسوم 2.10.628 بتطبيق القانون 30.09 المتعلق بالتربية البدنية والرياضة', 'Décret d’application de la loi 30-09 sur l’EPS et le sport (BO 5997)', '2011', true],
  [L + 'decret-2-02-376-statut-etablissements-scolaires-maroc-ar.pdf', 'ar-marsoum-2-02-376-nidam-assassi-moassassat-taalim.html', 'المرسوم 2.02.376: النظام الأساسي لمؤسسات التربية والتعليم العمومي', 'Statut des établissements d’éducation et d’enseignement public', '2002', true],
  [L + 'loi-cadre-51-17-systeme-education-formation-maroc-fr.pdf', 'loi-cadre-51-17-systeme-education-formation-maroc.html', 'Loi-cadre 51.17 relative au système d’éducation, de formation et de recherche scientifique', 'Version française, 59 articles', '2019', false],
  [L + 'projet-loi-59-21-enseignement-scolaire-maroc-ar.pdf', 'ar-machrouaa-qanoun-59-21-taalim-madrassi-maroc.html', 'مشروع القانون 59.21 المتعلق بالتعليم المدرسي', 'Projet de loi 59.21 relatif à l’enseignement scolaire', '2021', true],
  [L + 'note-014-24-projet-etablissement-integre-pei-annexes-2024-ar.pdf', 'ar-modakira-014-24-machrouaa-moassassa-mondamij-pei.html', 'المذكرة 014×24: مشروع المؤسسة المندمج وملحقاه', 'Note 014-24 : projet d’établissement intégré (PEI)', '2024', true],
  [L + 'arrete-047-19-note-0531-19-education-inclusive-maroc-ar.pdf', 'ar-qarar-047-19-modakira-0531-19-tarbiya-damija-maroc.html', 'القرار 047.19 والمذكرة 0531/19: التربية الدامجة', 'Arrêté 047-19 et note 0531-19 : éducation inclusive', '2019', true],
  [L + 'note-106-19-projet-personnel-apprenant-orientation-ar.pdf', 'ar-modakira-106-19-machrouaa-chakhsi-lilmotallim-tawjih.html', 'المذكرة 106×19: المشروع الشخصي للمتعلم والتوجيه', 'Note 106-19 : projet personnel de l’apprenant', '2019', true],
  [L + 'note-46-2004-charte-bonne-conduite-fonctionnaire-ar.pdf', 'ar-modakira-46-2004-mithaq-hossn-solouk-mowadaf.html', 'المذكرة 46 لسنة 2004: ميثاق حسن سلوك الموظف العمومي', 'Charte de bonne conduite du fonctionnaire', '2004', true],
  [L + 'guide-education-inclusive-familles-associations-men-fr.pdf', 'guide-education-inclusive-familles-associations-maroc.html', 'Guide de l’éducation inclusive pour les familles et les associations', 'MEN et UNICEF', '—', false],
  [L + 'vision-strategique-reforme-2015-2030-csefrs-fr.pdf', 'vision-strategique-reforme-2015-2030-maroc.html', 'Vision stratégique de la réforme 2015-2030', 'Conseil supérieur de l’éducation (CSEFRS)', '2015', false],
  [L + 'feuille-de-route-2022-2026-menps-maroc-fr.pdf', 'feuille-de-route-2022-2026-menps-maroc.html', 'Feuille de route 2022-2026 du MENPS', 'Pour une école publique de qualité', '2022', false],
  [L + 'guide-legislation-scolaire-ethique-profession-men-maroc.pdf', 'ar-dalil-tachriie-madrassi-akhlaqiyat-mihna-maroc.html', 'دليل التشريع المدرسي وأخلاقيات المهنة', 'Guide de législation scolaire et d’éthique professionnelle', '—', true],
  [L + 'cours-complet-legislation-scolaire-maroc-ens-fes-dr-najjari.pdf', 'ar-dars-tashri-madrasi-najjari-ens-fes.html', 'مادة التشريع المدرسي (د. خالد النجاري، المدرسة العليا للأساتذة بفاس)', 'Cours de législation scolaire, 17 chapitres', '—', true],
  [L + 'module-fadeep-legislation-scolaire-organisation-administrative-maroc.pdf', 'ar-mojazoat-tashri-madrasi-fadeep.html', 'مجزوءة التشريع المدرسي والتنظيم الإداري والتربوي', 'Module de formation FADEEP', '2017', true],
  [L + 'sciences-education-resume-crmef-2026-ar.pdf', 'ar-olom-tarbiya-ossara-osboua-akhir-crmef-2026.html', 'علوم التربية: عصارة الأسبوع الأخير (CRMEF 2026)', 'Résumé de sciences de l’éducation pour le concours', '2026', true],
];

const SUBJECTS = {
  allemand: 'Allemand', anglais: 'Anglais', arabe: 'Arabe', 'arts-appliques': 'Arts appliqués', 'economie-gestion': 'Économie et gestion',
  'education-familiale': 'Éducation familiale', 'education-islamique': 'Éducation islamique', 'education-musicale': 'Éducation musicale',
  'education-plastique': 'Éducation plastique', eps: 'EPS (version arabe)', espagnol: 'Espagnol', francais: 'Français',
  'histoire-geographie': 'Histoire-géographie', informatique: 'Informatique', italien: 'Italien', mathematiques: 'Mathématiques',
  philosophie: 'Philosophie', 'physique-chimie': 'Physique-chimie', 'sciences-ingenieur-ste': 'Sciences de l’ingénieur (STE)',
  'sciences-ingenieur-stm': 'Sciences de l’ingénieur (STM)', svt: 'SVT', 'technologie-industrielle': 'Technologie industrielle',
};
const opDocs = () => {
  const dir = path.join(PUB, 'documents', 'op');
  const htmls = fs.readdirSync(PUB).filter((f) => f.startsWith('orientations-pedagogiques-') && f.endsWith('.html'));
  const cache = new Map(htmls.map((f) => [f, fs.readFileSync(path.join(PUB, f), 'utf8')]));
  const out = [];
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.pdf')).sort()) {
    const pdf = `/documents/op/${f}`;
    const m = f.match(/^op-(.+?)-(college|lycee|primaire|curriculum)-(\d{4})(?:-ar)?\.pdf$/) || f.match(/^op-(primaire)-(\d{4})\.pdf$/);
    let subject; let level; let year;
    if (f === 'op-primaire-2021.pdf') { subject = 'Curriculum du primaire'; level = 'Primaire'; year = '2021'; }
    else if (m) {
      subject = SUBJECTS[m[1]] || m[1]; year = m[3];
      level = { college: 'Collège', lycee: 'Lycée', primaire: 'Primaire', curriculum: 'Curriculum' }[m[2]];
    } else throw new Error(`OP non reconnue : ${f}`);
    let page = f.startsWith('op-eps-') ? 'orientations-pedagogiques-eps-2007-2009.html'
      : htmls.find((h) => h === `orientations-pedagogiques-${f.replace(/^op-/, '').replace(/\.pdf$/, '')}.html`)
      || htmls.find((h) => cache.get(h).includes(pdf));
    if (!page) throw new Error(`Pas de page pour ${pdf}`);
    out.push([pdf, page, `OP ${subject} · ${level} ${year}`, level === 'Lycée' ? 'Orientations pédagogiques, secondaire qualifiant' : level === 'Collège' ? 'Orientations pédagogiques, secondaire collégial' : 'Programme et orientations officielles', year, false]);
  }
  return out;
};

const CAHIERS = [
  ['/assets/aistudio/Cahier_Journalier_Classique_8fee1a89.pdf', 'cahier-journalier-eps-maroc-pdf.html', 'Cahier journalier du professeur d’EPS', 'Présences, tenue, tests et notes · 8 éditions', '2026', false],
  ['/assets/aistudio/Cahier_de_Textes_EPS_Classique_9ebf2e7d.pdf', 'cahier-de-textes-eps-maroc-pdf.html', 'Cahier de textes EPS', 'Synthèse de cycle et fiches de séances · 8 éditions', '2026', false],
  ['/assets/aistudio/Cahier_ASS_Classique_610ffa2c.pdf', 'cahier-ass-eps-maroc-pdf.html', 'Cahier d’A.S.S (association sportive scolaire)', 'Bureau, budget, séances et tournois · 8 éditions', '2026', false],
];
const TERRAIN = [
  ['/pdf/feuilles-match-frmss/feuille-de-match-frmss-football.pdf', 'feuilles-de-match-frmss-sport-scolaire-pdf.html', 'Feuille de match FRMSS football (كرة القدم)', '18 joueurs, changements, tirs au but, équipe d’arbitrage', '2026', false],
  ['/pdf/feuilles-match-frmss/feuille-de-match-frmss-basketball.pdf', 'feuilles-de-match-frmss-sport-scolaire-pdf.html', 'Feuille de match FRMSS basketball (كرة السلة)', 'Marque courante 1-120, fautes, temps morts', '2026', false],
  ['/pdf/feuilles-match-frmss/feuille-de-match-frmss-handball.pdf', 'feuilles-de-match-frmss-sport-scolaire-pdf.html', 'Feuille de match FRMSS handball (كرة اليد)', 'Buts, exclusions 2 min, jets de 7 m, rapport des arbitres', '2026', false],
  ['/pdf/feuilles-match-frmss/feuille-de-match-frmss-volleyball.pdf', 'feuilles-de-match-frmss-sport-scolaire-pdf.html', 'Feuille de match FRMSS volleyball (الكرة الطائرة)', '5 sets, rotation I-VI, libéro, résultats par set', '2026', false],
  ['/pdf/modeles/guide-projet-pedagogique-eps-projet-ass-profeps.pdf', 'guide-projet-pedagogique-eps-ass-pdf.html', 'Guide du projet pédagogique EPS et du projet d’ASS', 'Méthode en 8 étapes, 10 fiches outils, bibliographie des textes officiels', '2026', false],
  ['/pdf/fiche-releve-vameval.pdf', 'fiche-releve-vameval-luc-leger-pdf.html', 'Fiches de relevé VAMEVAL et Luc Léger', 'Deux fiches de 32 élèves pour les tests de VMA', '2026', false],
];

// Sujets de concours retapés et corrigés (data/annales/*.json, PDF de scripts/concours/build-annale-pdf.mjs)
const ANNALES = fs.readdirSync(path.join(ROOT, 'data', 'annales')).filter((f) => f.endsWith('.json')).map((f) => {
  const a = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'annales', f), 'utf8'));
  return [`/pdf/annales/${a.id}.pdf`, `${a.slug}.html`, a.h1, `${a.sansCorrige ? 'Sujet retapé, sans corrigé' : 'Sujet retapé + corrigé ProfEPS expliqué'} · ${a.questions.length ? a.questions.length + " questions" : "rédaction"}`, a.sessionLabel.replace(/^Session /, ''), false];
}).sort((x, y) => y[1].localeCompare(x[1]));

// ---------------------------------------------------------------------------
const DL = '📥 Télécharger le PDF';
const card = ([pdf, page, title, sub, date, ar]) => {
  if (!exists(pdf.slice(1))) throw new Error(`PDF absent : ${pdf}`);
  if (!exists(page)) throw new Error(`Page absente : ${page}`);
  const file = path.join(PUB, pdf.slice(1));
  const n = pdfPages(file);
  const h3 = ar ? `<h3 class="tx-ar" dir="rtl" lang="ar"><a href="${page}">${esc(title)}</a></h3>` : `<h3 class="tx-fr"><a href="${page}">${esc(title)}</a></h3>`;
  return `      <article class="tx-card" data-pdf="${pdf}">
        ${h3}
        <p class="tx-fr">${esc(sub)}</p>
        <div class="tx-meta"><span>📅 ${esc(date)}</span>${n ? `<span>📄 ${n} p.</span>` : ''}<span>💾 ${mo(fs.statSync(file).size)}</span></div>
        <div class="tx-acts"><a class="tx-dl" href="${page}">${DL}</a></div>
      </article>`;
};
const sectionHtml = (id, h2, intro, docs) => `    <section class="tx-sec" id="${id}">
      <h2>${h2}</h2>
      <p>${intro}</p>
      <div class="tx-grid">
${docs.map(card).join('\n')}
      </div>
    </section>`;

const NEW_SECTIONS = [
  ['sujets-concours', '📝 Sujets de concours', 'Sujets des concours de l’éducation (CRMEF, examen professionnel…) retapés par ProfEPS, avec un corrigé expliqué question par question (sauf mention « sans corrigé »). Tous les sujets, classés par type d’examen : <a href="concours-crmef-hub.html">page Concours Taalim</a>.', ANNALES],
  ['legislation', '🏛️ Législation scolaire et textes du ministère', 'Statuts, lois, notes ministérielles et guides de législation scolaire utiles à tout enseignant, chacun expliqué sur sa page.', LEGISLATION],
  ['op-toutes-matieres', '📘 Orientations pédagogiques de toutes les matières', 'Les orientations pédagogiques officielles du collège (2009), du lycée (2007) et du primaire, matière par matière. Voir aussi la page <a href="orientations-pedagogiques-toutes-matieres.html">Orientations pédagogiques, toutes matières</a>.', opDocs()],
  ['cahiers', '📒 Cahiers d’EPS', 'Les trois cahiers du professeur d’EPS, chacun en 8 éditions. Présentation d’ensemble : <a href="cahiers-eps-maroc-pdf.html">Cahiers d’EPS</a>.', CAHIERS],
  ['fiches-terrain', '⏱️ Fiches de terrain', 'Fiches à imprimer pour les tests et l’évaluation en EPS.', TERRAIN],
];

// ---------------------------------------------------------------------------
let s = fs.readFileSync(HUB, 'utf8');

// 1. Cartes existantes (hors bloc généré)
const outside = (fn) => {
  const a = s.indexOf(START);
  if (a < 0) { s = fn(s); return; }
  const b = s.indexOf(END) + END.length;
  s = fn(s.slice(0, a)) + s.slice(a, b) + fn(s.slice(b));
};
let changed = 0; let missing = [];
outside((chunk) => chunk.split('<article class="tx-card"').map((part, i) => {
  if (i === 0) return part;
  const end = part.indexOf('</article>');
  let c = part.slice(0, end);
  const rest = part.slice(end);
  let pdf = (c.match(/^ data-pdf="([^"]+)"/) || c.match(/href="(\/(?:pdf|documents|assets)\/[^"]+\.pdf)"/) || [])[1];
  if (!pdf) { // carte déjà reliée à sa page sans data-pdf : on retrouve le PDF par la page
    const href = (c.match(/<h3[^>]*><a href="([^"]+)"/) || [])[1];
    pdf = [...PAGE].find(([, pg]) => pg === href)?.[0];
  }
  const page = pdf && PAGE.get(pdf);
  if (!page) { missing.push(pdf || c.slice(0, 80)); return part; }
  if (!/^ data-pdf=/.test(c)) c = ` data-pdf="${pdf}"` + c;
  c = c.replace(/(<h3 class="tx-(?:ar|fr)"[^>]*>)(?:<a href="[^"]*">)?([^<]*)(?:<\/a>)?(<\/h3>)/, `$1<a href="${page}">$2</a>$3`);
  c = c.replace(/<div class="tx-acts">[\s\S]*?<\/div>/, `<div class="tx-acts"><a class="tx-dl" href="${page}">${DL}</a></div>`);
  changed++;
  return c + rest;
}).join('<article class="tx-card"'));
if (missing.length) throw new Error(`Cartes sans page : ${missing.join(', ')}`);

// 2. Sections générées
const block = `${START}\n${NEW_SECTIONS.map(([id, h2, intro, docs]) => sectionHtml(id, h2, intro, docs)).join('\n')}\n    ${END}`;
if (s.includes(START)) s = s.slice(0, s.indexOf(START)) + block + s.slice(s.indexOf(END) + END.length);
else {
  const a = s.indexOf('<section class="tx-sec" id="autres-textes">');
  if (a < 0) throw new Error('Section autres-textes introuvable');
  const b = s.indexOf('</section>', a) + '</section>'.length;
  s = s.slice(0, a) + block + s.slice(b);
}

// 3. Sommaire et compteur
const secs = [...s.matchAll(/<section class="tx-sec" id="([^"]+)">\s*<h2>([^<]+)<\/h2>/g)].map((m) => [m[1], m[2]]);
const toc = `<nav class="tx-toc" aria-label="Sommaire">\n${secs.map(([id, t]) => `      <a href="#${id}">${t}</a>`).join('\n')}\n    </nav>`;
s = s.replace(/<nav class="tx-toc" aria-label="Sommaire">[\s\S]*?<\/nav>/, toc);
const total = (s.match(/<article class="tx-card"/g) || []).length;
s = s.replace(/📜 \d+ documents PDF/, `📜 ${total} documents PDF`);
fs.writeFileSync(HUB, s);
console.log(`✔ hub : ${changed} cartes existantes reliées à leur page, ${NEW_SECTIONS.reduce((n, x) => n + x[3].length, 0)} cartes ajoutées, ${total} cartes au total`);
