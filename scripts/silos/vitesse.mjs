import { BAREME_ATHLE, cartesCommunes, carteNotes, carteBac, carteTerrain } from '../lib/silo-athle.mjs';
export default {
  key: 'vitesse',
  sport: 'Course de vitesse et relais',
  sportLower: 'course de vitesse et de relais',
  icon: '⚡',
  hub: 'aps-course-vitesse-relais-eps-maroc.html',
  title: 'Course de vitesse et relais en EPS : ATD, cycles et barèmes',
  desc: 'La course de vitesse et le relais en EPS au Maroc (1AC à 2Bac) en une page : définition, barème, ATD, studio de cycles, départ, transmission et règlement World Athletics.',
  h1: '⚡ Course de vitesse et relais en EPS au Maroc : ATD, cycles, barèmes et règlement (1AC → 2Bac)',
  h2Entree: 'La course de vitesse en EPS : l’essentiel',
  definition: [
    'La <strong>course de vitesse (الجري السريع)</strong> est une épreuve d’athlétisme où il faut parcourir une distance courte (de 40 à 100 m à l’école, 200 et 400 m en compétition) <strong>le plus vite possible</strong>, à partir d’un départ commandé. Le <strong>relais (التناوب)</strong> y ajoute une dimension collective : quatre coureurs se transmettent un témoin dans une zone de transmission, sans ralentir. En EPS, les deux sont prévus par les orientations pédagogiques au collège (OP 2009) et au lycée (OP 2007).',
    'Leur intérêt éducatif tient à la recherche de la <strong>vitesse maximale</strong> : réagir au signal, accélérer, maintenir sa vitesse jusqu’à la ligne, en restant relâché. Le relais apprend à coordonner deux coureurs lancés (marque de départ, signal, transmission) et à faire passer l’intérêt de l’équipe avant le sien. Les élèves tiennent les rôles de starter, de chronométreur et de juge de zone.',
    'Cette page sert de porte d’entrée : elle présente l’analyse didactique (ATD), le studio de cycles et de fiches, l’organisation de la classe et l’évaluation, et renvoie vers les règlements de la vitesse, du relais et des haies.',
  ],
  collectif: false,
  athle: true,
  bareme: BAREME_ATHLE('course de vitesse et en relais'),
  cards: [
    ...cartesCommunes('la course de vitesse'),
    carteTerrain,
    ['reglement-course-vitesse-100m-200m-400m-athletisme-eps.html', '📘', 'Règlement de la course de vitesse', 'Départ, couloirs, faux départ et chronométrage du 100 m au 400 m, avec les distances scolaires.', 'Voir le règlement'],
    ['reglement-course-relais-4x100m-4x400m-1200m-athletisme-eps.html', '📗', 'Règlement du relais', 'Zone de transmission de 30 m, témoin, 4×100 m et 4×400 m.', 'Voir le règlement'],
    ['aps-course-haies-eps-maroc.html', '🚧', 'Course de haies', 'La page de la course de haies : cycles, calculateur d’indice d’obstacle et ATD.', 'Voir les haies'],
    carteNotes,
  ],
  textFixes: [],
  dossier: [
    ['aps-course-vitesse-relais-eps-maroc.html', 'Course de vitesse et relais en EPS', 'l’essentiel et tous les liens'],
    ['reglement-course-vitesse-100m-200m-400m-athletisme-eps.html', 'Règlement de la course de vitesse', '100 m, 200 m, 400 m'],
    ['reglement-course-relais-4x100m-4x400m-1200m-athletisme-eps.html', 'Règlement du relais', '4×100 m, 4×400 m'],
  ],
};
