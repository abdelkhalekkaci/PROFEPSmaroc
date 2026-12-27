import { BAREME_ATHLE, cartesCommunes, carteNotes, carteBac, carteTerrain } from '../lib/silo-athle.mjs';
export default {
  key: 'longueur',
  sport: 'Saut en longueur et triple saut',
  sportLower: 'saut en longueur et de triple saut',
  icon: '🦘',
  hub: 'aps-saut-longueur-triple-saut-eps-maroc.html',
  title: 'Saut en longueur et triple saut en EPS : ATD, cycles, barèmes',
  desc: 'Le saut en longueur et le triple saut en EPS au Maroc (1AC à 2Bac) en une page : définition, barème, ATD, studio de cycles, calculateur d’élan et règlement World Athletics.',
  h1: '🦘 Saut en longueur et triple saut en EPS au Maroc : ATD, cycles et barèmes (1AC → 2Bac)',
  h2Entree: 'Le saut en longueur en EPS : l’essentiel',
  definition: [
    'Le <strong>saut en longueur (الوثب الطويل)</strong> est une épreuve d’athlétisme où il faut sauter <strong>le plus loin possible</strong> après une course d’élan, en prenant appel sur une planche (ou une zone d’appel à l’école) et en retombant dans un bac à sable. Le <strong>triple saut (الوثب الثلاثي)</strong> enchaîne trois bonds : cloche-pied, foulée, puis saut. La mesure se fait de la planche à la marque la plus proche laissée dans le sable. En EPS, ils sont prévus par les orientations pédagogiques au collège (OP 2009) et au lycée (OP 2007).',
    'Leur intérêt éducatif tient à la <strong>transformation de la vitesse en distance</strong> : une course d’élan régulière et étalonnée, un appel actif sans freiner, puis une phase d’envol et une réception qui ne fait pas perdre de centimètres. Au triple saut, l’élève apprend en plus à répartir ses trois bonds. Les élèves tiennent les rôles de juge d’appel, de mesureur et de râteleur.',
    'Cette page sert de porte d’entrée : elle présente l’analyse didactique (ATD), le studio de cycles et de fiches, le calculateur d’élan et l’évaluation, et renvoie vers le règlement et les barèmes du bac.',
  ],
  collectif: false,
  athle: true,
  bareme: BAREME_ATHLE('saut en longueur et en triple saut'),
  cards: [
    ...cartesCommunes('saut en longueur'),
    ['calculateur-marque-elan-saut-longueur-triple-saut.html', '📏', 'Outil : marque d’élan et triple saut', 'Taille et foulées donnent la marque de départ, en mètres et en pieds ; marques des 3 bonds.', 'Ouvrir l’outil'],
    carteTerrain,
    ['reglement-saut-longueur-triple-saut-athletisme-eps.html', '📘', 'Règlement du saut en longueur', 'Planche d’appel, mordu, mesure, vent et règles du triple saut.', 'Voir le règlement'],
    carteBac,
    carteNotes,
  ],
  textFixes: [],
  dossier: [
    ['aps-saut-longueur-triple-saut-eps-maroc.html', 'Saut en longueur et triple saut en EPS', 'l’essentiel et tous les liens'],
    ['reglement-saut-longueur-triple-saut-athletisme-eps.html', 'Règlement du saut en longueur', 'longueur et triple saut'],
  ],
};
