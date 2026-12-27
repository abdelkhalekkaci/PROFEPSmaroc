import { BAREME_ATHLE, cartesCommunes, carteNotes, carteBac, carteTerrain } from '../lib/silo-athle.mjs';
export default {
  key: 'haies',
  sport: 'Course de haies',
  sportLower: 'course de haies',
  icon: '🚧',
  hub: 'aps-course-haies-eps-maroc.html',
  title: 'Course de haies en EPS : ATD, cycles, calculateur et règlement',
  desc: 'La course de haies en EPS au Maroc (1AC à 2Bac) en une page : définition, barème, ATD, studio de cycles, calculateur d’indice d’obstacle, couloirs différenciés et règlement.',
  h1: '🚧 Course de haies en EPS au Maroc : ATD, cycles, calculateur et règlement (1AC → 2Bac)',
  h2Entree: 'La course de haies en EPS : l’essentiel',
  definition: [
    'La <strong>course de haies (سباق الحواجز)</strong> est une course de vitesse sur laquelle sont placés des obstacles à franchir sans s’arrêter : 50 à 80 m haies à l’école, 100 m haies chez les filles et 110 m haies chez les garçons en compétition. Le coureur doit franchir chaque haie <strong>au plus près</strong>, en gardant un nombre d’appuis régulier entre les haies (le rythme). En EPS, elle est prévue par les orientations pédagogiques au collège (OP 2009) et au lycée (OP 2007).',
    'Son intérêt éducatif tient au conflit entre <strong>vitesse et franchissement</strong> : sauter trop haut fait perdre du temps, hésiter casse le rythme. L’élève apprend à attaquer la haie de loin, à passer la jambe d’attaque tendue et à reprendre sa course aussitôt. Les couloirs à intervalles différenciés permettent à chacun de trouver un rythme à 3 ou 4 appuis, et l’indice d’obstacle (temps sur haies moins temps sur le plat) mesure ses progrès.',
    'Cette page sert de porte d’entrée : elle présente l’analyse didactique (ATD), le studio de cycles et de fiches, le calculateur d’indice d’obstacle et l’évaluation, et renvoie vers le règlement et la course de vitesse.',
  ],
  collectif: false,
  athle: true,
  bareme: BAREME_ATHLE('course de haies'),
  cards: [
    ...cartesCommunes('la course de haies'),
    ['calculateur-haies-indice-perte-intervalle.html', '⏱️', 'Outil : temps perdu et intervalle', 'Deux chronos donnent le temps perdu par haie ; la taille donne le couloir et les zones d’appel.', 'Ouvrir l’outil'],
    carteTerrain,
    ['reglement-course-haies-100m-110m-400m-athletisme-eps.html', '📘', 'Règlement de la course de haies', 'Hauteurs, intervalles, haies renversées et disqualification, du 100 m haies au 400 m haies.', 'Voir le règlement'],
    ['aps-course-vitesse-relais-eps-maroc.html', '⚡', 'Course de vitesse et relais', 'La page de la course de vitesse et du relais : cycles, ATD et règlements.', 'Voir la vitesse'],
    carteNotes,
  ],
  textFixes: [],
  dossier: [
    ['aps-course-haies-eps-maroc.html', 'Course de haies en EPS', 'l’essentiel et tous les liens'],
    ['reglement-course-haies-100m-110m-400m-athletisme-eps.html', 'Règlement de la course de haies', '100 m, 110 m et 400 m haies'],
  ],
};
