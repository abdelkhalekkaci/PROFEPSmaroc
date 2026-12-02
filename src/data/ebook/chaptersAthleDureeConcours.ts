import { SituationSheet } from './types';

export const DUREE_SITUATIONS: SituationSheet[] = [
  {
    id: 'cd-01',
    chapterId: 'duree',
    number: 1,
    theme: 'Régularité d’allure & VMA',
    title: 'Test de référence VMA sur piste balisée (Demi-Cooper 6 min)',
    objective: 'Déterminer la Vitesse Maximale Aérobie individuelle afin de calibrer toutes les allures d’entraînement.',
    goal: 'Parcourir la plus grande distance possible en 6 minutes à allure régulière sans marche.',
    executionAndConditions:
      'Piste ovale de 200 m ou 400 m jalonnée par des plots numérotés tous les 25 m, 1 chronomètre sonore central et binômes (1 coureur + 1 observateur). Au signal, la vague A court 6 minutes pendant que les observateurs comptent les tours et les plots franchis ; permutation après 3 minutes de récupération active.',
    instructions: [
      'Partir à une allure soutenue mais maîtrisée sans sprinter sur les 200 premiers mètres.',
      'Conserver un rythme respiratoire fluide et régulier sur toute la durée de l’épreuve.'
    ],
    variables: {
      simplify: 'Réduire la durée de test à 4 minutes ou autoriser un guidage sonore par palier de 30 secondes.',
      complexify: 'Annoncer son objectif de distance avant le départ et valider l’écart à ± 25 m.'
    },
    realizationCriteria: [
      'Foulée souple et économique avec buste droit et épaules relâchées.',
      'Passage des virages à la corde sans ralentissement brutal dans les lignes droites.'
    ],
    successCriteria: [
      'Distance couverte sans aucun passage à la marche pendant les 6 minutes.',
      'Écart inférieur à 10 % entre les 3 premières et les 3 dernières minutes.'
    ],
    differentiation: {
      beginner: 'Maintenir une course continue à allure aisée en évitant tout essoufflement précoce.',
      intermediate: 'Maintenir une allure régulière proche de 95–100 % VMA du début à la fin.',
      advanced: 'Accélérer progressivement sur les 90 dernières secondes pour optimiser sa VMA mesurée.'
    },
    commonErrors: [
      { error: 'Départ en sprint provoquant un effondrement après 90 secondes.', remediation: 'Fixer un temps de passage cible au premier plot de 100 m et l’annoncer à voix haute.' },
      { error: 'Crispation des épaules et bras croisés devant le buste.', remediation: 'Relâcher les mains et maintenir les coudes fléchis à 90° dans l’axe.' }
    ],
    evaluationAndSafety: 'Imposer 3 minutes de marche active après l’arrivée ; relever la distance exacte au mètre près pour calculer la VMA (Distance en km × 10).',
    diagram: {
      court: 'duree',
      caption: 'Piste ovale jalonnée tous les 25 m avec binômes coureur / observateur au centre',
      actors: [
        { x: 200, y: 24, role: 'cone', label: '0m' },
        { x: 340, y: 54, role: 'cone', label: '50m' },
        { x: 340, y: 146, role: 'cone', label: '100m' },
        { x: 200, y: 176, role: 'cone', label: '150m' },
        { x: 60, y: 146, role: 'cone', label: '175m' },
        { x: 110, y: 26, role: 'attacker', label: 'C1' },
        { x: 280, y: 26, role: 'attacker', label: 'C2' },
        { x: 200, y: 100, role: 'coach', label: 'OBS' }
      ],
      arrows: [
        { x1: 110, y1: 26, x2: 190, y2: 26, type: 'run' },
        { x1: 280, y1: 26, x2: 345, y2: 65, type: 'run' },
        { x1: 350, y1: 135, x2: 250, y2: 174, type: 'run' }
      ]
    }
  },
  {
    id: 'cd-02',
    chapterId: 'duree',
    number: 2,
    theme: 'Régularité d’allure & VMA',
    title: 'Contrat de passage au plot toutes les 15 secondes',
    objective: 'Construire des repères internes de vitesse en synchronisant foulée et signal sonore externe.',
    goal: 'Franchir exactement chaque plot de couleur au moment du coup de sifflet pendant 4 minutes.',
    executionAndConditions:
      'Boucle de 200 m équipée de 4 plots de couleurs distinctes espacés selon les groupes de niveau (couloirs concentriques de 35 m, 42 m et 50 m par quart de tour) et 1 sifflet central. Groupes homogènes de VMA (6 à 8 coureurs par couloir) qui ajustent leur vitesse pour atteindre la balise pile au signal toutes les 15 secondes.',
    instructions: [
      'Observer visuellement le prochain plot dès la sortie du précédent pour anticiper l’allure.',
      'Ajuster progressivement la longueur de foulée plutôt que freiner ou sprinter brutalement.'
    ],
    variables: {
      simplify: 'Doubler l’intervalle à 30 secondes entre deux grands repères espacés de 100 m.',
      complexify: 'Supprimer les coups de sifflet intermédiaires et n’annoncer le contrôle qu’au bout d’un tour complet.'
    },
    realizationCriteria: [
      'Amplitude constante d’un quart de tour à l’autre.',
      'Silence des appuis au sol traduisant un déroulé économique du pied.'
    ],
    successCriteria: [
      'Au moins 14 passages validés sur 16 à ± 1 mètre du plot au signal.',
      'Capacité à conserver le même couloir sans gêner les partenaires.'
    ],
    differentiation: {
      beginner: 'Couloir intérieur à 80 % VMA avec repère visuel permanent sur le meneur de groupe.',
      intermediate: 'Couloir médian à 90 % VMA en autonomie de régulation dans le peloton.',
      advanced: 'Couloir extérieur à 100 % VMA avec prise de relais en tête à chaque tour.'
    },
    commonErrors: [
      { error: 'Arriver 5 m avant le plot et ralentir en attendant le signal.', remediation: 'Raccourcir légèrement la fréquence de pas dès la mi-distance.' },
      { error: 'Courir en paquets serrés et marcher sur les talons.', remediation: 'Espacer les départs des groupes par quart de piste différent.' }
    ],
    evaluationAndSafety: 'Contrôler la précision des passages ; hydrater le groupe pendant les 2 minutes de récupération inter-blocs.',
    diagram: {
      court: 'duree',
      caption: 'Couloirs concentriques par VMA avec 4 plots de passage synchronisés au signal',
      zones: [
        { x: 185, y: 84, w: 30, h: 32, label: 'SON', tone: 'blue' }
      ],
      actors: [
        { x: 200, y: 22, role: 'cone', label: 'P1' },
        { x: 368, y: 100, role: 'cone', label: 'P2' },
        { x: 200, y: 178, role: 'cone', label: 'P3' },
        { x: 32, y: 100, role: 'cone', label: 'P4' },
        { x: 145, y: 28, role: 'attacker', label: 'G1' },
        { x: 145, y: 42, role: 'passer', label: 'G2' }
      ],
      arrows: [
        { x1: 155, y1: 28, x2: 200, y2: 24, type: 'run' },
        { x1: 200, y1: 24, x2: 356, y2: 92, type: 'run' },
        { x1: 155, y1: 42, x2: 338, y2: 96, type: 'run' }
      ]
    }
  },
  {
    id: 'cd-03',
    chapterId: 'duree',
    number: 3,
    theme: 'Régularité d’allure & VMA',
    title: 'Lièvre et peloton à allure calibrée',
    objective: 'Stabiliser une allure aérobie collective en prenant alternativement la responsabilité du rythme.',
    goal: 'Boucler 3 blocs de 3 minutes dans le temps exact fixé à ± 2 secondes.',
    executionAndConditions:
      'Piste de 200 m avec ligne de départ unique et tableau des temps de passage par groupe VMA, groupes de 4 à 5 coureurs munis d’un chronomètre au poignet pour le meneur. Le lièvre court en tête durant 200 m puis s’écarte à l’extérieur pour laisser le suivant prendre la direction du train.',
    instructions: [
      'Lorsque vous êtes lièvre, vérifiez le chrono au passage des 100 m pour ajuster sans à-coup.',
      'Dans le peloton, caléz votre respiration et vos pas sur le rythme du coureur de tête.'
    ],
    variables: {
      simplify: 'Limiter le rôle de lièvre aux élèves volontaires pendant que le groupe suit.',
      complexify: 'Retirer le chronomètre au dernier relais de 200 m pour tester l’allure internalisée.'
    },
    realizationCriteria: [
      'Transition fluide du lièvre vers la queue du peloton sans coupure de rythme.',
      'Alignement en file indienne à 1 mètre d’intervalle pour optimiser la trajectoire.'
    ],
    successCriteria: [
      'Temps de chaque 200 m compris dans une fourchette de ± 2 secondes du contrat.',
      'Cohésion complète du groupe à l’arrivée des 3 blocs.'
    ],
    differentiation: {
      beginner: 'Allure 80 % VMA avec tolérance de ± 4 secondes par tour.',
      intermediate: 'Allure 90 % VMA avec prise de relais alternée tous les 200 m.',
      advanced: 'Allure 95–100 % VMA avec accélération contrôlée sur le dernier bloc.'
    },
    commonErrors: [
      { error: 'Le nouveau lièvre accélère dès qu’il passe en tête.', remediation: 'Annoncer à voix haute le temps cible des 50 premiers mètres après relais.' },
      { error: 'Le peloton s’étire en ligne droite par manque de concentration.', remediation: 'Maintenir un contact visuel constant avec les épaules du meneur.' }
    ],
    evaluationAndSafety: 'Vérifier la récupération (90 s entre blocs) et noter la précision chronométrique de chaque lièvre.',
    diagram: {
      court: 'duree',
      caption: 'Relais de lièvre tous les 200 m : le meneur s’écarte à l’extérieur après passage de la ligne',
      actors: [
        { x: 240, y: 24, role: 'passer', label: 'L1' },
        { x: 215, y: 26, role: 'attacker', label: 'A2' },
        { x: 192, y: 26, role: 'attacker', label: 'A3' },
        { x: 168, y: 26, role: 'attacker', label: 'A4' },
        { x: 200, y: 18, role: 'cone', label: 'DEP' }
      ],
      arrows: [
        { x1: 240, y1: 24, x2: 268, y2: 14, type: 'pass' },
        { x1: 215, y1: 26, x2: 255, y2: 26, type: 'run' },
        { x1: 192, y1: 26, x2: 220, y2: 26, type: 'run' }
      ]
    }
  },
  {
    id: 'cd-04',
    chapterId: 'duree',
    number: 4,
    theme: 'Régularité d’allure & VMA',
    title: 'Défi de régularité en double boucle aveugle',
    objective: 'Développer l’auto-perception de l’effort sans dépendance permanente aux repères visuels ou sonores.',
    goal: 'Réaliser deux fois 400 m consécutifs avec un écart maximal de 2 secondes entre les deux boucles.',
    executionAndConditions:
      'Piste de 400 m (ou 2 tours de 200 m), 1 tableau d’affichage masqué pendant la course et binômes (1 coureur + 1 chronométreur fixe). Le coureur réalise un premier 400 m à allure choisie (85–95 % VMA), observe son chrono une seule fois puis tente de reproduire exactement le même temps sur le second 400 m sans aucune indication.',
    instructions: [
      'Mémoriser vos sensations de souffle et de cadence dès les 100 premiers mètres.',
      'Ne pas chercher à regarder la montre ou demander le temps durant le deuxième essai.'
    ],
    variables: {
      simplify: 'Donner un seul bip de repère intermédiaire à mi-distance (200 m).',
      complexify: 'Enchaîner trois 400 m en validant une tolérance stricte inférieure à 1,5 seconde.'
    },
    realizationCriteria: [
      'Cadence de bras constante sur les deux répétitions.',
      'Passage identique des virages sans élargir sa trajectoire.'
    ],
    successCriteria: [
      'Écart absolu entre le premier et le second 400 m ≤ 2 secondes.',
      'Allure réelle supérieure ou égale à 80 % de la VMA personnelle.'
    ],
    differentiation: {
      beginner: 'Épreuve sur 200 m + 200 m avec objectif d’écart inférieur à 3 secondes.',
      intermediate: 'Épreuve sur 400 m + 400 m avec contrat à ± 2 secondes.',
      advanced: 'Réaliser le second 400 m exactement 2 secondes plus vite que le premier (negative split).'
    },
    commonErrors: [
      { error: 'Partir trop vite sur le 2e essai par excès de confiance.', remediation: 'Imposer un départ calme les 50 premiers mètres pour retrouver sa fréquence respiratoire.' },
      { error: 'Ralentir exagérément dans les 100 derniers mètres.', remediation: 'Conserver la tonicité des bras jusqu’au franchissement de la ligne.' }
    ],
    evaluationAndSafety: 'Prévoir 2 minutes de récupération entre les deux boucles ; noter l’écart chronométrique sur la fiche binôme.',
    diagram: {
      court: 'duree',
      caption: 'Double boucle 400 m avec chronométreur fixe à la ligne et coureur en autonomie sensorielle',
      actors: [
        { x: 200, y: 24, role: 'attacker', label: 'C1' },
        { x: 200, y: 44, role: 'coach', label: 'CH' },
        { x: 354, y: 100, role: 'cone', label: '200m' },
        { x: 46, y: 100, role: 'cone', label: '300m' }
      ],
      arrows: [
        { x1: 206, y1: 24, x2: 344, y2: 75, type: 'run' },
        { x1: 350, y1: 120, x2: 210, y2: 175, type: 'run' },
        { x1: 190, y1: 175, x2: 50, y2: 120, type: 'run' },
        { x1: 50, y1: 80, x2: 194, y2: 24, type: 'run' }
      ]
    }
  },
  {
    id: 'cd-05',
    chapterId: 'duree',
    number: 5,
    theme: 'Régularité d’allure & VMA',
    title: 'Parcours en aller-retour à zones de vitesse progressives',
    objective: 'Distinguer concrètement et enchaîner trois registres d’allure (footing, seuil, VMA) dans une même séquence.',
    goal: 'Respecter les 3 zones d’allure successives sur 6 minutes continues sans jamais marcher.',
    executionAndConditions:
      'Ligne droite ou piste balisée divisée en 3 secteurs de 40 m chacun (Zone Verte 70 % VMA, Zone Ambre 85 % VMA, Zone Rouge 100 % VMA) avec cônes de couleur et sifflet. Groupes de 10 coureurs circulant en boucle rectangulaire de 240 m avec changement explicite de rythme à chaque porte de couleur.',
    instructions: [
      'À l’entrée de la zone ambre, allonger la foulée tout en gardant un visage décontracté.',
      'À la sortie de la zone rouge, reprendre aussitôt votre souffle en zone verte sans stopper.'
    ],
    variables: {
      simplify: 'Alterner uniquement deux allures (lente et moyenne) sur des secteurs de 30 m.',
      complexify: 'Passer à 4 paliers (75 %, 85 %, 95 %, 105 % VMA) chronométrés sur chaque secteur.'
    },
    realizationCriteria: [
      'Différence nette de fréquence et d’amplitude entre les 3 zones.',
      'Récupération respiratoire active maîtrisée dès l’entrée en zone verte.'
    ],
    successCriteria: [
      'Transition immédiate devant chaque plot de couleur sans temps de latence.',
      '6 minutes accomplies en continu avec maintien de la posture haute.'
    ],
    differentiation: {
      beginner: 'Zone rouge limitée à 25 m avec retour en zone verte prolongé.',
      intermediate: 'Enchaînement équilibré des 3 zones durant 6 minutes continues.',
      advanced: 'Zone rouge réalisée à 105 % VMA avec récupération active courte en zone ambre.'
    },
    commonErrors: [
      { error: 'Confondre 100 % VMA avec un sprint maximal sur la zone rouge.', remediation: 'Rappeler que l’allure VMA correspond à une vitesse soutenable environ 6 minutes.' },
      { error: 'S’arrêter net à la fin de la zone rouge.', remediation: 'Relâcher immédiatement les bras et trottiner en souplesse en zone verte.' }
    ],
    evaluationAndSafety: 'Observer la maîtrise des transitions ; vérifier le retour au calme par 2 minutes de marche et respiration profonde.',
    diagram: {
      court: 'duree',
      caption: 'Circuit en boucle à 3 secteurs de vitesse (Verte 70%, Ambre 85%, Rouge 100% VMA)',
      zones: [
        { x: 46, y: 18, w: 120, h: 24, label: 'VERT 70%', tone: 'emerald' },
        { x: 180, y: 18, w: 150, h: 24, label: 'AMBRE 85%', tone: 'amber' },
        { x: 200, y: 160, w: 150, h: 24, label: 'ROUGE 100%', tone: 'rose' }
      ],
      actors: [
        { x: 64, y: 30, role: 'attacker', label: 'A1' },
        { x: 225, y: 30, role: 'attacker', label: 'A2' },
        { x: 260, y: 172, role: 'passer', label: 'A3' }
      ],
      arrows: [
        { x1: 74, y1: 30, x2: 170, y2: 30, type: 'run' },
        { x1: 235, y1: 30, x2: 344, y2: 50, type: 'run' },
        { x1: 344, y1: 145, x2: 210, y2: 172, type: 'shot' }
      ]
    }
  },
  {
    id: 'cd-06',
    chapterId: 'duree',
    number: 6,
    theme: 'Fractionné court & intermittent',
    title: 'Intermittent 30"-30" par couloirs de VMA',
    objective: 'Solliciter la puissance maximale aérobie (PMA) grâce à des efforts intermittents calibrés.',
    goal: 'Couvrir exactement la distance assignée à son groupe lors de 8 répétitions de 30 secondes.',
    executionAndConditions:
      'Ligne droite de 100 m (ou demi-piste) organisée en 5 couloirs par niveau VMA (repères à 75 m, 85 m, 95 m, 105 m, 115 m) avec coupelles de couleur et chronomètre sonore. Pendant 30 s, chaque élève court jusqu’à son plot cible, puis trottine ou marche 30 s avant de repartir en sens inverse.',
    instructions: [
      'Rechercher une allure fluide dès les premières secondes pour arriver au plot pile au bip.',
      'Utiliser les 30 secondes passives pour respirer profondément par le nez et la bouche.'
    ],
    variables: {
      simplify: 'Réduire à 6 répétitions à 95 % VMA ou allonger la récupération à 45 secondes.',
      complexify: 'Passer à 2 séries de 8 × 30"-30" à 105 % VMA avec récupération active trottinée.'
    },
    realizationCriteria: [
      'Arrivée précise dans la zone cible (± 2 m) sur l’ensemble des répétitions.',
      'Reprise dynamique sans lourdeur sur les derniers passages.'
    ],
    successCriteria: [
      'Au moins 7 passages sur 8 validés dans la zone cible.',
      'Aucune baisse supérieure à 5 mètres entre la 1re et la 8e répétition.'
    ],
    differentiation: {
      beginner: 'Plot réglé à 95 % VMA sur 2 séries de 5 × 30"-30".',
      intermediate: 'Plot réglé à 100 % VMA sur 8 × 30"-30" en récupération semi-active.',
      advanced: 'Plot réglé à 105 % VMA avec retour trottiné de 30 m pendant les 30 s de récupération.'
    },
    commonErrors: [
      { error: 'Arriver 5 secondes en avance au plot dès les 2 premiers passages.', remediation: 'Réguler le départ pour passer à mi-distance exactement à 15 secondes.' },
      { error: 'S’asseoir au sol pendant les 30 secondes de pause.', remediation: 'Rester debout, mains libres ou derrière la tête pour faciliter la ventilation.' }
    ],
    evaluationAndSafety: 'Respecter 3 minutes de pause complète entre 2 séries ; surveiller les signes d’essoufflement excessif.',
    diagram: {
      court: 'vitesse',
      caption: '5 couloirs parallèles de 30"-30" avec plots de distance cible calibrés selon la VMA',
      actors: [
        { x: 48, y: 35, role: 'attacker', label: 'V1' },
        { x: 48, y: 61, role: 'attacker', label: 'V2' },
        { x: 48, y: 87, role: 'attacker', label: 'V3' },
        { x: 48, y: 113, role: 'attacker', label: 'V4' },
        { x: 48, y: 139, role: 'attacker', label: 'V5' },
        { x: 250, y: 35, role: 'cone', label: '75m' },
        { x: 280, y: 61, role: 'cone', label: '85m' },
        { x: 310, y: 87, role: 'cone', label: '95m' },
        { x: 335, y: 113, role: 'cone', label: '105m' },
        { x: 360, y: 139, role: 'cone', label: '115m' }
      ],
      arrows: [
        { x1: 58, y1: 35, x2: 242, y2: 35, type: 'run' },
        { x1: 58, y1: 87, x2: 302, y2: 87, type: 'run' },
        { x1: 58, y1: 139, x2: 352, y2: 139, type: 'run' }
      ]
    }
  },
  {
    id: 'cd-07',
    chapterId: 'duree',
    number: 7,
    theme: 'Fractionné court & intermittent',
    title: 'Navettes intermittentes 15"-15" avec relance',
    objective: 'Développer la capacité de relance aérobie après freinage et changement de direction à haute intensité.',
    goal: 'Enchaîner 10 allers-retours de 15 secondes sans dégradation du pied d’appui aux demi-tours.',
    executionAndConditions:
      'Couloirs parallèles de 45 à 60 m sur plateau sportif balisés par des coupelles tous les 5 m et chronomètre sonore. En binômes de même VMA, chaque coureur réalise 15 s d’effort jusqu’à son plot puis 15 s de récupération sur place avant de repartir en sens inverse.',
    instructions: [
      'Baisser légèrement le centre de gravité sur les 2 derniers mètres avant le plot.',
      'Répartir l’effort sur les 15 secondes pour atteindre la marque exactement au bip.'
    ],
    variables: {
      simplify: 'Supprimer le demi-tour dans les 15 s en proposant une ligne droite unique aller.',
      complexify: 'Inclure un aller-retour obligatoire en 15 s (ex. 2 × 28 m) exigeant une relance explosive.'
    },
    realizationCriteria: [
      'Freinage progressif en appuis courts devant le plot.',
      'Reprise de course rapide dans l’axe sans pivot brutal sur les chevilles.'
    ],
    successCriteria: [
      '10 répétitions accomplies à 100–105 % VMA.',
      'Amplitude constante d’aller-retour sur les deux séries de 5 minutes.'
    ],
    differentiation: {
      beginner: 'Distance à 95 % VMA sur une série de 8 × 15"-15".',
      intermediate: 'Distance à 105 % VMA sur 2 × (8 × 15"-15") avec 2 min de pause.',
      advanced: 'Distance à 110 % VMA avec demi-tour obligatoire à mi-temps.'
    },
    commonErrors: [
      { error: 'Pivoter à pleine vitesse sur sol glissant.', remediation: 'Vérifier l’adhérence du sol et exiger des petits pas de freinage.' },
      { error: 'Courir trop vite au début et manquer le plot sur les 3 derniers passages.', remediation: 'Calibrer la cadence dès le premier trajet au signal de mi-parcours.' }
    ],
    evaluationAndSafety: 'Espacer les couloirs de 2 m minimum ; nettoyer le plateau de tout gravier avant les demi-tours.',
    diagram: {
      court: 'vitesse',
      caption: 'Navettes 15"-15" en binômes homogènes avec balises tous les 5 m',
      actors: [
        { x: 48, y: 48, role: 'attacker', label: 'A1' },
        { x: 48, y: 100, role: 'attacker', label: 'A2' },
        { x: 48, y: 152, role: 'attacker', label: 'A3' },
        { x: 260, y: 48, role: 'cone', label: '45m' },
        { x: 295, y: 100, role: 'cone', label: '52m' },
        { x: 330, y: 152, role: 'cone', label: '60m' }
      ],
      arrows: [
        { x1: 58, y1: 48, x2: 252, y2: 48, type: 'run' },
        { x1: 252, y1: 56, x2: 58, y2: 56, type: 'pass' },
        { x1: 58, y1: 100, x2: 287, y2: 100, type: 'run' }
      ]
    }
  },
  {
    id: 'cd-08',
    chapterId: 'duree',
    number: 8,
    theme: 'Fractionné court & intermittent',
    title: 'Pyramide d’intermittent 100m – 200m – 300m – 200m – 100m',
    objective: 'Adapter instantanément sa vitesse de course et sa foulée à des distances croissantes puis décroissantes.',
    goal: 'Respecter l’allure cible (100–105 % VMA) sur chaque étage de la pyramide avec un écart de temps nul.',
    executionAndConditions:
      'Piste ovale de 400 m (ou 200 m) marquée aux lignes 100 m, 200 m et 300 m, fiches de temps individuels affichées au départ et groupes de 5 élèves de VMA voisine. Récupération égale au temps de course (1:1) en marche active entre chaque étage.',
    instructions: [
      'Consulter votre temps cible avant le départ de chaque étage de la pyramide.',
      'Sur le 300 m, placer un rythme économique dès les 100 premiers mètres pour ne pas faiblir.'
    ],
    variables: {
      simplify: 'Limiter la pyramide à 100 m – 200 m – 100 m avec récupération de 90 secondes.',
      complexify: 'Maintenir une récupération réduite (ratio 1:0,5) tout en accélérant sur les 2 derniers paliers.'
    },
    realizationCriteria: [
      'Régularité au 100 m sur tous les paliers (pas de départ en sprint sur le 300 m).',
      'Foulée déliée et haute sur le retour descendant (200 m et 100 m).'
    ],
    successCriteria: [
      'Tous les chronos réalisés à ± 2 secondes du temps de contrat VMA.',
      'Aucune marche pendant les phases de course.'
    ],
    differentiation: {
      beginner: 'Allure 95 % VMA avec récupération égale à 1,5 × le temps de course.',
      intermediate: 'Allure 100 % VMA avec ratio effort/récupération 1:1.',
      advanced: 'Allure 105 % VMA sur montants et 110 % VMA sur descendants.'
    },
    commonErrors: [
      { error: 'Partir sur le 300 m à la vitesse du 100 m.', remediation: 'Annoncer le temps de passage aux premiers 100 m du 300 m.' },
      { error: 'Refroidissement musculaire durant la récupération.', remediation: 'Effectuer un trot lent ou de la marche dynamique sans rester immobile.' }
    ],
    evaluationAndSafety: 'Contrôler chaque temps à l’arrivée par le binôme observateur ; vérifier l’hydratation à mi-pyramide.',
    diagram: {
      court: 'duree',
      caption: 'Pyramide 100m–200m–300m–200m–100m sur piste avec repères chronométriques',
      actors: [
        { x: 200, y: 22, role: 'cone', label: 'DEP' },
        { x: 356, y: 100, role: 'cone', label: '100m' },
        { x: 200, y: 178, role: 'cone', label: '200m' },
        { x: 44, y: 100, role: 'cone', label: '300m' },
        { x: 220, y: 28, role: 'attacker', label: 'G1' },
        { x: 200, y: 50, role: 'coach', label: 'OBS' }
      ],
      arrows: [
        { x1: 228, y1: 28, x2: 350, y2: 88, type: 'run' },
        { x1: 350, y1: 112, x2: 210, y2: 174, type: 'run' },
        { x1: 190, y1: 174, x2: 52, y2: 112, type: 'run' }
      ]
    }
  },
  {
    id: 'cd-09',
    chapterId: 'duree',
    number: 9,
    theme: 'Fractionné court & intermittent',
    title: 'Relais intermittent en duo sur boucle courte (150m / 150m)',
    objective: 'Utiliser l’émulation du binôme pour soutenir un effort intermittent à haute vitesse aérobie.',
    goal: 'Compléter 10 tours cumulés par équipe en conservant des temps individuels constants.',
    executionAndConditions:
      'Boucle ovale de 150 m avec une zone de passage de témoin de 10 m et deux plots. Classe organisée en binômes de niveau équivalent : le coureur A parcourt 150 m à 105 % VMA pendant que le coureur B récupère activement en zone de départ, puis passe la main ou le témoin pour inverser les rôles (5 passages chacun).',
    instructions: [
      'Encourager votre partenaire pendant votre récupération tout en marchant lentement.',
      'Transmettre le témoin à pleine fluidité dans la zone sans arrêt brutal.'
    ],
    variables: {
      simplify: 'Réduire la boucle à 100 m pour porter le ratio de récupération au-dessus de 25 secondes.',
      complexify: 'Imposer un contrat temps équipe sur les 10 tours cumulés (tolérance ± 5 s).'
    },
    realizationCriteria: [
      'Rythme soutenu identique entre le 1er et le 5e relais individuel.',
      'Position d’attente active prête à démarrer dans l’axe du couloir.'
    ],
    successCriteria: [
      'Écart maximal inférieur à 2 secondes entre le relais le plus rapide et le plus lent.',
      '10 relais validés proprement dans la zone de transmission.'
    ],
    differentiation: {
      beginner: '4 relais de 120 m par élève à 95–100 % VMA.',
      intermediate: '5 relais de 150 m par élève à 105 % VMA.',
      advanced: '6 relais de 200 m par élève à 105–110 % VMA.'
    },
    commonErrors: [
      { error: 'Le receveur démarre trop tôt et sort de la zone avant de recevoir.', remediation: 'Attendre l’entrée du donneur dans la zone matérialisée par les cônes jaunes.' },
      { error: 'Temps de récupération trop court pour les plus rapides, trop long pour les plus lents.', remediation: 'Former des binômes homogènes en VMA (écart ≤ 1 km/h).' }
    ],
    evaluationAndSafety: 'Interdire le croisement dans la zone de transmission ; retour au calme en duo pendant 2 minutes.',
    diagram: {
      court: 'duree',
      caption: 'Relais alterné en duo sur boucle 150 m avec zone de passage de 10 m',
      zones: [
        { x: 170, y: 14, w: 60, h: 24, label: 'ZONE 10m', tone: 'amber' }
      ],
      actors: [
        { x: 180, y: 26, role: 'attacker', label: 'A' },
        { x: 215, y: 26, role: 'passer', label: 'B' },
        { x: 200, y: 176, role: 'cone', label: '75m' }
      ],
      arrows: [
        { x1: 188, y1: 26, x2: 208, y2: 26, type: 'pass' },
        { x1: 224, y1: 26, x2: 348, y2: 88, type: 'run' },
        { x1: 52, y1: 100, x2: 170, y2: 28, type: 'run' }
      ]
    }
  },
  {
    id: 'cd-10',
    chapterId: 'duree',
    number: 10,
    theme: 'Fractionné court & intermittent',
    title: 'Intermittent varié 45"-15" avec récupération active',
    objective: 'Maintenir un haut pourcentage de consommation d’oxygène en enchaînant des temps d’effort prolongés et des micro-pauses.',
    goal: 'Tenir 6 minutes d’effort intermittent 45"-15" à 95 % VMA sans rupture technique.',
    executionAndConditions:
      'Piste de 200 m jalonnée par des plots tous les 25 m, sifflet et groupes VMA placés à des repères distincts. Pendant 45 secondes, chaque coureur parcourt la piste à 95 % VMA, puis trottine librement vers l’avant pendant 15 secondes au signal sonore avant de ré-accélérer au bip suivant.',
    instructions: [
      'Ne pas s’arrêter pendant les 15 secondes : conserver une foulée très souple de trot.',
      'Rechercher un gain de relâchement sur les épaules dès la phase active.'
    ],
    variables: {
      simplify: 'Passer à un ratio 30"-30" ou réduire le bloc à 4 minutes.',
      complexify: 'Enchaîner 2 blocs de 6 minutes séparés par 3 minutes de marche active.'
    },
    realizationCriteria: [
      'Transitions nettes entre trot léger (15 s) et allure VMA (45 s).',
      'Alignement postural préservé malgré l’accumulation de fatigue.'
    ],
    successCriteria: [
      'Maintien de la distance cible sur les 6 phases de 45 secondes.',
      'Absence de marche pendant les 15 secondes de récupération.'
    ],
    differentiation: {
      beginner: 'Allure cible fixée à 90 % VMA pendant 4 cycles.',
      intermediate: 'Allure cible fixée à 95 % VMA pendant 6 cycles.',
      advanced: 'Allure cible fixée à 100 % VMA sur 8 cycles continus.'
    },
    commonErrors: [
      { error: 'Marche passive pendant les 15 secondes rendant la relance difficile.', remediation: 'Conserver un petit rebond trottiné sur place ou en avancée lente.' },
      { error: 'Apnée sur les 10 dernières secondes des blocs de 45".', remediation: 'Forcer une expiration longue et audible tous les 3 appuis.' }
    ],
    evaluationAndSafety: 'Bien s’hydrater après le bloc ; valider la régularité de distance couverte entre la 1re et la 6e séquence.',
    diagram: {
      court: 'duree',
      caption: 'Enchaînement continu 45" allure VMA / 15" trot léger autour de la piste',
      actors: [
        { x: 140, y: 24, role: 'attacker', label: 'G1' },
        { x: 300, y: 42, role: 'passer', label: 'G2' },
        { x: 250, y: 174, role: 'attacker', label: 'G3' },
        { x: 200, y: 100, role: 'coach', label: 'CHRONO' }
      ],
      arrows: [
        { x1: 150, y1: 24, x2: 290, y2: 38, type: 'run' },
        { x1: 310, y1: 48, x2: 360, y2: 100, type: 'pass' },
        { x1: 240, y1: 174, x2: 80, y2: 156, type: 'run' }
      ]
    }
  },
  {
    id: 'cd-11',
    chapterId: 'duree',
    number: 11,
    theme: 'Gestion de l’effort & Respiration',
    title: 'Synchronisation respiration-foulée (rythme 3-3 / 2-2)',
    objective: 'Prendre conscience de son rythme ventilatoire pour retarder l’apparition des points de côté et optimiser l’endurance.',
    goal: 'Courir 5 minutes à allure soutenue en maintenant un cycle respiratoire volontaire et régulier.',
    executionAndConditions:
      'Boucle herbeuse ou piste de 200 m sans contrainte de chronomètre affiché, groupe de 12 à 15 coureurs espacés de 3 m pour entendre leur propre respiration. Les 2 premières minutes s’effectuent en rythme 3-3 (3 appuis d’inspiration, 3 appuis d’expiration) à allure modérée, puis 3 minutes en 2-2 à 85–90 % VMA.',
    instructions: [
      'Expirer activement et complètement pour vider les poumons plutôt que forcer l’inspiration.',
      'Respirer simultanément par la bouche et le nez lorsque l’allure augmente.'
    ],
    variables: {
      simplify: 'Travailler d’abord sur 2 minutes en 3-3 à faible allure (70 % VMA).',
      complexify: 'Alterner toutes les minutes entre 2-2 (85 % VMA) et 2-1 sur accélération (95 % VMA).'
    },
    realizationCriteria: [
      'Absence de halètement saccadé ou d’élévation excessive des épaules.',
      'Ventilation abdominale fluide alignée sur la cadence des appuis.'
    ],
    successCriteria: [
      'Validation des 5 minutes sans arrêt ni point de côté.',
      'Capacité à nommer le cycle utilisé (3-3 ou 2-2) en cours d’effort.'
    ],
    differentiation: {
      beginner: 'Respiration 3-3 maintenue sur 4 minutes à allure confortable.',
      intermediate: 'Transition fluide 3-3 vers 2-2 sur 5 minutes.',
      advanced: 'Gestion 2-2 puis 2-1 sur un dernier tour à 95–100 % VMA.'
    },
    commonErrors: [
      { error: 'Blocage respiratoire ou respiration purement thoracique haute.', remediation: 'Relâcher le ventre et souffler franchement sur deux appuis successifs.' },
      { error: 'Perte de la coordination foulée-souffle lors des virages.', remediation: 'Compter mentalement "1-2 inspire, 1-2 expire" durant la courbe.' }
    ],
    evaluationAndSafety: 'Apprendre à gérer un éventuel point de côté (ralentir légèrement, expirer à fond en rentrant le ventre) ; bilan verbal des sensations.',
    diagram: {
      court: 'duree',
      caption: 'Course en file espacée de 3 m dédiée à la synchronisation souffle / appuis (3-3 et 2-2)',
      actors: [
        { x: 100, y: 36, role: 'attacker', label: '1' },
        { x: 145, y: 28, role: 'attacker', label: '2' },
        { x: 195, y: 26, role: 'attacker', label: '3' },
        { x: 245, y: 28, role: 'attacker', label: '4' },
        { x: 295, y: 36, role: 'attacker', label: '5' }
      ],
      arrows: [
        { x1: 305, y1: 40, x2: 356, y2: 88, type: 'run' },
        { x1: 255, y1: 28, x2: 285, y2: 34, type: 'run' }
      ]
    }
  },
  {
    id: 'cd-12',
    chapterId: 'duree',
    number: 12,
    theme: 'Gestion de l’effort & Respiration',
    title: 'Posture économique et alignement du bassin sur 3 × 3 minutes',
    objective: 'Réduire le coût énergétique de la course en supprimant les mouvements parasites (tassement, oscillations).',
    goal: 'Maintenir un alignement vertical grand (fil invisible au sommet du crâne) sur trois séquences de 3 minutes.',
    executionAndConditions:
      'Piste de 200 m comportant deux zones d’observation technique filmées ou évaluées par les pairs sur les deux lignes droites opposées, binômes coureur / observateur. Chaque coureur effectue 3 × 3 min à 85 % VMA avec un focus unique par bloc : 1) regard horizontal loin devant, 2) épaules basses et bras dans l’axe, 3) rebond haut sous le bassin.',
    instructions: [
      'Imaginer qu’un fil vous tire doucement vers le haut par le sommet du crâne.',
      'Poser le pied sous votre centre de gravité plutôt que loin devant le genou.'
    ],
    variables: {
      simplify: 'Observer un seul critère postural sur 2 × 2 minutes à allure modérée.',
      complexify: 'Maintenir l’alignement postural à 95 % VMA sous fatigue sur le 3e bloc.'
    },
    realizationCriteria: [
      'Regard porté à 15–20 m devant soi sans baisser le menton.',
      'Absence de rotation excessive des épaules ou d’affaissement du bassin.'
    ],
    successCriteria: [
      'Validation des 3 critères sur les deux lignes droites par le binôme observateur.',
      'Conservation de la vitesse de croisière sur les 3 blocs.'
    ],
    differentiation: {
      beginner: 'Allure 80 % VMA avec rappel visuel par un plot cible placé au bout de la ligne droite.',
      intermediate: 'Allure 85–90 % VMA avec correction immédiate sur retour du binôme.',
      advanced: 'Maintien de la foulée économique sur 95 % VMA même dans le dernier tour.'
    },
    commonErrors: [
      { error: 'Attaque du sol talon en avant avec jambe tendue (freinage).', remediation: 'Chercher à griffer le sol sous la hanche avec une cadence plus vive.' },
      { error: 'Buste penché vers l’arrière en fin d’effort.', remediation: 'Garder une légère inclinaison globale en avant depuis les chevilles.' }
    ],
    evaluationAndSafety: 'Le binôme coche la fiche d’observation posturale ; 90 s de récupération marchée entre les blocs.',
    diagram: {
      court: 'duree',
      caption: 'Deux zones d’observation posturale sur lignes droites opposées en binômes',
      zones: [
        { x: 130, y: 14, w: 140, h: 24, label: 'OBS POSTURE A', tone: 'blue' },
        { x: 130, y: 162, w: 140, h: 24, label: 'OBS POSTURE B', tone: 'blue' }
      ],
      actors: [
        { x: 150, y: 26, role: 'attacker', label: 'C1' },
        { x: 195, y: 44, role: 'coach', label: 'O1' },
        { x: 240, y: 174, role: 'attacker', label: 'C2' },
        { x: 200, y: 156, role: 'coach', label: 'O2' }
      ],
      arrows: [
        { x1: 160, y1: 26, x2: 265, y2: 26, type: 'run' },
        { x1: 230, y1: 174, x2: 135, y2: 174, type: 'run' }
      ]
    }
  },
  {
    id: 'cd-13',
    chapterId: 'duree',
    number: 13,
    theme: 'Gestion de l’effort & Respiration',
    title: 'Course à l’échelle de perception d’effort (RPE 1 à 10)',
    objective: 'Apprendre à corréler les signaux physiologiques internes (pouls, souffle, jambes) à une échelle d’intensité.',
    goal: 'Adapter précisément son allure aux consignes RPE 4, RPE 6 et RPE 8 annoncées sans connaître le chrono.',
    executionAndConditions:
      'Parcours en boucle de 200 m sans affichage chronométrique pour les coureurs, affiche grand format de l’échelle RPE (1–10) au centre et binômes. Le meneur de séance annonce des paliers de 90 secondes (RPE 4 footing aisé, RPE 6 soutenu confortable, RPE 8 difficile contrôlé) ; à l’issue, chacun note son ressenti face au chrono réel pris par le binôme.',
    instructions: [
      'À RPE 4, vous devez pouvoir prononcer une phrase complète sans haleter.',
      'À RPE 8, l’effort devient exigeant mais reste maîtrisé sans crispation.'
    ],
    variables: {
      simplify: 'Utiliser uniquement 3 paliers simples : Vert (parler facilement), Orange (mots courts), Rouge (impossible de parler).',
      complexify: 'Atteindre exactement la vitesse correspondant à son RPE cible avec prise de pouls carotidien/radial à l’arrivée.'
    },
    realizationCriteria: [
      'Augmentation mesurable et progressive de la vitesse à chaque palier RPE.',
      'Absence de dérive cardiaque ou ventilatoire brutale.'
    ],
    successCriteria: [
      'Écart positif net de vitesse entre RPE 4, RPE 6 et RPE 8.',
      'Estimation personnelle cohérente avec la vitesse réelle mesurée.'
    ],
    differentiation: {
      beginner: 'Séquences de 60 s par palier avec récupération de 60 s.',
      intermediate: 'Enchaînement continu de 90 s par palier sur 4 min 30.',
      advanced: 'Double montée et descente RPE (4 → 6 → 8 → 6 → 4) sur 7 min 30.'
    },
    commonErrors: [
      { error: 'Partir déjà à RPE 7 dès la consigne RPE 4.', remediation: 'Tester la capacité à parler à voix haute durant les 20 premières secondes.' },
      { error: 'Confusion entre fatigue musculaire locale et intensité cardio.', remediation: 'Croiser l’observation de la fréquence respiratoire et du ressenti global.' }
    ],
    evaluationAndSafety: 'Vérifier le retour progressif au calme à RPE 3 ; comparer les chronos et les sensations sur fiche.',
    diagram: {
      court: 'duree',
      caption: 'Boucle continue pilotée par l’échelle RPE affichée au centre du plateau',
      zones: [
        { x: 150, y: 74, w: 100, h: 52, label: 'ÉCHELLE RPE 1-10', tone: 'amber' }
      ],
      actors: [
        { x: 90, y: 36, role: 'attacker', label: 'A1' },
        { x: 310, y: 36, role: 'attacker', label: 'A2' },
        { x: 310, y: 164, role: 'passer', label: 'A3' },
        { x: 90, y: 164, role: 'passer', label: 'A4' }
      ],
      arrows: [
        { x1: 100, y1: 32, x2: 295, y2: 32, type: 'run' },
        { x1: 318, y1: 44, x2: 356, y2: 100, type: 'run' },
        { x1: 300, y1: 166, x2: 105, y2: 166, type: 'run' }
      ]
    }
  },
  {
    id: 'cd-14',
    chapterId: 'duree',
    number: 14,
    theme: 'Gestion de l’effort & Respiration',
    title: 'Parcours en terrain varié (Fartlek ludique par ateliers)',
    objective: 'Maintenir une continuité de course prolongée tout en absorbant des variations d’allure et d’appuis.',
    goal: 'Boucler 8 minutes de course continue sur le circuit Fartlek en respectant chaque zone d’action.',
    executionAndConditions:
      'Plateau complet ou terrain extérieur de 300 m comportant 4 zones distinctes balisées par des plots et lattes (Zone A : accélération 30 m ; Zone B : foulées bondissantes/appuis sur lattes ; Zone C : trot souple de récupération ; Zone D : relance en virage). Classe répartie par groupes de 4 partant toutes les 20 secondes.',
    instructions: [
      'Adapter l’allure sans jamais marcher entre les zones techniques.',
      'Profiter de la zone C pour allonger l’expiration et relâcher les bras.'
    ],
    variables: {
      simplify: 'Supprimer les appuis techniques (lattes) et réduire le bloc à 6 minutes.',
      complexify: 'Doubler la longueur des accélérations en zone A et imposer un rythme de peloton.'
    },
    realizationCriteria: [
      'Continuité motrice fluide lors des passages d’une zone à l’autre.',
      'Appuis actifs sur la zone de lattes sans tassement du buste.'
    ],
    successCriteria: [
      '8 minutes complètes sans aucun temps d’arrêt ou de marche.',
      'Conservation d’une respiration régulière à la sortie de chaque bloc.'
    ],
    differentiation: {
      beginner: 'Zones d’accélération à 85 % VMA et récupérations longues en zone C.',
      intermediate: 'Zones d’accélération à 95 % VMA sur 8 minutes continues.',
      advanced: 'Zones d’accélération à 105 % VMA sur 10 minutes avec challenge de nombre de tours.'
    },
    commonErrors: [
      { error: 'S’arrêter devant les lattes pour choisir son pied d’appel.', remediation: 'Espacer les lattes régulièrement et garder le regard vers la sortie.' },
      { error: 'Rester à allure lente même dans la zone d’accélération.', remediation: 'Déclencher un changement net d’amplitude des bras devant le plot rouge.' }
    ],
    evaluationAndSafety: 'Stabiliser les lattes au sol (antidérapantes) ; terminer par 2 minutes de marche et respiration.',
    diagram: {
      court: 'duree',
      caption: 'Boucle Fartlek 4 zones : Accélération, Appuis lattes, Récupération active, Virage relancé',
      zones: [
        { x: 60, y: 16, w: 120, h: 24, label: 'A: ACCEL 30m', tone: 'rose' },
        { x: 220, y: 16, w: 110, h: 24, label: 'B: LATTES', tone: 'amber' },
        { x: 180, y: 160, w: 140, h: 24, label: 'C: RÉCUP TROTT', tone: 'emerald' }
      ],
      actors: [
        { x: 48, y: 36, role: 'attacker', label: 'E1' },
        { x: 235, y: 28, role: 'hurdle' },
        { x: 255, y: 28, role: 'hurdle' },
        { x: 275, y: 28, role: 'hurdle' },
        { x: 240, y: 172, role: 'passer', label: 'E2' }
      ],
      arrows: [
        { x1: 58, y1: 30, x2: 172, y2: 28, type: 'shot' },
        { x1: 184, y1: 28, x2: 334, y2: 34, type: 'run' },
        { x1: 348, y1: 146, x2: 190, y2: 172, type: 'pass' }
      ]
    }
  },
  {
    id: 'cd-15',
    chapterId: 'duree',
    number: 15,
    theme: 'Gestion de l’effort & Respiration',
    title: 'Récupération active et contrôle de la fréquence cardiaque',
    objective: 'Mesurer concrètement la récupération cardiaque et adopter les bons comportements post-effort.',
    goal: 'Abaisser sa fréquence cardiaque de plus de 25 battements/minute durant la minute de récupération active.',
    executionAndConditions:
      'Piste de 200 m avec chronomètre géant visible, fiches de relevé cardiaque et binômes. Chaque élève effectue un 400 m soutenu (95–100 % VMA), prend son pouls sur 15 secondes à l’arrivée (FC0), marche activement en respirant profondément pendant 60 secondes puis reprend son pouls (FC1).',
    instructions: [
      'Poser deux doigts (index et majeur) sur l’artère radiale ou carotide sans appuyer fort.',
      'Pendant la minute post-effort, garder le buste droit et allonger l’expiration pour ralentir le cœur.'
    ],
    variables: {
      simplify: 'Mesurer le pouls sur 10 secondes et multiplier par 6 avec l’aide du partenaire.',
      complexify: 'Comparer deux modes de récupération (statique assis vs marche ventilatoire active) sur deux répétitions.'
    },
    realizationCriteria: [
      'Prise de pouls immédiate en moins de 5 secondes après la ligne.',
      'Marche relâchée sans mains sur les genoux ni buste cassé.'
    ],
    successCriteria: [
      'Calcul exact de FC0 et FC1 reporté sur la fiche.',
      'Baisse d’au moins 25 bpm en 60 secondes grâce à la ventilation active.'
    ],
    differentiation: {
      beginner: 'Effort calibré sur 200 m à 90 % VMA pour s’exercer à la prise de pouls.',
      intermediate: 'Effort calibré sur 400 m à 95–100 % VMA avec comparaison FC0/FC1.',
      advanced: 'Analyse de l’indice de récupération sur 3 blocs successifs de 400 m.'
    },
    commonErrors: [
      { error: 'Utiliser le pouce pour prendre son pouls (pouls parasite).', remediation: 'Placer systématiquement la pulpe de l’index et du majeur.' },
      { error: 'S’arrêter brutalement juste après la ligne d’arrivée.', remediation: 'Continuer à trottiner puis marcher lentement dès la fin de la prise FC0.' }
    ],
    evaluationAndSafety: 'Vérifier l’absence de malaise ou vertige ; favoriser une récupération active systématique après chaque course intense.',
    diagram: {
      court: 'duree',
      caption: 'Arrivée 400 m → prise de pouls FC0 → couloir de marche ventilatoire active → FC1',
      zones: [
        { x: 220, y: 12, w: 120, h: 28, label: 'ZONE MARCHE & FC1', tone: 'emerald' }
      ],
      actors: [
        { x: 185, y: 26, role: 'attacker', label: 'C1' },
        { x: 205, y: 26, role: 'cone', label: 'ARR' },
        { x: 205, y: 48, role: 'coach', label: 'BIN' }
      ],
      arrows: [
        { x1: 110, y1: 28, x2: 196, y2: 26, type: 'shot' },
        { x1: 214, y1: 26, x2: 330, y2: 26, type: 'pass' }
      ]
    }
  },
  {
    id: 'cd-16',
    chapterId: 'duree',
    number: 16,
    theme: 'Tactique de course 600m/1000m',
    title: 'Construction du projet de course par temps de passage',
    objective: 'Planifier et exécuter une stratégie d’allure réaliste sur 600 m ou 1000 m en évitant l’effondrement.',
    goal: 'Courir la distance de référence selon un tableau de temps intermédiaires défini avant le départ.',
    executionAndConditions:
      'Piste de 200 m (3 tours = 600 m ; 5 tours = 1000 m) avec chronométreur annonçant chaque passage de 200 m à haute voix et binôme coach posté à mi-tour. Avant le départ, chaque coureur inscrit son contrat temps par tour sur fiche (calculé à 95–102 % VMA) puis réalise l’épreuve.',
    instructions: [
      'Ne pas suivre aveuglément les camarades plus rapides durant les 150 premiers mètres.',
      'Écouter le temps annoncé au premier 200 m et ajuster légèrement dès le second tour.'
    ],
    variables: {
      simplify: 'Annoncer directement « Trop vite / Parfait / Trop lent » au passage de chaque 100 m.',
      complexify: 'Supprimer les annonces vocales au 3e tour pour tester l’autonomie de gestion.'
    },
    realizationCriteria: [
      'Respect à ± 2 secondes du temps prévu au 1er et au 2e passage de 200 m.',
      'Absence de décélération brutale dans l’avant-dernier tour.'
    ],
    successCriteria: [
      'Écart inférieur à 5 secondes entre le contrat total annoncé et le chrono final.',
      'Validation d’un projet de course réaliste (≥ 90 % VMA).'
    ],
    differentiation: {
      beginner: 'Distance 600 m avec objectif 90–95 % VMA et coach verbal tous les 100 m.',
      intermediate: 'Distance 600 m ou 1000 m à 95–100 % VMA avec annonce aux 200 m.',
      advanced: 'Distance 1000 m à 100–105 % VMA avec accélération sur les 200 derniers mètres.'
    },
    commonErrors: [
      { error: 'Contrat trop ambitieux (120 % VMA) menant à l’échec dès le 2e tour.', remediation: 'Calculer obligatoirement le tableau avec l’enseignant à partir de la VMA testée.' },
      { error: 'Oublier de relancer l’allure dans le 3e et 4e tour (relâchement psychologique).', remediation: 'Se fixer un repère visuel de relance dans chaque virage opposé.' }
    ],
    evaluationAndSafety: 'Récupération marchée de 3 minutes après la course ; analyse immédiate des temps intermédiaires avec le binôme.',
    diagram: {
      court: 'duree',
      caption: 'Épreuve 600 m / 1000 m avec annonce des temps aux 200 m et coach au 100 m',
      actors: [
        { x: 200, y: 20, role: 'cone', label: '200m' },
        { x: 200, y: 44, role: 'coach', label: 'CH' },
        { x: 200, y: 178, role: 'cone', label: '100m' },
        { x: 200, y: 154, role: 'coach', label: 'COACH' },
        { x: 150, y: 26, role: 'attacker', label: 'C1' },
        { x: 290, y: 38, role: 'attacker', label: 'C2' }
      ],
      arrows: [
        { x1: 160, y1: 26, x2: 200, y2: 26, type: 'run' },
        { x1: 298, y1: 42, x2: 356, y2: 100, type: 'run' },
        { x1: 260, y1: 172, x2: 208, y2: 172, type: 'run' }
      ]
    }
  },
  {
    id: 'cd-17',
    chapterId: 'duree',
    number: 17,
    theme: 'Tactique de course 600m/1000m',
    title: 'Le Negative Split (deuxième moitié plus rapide)',
    objective: 'Maîtriser l’art de finir fort en économisant ses réserves sur la première moitié de la distance.',
    goal: 'Réaliser la seconde moitié d’un 600 m ou 800 m entre 2 et 4 secondes plus vite que la première.',
    executionAndConditions:
      'Piste de 200 m avec chronométreur à la ligne enregistrant le temps exact à mi-distance (300 m ou 400 m) puis à l’arrivée. Groupes homogènes de 6 coureurs lancés en série avec consigne stricte de ne pas dépasser 92 % VMA sur la première moitié puis d’accélérer progressivement sur la seconde.',
    instructions: [
      'Avoir l’impression de courir en contrôle total à mi-course, presque « trop facilement ».',
      'Augmenter la fréquence des bras dans la dernière ligne droite opposée pour lancer le finish.'
    ],
    variables: {
      simplify: 'Travailler sur 400 m (200 m contrôlés + 200 m accélérés).',
      complexify: 'Valider un chrono global proche du record personnel tout en gardant un écart négatif de 3 secondes.'
    },
    realizationCriteria: [
      'Aisance faciale et respiratoire intacte au passage de la mi-course.',
      'Accélération progressive visible sur les deux derniers 100 mètres.'
    ],
    successCriteria: [
      'Temps de la seconde moitié strictement inférieur au temps de la première.',
      'Aucune marche ni crispation sur l’ensemble de l’épreuve.'
    ],
    differentiation: {
      beginner: 'Format 400 m (200 m à 85 % + 200 m à 95 % VMA).',
      intermediate: 'Format 600 m (300 m à 90 % + 300 m à 100 % VMA).',
      advanced: 'Format 800 m ou 1000 m avec dernier 200 m couru à plus de 110 % VMA.'
    },
    commonErrors: [
      { error: 'Partir à 105 % VMA et être incapable d’accélérer au 2e segment.', remediation: 'Imposer un temps minimal (plancher à ne pas descendre) sur les 200 premiers mètres.' },
      { error: 'Accélérer trop brutalement dès la mi-course et manquer d’énergie à la fin.', remediation: 'Accélérer par paliers progressifs tous les 100 mètres.' }
    ],
    evaluationAndSafety: 'Comparer les deux moitiés de course sur la grille ; marche de retour au calme 3 minutes.',
    diagram: {
      court: 'duree',
      caption: 'Stratégie Negative Split : 1re moitié contrôlée (vert), 2e moitié accélérée (rouge)',
      zones: [
        { x: 40, y: 12, w: 320, h: 24, label: '1RE MOITIÉ CONTRÔLÉE (90%)', tone: 'emerald' },
        { x: 40, y: 164, w: 320, h: 24, label: '2E MOITIÉ ACCÉLÉRÉE (105%+)', tone: 'rose' }
      ],
      actors: [
        { x: 200, y: 26, role: 'attacker', label: 'C1' },
        { x: 200, y: 174, role: 'passer', label: 'C1*' },
        { x: 200, y: 100, role: 'coach', label: 'SPLIT' }
      ],
      arrows: [
        { x1: 210, y1: 26, x2: 344, y2: 64, type: 'run' },
        { x1: 210, y1: 174, x2: 56, y2: 140, type: 'shot' }
      ]
    }
  },
  {
    id: 'cd-18',
    chapterId: 'duree',
    number: 18,
    theme: 'Tactique de course 600m/1000m',
    title: 'Déplacement en peloton et dépassement propre en courbe',
    objective: 'Gérer les aspects tactiques de la course en groupe (aspiration, placement à la corde, dépassement sans bousculade).',
    goal: 'Gagner au moins deux places sur le dernier tour en choisissant le bon moment et le bon couloir pour dépasser.',
    executionAndConditions:
      'Piste ovale de 200 m avec délimitation virtuelle des 2 premiers couloirs (couloir 1 pour le train, couloir 2 pour dépasser). Séries de 6 à 8 coureurs de niveau très proche sur 600 m avec départ décalé en peloton ; les dépassements doivent obligatoirement se faire par l’extérieur en ligne droite ou sortie de virage.',
    instructions: [
      'Rester abrité à la corde derrière un camarade lorsque le rythme convient.',
      'Décaler franchement vers le couloir 2 en sortie de virage pour dépasser en une seule accélération.'
    ],
    variables: {
      simplify: 'Séries réduites à 4 coureurs sur 400 m avec départ en vague.',
      complexify: 'Départ groupé de 10 coureurs avec classement sur la dernière boucle.'
    },
    realizationCriteria: [
      'Trajectoire à la corde dans les virages (pas de mètres parcourus inutilement).',
      'Dépassement franc par l’extérieur sans coude ni contact.'
    ],
    successCriteria: [
      'Zéro bousculade ni coupure de trajectoire devant un concurrent.',
      'Réussite d’un dépassement décisif sur les 200 derniers mètres.'
    ],
    differentiation: {
      beginner: 'Dépassement autorisé uniquement dans les lignes droites sur série de 4.',
      intermediate: 'Course tactique complète sur 600 m en série homogène de 6.',
      advanced: 'Gestion d’un sprint long (250 m) ou court (80 m) selon son profil physiologique.'
    },
    commonErrors: [
      { error: 'Doubler à l’extérieur dans tout le virage et parcourir 10 m de plus.', remediation: 'Patienter dans le sillage et déclencher l’attaque dès la sortie du virage.' },
      { error: 'Se rabattre trop tôt juste devant les pieds du coureur dépassé.', remediation: 'Attendre d’avoir au moins deux mètres d’avance avant de revenir à la corde.' }
    ],
    evaluationAndSafety: 'Sanctionner tout contact ou bousculade ; veiller à l’espace libre devant chaque coureur.',
    diagram: {
      court: 'duree',
      caption: 'Placement à la corde et dépassement propre par l’extérieur (couloir 2) en ligne droite',
      actors: [
        { x: 240, y: 24, role: 'passer', label: 'T1' },
        { x: 210, y: 24, role: 'attacker', label: 'C1' },
        { x: 185, y: 24, role: 'passer', label: 'T2' }
      ],
      arrows: [
        { x1: 210, y1: 24, x2: 230, y2: 14, type: 'run' },
        { x1: 230, y1: 14, x2: 280, y2: 16, type: 'shot' },
        { x1: 280, y1: 16, x2: 300, y2: 26, type: 'run' }
      ]
    }
  },
  {
    id: 'cd-19',
    chapterId: 'duree',
    number: 19,
    theme: 'Tactique de course 600m/1000m',
    title: 'Le finish progressif : accélération des 150 derniers mètres',
    objective: 'Mobiliser les ressources anaérobies en fin de course malgré la fatigue pour optimiser le chrono final.',
    goal: 'Courir les 150 derniers mètres d’un 600 m / 1000 m plus vite que la moyenne de l’épreuve.',
    executionAndConditions:
      'Piste de 200 m avec une zone visuelle matérialisée par deux grands cônes orange à 150 m de la ligne d’arrivée (zone de « cloche ») et chronométreur double temps (temps aux 450/850 m et temps final). Séries par groupes de niveau effectuant un dernier bloc d’épreuve avec focus exclusif sur le lancement progressif dès la porte orange.',
    instructions: [
      'À l’entrée de la porte orange, augmenter la fréquence des bras et monter les genoux légèrement plus haut.',
      'Garder le regard fixé sur la ligne d’arrivée sans tourner la tête sur les côtés.'
    ],
    variables: {
      simplify: 'Démarrer le finish aux 80 derniers mètres après un 400 m.',
      complexify: 'Déclencher une accélération progressive en deux temps : aux 200 m puis sprint aux 80 m.'
    },
    realizationCriteria: [
      'Accélération continue des appuis dès le franchissement des cônes orange.',
      'Engagement complet du buste jusqu’au dépassement réel de la ligne.'
    ],
    successCriteria: [
      'Vitesse sur les 150 derniers mètres supérieure d’au moins 10 % à l’allure moyenne précédente.',
      'Posture haute maintenue sans relâchement dans les 10 ultimes mètres.'
    ],
    differentiation: {
      beginner: 'Finish déclenché aux 100 derniers mètres sur distance 600 m.',
      intermediate: 'Finish déclenché aux 150 derniers mètres sur 600 m / 1000 m.',
      advanced: 'Finish long aux 200 derniers mètres avec maintien d’amplitude maximale.'
    },
    commonErrors: [
      { error: 'Couper l’effort 3 mètres avant la ligne d’arrivée.', remediation: 'Fixer un plot objectif situé 5 mètres au-delà de la ligne officielle.' },
      { error: 'Crispation faciale et perte d’efficacité des bras au moment d’accélérer.', remediation: 'Relâcher la mâchoire et pousser les coudes dynamiquement vers l’arrière.' }
    ],
    evaluationAndSafety: 'Décélérer progressivement sur 20 m après l’arrivée ; enregistrer le gain chronométrique sur la grille.',
    diagram: {
      court: 'duree',
      caption: 'Porte de cloche à 150 m de l’arrivée déclenchant le finish progressif',
      zones: [
        { x: 185, y: 158, w: 170, h: 28, label: 'ZONE FINISH 150m', tone: 'rose' }
      ],
      actors: [
        { x: 350, y: 164, role: 'cone', label: '150m' },
        { x: 350, y: 184, role: 'cone' },
        { x: 200, y: 172, role: 'attacker', label: 'C1' },
        { x: 46, y: 100, role: 'cone', label: 'ARR' }
      ],
      arrows: [
        { x1: 344, y1: 172, x2: 210, y2: 172, type: 'shot' },
        { x1: 190, y1: 172, x2: 52, y2: 112, type: 'shot' }
      ]
    }
  },
  {
    id: 'cd-20',
    chapterId: 'duree',
    number: 20,
    theme: 'Tactique de course 600m/1000m',
    title: 'Épreuve officielle en série homogène avec juges élèves',
    objective: 'Réinvestir l’ensemble des compétences techniques, tactiques et réglementaires en situation de référence.',
    goal: 'Optimiser sa performance chronométrique et valider les 4 observables de régularité, allure, posture et finish.',
    executionAndConditions:
      'Piste ovale balisée avec couloir d’arrivée, fiche de concours, chronomètres manuels et organisation en 2 vagues par groupes homogènes de VMA (6 à 10 coureurs par série). Chaque élève de la vague B remplit le rôle d’observateur/chronométreur pour un partenaire de la vague A sur la grille à 4 critères puis les rôles sont inversés.',
    instructions: [
      'Appliquer votre plan de temps intermédiaires et rester concentré sur votre posture.',
      'En tant que juge, relever fidèlement les temps aux 200 m et cocher les critères observés.'
    ],
    variables: {
      simplify: 'Autoriser le coach binôme à annoncer les temps de passage à chaque tour.',
      complexify: 'Course en totale autonomie avec tolérance zéro sur la régularité et bilan complet.'
    },
    realizationCriteria: [
      'Départ fluide sans bousculade, allure stable sur les 2/3 de la course.',
      'Posture alignée et accélération franche sur le dernier tronçon.'
    ],
    successCriteria: [
      'Contrat chronométrique atteint avec au moins 3 critères positifs sur 4 validés.',
      'Tenue rigoureuse du rôle de chronométreur-observateur pour son binôme.'
    ],
    differentiation: {
      beginner: 'Série calibrée sur 600 m avec repères visuels aux 150 m.',
      intermediate: 'Série officielle sur 600 m ou 1000 m selon le projet choisi.',
      advanced: 'Série rapide visant le record personnel et la note maximale en régularité/finish.'
    },
    commonErrors: [
      { error: 'Oubli de déclencher ou d’arrêter le chronomètre par le binôme juge.', remediation: 'Faire un essai à blanc au coup de sifflet avant le départ réel.' },
      { error: 'Stress entraînant un départ précipité.', remediation: 'Prendre 3 grandes respirations avant l’appel « À vos marques ».' }
    ],
    evaluationAndSafety: 'Récupération active obligatoire de 4 minutes pour toute la série ; validation finale sur la grille d’évaluation APS.',
    diagram: {
      court: 'duree',
      caption: 'Situation de référence complète : coureurs en série homogène et binômes juges/chronométreurs',
      actors: [
        { x: 200, y: 20, role: 'cone', label: 'DEP/ARR' },
        { x: 200, y: 46, role: 'coach', label: 'JUGES' },
        { x: 170, y: 24, role: 'attacker', label: 'C1' },
        { x: 155, y: 28, role: 'attacker', label: 'C2' },
        { x: 140, y: 32, role: 'attacker', label: 'C3' }
      ],
      arrows: [
        { x1: 178, y1: 24, x2: 344, y2: 72, type: 'run' },
        { x1: 356, y1: 120, x2: 200, y2: 176, type: 'run' },
        { x1: 200, y1: 176, x2: 46, y2: 112, type: 'run' },
        { x1: 46, y1: 88, x2: 192, y2: 22, type: 'shot' }
      ]
    }
  }
];

