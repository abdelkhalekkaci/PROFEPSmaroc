#!/usr/bin/env node
/**
 * Publie les textes officiels EPS / sport scolaire / concours CRMEF fournis
 * dans le dossier RESSOURCES et génère la page
 * public/textes-officiels-eps-sport-scolaire-maroc.html.
 *
 *   node scripts/build-textes-officiels.mjs "<chemin du dossier RESSOURCES>"
 *
 * - copie chaque PDF sous un nom propre (public/pdf/...) ;
 * - découpe la liste officielle du matériel EPS (47 Mo, au-delà de la limite
 *   de 25 Mo par fichier de Cloudflare Pages) en trois parties ;
 * - construit la page à partir de la coquille de calculateur-indice-endurance.html ;
 * - inscrit la page dans sitemap.xml, VALID_HTML_SLUGS et llms.txt ;
 * - ajoute un lien vers la page dans le maillage de pages voisines.
 */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const PUB = path.join(ROOT, 'public');
const SRC = process.argv[2];
const PDFLIB = process.argv[3]; // chemin vers un node_modules contenant pdf-lib
if (!SRC || !fs.existsSync(SRC)) throw new Error('Dossier RESSOURCES introuvable');
const { PDFDocument } = createRequire(path.join(PDFLIB, 'x.js'))('pdf-lib');

