// Éléments communs aux silos d'athlétisme (scripts/silos/*.mjs) : barème, cartes ATD, calculateur de notes.
export const BAREME_ATHLE = (quoi) => `En ${quoi}, la note de fin de cycle se répartit entre la performance (le résultat mesuré, lu dans le barème du niveau et du sexe), le processus (l’exécution technique observée pendant l’épreuve), le comportemental (engagement, sécurité, rôles de juge et de chronométreur) et le conceptuel (règlement, principes d’efficacité).`;

export const cartesCommunes = (quoi) => [
  ['#volet-studio', '⚡', 'Studio des cycles et fiches', `Projet de cycle et fiches de séance de ${quoi} pour chaque niveau, du 1AC à la 2e Bac, en Word ou en PDF.`, 'Ouvrir le studio'],
  ['#volet-atd', '📐', 'Analyse et traitement didactique', `L’ATD de ${quoi} : logique interne, phases techniques, erreurs fréquentes et remédiations.`, 'Aller à l’ATD'],
  ['ressources-atd.html', '📥', 'Télécharger l’ATD en PDF', 'Les ATD des APS en PDF, prêtes à imprimer pour le projet de cycle.', 'Télécharger'],
];

export const carteNotes = ['calculateur-note-eps-maroc.html', '📊', 'Grilles d’évaluation et calcul des notes', 'La grille de classe /20 de chaque niveau, du 1AC à la 2e Bac, avec les barèmes filles et garçons.', 'Ouvrir le calculateur'];
export const carteBac = ['article-baremes-bac-sport-maroc-officiels-libres.html', '🎓', 'Barèmes du bac sport', 'Les barèmes officiels du baccalauréat (candidats scolarisés et libres) pour les épreuves d’athlétisme.', 'Voir les barèmes'];
export const carteTerrain = ['#volet-terrain', '🛡️', 'Organisation et sécurité', 'Faire passer 40 élèves en sécurité, l’échauffement spécifique et les règles techniques à connaître.', 'Voir l’organisation'];
