/**
 * build-hub.mjs — writes the content of concours-crmef-hub.html (between the navbar and the end ad / footer).
 * Documents are grouped by type of exam (TYPES), then by paper (groups): past papers from data/annales/*.json,
 * official documents (docs), guides. Calendar from data/concours/sessions.json.
 * The paid pack promo and the ebook strip already in the page are kept as they are.
 * Every PDF link opens the document page (#telecharger), never the file. Fails if a paper has no group or a page is missing.
 * Idempotent.  node scripts/concours/build-hub.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const PUB = path.join(ROOT, 'public');
const FILE = path.join(PUB, 'concours-crmef-hub.html');
const { sessions, next: NEXT } = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/concours/sessions.json'), 'utf8'));
const S = sessions.find(s => s.id === 'crmef-2026-11');
const date = a => (a.session.match(/\d{4}(?:-\d{2})?/) || ['0'])[0];
const ANNALES = fs.readdirSync(path.join(ROOT, 'data/annales')).filter(f => f.endsWith('.json'))
  .map(f => JSON.parse(fs.readFileSync(path.join(ROOT, 'data/annales', f), 'utf8')))
  .sort((a, b) => date(b).localeCompare(date(a)) || a.id.localeCompare(b.id));

// Evergreen page: no year in the content; only the title targets the upcoming session (sessions.json "next").
const TITLE = `Concours Taalim ${NEXT.year} : sujets corrigés, calendrier et préparation`;
const DESC = `Concours Taalim (CRMEF), examen professionnel, inspection, administration, orientation, agrégation : ${ANNALES.length} sujets corrigés en PDF classés par type d’examen.`;

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const MONTHS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const fd = iso => { const [y, m, d] = iso.split('-').map(Number); return `${d === 1 ? '1er' : d} ${MONTHS[m - 1]} ${y}`; };
const range = st => st.start === st.end ? (st.from ? `à partir du ${fd(st.start)}` : fd(st.start)) : `du ${fd(st.start)} au ${fd(st.end)}`;
const fmtN = n => n.toLocaleString('fr-FR').replace(/[\u202f\u00a0]/g, ' ');
const plural = (n, w) => `${n} ${w}${n > 1 ? 's' : ''}`;

const has = (...w) => a => w.some(x => a.id.includes(x));
const D = { // [page, title, note, arabic title?]
  specialite: ['ar-crmef-2026-itar-marjii-takhassus-eps', 'Cadre de référence, épreuve de spécialité EPS', 'Session 2026, coefficient 20, 4 heures'],
  didactique: ['ar-crmef-2026-itar-marjii-didactique-eps', 'Cadre de référence, épreuve de didactique EPS', 'Session 2026, coefficient 12, 2 heures'],
  sciencesEdu: ['ar-crmef-2026-itar-marjii-ulum-tarbiya', 'Cadre de référence, sciences de l’éducation', 'Session 2026, coefficient 8, 2 heures'],
  oral: ['ar-crmef-2026-wasf-ikhtibarat-shafawiya-eps', 'Description des épreuves orales, EPS', 'Session 2026, 57 axes officiels'],
  candidat: ['ar-crmef-2026-dalil-murashah-shafawi', 'Guide du candidat à l’oral', 'Déroulement et test professionnel (الرائز المهني)'],
  raiz: ['ar-raiz-mihani-amthila-wadaiyat', 'Exemples de situations du test professionnel', 'الرائز المهني'],
  programmes: ['ar-crmef-baramij-rasmiya-mubarat-eps-2024', 'Programmes officiels du concours EPS', 'Décision d’août 2024, barèmes des épreuves pratiques'],
  statut: ['ar-marsoum-2-24-140-nidam-assassi-modakhal-2024', 'Décret 2.24.140, statut des fonctionnaires du ministère', 'Bulletin officiel 7277, 2024'],
  etablissements: ['ar-marsoum-2-02-376-nidam-assassi-moassassat-taalim', 'Décret 2.02.376, statut des établissements scolaires', 'Conseils, missions, organisation'],
  pei: ['ar-modakira-014-24-machrouaa-moassassa-mondamij-pei', 'Note 014-24, projet d’établissement intégré', 'Avec ses deux annexes'],
  fadeep: ['ar-mojazoat-tashri-madrasi-fadeep', 'Module de législation scolaire et d’organisation administrative', 'Support de formation FADEEP'],
  charte: ['ar-modakira-46-2004-mithaq-hossn-solouk-mowadaf', 'Note 46-2004, charte de bonne conduite du fonctionnaire', 'Déontologie'],
  ppa: ['ar-modakira-106-19-machrouaa-chakhsi-lilmotallim-tawjih', 'Note 106-19, projet personnel de l’apprenant', 'Orientation scolaire'],
  inclusive: ['ar-qarar-047-19-modakira-0531-19-tarbiya-damija-maroc', 'Arrêté 047-19 et note 0531-19, éducation inclusive', '2019'],
  loicadre: ['loi-cadre-51-17-systeme-education-formation-maroc', 'Loi-cadre 51.17', 'Version française, 59 articles'],
  vision: ['vision-strategique-reforme-2015-2030-maroc', 'Vision stratégique 2015-2030', 'Conseil supérieur de l’éducation'],
  feuille: ['feuille-de-route-2022-2026-menps-maroc', 'Feuille de route 2022-2026', 'Ministère de l’Éducation nationale'],
  guideLeg: ['ar-dalil-tachriie-madrassi-akhlaqiyat-mihna-maroc', 'Guide de législation scolaire et d’éthique professionnelle', 'Ministère de l’Éducation nationale'],
  najjari: ['ar-dars-tashri-madrasi-najjari-ens-fes', 'Cours de législation scolaire', 'ENS de Fès, 17 chapitres'],
  resume: ['ar-olom-tarbiya-ossara-osboua-akhir-crmef-2026', 'Résumé de sciences de l’éducation', 'Révision de dernière semaine'],
  op: ['orientations-pedagogiques-toutes-matieres', 'Orientations pédagogiques, toutes matières', 'Primaire, collège 2009, lycée 2007'],
};
const DISCIPLINES = [['anglais', 'Anglais'], ['arabe', 'Arabe'], ['education-islamique', 'Éducation islamique'], ['francais', 'Français'], ['sciences-sociales', 'Histoire-géographie'], ['informatique', 'Informatique'], ['maths', 'Mathématiques'], ['philosophie', 'Philosophie'], ['physique-chimie', 'Physique-chimie'], ['svt', 'SVT']];

// groups: first matching test wins.
const TYPES = [
  { id: 'sujets-corriges', serie: undefined, nav: 'Concours CRMEF (enseignant)', ar: 'مباراة ولوج المراكز الجهوية لمهن التربية والتكوين',
    who: 'Licenciés qui veulent devenir enseignants',
    text: `<p>Le concours comprend un écrit, puis un oral pour les candidats admissibles. Pour l’EPS, les cadres de référence de la session 2026 fixent trois épreuves écrites : la spécialité (coefficient 20, 4 heures), la didactique (coefficient 12, 2 heures) et les sciences de l’éducation (coefficient 8, 2 heures). Les candidats en EPS passent aussi des épreuves pratiques.</p>
      <p>Les sujets corrigés de ce concours portent pour l’instant sur l’EPS. Pour les autres matières, entraînez-vous avec les <a href="#specialites-section">QCM par spécialité</a>.</p>`,
    groups: [['Épreuve de spécialité EPS', has('specialite')], ['Épreuve de didactique EPS', has('didactique')]], open: true,
    docs: ['specialite', 'didactique', 'sciencesEdu', 'oral', 'candidat', 'raiz', 'programmes'],
    guides: [['concours.html', 'Préparer le concours EPS'], ['ar-concours-crmef-eps-maroc.html', 'دليل مباراة التربية البدنية', 1], ['article-orientation-prof-eps.html', 'Devenir professeur d’EPS']] },
  { id: 'examen-professionnel', serie: 'examen-pro', nav: 'Examen professionnel', ar: 'امتحان الكفاءة المهنية',
    who: 'Enseignants en poste qui visent le grade supérieur',
    text: `<p>L’épreuve de didactique dure 3 heures. Elle part le plus souvent d’une situation de terrain : une fiche de séance à analyser, un rapport de visite ou une étude de cas dans une activité physique. Choisissez d’abord votre cycle, collège ou lycée qualifiant, car les sujets diffèrent.</p>`,
    groups: [['Didactique EPS, collège', has('eps-college')], ['Didactique EPS, lycée qualifiant', a => /^kafaa.*eps-qualifiant/.test(a.id)], ['Sciences de l’éducation', has('sciences-education')], ['Concours professionnel', has('concours-pro')]],
    docs: ['statut', 'op', 'resume'],
    guides: [['article-examen-pro.html', 'Guide de l’examen professionnel EPS'], ['article-concours-examen-professionnel-crmef-primaire.html', 'Examen professionnel du primaire'], ['ar-manhajiyat-wadia-mihaniya-oloum-tarbiya-2026.html', 'منهجية الوضعية المهنية وعلوم التربية', 1]] },
  { id: 'inspection', serie: 'inspection', nav: 'Inspection (CFIE)', ar: 'مباراة مركز تكوين مفتشي التعليم',
    who: 'Enseignants qui veulent devenir inspecteurs',
    text: `<p>Dans les sessions de 2015 à 2023, un candidat du secondaire qualifiant passe les connaissances de sa discipline (3 heures, coefficient 3) et la pédagogie ou la didactique de cette discipline (2 heures, coefficient 2). Le sujet général sur les questions d’éducation (2 heures, coefficient 1) est commun à toutes les filières.</p>`,
    groups: [['Sujet général, commun à toutes les filières', has('sujet-general')], ['Enseignement primaire', has('primaire')], ['Secondaire collégial', has('college')], ['Éducation physique et sportive', has('-eps-')], ...DISCIPLINES.map(([k, l]) => [`Secondaire qualifiant : ${l}`, has(`qualifiant-${k}`)])],
    docs: ['op', 'loicadre', 'vision', 'statut', 'inclusive'],
    guides: [['article-concours-inspection-primaire.html', 'Guide du concours d’inspection'], ['concours-inspection-orientation-administration-maroc.html', '300 QCM inspection, orientation et administration']] },
  { id: 'administration-educative', serie: 'administration', nav: 'Administration éducative', ar: 'مباراة مسلك أطر الإدارة التربوية',
    who: 'Enseignants qui visent la direction d’un établissement',
    text: `<p>De 2014 à 2020, l’écrit tient en un seul sujet de 4 heures, bâti sur une situation d’établissement. Les sujets de 2022 et de 2025 séparent les épreuves : situation professionnelle et nouveautés du système éducatif en 2022, sciences de l’éducation et étude de cas en 2025.</p>`,
    groups: [['Sessions 2022 et 2025, épreuves séparées', has('admin-2022', 'admin-2025')], ['Sessions 2014 à 2020, écrit unique', a => date(a) < '2021' && !a.id.includes('premier-grade')], ['Examen d’accès au 1er grade', has('premier-grade')]],
    docs: ['etablissements', 'pei', 'statut', 'fadeep', 'charte'],
    guides: [['article-concours-administration-educative.html', 'Guide du concours d’administration'], ['concours-inspection-orientation-administration-maroc.html', '300 QCM inspection, orientation et administration']] },
  { id: 'orientation-planification', serie: 'orientation', nav: 'Orientation et planification (COPE)', ar: 'مباراة مركز التوجيه والتخطيط التربوي',
    who: 'Futurs conseillers en orientation ou en planification',
    text: `<p>Les sujets se répartissent en quatre domaines. La psychologie concerne surtout la filière orientation et le domaine socio-économique la filière planification. Les politiques publiques et les tests psychotechniques reviennent dans les deux. Vérifiez la filière indiquée sur chaque sujet avant de vous entraîner.</p>`,
    groups: [['Politiques publiques éducatives', has('politiques-publiques')], ['Psychologie de l’éducation', has('psychologie', 'situation-educative')], ['Domaine socio-économique', has('socio-economique')], ['Tests psychotechniques', has('psychotechnique')]],
    docs: ['ppa', 'loicadre', 'vision', 'feuille'],
    guides: [['article-concours-orientation-planification.html', 'Guide du concours COPE'], ['concours-inspection-orientation-administration-maroc.html', '300 QCM inspection, orientation et administration']] },
  { id: 'agregation', serie: 'agregation', nav: 'Agrégation', ar: 'مباراة ولوج سلك تحضير التبريز',
    who: 'Candidats au cycle de préparation à l’agrégation',
    text: `<p>Trois sujets de 4 heures, un par discipline : mathématiques, sciences physiques, économie et gestion. Il n’y a pas encore de sujet d’EPS dans cette série.</p>`,
    groups: [['Épreuves écrites', () => true]], docs: [], guides: [] },
  { id: 'sortie-administration', serie: 'sortie', nav: 'Examens de sortie du CRMEF', ar: 'امتحانات التخرج والتصديق على المجزوءات',
    who: 'Stagiaires en fin de formation',
    text: `<p>Ces sujets viennent du cycle de l’administration éducative. L’examen de fin de formation est un écrit de 4 heures sur une situation d’établissement. La validation des modules se fait par des épreuves de 2 heures, propres à chaque centre régional. Les stagiaires en EPS trouveront leur examen dans le guide de sortie.</p>`,
    groups: [['Examen de fin de formation', has('fin-formation')], ['Validation des modules', () => true]],
    docs: ['etablissements', 'pei', 'fadeep', 'inclusive'],
    guides: [['article-examen-sortie-crmef-eps.html', 'Examen de sortie EPS : mémoire et stage'], ['article-inspection-pedagogique-titularisation-eps-maroc.html', 'Inspection et titularisation']] },
];
const COMMON = ['resume', 'loicadre', 'feuille', 'vision', 'guideLeg', 'najjari'];
const QCM = [ // [slug, label, search words]
  ['eps', 'Éducation physique et sportive', 'eps sport التربية البدنية'], ['primaire', 'Enseignement primaire', 'primaire التعليم الابتدائي'], ['maths', 'Mathématiques', 'maths الرياضيات'],
  ['physique-chimie', 'Physique-chimie', 'pc الفيزياء الكيمياء'], ['svt', 'Sciences de la vie et de la Terre', 'svt علوم الحياة والأرض'], ['francais', 'Français', 'اللغة الفرنسية'], ['arabe', 'Arabe', 'اللغة العربية'],
  ['histoire-geographie', 'Histoire-géographie', 'hg الاجتماعيات التاريخ الجغرافيا'], ['philosophie', 'Philosophie', 'philo الفلسفة'], ['informatique', 'Informatique', 'info المعلوميات'],
  ['anglais', 'Anglais', 'english اللغة الإنجليزية'], ['education-islamique', 'Éducation islamique', 'التربية الإسلامية'], ['economie-gestion', 'Économie et gestion', 'eco الاقتصاد التدبير'],
];

const step = id => S.steps.find(x => x.id === id);
const FAQ = [
  ['Comment s’inscrire au concours Taalim (CRMEF) ?', `L’inscription se fait uniquement en ligne sur wolouj.men.gov.ma. Pour la session de novembre 2026 (${fmtN(S.places)} places, âge maximum ${S.ageMax} ans), elle était ouverte ${range(step('inscription'))}. L’écrit a eu lieu le ${fd(step('ecrit').start)}, les épreuves pratiques d’EPS ${range(step('pratique-eps'))} et les oraux ${range(step('oral'))}.`],
  ['Où trouver le tawsif (التوصيف) du concours en PDF ?', 'Le tawsif, ou cadre de référence, fixe les domaines de chaque épreuve et leur poids. Les cadres de l’EPS et des sciences de l’éducation sont dans la section « Concours CRMEF » de cette page, avec une explication et le PDF officiel. Ceux des autres matières sont publiés sur men.gov.ma.'],
  ['Où consulter les résultats du concours ?', `Chaque académie régionale (AREF) publie ses listes, relayées sur wolouj.men.gov.ma. Pour la session de novembre 2026 : résultats de l’écrit le ${fd(step('resultats-ecrit').start)}, résultats définitifs ${range(step('resultats'))}, inscription au CRMEF ${range(step('inscription-crmef'))}, début de la formation le ${fd(step('formation').start)}.`],
  ['Les corrigés sont-ils officiels ?', 'Non, sauf mention contraire. Les corrigés sont rédigés par ProfEPS et peuvent contenir des erreurs. Quand les éléments de réponse officiels existent, la page du sujet le précise.'],
  ['ما هي التوجيهات التربوية المعتمدة في مباراة التعليم تخصص التربية البدنية؟', 'التوجيهات التربوية لسنة 2009 بالنسبة للثانوي الإعدادي، والتوجيهات التربوية لسنة 2007 بالنسبة للثانوي التأهيلي، إضافة إلى الإطار المرجعي الرسمي لكل اختبار.', 1],
];

const CSS = `<style id="chub-css">
.chub{color:var(--ink);font-family:var(--font-sans);font-size:1rem;line-height:1.6}
.chub *{box-sizing:border-box}
.chub-wrap{max-width:70rem;margin:0 auto;padding:0 1.25rem}
.chub [lang="ar"]{font-family:var(--font-ar)}
.chub a{color:var(--primary)}
html[data-theme="dark"] .chub a{color:#A9B6FF}
.chub a:focus-visible,.chub summary:focus-visible,.chub input:focus-visible{outline:2px solid var(--primary);outline-offset:2px}
.chub h1,.chub h2,.chub h3{font-family:var(--font-display);color:var(--ink);line-height:1.2;margin:0;text-wrap:balance}
.chub h1{font-size:clamp(1.75rem,5vw,2.75rem);font-weight:800;max-width:22ch}
.chub h2{font-size:clamp(1.375rem,3.5vw,1.75rem);font-weight:700}
.chub h3{font-size:1.125rem;font-weight:700}
.chub p{margin:.75rem 0 0;max-width:68ch}
.chub-hero{padding:2.5rem 0 2rem}
.chub-hero .lead{font-size:1.125rem;color:var(--slate)}
.chub-search{margin:1.5rem 0 0;max-width:36rem}
.chub-search label{display:block;font-weight:600;margin-bottom:.375rem}
.chub-search input{width:100%;min-height:3rem;padding:.5rem 1rem;font:inherit;color:var(--ink);background:var(--surface);border:1px solid var(--slate);border-radius:var(--radius-sm)}
.chub-status{min-height:1.6rem;color:var(--slate)}
.chub-index{list-style:none;margin:1rem 0 0;padding:0;border-top:1px solid var(--border)}
.chub-index li{border-bottom:1px solid var(--border)}
.chub-index a{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr) 5rem;gap:.125rem 1.5rem;align-items:baseline;padding:.875rem .5rem;text-decoration:none}
.chub-index a:hover{background:var(--primary-soft)}
.chub-index b{font-weight:700}
.chub-index span{color:var(--slate)}.chub-index span:last-child{text-align:right}
.chub-links{display:flex;flex-wrap:wrap;gap:.25rem 1.5rem;margin:1rem 0 0;padding:0;list-style:none}
.chub-links a{display:inline-block;padding:.5rem 0;font-weight:600}
.chub-sec{padding:3rem 0 0;scroll-margin-top:5rem}
.chub-sec .ar{color:var(--slate);margin-top:.25rem;width:fit-content}
.chub-sec h3{margin-top:2rem}
.chub-group{border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--surface);margin-top:.75rem}
.chub-group summary{display:flex;align-items:center;gap:.75rem;min-height:3.25rem;padding:.625rem 1rem;cursor:pointer;list-style:none;font-weight:700}
.chub-group summary::-webkit-details-marker{display:none}
.chub-group summary::after{content:"";flex:none;width:.5rem;height:.5rem;border:solid var(--slate);border-width:0 2px 2px 0;transform:rotate(45deg)}
.chub-group[open] summary::after{transform:rotate(-135deg)}
.chub-group summary span{margin-left:auto;font-weight:400;color:var(--slate);text-align:right}
.chub-list{list-style:none;margin:0;padding:0 1rem}
.chub-list li{display:grid;grid-template-columns:8.5rem minmax(0,1fr) auto;gap:.125rem 1rem;align-items:baseline;padding:.75rem 0;border-top:1px solid var(--border)}
.chub-list .when,.chub-list .info{color:var(--slate);font-size:.9375rem}
.chub-list .what{font-weight:600}
.chub-list .what[lang="ar"]{text-align:right}
.chub-list .info{grid-column:2}
.chub-list .pdf{grid-row:1/span 2;grid-column:3;align-self:center;padding:.5rem .875rem;border:1px solid var(--border-strong);border-radius:var(--radius-sm);font-weight:600;text-decoration:none}
.chub-list .pdf:hover{border-color:var(--primary)}
.chub-list--docs{padding:0;margin-top:.75rem;border-bottom:1px solid var(--border)}
.chub-list--docs li{grid-template-columns:minmax(0,1fr) auto}
.chub-list--docs .info{grid-column:1}.chub-list--docs .pdf{grid-column:2}
.chub table{width:100%;border-collapse:collapse;margin-top:1rem}
.chub th,.chub td{text-align:left;padding:.75rem 1rem .75rem 0;border-bottom:1px solid var(--border);vertical-align:baseline}
.chub thead th{color:var(--slate);font-weight:600}
.chub td a{display:inline-block;padding:.375rem 0;font-weight:600;white-space:nowrap}
.chub-faq{margin-top:1.5rem}.chub-faq p{margin-top:.375rem}
.chub [hidden]{display:none!important}
@media (max-width:40rem){
.chub-hero{padding-top:1.5rem}
.chub th,.chub td{padding-right:.5rem;overflow-wrap:anywhere}
.chub-index a{grid-template-columns:minmax(0,1fr) auto}
.chub-index span:nth-child(2){grid-row:2;grid-column:1/-1}
.chub-list li{grid-template-columns:minmax(0,1fr) auto}
.chub-list:not(.chub-list--docs) :is(.when,.what,.info){grid-column:1}
.chub-list:not(.chub-list--docs) .pdf{grid-row:1/span 3;grid-column:2}
}
</style>`;

const page = f => { if (!fs.existsSync(path.join(PUB, f))) throw new Error(`Page absente : ${f}`); return `/${f}`; };
const row = a => {
  const ar = a.lang === 'ar';
  const n = a.questions.length;
  const month = date(a).split('-');
  const when = month[1] ? `${MONTHS[month[1] - 1]} ${month[0]}` : month[0];
  const url = page(`${a.slug}.html`);
  return `          <li data-k="${esc(`${a.id.replace(/-/g, ' ')} ${a.specialite}${a.id.includes('sciences-sociales') ? ' histoire geographie' : ''}`)}"><span class="when">${when}</span><a class="what" href="${url}"${ar ? ' lang="ar" dir="rtl"' : ''}>${esc(a.h1)}</a><span class="info">${n ? `${plural(n, 'question')}, à faire en ligne` : 'Sujet rédigé, avec plan corrigé'}${ar ? ', en arabe' : ''}</span><a class="pdf" href="${url}#telecharger" aria-label="${esc(`PDF : ${a.h1}`)}">PDF</a></li>`;
};
const docs = keys => `<ul class="chub-list chub-list--docs">
${keys.map(k => { const [slug, title, note] = D[k]; const url = page(`${slug}.html`); return `          <li><a class="what" href="${url}">${esc(title)}</a><span class="info">${esc(note)}</span>${fs.readFileSync(path.join(PUB, `${slug}.html`), 'utf8').includes('.pdf') ? `<a class="pdf" href="${url}" aria-label="${esc(`PDF : ${title}`)}">PDF</a>` : ''}</li>`; }).join('\n')}
        </ul>`;

function typeHtml(t) {
  const left = new Set(t.list);
  const groups = t.groups.map(([label, test], i) => {
    const list = [...left].filter(test);
    list.forEach(a => left.delete(a));
    if (!list.length) throw new Error(`Groupe vide : ${t.id} / ${label}`);
    const years = [...new Set(list.map(a => date(a).slice(0, 4)))].sort();
    return `      <details class="chub-group"${t.open || t.groups.length === 1 ? ' open' : ''}>
        <summary>${esc(label)} <span>${plural(list.length, 'sujet')}, ${years.length > 1 ? `${years[0]} à ${years.at(-1)}` : years[0]}</span></summary>
        <ul class="chub-list">
${list.map(row).join('\n')}
        </ul>
      </details>`;
  }).join('\n');
  if (left.size) throw new Error(`Sujets sans groupe (${t.id}) : ${[...left].map(a => a.id).join(', ')}`);
  return `    <section class="chub-sec" id="${t.id}">
      <h2>${esc(t.nav)}</h2>
      <p class="ar" lang="ar" dir="rtl">${t.ar}</p>
      ${t.text}
      <h3>Sujets corrigés</h3>
${groups}
${t.docs.length ? `      <h3>Textes officiels et documents</h3>
        ${docs(t.docs)}
` : ''}${t.guides.length ? `      <h3>Guides et entraînement</h3>
      <ul class="chub-links">${t.guides.map(([h, l, ar]) => `<li><a href="${page(h)}"${ar ? ' lang="ar" dir="rtl"' : ''}>${esc(l)}</a></li>`).join('')}</ul>
` : ''}    </section>`;
}

const known = new Set(TYPES.map(t => t.serie));
const orphan = ANNALES.filter(a => !known.has(a.serie));
if (orphan.length) throw new Error(`Série inconnue : ${orphan.map(a => a.id).join(', ')}`);
for (const t of TYPES) t.list = ANNALES.filter(a => a.serie === t.serie);

function calendarHtml() {
  return `    <section class="chub-sec" id="calendrier">
      <h2>Calendrier du concours CRMEF</h2>
      <p><strong>Session ${NEXT.year} : pas encore annoncée.</strong> ${esc(NEXT.pattern)}</p>
      <h3>Session de novembre 2026</h3>
      <p>${fmtN(S.places)} places, âge maximum ${S.ageMax} ans. ${esc(S.placesDetail)}.</p>
      <table>
        <thead><tr><th scope="col">Étape</th><th scope="col">Date</th></tr></thead>
        <tbody>
${S.steps.map(x => `          <tr><td>${esc(x.label)}</td><td>${esc(range(x))}</td></tr>`).join('\n')}
        </tbody>
      </table>
      <p>Portail officiel : <a href="${esc(S.portal)}" target="_blank" rel="noopener">wolouj.men.gov.ma</a>. Sources : ${S.sources.map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join(', ')}.</p>
    </section>`;
}

function contentHtml(ebook, pack) {
  return `<!-- HUB_CONCOURS_HERO -->
${CSS}
<main class="chub">
  <header class="chub-hero">
    <div class="chub-wrap">
      <h1>Concours Taalim et CRMEF : sujets corrigés par type d’examen</h1>
      <p class="lead">${ANNALES.length} sujets des concours et examens du ministère de l’Éducation nationale, retapés en PDF et corrigés, avec les textes officiels à connaître et le calendrier.</p>
      <div class="chub-search">
        <label for="chub-q">Chercher un sujet</label>
        <input type="search" id="chub-q" placeholder="Matière, année ou épreuve" autocomplete="off">
      </div>
      <p class="chub-status" id="chub-status" role="status"></p>
      <nav id="preparer-par-metier" aria-label="Types d’examen">
        <ul class="chub-index">
${TYPES.map(t => `          <li><a href="#${t.id}"><b>${esc(t.nav)}</b><span>${esc(t.who)}</span><span>${plural(t.list.length, 'sujet')}</span></a></li>`).join('\n')}
        </ul>
        <ul class="chub-links"><li><a href="#calendrier">Calendrier</a></li><li><a href="#specialites-section">QCM par spécialité</a></li><li><a href="#tronc-commun">Documents communs</a></li><li><a href="#questions">Questions fréquentes</a></li></ul>
      </nav>
    </div>
  </header>
  <div class="chub-wrap">
${TYPES.map(typeHtml).join('\n\n')}

    <section class="chub-sec" id="tronc-commun">
      <h2>Documents communs à tous les concours</h2>
      <p>Les sciences de l’éducation, la législation scolaire et les textes de la réforme reviennent d’un concours à l’autre. Commencez par ces documents, puis passez aux sujets.</p>
        ${docs(COMMON)}
      <ul class="chub-links"><li><a href="${page('qcm-sciences-education-crmef.html')}">QCM de sciences de l’éducation</a></li><li><a href="${page('bibliotheque-sciences-education-crmef-pdf-maroc.html')}">Bibliothèque PDF des sciences de l’éducation</a></li><li><a href="${page('textes-officiels-eps-sport-scolaire-maroc.html')}">Tous les textes officiels en PDF</a></li></ul>
    </section>

    <section class="chub-sec" id="specialites-section">
      <h2>QCM par spécialité</h2>
      <p>Des questions d’entraînement écrites par ProfEPS, avec une explication pour chaque réponse. Elles ne viennent pas des sessions passées.</p>
      <table>
        <thead><tr><th scope="col">Spécialité</th><th scope="col">Didactique</th><th scope="col">Matière</th></tr></thead>
        <tbody>
${QCM.map(([s, l, k]) => `          <tr data-k="${k}"><th scope="row">${l}</th><td><a href="${page(`qcm-didactique-${s}-maroc.html`)}" aria-label="QCM de didactique : ${l}">QCM</a></td><td><a href="${page(`qcm-specialite-${s}-maroc.html`)}" aria-label="QCM de spécialité : ${l}">QCM</a></td></tr>`).join('\n')}
        </tbody>
      </table>
      <ul class="chub-links"><li><a href="${page('qcm-150-questions-crmef-eps.html')}">150 QCM pour le concours EPS</a></li><li><a href="${page('qcm-concours-crmef.html')}">Simulateur QCM général</a></li></ul>
${ebook}
    </section>

${calendarHtml()}

    <section class="chub-sec" id="questions">
      <h2>Questions fréquentes</h2>
${FAQ.map(([q, r, ar]) => `      <div class="chub-faq"${ar ? ' lang="ar" dir="rtl"' : ''}><h3>${esc(q)}</h3><p>${esc(r)}</p></div>`).join('\n')}
    </section>

${pack}
  </div>
</main>
<script>
(function(){
  var q=document.getElementById('chub-q'),st=document.getElementById('chub-status');
  var norm=function(s){return s.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f\\u064b-\\u0655]/g,'').replace(/[\\u0622\\u0623\\u0625]/g,'\\u0627')};
  var rows=[].map.call(document.querySelectorAll('.chub [data-k]'),function(el){var g=el.closest('details');return {el:el,t:norm(el.dataset.k+' '+el.textContent+' '+(g?g.querySelector('summary').textContent.replace(/\\d.*$/,''):'')+' '+el.closest('section').querySelector('h2').textContent)}});
  var groups=[].slice.call(document.querySelectorAll('.chub-group')),was=groups.map(function(g){return g.open});
  var secs=[].slice.call(document.querySelectorAll('.chub-sec')),active=false;
  q.addEventListener('input',function(){
    var w=norm(q.value).split(/\\s+/).filter(Boolean),n=0;
    if(w.length&&!active)was=groups.map(function(g){return g.open});
    rows.forEach(function(r){var ok=w.every(function(x){return r.t.indexOf(x)>-1});r.el.hidden=!ok;if(ok)n++});
    groups.forEach(function(g,i){var any=!!g.querySelector('li:not([hidden])');g.hidden=!any;g.open=w.length?any:was[i]});
    secs.forEach(function(s){s.hidden=!!w.length&&!s.querySelector('[data-k]:not([hidden])')});
    active=!!w.length;
    st.textContent=!active?'':n?n+(n>1?' r\\u00e9sultats, affich\\u00e9s plus bas':' r\\u00e9sultat, affich\\u00e9 plus bas'):'Aucun r\\u00e9sultat. Essayez une mati\\u00e8re ou une ann\\u00e9e.';
  });
})();
</script>
<!-- /HUB_CONCOURS_HERO -->

`;
}

let h = fs.readFileSync(FILE, 'utf8').replace(/\r\n/g, '\n');
const block = name => { const m = h.match(new RegExp(`<!-- ${name}_START -->[\\s\\S]*?<!-- ${name}_END -->`)); if (!m) throw new Error(`Bloc absent : ${name}`); return m[0]; };

// 1. content: everything from the hero marker to the end ad (or the footer)
const from = h.indexOf('<!-- HUB_CONCOURS_HERO -->');
const to = [h.indexOf('<!-- PEPS_AD:end -->', from), h.indexOf('<footer class="footer"', from)].find(i => i > 0);
if (from < 0 || !to) throw new Error('hub region not found');
h = h.slice(0, from) + contentHtml(block('PROFEPS_EBOOK_STRIP'), block('PROFEPS_PACK_2026_PROMO')) + h.slice(to);

// 2. head
h = h.replace(/<title>[^<]*<\/title>/, `<title>${esc(TITLE)}</title>`);
for (const k of ['og:title', 'twitter:title']) h = h.replace(new RegExp(`(<meta (?:property|name)="${k}" content=")[^"]*"`), `$1${esc(TITLE)}"`);
for (const k of ['description', 'og:description', 'twitter:description']) h = h.replace(new RegExp(`(<meta (?:property|name)="${k}" content=")[^"]*"`), `$1${esc(DESC)}"`);

// 3. structured data: same questions as the visible FAQ; the page is a collection, not a course
const ld = o => `<script type="application/ld+json">${JSON.stringify(o)}</script>`;
h = h.replace(/<script type="application\/ld\+json">\{"@context":"https:\/\/schema.org","@type":"FAQPage"[\s\S]*?<\/script>/, () => ld({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) }));
h = h.replace(/<script type="application\/ld\+json">\{"@context": "https:\/\/schema.org", "@type": "Course"[\s\S]*?<\/script>/, () => ld({ '@context': 'https://schema.org', '@type': 'CollectionPage', name: TITLE, description: DESC, url: 'https://profeps.ma/concours-crmef-hub.html', author: { '@type': 'Person', name: 'Abdelkhalek ELBOUDANI', '@id': 'https://profeps.ma/a-propos.html#author', url: 'https://profeps.ma/a-propos.html' } }));

// 4. old specialty filter, replaced by the search above
h = h.replace(/\s*<!-- =+ LOGIQUE JS INTERACTIVE[\s\S]*?<\/script>/, '');

fs.writeFileSync(FILE, h);
console.log('hub rebuilt:', TYPES.map(t => `${t.id} ${t.list.length}`).join(', '));