const SLUG = 'textes-officiels-eps-sport-scolaire-maroc';
const SITE = 'https://profeps.ma';
const URL_ = `${SITE}/${SLUG}.html`;
const TODAY = new Date().toISOString().slice(0, 10);
const TITLE = 'Textes officiels EPS Maroc : notes, circulaires et lois PDF';
const DESC = 'Notes ministérielles, circulaires et lois de l’EPS au Maroc en PDF : sport scolaire 2026-2027, dispense, ASS, sport-études, matériel EPS, concours CRMEF.';
const H1 = 'Textes officiels de l’EPS et du sport scolaire au Maroc (PDF)';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const P = 'PDF ProfEPS (1)/';
// [source, dossier cible, nom cible, titre arabe, résumé français, date affichée]
const SECTIONS = [
  {
    id: 'sport-scolaire', icon: '🏟️', title: 'Sport scolaire et séances d’EPS',
    intro: 'Les notes qui organisent la saison de sport scolaire, l’encadrement des séances d’EPS et les tests physiques des élèves.',
    docs: [
      [P + 'المذكرة الوزارية رقم 26088 بتاريخ 09 أكتوبر 2026 في شأن برمجة وتدبير الأنشطة الرياضية المدرسية لموسم 206-2027.pdf', 'textes-officiels', 'note-088x26-sport-scolaire-2026-2027-ar.pdf',
        'المذكرة 088X26 في شأن برمجة وتدبير الأنشطة الرياضية المدرسية للموسم الدراسي 2026-2027', 'Programme officiel de la saison de sport scolaire 2026-2027 : ASS, championnats, calendrier et priorités.', '09/10/2026'],
      [P + 'مذكرة رقم 25-097 بتاريخ 06 أكتوبر 2025 في شان برمجة وتدبير الأنشطة الرياضية المدرسية للموسم الدراسي 2025-2026.pdf', 'textes-officiels', 'note-097x25-sport-scolaire-2025-2026-ar.pdf',
        'المذكرة 097X25 في شأن برمجة وتدبير الأنشطة الرياضية المدرسية للموسم الدراسي 2025-2026', 'Note de la saison précédente, utile pour comparer les nouveautés de 2026-2027.', '06/10/2025'],
      [P + '089x25_ جمعية مدرسي التربية البدنية والرياضية..pdf', 'textes-officiels', 'note-089x25-encadrement-seances-eps-ar.pdf',
        'المذكرة 089X25 بخصوص تأطير وتدبير حصص التربية البدنية والرياضية وأنشطة الرياضة المدرسية بشراكة مع جمعية مدرسي التربية البدنية والرياضية', 'Encadrement des séances d’EPS et du sport scolaire, notamment au primaire, en partenariat avec l’association des enseignants d’EPS.', '29/09/2025'],
      [P + '3065-26- tests de capacités physique.pdf', 'textes-officiels', 'lettre-3065-26-tests-capacites-physiques-anthropometrie-ar.pdf',
        'المراسلة 3065/26 في شأن إجراء روائز القدرات البدنية والمعطيات الأنثروبومترية', 'Tests de capacités physiques et mesures anthropométriques des élèves, saisie dans Massar, protocoles et formations.', '23/09/2026'],
      [P + '001-Note Min sport education 080-22.pdf', 'textes-officiels', 'note-080x22-structures-sport-education-ar.pdf',
        'المذكرة 080X22 في شأن إرساء بنيات منظومة التربية والرياضة بمؤسسات التعليم المدرسي', 'Cadre des filières sport-études, classes espoir sportif et centres sportifs scolaires.', '20/10/2022'],
      [P + '0000- Note_0742130062021.pdf', 'textes-officiels', 'note-074x21-associations-sportives-scolaires-ar.pdf',
        'المذكرة 074X21 في شأن مواصلة إحداث وتفعيل أدوار الجمعيات الرياضية المدرسية وتدبير حصص أنشطة الرياضة المدرسية', 'Note de référence sur la création des ASS et la gestion des séances de sport scolaire.', '30/06/2021'],
      [P + '1023-23.pdf', 'textes-officiels', 'lettre-1023-23-promotion-sport-scolaire-ar.pdf',
        'المراسلة 1023/23 في شأن الارتقاء بالرياضة المدرسية', 'Mesures de la feuille de route 2022-2026 pour développer le sport scolaire.', '05/10/2023'],
      [P + '2311-26.pdf', 'textes-officiels', 'lettre-2311-26-classes-espoir-sportif-ar.pdf',
        'المراسلة 2311/26 في شأن تدابير إحداث ومأسسة أقسام الأمل الرياضي', 'Création des classes « espoir sportif » au collège et au lycée.', '16/06/2026'],
      [P + '2063-26.pdf', 'textes-officiels', 'lettre-2063-26-centres-sportifs-primaire-ar.pdf',
        'المراسلة 2063/26 في شأن مواصلة إرساء المراكز الرياضية المدرسية الخاصة بسلك التعليم الابتدائي', 'Centres sportifs scolaires pour les écoles primaires.', '19/05/2026'],
      [P + 'مذكرة رقم 23-100 بتاريخ 30 أكتوبر 2023 بخصوص الأنشطة الاعتيادية بسلك التعليم الابتدائي.pdf', 'textes-officiels', 'note-100x23-activites-habituelles-primaire-ar.pdf',
        'المذكرة 100X23 بخصوص الأنشطة الاعتيادية بسلك التعليم الابتدائي', 'Activités habituelles au primaire, dont les activités motrices quotidiennes.', '30/10/2023'],
      [P + '1783238281_-مقرر-تنظيم-السنة-الدراسية-2026-2027.pdf', 'textes-officiels', 'decision-047-26-organisation-annee-scolaire-2026-2027-ar.pdf',
        'مقرر وزير التربية الوطنية رقم 047.26 بشأن تنظيم السنة الدراسية 2026/2027', 'Calendrier scolaire 2026-2027 : rentrée, vacances, examens.', '03/07/2026'],
    ],
  },
  {
    id: 'materiel', icon: '🏐', title: 'Matériel et installations sportives',
    intro: 'La liste officielle du matériel d’EPS (mai 2026) et les notes sur les terrains de sport des établissements.',
    docs: [
      ['@E720:1', 'textes-officiels', 'liste-materiel-eps-2026-secondaire-partie-1-ar.pdf',
        'لوائح الوسائل التعليمية والمعدات المعتمدة في مادة التربية البدنية والرياضية — الثانوي (الجزء 1)', 'Liste officielle du matériel d’EPS, collège et lycée, première partie (décisions 020.26 et 021.26).', 'mai 2026'],
      ['@E720:2', 'textes-officiels', 'liste-materiel-eps-2026-secondaire-partie-2-ar.pdf',
        'لوائح الوسائل التعليمية والمعدات المعتمدة في مادة التربية البدنية والرياضية — الثانوي (الجزء 2)', 'Suite de la liste du matériel d’EPS pour le collège et le lycée.', 'mai 2026'],
      ['@E720:3', 'textes-officiels', 'liste-materiel-eps-2026-primaire-prescolaire-ar.pdf',
        'لوائح الوسائل التعليمية والمعدات المعتمدة — سلك التعليم الابتدائي والتعليم الأولي', 'Liste officielle du matériel d’activités motrices pour le primaire et le préscolaire.', 'mai 2026'],
      [P + 'الملاعب الرياضية.pdf', 'textes-officiels', 'lettre-0228-21-terrains-sportifs-etablissements-ar.pdf',
        'المراسلة 0228/21 في شأن تهيئة الملاعب والمرافق الرياضية بمؤسسات التعليم المدرسي', 'Recensement et réhabilitation des terrains et équipements sportifs des établissements.', '10/03/2021'],
      [P + '026x25.pdf', 'textes-officiels', 'note-026x25-conventions-terrains-sportifs-ar.pdf',
        'المذكرة 026X25 في شأن مشروعي نموذجي اتفاقيتين للشراكة تتعلقان بإحداث وتأهيل وصيانة وتدبير الفضاءات والملاعب الرياضية', 'Deux modèles de conventions de partenariat pour créer, rénover et gérer les terrains de sport.', '16/04/2025'],
    ],
  },
  {
    id: 'dispense-assurance', icon: '🩺', title: 'Dispense, assurance et accidents scolaires',
    intro: 'Les textes à connaître pour traiter une demande de dispense ou un accident pendant une séance ou une compétition.',
    docs: [
      [P + 'circulaire_dispenses.pdf', 'textes-officiels', 'circulaire-036x21-dispense-totale-partielle-eps-ar.pdf',
        'الدورية المشتركة 036X21 في شأن منح شهادة الإعفاء الكلي أو الجزئي من ممارسة أنشطة التربية البدنية والرياضية', 'Circulaire Éducation nationale – Santé : procédure du certificat de dispense totale ou partielle d’EPS.', '15/04/2021'],
      [P + 'correspondance assurance APS.pdf', 'textes-officiels', 'lettre-22-165-assurance-eleves-sport-scolaire-ar.pdf',
        'المراسلة 22/165 في شأن تأمين التلميذات والتلاميذ المشاركين في الأنشطة الرياضية المدرسية', 'Assurance scolaire des élèves pendant les compétitions et sorties sportives.', '2022'],
      [P + 'formulaire1.pdf', 'textes-officiels', 'formulaire-declaration-accident-scolaire-ar.pdf',
        'تصريح بحادثة — الضمان المدرسي', 'Formulaire de déclaration d’accident scolaire ou sportif (assurance scolaire).', '—'],
      [P + 'مذكرة رقم 011-24 بتاريخ 23 يناير 2024 في شأن إطلاق منصة رقمية لتدبير الحوادث المدرسية (1).pdf', 'textes-officiels', 'note-011x24-plateforme-accidents-scolaires-ar.pdf',
        'المذكرة 011X24 في شأن إطلاق منصة رقمية لتدبير الحوادث المدرسية', 'Plateforme numérique de gestion des dossiers d’accidents scolaires.', '23/01/2024'],
    ],
  },
  {
    id: 'ass', icon: '🏅', title: 'Associations sportives scolaires (ASS)',
    intro: 'Statut type, guide et démarches pour créer et gérer l’association sportive de l’établissement.',
    docs: [
      [P + 'Arreté conjoint 297.25 Modèle ASS.pdf', 'legislation', 'arrete-297-25-statut-type-associations-sportives-scolaires-ar.pdf',
        'القرار المشترك رقم 297.25 بسن النظام الأساسي النموذجي للجمعيات الرياضية بمؤسسات التربية والتعليم', 'Statut type officiel des associations sportives scolaires (Bulletin officiel n° 7383).', '28/01/2025'],
      [P + 'guide des associations sportives.pdf', 'textes-officiels', 'guide-associations-sportives-scolaires-2017-ar.pdf',
        'دليل الجمعيات الرياضية المدرسية', 'Guide complet de la Direction de la promotion du sport scolaire : bureau, finances, activités.', 'janvier 2017'],
      [P + '4223-24.pdf', 'textes-officiels', 'lettre-4223-24-associations-sportives-massar-ar.pdf',
        'المراسلة 4223/24 في شأن تدبير الجمعيات الرياضية المدرسية عبر منظومة مسار', 'Gestion des ASS et inscription des élèves licenciés via le service « Sport scolaire » de Massar.', '19/11/2024'],
      [P + 'Association sportive des CRMEF.pdf', 'textes-officiels', 'lettre-0506-22-associations-sportives-crmef-ar.pdf',
        'المراسلة 0506/22 بخصوص إحداث جمعيات رياضية بالمراكز الجهوية لمهن التربية والتكوين', 'Création d’associations sportives dans les CRMEF.', '31/05/2022'],
      [P + 'conseillers techniques session 2.pdf', 'textes-officiels', 'frmss-circulaire-01-23-conseillers-techniques-ar.pdf',
        'دورية الجامعة الملكية المغربية للرياضة المدرسية 01-23 مكرر في شأن استكمال لائحة المستشارين التقنيين', 'Appel à candidatures FRMSS pour les postes de conseillers techniques restants.', '28/03/2024'],
      [P + 'procedure-declaration-creation-association.pdf', 'textes-officiels', 'procedure-declaration-creation-association-ar.pdf',
        'مسطرة التصريح بتأسيس جمعية', 'Pièces du dossier de déclaration d’une association auprès de l’autorité locale.', '—'],
      [P + 'ظهير شريف رقم 1.58.376.pdf', 'legislation', 'dahir-1-58-376-droit-association-ar.pdf',
        'الظهير الشريف رقم 1.58.376 بتنظيم حق تأسيس الجمعيات', 'Texte de base sur le droit d’association au Maroc, version consolidée.', '15/11/1958'],
      [P + 'منشور-السيد-رئيس-الحكومة.pdf', 'textes-officiels', 'circulaire-chef-gouvernement-13-2022-comptes-associations-ar.pdf',
        'منشور رئيس الحكومة رقم 13/2022 في شأن كيفيات تقديم الحساب السنوي الخاص باستخدام الأموال العمومية التي تتلقاها الجمعيات', 'Compte annuel des associations qui reçoivent des fonds publics, avec le modèle.', '12/07/2022'],
    ],
  },
  {
    id: 'sport-etudes', icon: '🎓', title: 'Sport-études et excellence sportive',
    intro: 'Les textes des filières sport-études, de l’évaluation de leurs élèves et des bourses d’excellence.',
    docs: [
      [P + '000-convention sport etude.pdf', 'textes-officiels', 'convention-cadre-sport-etudes-2018-ar.pdf',
        'اتفاقية إطار للشراكة في شأن إحداث مسالك دراسية مندمجة "رياضة ودراسة"', 'Convention-cadre Éducation nationale – Jeunesse et Sports qui crée les filières sport-études.', 'septembre 2018'],
      [P + 'Note0632116062021.pdf', 'textes-officiels', 'note-063x21-evaluation-sport-etudes-ar.pdf',
        'المذكرة 063X21 في شأن تقويم كفايات المتعلمات والمتعلمين في المراقبة المستمرة بالنسبة للتكوين الرياضي بمسارات ومسالك رياضة ودراسة', 'Évaluation en contrôle continu de la formation sportive des élèves sport-études.', '16/06/2021'],
      [P + 'مراسلة رقم 2115-24 بتاريخ 26 يوليوز 2024 في شأن تحسين وتجويد أداء ونتائج مسالك رياضة ودراسة.pdf', 'textes-officiels', 'lettre-2115-24-filieres-sport-etudes-ar.pdf',
        'المراسلة 2115/24 في شأن تحسين وتجويد أداء ونتائج مسالك رياضة ودراسة', 'Sélection et suivi des élèves des filières sport-études.', '26/07/2024'],
      [P + 'بلاغ التميز الدراسي والرياضي 2026 VF.pdf', 'textes-officiels', 'frmss-bourses-excellence-sportive-2024-2025-ar.pdf',
        'بلاغ الجامعة الملكية المغربية للرياضة المدرسية حول منح التميز الرياضي والدراسي 2024-2025', 'Bourses d’excellence sportive et scolaire pour les bacheliers sportifs (session 2024-2025).', '2025'],
    ],
  },
  {
    id: 'lois', icon: '⚖️', title: 'Lois de référence',
    intro: 'Les deux lois qui encadrent tout le système éducatif, en version arabe du Bulletin officiel.',
    docs: [
      [P + 'القانون الإطار 51.17.pdf', 'legislation', 'loi-cadre-51-17-bo-6805-ar.pdf',
        'القانون الإطار رقم 51.17 المتعلق بمنظومة التربية والتكوين والبحث العلمي (الجريدة الرسمية 6805)', 'Loi-cadre du système d’éducation, version arabe officielle du Bulletin officiel.', '09/08/2019'],
      [P + 'القانون رقم 5921_260303_144216.pdf', 'legislation', 'loi-59-21-enseignement-scolaire-bo-7485-ar.pdf',
        'القانون رقم 59.21 المتعلق بالتعليم المدرسي (الجريدة الرسمية 7485)', 'Loi sur l’enseignement scolaire promulguée en février 2026, texte du Bulletin officiel.', '11/02/2026'],
    ],
  },
  {
    id: 'concours-crmef', icon: '📝', title: 'Concours CRMEF : programmes et cadres de référence',
    intro: 'Les documents officiels du concours d’accès aux CRMEF : programme EPS, cadres de référence des épreuves écrites et description de l’oral.',
    docs: [
      ['التربية البدنية والرياضية.pdf', 'concours', 'crmef-programmes-officiels-concours-eps-2024-ar.pdf',
        'مقرر وزير التربية الوطنية بتحديد البرامج الرسمية لاختبارات مباراة ولوج سلك تأهيل أطر التدريس — تخصص التربية البدنية والرياضية', 'Programme officiel des épreuves écrites, pratiques et orales du concours CRMEF, spécialité EPS.', '02/08/2024'],
      ['مادة أو مواد التخصص_0.pdf', 'concours', 'crmef-2026-cadre-reference-specialite-ar.pdf',
        'توصيف المجالات المضمونية للاختبارات الكتابية — مادة أو مواد التخصص (دورة نونبر 2026)', 'Cadre de référence de l’épreuve de spécialité, toutes matières (coefficient, durée, domaines).', 'nov. 2026'],
      ['ديداكتيك المادة أو المواد_0.pdf', 'concours', 'crmef-2026-cadre-reference-didactique-ar.pdf',
        'توصيف المجالات المضمونية للاختبارات الكتابية — ديداكتيك المادة أو المواد (دورة نونبر 2026)', 'Cadre de référence de l’épreuve de didactique, toutes matières.', 'nov. 2026'],
      ['علوم التربية_ثانوي_1.pdf', 'concours', 'crmef-2026-cadre-reference-sciences-education-ar.pdf',
        'توصيف المجالات المضمونية للاختبارات الكتابية — علوم التربية (دورة نونبر 2026)', 'Cadre de référence de l’épreuve de sciences de l’éducation (QCM, 2 h, coefficient 8).', 'nov. 2026'],
      ['توصيف الاختبارات الشفوية لمباريات ولوج سلك تأهيل أطر التدريس بالمراكز الجهوية لمهن التربية والتكوين - دورة نونبر 2026_1.pdf', 'concours', 'crmef-2026-description-epreuves-orales-ar.pdf',
        'توصيف الاختبارات الشفوية لمباريات ولوج سلك تأهيل أطر التدريس (دورة نونبر 2026)', 'Description officielle de l’oral, avec les axes des leçons par spécialité.', 'nov. 2026'],
      ['دليل المترشحة والمترشح لاجتياز الاختبارات الشفوية_1.pdf', 'concours', 'crmef-2026-guide-candidat-oral-ar.pdf',
        'دليل المترشحة والمترشح لاجتياز الاختبارات الشفوية (دورة نونبر 2026)', 'Déroulement de l’oral : test professionnel, tirage de la situation, 60 min de préparation, 20 min d’exposé et 30 min d’entretien.', 'nov. 2026'],
      [P + 'أسئلة الرائز المهني.pdf', 'concours', 'exemples-situations-raiz-mihani-ar.pdf',
        'أمثلة من وضعيات الرائز المهني', 'Exemples de situations du test professionnel (الرائز المهني) avec leurs grilles de réponse.', '—'],
    ],
  },
  {
    id: 'modeles', icon: '🖨️', title: 'Modèles ProfEPS à imprimer',
    intro: 'Documents rédigés par ProfEPS.ma, libres d’usage en classe.',
    docs: [
      [P + 'Fiche de seance EPS - modele vierge et exemple.pdf', 'modeles', 'fiche-seance-eps-modele-vierge-exemple.pdf',
        null, 'Fiche de séance d’EPS : modèle vierge à photocopier et exemple rempli.', 'déc. 2026'],
      [P + 'Cycle course de duree - college et lycee.pdf', 'modeles', 'cycle-course-duree-college-lycee.pdf',
        null, 'Cycle de course de durée en 10 séances (collège et lycée), avec OTC et barème.', 'déc. 2026'],
      [P + 'Cours de didactique EPS - ProfEPS.pdf', 'modeles', 'cours-didactique-eps-profeps.pdf',
        null, 'Cours de didactique de l’EPS : notions essentielles pour le concours CRMEF et l’examen professionnel.', 'déc. 2026'],
      [P + 'Feuille de match basketball.pdf', 'modeles', 'feuille-de-match-basketball.pdf', null, 'Feuille de match de basketball à photocopier.', 'déc. 2026'],
      [P + 'Feuille de match handball.pdf', 'modeles', 'feuille-de-match-handball.pdf', null, 'Feuille de match de handball à photocopier.', 'déc. 2026'],
      [P + 'Feuille de match volleyball.pdf', 'modeles', 'feuille-de-match-volleyball.pdf', null, 'Feuille de match de volleyball à photocopier.', 'déc. 2026'],
      [P + 'Feuille de match futsal.pdf', 'modeles', 'feuille-de-match-futsal.pdf', null, 'Feuille de match de futsal à photocopier.', 'déc. 2026'],
    ],
  },
];
const MODEL_TITLES = {
  'fiche-seance-eps-modele-vierge-exemple.pdf': 'Fiche de séance EPS (modèle vierge et exemple)',
  'cycle-course-duree-college-lycee.pdf': 'Cycle course de durée, collège et lycée',
  'cours-didactique-eps-profeps.pdf': 'Cours de didactique de l’EPS',
  'feuille-de-match-basketball.pdf': 'Feuille de match basketball',
  'feuille-de-match-handball.pdf': 'Feuille de match handball',
  'feuille-de-match-volleyball.pdf': 'Feuille de match volleyball',
  'feuille-de-match-futsal.pdf': 'Feuille de match futsal',
};

