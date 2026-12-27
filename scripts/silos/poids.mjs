import { BAREME_ATHLE, cartesCommunes, carteNotes, carteBac, carteTerrain } from '../lib/silo-athle.mjs';
export default {
  key: 'poids',
  sport: 'Lancer du poids',
  sportLower: 'lancer du poids',
  icon: '🏋️',
  hub: 'aps-lancer-poids-eps-maroc.html',
  title: 'Lancer du poids en EPS : ATD, cycles, barèmes et règlement',
  desc: 'Le lancer du poids en EPS au Maroc (1AC à 2Bac) en une page : définition, barème, ATD, studio de cycles, calculateur balistique, sécurité et règlement World Athletics.',
  h1: '🏋️ Lancer du poids en EPS au Maroc : ATD, cycles, barèmes et règlement (1AC → 2Bac)',
  h2Entree: 'Le lancer du poids en EPS : l’essentiel',
  definition: [
    'Le <strong>lancer du poids (دفع الجلة)</strong> est une épreuve d’athlétisme où il faut projeter un engin lourd (3, 4 ou 5 kg à l’école selon l’âge et le sexe) <strong>le plus loin possible</strong>, d’une seule main, depuis un cercle de 2,135 m de diamètre. Le poids se pousse depuis le cou, il ne se lance pas comme une balle, et le lanceur doit sortir du cercle par l’arrière. En EPS, il est prévu par les orientations pédagogiques au collège (OP 2009) et au lycée (OP 2007).',
    'Son intérêt éducatif tient à la <strong>chaîne de poussée</strong> : la force naît des jambes, passe par le bassin et le tronc et finit dans le bras, avec un angle et une vitesse d’envol qui décident de la distance. L’élève apprend à placer son corps, à pousser dans l’axe et à finir son geste. La sécurité y est une règle d’or (zones de lancer, ramassage au signal), et les élèves tiennent les rôles de juge et de mesureur.',
    'Cette page sert de porte d’entrée : elle présente l’analyse didactique (ATD), le studio de cycles et de fiches, le calculateur balistique, la sécurité et l’évaluation, et renvoie vers les règlements des lancers et les barèmes du bac.',
  ],
  collectif: false,
  athle: true,
  bareme: BAREME_ATHLE('lancer du poids'),
  cards: [
    ...cartesCommunes('lancer du poids'),
    ['#volet-calculateur-balistique', '🧮', 'Calculateur balistique', 'Vitesse d’envol, angle et hauteur de lâcher : simulez leur effet sur la distance.', 'Ouvrir le calculateur'],
    carteTerrain,
    ['reglement-lancer-poids-athletisme-bac-eps.html', '📘', 'Règlement du lancer du poids', 'Cercle, butoir, lancer valable, poids des engins et adaptations du bac.', 'Voir le règlement'],
    carteBac,
    carteNotes,
  ],
  textFixes: [],
  dossier: [
    ['aps-lancer-poids-eps-maroc.html', 'Lancer du poids en EPS', 'l’essentiel et tous les liens'],
    ['reglement-lancer-poids-athletisme-bac-eps.html', 'Règlement du lancer du poids', 'World Athletics et bac EPS'],
    ['reglement-lancers-disque-javelot-marteau-athletisme-eps.html', 'Règlement des lancers', 'disque, javelot et marteau'],
  ],
};
