/**
 * types.mjs — content of the Concours Taalim hub and of its exam pages (used by build-hub.mjs).
 * A type with `page` gets its own page; CRMEF has none: the hub itself is the CRMEF page.
 * groups: [label, test(annale)], first match wins; the build fails on a paper that matches no group.
 */
const has = (...w) => a => w.some(x => a.id.includes(x));
const year = a => (a.session.match(/\d{4}/) || ['0'])[0];

export const DOCS = { // key: [page slug, title, note]
  specialite: ['ar-crmef-2026-itar-marjii-takhassus-eps', 'Cadre de référence, spécialité EPS', 'Session 2026, coefficient 20, 4 heures'],
  didactique: ['ar-crmef-2026-itar-marjii-didactique-eps', 'Cadre de référence, didactique EPS', 'Session 2026, coefficient 12, 2 heures'],
  sciencesEdu: ['ar-crmef-2026-itar-marjii-ulum-tarbiya', 'Cadre de référence, sciences de l’éducation', 'Session 2026, coefficient 8, 2 heures'],
  oral: ['ar-crmef-2026-wasf-ikhtibarat-shafawiya-eps', 'Description des épreuves orales, EPS', 'Session 2026, 57 axes officiels'],
  candidat: ['ar-crmef-2026-dalil-murashah-shafawi', 'Guide du candidat à l’oral', 'Déroulement et test professionnel'],
  raiz: ['ar-raiz-mihani-amthila-wadaiyat', 'Exemples de situations du test professionnel', 'الرائز المهني'],
  programmes: ['ar-crmef-baramij-rasmiya-mubarat-eps-2024', 'Programmes officiels du concours EPS', 'Août 2024, barèmes des épreuves pratiques'],
  statut: ['ar-marsoum-2-24-140-nidam-assassi-modakhal-2024', 'Décret 2.24.140, statut des fonctionnaires du ministère', 'Bulletin officiel 7277, 2024'],
  etablissements: ['ar-marsoum-2-02-376-nidam-assassi-moassassat-taalim', 'Décret 2.02.376, statut des établissements scolaires', 'Conseils, missions, organisation'],
  pei: ['ar-modakira-014-24-machrouaa-moassassa-mondamij-pei', 'Note 014-24, projet d’établissement intégré', 'Avec ses deux annexes'],
  fadeep: ['ar-mojazoat-tashri-madrasi-fadeep', 'Module de législation scolaire et d’organisation administrative', 'Support de formation FADEEP'],
  charte: ['ar-modakira-46-2004-mithaq-hossn-solouk-mowadaf', 'Note 46-2004, charte de bonne conduite du fonctionnaire', 'Déontologie'],
  ppa: ['ar-modakira-106-19-machrouaa-chakhsi-lilmotallim-tawjih', 'Note 106-19, projet personnel de l’apprenant', 'Orientation scolaire'],
  inclusive: ['ar-qarar-047-19-modakira-0531-19-tarbiya-damija-maroc', 'Arrêté 047-19 et note 0531-19', 'Éducation inclusive, 2019'],
  loicadre: ['loi-cadre-51-17-systeme-education-formation-maroc', 'Loi-cadre 51.17', 'Version française, 59 articles'],
  vision: ['vision-strategique-reforme-2015-2030-maroc', 'Vision stratégique 2015-2030', 'Conseil supérieur de l’éducation'],
  feuille: ['feuille-de-route-2022-2026-menps-maroc', 'Feuille de route 2022-2026', 'Ministère de l’Éducation nationale'],
  guideLeg: ['ar-dalil-tachriie-madrassi-akhlaqiyat-mihna-maroc', 'Guide de législation scolaire et d’éthique', 'Ministère de l’Éducation nationale'],
  najjari: ['ar-dars-tashri-madrasi-najjari-ens-fes', 'Cours de législation scolaire', 'ENS de Fès, 17 chapitres'],
  resume: ['ar-olom-tarbiya-ossara-osboua-akhir-crmef-2026', 'Résumé de sciences de l’éducation', 'Révision de dernière semaine'],
  op: ['orientations-pedagogiques-toutes-matieres', 'Orientations pédagogiques, toutes matières', 'Primaire, collège 2009, lycée 2007'],
};
export const COMMON = ['resume', 'loicadre', 'feuille', 'vision', 'guideLeg', 'najjari'];