// ---------------------------------------------------------------------------
// 1. Copie des PDF
// ---------------------------------------------------------------------------
const E720 = path.join(SRC, P, 'E720_1.pdf');
const E720_PARTS = { 1: [[0, 75]], 2: [[75, 136]], 3: [[0, 1], [136, 165]] }; // pages (0-indexées, fin exclue)
const MAX = 25 * 1024 * 1024;
const meta = new Map();

async function pageCount(buf) {
  return (await PDFDocument.load(buf, { ignoreEncryption: true })).getPageCount();
}

/** Retrouve un fichier source malgré les différences de normalisation Unicode des noms. */
function resolveSrc(rel) {
  const norm = (s) => s.normalize('NFKC').replace(/[\u200c-\u200f\u0640\s]/g, '');
  const dir = path.join(SRC, path.dirname(rel));
  const want = norm(path.basename(rel));
  const hit = fs.readdirSync(dir).filter((f) => norm(f) === want);
  if (hit.length !== 1) throw new Error(`Source absente ou ambiguë (${hit.length}) : ${rel}`);
  return path.join(dir, hit[0]);
}

let e720Doc = null;
for (const s of SECTIONS) {
  for (const d of s.docs) {
    const [src, dir, name] = d;
    const dest = path.join(PUB, 'pdf', dir, name);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    let buf;
    if (src.startsWith('@E720:')) {
      e720Doc ??= await PDFDocument.load(fs.readFileSync(E720));
      const out = await PDFDocument.create();
      const idx = E720_PARTS[src.slice(6)].flatMap(([a, b]) => [...Array(b - a).keys()].map((k) => k + a));
      for (const pg of await out.copyPages(e720Doc, idx)) out.addPage(pg);
      buf = Buffer.from(await out.save());
    } else {
      const from = resolveSrc(src);
      buf = fs.readFileSync(from);
    }
    if (buf.length > MAX) throw new Error(`${name} dépasse 25 Mo (${(buf.length / 1048576).toFixed(1)} Mo)`);
    fs.writeFileSync(dest, buf);
    meta.set(name, { url: `/pdf/${dir}/${name}`, size: buf.length, pages: await pageCount(buf) });
  }
}
console.log(`✔ ${meta.size} PDF copiés`);

