import { BAREME_ATHLE, cartesCommunes, carteNotes, carteBac, carteTerrain } from '../lib/silo-athle.mjs';
// Les pages du cocon course de durée ont déjà l'encadré « Dossier course de durée » (scripts/cocon-course-duree.mjs) :
// l'encadré du silo ne va que sur le règlement du demi-fond.
export default {
  key: 'demi-fond',
  sport: 'Demi-fond et course de durée',
  sportLower: 'demi-fond et de course de durée',
  icon: '🏃',
  hub: 'aps-course-duree-demi-fond-eps-maroc.html',
  title: 'Demi-fond EPS : barèmes 1000 m et 600 m, fiches et VMA',
  desc: 'Le demi-fond et la course de durée en EPS au Maroc (1AC à 2Bac) en une page : définition, barème, ATD, studio de cycles, calculateurs de VMA et d’allures, règlement.',
  h1: '🏃 Demi-fond et course de durée en EPS au Maroc : ATD, cycles, VMA et barèmes (1AC → 2Bac)',
  h2Entree: 'Le demi-fond en EPS : l’essentiel',
  definition: [
    'Le <strong>demi-fond (نصف المسافات)</strong> regroupe les courses de 600 m à 3 000 m, et la <strong>course de durée</strong> en est la forme scolaire : courir longtemps à une allure choisie et régulière, exprimée en pourcentage de sa vitesse maximale aérobie (VMA). À l’école, l’évaluation porte sur un temps de course (6 à 12 minutes) ou une distance (600 m, 800 m, 1 000 m). En EPS, il est prévu par les orientations pédagogiques au collège (OP 2009) et au lycée (OP 2007).',
    'Son intérêt éducatif tient à la <strong>gestion de l’effort</strong> : connaître sa VMA, choisir une allure qu’on peut tenir, la contrôler aux plots, sentir sa fréquence cardiaque et sa respiration. L’élève apprend que courir vite au début fait perdre à la fin, et que la régularité paie. C’est aussi une activité de santé, où chaque élève progresse par rapport à lui-même, et où les élèves tiennent les rôles de chronométreur et de contrôleur de tours.',
    'Cette page sert de porte d’entrée : elle présente l’analyse didactique (ATD), le studio de cycles, les calculateurs de VMA et d’allures et l’évaluation, et renvoie vers le dossier course de durée, les tests VMA et le règlement.',
  ],
  collectif: false,
  athle: true,
  bareme: BAREME_ATHLE('demi-fond et en course de durée'),
  cards: [
    ['article-course-duree-eps.html', '📝', 'Course de durée : cycle et barème', 'Le guide de la course de durée au collège et au lycée : contrat d’allure, situations et barème /20.', 'Lire le guide'],
    ['cycle-course-de-duree-eps-college-lycee-pdf.html', '📄', 'Cycle de course de durée en PDF', '10 séances pour le collège et le lycée, prêtes à imprimer.', 'Télécharger le cycle'],
    ...cartesCommunes('la course de durée'),
    ['#volet-calculateurs', '🧮', 'Calculateurs de VMA et d’allures', 'VMA, temps de passage aux plots et groupes de niveau, directement sur la page.', 'Ouvrir les calculateurs'],
    ['reglement-course-fond-1500m-3000m-5000m-marathon-eps.html', '📘', 'Règlement du demi-fond et du fond', 'Départ, couloirs, corde et règles World Athletics du 800 m au marathon.', 'Voir le règlement'],
    carteNotes,
  ],
  textFixes: [],
  dossier: [
    ['aps-course-duree-demi-fond-eps-maroc.html', 'Demi-fond et course de durée en EPS', 'l’essentiel et tous les liens'],
    ['article-course-duree-eps.html', 'Course de durée en EPS', 'cycle collège et lycée, barème /20'],
    ['reglement-course-fond-1500m-3000m-5000m-marathon-eps.html', 'Règlement du demi-fond et du fond', 'World Athletics 2026'],
  ],
  dossierOnly: ['reglement-course-fond-1500m-3000m-5000m-marathon-eps.html'],
};
