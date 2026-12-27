import { BAREME_ATHLE, cartesCommunes, carteNotes, carteBac, carteTerrain } from '../lib/silo-athle.mjs';
export default {
  key: 'hauteur',
  sport: 'Saut en hauteur',
  sportLower: 'saut en hauteur',
  icon: '🤾',
  hub: 'aps-saut-hauteur-fosbury-eps-maroc.html',
  title: 'Saut en hauteur en EPS : Fosbury, ciseaux, ATD et barèmes',
  desc: 'Le saut en hauteur en EPS au Maroc (1AC à 2Bac) en une page : définition, barème, ATD, studio de cycles, course d’élan en J, sécurité et règlement World Athletics.',
  h1: '🤾 Saut en hauteur en EPS au Maroc : Fosbury, ciseaux, ATD, cycles et barèmes (1AC → 2Bac)',
  h2Entree: 'Le saut en hauteur en EPS : l’essentiel',
  definition: [
    'Le <strong>saut en hauteur (الوثب العالي)</strong> est une épreuve d’athlétisme où il faut franchir une barre posée sur deux poteaux, <strong>sans la faire tomber</strong>, après une course d’élan et une impulsion sur un seul pied. On dispose de trois essais par hauteur. À l’école, on saute d’abord en ciseaux, puis en <strong>Fosbury-flop</strong> (dos à la barre) quand un matelas de réception adapté le permet. En EPS, il est prévu par les orientations pédagogiques au collège (OP 2009) et au lycée (OP 2007).',
    'Son intérêt éducatif tient à la <strong>transformation de la vitesse en hauteur</strong> : une course en courbe (en J), un dernier appui actif et une impulsion verticale, puis le placement du corps au-dessus de la barre. L’élève apprend à étalonner son élan, à oser s’engager et à gérer ses essais. La sécurité de la réception est impérative, et les élèves tiennent les rôles de juge et de releveur de barre.',
    'Cette page sert de porte d’entrée : elle présente l’analyse didactique (ATD), le studio de cycles et de fiches, le calculateur de course en J, la sécurité et l’évaluation, et renvoie vers le règlement et les barèmes du bac.',
  ],
  collectif: false,
  athle: true,
  bareme: BAREME_ATHLE('saut en hauteur'),
  cards: [
    ...cartesCommunes('saut en hauteur'),
    ['calculateur-course-elan-j-fosbury-saut-hauteur.html', '↪️', 'Outil : course en J et départage', 'Pied d’appel et taille donnent la marque de départ ; départagez aussi les ex aequo.', 'Ouvrir l’outil'],
    carteTerrain,
    ['reglement-saut-hauteur-perche-athletisme-eps.html', '📘', 'Règlement du saut en hauteur', 'Essais, barre, impulsion sur un pied, départage et saut à la perche.', 'Voir le règlement'],
    carteBac,
    carteNotes,
  ],
  textFixes: [],
  dossier: [
    ['aps-saut-hauteur-fosbury-eps-maroc.html', 'Saut en hauteur en EPS', 'l’essentiel et tous les liens'],
    ['reglement-saut-hauteur-perche-athletisme-eps.html', 'Règlement du saut en hauteur', 'hauteur et perche'],
  ],
};