// ---------------------------------------------------------------------------
// 2. Page
// ---------------------------------------------------------------------------
function between(src, start, end) {
  const a = src.indexOf(start);
  if (a < 0) throw new Error(`Repère introuvable : ${start}`);
  const b = src.indexOf(end, a + start.length);
  if (b < 0) throw new Error(`Repère introuvable : ${end}`);
  return src.slice(a, b + end.length);
}
const TEMPLATE = 'calculateur-indice-endurance.html';
const tpl = fs.readFileSync(path.join(PUB, TEMPLATE), 'utf8');
let head = between(tpl, '<!DOCTYPE html>', '</head>');
const nav = between(tpl, '<body', '<!-- PROFEPS_UNIFIED_NAVBAR_END -->');
const footer = between(tpl, '<footer class="footer" id="profeps-unified-footer">', '</footer>');
const tail = tpl.slice(tpl.indexOf('<!-- BANDEAU DE CONSENTEMENT'));
const linkStyle = between(tpl, '<!-- PROFEPS_RELATED_MESH_START -->', '<!-- PROFEPS_RELATED_MESH_END -->').match(/<a href="[^"]+" (style="[^"]+")/)[1];

const set = (re, val) => {
  if (!re.test(head)) throw new Error(`Motif absent du head : ${re}`);
  head = head.replace(re, val);
};
set(/<title>[^<]*<\/title>/, `<title>${esc(TITLE)}</title>`);
set(/(<meta name="description" content=")[^"]*/, `$1${esc(DESC)}`);
set(/(<meta property="og:title" content=")[^"]*/, `$1${esc(TITLE)}`);
set(/(<meta property="og:description" content=")[^"]*/, `$1${esc(DESC)}`);
set(/(<meta property="og:url" content=")[^"]*/, `$1${URL_}`);
set(/(<meta name="twitter:title" content=")[^"]*/, `$1${esc(TITLE)}`);
set(/(<meta name="twitter:description" content=")[^"]*/, `$1${esc(DESC)}`);
set(/(<link rel="canonical" href=")[^"]*/, `$1${URL_}`);
head = head.replace(/(<link rel="alternate" hreflang="[^"]+" href=")[^"]*/g, `$1${URL_}`);

const FAQ = [
  ['Où trouver la note du sport scolaire 2026-2027 en PDF ?', 'La note ministérielle 088X26 du 9 octobre 2026 fixe la programmation et la gestion des activités de sport scolaire pour 2026-2027. Elle est téléchargeable gratuitement sur cette page, dans la section Sport scolaire.'],
  ['Quel texte encadre la dispense d’EPS au Maroc ?', 'La circulaire conjointe 036X21 du 15 avril 2021, signée par les ministres de l’Éducation nationale et de la Santé, fixe la procédure de délivrance du certificat de dispense totale ou partielle d’EPS.'],
  ['Ces documents sont-ils officiels ?', 'Oui, sauf la section « Modèles ProfEPS ». Ce sont des copies des notes, circulaires, décisions et lois publiées par le ministère de l’Éducation nationale, la FRMSS, le Bulletin officiel et le CNEE. En cas de doute, le texte publié par le ministère fait foi.'],
];

const allDocs = SECTIONS.flatMap((s) => s.docs);
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage', '@id': `${URL_}#page`, url: URL_, name: TITLE, description: DESC, inLanguage: 'fr',
      isAccessibleForFree: true, dateModified: TODAY, publisher: { '@id': `${SITE}/#organization` },
      mainEntity: {
        '@type': 'ItemList', numberOfItems: allDocs.length,
        itemListElement: allDocs.map((d, i) => ({
          '@type': 'ListItem', position: i + 1,
          item: { '@type': 'DigitalDocument', name: d[3] || MODEL_TITLES[d[2]], description: d[4], encodingFormat: 'application/pdf', url: SITE + meta.get(d[2]).url, inLanguage: d[3] ? 'ar' : 'fr' },
        })),
      },
    },
    { '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ],
};
const blocks = [...head.matchAll(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g)].map((m) => m[0]);
const app = blocks.find((b) => b.includes('"WebApplication"'));
const crumb = blocks.find((b) => b.includes('"BreadcrumbList"'));
if (!app || !crumb) throw new Error('JSON-LD du gabarit introuvable');
for (const b of blocks) if (b !== app && b !== crumb && !b.includes('"Organization"') && !b.includes('"EducationalOrganization"')) head = head.replace(b, '');
head = head.replace(app, () => `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`);
head = head.replace(crumb, () => `<script type="application/ld+json">${JSON.stringify({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Accueil ProfEPS Maroc', item: `${SITE}/` },
    { '@type': 'ListItem', position: 2, name: 'Bibliothèque numérique EPS', item: `${SITE}/bibliotheque-numerique-eps.html` },
    { '@type': 'ListItem', position: 3, name: 'Textes officiels EPS et sport scolaire', item: URL_ },
  ],
})}</script>`);
if (head.includes(TEMPLATE.replace('.html', ''))) throw new Error('Reste du gabarit dans le head');

