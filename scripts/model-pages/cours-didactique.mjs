export default {
  slug: 'cours-didactique-eps-pdf',
  pdf: '/pdf/modeles/cours-didactique-eps-profeps.pdf',
  pages: 3,
  title: 'Cours de didactique de l’EPS PDF : notions clés CRMEF',
  desc: 'Cours de didactique de l’EPS en 13 notions : transposition, logique interne, OTI/OTC, ATD, variables didactiques, contrat didactique, évaluation. PDF gratuit.',
  keywords: 'cours didactique eps pdf, didactique eps crmef, transposition didactique eps, variables didactiques eps, contrat didactique, examen professionnel eps',
  crumb: 'Cours de didactique de l’EPS',
  kicker: 'Cours ProfEPS · Concours CRMEF et examen professionnel',
  h1: 'Cours de didactique de l’EPS : les 13 notions essentielles',
  ar: 'درس ديداكتيك التربية البدنية: المفاهيم الأساسية لمباراة CRMEF',
  lead: 'Un cours de trois pages qui résume les notions de didactique les plus utilisées en EPS au Maroc, avec des exemples en sport collectif et une méthode pour traiter une question de didactique au concours.',
  meta: [['Type', 'Cours de synthèse'], ['Public', 'Candidats CRMEF, enseignants'], ['Date', 'Décembre 2026']],
  stats: [['13', 'notions'], ['4', 'temps de l’ATD'], ['5', 'étapes de méthode']],
  summary: [
    'Le cours suit un ordre logique : <strong>didactique et pédagogie</strong>, transposition didactique, logique interne de l’APS, compétences et objectifs, <strong>analyse et traitement didactique (ATD)</strong>, situation de référence et situation d’apprentissage, variables didactiques, contrat didactique, erreur, évaluation, différenciation, et enfin une <strong>méthode pour le concours</strong>.',
    'Il le rappelle d’emblée : les <a href="/orientations-pedagogiques-eps-2007-2009.html">orientations pédagogiques</a> (2007 pour le lycée, 2009 pour le collège) priment sur les modèles théoriques, qui sont des outils d’analyse et non des textes officiels.',
  ],
  points: [
    ['1', 'Triangle didactique', 'Enseignant et savoir (élaborer), élève et savoir (apprendre), enseignant et élève (former).'],
    ['2', 'Transposition', 'Du sport social aux programmes (externe), puis des programmes à la séance (interne).'],
    ['3', 'Problème fondamental', 'Ce que l’élève doit résoudre dans l’APS, déduit de sa logique interne.'],
  ],
  sections: [
    { id: 'aps', num: 'Logique interne', toc: 'Problème fondamental', h2: 'Le problème fondamental par famille d’APS', blocks: [
      { type: 'table', head: ['Famille d’APS', 'Problème fondamental'], rows: [
        ['Sports collectifs', 'Conserver le ballon et progresser vers la cible pour marquer, empêcher l’adversaire d’en faire autant.'],
        ['Athlétisme', 'Produire et gérer son énergie pour aller le plus vite, le plus loin ou le plus haut possible.'],
        ['Gymnastique', 'Réaliser des actions corporelles inhabituelles, maîtrisées et esthétiques, devant un juge.'],
        ['Sports de raquette', 'Renvoyer le projectile pour mettre l’adversaire en difficulté et marquer le point.'],
      ] },
      { type: 'cards', items: [
        ['🎯', 'OTI', 'Objectif terminal d’intégration : la compétence visée en fin de niveau.'],
        ['🧭', 'OTC', 'Objectif terminal de cycle : ce que l’élève doit savoir faire à la fin d’un cycle d’une APS.'],
        ['✅', 'Objectif de séance', 'Une étape précise et observable vers l’OTC, avec un verbe d’action, des conditions et un critère de réussite.'],
      ] },
    ] },
    { id: 'atd', num: 'ATD', toc: 'ATD', h2: 'L’analyse et le traitement didactique en quatre temps', blocks: [
      { type: 'steps', items: [
        ['Analyser l’APS', 'Logique interne, problème fondamental, ressources sollicitées.'],
        ['Analyser les élèves', 'Situation de référence, observation, classement en niveaux de conduites.'],
        ['Dégager les contenus', 'Ce que les élèves doivent transformer pour passer au niveau suivant.'],
        ['Construire les situations', 'But, consignes, critères de réussite et variables.'],
      ] },
    ] },
    { id: 'variables', num: 'Variables', toc: 'Variables didactiques', h2: 'Les variables didactiques : simplifier ou complexifier', blocks: [
      { type: 'table', head: ['Variable', 'Pour simplifier', 'Pour complexifier'], rows: [
        ['Espace', 'Agrandir le terrain en attaque', 'Réduire l’espace, zones interdites'],
        ['Temps', 'Supprimer la limite de temps', 'Attaque en moins de 10 secondes'],
        ['Nombre', 'Surnombre offensif (4 contre 2)', 'Égalité ou sous-nombre'],
        ['Matériel', 'Ballon plus léger, cible plus grande', 'Cible plus petite, engin réglementaire'],
        ['Règle', 'Défense sans interception', 'But valable après 3 passes'],
      ] },
      { type: 'prose', html: '<p>Le cours traite aussi le <strong>contrat didactique</strong> (les attentes implicites, qu’on rend explicites en annonçant le but et les critères de réussite), l’<strong>erreur</strong> comme révélateur de la représentation de l’élève, les trois fonctions de l’<strong>évaluation</strong> (diagnostique, formative, sommative) et la <strong>différenciation</strong>.</p>' },
    ] },
    { id: 'methode', num: 'Concours', toc: 'Méthode concours', h2: 'Méthode pour une question de didactique au concours', blocks: [
      { type: 'check', items: [
        'Définir les termes du sujet.',
        'Situer la notion dans les orientations pédagogiques.',
        'Illustrer par une APS précise et un niveau de classe.',
        'Proposer une situation d’apprentissage complète : but, organisation, consignes, critères, variables.',
        'Conclure sur l’évaluation et la différenciation.',
      ] },
      { type: 'callout', tone: 'ok', html: 'Pour vous entraîner : les <a href="/qcm-didactique-eps-maroc.html">QCM de didactique de l’EPS</a> et le <a href="/ar-crmef-2026-itar-marjii-didactique-eps.html">cadre de référence de l’épreuve de didactique CRMEF 2026</a>.' },
    ] },
  ],
  faq: [
    ['Quelle différence entre didactique et pédagogie ?', 'La didactique étudie les contenus : ce qu’il faut apprendre dans une activité et les obstacles des élèves. La pédagogie concerne la conduite de la classe : relation, organisation, gestion du groupe.'],
    ['Qu’est-ce qu’une variable didactique ?', 'Un élément de la situation que l’enseignant fait varier pour provoquer un apprentissage précis : espace, temps, nombre de joueurs, matériel ou règle.'],
    ['Ce cours suffit-il pour l’épreuve de didactique du CRMEF ?', 'C’est une synthèse des notions de base. Il faut le compléter par les orientations pédagogiques officielles et le cadre de référence de l’épreuve.'],
    ['Puis-je diffuser ce cours ?', 'Oui : c’est un cours original ProfEPS.ma, libre de diffusion à usage pédagogique avec mention de la source.'],
  ],
  related: [
    ['qcm-didactique-eps-maroc.html', 'QCM de didactique de l’EPS', 'Entraînement'],
    ['ar-crmef-2026-itar-marjii-didactique-eps.html', 'Cadre de référence didactique CRMEF 2026', 'Texte officiel'],
    ['concours-crmef-hub.html', 'Concours CRMEF : le guide', 'Concours'],
    ['orientations-pedagogiques-eps-2007-2009.html', 'Orientations pédagogiques EPS', 'Texte officiel'],
    ['evaluation-eps.html', 'L’évaluation en EPS', 'Article'],
    ['modele-fiche-de-seance-eps-pdf.html', 'Fiche de séance EPS à imprimer', 'Modèle ProfEPS'],
  ],
  note: 'Cours original ProfEPS.ma, libre de diffusion à usage pédagogique avec mention de la source.',
};