export const LONGUEUR_SITUATIONS: SituationSheet[] = [
  {
    id: 'sl-01',
    chapterId: 'longueur',
    number: 1,
    theme: 'Course d’élan & Étalonnage',
    title: 'Identification du pied d’appel et saut à élan court',
    objective: 'Déterminer avec certitude son pied d’appel préférentiel et prendre ses premiers repères face à la fosse.',
    goal: 'Réaliser 4 sauts valides en identifiant le pied qui produit l’impulsion la plus haute et la plus sûre.',
    executionAndConditions:
      'Piste d’élan balisée sur 12 m avec une large zone d’appel blanche de 60 cm (tapis ou bande tracée) devant la fosse de sable ratissée, 2 ateliers en parallèle si fosse large. Élèves répartis en colonnes de 6 : chacun effectue 2 sauts pied gauche puis 2 sauts pied droit à vitesse modérée et sort impérativement par l’avant de la fosse.',
    instructions: [
      'Courir en rythme régulier sans regarder ses pieds et pousser vers le haut dès que le pied touche la zone.',
      'Sortir obligatoirement vers l’avant ou les côtés sans jamais revenir dans la trace.'
    ],
    variables: {
      simplify: 'Démarrer sur 4 pas d’élan et sauter par-dessus une cordelette basse posée sur le sable.',
      complexify: 'Allonger l’élan à 8 appuis et viser une zone cible d’atterrissage tracée dans le sable.'
    },
    realizationCriteria: [
      'Pied d’appel posé à plat dans la zone sans piétinement ni arrêt préalable.',
      'Montée franche du genou de la jambe libre au moment de l’impulsion.'
    ],
    successCriteria: [
      'Pied d’appel préférentiel identifié et conservé sur les 2 derniers essais.',
      '4 sauts effectués sans mordre la ligne limite de la zone.'
    ],
    differentiation: {
      beginner: 'Élan court de 5 à 6 appuis avec zone d’appel large de 80 cm.',
      intermediate: 'Élan de 8 appuis avec zone d’appel réduite à 50 cm.',
      advanced: 'Élan de 10 appuis avec appel précis sur planche de 30 cm.'
    },
    commonErrors: [
      { error: 'Piétiner juste avant la zone pour ajuster son pied.', remediation: 'Compter les appuis en rythme régulier sans baisser la tête vers la planche.' },
      { error: 'Revenir vers la planche en marchant dans le sable après réception.', remediation: 'Placer un plot de sortie obligatoire 2 m devant le point de chute.' }
    ],
    evaluationAndSafety: 'Vérifier que la fosse est ratissée et libre avant chaque départ ; observer l’absence d’appréhension à la réception.',
    diagram: {
      court: 'longueur',
      caption: 'Élan court sur 12 m, large zone d’appel et sortie sécurisée par l’avant de la fosse',
      zones: [
        { x: 215, y: 68, w: 30, h: 64, label: 'ZONE 60cm', tone: 'blue' }
      ],
      actors: [
        { x: 100, y: 100, role: 'attacker', label: 'S1' },
        { x: 70, y: 100, role: 'attacker', label: 'S2' },
        { x: 372, y: 100, role: 'cone', label: 'SORTIE' },
        { x: 242, y: 156, role: 'coach', label: 'JUGE' }
      ],
      arrows: [
        { x1: 110, y1: 100, x2: 230, y2: 100, type: 'run' },
        { x1: 230, y1: 100, x2: 315, y2: 100, type: 'shot' },
        { x1: 315, y1: 100, x2: 364, y2: 100, type: 'pass' }
      ]
    }
  },
  {
    id: 'sl-02',
    chapterId: 'longueur',
    number: 2,
    theme: 'Course d’élan & Étalonnage',
    title: 'Étalonnage à rebours depuis la planche',
    objective: 'Construire une marque de départ fiable garantissant une arrivée exacte du pied d’appel sur la planche.',
    goal: 'Toucher la planche sur 4 passages consécutifs à vitesse croissante sans jamais regarder au sol.',
    executionAndConditions:
      'Piste d’élan de 25 m avec décamètre déroulé le long du bord extérieur et plots personnels (ou bande adhésive), binômes (1 sauteur + 1 repéreur de planche). Le sauteur place son pied d’appel sur la planche, court en sens inverse sur 10 ou 12 appuis à vitesse accélérée ; le partenaire marque l’endroit exact du dernier appui puis teste la course dans le sens normal.',
    instructions: [
      'Partir toujours du même pied en position de départ debout standardisée (pied d’appel avant ou arrière fixe).',
      'Accélérer progressivement sur toute la course tout en gardant le regard fixé sur la fosse.'
    ],
    variables: {
      simplify: 'Travailler sur 8 appuis uniquement sur piste d’athlétisme sans entrer dans la fosse.',
      complexify: 'Allonger à 12–14 appuis et affiner la marque à ± 5 cm sur 3 essais.'
    },
    realizationCriteria: [
      'Départ reproductible sans faux pas ni sursaut initial.',
      'Correction méthodique de la marque de départ (reculer ou avancer de la distance d’écart mesurée).'
    ],
    successCriteria: [
      '4 prises d’appel consécutives centrées sur la zone de 30 cm sans mordre.',
      'Marque personnelle notée en mètres et centimètres sur le carnet.'
    ],
    differentiation: {
      beginner: 'Étalonnage sur 8 appuis avec tolérance de zone de 40 cm.',
      intermediate: 'Étalonnage sur 10–12 appuis avec planche de 25 cm.',
      advanced: 'Étalonnage sur 14 appuis à vitesse proche de 95 % max avec marque intermédiaire à 4 appuis.'
    },
    commonErrors: [
      { error: 'Corriger les petits écarts en allongeant ou raccourcissant la dernière foulée.', remediation: 'Ne jamais modifier sa course : déplacer uniquement la marque de départ !' },
      { error: 'Changer de pied de départ d’un essai à l’autre.', remediation: 'Dessiner deux empreintes fixes au sol derrière la marque de départ.' }
    ],
    evaluationAndSafety: 'Interdire le croisement de la piste ; valider la constance des marques par le binôme repéreur.',
    diagram: {
      court: 'longueur',
      caption: 'Étalonnage à rebours puis ajustement millimétré de la marque de départ le long du décamètre',
      actors: [
        { x: 40, y: 100, role: 'cone', label: 'MARQUE' },
        { x: 56, y: 100, role: 'attacker', label: 'S1' },
        { x: 238, y: 146, role: 'coach', label: 'REP' },
        { x: 238, y: 100, role: 'target', label: 'PLANCHE' }
      ],
      arrows: [
        { x1: 66, y1: 100, x2: 230, y2: 100, type: 'run' },
        { x1: 232, y1: 112, x2: 48, y2: 112, type: 'pass' }
      ]
    }
  },
  {
    id: 'sl-03',
    chapterId: 'longueur',
    number: 3,
    theme: 'Course d’élan & Étalonnage',
    title: 'Rythme progressif et repère de vitesse maximale contrôlée',
    objective: 'Maîtriser une accélération progressive de la course d’élan jusqu’aux derniers appuis sans plafonner trop tôt.',
    goal: 'Atteindre sa vitesse optimale sur les 4 derniers mètres devant la planche sans piétiner.',
    executionAndConditions:
      'Piste d’élan de 25 m balisée par 3 zones de couleur (Départ progressif 8 m, Montée en régime 8 m, Vitesse d’attaque 6 m) et 4 lattes espacées régulièrement devant la planche pour calibrer la cadence. Groupes de 6 sauteurs passant en alternance.',
    instructions: [
      'Démarrer en appuis souples et amples, puis augmenter progressivement la fréquence dans la zone bleue.',
      'Maintenir le buste haut et relâché à l’approche de la zone rouge.'
    ],
    variables: {
      simplify: 'Retirer la fosse et réaliser la course d’élan en traversant simplement la planche sans sauter.',
      complexify: 'Enchaîner vitesse maximale d’élan et saut complet mesuré.'
    },
    realizationCriteria: [
      'Accélération continue sans décélération devant les 3 derniers mètres.',
      'Passage net de la planche sans regarder le sol.'
    ],
    successCriteria: [
      'Temps sur les 5 derniers mètres meilleur que sur les 5 mètres initiaux.',
      'Impulsion déclenchée dans l’axe sans cassure de rythme.'
    ],
    differentiation: {
      beginner: 'Course d’élan sur 15 m (8 appuis) à vitesse contrôlée à 80 %.',
      intermediate: 'Course d’élan sur 20 m (10–12 appuis) à vitesse optimale à 90 %.',
      advanced: 'Course d’élan complète sur 25 m avec arrivée à 95 % de vitesse maximale.'
    },
    commonErrors: [
      { error: 'Partir à fond dès le premier appui et ralentir avant la planche.', remediation: 'Imposer un démarrage calme et redressé sur les 3 premiers appuis.' },
      { error: 'Baisser la tête pour chercher la planche.', remediation: 'Placer une cible visuelle haute (plot ou fanion) à l’extrémité de la fosse.' }
    ],
    evaluationAndSafety: 'Espacer les départs jusqu’à sortie complète du sauteur précédent.',
    diagram: {
      court: 'longueur',
      caption: 'Course d’élan en 3 zones d’accélération progressive vers la planche',
      zones: [
        { x: 24, y: 68, w: 68, h: 64, label: 'Z1 PROGR.', tone: 'emerald' },
        { x: 94, y: 68, w: 72, h: 64, label: 'Z2 RYTHME', tone: 'amber' },
        { x: 168, y: 68, w: 62, h: 64, label: 'Z3 ATTAQUE', tone: 'rose' }
      ],
      actors: [
        { x: 32, y: 100, role: 'attacker', label: 'S1' },
        { x: 300, y: 100, role: 'target', label: 'CIBLE' }
      ],
      arrows: [
        { x1: 42, y1: 100, x2: 230, y2: 100, type: 'run' },
        { x1: 238, y1: 100, x2: 300, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'sl-04',
    chapterId: 'longueur',
    number: 4,
    theme: 'Course d’élan & Étalonnage',
    title: 'Rythme « Ta-ta-Boum » sur les 3 derniers appuis',
    objective: 'Préparer mécaniquement l’impulsion par un abaissement sur l’avant-dernière foulée suivi d’un dernier appui vif.',
    goal: 'Reproduire le rythme sonore spécifique des 3 derniers appuis avant d’impulser vers la fosse.',
    executionAndConditions:
      'Piste d’élan de 18 m comportant 3 repères au sol avant la planche (un tapis fin ou bande sonore pour l’avant-dernier appui légèrement plus long, puis un dernier appui plus court). Groupes de 5 sauteurs passant à tour de rôle sous le feedback auditif du groupe.',
    instructions: [
      'Allonger légèrement l’avant-dernière foulée sans freiner, puis placer le pied d’appel très vite sous soi (« Ta-ta-Boum ! »).',
      'Garder le regard haut vers l’avant et ne pas casser le buste.'
    ],
    variables: {
      simplify: 'Travailler d’abord à vitesse lente sur 5 pas en frappant dans les mains pour marquer le rythme.',
      complexify: 'Réaliser le rythme à pleine vitesse d’élan (12 appuis) jusqu’à la fosse.'
    },
    realizationCriteria: [
      'Signature sonore accélérée entre l’avant-dernier et le dernier appui.',
      'Maintien de la verticalité du tronc au contact de la planche.'
    ],
    successCriteria: [
      'Rythme reconnu et validé auditivement sur 4 essais sur 5.',
      'Gain mesurable de hauteur de trajectoire dès l’appel.'
    ],
    differentiation: {
      beginner: '5 appuis à vitesse modérée avec bandes espacées visuellement au sol.',
      intermediate: '8–10 appuis avec enchaînement complet dans la fosse.',
      advanced: '12 appuis à haute vitesse avec recherche de poussée maximale verticale.'
    },
    commonErrors: [
      { error: 'Foulée d’appel trop longue qui bloque l’avancée du sauteur.', remediation: 'Rapprocher légèrement le dernier repère pour favoriser un appui actif sous le bassin.' },
      { error: 'Pencher le torse en avant au moment où le pied touche la planche.', remediation: 'Demander au sauteur de fixer le sommet du mur ou des arbres au bout du stade.' }
    ],
    evaluationAndSafety: 'Vérifier la planéité des bandes de repère (aucun objet glissant sur la piste).',
    diagram: {
      court: 'longueur',
      caption: 'Matérialisation rythmique des 3 derniers appuis (Ta - ta - BOUM) avant l’appel',
      actors: [
        { x: 60, y: 100, role: 'attacker', label: 'S1' },
        { x: 165, y: 100, role: 'cone', label: 'Ta' },
        { x: 205, y: 100, role: 'cone', label: 'ta' },
        { x: 238, y: 100, role: 'target', label: 'BOUM' }
      ],
      arrows: [
        { x1: 70, y1: 100, x2: 165, y2: 100, type: 'run' },
        { x1: 165, y1: 100, x2: 205, y2: 100, type: 'run' },
        { x1: 205, y1: 100, x2: 238, y2: 100, type: 'run' },
        { x1: 238, y1: 100, x2: 318, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'sl-05',
    chapterId: 'longueur',
    number: 5,
    theme: 'Course d’élan & Étalonnage',
    title: 'Régulation autonome de la marque entre essais',
    objective: 'Rendre l’élève capable de corriger seul sa marque de départ après un saut trop loin ou mordu.',
    goal: 'Corriger précisément sa marque après le 1er essai pour valider parfaitement les 2e et 3e essais.',
    executionAndConditions:
      'Piste complète avec ruban gradué fixe de 0 à 25 m le long de la piste et juge élève à la planche annonçant l’écart exact en centimètres (ex. « +15 cm mordu » ou « -30 cm avant »). Binômes en rotation continue sur 3 séries de 3 essais.',
    instructions: [
      'Si vous mordez de 20 cm, reculez votre marque de départ exactement de 20 cm sans changer votre course.',
      'Si vous êtes 40 cm trop loin avant la planche, avancez la marque de 40 cm.'
    ],
    variables: {
      simplify: 'Utiliser des repères gradués de 20 cm en 20 cm avec conseil direct du binôme.',
      complexify: 'Interdire toute correction visuelle pendant la course : régulation à 100 % sur le décamètre.'
    },
    realizationCriteria: [
      'Course identique d’un essai à l’autre (pas de tricherie sur les derniers appuis).',
      'Calcul logique du sens de déplacement de la marque.'
    ],
    successCriteria: [
      'Validation d’au moins 2 essais centrés sur la planche (zone 20 cm) après ajustement.',
      'Zéro mordu sur les deux essais finaux.'
    ],
    differentiation: {
      beginner: 'Zone cible de 40 cm avec ajustement guidé par pas de pied.',
      intermediate: 'Planche réglementaire de 20 cm avec réglage centimétrique au ruban.',
      advanced: 'Gestion autonome en conditions de concours avec vent ou fatigue.'
    },
    commonErrors: [
      { error: 'Avancer la marque après avoir mordu (erreur de sens).', remediation: 'Visualiser le déplacement : « Je suis allé trop loin → je recule toute la course ».' },
      { error: 'Modifier sa vitesse de course au lieu de déplacer le plot.', remediation: 'Chronométrer les 10 derniers mètres pour vérifier la constance d’allure.' }
    ],
    evaluationAndSafety: 'Tenir le décamètre plaqué hors de la bande de course ; valider les mesures par binôme.',
    diagram: {
      court: 'longueur',
      caption: 'Décamètre latéral + juge planche communiquant l’écart exact (+/- cm) pour ajuster le départ',
      actors: [
        { x: 45, y: 100, role: 'cone', label: '±cm' },
        { x: 58, y: 100, role: 'attacker', label: 'S1' },
        { x: 238, y: 145, role: 'coach', label: 'JUGE' },
        { x: 238, y: 100, role: 'target', label: '20cm' }
      ],
      arrows: [
        { x1: 68, y1: 100, x2: 230, y2: 100, type: 'run' },
        { x1: 234, y1: 140, x2: 52, y2: 112, type: 'pass' }
      ]
    }
  },
  {
    id: 'sl-06',
    chapterId: 'longueur',
    number: 6,
    theme: 'Impulsion dynamique sur planche',
    title: 'Saut avec appel sur tremplin bas ou planche surélevée',
    objective: 'Ressentir l’orientation de l’impulsion vers l’avant-haut et augmenter le temps de suspension.',
    goal: 'Déclencher une poussée verticale franche vers le haut tout en conservant la vitesse horizontale.',
    executionAndConditions:
      'Piste d’élan courte (10 à 12 m), planche d’appel surélevée sécurisée (plinthe basse 10 cm ou tremplin plat antidérapant) placée à 80 cm du bord de fosse bien retournée. Passages en colonne de 6 à 8 sauteurs avec contrôle de la sécurité à la prise d’appel.',
    instructions: [
      'Pousser fort dans la planche pour monter la poitrine et le genou libre vers le ciel.',
      'Ne pas chercher tout de suite à tomber vers l’avant : laissez l’élan vous porter.'
    ],
    variables: {
      simplify: 'Partir sur 5 appuis lents et sauter pieds joints dans le sable.',
      complexify: 'Retirer la surélévation pour reproduire exactement la même trajectoire haute depuis la planche plate.'
    },
    realizationCriteria: [
      'Extension complète de la cheville, du genou et de la hanche de la jambe d’appel.',
      'Montée du genou libre à hauteur de la hanche (cuisse horizontale).'
    ],
    successCriteria: [
      'Trajectoire parabolique nette (sommet élevé au-dessus de la fosse).',
      'Maintien de l’équilibre vertical sans bascule précoce vers l’avant.'
    ],
    differentiation: {
      beginner: 'Plinthe stable de 8 cm sur élan de 6 appuis.',
      intermediate: 'Alternance 1 saut sur planche surélevée / 1 saut sur planche plate.',
      advanced: 'Transfert direct sur planche réglementaire à élan rapide (12 appuis).'
    },
    commonErrors: [
      { error: 'Sauter à ras du sable sans décoller verticalement.', remediation: 'Placer un fil élastique souple à 50 cm de haut à 1 m après la planche.' },
      { error: 'Bascule de la tête vers le bas dès l’impulsion.', remediation: 'Fixer un point haut en face (panier ou sommet du stade).' }
    ],
    evaluationAndSafety: 'Caler solidement la planche surélevée pour qu’elle ne glisse jamais ; sable épais et ameubli.',
    diagram: {
      court: 'longueur',
      caption: 'Planche surélevée sécurisée + élastique haut pour orienter la trajectoire vers l’avant-haut',
      actors: [
        { x: 110, y: 100, role: 'attacker', label: 'S1' },
        { x: 236, y: 100, role: 'mat', label: '10cm' },
        { x: 274, y: 100, role: 'hurdle', label: 'ELAST' },
        { x: 332, y: 100, role: 'target', label: 'SABLE' }
      ],
      arrows: [
        { x1: 120, y1: 100, x2: 226, y2: 100, type: 'run' },
        { x1: 244, y1: 100, x2: 330, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'sl-07',
    chapterId: 'longueur',
    number: 7,
    theme: 'Impulsion dynamique sur planche',
    title: 'Franchissement d’obstacle bas après la planche',
    objective: 'Forcer l’élévation du bassin et la montée active du genou libre dès la sortie de planche.',
    goal: 'Franchir un obstacle souple placé à 1 m devant la planche sans jamais ralentir sa course d’élan.',
    executionAndConditions:
      'Piste d’élan de 18 m, planche réglementaire et mini-haie en mousse (ou carton léger/élastique à 40–60 cm) installée à 1 m dans la fosse. Passage en flux régulier ; un élève préposé replace ou maintient l’élastique souple en bout de ligne.',
    instructions: [
      'Attaquer l’obstacle en montant vigoureusement le genou de la jambe libre et le bras opposé.',
      'Traverser la ligne d’appel sans décélérer.'
    ],
    variables: {
      simplify: 'Placer l’obstacle à 30 cm de hauteur seulement ou utiliser une bande souple au sol.',
      complexify: 'Élever la cible à 70 cm ou l’éloigner à 1,40 m de la planche.'
    },
    realizationCriteria: [
      'Angle tronc-cuisse libre inférieur ou égal à 90° au sommet de l’impulsion.',
      'Extension totale de la jambe d’appui en arrière (poussée complète).'
    ],
    successCriteria: [
      'Franchissement net sans toucher la mousse sur 4 sauts sur 5.',
      'Distance totale maintenue ou augmentée par rapport aux essais libres.'
    ],
    differentiation: {
      beginner: 'Haie mousse à 35 cm sur élan de 7 appuis.',
      intermediate: 'Élastique à 50 cm sur élan de 10 appuis.',
      advanced: 'Élastique à 65 cm avec maintien en fente avant pendant la suspension.'
    },
    commonErrors: [
      { error: 'S’écraser avant la planche par peur de toucher l’obstacle.', remediation: 'Garantir un obstacle 100 % souple qui tombe au moindre contact.' },
      { error: 'Passer la jambe libre tendue ou sur le côté.', remediation: 'Fléchir le genou haut devant le nombril comme sur une marche d’escalier.' }
    ],
    evaluationAndSafety: 'Proscrire absolument tout obstacle rigide ; utiliser uniquement mousse, carton léger ou élastique non tendu.',
    diagram: {
      court: 'longueur',
      caption: 'Élastique souple placé à 1 m dans la fosse pour stimuler l’angle d’envol et le genou libre',
      actors: [
        { x: 90, y: 100, role: 'attacker', label: 'S1' },
        { x: 238, y: 100, role: 'cone', label: 'APPEL' },
        { x: 278, y: 100, role: 'hurdle', label: '50cm' },
        { x: 336, y: 100, role: 'target' }
      ],
      arrows: [
        { x1: 100, y1: 100, x2: 230, y2: 100, type: 'run' },
        { x1: 242, y1: 100, x2: 332, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'sl-08',
    chapterId: 'longueur',
    number: 8,
    theme: 'Impulsion dynamique sur planche',
    title: 'Multi-bonds enchaînés « cloche-pied / foulée » puis fosse',
    objective: 'Renforcer la puissance élastique de la jambe d’appel et le transfert vers l’avant.',
    goal: 'Enchaîner 4 appuis bondissants rythmés avant de s’envoler dans la fosse sans perte de vitesse.',
    executionAndConditions:
      'Piste d’élan jalonnée par 4 cerceaux ou repères espacés de 1,80 m à 2,20 m devant la planche selon la taille, élan préalable de 6 appuis. Chaque sauteur arrive sur son pied d’appel dans le dernier cerceau (sur la planche) après avoir enchaîné des foulées bondissantes dynamiques.',
    instructions: [
      'Pousser activement vers l’avant à chaque cerceau en gardant les bras coordonnés.',
      'Ne pas amortir dans les genoux : rebondir de façon tonique sur la plante du pied.'
    ],
    variables: {
      simplify: 'Réduire à 2 bonds enchaînés sur cerceaux espacés de 1,50 m.',
      complexify: 'Allonger l’espacement des marques à 2,40 m et finir par un saut complet mesuré.'
    },
    realizationCriteria: [
      'Bassin maintenu haut tout au long de l’enchaînement des bonds.',
      'Dernière impulsion explosive sur la planche sans pause.'
    ],
    successCriteria: [
      'Enchaînement fluide sans poser le talon ni perdre l’équilibre latéral.',
      'Augmentation de la longueur du saut final.'
    ],
    differentiation: {
      beginner: 'Bonds espacés de 1,60 m avec élan de 4 pas.',
      intermediate: 'Bonds espacés de 2,00 m avec réception deux pieds dans le sable.',
      advanced: 'Enchaînement triple-saut (cloche-pied, foulée bondissante, saut) directement dans la fosse.'
    },
    commonErrors: [
      { error: 'S’effondrer à la réception de chaque bond (genou trop fléchi).', remediation: 'Gainer le tronc et préparer la pointe de pied vers le haut avant le contact sol.' },
      { error: 'Désynchroniser les bras (bras ballants).', remediation: 'Imposer un balancier ample et symétrique ou alternatif coude à 90°.' }
    ],
    evaluationAndSafety: 'Surface sèche et antidérapante ; limiter à 6 séries pour préserver les tendons d’Achille.',
    diagram: {
      court: 'longueur',
      caption: '4 repères de foulées bondissantes précédant l’impulsion finale vers la fosse',
      actors: [
        { x: 65, y: 100, role: 'attacker', label: 'S1' },
        { x: 130, y: 100, role: 'cone', label: 'B1' },
        { x: 165, y: 100, role: 'cone', label: 'B2' },
        { x: 200, y: 100, role: 'cone', label: 'B3' },
        { x: 238, y: 100, role: 'target', label: 'B4' }
      ],
      arrows: [
        { x1: 75, y1: 100, x2: 126, y2: 100, type: 'run' },
        { x1: 134, y1: 100, x2: 162, y2: 100, type: 'dribble' },
        { x1: 168, y1: 100, x2: 196, y2: 100, type: 'dribble' },
        { x1: 204, y1: 100, x2: 235, y2: 100, type: 'dribble' },
        { x1: 242, y1: 100, x2: 332, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'sl-09',
    chapterId: 'longueur',
    number: 9,
    theme: 'Impulsion dynamique sur planche',
    title: 'Saut cible haute (toucher un ballon suspendu)',
    objective: 'Déclencher une poussée verticale active et coordonner l’extension du tronc et des bras à l’appel.',
    goal: 'Effleurer un ballon léger suspendu au-dessus du sable grâce au sommet de la tête ou à la main opposée.',
    executionAndConditions:
      'Piste d’élan de 14 m, fosse ratissée et ballon mousse suspendu à une perche ou cordelette à 1,20 m devant la planche (hauteur réglable entre 2,10 m et 2,60 m selon la taille). Un élève tient la perche latéralement hors de la fosse en toute sécurité.',
    instructions: [
      'À l’appel sur la planche, « grandissez-vous » pour aller toucher le ballon le plus haut possible.',
      'Éviter de plonger en avant : monter d’abord à la verticale.'
    ],
    variables: {
      simplify: 'Baisser le ballon cible à hauteur accessible dès un élan de 5 appuis.',
      complexify: 'Toucher la cible avec le sommet de la tête (pas les mains) pour forcer la posture verticale.'
    },
    realizationCriteria: [
      'Alignement cheville-bassin-épaule vertical au décollage.',
      'Montée simultanée des deux bras ou du bras opposé au genou libre.'
    ],
    successCriteria: [
      'Contact réussi avec le ballon cible sur 3 essais sur 4.',
      'Réception équilibrée sur deux pieds dans le sable.'
    ],
    differentiation: {
      beginner: 'Cible touchée à une main à hauteur basse sur élan réduit.',
      intermediate: 'Cible touchée des deux mains ou du front à hauteur moyenne.',
      advanced: 'Cible haute effleurée juste après la planche puis maintien de l’équilibre en fente.'
    },
    commonErrors: [
      { error: 'Sauter à l’arrêt en freinant avant la planche pour sauter verticalement.', remediation: 'Conserver une course fluide et déplacer la cible 30 cm plus loin dans la fosse.' },
      { error: 'Laisser les deux bras le long du corps pendant l’impulsion.', remediation: 'Armer les coudes et bloquer les mains à hauteur des yeux au décollage.' }
    ],
    evaluationAndSafety: 'Utiliser uniquement un ballon mousse ou foulard léger tenu par une perche souple hors trajectoire.',
    diagram: {
      court: 'longueur',
      caption: 'Ballon mousse suspendu à 1,20 m devant la planche pour déclencher la poussée verticale',
      actors: [
        { x: 100, y: 100, role: 'attacker', label: 'S1' },
        { x: 238, y: 100, role: 'cone', label: 'APPEL' },
        { x: 280, y: 100, role: 'ball' },
        { x: 280, y: 46, role: 'coach', label: 'PERCHE' }
      ],
      arrows: [
        { x1: 110, y1: 100, x2: 230, y2: 100, type: 'run' },
        { x1: 242, y1: 100, x2: 332, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'sl-10',
    chapterId: 'longueur',
    number: 10,
    theme: 'Impulsion dynamique sur planche',
    title: 'Duel d’impulsion « pied à plat – poussée explosive »',
    objective: 'Supprimer le piétinement et optimiser la raideur d’appui sur la planche à haute vitesse.',
    goal: 'Dépasser son repère de distance personnel avec un temps de contact planche très bref.',
    executionAndConditions:
      'Piste complète de 22 m équipée de bandes de mesure tous les 50 cm dans le sable (3 m, 3,50 m, 4 m, 4,50 m, 5 m), binômes de niveau proche s’observant alternativement sur l’appui planche (talon → plante rapide).',
    instructions: [
      'Poser le pied d’appel fermement à plat sous la hanche sans le laisser « rouler » lentement.',
      'Rejeter l’autre genou vers l’avant-haut dans la même milliseconde.'
    ],
    variables: {
      simplify: 'Démarrer sur 8 appuis et placer un tapis sonore fin sur la zone d’appel.',
      complexify: 'Élan complet de 12–14 appuis avec mesure exacte de la meilleure performance.'
    },
    realizationCriteria: [
      'Contact bref et claqué sur la planche sans affaissement du genou d’appel.',
      'Regard fixe à l’horizon durant toute la phase de transition.'
    ],
    successCriteria: [
      'Atteinte ou dépassement de son objectif de bande dans le sable.',
      'Zéro flexion exagérée du genou à l’appel observée par le binôme.'
    ],
    differentiation: {
      beginner: 'Objectif 3,00 m – 3,50 m sur élan de 8 appuis.',
      intermediate: 'Objectif 3,80 m – 4,50 m sur élan de 10–12 appuis.',
      advanced: 'Objectif ≥ 4,80 m sur élan complet avec extension totale.'
    },
    commonErrors: [
      { error: 'S’affaisser sur la jambe d’appel (talon en avant qui freine).', remediation: 'Renforcer l’engagement du bassin au-dessus du pied lors de l’avant-dernière foulée.' },
      { error: 'Décoller avant la planche par peur de mordre.', remediation: 'Avancer légèrement la marque de départ après mesure exacte.' }
    ],
    evaluationAndSafety: 'Ratissage régulier toutes les 4 tentatives ; enregistrer la zone de réception validée.',
    diagram: {
      court: 'longueur',
      caption: 'Bandes graduées tous les 50 cm dans le sable pour stimuler la poussée explosive sur planche',
      actors: [
        { x: 60, y: 100, role: 'attacker', label: 'S1' },
        { x: 238, y: 100, role: 'cone', label: 'APPEL' },
        { x: 280, y: 50, role: 'cone', label: '3m' },
        { x: 315, y: 50, role: 'cone', label: '4m' },
        { x: 350, y: 50, role: 'cone', label: '5m' }
      ],
      arrows: [
        { x1: 70, y1: 100, x2: 230, y2: 100, type: 'run' },
        { x1: 242, y1: 100, x2: 335, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'sl-11',
    chapterId: 'longueur',
    number: 11,
    theme: 'Suspension & Équilibre aérien',
    title: 'Maintien de la fente aérienne (saut en extension simple)',
    objective: 'Éviter la rotation vers l’avant durant le vol en maintenant la posture d’appel le plus longtemps possible.',
    goal: 'Conserver le genou avant haut et la jambe arrière étirée pendant les deux tiers du vol.',
    executionAndConditions:
      'Piste d’élan moyenne (12 m), planche et zone de sable marquée à 2 m. Chaque sauteur réalise son appel puis gèle sa position en fente aérienne (« comme un mannequin figé en l’air ») jusqu’au sommet de la trajectoire avant de ramener ses jambes.',
    instructions: [
      'Bloquer votre genou avant haut et votre bras opposé devant les yeux durant le vol.',
      'Attendre le début de la descente pour projeter la jambe arrière vers l’avant.'
    ],
    variables: {
      simplify: 'Effectuer le saut depuis un petit tremplin pour disposer de plus de temps en l’air.',
      complexify: 'Maintenir la fente sur un élan complet et finir par un ramené groupé propre.'
    },
    realizationCriteria: [
      'Buste vertical pendant toute la phase ascendante du vol.',
      'Séparation nette entre la phase de fente et la phase de regroupement.'
    ],
    successCriteria: [
      'Maintien visible de la fente aérienne observé par le binôme latéral sur 3 sauts sur 4.',
      'Réception sur les deux pieds sans chute vers l’avant.'
    ],
    differentiation: {
      beginner: 'Fente maintenue brièvement sur élan de 6 pas avec tremplin bas.',
      intermediate: 'Fente nette maintenue sur la première moitié du vol depuis la planche.',
      advanced: 'Enchaînement fente prolongée → ramené simultané des deux jambes.'
    },
    commonErrors: [
      { error: 'Ramener les jambes tout de suite après le décollage (vol en boule).', remediation: 'Compter mentalement « un… deux… » avant de réunir les deux pieds.' },
      { error: 'Basculer les épaules en avant dès la planche.', remediation: 'Garder les mains levées à hauteur du visage pendant la suspension.' }
    ],
    evaluationAndSafety: 'Sable souple ; le binôme latéral valide la posture verticale en l’air.',
    diagram: {
      court: 'longueur',
      caption: 'Observation latérale du maintien de la fente aérienne avant le regroupement',
      actors: [
        { x: 110, y: 100, role: 'attacker', label: 'S1' },
        { x: 238, y: 100, role: 'cone', label: 'APPEL' },
        { x: 295, y: 100, role: 'passer', label: 'VOL' },
        { x: 295, y: 162, role: 'coach', label: 'OBS' }
      ],
      arrows: [
        { x1: 120, y1: 100, x2: 230, y2: 100, type: 'run' },
        { x1: 242, y1: 100, x2: 342, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'sl-12',
    chapterId: 'longueur',
    number: 12,
    theme: 'Suspension & Équilibre aérien',
    title: 'Équilibre des bras et « poussée en ciseau lent »',
    objective: 'Contrôler les rotations parasites en l’air par un moulinet équilibré des bras.',
    goal: 'Conserver les épaules face à la fosse jusqu’à la réception sans basculer latéralement.',
    executionAndConditions:
      'Piste de 15 m, fosse ratissée et marquage de l’axe central par un ruban tendu au sol dans le sable (axe d’atterrissage). Chaque élève saute en exécutant un grand mouvement circulaire des bras vers l’arrière puis vers le haut pour stabiliser le tronc.',
    instructions: [
      'Ouvrir grand la cage thoracique pendant le vol sans incliner les épaules sur un côté.',
      'Revenir dans l’axe central matérialisé au milieu du sable.'
    ],
    variables: {
      simplify: 'Stabiliser uniquement les deux bras en croix / chandelier en l’air.',
      complexify: 'Réaliser un demi-ciseau aérien (changement de jambe) suivi d’une réception groupée.'
    },
    realizationCriteria: [
      'Trajectoire aérienne rectiligne alignée sur l’axe central de la fosse.',
      'Action symétrique ou alternée contrôlée des bras sans déséquilibre.'
    ],
    successCriteria: [
      'Atterrissage des deux pieds de part et d’autre du ruban axial (± 20 cm).',
      'Stabilité du buste observée tout au long du vol.'
    ],
    differentiation: {
      beginner: 'Maintien des bras en chandelier jusqu’à l’entrée dans le sable.',
      intermediate: 'Extension complète puis mouvement ample des bras vers l’avant au ramené.',
      advanced: 'Coordination ciseau aérien + action des bras à haute vitesse.'
    },
    commonErrors: [
      { error: 'Dévier vers la gauche ou la droite dès la sortie de planche.', remediation: 'Vérifier l’alignement du pied d’appel dans l’axe exact de la piste.' },
      { error: 'Bras qui tournent de façon anarchique en l’air.', remediation: 'Ralentir le geste et conserver les paumes orientées vers le bas à la fin.' }
    ],
    evaluationAndSafety: 'Ruban souple posé à plat sur le sable (aucun piquet rigide dans la zone de chute).',
    diagram: {
      court: 'longueur',
      caption: 'Axe central dans le sable contrôlant l’équilibre aérien et l’alignement du vol',
      actors: [
        { x: 90, y: 100, role: 'attacker', label: 'S1' },
        { x: 238, y: 100, role: 'cone', label: 'APPEL' },
        { x: 350, y: 100, role: 'target', label: 'AXE' }
      ],
      arrows: [
        { x1: 100, y1: 100, x2: 230, y2: 100, type: 'run' },
        { x1: 242, y1: 100, x2: 342, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'sl-13',
    chapterId: 'longueur',
    number: 13,
    theme: 'Suspension & Équilibre aérien',
    title: 'Saut en suspension « poitrine haute » (tactique de grand écart)',
    objective: 'Retarder le ramené des jambes en étirant le corps vers le haut comme un ressort.',
    goal: 'Ouvrir l’angle des hanches au sommet du saut avant de projeter les talons loin devant.',
    executionAndConditions:
      'Piste de 18 m, planche ou petit tremplin de réception et un repère visuel fixé haut face à la fosse. Groupes de 6 sauteurs réalisant 4 tentatives avec observation par un pair sur la qualité d’ouverture thoracique au point haut du vol.',
    instructions: [
      'Laisser la jambe d’appel traîner brièvement en arrière tout en montant les bras.',
      'Cambrer légèrement et naturellement la poitrine vers le ciel avant de fermer vers l’avant.'
    ],
    variables: {
      simplify: 'Pratiquer l’ouverture aérienne depuis une caisse de 20 cm posée devant le sable.',
      complexify: 'Enchaîner depuis un élan de 12 appuis sur la planche plate officielle.'
    },
    realizationCriteria: [
      'Bassin engagé vers l’avant au sommet de la parabole.',
      'Passage net de l’extension vers la fermeture rapide avant l’impact.'
    ],
    successCriteria: [
      'Ouverture aérienne nette constatée par l’observateur sur 3 sauts.',
      'Absence de déséquilibre arrière à l’atterrissage.'
    ],
    differentiation: {
      beginner: 'Départ sur caisse basse (20 cm) pour sentir le temps de suspension.',
      intermediate: 'Élan moyen de 8–10 appuis sur planche réglementaire.',
      advanced: 'Élan complet de 12–14 appuis avec extension suivie d’un ramené maximal.'
    },
    commonErrors: [
      { error: 'Oublier de refermer les jambes et tomber à plat ventre ou sur les genoux.', remediation: 'Déclencher activement le fouetté des jambes vers l’avant dès que les yeux redescendent.' },
      { error: 'Cambrure lombaire excessive et douloureuse.', remediation: 'Gainer légèrement les abdominaux et tirer les bras vers le haut.' }
    ],
    evaluationAndSafety: 'Sable épais et retourné ; aucune crispation lombaire.',
    diagram: {
      court: 'longueur',
      caption: 'Travail d’extension thoracique au sommet de trajectoire suivi de la fermeture avant',
      actors: [
        { x: 100, y: 100, role: 'attacker', label: 'S1' },
        { x: 238, y: 100, role: 'mat', label: 'APPEL' },
        { x: 300, y: 100, role: 'passer', label: 'EXT' },
        { x: 382, y: 100, role: 'target', label: 'MIRE' }
      ],
      arrows: [
        { x1: 110, y1: 100, x2: 230, y2: 100, type: 'run' },
        { x1: 244, y1: 100, x2: 336, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'sl-14',
    chapterId: 'longueur',
    number: 14,
    theme: 'Suspension & Équilibre aérien',
    title: 'Contrôle du regard et posture de la tête en vol',
    objective: 'Supprimer le réflexe de regarder le sable prématurément, source de bascule avant et de perte de distance.',
    goal: 'Maintenir le regard horizontal sur une cible placée au bout de la fosse durant toute la suspension.',
    executionAndConditions:
      'Piste d’élan de 16 m, fosse de sable et fanion de couleur vive (ou cône surélevé) positionné à 1,50 m de haut exactement derrière la fosse dans l’axe. Chaque sauteur doit lire ou compter les doigts levés par un camarade posté derrière la fosse pendant qu’il est en l’air.',
    instructions: [
      'Annoncer à haute voix le chiffre montré par le camarade au moment précis où vous êtes en vol.',
      'Ne baisser les yeux vers vos pieds qu’à l’instant exact du contact avec le sable.'
    ],
    variables: {
      simplify: 'Utiliser deux couleurs vives (foulard bleu ou jaune) faciles à identifier en vol.',
      complexify: 'Annoncer deux signaux successifs (à l’impulsion puis au point culminant du saut).'
    },
    realizationCriteria: [
      'Alignement naturel nuque-colonne sans menton collé à la poitrine.',
      'Suspension plus longue et plus stable sans chute prématurée du buste.'
    ],
    successCriteria: [
      'Lecture exacte du signal sur 4 sauts sur 4.',
      'Gain visible de longueur par rapport aux sauts tête baissée.'
    ],
    differentiation: {
      beginner: 'Annonce d’une couleur de foulard sur élan court.',
      intermediate: 'Lecture d’un chiffre à 1 main en pleine course et suspension.',
      advanced: 'Lecture en conditions d’élan maximal sans altération de la vitesse.'
    },
    commonErrors: [
      { error: 'Lever excessivement le menton et creuser la nuque.', remediation: 'Placer le signaleur juste à hauteur des yeux, ni trop haut ni au ras du sol.' },
      { error: 'Oublier la réception en se concentrant uniquement sur la lecture.', remediation: 'Enchaîner dès l’annonce vocale avec la projection des talons vers l’avant.' }
    ],
    evaluationAndSafety: 'Le camarade signaleur se place en sécurité à 3 m au-delà du bord arrière de la fosse.',
    diagram: {
      court: 'longueur',
      caption: 'Camarade signaleur au-delà de la fosse obligeant à garder le regard horizontal en vol',
      actors: [
        { x: 100, y: 100, role: 'attacker', label: 'S1' },
        { x: 238, y: 100, role: 'cone', label: 'APPEL' },
        { x: 390, y: 100, role: 'coach', label: 'SIG' }
      ],
      arrows: [
        { x1: 110, y1: 100, x2: 230, y2: 100, type: 'run' },
        { x1: 242, y1: 100, x2: 332, y2: 100, type: 'shot' },
        { x1: 290, y1: 100, x2: 382, y2: 100, type: 'pass' }
      ]
    }
  },
  {
    id: 'sl-15',
    chapterId: 'longueur',
    number: 15,
    theme: 'Suspension & Équilibre aérien',
    title: 'Saut en l’air par-dessus un filet progressif en fosse',
    objective: 'Allier hauteur de suspension et horizontalité d’envol pour franchir un volume aérien complet.',
    goal: 'Passer au-dessus d’une zone aérienne délimitée entre deux plots tout en gardant un saut groupé équilibré.',
    executionAndConditions:
      'Piste de 18 m, deux barres ou cordelettes élastiques parallèles installées dans la fosse (une à 1,20 m à 45 cm de haut, une à 2,20 m à 35 cm de haut). Sauteurs en 2 groupes de niveau passant sur deux couloirs ou en rotation alternée.',
    instructions: [
      'Monter haut sur la première ligne puis allonger le vol pour passer largement la seconde ligne.',
      'Replier les genoux vers la poitrine au passage du second repère.'
    ],
    variables: {
      simplify: 'Supprimer la deuxième cordelette et ne franchir qu’un seul repère bas.',
      complexify: 'Reculer la seconde cordelette à 2,80 m ou 3,20 m selon le niveau.'
    },
    realizationCriteria: [
      'Amplitude verticale suffisante pour effacer la première ligne.',
      'Projection vers l’avant maintenue jusqu’à la réception au-delà de la deuxième.'
    ],
    successCriteria: [
      'Franchissement propre des deux lignes sans contact sur 3 sauts.',
      'Réception contrôlée sur deux pieds au-delà du deuxième repère.'
    ],
    differentiation: {
      beginner: 'Repères espacés à 1,00 m et 1,80 m à hauteur 30 cm.',
      intermediate: 'Repères espacés à 1,20 m et 2,50 m à hauteur 45/35 cm.',
      advanced: 'Repères à 1,50 m et 3,20 m exigeant un véritable temps de suspension.'
    },
    commonErrors: [
      { error: 'Descendre trop vite après la première cordelette.', remediation: 'Maintenir les bras et les genoux hauts pendant tout le passage intermédiaire.' },
      { error: 'Toucher la deuxième ligne avec les talons qui pendent.', remediation: 'Fléchir activement les hanches pour porter les pieds devant soi.' }
    ],
    evaluationAndSafety: 'Utiliser exclusivement des élastiques posés sur plots souples non fixés.',
    diagram: {
      court: 'longueur',
      caption: 'Double ligne aérienne souple matérialisant le volume de suspension au-dessus du sable',
      actors: [
        { x: 90, y: 100, role: 'attacker', label: 'S1' },
        { x: 238, y: 100, role: 'cone', label: 'APPEL' },
        { x: 280, y: 100, role: 'hurdle', label: 'L1' },
        { x: 325, y: 100, role: 'hurdle', label: 'L2' }
      ],
      arrows: [
        { x1: 100, y1: 100, x2: 230, y2: 100, type: 'run' },
        { x1: 242, y1: 100, x2: 348, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'sl-16',
    chapterId: 'longueur',
    number: 16,
    theme: 'Réception fosse & Ramener',
    title: 'Projection des talons et « fermer le livre » sans tomber en arrière',
    objective: 'Gagner de précieux décimètres à l’atterrissage en envoyant les jambes loin devant tout en basculant le buste vers l’avant.',
    goal: 'Atterrir talons en avant et passer le bassin par-dessus les traces sans poser les mains ni les fesses en arrière.',
    executionAndConditions:
      'D’abord à l’arrêt depuis un tapis épais (ou banc bas de 30 cm devant le sable), puis sur élan court de 8 appuis. Fosse de sable ratissée avec une zone de réception balisée ; chaque sauteur envoie les deux jambes tendues devant lui puis plie les genoux au contact en projetant les bras vers l’arrière-avant.',
    instructions: [
      'Envoyer les talons loin devant la verticale des hanches juste avant de toucher le sable.',
      'Dès que les talons touchent, plier les genoux et lancer les épaules en avant pour éviter de s’asseoir.'
    ],
    variables: {
      simplify: 'S’entraîner en saut sans élan depuis le bord de la fosse pour automatiser le ramené.',
      complexify: 'Valider ce ramené efficace sur un élan complet à haute vitesse.'
    },
    realizationCriteria: [
      'Talons parallèles attaquant le sable loin devant le centre de gravité.',
      'Compression active des genoux et sortie du bassin vers l’avant ou le côté.'
    ],
    successCriteria: [
      'Aucune trace de mains ou de fesses derrière l’empreinte des talons sur 4 essais sur 4.',
      'Gain mesuré par rapport au saut réceptionné jambes sous le corps.'
    ],
    differentiation: {
      beginner: 'Sauts pieds joints depuis le bord de fosse avec chute vers l’avant.',
      intermediate: 'Élan de 8 appuis avec réception groupée et sortie en avant.',
      advanced: 'Élan complet avec ramené maximal et esquive latérale des fesses.'
    },
    commonErrors: [
      { error: 'Toucher le sable jambes tendues et raides → chute immédiate en arrière sur les fesses.', remediation: 'Laisser les genoux s’effacer vers la poitrine au moment précis du contact.' },
      { error: 'Poser une main derrière soi par réflexe de peur.', remediation: 'Lancer les deux bras loin vers l’avant au moment où les pieds entrent dans le sable.' }
    ],
    evaluationAndSafety: 'Ameublir profondément le sable sur la zone d’impact ; observer systématiquement la trace la plus proche de la planche.',
    diagram: {
      court: 'longueur',
      caption: 'Atterrissage talons devant puis flexion active pour passer au-dessus des traces sans chute arrière',
      actors: [
        { x: 110, y: 100, role: 'attacker', label: 'S1' },
        { x: 238, y: 100, role: 'cone', label: 'APPEL' },
        { x: 326, y: 100, role: 'target', label: 'TALONS' },
        { x: 368, y: 100, role: 'cone', label: 'AVANT' }
      ],
      arrows: [
        { x1: 120, y1: 100, x2: 230, y2: 100, type: 'run' },
        { x1: 242, y1: 100, x2: 320, y2: 100, type: 'shot' },
        { x1: 332, y1: 100, x2: 360, y2: 100, type: 'pass' }
      ]
    }
  },
  {
    id: 'sl-17',
    chapterId: 'longueur',
    number: 17,
    theme: 'Réception fosse & Ramener',
    title: 'Réception esquivée latérale (« passer à côté de ses traces »)',
    objective: 'Maîtriser la technique avancée de sortie latérale du bassin pour éviter toute perte de mesure sur l’empreinte arrière.',
    goal: 'Sortir latéralement dès le contact des talons sans jamais laisser traîner les fesses derrière les pieds.',
    executionAndConditions:
      'Piste de 16 m, fosse large bien ratissée et deux plots placés sur le côté droit et gauche de la fosse à 4 m. Le sauteur choisit son côté de sortie préférentiel, touche le sable talons en avant et pivote souplement les genoux sur le côté pour laisser glisser le bassin au-delà des empreintes de pieds.',
    instructions: [
      'À l’instant où les talons marquent le sable, fléchir les genoux sur le côté vers le plot choisi.',
      'Garder les deux mains projetées en avant pour accompagner l’esquive.'
    ],
    variables: {
      simplify: 'Réaliser l’esquive latérale après un petit saut pieds joints depuis le bord.',
      complexify: 'Enchaîner après une course d’élan rapide de 12 appuis avec mesure exacte.'
    },
    realizationCriteria: [
      'Aucune empreinte corporelle en arrière de la trace des talons.',
      'Mouvement fluide sans torsion brutale du genou.'
    ],
    successCriteria: [
      'Réussite de l’esquive propre sur 3 sauts consécutifs.',
      'Distance mesurée strictement aux talons.'
    ],
    differentiation: {
      beginner: 'Sortie simple tout droit vers l’avant après flexion amortie.',
      intermediate: 'Esquive latérale sur élan court (8 appuis).',
      advanced: 'Esquive latérale automatique sur élan maximal en concours.'
    },
    commonErrors: [
      { error: 'Pivoter trop tôt en l’air avant que les pieds ne touchent le sable.', remediation: 'Attendre le contact réel des talons avant d’orienter les hanches sur le côté.' },
      { error: 'Laisser traîner la main intérieure derrière la ligne des pieds.', remediation: 'Projeter les deux mains vers la diagonale avant de sortie.' }
    ],
    evaluationAndSafety: 'Sable très souple et exempt de bordure dure près du point de sortie.',
    diagram: {
      court: 'longueur',
      caption: 'Atterrissage talons puis esquive latérale vers le plot pour protéger la marque maximale',
      actors: [
        { x: 100, y: 100, role: 'attacker', label: 'S1' },
        { x: 238, y: 100, role: 'cone', label: 'APPEL' },
        { x: 325, y: 100, role: 'target', label: 'IMPACT' },
        { x: 350, y: 54, role: 'cone', label: 'ESQ' }
      ],
      arrows: [
        { x1: 110, y1: 100, x2: 230, y2: 100, type: 'run' },
        { x1: 242, y1: 100, x2: 320, y2: 100, type: 'shot' },
        { x1: 326, y1: 96, x2: 348, y2: 60, type: 'pass' }
      ]
    }
  },
  {
    id: 'sl-18',
    chapterId: 'longueur',
    number: 18,
    theme: 'Réception fosse & Ramener',
    title: 'Défi de zone cible dans le sable (contrat d’atterrissage)',
    objective: 'Associer régularité d’élan, propulsion et réception contrôlée pour atteindre une zone définie.',
    goal: 'Poser les deux pieds ensemble dans sa zone cible de 50 cm et en sortir proprement par l’avant.',
    executionAndConditions:
      'Piste complète avec 4 zones de couleurs balisées par des coupelles sur le côté du sable (Zone A : 2,80–3,30 m ; Zone B : 3,30–3,80 m ; Zone C : 3,80–4,30 m ; Zone D : > 4,30 m). Chaque élève annonce sa zone cible avant de s’élancer et cherche à y poser simultanément ses deux pieds.',
    instructions: [
      'Ne pas freiner si la vitesse vous porte au-delà de la zone : poursuivez la poussée !',
      'Réceptionner pieds joints et parallèles pour que les deux marques restent dans la même zone.'
    ],
    variables: {
      simplify: 'Élargir chaque zone cible à 80 cm de profondeur.',
      complexify: 'Valider deux sauts consécutifs dans la zone supérieure à son record de début de cycle.'
    },
    realizationCriteria: [
      'Impulsion sans mordu et trajectoire équilibrée.',
      'Pieds réunis au moment de l’impact dans le sable.'
    ],
    successCriteria: [
      '3 sauts validés sans chute arrière ni mordu.',
      'Progression vers la zone supérieure au cours de la séance.'
    ],
    differentiation: {
      beginner: 'Validation d’une réception stable en Zone A ou B.',
      intermediate: 'Validation d’une réception en Zone C avec ramené actif.',
      advanced: 'Atteinte de la Zone D avec esquive propre.'
    },
    commonErrors: [
      { error: 'Atterrir un pied devant l’autre (perte de 30 à 40 cm sur le pied arrière).', remediation: 'Réunir activement les genoux et les chevilles à la fin du vol.' },
      { error: 'Freiner volontairement pour tomber dans la zone choisie.', remediation: 'Toujours viser la zone supérieure si la zone actuelle est trop facile.' }
    ],
    evaluationAndSafety: 'Aucun plot rigide à l’intérieur même de la fosse ; poser les coupelles uniquement sur la bordure extérieure.',
    diagram: {
      court: 'longueur',
      caption: 'Zones de distance balisées en bordure de fosse pour valider les contrats d’atterrissage',
      zones: [
        { x: 262, y: 46, w: 30, h: 108, label: 'Z-A', tone: 'emerald' },
        { x: 294, y: 46, w: 30, h: 108, label: 'Z-B', tone: 'blue' },
        { x: 326, y: 46, w: 30, h: 108, label: 'Z-C', tone: 'amber' },
        { x: 358, y: 46, w: 24, h: 108, label: 'Z-D', tone: 'rose' }
      ],
      actors: [
        { x: 80, y: 100, role: 'attacker', label: 'S1' },
        { x: 238, y: 100, role: 'cone', label: 'APPEL' }
      ],
      arrows: [
        { x1: 90, y1: 100, x2: 230, y2: 100, type: 'run' },
        { x1: 242, y1: 100, x2: 336, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'sl-19',
    chapterId: 'longueur',
    number: 19,
    theme: 'Réception fosse & Ramener',
    title: 'Concours par équipes cumulées (Relais Longueur)',
    objective: 'Maintenir une exigence technique maximale (zéro mordu, réception propre) sous contrainte collective.',
    goal: 'Additionner les longueurs valides des 4 coéquipiers sans subir de pénalité de mordu ni de chute arrière.',
    executionAndConditions:
      'Piste complète et fosse ratissée, équipes équilibrées de 4 sauteurs disposant chacune de 2 passages par élève (8 sauts par équipe). Un élève juge de planche et deux mesureurs au décamètre valident chaque essai ; tout essai mordu compte zéro mètre pour l’équipe.',
    instructions: [
      'Sécuriser votre premier essai grâce à vos marques fiables pour apporter des mètres à l’équipe.',
      'Sur le second essai, engager pleinement l’élan et le ramené pour maximiser le total.'
    ],
    variables: {
      simplify: 'Compter un bonus de 20 cm pour chaque réception sans chute arrière.',
      complexify: 'Tous les essais mordus retirent 50 cm au cumul collectif (gestion du risque).'
    },
    realizationCriteria: [
      'Respect des marques étalonnées sous pression du score.',
      'Sortie systématique par l’avant après mesure.'
    ],
    successCriteria: [
      'Zéro essai nul (mordu) sur le 1er tour de l’équipe.',
      'Cumul collectif en progression entre le 1er et le 2e tour.'
    ],
    differentiation: {
      beginner: 'Tolérance de zone de 35 cm en 1re manche puis 25 cm.',
      intermediate: 'Planche officielle de 20 cm avec mesure exacte au cm près.',
      advanced: 'Optimisation des marques entre les deux essais avec coaching du groupe.'
    },
    commonErrors: [
      { error: 'Prendre trop de risques dès le 1er essai et offrir 0 m à l’équipe.', remediation: 'Assurer la marque dès l’échauffement avant le départ du concours.' },
      { error: 'Oublier de ratisser entre deux équipes et fausser la trace.', remediation: 'Désigner un responsable de râteau fixe par équipe.' }
    ],
    evaluationAndSafety: 'Attendre le signal « Piste libre ! » du juge avant de démarrer sa course d’élan.',
    diagram: {
      court: 'longueur',
      caption: 'Concours collectif par équipes de 4 avec juge de planche, mesureurs et ratisseur',
      actors: [
        { x: 60, y: 100, role: 'attacker', label: 'E1' },
        { x: 40, y: 100, role: 'attacker', label: 'E2' },
        { x: 238, y: 146, role: 'coach', label: 'PLANCHE' },
        { x: 315, y: 170, role: 'coach', label: 'MESURE' },
        { x: 356, y: 36, role: 'coach', label: 'RATEAU' }
      ],
      arrows: [
        { x1: 70, y1: 100, x2: 230, y2: 100, type: 'run' },
        { x1: 242, y1: 100, x2: 315, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'sl-20',
    chapterId: 'longueur',
    number: 20,
    theme: 'Réception fosse & Ramener',
    title: 'Concours officiel de référence en 3 essais mesurés',
    objective: 'Évaluer conjointement la performance brute et la maîtrise des 4 observables techniques du saut en longueur.',
    goal: 'Réaliser sa meilleure performance réglementaire sur 3 essais tout en validant les 4 critères de processus.',
    executionAndConditions:
      'Installation officielle complète (piste d’élan 30 m, planche 20 cm, fosse ratissée, décamètre, drapeau blanc/rouge). Organisation par vagues de 8 sauteurs : la vague active réalise 3 essais en rotation pendant que les pairs assurent les rôles de juge planche, mesureur, secrétaire et observateur sur grille.',
    instructions: [
      'Vérifier vos marques avant votre 1er essai et rester concentré sur le rythme final.',
      'En tant qu’observateur, évaluer la course, l’impulsion, l’envol et la réception sur la grille.'
    ],
    variables: {
      simplify: 'Autoriser une bande de tolérance blanche de 30 cm devant la ligne limite.',
      complexify: 'Appliquer strictement le règlement officiel avec mesure au centimètre depuis l’empreinte la plus proche.'
    },
    realizationCriteria: [
      'Course accélérée sans décélération, impulsion nette sur planche.',
      'Envol équilibré et réception stable avec sortie avant.'
    ],
    successCriteria: [
      'Au moins 2 essais valides sur 3 sans mordre.',
      'Validation de 3 ou 4 critères positifs sur la grille d’observation.'
    ],
    differentiation: {
      beginner: '3 essais avec zone d’appel confortable et accent sur l’équilibre.',
      intermediate: '3 essais réglementaires avec objectif de record personnel.',
      advanced: 'Concours complet avec finale à 1 essai supplémentaire pour les meilleures progressions.'
    },
    commonErrors: [
      { error: 'Tirer le décamètre de travers (mesure fausse).', remediation: 'Tendre le ruban perpendiculairement à la ligne d’appel et lire le 0 au sable.' },
      { error: 'Oublier la trace la plus proche (talon ou main arrière) lors de la lecture.', remediation: 'Planter le repère exactement à l’arrière de la marque la plus proche de la planche.' }
    ],
    evaluationAndSafety: 'Ratissage obligatoire après chaque saut ; saisie des scores et critères sur la grille de l’APS.',
    diagram: {
      court: 'longueur',
      caption: 'Concours officiel en 3 essais avec jury élève complet (planche, mesure, râteau, observation)',
      actors: [
        { x: 48, y: 100, role: 'attacker', label: 'S1' },
        { x: 238, y: 100, role: 'target', label: '20cm' },
        { x: 238, y: 152, role: 'coach', label: 'JUGE' },
        { x: 315, y: 174, role: 'coach', label: 'MES' },
        { x: 358, y: 174, role: 'coach', label: 'OBS' }
      ],
      arrows: [
        { x1: 58, y1: 100, x2: 230, y2: 100, type: 'run' },
        { x1: 242, y1: 100, x2: 332, y2: 100, type: 'shot' }
      ]
    }
  }
];

export const HAUTEUR_SITUATIONS: SituationSheet[] = [
  {
    id: 'sh-01',
    chapterId: 'hauteur',
    number: 1,
    theme: 'Course d’élan en J / courbe',
    title: 'Découverte de l’inclinaison en courbe (slalom et cercles)',
    objective: 'Ressentir l’inclinaison naturelle du corps vers l’intérieur du virage sans casser la taille.',
    goal: 'Courir en cercle puis en J à allure fluide en conservant un buste gainé incliné vers le centre.',
    executionAndConditions:
      'Aire gazonnée ou plateau de 20 × 20 m équipé de 2 cercles concentriques de plots (rayon 5 m et 7 m) et d’un tapis de saut en sortie. Groupes de 8 sauteurs évoluant en flux continu sur deux cercles (sens horaire puis anti-horaire pour identifier le sens préférentiel).',
    instructions: [
      'Laisser tout le corps (des chevilles à la tête) pencher légèrement vers le centre du cercle.',
      'Ne pas plier la taille : restez grand et fluide dans la courbe.'
    ],
    variables: {
      simplify: 'Courir à vitesse modérée sur un grand cercle de 8 m de rayon.',
      complexify: 'Accélérer progressivement sur les 5 derniers appuis du virage jusqu’à simuler un appel vertical.'
    },
    realizationCriteria: [
      'Corps incliné d’un bloc vers l’intérieur du cercle (pas de buste cassé vers l’extérieur).',
      'Appuis actifs sur l’avant-pied avec genoux hauts.'
    ],
    successCriteria: [
      'Identification du sens de courbe le plus confortable (gauche ou droite).',
      'Transition fluide ligne droite → courbe sans perte d’équilibre.'
    ],
    differentiation: {
      beginner: 'Courbe large à allure de trot régulier sans saut final.',
      intermediate: 'Accélération en courbe avec impulsion verticale sur le dernier appui.',
      advanced: 'Enchaînement 4 appuis rectilignes + 5 appuis courbes en J à vitesse d’appel.'
    },
    commonErrors: [
      { error: 'Pencher uniquement la tête ou les épaules en laissant les hanches dehors.', remediation: 'Demander de regarder la ligne courbe devant soi en gardant le bassin engagé.' },
      { error: 'Ralentir brutalement à l’entrée de la courbe.', remediation: 'Conserver une fréquence de pas vive et régulière sur les plots.' }
    ],
    evaluationAndSafety: 'Sol sec non glissant ; espacer les coureurs de 3 m pour éviter tout contact.',
    diagram: {
      court: 'hauteur',
      caption: 'Course en cercle et en J balisée par des plots pour sentir l’inclinaison centrifuge',
      actors: [
        { x: 70, y: 162, role: 'attacker', label: 'S1' },
        { x: 130, y: 158, role: 'cone' },
        { x: 185, y: 138, role: 'cone' },
        { x: 222, y: 105, role: 'cone' },
        { x: 145, y: 95, role: 'coach', label: 'CENTRE' }
      ],
      arrows: [
        { x1: 80, y1: 162, x2: 180, y2: 138, type: 'run' },
        { x1: 185, y1: 138, x2: 228, y2: 96, type: 'run' }
      ]
    }
  },
  {
    id: 'sh-02',
    chapterId: 'hauteur',
    number: 2,
    theme: 'Course d’élan en J / courbe',
    title: 'Balisage de la course d’élan en J (3 pas droits + 4 pas courbes)',
    objective: 'Construire une trajectoire en J géométriquement fiable pour arriver parallèlement au tapis à l’appel.',
    goal: 'Suivre exactement les marques du J sur 7 appuis et prendre son appel au point idéal face au premier tiers du tapis.',
    executionAndConditions:
      'Aire d’élan du sautoir avec un parcours en J tracé à la craie ou par 7 plots plats (3 premiers appuis en ligne droite perpendiculaire à la ligne du tapis, puis 4 appuis courbes amenant vers le premier tiers du matelas). Sauteurs répartis selon leur côté d’élan (côté gauche pour appel pied gauche, côté droit pour appel pied droit) et passage sur élastique bas.',
    instructions: [
      'Démarrer droit sur les 3 premiers repères puis entrer progressivement dans la courbe.',
      'À l’appel, vos épaules doivent se retrouver presque parallèles au tapis, jamais face à lui.'
    ],
    variables: {
      simplify: 'Démarrer directement au début de la courbe sur 5 appuis uniquement.',
      complexify: 'Retirer les plots intermédiaires en ne conservant que le point de départ et le point d’appel.'
    },
    realizationCriteria: [
      'Trajectoire régulière en J respectée sans couper la courbe en ligne droite.',
      'Point d’appel situé à 60–80 cm devant l’élastique (premier tiers du tapis).'
    ],
    successCriteria: [
      '4 prises d’appel consécutives sur la zone cible sans piétiner.',
      'Direction d’élan conservant l’inclinaison jusqu’au dernier appui.'
    ],
    differentiation: {
      beginner: 'Courbe guidée par coupelles plates visibles avec appel sur élastique bas.',
      intermediate: 'Élan en J complet de 7–8 appuis avec franchissement dos ou ciseau.',
      advanced: 'Élan dynamique de 9 appuis avec accélération continue dans la courbe.'
    },
    commonErrors: [
      { error: 'Couper la courbe pour foncer tout droit face à la barre.', remediation: 'Placer un plot haut à l’intérieur de la courbe qu’il faut contourner.' },
      { error: 'Arriver trop près de la barre à l’appel.', remediation: 'Reculer toute la courbe de 40 cm par rapport aux poteaux.' }
    ],
    evaluationAndSafety: 'Utiliser uniquement des coupelles plates souples (aucun plot haut sur la zone d’appel).',
    diagram: {
      court: 'hauteur',
      caption: 'Course en J : 3 appuis rectilignes suivis de 4 appuis courbes vers le premier tiers du tapis',
      actors: [
        { x: 58, y: 170, role: 'attacker', label: 'S1' },
        { x: 118, y: 168, role: 'cone', label: '1' },
        { x: 172, y: 152, role: 'cone', label: '2' },
        { x: 212, y: 118, role: 'cone', label: '3' },
        { x: 226, y: 84, role: 'target', label: 'APPEL' }
      ],
      arrows: [
        { x1: 68, y1: 170, x2: 118, y2: 168, type: 'run' },
        { x1: 118, y1: 168, x2: 172, y2: 152, type: 'run' },
        { x1: 172, y1: 152, x2: 224, y2: 88, type: 'run' },
        { x1: 228, y1: 84, x2: 288, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'sh-03',
    chapterId: 'hauteur',
    number: 3,
    theme: 'Course d’élan en J / courbe',
    title: 'Étalonnage de la marque de départ en hauteur',
    objective: 'Trouver sa marque exacte pour arriver sur le pied extérieur au bon endroit sans ajuster ses pas.',
    goal: 'Arriver sur la zone d’appel cible (cercle tracé au sol) sur 4 essais de suite à vitesse d’élan.',
    executionAndConditions:
      'Aire d’élan complète équipée d’un cercle d’appel de 40 cm tracé à 70 cm devant la ligne des poteaux, craies de couleur et binômes. Le sauteur part de sa marque estimée en J, l’observateur note l’écart exact au cercle et décale le point de départ d’autant avant le passage suivant.',
    instructions: [
      'Partir toujours du même pied en conservant le même rythme d’accélération.',
      'Ne pas regarder la zone d’appel dans les 2 derniers pas : gardez les yeux vers le sommet du poteau opposé.'
    ],
    variables: {
      simplify: 'Étalonner sur 5 appuis uniquement depuis l’entrée de courbe.',
      complexify: 'Valider deux marques différentes (7 appuis et 9 appuis) selon la hauteur de barre.'
    },
    realizationCriteria: [
      'Pied d’appel posé au centre du cercle sans piétinement ni ralentissement.',
      'Orientation tangentielle du pied d’appel (pointe dirigée vers le poteau opposé).'
    ],
    successCriteria: [
      'Marque stabilisée et mesurée (ex. 8 m en arrière et 3 m sur le côté).',
      '4 appels consécutifs validés dans le cercle.'
    ],
    differentiation: {
      beginner: 'Marque sur 5 appuis avec cercle cible de 60 cm.',
      intermediate: 'Marque sur 7 appuis avec cercle de 40 cm.',
      advanced: 'Marque complète sur 9 appuis avec rythme rapide et courbe serrée.'
    },
    commonErrors: [
      { error: 'Orienter la pointe du pied d’appel directement face au matelas.', remediation: 'Tracer une flèche au sol orientée vers le poteau opposé pour guider l’axe du pied.' },
      { error: 'Raccourcir les deux dernières foulées par crainte de toucher le tapis.', remediation: 'Vérifier que la zone d’appel est bien à 70–80 cm devant l’élastique.' }
    ],
    evaluationAndSafety: 'Vérifier que le tapis est correctement sanglé ; aucun passage pendant la course d’un camarade.',
    diagram: {
      court: 'hauteur',
      caption: 'Étalonnage de la marque en J avec flèche d’orientation du pied d’appel vers le poteau opposé',
      actors: [
        { x: 52, y: 170, role: 'cone', label: 'MARQUE' },
        { x: 64, y: 168, role: 'attacker', label: 'S1' },
        { x: 224, y: 86, role: 'target', label: 'CERCLE' },
        { x: 215, y: 140, role: 'coach', label: 'OBS' }
      ],
      arrows: [
        { x1: 74, y1: 168, x2: 175, y2: 146, type: 'run' },
        { x1: 175, y1: 146, x2: 224, y2: 90, type: 'run' },
        { x1: 226, y1: 86, x2: 242, y2: 56, type: 'pass' }
      ]
    }
  },
  {
    id: 'sh-04',
    chapterId: 'hauteur',
    number: 4,
    theme: 'Course d’élan en J / courbe',
    title: 'Accélération progressive et entrée fluide dans le virage',
    objective: 'Éviter la cassure de vitesse au passage entre la partie droite et la courbe de l’élan en J.',
    goal: 'Accélérer continuellement de l’appui 1 à l’appui 7 sans décélérer avant l’impulsion.',
    executionAndConditions:
      'Aire d’élan avec une bande d’accélération de 3 pas droits + 5 pas courbes et deux plots de transition marqués « Accélérer ici ». Chaque sauteur effectue la course en J avec un élastique tendu à hauteur facile pour se concentrer exclusivement sur le rythme de course.',
    instructions: [
      'Pousser en ligne droite sur les 3 premiers pas puis « enchaîner en glissant » dans la courbe.',
      'Le dernier pas doit être le plus rapide et le plus tonique, jamais le plus lent.'
    ],
    variables: {
      simplify: 'Travailler d’abord à vide sans franchissement de l’élastique (impulsion verticale à côté du tapis).',
      complexify: 'Réaliser l’élan rapide avec franchissement d’une barre ou d’un élastique à hauteur moyenne.'
    },
    realizationCriteria: [
      'Fréquence des appuis croissante jusqu’au pied d’appel.',
      'Buste légèrement incliné à l’intérieur de la courbe jusqu’au bout.'
    ],
    successCriteria: [
      'Aucun freinage perceptible sur les deux derniers appuis.',
      'Franchissement fluide vers le centre du tapis.'
    ],
    differentiation: {
      beginner: 'Vitesse contrôlée à 75 % avec accent sur la fluidité sans arrêt.',
      intermediate: 'Vitesse progressive à 85–90 % sur 7 appuis avec franchissement dorsal.',
      advanced: 'Vitesse élevée avec avant-dernière foulée rasante et blocage tonique.'
    },
    commonErrors: [
      { error: 'Marquer un temps d’arrêt à l’entrée de la courbe pour « viser » le tapis.', remediation: 'Compter à voix haute « 1-2-3-4-5-6-HOP ! » sur un tempo accéléré.' },
      { error: 'Sortir de la courbe à l’extérieur par excès de vitesse.', remediation: 'Engager le bras intérieur et l’épaule intérieure légèrement vers le centre du virage.' }
    ],
    evaluationAndSafety: 'Contrôler le rythme sonore des pas ; tapis libre avant chaque tentative.',
    diagram: {
      court: 'hauteur',
      caption: 'Porte d’entrée de courbe marquant le passage fluide sans rupture de rythme',
      zones: [
        { x: 135, y: 130, w: 48, h: 40, label: 'TRANSITION', tone: 'amber' }
      ],
      actors: [
        { x: 54, y: 168, role: 'attacker', label: 'S1' },
        { x: 224, y: 86, role: 'target', label: 'APPEL' }
      ],
      arrows: [
        { x1: 64, y1: 168, x2: 158, y2: 152, type: 'run' },
        { x1: 158, y1: 152, x2: 222, y2: 88, type: 'shot' },
        { x1: 226, y1: 86, x2: 296, y2: 100, type: 'pass' }
      ]
    }
  },
  {
    id: 'sh-05',
    chapterId: 'hauteur',
    number: 5,
    theme: 'Course d’élan en J / courbe',
    title: 'Double côté d’élan : choix définitif de son couloir préférentiel',
    objective: 'Maîtriser le lien mécanique entre pied d’appel et côté d’arrivée au sautoir.',
    goal: 'Valider son couloir d’élan (gauche si pied d’appel droit, droite si pied d’appel gauche) sur 4 sauts.',
    executionAndConditions:
      'Sautoir central aménagé avec deux tracés en J symétriques (couloir gauche pour appel pied droit, couloir droit pour appel pied gauche) et un élastique bas à 90 cm. Les élèves en phase de consolidation testent 2 passages d’un côté pour vérifier la règle du « pied extérieur » puis s’ancrent sur leur côté définitif.',
    instructions: [
      'Le pied qui pousse doit toujours être le plus éloigné du tapis (pied extérieur) afin de laisser le genou intérieur monter librement.',
      'Si vous sautez du pied gauche, vous devez courir par le côté droit du tapis.'
    ],
    variables: {
      simplify: 'Franchir en ciseau sur les deux tracés à hauteur très basse (70 cm).',
      complexify: 'Valider la rotation dorsale automatique sur son côté préférentiel sur élastique à 1,05 m.'
    },
    realizationCriteria: [
      'Cohérence absolue entre côté d’élan et pied d’appel extérieur.',
      'Rotation naturelle du dos vers le tapis dès la montée du genou intérieur.'
    ],
    successCriteria: [
      'Aucun appel du mauvais pied (pied intérieur) sur 4 essais.',
      'Orientation naturelle du corps parallèle à la barre au décollage.'
    ],
    differentiation: {
      beginner: 'Repérage guidé sur élastique bas en ciseau ou dos.',
      intermediate: 'Ancrage du côté préférentiel en Fosbury sur élastique moyen.',
      advanced: 'Optimisation de l’angle d’attaque du J selon la hauteur de barre.'
    },
    commonErrors: [
      { error: 'Prendre appel du pied proche du tapis (le dos tourne du mauvais côté).', remediation: 'Placer un plot devant le pied intérieur pour obliger l’appui sur le pied extérieur.' },
      { error: 'Se sentir gêné en courbe.', remediation: 'Agrandir le rayon de la courbe de 1 mètre pour retrouver de l’aisance.' }
    ],
    evaluationAndSafety: 'Organiser les passages par côté (d’abord tous les gauchers d’appel, puis tous les droitiers) pour fluidifier la circulation.',
    diagram: {
      court: 'hauteur',
      caption: 'Double tracé symétrique en J : côté droit (appel pied G) et côté gauche (appel pied D)',
      actors: [
        { x: 64, y: 170, role: 'attacker', label: 'APP. G' },
        { x: 64, y: 30, role: 'passer', label: 'APP. D' },
        { x: 226, y: 84, role: 'target', label: 'EXT G' },
        { x: 226, y: 116, role: 'target', label: 'EXT D' }
      ],
      arrows: [
        { x1: 74, y1: 170, x2: 222, y2: 88, type: 'run' },
        { x1: 74, y1: 30, x2: 222, y2: 112, type: 'pass' }
      ]
    }
  },
  {
    id: 'sh-06',
    chapterId: 'hauteur',
    number: 6,
    theme: 'Impulsion pied extérieur & Montée genou',
    title: 'Saut en ciseau costal avec impulsion verticale pure',
    objective: 'Dissocier l’impulsion verticale de la bascule arrière prématurée et automatiser l’appel du pied extérieur.',
    goal: 'Franchir la barre en ciseau et atterrir debout ou assis sur le tapis face à la direction de course.',
    executionAndConditions:
      'Sautoir complet avec tapis bas ou matelas standard, élastique tendu entre 80 cm et 1,10 m et tracé d’élan oblique rectiligne à 35°. Les élèves s’élancent sur 5 à 7 appuis, impulsent du pied extérieur en montant très haut la jambe intérieure tendue ou fléchie puis passent l’autre jambe en ciseau.',
    instructions: [
      'Rester parfaitement vertical à l’appel, sans vous jeter vers le tapis !',
      'Monter d’abord la jambe intérieure au-dessus de l’élastique puis enchaîner avec la jambe d’appel.'
    ],
    variables: {
      simplify: 'Élastique très bas (60 cm) et approche sur 4 appuis lents.',
      complexify: 'Réaliser le ciseau sur 7 appuis rapides en touchant un repère haut avec la tête avant de retomber.'
    },
    realizationCriteria: [
      'Impulsion déclenchée uniquement sur le pied extérieur.',
      'Tronc vertical et tête haute tout au long du franchissement.'
    ],
    successCriteria: [
      'Franchissement propre sans toucher l’élastique sur 3 essais.',
      'Atterrissage équilibré sur le tapis sans chute en arrière.'
    ],
    differentiation: {
      beginner: 'Ciseau sur élastique à 70–80 cm à vitesse modérée.',
      intermediate: 'Ciseau dynamique à 95–110 cm avec montée active des bras.',
      advanced: 'Ciseau élevé servant de tremplin pour déclencher la rotation dorsale.'
    },
    commonErrors: [
      { error: 'Sauter à deux pieds au lieu d’un seul pied extérieur.', remediation: 'Compter « un pas devant, l’autre monte ! » sur la dernière foulée.' },
      { error: 'Se coucher sur le côté avant même d’avoir franchi la hauteur.', remediation: 'Garder le buste droit et viser la réception assise droite.' }
    ],
    evaluationAndSafety: 'Vérifier que la réception se fait bien au centre du tapis (jamais près du bord).',
    diagram: {
      court: 'hauteur',
      caption: 'Approche oblique à 35° et franchissement vertical en ciseau costal sur élastique',
      actors: [
        { x: 100, y: 155, role: 'attacker', label: 'S1' },
        { x: 226, y: 82, role: 'target', label: 'PIED EXT' },
        { x: 292, y: 100, role: 'mat', label: 'RECEPT' }
      ],
      arrows: [
        { x1: 110, y1: 155, x2: 222, y2: 86, type: 'run' },
        { x1: 230, y1: 82, x2: 290, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'sh-07',
    chapterId: 'hauteur',
    number: 7,
    theme: 'Impulsion pied extérieur & Montée genou',
    title: 'Montée du genou libre croisé (« genou vers l’épaule opposée »)',
    objective: 'Déclencher automatiquement la rotation dorsale en utilisant la montée croisée du genou intérieur.',
    goal: 'Pivoter naturellement le dos face au tapis dès le décollage sans tourner la tête ou les pieds à l’avance.',
    executionAndConditions:
      'Sautoir avec élastique bas (85–95 cm) et tracé en J sur 5 pas courbes. Au moment de poser le pied extérieur à l’appel, le sauteur lance activement le genou de sa jambe libre (intérieure) vers le haut et légèrement vers l’extérieur (en direction du poteau de départ) pour pivoter de dos face à la barre.',
    instructions: [
      'Ne regardez pas le tapis en tournant le buste avant de sauter : montez droit et pivotez par le genou.',
      'Laissez le genou libre mener votre bassin face au ciel.'
    ],
    variables: {
      simplify: 'Réaliser l’exercice à l’arrêt en 1 pas devant le tapis pour sentir la rotation sur tapis.',
      complexify: 'Enchaîner sur courbe complète de 7 appuis à vitesse dynamique.'
    },
    realizationCriteria: [
      'Pied d’appel posé tangentiellement (jamais tourné vers le tapis).',
      'Rotation complète de 90° effectuée en l’air par la montée croisée du genou.'
    ],
    successCriteria: [
      'Arrivée spontanée sur le haut du dos au centre du tapis.',
      'Absence de « plongeon » latéral sur la hanche.'
    ],
    differentiation: {
      beginner: '1 pas + impulsion sur tapis haut sans barre pour sentir le quart de tour.',
      intermediate: '5 pas courbes avec élastique à 90 cm et atterrissage dos.',
      advanced: '7 appuis complets en J avec attaque haute du genou et rotation rapide.'
    },
    commonErrors: [
      { error: 'Tourner le dos avant de sauter (perte totale de hauteur).', remediation: 'Exiger de rester de profil au moment où le pied touche le sol et sauter vers le haut.' },
      { error: 'Tomber sur l’épaule ou la hanche latéralement.', remediation: 'Conduire le genou libre bien haut devant soi avant d’ouvrir les épaules.' }
    ],
    evaluationAndSafety: 'Élastique souple obligatoire ; observer la trajectoire verticale avant rotation.',
    diagram: {
      court: 'hauteur',
      caption: 'Impulsion verticale pied extérieur + montée croisée du genou générant la rotation dorsale',
      actors: [
        { x: 135, y: 152, role: 'attacker', label: 'S1' },
        { x: 226, y: 84, role: 'target', label: 'APPEL' },
        { x: 284, y: 100, role: 'passer', label: 'DOS' }
      ],
      arrows: [
        { x1: 144, y1: 148, x2: 222, y2: 88, type: 'run' },
        { x1: 230, y1: 84, x2: 280, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'sh-08',
    chapterId: 'hauteur',
    number: 8,
    theme: 'Impulsion pied extérieur & Montée genou',
    title: 'Synchronisation bras-genou à la verticale sous cible haute',
    objective: 'Maximiser la hauteur du centre de gravité à l’appel en bloquant les deux bras vers le haut.',
    goal: 'Toucher un ballon ou fanion suspendu à la verticale du point d’appel avant de basculer sur le tapis.',
    executionAndConditions:
      'Aire du sautoir sans barre ou avec élastique très bas, perche souple tenant un repère mousse suspendu à 60 cm devant le tapis et 2,30 m à 2,60 m de haut. Sauteurs en 2 groupes réalisant 5 appuis courbes pour venir toucher la cible vers le haut avec les doigts juste avant la rotation.',
    instructions: [
      'Bloquer les bras au niveau des oreilles comme si vous vouliez attraper un rebond.',
      'Ne basculez les épaules en arrière qu’après avoir touché la cible.'
    ],
    variables: {
      simplify: 'Réaliser le saut depuis 3 pas de courbe avec réception debout ou assise.',
      complexify: 'Toucher la cible puis exécuter immédiatement un franchissement dorsal sur élastique à 1,05 m.'
    },
    realizationCriteria: [
      'Double armé des bras vers le haut synchrone avec l’impulsion du pied.',
      'Extension complète de la jambe d’appui au décollage.'
    ],
    successCriteria: [
      'Contact franc avec la cible verticale sur 3 sauts sur 4.',
      'Atterrissage sécurisé bien centré sur le matelas.'
    ],
    differentiation: {
      beginner: 'Cible réglée à hauteur facile pour fixer le geste des bras.',
      intermediate: 'Cible relevée de 15 cm avec enchaînement rotation dorsale.',
      advanced: 'Cible haute associée au franchissement d’une barre réelle.'
    },
    commonErrors: [
      { error: 'Laisser les bras pendre ou n’en monter qu’un seul faiblement.', remediation: 'Armer les deux coudes en arrière sur l’avant-dernier pas puis lancer ensemble.' },
      { error: 'Sauter en direction de la cible en avançant trop tôt vers le tapis.', remediation: 'Placer la cible exactement à la verticale de la zone d’appel.' }
    ],
    evaluationAndSafety: 'Le porteur de perche reste à l’extérieur de la trajectoire ; réception toujours centrée sur le matelas.',
    diagram: {
      court: 'hauteur',
      caption: 'Ballon cible à la verticale du point d’appel pour synchroniser poussée et blocage des bras',
      actors: [
        { x: 140, y: 150, role: 'attacker', label: 'S1' },
        { x: 226, y: 84, role: 'ball' },
        { x: 215, y: 40, role: 'coach', label: 'PERCHE' },
        { x: 295, y: 100, role: 'mat', label: 'TAPIS' }
      ],
      arrows: [
        { x1: 148, y1: 146, x2: 222, y2: 88, type: 'run' },
        { x1: 228, y1: 84, x2: 290, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'sh-09',
    chapterId: 'hauteur',
    number: 9,
    theme: 'Impulsion pied extérieur & Montée genou',
    title: 'Appel depuis un tremplin plat ou plinthe de 15 cm',
    objective: 'Offrir un surcroît de temps de suspension afin d’organiser sereinement le passage dorsal.',
    goal: 'Prendre un appel dynamique sur la rehausse en montant verticalement avant de basculer en arrière.',
    executionAndConditions:
      'Sautoir équipé d’un tremplin plat antidérapant ou banc bas très stable (15 cm) calé à 70 cm devant l’élastique (hauteur 1,10 m à 1,35 m). Approche sur 5 appuis courbes à allure modérée avec contrôle strict du placement de la jambe d’appel sur le plateau.',
    instructions: [
      'Poser tout le pied sur la planche sans en glisser et pousser vers le plafond.',
      'Profiter du temps supplémentaire en l’air pour sentir le bassin monter au-dessus de l’élastique.'
    ],
    variables: {
      simplify: 'Utiliser une rehausse large de 10 cm et un élastique à 95 cm.',
      complexify: 'Alterner un saut avec rehausse et un saut depuis le sol sur la même hauteur d’élastique.'
    },
    realizationCriteria: [
      'Poussée verticale nette sans freinage devant le tremplin.',
      'Trajectoire haute en cloche au-dessus du plan de l’élastique.'
    ],
    successCriteria: [
      '3 franchissements dorsaux réussis sans écraser l’élastique.',
      'Transfert réussi lors du passage à plat au sol.'
    ],
    differentiation: {
      beginner: 'Rehausse basse sécurisée pour apprivoiser l’envol dorsal.',
      intermediate: 'Alternance rehausse / sol pour stabiliser la hauteur de trajectoire.',
      advanced: 'Sans rehausse à vitesse d’élan complète.'
    },
    commonErrors: [
      { error: 'Sauter trop loin au-delà du tapis par excès d’élan sur le tremplin.', remediation: 'Réduire la course d’élan à 5 pas modérés lors de l’usage de la rehausse.' },
      { error: 'Hésiter au dernier pas et poser le mauvais pied.', remediation: 'Matérialiser les 3 derniers appuis au sol jusqu’au plateau.' }
    ],
    evaluationAndSafety: 'Vérifier impérativement la stabilité et l’antidérapance du tremplin avant chaque série.',
    diagram: {
      court: 'hauteur',
      caption: 'Rehausse antidérapante sécurisée de 15 cm augmentant le temps de vol pour organiser le pont',
      actors: [
        { x: 145, y: 148, role: 'attacker', label: 'S1' },
        { x: 224, y: 88, role: 'mat', label: '15cm' },
        { x: 295, y: 100, role: 'passer', label: 'VOL' }
      ],
      arrows: [
        { x1: 152, y1: 144, x2: 218, y2: 94, type: 'run' },
        { x1: 230, y1: 88, x2: 290, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'sh-10',
    chapterId: 'hauteur',
    number: 10,
    theme: 'Impulsion pied extérieur & Montée genou',
    title: 'Multi-bonds en courbe + impulsion saut en hauteur',
    objective: 'Maintenir la tension élastique et l’alignement du pied dans les appuis courbes finaux.',
    goal: 'Enchaîner 3 foulées bondissantes le long de la courbe en J et déclencher une impulsion verticale.',
    executionAndConditions:
      'Aire d’élan en J balisée par 4 cerceaux plats posés le long de la courbe jusqu’à la zone d’appel face à un élastique bas (90 cm). Les sauteurs démarrent en trot léger et rebondissent d’un cerceau à l’autre jusqu’à s’envoler sur le tapis.',
    instructions: [
      'Rester tonique sur les chevilles à chaque cerceau tout en maintenant l’inclinaison intérieure.',
      'Sur le dernier cerceau, bloquer le genou libre très haut vers le ciel.'
    ],
    variables: {
      simplify: 'Réduire à 2 bonds avant l’appel sans élastique.',
      complexify: 'Accélérer la cadence des bonds et franchir un élastique à hauteur moyenne.'
    },
    realizationCriteria: [
      'Maintien de l’inclinaison en courbe pendant les bonds.',
      'Impulsion finale rapide sans écrasement du genou.'
    ],
    successCriteria: [
      'Enchaînement fluide dans les 4 cerceaux sans sortie de trajectoire.',
      'Réception centrée sur le haut du dos.'
    ],
    differentiation: {
      beginner: 'Bonds lents avec cerceaux espacés de 1,40 m.',
      intermediate: 'Bonds dynamiques sur cerceaux à 1,70 m avec franchissement dorsal.',
      advanced: 'Transition directe vers l’élan couru fluide de 7 appuis.'
    },
    commonErrors: [
      { error: 'Sauter trop haut sur les cerceaux intermédiaires et perdre la fluidité.', remediation: 'Réaliser des bonds rasants et rapides sur les 3 premiers appuis, puis monter haut uniquement au 4e.' },
      { error: 'Chasser latéralement à l’extérieur du tapis.', remediation: 'Orienter la pointe du dernier cerceau tangentiellement au matelas.' }
    ],
    evaluationAndSafety: 'Cerceaux plats antidérapants ou marques peintes uniquement sur sol sec.',
    diagram: {
      court: 'hauteur',
      caption: '4 appuis bondissants rythmés le long du J menant à l’impulsion verticale',
      actors: [
        { x: 110, y: 162, role: 'attacker', label: 'S1' },
        { x: 162, y: 146, role: 'cone', label: '1' },
        { x: 194, y: 122, role: 'cone', label: '2' },
        { x: 222, y: 90, role: 'target', label: '3' }
      ],
      arrows: [
        { x1: 118, y1: 160, x2: 158, y2: 148, type: 'dribble' },
        { x1: 166, y1: 144, x2: 190, y2: 124, type: 'dribble' },
        { x1: 198, y1: 120, x2: 220, y2: 94, type: 'dribble' },
        { x1: 226, y1: 88, x2: 294, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'sh-11',
    chapterId: 'hauteur',
    number: 11,
    theme: 'Franchissement dorsal Fosbury',
    title: 'Départ dos au tapis : « sauter et s’asseoir puis basculer »',
    objective: 'Apprivoiser la bascule arrière dorsale et l’extension du bassin sans appréhension.',
    goal: 'Franchir l’élastique dos tourné au tapis à l’arrêt en montant le bassin au-dessus du plan de la barre.',
    executionAndConditions:
      'Sautoir avec matelas épais (60 cm), élastique réglé entre 80 cm et 1 mètre. Les sauteurs se placent debout dos au matelas, talons à 30 cm du bord ; ils fléchissent les jambes, poussent ensemble vers le haut en rejetant les épaules en arrière puis relèvent les jambes en pont.',
    instructions: [
      'Pousser d’abord avec les deux jambes vers le haut en ouvrant les hanches vers le ciel.',
      'Relever les genoux puis les pieds juste après que les fesses ont passé l’élastique.'
    ],
    variables: {
      simplify: 'Réaliser l’exercice depuis un petit banc bas (20 cm) dos au matelas.',
      complexify: 'Monter l’élastique à hauteur des épaules du sauteur en poussant fort les hanches vers le ciel.'
    },
    realizationCriteria: [
      'Extension complète des hanches (pont dorsal bref) au-dessus de l’élastique.',
      'Basculer la tête en arrière (regarder le mur opposé) pour aider le passage des épaules.'
    ],
    successCriteria: [
      'Franchissement propre sans toucher l’élastique avec les fesses ou les talons.',
      'Réception amortie au milieu du tapis sur les omoplates.'
    ],
    differentiation: {
      beginner: 'Sans élastique ou avec élastique à 75 cm pour vaincre la peur de reculer.',
      intermediate: 'Élastique à 95 cm–1,05 m avec maintien d’un pont dorsal net.',
      advanced: 'Élastique à hauteur maximale avec dégagement vif des talons (« coup de fouet »).'
    },
    commonErrors: [
      { error: 'Sauter assis (fesses basses) et embarquer l’élastique.', remediation: 'Demander de regarder le ciel / plafond derrière soi dès que les pieds décollent.' },
      { error: 'Oublier de relever les mollets après le bassin.', remediation: 'Rentrer le menton vers la poitrine dès que le bassin a franchi la ligne.' }
    ],
    evaluationAndSafety: 'Vérifier qu’aucun élève ne recule trop près du bord arrière du tapis ; matelas complet et bien sanglé.',
    diagram: {
      court: 'hauteur',
      caption: 'Atelier départ dos au tapis pour isoler la montée du bassin et le pont dorsal Fosbury',
      actors: [
        { x: 234, y: 100, role: 'attacker', label: 'DOS' },
        { x: 295, y: 100, role: 'mat', label: 'TAPIS' },
        { x: 242, y: 162, role: 'coach', label: 'OBS' }
      ],
      arrows: [
        { x1: 238, y1: 100, x2: 295, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'sh-12',
    chapterId: 'hauteur',
    number: 12,
    theme: 'Franchissement dorsal Fosbury',
    title: 'Pont dorsal guidé : « bassin au plafond, menton au thorax »',
    objective: 'Dissocier les deux phases clés du Fosbury : extension (bassin haut) puis fermeture (menton rentré, jambes hautes).',
    goal: 'Enchaîner un pont dorsal clair au passage de la barre puis un fouetté rapide des jambes.',
    executionAndConditions:
      'Sautoir complet avec élastique à hauteur adaptée (95 cm à 1,25 m) et élan court de 5 appuis courbes. Un observateur placé dans le prolongement des poteaux regarde l’espace entre le dos et l’élastique puis crie « Ferme ! » à l’instant où le bassin franchit la ligne.',
    instructions: [
      'Au sommet du saut, pousser le bassin vers le haut et laisser la tête basculer légèrement en arrière.',
      'Au signal « Ferme ! », rentrer le menton vers le nombril pour faire monter automatiquement les jambes.'
    ],
    variables: {
      simplify: 'Réduire l’élan à 3 pas de courbe et garder l’élastique souple.',
      complexify: 'Supprimer le signal vocal externe pour déclencher la fermeture en autonomie.'
    },
    realizationCriteria: [
      'Temps de pont distinct au-dessus de l’élastique (hanches plus hautes que les genoux et épaules).',
      'Dégagement rapide des talons vers le haut (jambes tendues en fin de vol).'
    ],
    successCriteria: [
      'Passage intégral du corps au-dessus du plan de l’élastique sur 3 essais sur 4.',
      'Absence de contact des mollets sur l’élastique.'
    ],
    differentiation: {
      beginner: 'Élan 3–5 appuis sur élastique à 90 cm avec signal sonore.',
      intermediate: 'Élan 7 appuis en J sur élastique à 1,05–1,20 m.',
      advanced: 'Passage sur barre souple puis rigide à 1,25 m+.'
    },
    commonErrors: [
      { error: 'Passer la barre en position assise (en « L »).', remediation: 'Laisser pendre les genoux fléchis pendant le passage du bassin en poussant les hanches.' },
      { error: 'Laisser les pieds tomber trop tôt et accrocher la barre avec les talons.', remediation: 'Rentrer immédiatement le menton vers la poitrine après le passage des fesses.' }
    ],
    evaluationAndSafety: 'Élastique conseillé tant que le timing pont/fermeture n’est pas maîtrisé.',
    diagram: {
      court: 'hauteur',
      caption: 'Observateur dans l’axe des poteaux donnant le signal temporel de fermeture des jambes',
      actors: [
        { x: 135, y: 150, role: 'attacker', label: 'S1' },
        { x: 224, y: 86, role: 'target', label: 'APPEL' },
        { x: 242, y: 26, role: 'coach', label: 'OBS' },
        { x: 295, y: 100, role: 'mat', label: 'PONT' }
      ],
      arrows: [
        { x1: 145, y1: 146, x2: 222, y2: 88, type: 'run' },
        { x1: 228, y1: 86, x2: 295, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'sh-13',
    chapterId: 'hauteur',
    number: 13,
    theme: 'Franchissement dorsal Fosbury',
    title: 'Double élastique pour imposer la cloche en parabole',
    objective: 'Éviter que le sauteur ne se jette à plat vers la barre et favoriser un point culminant juste au-dessus du plan vertical.',
    goal: 'Passer au-dessus d’un premier élastique bas puis d’un deuxième plus haut sans toucher ni l’un ni l’autre.',
    executionAndConditions:
      'Sautoir équipé de deux élastiques superposés ou légèrement décalés : un premier à hauteur normale, et un second placé 20 cm plus haut et 20 cm à l’intérieur du tapis (ou simple fanion central au milieu). Sauteurs en 7 appuis courbes cherchant à monter d’abord avant de basculer.',
    instructions: [
      'Ne pas plonger vers le premier élastique : montez suffisamment haut pour dépasser le second.',
      'C’est au-dessus de la ligne haute que vous devez ouvrir votre pont dorsal.'
    ],
    variables: {
      simplify: 'N’utiliser qu’un seul élastique avec un ballon mou suspendu au milieu du tapis à viser avec les fesses.',
      complexify: 'Monter les hauteurs de 10 cm et passer sur élan rapide de 9 appuis.'
    },
    realizationCriteria: [
      'Point culminant situé à la verticale de la barre et non avant ou trop loin.',
      'Passage fluide des épaules puis du bassin puis des jambes.'
    ],
    successCriteria: [
      '3 passages propres sans toucher aucun des deux repères.',
      'Trajectoire haute en arc de cercle visible de profil.'
    ],
    differentiation: {
      beginner: 'Repères bas (85 cm / 95 cm) avec approche de 5 pas.',
      intermediate: 'Repères intermédiaires (1,05 m / 1,15 m) sur élan en J.',
      advanced: 'Passage direct sur barre réglementaire en optimisant la parabole.'
    },
    commonErrors: [
      { error: 'Plonger tôt et toucher le premier élastique avec les épaules.', remediation: 'Reculer le point d’appel de 15 cm et sauter plus verticalement.' },
      { error: 'Sauter trop loin et retomber sur le second repère avec le dos.', remediation: 'Conserver la course courbe jusqu’au pied extérieur pour transformer la vitesse en hauteur.' }
    ],
    evaluationAndSafety: 'Matériel souple léger (élastique qui se décroche sans résistance en cas d’accrochage).',
    diagram: {
      court: 'hauteur',
      caption: 'Double élastique matérialisant la parabole haute à la verticale du franchissement',
      actors: [
        { x: 130, y: 154, role: 'attacker', label: 'S1' },
        { x: 224, y: 86, role: 'target', label: 'APPEL' },
        { x: 242, y: 100, role: 'hurdle', label: 'E1' },
        { x: 264, y: 100, role: 'hurdle', label: 'E2' }
      ],
      arrows: [
        { x1: 140, y1: 150, x2: 222, y2: 88, type: 'run' },
        { x1: 228, y1: 86, x2: 310, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'sh-14',
    chapterId: 'hauteur',
    number: 14,
    theme: 'Franchissement dorsal Fosbury',
    title: 'Franchissement avec barre en mousse ou tube PVC souple',
    objective: 'Opérer la transition psychologique entre l’élastique (tolérant) et la barre physique réelle.',
    goal: 'Franchir proprement une barre légère sans la faire tomber sur 3 hauteurs progressives.',
    executionAndConditions:
      'Sautoir officiel équipé de poteaux gradués et d’une barre en mousse articulée (ou tube souple léger), élan complet en J (7 à 9 appuis). Deux élèves préposés aux poteaux replacent la barre et relèvent la hauteur palier par palier (+5 cm).',
    instructions: [
      'Ne pas changer votre course d’élan parce que la barre n’est plus un élastique.',
      'Sauter résolument vers le haut au point d’appel habituel et rentrer le menton en fin de vol.'
    ],
    variables: {
      simplify: 'Démarrer à une hauteur très confortable (15 cm sous le meilleur saut sur élastique).',
      complexify: 'Remplacer la mousse par la barre officielle en fibre de verre.'
    },
    realizationCriteria: [
      'Engagement identique sans hésitation devant la barre visible.',
      'Maintien de la qualité du pont dorsal et du fouetté de jambes.'
    ],
    successCriteria: [
      'Barre maintenue sur les taquets à 3 hauteurs successives.',
      'Aucun arrêt devant la zone d’appel.'
    ],
    differentiation: {
      beginner: 'Barre mousse à hauteur basse avec validation de 3 essais par palier.',
      intermediate: 'Barre légère puis fibre à hauteurs progressives.',
      advanced: 'Barre officielle avec gestion stratégique des barres d’entrée.'
    },
    commonErrors: [
      { error: 'Piétiner et s’arrêter face à la barre par peur de la percuter.', remediation: 'Revenir à un essai sur barre plus basse ou élastique pour restaurer la confiance.' },
      { error: 'Passer en ciseau improvisé au lieu du Fosbury par réflexe.', remediation: 'Se concentrer uniquement sur la montée croisée du genou libre à l’appel.' }
    ],
    evaluationAndSafety: 'Ne jamais utiliser de barre métallique lourde ou cassante ; dégager immédiatement toute barre tombée sur le tapis.',
    diagram: {
      court: 'hauteur',
      caption: 'Passage technique sur barre mousse / fibre souple avec deux régisseurs aux poteaux',
      actors: [
        { x: 80, y: 162, role: 'attacker', label: 'S1' },
        { x: 224, y: 86, role: 'target', label: 'APPEL' },
        { x: 242, y: 40, role: 'coach', label: 'P1' },
        { x: 242, y: 160, role: 'coach', label: 'P2' },
        { x: 300, y: 100, role: 'mat', label: 'RECEPT' }
      ],
      arrows: [
        { x1: 90, y1: 160, x2: 222, y2: 88, type: 'run' },
        { x1: 228, y1: 86, x2: 296, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'sh-15',
    chapterId: 'hauteur',
    number: 15,
    theme: 'Franchissement dorsal Fosbury',
    title: 'Sauts de contrat avec choix personnel de hauteur',
    objective: 'Évaluer lucidement ses capacités du jour et ajuster son franchissement dorsal à des hauteurs choisies.',
    goal: 'Franchir sa hauteur de contrat personnelle en maximum 2 essais sur barre officielle ou élastique.',
    executionAndConditions:
      'Deux ateliers ou deux hauteurs alternées sur un sautoir avec liste de contrat affichée à l’entrée du J. Chaque sauteur choisit sa hauteur cible avant le tour, l’annonce au secrétaire et cherche à valider 2 franchissements nets en Fosbury.',
    instructions: [
      'Choisir une hauteur qui vous oblige à bien pousser sans vous bloquer psychologiquement.',
      'Analyser avec votre binôme si un échec provient d’un appel trop près ou d’un pont insuffisant.'
    ],
    variables: {
      simplify: 'Travailler sur élastique avec 2 essais bonus si besoin.',
      complexify: 'Imposer la barre rigide et le règlement strict de 3 essais maximum par hauteur.'
    },
    realizationCriteria: [
      'Course d’élan constante quelle que soit la hauteur annoncée.',
      'Analyse pertinente de l’erreur en cas de chute de barre.'
    ],
    successCriteria: [
      'Validation réussie du contrat fixé devant le groupe.',
      'Respect intégral des règles d’appel sur un seul pied.'
    ],
    differentiation: {
      beginner: 'Contrat entre 85 cm et 1,00 m en ciseau propre ou Fosbury bas.',
      intermediate: 'Contrat entre 1,05 m et 1,25 m en Fosbury complet.',
      advanced: 'Contrat à 1,30 m et plus sur barre rigide.'
    },
    commonErrors: [
      { error: 'Annoncer une barre trop haute par orgueil et perdre ses repères.', remediation: 'Commencer obligatoirement au moins 10 cm en dessous de son record.' },
      { error: 'Sauter de travers et tomber près du bord latéral du tapis.', remediation: 'Vérifier que la course en J vise bien le milieu-opposé du matelas.' }
    ],
    evaluationAndSafety: 'Vérifier la position centrée du matelas entre les deux poteaux après chaque série.',
    diagram: {
      court: 'hauteur',
      caption: 'Concours par contrat de hauteur avec observateur et régisseur de barre',
      actors: [
        { x: 64, y: 168, role: 'attacker', label: 'S1' },
        { x: 224, y: 86, role: 'target', label: 'APPEL' },
        { x: 242, y: 34, role: 'coach', label: 'SEC' },
        { x: 300, y: 100, role: 'mat', label: 'FOSBURY' }
      ],
      arrows: [
        { x1: 74, y1: 166, x2: 222, y2: 88, type: 'run' },
        { x1: 228, y1: 86, x2: 296, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'sh-16',
    chapterId: 'hauteur',
    number: 16,
    theme: 'Réception sécurisée sur tapis',
    title: 'École de chute dorsale : atterrir sur le haut du dos (trapèzes)',
    objective: 'Garantir une réception 100 % sécuritaire sur le haut des épaules en éliminant tout choc cervical ou lombaire.',
    goal: 'Atterrir systématiquement sur le haut du dos / trapèzes avec le menton rentré vers la poitrine.',
    executionAndConditions:
      'Sautoir avec gros matelas seul (sans barre ni élastique), zone cible peinte ou délimitée par un carré souple au centre du tapis. Les sauteurs partent debout sur un banc bas placé devant le tapis, poussent doucement vers le haut et se laissent réceptionner sur le haut du dos en formant un « L » protégé.',
    instructions: [
      'Rentrer fermement le menton contre la poitrine juste avant de toucher le tapis — ne jamais garder la tête renversée.',
      'Atterrir sur les omoplates (trapèzes), bras ouverts à 45°, jamais sur la nuque ni sur les coudes.'
    ],
    variables: {
      simplify: 'Exécuter d’abord depuis la position assise au bord du tapis en roulant en arrière sur les épaules.',
      complexify: 'Enchaîner après une course d’élan de 5 appuis par-dessus un élastique à 95 cm.'
    },
    realizationCriteria: [
      'Menton collé au sternum à l’instant de l’impact sur la mousse.',
      'Zone de contact située entre les deux omoplates, genoux légèrement écartés.'
    ],
    successCriteria: [
      '4 réceptions maîtrisées dans la zone centrale du tapis sans rebond sur la nuque.',
      'Sortie calme du matelas sur le côté ou en roulade arrière contrôlée.'
    ],
    differentiation: {
      beginner: 'Atelier sans élastique depuis banc bas pour construire la confiance.',
      intermediate: 'Transfert sur élastique à 90 cm avec élan réduit.',
      advanced: 'Réception fluide après saut complet à pleine hauteur.'
    },
    commonErrors: [
      { error: 'Mettre les mains ou les coudes en arrière pour amortir la chute.', remediation: 'Croiser brièvement les mains sur les épaules pendant l’atelier pour perdre le réflexe d’appui arrière.' },
      { error: 'Taper les genoux contre le menton à la réception.', remediation: 'Écarter légèrement les deux genoux vers les épaules lors du contact.' }
    ],
    evaluationAndSafety: 'Atelier obligatoire en tout début de cycle avant tout travail de Fosbury ; contrôler les fermetures du matelas.',
    diagram: {
      court: 'hauteur',
      caption: 'Zone centrale de réception sécurisée sur les omoplates avec mentorat par le binôme',
      zones: [
        { x: 270, y: 65, w: 66, h: 70, label: 'ZONE DOS', tone: 'blue' }
      ],
      actors: [
        { x: 232, y: 100, role: 'attacker', label: 'S1' },
        { x: 245, y: 170, role: 'coach', label: 'OBS' }
      ],
      arrows: [
        { x1: 238, y1: 100, x2: 300, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'sh-17',
    chapterId: 'hauteur',
    number: 17,
    theme: 'Réception sécurisée sur tapis',
    title: 'Centrage de la réception dans la zone de chute idéale',
    objective: 'Ajuster son angle d’attaque et son point d’appel pour toujours tomber dans le cœur du matelas et jamais sur les bords.',
    goal: 'Réceptionner 4 sauts consécutifs à l’intérieur d’un rectangle central tracé sur le tapis.',
    executionAndConditions:
      'Sautoir complet avec élastique à hauteur moyenne et deux bandes de ruban adhésif papier délimitant la zone de sécurité centrale sur le matelas (à plus de 50 cm de chaque bord). Chaque sauteur valide son atterrissage avec l’observateur.',
    instructions: [
      'Si vous atterrissez trop près du côté opposé, vous attaquez trop face au tapis : agrandissez votre courbe.',
      'Si vous atterrissez trop près du poteau d’appel, prenez votre appel 20 cm plus loin.'
    ],
    variables: {
      simplify: 'Élastique très bas (80 cm) pour se concentrer uniquement sur l’axe de trajectoire.',
      complexify: 'Valider le centrage sur barre réelle à hauteur de compétition.'
    },
    realizationCriteria: [
      'Direction d’envol diagonale traversant le milieu de l’élastique.',
      'Contact dorsal équilibré à distance sûre des rebords du tapis.'
    ],
    successCriteria: [
      '4 atterrissages sur 4 à l’intérieur du rectangle central.',
      'Correction autonome du point d’appel en cas de déviation.'
    ],
    differentiation: {
      beginner: 'Zone centrale large avec repère visuel au centre du tapis.',
      intermediate: 'Zone centrale réglementaire sur élan de 7 appuis.',
      advanced: 'Centrage parfait sur barre élevée à haute vitesse d’élan.'
    },
    commonErrors: [
      { error: 'Traverser la barre parallèlement près du poteau de sortie et risquer de sortir du tapis.', remediation: 'Reculer la courbe d’élan et orienter la prise d’appel davantage vers le centre du matelas.' },
      { error: 'Partir avec les pieds dépassant du bord arrière.', remediation: 'Vérifier l’épaisseur et l’emplacement du tapis (min. 3 m de profondeur).' }
    ],
    evaluationAndSafety: 'Arrêter immédiatement et corriger la marque de tout élève dont la réception s’approche d’un bord.',
    diagram: {
      court: 'hauteur',
      caption: 'Rectangle central sécurisé sur le matelas guidant la trajectoire diagonale de sortie',
      zones: [
        { x: 266, y: 58, w: 74, h: 84, label: 'CENTRE SÛR', tone: 'emerald' }
      ],
      actors: [
        { x: 110, y: 158, role: 'attacker', label: 'S1' },
        { x: 224, y: 82, role: 'target', label: 'APPEL' }
      ],
      arrows: [
        { x1: 120, y1: 156, x2: 222, y2: 86, type: 'run' },
        { x1: 228, y1: 82, x2: 302, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'sh-18',
    chapterId: 'hauteur',
    number: 18,
    theme: 'Réception sécurisée sur tapis',
    title: 'Sortie en roulade arrière souple et dégagement rapide',
    objective: 'Enchaîner l’atterrissage sur les omoplates avec une sortie fluide qui libère immédiatement le sautoir.',
    goal: 'Sortir du tapis sans choc ni heurt en moins de 3 secondes après la réception.',
    executionAndConditions:
      'Sautoir complet avec élastique moyen et protocole strict de dégagement par l’arrière ou le côté opposé à l’élan. Après l’impact dorsal et la fermeture jambes-menton, le sauteur accompagne l’élan restant par une demi-roulade arrière par-dessus une épaule et descend calmement du matelas.',
    instructions: [
      'Ne pas chercher à « rebondir » brutalement sur le tapis : accompagnez l’énergie en passant sur l’épaule.',
      'Libérer systématiquement le tapis avant que l’élève suivant ne soit autorisé à démarrer.'
    ],
    variables: {
      simplify: 'Sortie calme par le côté sans exiger de roulade arrière complète.',
      complexify: 'Chronométrer le passage fluide d’une vague de 6 sauteurs en rotation continue.'
    },
    realizationCriteria: [
      'Roulade latérale par-dessus l’épaule (jamais tout droit sur la colonne cervicale).',
      'Descente contrôlée sur deux pieds au sol à côté du tapis.'
    ],
    successCriteria: [
      'Zéro choc nuque ou entorse à la descente du matelas.',
      'Fluidité de rotation du groupe (1 saut toutes les 12 secondes).'
    ],
    differentiation: {
      beginner: 'Descente simple latérale sur tapis de réception bas.',
      intermediate: 'Roulade contrôlée par-dessus l’épaule sur grand tapis.',
      advanced: 'Enchaînement naturel saut + sortie sans hésitation.'
    },
    commonErrors: [
      { error: 'Sauter directement en bas du tapis haut sur jambes raides.', remediation: 'Poser d’abord les mains sur le bord et descendre en contrôlant l’appui.' },
      { error: 'Rester allongé au milieu du matelas pour discuter.', remediation: 'Instaurer la règle : « Le suivant ne part que lorsque j’ai quitté le bleu ! »' }
    ],
    evaluationAndSafety: 'Placer des tapis de sol fins autour des bords latéraux si le matelas principal est très haut.',
    diagram: {
      court: 'hauteur',
      caption: 'Trajectoire complète : appel → pont dorsal → réception omoplates → dégagement côté opposé',
      actors: [
        { x: 110, y: 158, role: 'attacker', label: 'S1' },
        { x: 224, y: 84, role: 'target', label: 'APPEL' },
        { x: 300, y: 100, role: 'mat', label: 'DOS' },
        { x: 368, y: 150, role: 'cone', label: 'SORTIE' }
      ],
      arrows: [
        { x1: 120, y1: 156, x2: 222, y2: 88, type: 'run' },
        { x1: 228, y1: 84, x2: 294, y2: 100, type: 'shot' },
        { x1: 308, y1: 104, x2: 362, y2: 146, type: 'pass' }
      ]
    }
  },
  {
    id: 'sh-19',
    chapterId: 'hauteur',
    number: 19,
    theme: 'Réception sécurisée sur tapis',
    title: 'Concours blanc en binômes avec gestion de barre',
    objective: 'Appliquer les règles officielles du concours de hauteur (3 essais, choix de barre de départ, prise de repères).',
    goal: 'Gérer stratégiquement ses essais pour valider au moins 3 hauteurs progressives en toute sécurité.',
    executionAndConditions:
      'Sautoir officiel avec toise graduée, barre en fibre/mousse, feuille de concours et jury d’élèves (2 préposés aux poteaux + 1 juge d’appel/barre + 1 secrétaire). Chaque sauteur annonce sa hauteur d’entrée et dispose de 3 essais maximum par palier (+5 cm par tour).',
    instructions: [
      'Ne pas gaspiller d’énergie : entrez à une hauteur maîtrisée dès le premier saut.',
      'Avant de démarrer, attendre le signal visuel/oral du juge (« Barre prête ! »).'
    ],
    variables: {
      simplify: 'Autoriser une tolérance de reprise d’élan si l’élève s’arrête avant la ligne sans toucher la barre.',
      complexify: 'Appliquer strictement le règlement officiel (chronomètre 60 s et élimination à 3 croix consécutives).'
    },
    realizationCriteria: [
      'Impulsion strictement unipodale validée par le juge.',
      'Maîtrise émotionnelle après un premier échec pour ajuster le second essai.'
    ],
    successCriteria: [
      'Au moins 2 hauteurs validées proprement en Fosbury ou ciseau.',
      'Zéro réception dangereuse sur la nuque ou hors zone.'
    ],
    differentiation: {
      beginner: 'Entrée basse avec progression de 5 cm sur élastique/mousse.',
      intermediate: 'Concours complet sur barre légère avec objectif de record personnel.',
      advanced: 'Gestion tactique (impasse possible sur une barre pour garder sa fraîcheur).'
    },
    commonErrors: [
      { error: 'Oublier de vérifier la hauteur exacte des deux poteaux avant l’essai.', remediation: 'Mesurer systématiquement à la toise au centre de la barre à chaque montée.' },
      { error: 'Démarrer sans attendre le feu vert du juge.', remediation: 'Instaurer un drapeau blanc levé ou un geste net du juge.' }
    ],
    evaluationAndSafety: 'Un élève surveille en permanence l’état des sangles du tapis et la propreté de la zone d’appel.',
    diagram: {
      court: 'hauteur',
      caption: 'Concours préparatoire avec jury de poteaux, toise, secrétaire et juge d’appel',
      actors: [
        { x: 75, y: 162, role: 'attacker', label: 'S1' },
        { x: 224, y: 84, role: 'target', label: 'APPEL' },
        { x: 242, y: 36, role: 'coach', label: 'JUGE 1' },
        { x: 242, y: 164, role: 'coach', label: 'JUGE 2' },
        { x: 185, y: 34, role: 'coach', label: 'SEC' }
      ],
      arrows: [
        { x1: 85, y1: 160, x2: 222, y2: 88, type: 'run' },
        { x1: 228, y1: 84, x2: 300, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'sh-20',
    chapterId: 'hauteur',
    number: 20,
    theme: 'Réception sécurisée sur tapis',
    title: 'Évaluation finale sur grille (Course courbe + Fosbury + Réception)',
    objective: 'Évaluer l’ensemble de la motricité du sauteur en hauteur sur sa meilleure barre validée et ses critères techniques.',
    goal: 'Valider sa meilleure hauteur officielle tout en obtenant les 4 observables positifs sur la grille.',
    executionAndConditions:
      'Sautoir officiel complet avec barre réglable, toise, matelas sécurisé et organisation en 2 poules de niveau (poule A saute pendant que la poule B arbitre et observe sur la grille universelle à 4 critères : Course courbe, Impulsion pied ext., Franchissement dorsal, Réception dos).',
    instructions: [
      'Appliquer avec calme toutes vos routines d’élan en J, d’impulsion haute et de rentrée du menton.',
      'En tant que juge, valider la hauteur à la toise et observer attentivement chaque phase du saut.'
    ],
    variables: {
      simplify: 'Autoriser le ciseau costal propre comme technique alternative pour les élèves en difficulté sur le dorsal.',
      complexify: 'Exiger exclusivement le Fosbury dorsal pour la validation du niveau maximal sur la grille.'
    },
    realizationCriteria: [
      'Course en J fluide sans décélération, impulsion du pied extérieur.',
      'Franchissement dorsal au-dessus de la barre et réception centrée sur le haut du dos.'
    ],
    successCriteria: [
      'Meilleure hauteur validée dans les limites des 3 essais par palier.',
      'Validation des 4 critères positifs sur la grille d’observation.'
    ],
    differentiation: {
      beginner: 'Hauteur d’entrée accessible avec focus prioritaire sur la sécurité dorsale et le pied extérieur.',
      intermediate: 'Concours complet en Fosbury à hauteur intermédiaire.',
      advanced: 'Performance maximale avec maîtrise technique complète à chaque essai.'
    },
    commonErrors: [
      { error: 'Se précipiter entre deux essais rapprochés.', remediation: 'Accorder 2 minutes de récupération minimale si un élève s’enchaîne seul.' },
      { error: 'Oublier d’évaluer le critère de sécurité à la réception.', remediation: 'La réception sur le dos avec menton rentré est un critère impératif sur la grille.' }
    ],
    evaluationAndSafety: 'Contrôle strict de la sécurité du sautoir avant chaque poule ; relevé final complet sur la grille APS.',
    diagram: {
      court: 'hauteur',
      caption: 'Situation de référence évaluée : 2 poules en rotation (sauteurs / jury d’observation)',
      actors: [
        { x: 65, y: 166, role: 'attacker', label: 'S1' },
        { x: 224, y: 84, role: 'target', label: 'APPEL' },
        { x: 242, y: 36, role: 'coach', label: 'BARRE' },
        { x: 205, y: 162, role: 'coach', label: 'OBS' },
        { x: 300, y: 100, role: 'mat', label: 'DOS' }
      ],
      arrows: [
        { x1: 75, y1: 164, x2: 222, y2: 88, type: 'run' },
        { x1: 228, y1: 84, x2: 296, y2: 100, type: 'shot' }
      ]
    }
  }
];