const CSS = `
.tx{max-width:1024px;margin:0 auto}
.tx-toc{display:flex;flex-wrap:wrap;gap:.5rem;margin:0 0 1.5rem}
.tx-toc a{padding:.4rem .8rem;border:1px solid #cbd5e1;border-radius:999px;font-size:.82rem;font-weight:700;color:#1e293b;text-decoration:none;background:#fff}
.tx-sec{margin:2.25rem 0 0}
.tx-sec>h2{font-size:1.3rem;font-weight:900;color:#0f172a;margin:0 0 .35rem}
.tx-sec>p{color:#475569;font-size:.92rem;margin:0 0 1rem}
.tx-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:.9rem}
.tx-card{display:flex;flex-direction:column;gap:.5rem;padding:1rem 1.1rem;background:#fff;border:1px solid #e2e8f0;border-radius:14px}
.tx-ar{font-family:'Tajawal',system-ui,sans-serif;font-weight:800;font-size:.98rem;line-height:1.55;color:#0f172a;margin:0}
.tx-fr{font-size:.86rem;color:#475569;margin:0;line-height:1.5}
.tx-card h3.tx-fr{font-size:.98rem;font-weight:800;color:#0f172a}
.tx-meta{font-size:.76rem;color:#64748b;display:flex;flex-wrap:wrap;gap:.6rem}
.tx-dl{margin-top:auto;align-self:flex-start;display:inline-flex;align-items:center;gap:.4rem;padding:.5rem .9rem;border-radius:10px;background:#3347D6;color:#fff;font-weight:800;font-size:.82rem;text-decoration:none}
.tx-dl:hover{background:#2434A8}
.tx-acts{margin-top:auto;display:flex;flex-wrap:wrap;gap:.5rem}
.tx-acts .tx-dl{margin-top:0}
.tx-ex{display:inline-flex;align-items:center;gap:.4rem;padding:.5rem .9rem;border-radius:10px;background:#ecfdf5;color:#065f46;border:1px solid #a7f3d0;font-family:'Tajawal',system-ui,sans-serif;font-weight:800;font-size:.85rem;text-decoration:none}
.tx-ex:hover{background:#d1fae5}
.tx-ex-fr{font-family:inherit}
.tx-card h3.tx-fr a{color:inherit;text-decoration:none}
.tx-card h3.tx-fr a:hover{text-decoration:underline}
.tx-more{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr));gap:.7rem}
.tx-more a{display:block;padding:.8rem 1rem;border:1px solid #e2e8f0;border-radius:12px;background:#fff;text-decoration:none;color:#0f172a;font-weight:700;font-size:.9rem}
.tx-more a span{display:block;font-size:.76rem;font-weight:600;color:#64748b;margin-top:.2rem}
html[data-theme="dark"] .tx-ex{background:#064e3b;color:#d1fae5;border-color:#065f46}
html[data-theme="dark"] .tx-more a{background:#111827;border-color:#334155;color:#f1f5f9}
.tx-note{background:#fffbeb;border:1px solid #fde68a;border-radius:12px;padding:.85rem 1rem;font-size:.85rem;color:#78350f;margin:1.5rem 0 0}
.tx-faq h3{font-size:1rem;font-weight:800;color:#0f172a;margin:1rem 0 .3rem}
.tx-faq p{font-size:.9rem;color:#475569;margin:0}
html[data-theme="dark"] .tx-card,html[data-theme="dark"] .tx-toc a{background:#111827;border-color:#334155}
html[data-theme="dark"] .tx-ar,html[data-theme="dark"] .tx-sec>h2,html[data-theme="dark"] .tx-card h3.tx-fr,html[data-theme="dark"] .tx-faq h3,html[data-theme="dark"] .tx-toc a{color:#f1f5f9}
html[data-theme="dark"] .tx-fr,html[data-theme="dark"] .tx-sec>p,html[data-theme="dark"] .tx-faq p{color:#cbd5e1}
html[data-theme="dark"] .tx-note{background:#422006;border-color:#92400e;color:#fde68a}
`;
head = head.replace('</head>', `  <style id="profeps-textes-officiels-css">${CSS}</style>\n</head>`);

