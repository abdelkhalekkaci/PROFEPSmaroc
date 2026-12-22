export default {
  slug: 'feuille-de-match-futsal-pdf',
  pdf: '/pdf/modeles/feuille-de-match-futsal.pdf',
  pages: 1,
  title: 'Feuille de match futsal PDF à imprimer (école et club)',
  desc: 'Feuille de match de futsal à photocopier : buts, cartons jaunes et rouges, fautes cumulées par période, temps morts et buteurs avec la minute. PDF gratuit.',
  keywords: 'feuille de match futsal pdf, feuille de marque futsal, feuille de match futsal à imprimer, fautes cumulées futsal, ورقة مباراة كرة القدم داخل القاعة',
  crumb: 'Feuille de match futsal',
  kicker: 'Modèle ProfEPS · Feuille de match',
  h1: 'Feuille de match de futsal à imprimer',
  ar: 'ورقة مباراة كرة القدم داخل القاعة للطباعة',
  lead: 'Une feuille d’une page pour tenir un match de futsal en EPS, en association sportive ou en club : buts, cartons, fautes cumulées et temps morts.',
  meta: [['Type', 'Feuille de match'], ['Usage', 'EPS, AS, club'], ['Format', 'A4, à photocopier']],
  stats: [['12', 'lignes par équipe'], ['6e', 'faute : coup franc sans mur'], ['1', 'temps mort par période']],
  summary: [
    'En haut : compétition, date, lieu, équipes et catégorie. Pour chaque joueur, sur 12 lignes par équipe : <strong>numéro</strong>, <strong>nom</strong>, <strong>buts</strong>, <strong>carton jaune</strong> et <strong>carton rouge</strong>.',
    'Le tableau <strong>score et fautes cumulées</strong> donne le score de chaque période et le score final, les <strong>fautes cumulées</strong> de chaque période (cases 1 à 5, puis 6 et plus) et les <strong>temps morts</strong>. Un dernier tableau liste les <strong>buts avec la minute et le numéro du buteur</strong>.',
  ],
  sections: [
    { id: 'tenir', num: 'Mode d’emploi', toc: 'Tenir la feuille', h2: 'Tenir la feuille pendant le match', blocks: [
      { type: 'steps', items: [
        ['Avant le match', 'Remplir l’en-tête et inscrire les joueurs avec leur numéro.'],
        ['À chaque but', 'Noter la minute et le numéro du buteur, et ajouter le but au joueur.'],
        ['À chaque faute cumulable', 'Barrer la case suivante de la période en cours.'],
        ['À la mi-temps', 'Reporter le score ; les fautes cumulées repartent à zéro en 2e période.'],
        ['Fin du match', 'Score final, puis signatures des arbitres, du secrétaire et des capitaines.'],
      ] },
      { type: 'callout', tone: 'info', html: '<strong>Repères des Lois du jeu du futsal :</strong> à partir de la 6e faute cumulée d’une équipe dans une période, chaque faute est sanctionnée d’un coup franc direct sans mur. Chaque équipe dispose d’un temps mort par période. Détails dans le <a href="/reglement-futsal-fifa-arbitrage-eps.html">règlement du futsal et l’arbitrage</a>.' },
    ] },
    { id: 'eps', num: 'En EPS', toc: 'En classe', h2: 'Utiliser la feuille en classe', blocks: [
      { type: 'cards', items: [
        ['📝', 'Rôle de secrétaire', 'Un élève non joueur compte les fautes cumulées et annonce la 5e faute à l’arbitre.'],
        ['⚽', 'Liste des buteurs', 'La minute et le buteur de chaque but servent au bilan du match.'],
        ['📱', 'Version en ligne', 'Pour afficher le score et les fautes : la <a href="/table-de-marque-futsal-football-eps.html">table de marque futsal</a>.'],
      ] },
    ] },
  ],
  faq: [
    ['Que se passe-t-il à la 6e faute cumulée ?', 'Selon les Lois du jeu du futsal, à partir de la 6e faute cumulée d’une équipe dans une période, chaque faute est sanctionnée d’un coup franc direct sans mur.'],
    ['Combien de temps morts en futsal ?', 'Un temps mort par équipe et par période, d’où une case par période sur la feuille.'],
    ['Les fautes cumulées sont-elles remises à zéro ?', 'Oui, au début de la 2e période : la feuille prévoit une ligne de fautes pour chaque période.'],
    ['Peut-on l’utiliser en compétition officielle ?', 'C’est un modèle scolaire et de club. Pour une compétition fédérale ou de la FRMSS, utilisez la feuille fournie par l’organisateur.'],
  ],
  related: [
    ['table-de-marque-futsal-football-eps.html', 'Table de marque futsal en ligne', 'Outil'],
    ['reglement-futsal-fifa-arbitrage-eps.html', 'Règlement du futsal et arbitrage', 'Règlement'],
    ['ebook-futsal-performance.html', 'Futsal Performance (ebook)', 'Ebook'],
    ['tables-de-marque-eps.html', 'Toutes les tables de marque', 'Outils'],
    ['feuille-de-match-handball-pdf.html', 'Feuille de match handball', 'Modèle ProfEPS'],
    ['feuille-de-match-basketball-pdf.html', 'Feuille de match basketball', 'Modèle ProfEPS'],
  ],
};