const DISCIPLINES = [['anglais', 'Anglais'], ['arabe', 'Arabe'], ['education-islamique', 'Éducation islamique'], ['francais', 'Français'], ['sciences-sociales', 'Histoire-géographie'], ['informatique', 'Informatique'], ['maths', 'Mathématiques'], ['philosophie', 'Philosophie'], ['physique-chimie', 'Physique-chimie'], ['svt', 'SVT']];
const QCM300 = ['concours-inspection-orientation-administration-maroc.html', '300 QCM inspection, orientation et administration'];
const OFFICIEL = ['Les corrigés sont-ils officiels ?', 'Non, sauf mention contraire. Ils sont rédigés par ProfEPS et peuvent contenir des erreurs. Quand les éléments de réponse officiels existent, la page du sujet le précise.'];

export const TYPES = [
  { id: 'sujets-corriges', serie: undefined, tone: 'blue', nav: 'Concours CRMEF', ar: 'مباراة ولوج المراكز الجهوية', who: 'Devenir enseignant après la licence',
    groups: [['EPS, épreuve de spécialité', a => /-eps-.*specialite/.test(a.id)], ['EPS, épreuve de didactique', has('-eps-didactique')], ['Enseignement primaire', has('-primaire-')], ['Sciences de l’éducation, toutes matières', has('-sciences-education-')],
      ...[...DISCIPLINES, ['economie-gestion', 'Économie et gestion'], ['technologie', 'Technologie']].sort((a, b) => a[1].localeCompare(b[1], 'fr')).map(([k, l]) => [l, has(`-${k === 'sciences-sociales' ? 'histoire-geographie' : k}-`)])],
    docs: ['specialite', 'didactique', 'sciencesEdu', 'oral', 'candidat', 'raiz', 'programmes'],
    guides: [['concours.html', 'Préparer le concours EPS'], ['ar-concours-crmef-eps-maroc.html', 'دليل مباراة التربية البدنية', 1], ['article-orientation-prof-eps.html', 'Devenir professeur d’EPS']] },

  { id: 'inspection', serie: 'inspection', tone: 'teal', nav: 'Inspection', ar: 'مباراة مركز تكوين مفتشي التعليم', who: 'Entrer au centre de formation des inspecteurs (CFIE)',
    page: 'sujets-corriges-concours-inspection',
    title: n => `Concours inspection Maroc (CFIE) : ${n} sujets corrigés PDF`,
    desc: n => `${n} sujets corrigés du concours d’inspection (CFIE) en PDF : sujet général, primaire, collège et qualifiant, EPS, maths, SVT, français, arabe. مباراة التفتيش.`,
    h1: 'Concours d’inspection (CFIE) : sujets corrigés en PDF',
    lead: 'Les épreuves du concours d’entrée au Centre de formation des inspecteurs de l’enseignement, classées par cycle et par matière.',
    format: [['Sujet général, toutes filières', '2 heures', '1'], ['Connaissances de la spécialité', '3 heures', '3'], ['Pédagogie ou didactique', '2 heures', '2']],
    formatNote: 'Durées et coefficients relevés sur les sujets du secondaire qualifiant de 2015 à 2023.',
    body: [
      ['Ce que demandent les sujets', `<p>Le <strong>sujet général</strong> porte sur une question d’éducation. En 2018, il traite des technologies de l’information et du rôle de l’enseignant. En 2020, il part du préambule de la loi-cadre 51.17 et de la qualité. En 2022 et 2023, il change de forme : 60 questions à choix multiples.</p>
<p>L’épreuve de <strong>connaissances</strong> vérifie le niveau dans la matière. En EPS, elle prend la forme d’une étude de cas en volley-ball (2018) et en basket-ball (2020), puis d’un QCM de 80 questions (2022). L’épreuve de <strong>pédagogie ou de didactique</strong> demande une dissertation : les ressources des élèves en 2016, l’éducation sanitaire et sociale en 2018, les théories de l’apprentissage moteur en 2020.</p>
<p>Au <strong>primaire</strong>, le sujet réunit plusieurs matières : arabe, français, mathématiques et activité scientifique, avec une partie de didactique pour chacune.</p>`],
      ['Comment s’entraîner', `<ol><li>Commencez par le sujet général, commun à toutes les filières. Traitez un sujet rédigé et un QCM, car les deux formes sont tombées.</li><li>Faites ensuite les épreuves de votre matière, de la plus récente à la plus ancienne, en respectant la durée.</li><li>Lisez aussi la didactique d’une matière voisine : les attentes sur la planification, l’évaluation et l’encadrement se ressemblent.</li><li>Reprenez chaque erreur dans le texte officiel cité par le corrigé.</li></ol>`]],
    faq: [['Quelles matières trouve-t-on dans ces sujets ?', 'L’EPS, l’anglais, l’arabe, l’éducation islamique, le français, l’histoire-géographie, l’informatique, les mathématiques, la philosophie, la physique-chimie et les SVT pour le qualifiant. Il y a aussi des sujets du primaire et du collège.'], ['Le sujet général est-il le même pour toutes les filières ?', 'Oui. Il est commun à toutes les filières du centre et porte sur les questions d’éducation et de formation.'], OFFICIEL],
    groups: [['Sujet général, toutes filières', has('sujet-general')], ['Enseignement primaire', has('primaire')], ['Secondaire collégial', has('college')], ['Éducation physique et sportive', has('-eps-')], ...DISCIPLINES.map(([k, l]) => [`${l}, qualifiant`, has(`qualifiant-${k}`)])],
    docs: ['op', 'loicadre', 'vision', 'statut', 'inclusive'],
    guides: [['article-concours-inspection-primaire.html', 'Guide du concours d’inspection'], QCM300] },

  { id: 'examen-professionnel', serie: 'examen-pro', tone: 'amber', nav: 'Examen professionnel', ar: 'امتحان الكفاءة المهنية', who: 'Changer de grade en EPS',
    page: 'sujets-corriges-examen-professionnel-eps',
    title: n => `Examen professionnel EPS Maroc : ${n} sujets corrigés PDF`,
    desc: n => `${n} sujets corrigés de l’examen professionnel EPS en PDF, collège et lycée qualifiant : études de cas, barèmes, plans et exemples rédigés. الكفاءة المهنية.`,
    h1: 'Examen professionnel EPS : sujets corrigés en PDF',
    lead: 'Les sujets de l’examen d’aptitude professionnelle en EPS, au collège et au lycée qualifiant, avec un plan corrigé et des exemples de rédaction.',
    format: [['Didactique de l’EPS', '3 heures', ''], ['Sciences de l’éducation', '3 heures', '']],
    formatNote: 'Durées relevées sur les sujets publiés ici.',
    body: [
      ['Ce que demandent les sujets', `<p>Jusqu’en 2015, beaucoup de sujets posent une <strong>question de cours</strong> : la verbalisation et l’EPS face à la citoyenneté en 2014, l’approche par compétences et le statut de l’erreur en 2015. Depuis 2018, l’<strong>étude de cas</strong> domine : on vous donne un bilan de séance, un rapport de visite ou des profils d’élèves, puis vous analysez et vous proposez.</p>
<p>Les activités changent d’une session à l’autre :</p>
<ul><li><strong>Sports collectifs :</strong> football (2013, 2019, 2024), volley-ball (2020, 2022), handball (2021, 2023), basket-ball (2023).</li><li><strong>Athlétisme :</strong> course de durée (2012, 2019), relais (2018, 2020), haies (2018), saut en hauteur (2022, 2024).</li><li><strong>Gymnastique au sol :</strong> 2020 et 2021.</li></ul>
<p>En 2025, l’épreuve du lycée qualifiant comprend 50 questions à choix multiples. Entraînez-vous donc aux deux formes.</p>`],
      ['Comment s’entraîner', `<ol><li>Choisissez votre cycle. Les niveaux, les objectifs et les barèmes ne sont pas les mêmes au collège et au lycée.</li><li>Pour chaque étude de cas, écrivez trois choses avant de lire le corrigé : le problème observé, sa cause, la situation d’apprentissage que vous proposez.</li><li>Préparez une grille d’évaluation par activité. Elle est demandée dans plusieurs sujets.</li><li>Relisez les orientations pédagogiques de votre cycle pour employer les bons termes.</li></ol>`]],
    faq: [['Les sujets du collège et du lycée sont-ils différents ?', 'Oui. Chaque session a un sujet pour le collège et un autre pour le lycée qualifiant. Ils sont séparés sur cette page.'], ['Y a-t-il un sujet de sciences de l’éducation ?', 'Oui, celui de la session 2023 pour le secondaire qualifiant, en arabe.'], OFFICIEL],
    groups: [['Didactique EPS, collège', has('eps-college')], ['Didactique EPS, lycée qualifiant', a => /^kafaa.*eps-qualifiant/.test(a.id)], ['Sciences de l’éducation', has('sciences-education')], ['Concours professionnel', has('concours-pro')]],
    docs: ['statut', 'op', 'resume'],
    guides: [['article-examen-pro.html', 'Guide de l’examen professionnel EPS'], ['article-concours-examen-professionnel-crmef-primaire.html', 'Examen professionnel du primaire'], ['ar-manhajiyat-wadia-mihaniya-oloum-tarbiya-2026.html', 'منهجية الوضعية المهنية وعلوم التربية', 1]] },

  { id: 'administration-educative', serie: 'administration', tone: 'violet', nav: 'Administration éducative', ar: 'مباراة مسلك أطر الإدارة التربوية', who: 'Diriger un établissement',
    page: 'sujets-corriges-concours-administration-educative',
    title: n => `Concours administration éducative : ${n} sujets corrigés PDF`,
    desc: n => `${n} sujets corrigés du concours d’administration éducative (CRMEF) en PDF : situations professionnelles, étude de cas, législation. مباراة الإدارة التربوية.`,
    h1: 'Concours d’administration éducative : sujets corrigés en PDF',
    lead: 'Les écrits du concours d’accès au cycle de formation des cadres de l’administration éducative, en arabe, avec un plan corrigé.',
    format: [['Écrit unique, 2014 à 2020', '4 heures', ''], ['Situation professionnelle, 2022', '3 heures', ''], ['Nouveautés du système éducatif, 2022', '2 heures', ''], ['Sciences de l’éducation, 2025', '3 heures', '1'], ['Étude de cas, 2025', '3 heures', '1']],
    formatNote: 'Durées et coefficients relevés sur les sujets. La forme de l’écrit a changé en 2022, puis en 2025.',
    body: [
      ['Ce que demandent les sujets', `<p>La plupart des sujets décrivent un établissement en difficulté. Vous devez formuler le problème, l’analyser avec les textes, puis proposer un plan d’action. Quatre thèmes reviennent :</p>
<ul><li><strong>Le projet d’établissement :</strong> 2014, 2016, 2019, 2020 et 2025, sous sa forme intégrée pour la dernière session.</li><li><strong>Les conseils de l’établissement :</strong> composition et décisions du conseil de gestion en 2019 et 2020.</li><li><strong>La vie scolaire :</strong> abandon des filles en milieu rural en 2015, violence en 2017, soutien scolaire en 2025.</li><li><strong>La gouvernance et la réforme :</strong> principes de gouvernance en 2017, loi-cadre 51.17 en 2020 et 2022.</li></ul>`],
      ['Comment s’entraîner', `<ol><li>Apprenez d’abord le décret 2.02.376 : missions du directeur, conseils, organisation. Il sert dans presque tous les sujets.</li><li>Pour chaque situation, séparez les faits, les causes et les effets avant de rédiger.</li><li>Présentez le plan d’action en tableau : objectif, action, responsable, délai, indicateur.</li><li>Citez le texte exact, décret ou note, et vérifiez qu’il est toujours en vigueur.</li></ol>`]],
    faq: [['Les sujets sont-ils les mêmes dans toutes les régions ?', 'Non. Plusieurs sujets de 2015 à 2020 sont propres à une région. Elle est indiquée dans le titre du sujet.'], ['Les sujets sont-ils en français ?', 'Non, ils sont en arabe, comme à l’examen, et les corrigés aussi.'], OFFICIEL],
    groups: [['Sessions 2022 et 2025, épreuves séparées', has('admin-2022', 'admin-2025')], ['Sessions 2014 à 2020, écrit unique', a => year(a) < '2021' && !a.id.includes('premier-grade')], ['Examen d’accès au 1er grade', has('premier-grade')]],
    docs: ['etablissements', 'pei', 'statut', 'fadeep', 'charte'],
    guides: [['article-concours-administration-educative.html', 'Guide du concours d’administration'], QCM300] },

  { id: 'sortie-administration', serie: 'sortie', tone: 'navy', nav: 'Examen de sortie CRMEF', ar: 'امتحانات التخرج والتصديق على المجزوءات', who: 'Valider sa formation de cadre administratif',
    page: 'sujets-corriges-examen-sortie-crmef',
    title: n => `Examen de sortie CRMEF : ${n} sujets corrigés en PDF`,
    desc: n => `${n} examens de sortie CRMEF corrigés en PDF, cycle de l’administration éducative : fin de formation et validation des modules. امتحان التخرج CRMEF.`,
    h1: 'Examen de sortie CRMEF : sujets corrigés en PDF',
    lead: 'Les examens de fin de formation et de validation des modules du cycle des cadres de l’administration éducative.',
    format: [['Examen de fin de formation', '4 heures', ''], ['Validation d’un module', '2 heures', '']],
    formatNote: 'Durées relevées sur les sujets publiés ici.',
    body: [
      ['Ce que demandent les sujets', `<p>L’<strong>examen de fin de formation</strong> présente un établissement et ses dysfonctionnements. Il faut les classer, choisir des priorités et bâtir un projet. Les sujets de 2015 à 2018 portent sur l’abandon scolaire, l’évaluation et le climat de l’établissement. Celui de 2022 demande un projet d’établissement intégré pour une école inclusive.</p>
<p>La <strong>validation des modules</strong> se fait dans chaque centre régional. Les sujets réunis ici viennent surtout de Casablanca-Settat, de Béni Mellal-Khénifra et de Fès-Meknès. Ils couvrent notamment :</p>
<ul><li>le cadre juridique, la déontologie et les ressources humaines ;</li><li>la conduite du changement, le partenariat et l’évaluation institutionnelle ;</li><li>la vie scolaire, l’éducation inclusive et la réussite scolaire ;</li><li>la documentation, la statistique et la carte scolaire.</li></ul>`],
      ['Comment s’entraîner', `<ol><li>Repérez les modules de votre semestre dans la liste et traitez le sujet de deux centres différents quand il existe.</li><li>Apprenez les définitions : la première question demande souvent d’expliquer des notions.</li><li>Pour l’examen final, entraînez-vous en 4 heures sur un sujet complet, du diagnostic au plan d’action.</li></ol>`]],
    faq: [['Ces sujets concernent-ils les stagiaires en EPS ?', 'Non, ils viennent du cycle de l’administration éducative. Les stagiaires en EPS ont un guide séparé sur le mémoire, le stage et l’épreuve pratique.'], ['Les sujets de modules sont-ils nationaux ?', 'Non. Chaque centre régional prépare les siens. Le centre est indiqué dans le titre.'], OFFICIEL],
    groups: [['Examen de fin de formation', has('fin-formation')], ['Validation des modules', () => true]],
    docs: ['etablissements', 'pei', 'fadeep', 'inclusive'],
    guides: [['article-examen-sortie-crmef-eps.html', 'Examen de sortie EPS : mémoire et stage'], ['article-inspection-pedagogique-titularisation-eps-maroc.html', 'Inspection et titularisation']] },

  { id: 'orientation-planification', serie: 'orientation', tone: 'green', nav: 'Orientation et planification', ar: 'مباراة مركز التوجيه والتخطيط التربوي', who: 'Devenir conseiller (COPE)',
    page: 'sujets-corriges-concours-orientation-planification',
    title: n => `Concours COPE orientation et planification : ${n} sujets PDF`,
    desc: n => `${n} sujets corrigés du concours COPE en PDF : politiques publiques, psychologie, socio-économie et tests psychotechniques. مباراة التوجيه والتخطيط.`,
    h1: 'Concours COPE, orientation et planification : sujets corrigés en PDF',
    lead: 'Les épreuves du concours d’entrée au Centre d’orientation et de planification de l’éducation, classées par domaine.',
    format: [['Politiques publiques éducatives', '2 à 3 heures', '1'], ['Psychologie de l’éducation', '2 à 3 heures', '1'], ['Domaine socio-économique', '2 à 3 heures', '1'], ['Tests psychotechniques', '3 heures en 2025', '1']],
    formatNote: 'Durées et coefficients relevés sur les sujets, quand ils y figurent.',
    body: [
      ['Ce que demandent les sujets', `<p>Jusqu’en 2019, les <strong>politiques publiques</strong> et la <strong>psychologie</strong> sont des épreuves rédigées. Le candidat analyse un texte sur la réforme, ou une situation : violence à l’école (2016), échec du soutien scolaire (2018), rôles éducatifs de l’établissement (2019). Depuis 2021, ces deux épreuves comptent 60 questions à choix multiples.</p>
<p>Le <strong>domaine socio-économique</strong> est un QCM dans toutes les sessions réunies ici. Il concerne surtout les futurs conseillers en planification. Les <strong>tests psychotechniques</strong> mêlent suites logiques, calcul, vocabulaire et figures.</p>`],
      ['Comment s’entraîner', `<ol><li>Vérifiez votre filière, orientation ou planification : elle figure sur la page de chaque sujet.</li><li>Commencez par les sujets de 2021, 2022 et 2025, qui ont la même forme.</li><li>Gardez les sujets rédigés pour apprendre le fond : équité, adéquation entre formation et emploi, rôle du conseiller.</li><li>Faites les tests psychotechniques chronométrés, puis notez le type de question qui vous ralentit.</li></ol>`]],
    faq: [['Quelle différence entre orientation et planification ?', 'Le conseiller en orientation accompagne les élèves dans leurs choix scolaires. Le conseiller en planification travaille sur les données, les prévisions et la carte scolaire.'], ['Les sujets sont-ils en arabe ou en français ?', 'Les politiques publiques et la psychologie sont en arabe. Le domaine socio-économique et les tests psychotechniques sont en français.'], OFFICIEL],
    groups: [['Politiques publiques éducatives', has('politiques-publiques')], ['Psychologie de l’éducation', has('psychologie', 'situation-educative')], ['Domaine socio-économique', has('socio-economique')], ['Tests psychotechniques', has('psychotechnique')]],
    docs: ['ppa', 'loicadre', 'vision', 'feuille'],
    guides: [['article-concours-orientation-planification.html', 'Guide du concours COPE'], QCM300] },

  { id: 'agregation', serie: 'agregation', tone: 'slate', nav: 'Agrégation', ar: 'مباراة ولوج سلك تحضير التبريز', who: 'Entrer au cycle de préparation',
    page: 'sujets-corriges-concours-agregation',
    title: () => 'Concours agrégation Maroc (CRMEF) : sujets corrigés PDF',
    desc: () => 'Sujets corrigés du concours d’accès au cycle de préparation à l’agrégation en PDF : mathématiques, sciences physiques, économie et gestion. مباراة التبريز.',
    h1: 'Concours d’agrégation : sujets corrigés en PDF',
    lead: 'Des épreuves du concours d’accès au cycle de préparation à l’agrégation, classées par discipline, avec leur corrigé. Pour l’EPS, une page réunit les sujets du concours français.',
    format: [['Mathématiques, algèbre et géométrie', '4 heures', '2'], ['Sciences physiques, physique I', '4 heures', '2'], ['Économie et gestion, étude de cas', '4 heures', '1']],
    formatNote: 'Durées et coefficients relevés sur trois sujets de 2021 à 2023. Ils peuvent changer d’une session à l’autre.',
    body: [
      ['Et pour l’EPS ?', `<p>L’EPS ne figurait pas parmi les disciplines ouvertes en septembre 2025. Pour vous entraîner, consultez les <a href="/sujets-agregation-eps.html">32 sujets d’écrit de l’agrégation d’EPS</a> du concours français.</p>`],
      ['Ce que demandent les sujets', `<ul><li><strong>Mathématiques :</strong> deux épreuves, algèbre et géométrie, puis analyse et probabilités. Les sujets mêlent exercices et longs problèmes à démontrer : réduction, espaces euclidiens, séries, intégrales à paramètre, variables aléatoires.</li><li><strong>Sciences physiques :</strong> deux épreuves de physique et une de chimie, sous forme de problèmes ou de questions à choix multiples selon l’année et le centre.</li><li><strong>Économie et gestion :</strong> management, économie, droit, mathématiques et études de cas, avec calculs comptables et fiscaux.</li></ul>`],
      ['Comment s’entraîner', `<ol><li>Traitez le sujet en 4 heures, sans le corrigé, pour situer votre niveau.</li><li>Rédigez toutes les étapes : en mathématiques comme en gestion, le raisonnement compte autant que le résultat.</li><li>Refaites les questions manquées une semaine plus tard.</li></ol>`]],
    faq: [['Existe-t-il un sujet d’agrégation en EPS ?', 'Nous n’avons trouvé aucun sujet marocain. La page « Agrégation EPS » réunit les sujets d’écrit du concours français, de 2019 à 2026.'], OFFICIEL],
    groups: [['Mathématiques', has('-maths-')], ['Sciences physiques', a => /physique/.test(a.id)], ['Économie et gestion', has('-economie-gestion-')]], docs: ['statut'], guides: [['sujets-agregation-eps.html', 'Agrégation EPS : 32 sujets']] },
];

export const QCM = [ // [slug, label, search words]
  ['eps', 'EPS', 'sport education physique التربية البدنية'], ['primaire', 'Primaire', 'التعليم الابتدائي'], ['maths', 'Mathématiques', 'maths الرياضيات'], ['physique-chimie', 'Physique-chimie', 'pc الفيزياء الكيمياء'], ['svt', 'SVT', 'علوم الحياة والأرض'],
  ['francais', 'Français', 'اللغة الفرنسية'], ['arabe', 'Arabe', 'اللغة العربية'], ['anglais', 'Anglais', 'english اللغة الإنجليزية'], ['histoire-geographie', 'Histoire-géographie', 'الاجتماعيات'], ['philosophie', 'Philosophie', 'الفلسفة'],
  ['education-islamique', 'Éducation islamique', 'التربية الإسلامية'], ['informatique', 'Informatique', 'المعلوميات'], ['economie-gestion', 'Économie et gestion', 'الاقتصاد التدبير'],
];