const mo = (n) => (n / 1048576 >= 1 ? `${(n / 1048576).toFixed(1).replace('.', ',')} Mo` : `${Math.max(1, Math.round(n / 1024))} Ko`);
// Pages explicatives générées par build-doc-pages.mjs (PDF -> page).
const DOC_INDEX = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts', 'doc-pages', 'index.json'), 'utf8'));
const EXPLAIN = new Map(DOC_INDEX.map((x) => [x.pdf, x.slug]));
// Pages des modèles ProfEPS générées par build-model-pages.mjs : la carte mène à la page, sans téléchargement direct.
const MODEL_PAGES = new Map(JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts', 'model-pages', 'index.json'), 'utf8')).map((x) => [x.pdf, x.slug]));
for (const part of ['secondaire-partie-2', 'primaire-prescolaire']) EXPLAIN.set(`/pdf/textes-officiels/liste-materiel-eps-2026-${part}-ar.pdf`, 'ar-qaimat-adawat-tarbiya-badaniya-2026');
const card = ([, , name, ar, fr, date]) => {
  const m = meta.get(name);
  const ex = EXPLAIN.get(m.url);
  const page = MODEL_PAGES.get(m.url);
  const label = ar ? 'Télécharger le PDF' : 'Télécharger';
  const titleHtml = ar ? `<h3 class="tx-ar" dir="rtl" lang="ar">${esc(ar)}</h3>\n        <p class="tx-fr">${esc(fr)}</p>`
    : `<h3 class="tx-fr">${page ? `<a href="${page}.html">${esc(MODEL_TITLES[name])}</a>` : esc(MODEL_TITLES[name])}</h3>\n        <p class="tx-fr">${esc(fr)}</p>`;
  return `      <article class="tx-card">
        ${titleHtml}
        <div class="tx-meta"><span>📅 ${esc(date)}</span><span>📄 ${m.pages} p.</span><span>💾 ${mo(m.size)}</span></div>
        <div class="tx-acts">${page ? `<a class="tx-ex tx-ex-fr" href="${page}.html">📖 Voir le modèle</a>` : `${ex ? `<a class="tx-ex" href="${ex}.html" dir="rtl" lang="ar">📖 اقرأ الشرح</a>` : ''}<a class="tx-dl" href="${m.url}" target="_blank" rel="noopener">📥 ${label}</a>`}</div>
      </article>`;
};

const OTHER_TEXTS = [
  ['ar-marsoum-2-10-628-qanoun-30-09-tarbiya-badaniya-riyada.html', 'المرسوم 2.10.628 والقانون 30.09 للتربية البدنية والرياضة', 'Décret 2.10.628 · loi 30.09'],
  ['ar-marsoum-2-02-376-nidam-assassi-moassassat-taalim.html', 'المرسوم 2.02.376: النظام الأساسي لمؤسسات التربية والتعليم', 'Décret 2.02.376'],
  ['ar-marsoum-2-24-140-nidam-assassi-modakhal-2024.html', 'المرسوم 2.24.140: النظام الأساسي لموظفي الوزارة', 'Statut particulier 2024'],
  ['ar-modakira-014-24-machrouaa-moassassa-mondamij-pei.html', 'المذكرة 014.24: مشروع المؤسسة المندمج', 'Note 014-24 · PEI'],
  ['ar-qarar-047-19-modakira-0531-19-tarbiya-damija-maroc.html', 'القرار 047.19 والمذكرة 0531.19: التربية الدامجة', 'Éducation inclusive'],
  ['ar-modakira-106-19-machrouaa-chakhsi-lilmotallim-tawjih.html', 'المذكرة 106.19: المشروع الشخصي للمتعلم', 'Note 106-19'],
  ['ar-modakira-46-2004-mithaq-hossn-solouk-mowadaf.html', 'المذكرة 46 (2004): ميثاق حسن سلوك الموظف', 'Note 46-2004'],
  ['ar-machrouaa-qanoun-59-21-taalim-madrassi-maroc.html', 'مشروع القانون 59.21 المتعلق بالتعليم المدرسي', 'Projet de loi 59.21'],
  ['loi-cadre-51-17-systeme-education-formation-maroc.html', 'Loi-cadre 51.17 (version française)', 'Loi-cadre 51.17'],
  ['ar-orientations-pedagogiques-eps-maroc.html', 'التوجيهات التربوية لمادة التربية البدنية', 'Orientations pédagogiques EPS'],
  ['vision-strategique-reforme-2015-2030-maroc.html', 'Vision stratégique de la réforme 2015-2030', 'CSEFRS'],
  ['feuille-de-route-2022-2026-menps-maroc.html', 'Feuille de route 2022-2026 du MENPS', 'Feuille de route'],
];
for (const [h] of OTHER_TEXTS) if (!fs.existsSync(path.join(PUB, h))) throw new Error(`Texte associé absent : ${h}`);

const body = `  <div class="tx">
    <nav class="tx-toc" aria-label="Sommaire">
${SECTIONS.map((s) => `      <a href="#${s.id}">${s.icon} ${esc(s.title)}</a>`).join('\n')}
      <a href="#autres-textes">📚 Autres textes expliqués</a>
    </nav>
${SECTIONS.map((s) => `    <section class="tx-sec" id="${s.id}">
      <h2>${s.icon} ${esc(s.title)}</h2>
      <p>${esc(s.intro)}</p>
      <div class="tx-grid">
${s.docs.map(card).join('\n')}
      </div>
    </section>`).join('\n')}
    <section class="tx-sec" id="autres-textes">
      <h2>📚 Autres textes officiels expliqués sur ProfEPS</h2>
      <p>Textes de législation scolaire déjà présentés sur une page dédiée, avec résumé et PDF.</p>
      <div class="tx-more">
${OTHER_TEXTS.map(([h, t, k]) => `        <a href="${h}"${/[\u0600-\u06FF]/.test(t) ? ' dir="rtl" lang="ar"' : ''}>${esc(t)}<span>${esc(k)}</span></a>`).join('\n')}
      </div>
    </section>
    <p class="tx-note">Ces copies sont fournies pour faciliter la consultation. Le texte publié par le ministère de l’Éducation nationale ou au Bulletin officiel fait foi. Les orientations pédagogiques EPS 2007 et 2009 sont sur la page <a href="orientations-pedagogiques-eps-2007-2009.html">Orientations pédagogiques EPS</a>.</p>
    <section class="tx-sec tx-faq">
      <h2>Questions fréquentes</h2>
${FAQ.map(([q, a]) => `      <h3>${esc(q)}</h3>\n      <p>${esc(a)}</p>`).join('\n')}
    </section>
  </div>`;

const RELATED = [
  ['orientations-pedagogiques-eps-2007-2009.html', '📘 Orientations pédagogiques EPS 2007 et 2009'],
  ['bibliotheque-numerique-eps.html', '📚 Bibliothèque numérique EPS'],
  ['article-sport-scolaire-maroc.html', '🏟️ Le sport scolaire au Maroc'],
  ['article-association-sportive.html', '🏅 Association sportive scolaire (ASS)'],
  ['article-sport-etudes-maroc.html', '🎓 Filières sport-études au Maroc'],
  ['certificat-medical-dispense-eps-maroc-procedure-evaluation.html', '🩺 Dispense d’EPS : procédure et évaluation'],
  ['accident-scolaire-eps-maroc-rapport-procedure.html', '🚑 Accident scolaire en EPS : procédure'],
  ['concours-crmef-hub.html', '📝 Concours Taalim : toutes les ressources'],
  ['tables-de-marque-eps.html', '🖥️ Tables de marque EPS'],
];
for (const [href] of RELATED) if (!fs.existsSync(path.join(PUB, href))) throw new Error(`Lien associé absent : ${href}`);
const related = `<!-- PROFEPS_RELATED_MESH_START -->
  <aside class="peps-related-mesh" style="max-width:1024px;margin:2rem auto;padding:1.25rem 1.5rem;background:#f8fafc;border:1px solid #e2e8f0;border-radius:18px;">
    <h2 style="font-size:0.95rem;font-weight:800;color:#0f172a;margin:0 0 0.85rem 0;">🔗 Guides associés</h2>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr));gap:0.65rem;">
${RELATED.map(([h, l]) => `        <a href="${h}" ${linkStyle}>${esc(l)}</a>`).join('\n')}
    </div>
  </aside>
  <!-- PROFEPS_RELATED_MESH_END -->`;

const hero = `<header class="vma-hero">
    <div class="hero-badge">📜 ${allDocs.length} documents PDF · mis à jour en décembre 2026</div>
    <h1 style="font-size:clamp(1.55rem,3vw,2.25rem);font-weight:800;color:#0f172a;margin:0 auto 0.65rem auto;max-width:880px;line-height:1.22;">${esc(H1)}</h1>
    <p style="font-size:0.95rem;color:#475569;max-width:760px;margin:0 auto;line-height:1.6;">Notes ministérielles, circulaires, décisions et lois utiles au professeur d’EPS : saison de sport scolaire 2026-2027, dispense, assurance, ASS, sport-études, matériel, et documents officiels du concours CRMEF. Chaque document se télécharge gratuitement.</p>
  </header>`;

const page = [
  head,
  nav.replace(/data-current-file="[^"]*"/, `data-current-file="${SLUG}.html"`),
  hero,
  '',
  '  <main class="flex-1 max-w-5xl w-full mx-auto px-4 py-8 space-y-6">',
  body,
  '  </main>',
  '',
  `  ${related}`,
  `  ${footer}`,
  tail,
].join('\n');
fs.writeFileSync(path.join(PUB, `${SLUG}.html`), page);
console.log(`✔ ${SLUG}.html (titre ${TITLE.length} car., description ${DESC.length} car.)`);

// ---------------------------------------------------------------------------
// 3. Registres
// ---------------------------------------------------------------------------
const smPath = path.join(PUB, 'sitemap.xml');
let sm = fs.readFileSync(smPath, 'utf8');
if (!sm.includes(`<loc>${URL_}</loc>`)) sm = sm.replace('</urlset>', `  <url>\n    <loc>${URL_}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.90</priority>\n  </url>\n</urlset>`);
fs.writeFileSync(smPath, sm);

const mwPath = path.join(ROOT, 'functions', '_middleware.js');
let mw = fs.readFileSync(mwPath, 'utf8');
if (!mw.includes(`'${SLUG}'`)) {
  mw = mw.replace(/'(\r?\n)\]\);(\s*const LEGACY_REDIRECTS)/, (_m, nl, rest) => `',${nl}  '${SLUG}'${nl}]);${rest}`);
  if (!mw.includes(`'${SLUG}'`)) throw new Error('Insertion dans VALID_HTML_SLUGS impossible');
}
fs.writeFileSync(mwPath, mw);

const llPath = path.join(PUB, 'llms.txt');
let ll = fs.readFileSync(llPath, 'utf8');
if (!ll.includes(URL_)) ll = `${ll.trimEnd()}\n- [${TITLE}](${URL_}): ${DESC}\n`;
fs.writeFileSync(llPath, ll);

// ---------------------------------------------------------------------------
// 4. Liens entrants (maillage des pages voisines)
// ---------------------------------------------------------------------------
const INBOUND = [
  'bibliotheque-numerique-eps.html', 'article-sport-scolaire-maroc.html', 'article-sport-etudes-maroc.html',
  'article-creer-ass.html', 'qcm-150-questions-crmef-eps.html', 'concours-crmef-hub.html',
];
for (const f of INBOUND) {
  const p = path.join(PUB, f);
  let h = fs.readFileSync(p, 'utf8');
  if (h.includes(`href="${SLUG}.html"`)) continue;
  const end = h.indexOf('<!-- PROFEPS_RELATED_MESH_END -->');
  if (end < 0) throw new Error(`${f} : maillage absent`);
  const close = h.lastIndexOf('    </div>', end);
  const style = h.slice(h.indexOf('<!-- PROFEPS_RELATED_MESH_START -->'), end).match(/<a href="[^"]+" (?:dir="rtl" lang="ar" )?(style="[^"]+")/)[1];
  const nl = h.includes('\r\n') ? '\r\n' : '\n';
  h = h.slice(0, close) + `        <a href="${SLUG}.html" ${style}>📜 Textes officiels EPS et sport scolaire (PDF)</a>${nl}` + h.slice(close);
  fs.writeFileSync(p, h);
  console.log(`  ↳ lien ajouté dans ${f}`);
}
