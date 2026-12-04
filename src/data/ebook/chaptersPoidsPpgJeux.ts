import { SituationSheet } from './types';

export const POIDS_SITUATIONS: SituationSheet[] = [
  {
    id: 'lp-01',
    chapterId: 'poids',
    number: 1,
    theme: 'Tenue au cou & Placement',
    title: 'Prise de l’engin et tenue réglementaire au creux du cou',
    objective: 'Installer une tenue ergonomique et réglementaire protégeant le poignet tout en préparant la poussée.',
    goal: 'Maintenir le poids collé au cou sous le menton, coude haut et poignet verrouillé, durant tous les éducatifs.',
    executionAndConditions:
      'Aire sécurisée face à un secteur vide avec 1 médecine-ball léger (1–2 kg) ou poids de 3 kg pour 2 lanceurs, alignés sur une seule ligne de lancer à 2,5 m d’intervalle, zone d’attente 4 m en arrière. Au signal collectif, les lanceurs effectuent une poussée courte devant eux vers le secteur sans quitter des yeux le maintien au cou avant le déclenchement.',
    instructions: [
      'Poser le poids à la base des doigts (pas au creux de la paume), pouce en bas vers la clavicule.',
      'Garder le coude du bras lanceur levé vers l’extérieur (environ 45° sous l’horizontale) et ne jamais décoller la main de la gorge avant la poussée.'
    ],
    variables: {
      simplify: 'Utiliser exclusivement des balles lestées souples de 1 kg pour ancrer le placement.',
      complexify: 'Effectuer de petits sursauts sur place en gardant le poids parfaitement collé au cou.'
    },
    realizationCriteria: [
      'Poids logé contre le cou sous la mâchoire (jamais derrière l’oreille ni devant l’épaule).',
      'Poignet fléchi en extension stable et coude orienté vers l’extérieur.'
    ],
    successCriteria: [
      '4 poussées réglementaires sur 4 sans aucun mouvement de lancer « en fouetté ».',
      'Ramassage et retour de l’engin effectués uniquement au signal sonore commun.'
    ],
    differentiation: {
      beginner: 'Engin léger (1–2 kg) avec vérification tactile par le binôme avant chaque essai.',
      intermediate: 'Poids scolaire adapté (3 kg) sur poussée de face contrôlée.',
      advanced: 'Poids réglementaire (4 kg / 5 kg) avec tenue maintenue jusque dans les mouvements dynamiques.'
    },
    commonErrors: [
      { error: 'Décoller le poids de la nuque en reculant le coude vers l’arrière (lancer de balle).', remediation: 'Maintenir le pouce en contact permanent avec la clavicule jusqu’à l’extension vers l’avant.' },
      { error: 'Casser le poignet vers l’arrière sous la charge.', remediation: 'Resserrer les 3 doigts centraux derrière l’engin et garder la main ferme.' }
    ],
    evaluationAndSafety: 'Aucun élève dans le secteur ; tout le groupe lance et ramasse ensemble au coup de sifflet unique.',
    diagram: {
      court: 'poids',
      caption: 'Ligne unique de lancer avec zone d’attente 4 m en arrière et secteur 100 % dégagé',
      actors: [
        { x: 74, y: 100, role: 'attacker', label: 'L1' },
        { x: 40, y: 100, role: 'coach', label: 'ATT' },
        { x: 180, y: 100, role: 'target', label: 'ZONE 1' }
      ],
      arrows: [
        { x1: 84, y1: 100, x2: 175, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'lp-02',
    chapterId: 'poids',
    number: 2,
    theme: 'Tenue au cou & Placement',
    title: 'Poussée de face bilatérale et unilatérale au médecine-ball',
    objective: 'Comprendre la poussée des jambes et l’ouverture de poitrine avant l’extension du bras.',
    goal: 'Propulser le médecine-ball loin vers le haut et l’avant en finissant haut sur les pointes de pieds.',
    executionAndConditions:
      'Ligne de lancer balisée face au secteur avec 1 médecine-ball de 2 kg par binôme, plots de repère à 6 m, 8 m et 10 m dans le secteur. Chaque élève enchaîne 2 poussées à deux mains depuis la poitrine (jambes fléchies → extension complète) puis 2 poussées à une main depuis le cou.',
    instructions: [
      'Fléchir les deux genoux, pousser le sol avec les cuisses et finir grand sur les pointes.',
      'Garder le regard haut vers le ciel (angle de 40°) pour éviter d’écraser le jet au sol.'
    ],
    variables: {
      simplify: 'Travailler d’abord assis sur un banc ou à genoux pour isoler le trajet rectiligne du bras.',
      complexify: 'Enchaîner un contre-appel explosif vers le bas avant de pousser le poids vers le haut.'
    },
    realizationCriteria: [
      'Extension synchronisée chevilles-genoux-hanches précédant le déploiement du bras.',
      'Trajectoire en cloche haute (angle proche de 40°).'
    ],
    successCriteria: [
      'Atteinte du repère cible correspondant à son niveau sur 3 jets sur 4.',
      'Absence de lancer bras bas ou plongeant vers les pieds.'
    ],
    differentiation: {
      beginner: 'Médecine-ball 1–2 kg à deux mains puis à une main sans contrainte de cercle.',
      intermediate: 'Médecine-ball 2–3 kg depuis la ligne avec transfert complet du poids du corps.',
      advanced: 'Poids 3–4 kg avec rythme jambes-bras rapide et claquant.'
    },
    commonErrors: [
      { error: 'Pousser uniquement avec le bras sans fléchir les genoux.', remediation: 'Imposer un temps d’arrêt fléchi de 1 seconde en bas avant de déclencher la poussée.' },
      { error: 'Tirer vers le sol juste devant soi.', remediation: 'Placer un fil élastique à 2,20 m de haut à 2 m devant la ligne pour forcer le tir au-dessus.' }
    ],
    evaluationAndSafety: 'Ramener les engins uniquement en les portant ou roulant au sol après le signal collectif.',
    diagram: {
      court: 'poids',
      caption: 'Poussées bilatérales puis unilatérales vers les zones graduées du secteur',
      actors: [
        { x: 74, y: 100, role: 'attacker', label: 'L1' },
        { x: 180, y: 100, role: 'cone', label: '6m' },
        { x: 260, y: 100, role: 'cone', label: '8m' },
        { x: 340, y: 100, role: 'cone', label: '10m' }
      ],
      arrows: [
        { x1: 84, y1: 100, x2: 255, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'lp-03',
    chapterId: 'poids',
    number: 3,
    theme: 'Tenue au cou & Placement',
    title: 'Lancer de profil : mise en tension et chemin d’accélération long',
    objective: 'Allonger la trajectoire d’action sur l’engin en plaçant le buste de profil par rapport à la direction de lancer.',
    goal: 'Pivoter le pied arrière et les hanches vers le secteur avant de déclencher la poussée du bras.',
    executionAndConditions:
      'Cercle de lancer de 2,135 m (ou cercle tracé à la craie), 1 poids adapté par groupe de 4 lanceurs et plots marquants l’axe du lancer. Le lanceur se place pieds plus larges que les épaules, côté gauche (pour droitier) orienté vers le secteur, poids sur la jambe arrière fléchie puis lance par rotation-extension vers l’avant.',
    instructions: [
      'Charger 80 % de votre poids sur la jambe arrière fléchie au départ tout en pointant le bras libre vers la cible.',
      'Pivoter d’abord le genou et la hanche arrière vers le secteur avant d’ouvrir le buste.'
    ],
    variables: {
      simplify: 'Travailler à vide avec un témoin ou une balle de tennis pour sentir la rotation pied-hanche.',
      complexify: 'Gagner au moins 1 mètre par rapport au lancer de face avec le même poids.'
    },
    realizationCriteria: [
      'Torsion claire entre épaules fermées et hanches qui commencent à tourner.',
      'Pivot complet du pied arrière sur la pointe jusqu’à face au secteur.'
    ],
    successCriteria: [
      'Gain mesuré par rapport au lancer de face sur 3 jets sur 4.',
      'Maintien de l’équilibre à l’intérieur du cercle.'
    ],
    differentiation: {
      beginner: 'Lancer de profil avec engin léger et repère au sol pour les deux pieds.',
      intermediate: 'Lancer de profil réglementaire dans le cercle avec butoir.',
      advanced: 'Recherche de vitesse maximale de rotation bassin → épaule.'
    },
    commonErrors: [
      { error: 'Ouvrir l’épaule et le bras avant même que la hanche n’ait pivoté.', remediation: 'Maintenir le bras gauche tendu devant le visage et ne tirer le coude vers soi qu’après le pivot de hanche.' },
      { error: 'Laisser le talon arrière collé au sol.', remediation: '« Écraser la cigarette » avec la pointe du pied arrière vers le secteur.' }
    ],
    evaluationAndSafety: 'Sortie impérative par la moitié arrière du cercle ; observer l’ordre pied → hanche → épaule.',
    diagram: {
      court: 'poids',
      caption: 'Placement de profil dans le cercle pour allonger le chemin d’accélération et tourner le bassin',
      actors: [
        { x: 74, y: 100, role: 'attacker', label: 'PROF' },
        { x: 100, y: 100, role: 'cone', label: 'BUT' },
        { x: 240, y: 100, role: 'target', label: 'AXE' }
      ],
      arrows: [
        { x1: 84, y1: 100, x2: 234, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'lp-04',
    chapterId: 'poids',
    number: 4,
    theme: 'Tenue au cou & Placement',
    title: 'Placement initial dos au secteur (« dos à l’aire, genou fléchi »)',
    objective: 'Maîtriser la position d’armement dos à la direction de lancer afin de préparer l’enchaînement O’Brien.',
    goal: 'Réaliser un lancer complet depuis la position dos au secteur en conservant le poids collé au cou jusqu’à l’ouverture.',
    executionAndConditions:
      '2 à 3 cercles parallèles balisés à distance sécuritaire (4 m entre cercles), poids adaptés et binômes (1 lanceur + 1 observateur latéral hors cercle). Le lanceur se positionne à l’avant ou au milieu du cercle, dos au secteur, buste légèrement incliné sur la jambe droite fléchie, puis tourne et pousse.',
    instructions: [
      'Garder le regard fixé vers l’arrière du cercle (opposé au secteur) le plus longtemps possible.',
      'Tourner d’abord les hanches vers l’avant avant de relever le buste et de pousser le poids.'
    ],
    variables: {
      simplify: 'Démarrer en position 3/4 dos plutôt que dos complet (180°).',
      complexify: 'Déclencher un lancer dos complet depuis l’arrière du cercle avec pas chassé simple.'
    },
    realizationCriteria: [
      'Épaules fermées vers l’arrière jusqu’à la pose du pied avant contre le butoir.',
      'Ouverture séquentielle : pied arrière → hanche → buste → bras.'
    ],
    successCriteria: [
      'Lancer validé dans le secteur de 34,92° sans faute de tenue au cou.',
      'Validation par l’observateur du maintien dos au secteur au départ.'
    ],
    differentiation: {
      beginner: 'Position 3/4 dos avec engin léger et pause d’équilibre.',
      intermediate: 'Départ dos complet près du centre avec rotation-poussée complète.',
      advanced: 'Position groupée basse dos au secteur prête pour le sursaut rasant.'
    },
    commonErrors: [
      { error: 'Se retourner face au secteur en sautant avant même de pousser avec la jambe.', remediation: 'Garder le pied avant au contact du sol près du butoir avant d’ouvrir les épaules.' },
      { error: 'Tomber en arrière dans le cercle par manque d’engagement vers le butoir.', remediation: 'Projeter la hanche vers le butoir en fin de rotation.' }
    ],
    evaluationAndSafety: 'Contrôler que les lancers parallèles sont tous orientés dans le même sens.',
    diagram: {
      court: 'poids',
      caption: 'Départ dos au secteur en torsion basse avant pivot et poussée vers la zone cible',
      actors: [
        { x: 64, y: 100, role: 'attacker', label: 'DOS' },
        { x: 74, y: 148, role: 'coach', label: 'OBS' },
        { x: 250, y: 100, role: 'target', label: 'SECTEUR' }
      ],
      arrows: [
        { x1: 74, y1: 100, x2: 244, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'lp-05',
    chapterId: 'poids',
    number: 5,
    theme: 'Tenue au cou & Placement',
    title: 'Orientation du secteur et contrôle de la sortie arrière',
    objective: 'Intégrer la gestuelle réglementaire complète du cercle (entrée, lancer, arrêt, sortie arrière).',
    goal: 'Enchaîner 4 lancers valides dans le secteur réglementaire en sortant systématiquement par la moitié arrière.',
    executionAndConditions:
      'Cercle officiel de 2,135 m tracé avec une ligne blanche transversale prolongeant le diamètre (séparation moitié avant / moitié arrière), secteur balisé à 34,92° et juge élève de cercle. Après chaque lancer de profil ou dos, l’élève reste en équilibre dans le cercle jusqu’à l’impact du poids puis sort derrière la ligne blanche.',
    instructions: [
      'Ne quittez jamais le cercle par l’avant ni avant que le poids n’ait touché le sol !',
      'Regardez votre poids atterrir, stabilisez-vous, puis reculez calmement derrière la ligne médiane.'
    ],
    variables: {
      simplify: 'Tracer une zone d’arrêt de sécurité à 30 cm derrière le butoir.',
      complexify: 'Chronométrer les essais et annuler strictement tout mordu ou sortie avant.'
    },
    realizationCriteria: [
      'Respect total de la limite intérieure du butoir (aucun pied dessus).',
      'Contrôle de l’équilibre post-lancer pendant au moins 1 seconde avant de sortir.'
    ],
    successCriteria: [
      '4 essais sur 4 réglementairement valides dans le secteur et sortis par l’arrière.',
      'Tenue correcte du poids au cou validée par le juge.'
    ],
    differentiation: {
      beginner: 'Lancer de profil avec sortie arrière systématique.',
      intermediate: 'Lancer dos au secteur avec stabilisation devant le butoir.',
      advanced: 'Lancer avec élan complet et maîtrise de la limite du butoir.'
    },
    commonErrors: [
      { error: 'Marcher sur le haut du butoir par réflexe après le lâcher.', remediation: 'Sauter légèrement sur place pour inverser les pieds (rattrapage) devant le butoir.' },
      { error: 'Sortir automatiquement par l’avant pour aller chercher son poids.', remediation: 'Matérialiser une porte de sortie arrière avec deux plots jaunes.' }
    ],
    evaluationAndSafety: 'Le juge de cercle annonce clairement « Valide ! » ou « Nul — sortie avant » pour ancrer la règle.',
    diagram: {
      court: 'poids',
      caption: 'Ligne transversale médiane du cercle : sortie réglementaire obligatoire par l’arrière après impact',
      actors: [
        { x: 74, y: 100, role: 'attacker', label: 'L1' },
        { x: 34, y: 100, role: 'cone', label: 'SORTIE' },
        { x: 74, y: 150, role: 'coach', label: 'JUGE' }
      ],
      arrows: [
        { x1: 84, y1: 100, x2: 240, y2: 100, type: 'shot' },
        { x1: 68, y1: 100, x2: 40, y2: 100, type: 'pass' }
      ]
    }
  },
  {
    id: 'lp-06',
    chapterId: 'poids',
    number: 6,
    theme: 'Élan en translation / O’Brien',
    title: 'Pas chassé rasant latéral à vide puis avec balle légère',
    objective: 'Découvrir le déplacement dynamique en translation de l’arrière vers l’avant du cercle sans sauter vers le haut.',
    goal: 'Traverser la largeur du cercle en 1 pas chassé rasant et retomber en double appui équilibré.',
    executionAndConditions:
      'Espace dégagé à côté des cercles muni de lignes tracées de 2,10 m (1 ligne par trio) et balles souples ou témoins. En position de profil fléchi à l’arrière de la ligne, l’élève enchaîne un pas chassé bas et rapide (« raser la moquette ») sans élever la tête, puis se bloque fermement contre le repère avant.',
    instructions: [
      'Ne pas sauter en l’air pendant le pas chassé : gardez la tête à la même hauteur du début à la fin.',
      'Poser les deux pieds presque en même temps (« ta-ta ! ») à l’arrivée devant.'
    ],
    variables: {
      simplify: 'Réaliser le pas chassé à vide mains aux hanches puis avec balle lestée légère (1–2 kg).',
      complexify: 'Enchaîner directement le pas chassé avec le lancer d’un engin adapté à l’âge et à la catégorie (2–3 kg collège, 3–5 kg lycée).'
    },
    realizationCriteria: [
      'Trajectoire rasante et horizontale sans rebond vertical parasite.',
      'Arrivée en position de profil fermé prête à déclencher la rotation.'
    ],
    successCriteria: [
      'Équilibre immédiat sans glissement du pied avant sur 4 essais.',
      'Maintien permanent de la main au cou durant tout le déplacement.'
    ],
    differentiation: {
      beginner: 'Pas chassé à vide puis avec balle mousse ou médecine-ball 1–2 kg sur ligne tracée.',
      intermediate: 'Pas chassé latéral avec poids adapté à la catégorie (2–3 kg collège / 3–4 kg lycée) et lancer complet.',
      advanced: 'Sursaut rasant dos au secteur avec poids réglementaire de catégorie (3–5 kg) et vitesse horizontale.'
    },
    commonErrors: [
      { error: 'Sauter très haut en « cloche » pendant l’élan et s’écraser à l’arrivée.', remediation: 'Passer sous un fil élastique tendu à hauteur de tête + 5 cm pour éviter de monter.' },
      { error: 'Se redresser face au secteur avant la fin du pas chassé.', remediation: 'Garder le bras libre tendu en arrière tout au long du déplacement.' }
    ],
    evaluationAndSafety: 'Sol sec non poussiéreux ; adapter systématiquement la charge à la catégorie et au gabarit de chaque élève.',
    diagram: {
      court: 'poids',
      caption: 'Élan latéral en pas chassé rasant dans le cercle (position arrière → double appui avant)',
      actors: [
        { x: 52, y: 100, role: 'attacker', label: 'DEP' },
        { x: 90, y: 100, role: 'target', label: 'ARR' },
        { x: 240, y: 100, role: 'cone', label: 'CIBLE' }
      ],
      arrows: [
        { x1: 58, y1: 100, x2: 84, y2: 100, type: 'run' },
        { x1: 94, y1: 100, x2: 234, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'lp-07',
    chapterId: 'poids',
    number: 7,
    theme: 'Élan en translation / O’Brien',
    title: 'Sursaut rasant dos au secteur (« jambe libre lancée vers le butoir »)',
    objective: 'Maîtriser le principe mécanique de l’élan O’Brien : l’extension arrière de la jambe libre entraîne le bassin.',
    goal: 'Effectuer un sursaut rasant dos au secteur depuis le fond du cercle jusqu’au centre sans redresser le buste.',
    executionAndConditions:
      '2 cercles tracés avec marquage au sol du point de départ (bord arrière) et des deux empreintes de réception (pied droit au centre, pied gauche près du butoir). Les lanceurs en binômes répètent 5 fois le mouvement à vide ou avec un poids léger : regrouper genou libre sous soi → lancer le talon gauche vers le butoir en poussant avec la jambe droite.',
    instructions: [
      'Lancer votre jambe arrière vers le butoir comme si vous vouliez toucher le bois avec votre talon, tout en poussant du pied droit.',
      'Garder le dos et le regard vers l’arrière du cercle jusqu’à ce que vos deux pieds touchent le sol.'
    ],
    variables: {
      simplify: 'Travailler d’abord en tenant les mains de son binôme en face pour sentir le glissement arrière sans déséquilibre.',
      complexify: 'Enchaîner directement sursaut O’Brien + lancer complet dans le secteur.'
    },
    realizationCriteria: [
      'Poussée du talon du pied droit rasant le sol jusqu’au centre du cercle.',
      'Pied gauche arrivant contre le butoir une fraction de seconde après le pied droit.'
    ],
    successCriteria: [
      'Arrivée en position fermée et fléchie au centre du cercle (aucune rotation prématurée).',
      'Gain de distance net par rapport au lancer sans élan.'
    ],
    differentiation: {
      beginner: 'Travail à vide en binôme ou sur pas chassé latéral.',
      intermediate: 'Sursaut rasant dos au secteur avec poids léger puis poids adapté.',
      advanced: 'O’Brien complet rapide avec enchaînement sans temps d’arrêt au centre.'
    },
    commonErrors: [
      { error: 'Ouvrir les épaules dès le milieu du cercle pendant le sursaut.', remediation: 'Fixer un plot placé 2 m derrière le cercle durant toute la phase de translation.' },
      { error: 'Atterrir sur la jambe droite complètement tendue (blocage impossible).', remediation: 'Maintenir le genou droit fléchi pour absorber puis relancer immédiatement.' }
    ],
    evaluationAndSafety: 'Vérifier la propreté du sol à l’intérieur des cercles ; aucun objet gênant.',
    diagram: {
      court: 'poids',
      caption: 'Sursaut rasant O’Brien : poussée arrière du fond du cercle vers les repères d’arrivée au butoir',
      actors: [
        { x: 46, y: 100, role: 'attacker', label: 'FOND' },
        { x: 76, y: 100, role: 'cone', label: 'CENTRE' },
        { x: 96, y: 100, role: 'target', label: 'BUTOIR' },
        { x: 24, y: 100, role: 'cone', label: 'MIRE' }
      ],
      arrows: [
        { x1: 52, y1: 100, x2: 74, y2: 100, type: 'run' },
        { x1: 78, y1: 100, x2: 240, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'lp-08',
    chapterId: 'poids',
    number: 8,
    theme: 'Élan en translation / O’Brien',
    title: 'Rythme « Glisse – Ta-ta – Boum ! » sans rupture au centre',
    objective: 'Supprimer le temps mort entre la translation et la frappe pour conserver l’énergie cinétique de l’élan.',
    goal: 'Enchaîner l’élan et la poussée finale en un mouvement continu sans pause entre le centre et le lancer.',
    executionAndConditions:
      'Cercle officiel avec observateur auditif placé à 3 m sur le côté. L’observateur écoute le rythme des appuis au sol : la reprise du pied arrière et la pose du pied avant contre le butoir doivent sonner très rapprochées (« Ta-ta ») avant l’explosion immédiate du lancer (« Boum ! »).',
    instructions: [
      'Dès que le pied arrière touche le centre, commencez déjà à pivoter le genou et la hanche sans vous arrêter.',
      'Écouter vos propres appuis : le rythme final doit être rapide, jamais lent et lourd.'
    ],
    variables: {
      simplify: 'S’exercer avec un engin très léger (1 kg) en enchaînement pas chassé rapide.',
      complexify: 'Enchaîner 4 lancers chronométrés en mesurant l’écart réel entre sans élan et avec élan.'
    },
    realizationCriteria: [
      'Absence de temps d’arrêt au centre du cercle (angle du genou arrière stable).',
      'Liaison fluide translation → rotation → extension.'
    ],
    successCriteria: [
      'Rythme « Ta-ta-Boum » reconnu par l’observateur sur 3 essais sur 4.',
      'Gain d’au moins 60 cm par rapport au lancer de profil sans élan.'
    ],
    differentiation: {
      beginner: 'Enchaînement pas chassé + lancer sans rupture à allure modérée.',
      intermediate: 'Enchaînement O’Brien complet avec rythme accéléré.',
      advanced: 'Vitesse d’exécution maximale générant +1 mètre de gain sur le sans élan.'
    },
    commonErrors: [
      { error: 'Faire « Glisse… arrêt… et lancer » (perte totale du bénéfice de l’élan).', remediation: 'Demander de lancer avant même que le pied avant ait fini de s’ancrer lourdement.' },
      { error: 'Lancer plus court avec élan que sans élan.', remediation: 'Vérifier que l’épaule reste fermée et la jambe arrière fléchie à la fin du sursaut.' }
    ],
    evaluationAndSafety: 'Comparer systématiquement la marque du sans élan et de l’avec élan pour prouver l’efficacité de la liaison.',
    diagram: {
      court: 'poids',
      caption: 'Liaison continue sans rupture (Glisse → Ta-ta → Boum !) contrôlée par observateur latéral',
      actors: [
        { x: 48, y: 100, role: 'attacker', label: '1' },
        { x: 86, y: 100, role: 'passer', label: '2' },
        { x: 74, y: 152, role: 'coach', label: 'AUDIO' }
      ],
      arrows: [
        { x1: 54, y1: 100, x2: 80, y2: 100, type: 'run' },
        { x1: 92, y1: 100, x2: 268, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'lp-09',
    chapterId: 'poids',
    number: 9,
    theme: 'Élan en translation / O’Brien',
    title: 'Alignement et écart des pieds à l’arrivée au centre',
    objective: 'Garantir une base d’appui large et légèrement décalée (pied avant légèrement à gauche de la ligne de jet pour droitier).',
    goal: 'Arriver après le sursaut rasant avec les deux pieds placés exactement dans les repères au sol.',
    executionAndConditions:
      'Cercle équipé de deux bandes adhésives ou empreintes peintes au centre et près du butoir (pied arrière orienté perpendiculairement, pied avant décalé de 15 cm sur le côté gauche pour libérer le passage du bassin). Chaque lanceur vérifie le placement exact après son sursaut.',
    instructions: [
      'Ne pas placer les deux pieds sur la même ligne droite (funambule) : décaler légèrement le pied avant pour ouvrir la voie au bassin.',
      'Garder le pied arrière perpendiculaire à l’axe du jet pour pouvoir pousser fort.'
    ],
    variables: {
      simplify: 'Travailler sur 5 répétitions de sursaut avec arrêt contrôlé sur les marques.',
      complexify: 'Réaliser le lancer complet à haute intensité en conservant la précision des appuis.'
    },
    realizationCriteria: [
      'Écartement des pieds supérieur à la largeur des épaules.',
      'Orientation favorable du pied arrière et alignement sûr devant le butoir.'
    ],
    successCriteria: [
      'Arrivée précise sur les empreintes sur 4 répétitions sur 5.',
      'Équilibre stable et rotation aisée de la hanche.'
    ],
    differentiation: {
      beginner: 'Repères au sol visibles sur pas chassé latéral.',
      intermediate: 'Repères sur sursaut rasant dos au secteur.',
      advanced: 'Placement automatique les yeux fixés vers l’horizon de sortie.'
    },
    commonErrors: [
      { error: 'Poser les pieds trop rapprochés (aucune puissance possible).', remediation: 'Allonger l’extension de la jambe libre vers le butoir pendant la glisse.' },
      { error: 'Croiser le pied avant devant le pied arrière et bloquer la rotation de hanche.', remediation: 'Poser une coupelle plate qui oblige le pied avant à se placer légèrement décalé à gauche.' }
    ],
    evaluationAndSafety: 'Utiliser uniquement des marques peintes ou ruban plat à l’intérieur du cercle.',
    diagram: {
      court: 'poids',
      caption: 'Empreintes décalées au centre et au butoir assurant une base large pour libérer le bassin',
      actors: [
        { x: 50, y: 100, role: 'attacker', label: 'ARR' },
        { x: 76, y: 108, role: 'cone', label: 'PD' },
        { x: 96, y: 92, role: 'cone', label: 'PG' },
        { x: 255, y: 100, role: 'target', label: 'AXE' }
      ],
      arrows: [
        { x1: 56, y1: 100, x2: 88, y2: 100, type: 'run' },
        { x1: 96, y1: 98, x2: 248, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'lp-10',
    chapterId: 'poids',
    number: 10,
    theme: 'Élan en translation / O’Brien',
    title: 'Duel comparatif « Sans élan vs Avec élan »',
    objective: 'Quantifier objectivement l’efficacité de sa translation et corriger les fuites d’énergie.',
    goal: 'Obtenir un gain positif minimal de 80 cm entre son meilleur jet sans élan et son jet avec élan.',
    executionAndConditions:
      'Cercle officiel avec décamètre tendu dans le secteur, secrétaire notant les deux performances de chaque élève. Chaque lanceur effectue 2 essais de profil sans élan (puis repère de sa meilleure marque par un plot latéral), puis 3 essais avec élan complet en cherchant à dépasser nettement le plot.',
    instructions: [
      'Si vous lancez moins loin avec l’élan, c’est que vous ouvrez les épaules pendant la glisse ou vous bloquez mal.',
      'Garder le poids au cou et les épaules fermées jusqu’au dernier quart de tour.'
    ],
    variables: {
      simplify: 'Utiliser l’élan en pas chassé simple pour garantir le gain positif.',
      complexify: 'Viser un gain supérieur à 1,20 m avec l’élan O’Brien complet.'
    },
    realizationCriteria: [
      'Technique propre et réglementaire sur les deux formats.',
      'Mesure précise et analyse immédiate de l’écart entre les deux jets.'
    ],
    successCriteria: [
      'Performance avec élan ≥ performance sans élan + 80 cm.',
      'Validation réglementaire des 3 jets dans le secteur et sortie arrière.'
    ],
    differentiation: {
      beginner: 'Élan en pas chassé simple visant + 50 cm minimum.',
      intermediate: 'Élan O’Brien ou pas chassé visant + 80 cm à + 1 m.',
      advanced: 'Élan O’Brien rapide visant + 1,20 m et plus.'
    },
    commonErrors: [
      { error: 'Précipiter la glisse et atterrir déséquilibré en avant.', remediation: 'Ralentir légèrement le début du sursaut pour accélérer uniquement à la pose du pied.' },
      { error: 'Oublier la poussée verticale finale à force de penser à l’élan.', remediation: 'Finir grand sur le butoir après chaque glisse.' }
    ],
    evaluationAndSafety: 'Le secrétaire relève les deux distances sur fiche ; respect strict du signal pour le ramassage.',
    diagram: {
      court: 'poids',
      caption: 'Comparaison mesurée au décamètre entre meilleur jet sans élan et jet avec élan',
      actors: [
        { x: 74, y: 100, role: 'attacker', label: 'L1' },
        { x: 205, y: 100, role: 'cone', label: 'SANS' },
        { x: 265, y: 100, role: 'target', label: 'AVEC' },
        { x: 74, y: 152, role: 'coach', label: 'MES' }
      ],
      arrows: [
        { x1: 84, y1: 100, x2: 200, y2: 100, type: 'pass' },
        { x1: 84, y1: 106, x2: 260, y2: 106, type: 'shot' }
      ]
    }
  },
  {
    id: 'lp-11',
    chapterId: 'poids',
    number: 11,
    theme: 'Blocage & Chaîne motrice',
    title: 'Blocage du côté gauche (« stopper le mur avant de tirer »)',
    objective: 'Transférer toute la vitesse de rotation dans le bras lanceur en bloquant brusquement le côté opposé.',
    goal: 'Arrêter la rotation de l’épaule et du pied avant face au secteur pour propulser le poids plus loin.',
    executionAndConditions:
      'Aire de lancer avec cercles et médecine-balls de 2 kg (ou poids de 3 kg). Pour un droitier : au moment de la rotation vers l’avant, la jambe gauche se tend fermement contre le butoir et le bras gauche se rabat contre le flanc (« bloquer le mur gauche ») pendant que le bras droit explose.',
    instructions: [
      'Tendre solidement la jambe avant comme un poteau pour stopper votre avancée et renvoyer l’énergie vers le haut.',
      'Fermer le bras gauche devant la poitrine sans le laisser partir vers l’arrière.'
    ],
    variables: {
      simplify: 'Travailler le blocage à l’arrêt de profil avec balle lestée.',
      complexify: 'Appliquer le blocage après un élan complet avec poids réglementaire.'
    },
    realizationCriteria: [
      'Jambe avant tendue et ancrée au sol à l’instant du lâcher.',
      'Arrêt net de la rotation des épaules face au secteur (pas de toupie).'
    ],
    successCriteria: [
      'Observation claire de l’arrêt du côté gauche par le binôme sur 3 jets sur 4.',
      'Trajectoire tendue et longue dans l’axe central.'
    ],
    differentiation: {
      beginner: 'Lancer de profil en bloquant la jambe avant contre un repère.',
      intermediate: 'Enchaînement rotation → blocage → poussée avec poids 3 kg.',
      advanced: 'Blocage explosif après O’Brien maximisant la vitesse de sortie.'
    },
    commonErrors: [
      { error: 'Continuer à tourner sur soi-même après le lancer et partir à gauche hors secteur.', remediation: 'Imaginer un mur invisible sur la ligne gauche que l’épaule ne doit pas dépasser.' },
      { error: 'Fléchir la jambe avant à l’instant du lâcher (fuite d’énergie vers le sol).', remediation: 'Pousser le talon avant fort dans le sol jusqu’à verrouiller le genou.' }
    ],
    evaluationAndSafety: 'Vérifier la solidité des appuis ; aucun spectateur devant la ligne de lancer.',
    diagram: {
      court: 'poids',
      caption: 'Ancrage ferme de la jambe avant (mur de blocage) renvoyant l’énergie dans le bras lanceur',
      zones: [
        { x: 96, y: 72, w: 12, h: 56, label: 'MUR', tone: 'rose' }
      ],
      actors: [
        { x: 74, y: 100, role: 'attacker', label: 'L1' },
        { x: 74, y: 148, role: 'coach', label: 'OBS' }
      ],
      arrows: [
        { x1: 84, y1: 100, x2: 268, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'lp-12',
    chapterId: 'poids',
    number: 12,
    theme: 'Blocage & Chaîne motrice',
    title: 'Chaîne motrice ascendante « Pied → Genou → Hanche → Poitrine → Main »',
    objective: 'Respecter l’ordre chronologique d’activation des segments du bas vers le haut pour éviter de lancer uniquement du bras.',
    goal: 'Déclencher le bras en dernier, uniquement lorsque la hanche et la poitrine font face au secteur.',
    executionAndConditions:
      'Cercles de lancer en binômes (1 lanceur + 1 observateur à 90°). Le lanceur démarre de profil en appui fléchi puis décompose à vitesse moyenne : « 1. Je pousse du pied et tourne la hanche, 2. Je gonfle la poitrine face au secteur, 3. Je claque du bras en dernier ! » avant de passer à vitesse réelle.',
    instructions: [
      'Ne pousser jamais avec le bras tant que votre nombril ne regarde pas la zone de chute !',
      'Laisser le poids au cou jusqu’à ce que la hanche ait fini de tourner.'
    ],
    variables: {
      simplify: 'Répéter 3 fois l’enchaînement au ralenti à vide sans lâcher l’engin.',
      complexify: 'Exécuter la chaîne complète en moins d’une seconde depuis le sursaut rasant.'
    },
    realizationCriteria: [
      'Dissociation visible entre la rotation précoce du bassin et le retard de l’épaule lanceuse.',
      'Extension finale explosive des doigts en fouetté vers le haut.'
    ],
    successCriteria: [
      'Validation de l’ordre segmentaire (jambes avant bras) par l’observateur sur 4 jets.',
      'Lancer puissant sans douleur à l’épaule.'
    ],
    differentiation: {
      beginner: 'Décomposition rythmée en 2 temps avec médecine-ball 2 kg.',
      intermediate: 'Chaîne continue fluide avec poids 3 kg.',
      advanced: 'Chaîne motrice rapide à pleine vitesse après O’Brien.'
    },
    commonErrors: [
      { error: 'Partir directement avec le bras pendant que les jambes restent fléchies.', remediation: 'Répéter avec mains sur le poids : bloquer le coude contre le tronc jusqu’à l’ouverture de hanche.' },
      { error: 'Se pencher sur le côté gauche pour « aider » le bras.', remediation: 'Rester grand et aligner le sommet du crâne au-dessus du pied avant.' }
    ],
    evaluationAndSafety: 'Échauffement spécifique des épaules et lombaires préalable ; mesure de la progression.',
    diagram: {
      court: 'poids',
      caption: 'Séquence de la chaîne motrice observée de profil : pied → hanche → poitrine → bras',
      actors: [
        { x: 74, y: 100, role: 'attacker', label: 'CHAÎNE' },
        { x: 74, y: 152, role: 'coach', label: 'OBS 90°' },
        { x: 255, y: 100, role: 'target', label: 'CIBLE' }
      ],
      arrows: [
        { x1: 84, y1: 100, x2: 248, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'lp-13',
    chapterId: 'poids',
    number: 13,
    theme: 'Blocage & Chaîne motrice',
    title: 'Travail d’engagement de hanche avec bras libre tendu (« pointer la cible »)',
    objective: 'Créer le retard d’épaule et guider l’axe du lancer grâce au placement actif du bras libre.',
    goal: 'Maintenir le bras non-lanceur tendu en direction du secteur jusqu’à la rotation de hanche puis le tirer au thorax.',
    executionAndConditions:
      'Cercle officiel avec mire visuelle lointaine placée dans l’axe du secteur (fanion haut à 15 m). En position de profil ou dos, le lanceur pointe l’horizon avec son bras libre, pousse la hanche en dessous, puis « attrape son cœur » avec le bras gauche au moment où il frappe du bras droit.',
    instructions: [
      'Viser loin devant avec la main libre puis la ramener vivement contre votre flanc pour bloquer.',
      'Ne pas ouvrir le bras gauche vers l’arrière comme une aile d’avion.'
    ],
    variables: {
      simplify: 'Travailler à vide devant un partenaire qui tient doucement le bout des doigts du bras libre.',
      complexify: 'Intégrer l’action complète du bras libre durant un lancer maximal avec élan.'
    },
    realizationCriteria: [
      'Bras libre horizontal et haut au moment de l’arrivée au centre.',
      'Blocage sec du coude gauche contre les côtes à l’instant de la poussée droite.'
    ],
    successCriteria: [
      'Trajectoire centrée exactement dans l’axe de la mire lointaine.',
      'Zéro rotation excessive des épaules vers l’arrière.'
    ],
    differentiation: {
      beginner: 'Atelier sans poids puis avec balle de 1–2 kg.',
      intermediate: 'Lancer de profil avec poids 3 kg et contrôle du bras libre.',
      advanced: 'Intégration O’Brien + blocage du bras gauche à haute vitesse.'
    },
    commonErrors: [
      { error: 'Lancer le bras gauche vers l’arrière et entraîner le buste en rotation.', remediation: 'Imaginer tenir une barre fixe devant soi qu’on tire vers la poitrine.' },
      { error: 'Laisser le bras libre pendre mollement le long de la cuisse.', remediation: 'Exiger de montrer la mire avec l’index avant chaque déclenchement.' }
    ],
    evaluationAndSafety: 'Mire lointaine souple (cône sur poteau hors zone de chute) ; ramassage collectif uniquement.',
    diagram: {
      court: 'poids',
      caption: 'Utilisation du bras libre pointant la mire lointaine puis bloqué contre le flanc au lancer',
      actors: [
        { x: 74, y: 100, role: 'attacker', label: 'L1' },
        { x: 350, y: 100, role: 'target', label: 'MIRE' }
      ],
      arrows: [
        { x1: 84, y1: 100, x2: 342, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'lp-14',
    chapterId: 'poids',
    number: 14,
    theme: 'Blocage & Chaîne motrice',
    title: 'Lancer explosif à l’arrêt en extension totale sur la pointe',
    objective: 'Libérer toute la puissance de poussée jusqu’au bout des doigts et des orteils sans freiner en fin de geste.',
    goal: 'Terminer chaque lancer haut sur les pointes de pieds avec le bras totalement tendu vers l’avant-haut.',
    executionAndConditions:
      'Cercle ou ligne sécurisée, poids adapté et exercice en binômes alternés. Le lanceur réalise 3 lancers en se concentrant exclusivement sur le « claqué » final des doigts et la montée sur demi-pointes en fin de geste (« finir grand ! »).',
    instructions: [
      'Pousser le poids avec la pulpe des doigts à la toute fin de l’extension du coude.',
      'Finir complètement dressé sur l’avant-pied avant (et jamais affaissé sur les talons).'
    ],
    variables: {
      simplify: 'Travailler avec un médecine-ball de 1 kg pour sentir le fouetté final rapide.',
      complexify: 'Passer au poids supérieur (+1 kg) tout en conservant la même vitesse de sortie.'
    },
    realizationCriteria: [
      'Extension intégrale du bras lanceur à ~40° vers le haut.',
      'Chevilles tendues à l’instant où le poids quitte les doigts.'
    ],
    successCriteria: [
      'Posture haute et tendue tenue 1 seconde après le lâcher.',
      'Gain de distance constaté grâce au fouetté final des doigts.'
    ],
    differentiation: {
      beginner: 'Poussée avec ballon léger 1 kg en insistant sur la montée sur pointes.',
      intermediate: 'Lancer complet de profil avec poids 3 kg et extension finale.',
      advanced: 'Poussée explosive en O’Brien avec extension maximale et rattrapage.'
    },
    commonErrors: [
      { error: 'Arrêter la poussée quand le bras est à moitié plié.', remediation: 'Demander de « toucher les nuages avec les ongles » après le départ du poids.' },
      { error: 'Laisser le talon avant planté lourdement sans extension de cheville.', remediation: 'Ajouter 3 petits sauts verticaux d’échauffement avant de prendre le poids.' }
    ],
    evaluationAndSafety: 'Contrôler le maintien du poids au cou avant l’extension ; ramassage groupé au sifflet.',
    diagram: {
      court: 'poids',
      caption: 'Focus sur le claqué final des doigts et la montée sur pointes dans le secteur',
      actors: [
        { x: 74, y: 100, role: 'attacker', label: 'EXT' },
        { x: 74, y: 150, role: 'coach', label: 'OBS' },
        { x: 280, y: 100, role: 'target', label: 'LOIN' }
      ],
      arrows: [
        { x1: 84, y1: 100, x2: 274, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'lp-15',
    chapterId: 'poids',
    number: 15,
    theme: 'Blocage & Chaîne motrice',
    title: 'Lancer multi-engins (léger / standard / lourd) pour l’explosivité',
    objective: 'Développer la vitesse d’exécution de la chaîne motrice par effet de contraste entre engins de masses différentes.',
    goal: 'Transférer la vitesse gestuelle acquise avec l’engin léger vers le poids réglementaire.',
    executionAndConditions:
      '2 à 3 cercles organisés en série contrastée sur la même ligne de sécurité : 1 médecine-ball de 1 kg, 1 poids de 3 kg et 1 poids de 4 kg (ou 2/3/4 kg). Chaque élève effectue 1 jet avec l’engin léger (vitesse maximale), puis 1 jet avec l’engin lourd (sensation de poussée complète), puis 1 jet avec son poids d’évaluation.',
    instructions: [
      'Avec l’engin léger, chercher la vitesse de rotation et de bras la plus rapide possible sans perdre le maintien au cou.',
      'Avec votre poids habituel, reproduire exactement la même vivacité gestuelle.'
    ],
    variables: {
      simplify: 'Alterner uniquement entre 1 kg et 2 kg (ou 2 kg et 3 kg).',
      complexify: 'Mesurer systématiquement le dernier jet au poids standard après la série contrastée.'
    },
    realizationCriteria: [
      'Maintien de la posture technique identique quel que soit le poids de l’engin.',
      'Accélération progressive continue sur toute la chaîne motrice.'
    ],
    successCriteria: [
      'Amélioration immédiate de la vitesse de lâcher et de la distance sur le poids standard.',
      'Respect intégral des consignes de tenue et de sécurité.'
    ],
    differentiation: {
      beginner: 'Contraste léger (1 kg / 2 kg / 3 kg) de profil.',
      intermediate: 'Contraste standard (2 kg / 3 kg / 4 kg) avec pas chassé ou O’Brien.',
      advanced: 'Contraste complet avec mesure du record de séance au poids officiel.'
    },
    commonErrors: [
      { error: 'Fouetter avec l’engin léger parce qu’il semble facile à lancer.', remediation: 'Conserver impérativement la tenue collée au cou sur les 3 engins.' },
      { error: 'Se crisper sur l’engin plus lourd et oublier l’action des jambes.', remediation: 'Fléchir davantage les genoux et rester fluide sur les épaules.' }
    ],
    evaluationAndSafety: 'Ne jamais laisser traîner plusieurs poids au sol dans la zone d’attente ; utiliser un râtelier ou zone dédiée.',
    diagram: {
      court: 'poids',
      caption: 'Série contrastée (1 kg → 4 kg → poids de référence) sur ligne de sécurité unidirectionnelle',
      actors: [
        { x: 74, y: 100, role: 'attacker', label: 'L1' },
        { x: 40, y: 132, role: 'ball' },
        { x: 40, y: 100, role: 'ball' },
        { x: 40, y: 68, role: 'ball' },
        { x: 260, y: 100, role: 'target', label: 'RECORD' }
      ],
      arrows: [
        { x1: 84, y1: 100, x2: 254, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'lp-16',
    chapterId: 'poids',
    number: 16,
    theme: 'Lâcher haut & Rattrapage',
    title: 'Lancer par-dessus un fil ou une barre haute à 38°–42°',
    objective: 'Corriger les trajectoires trop tendues (« rasantes ») en fixant un repère d’angle d’envol optimal.',
    goal: 'Faire passer le poids nettement au-dessus du ruban tendu devant le cercle afin de maximiser la portée.',
    executionAndConditions:
      'Cercle officiel devant lequel deux poteaux souples (placés hors secteur ou à 3 m en avant sur les côtés) soutiennent un élastique ou ruban de couleur entre 2,40 m et 2,80 m de hauteur. Chaque élève lance en visant le ciel au-dessus du ruban.',
    instructions: [
      'Regarder au-dessus du ruban au moment de déclencher l’extension finale.',
      'Pousser le poids vers le haut et vers l’avant — ni tout droit horizontalement, ni à la verticale pure.'
    ],
    variables: {
      simplify: 'Baisser le ruban à 2,10 m et travailler avec balle lestée de 2 kg.',
      complexify: 'Élever le ruban à 2,80 m–3,00 m à 2,5 m devant le butoir.'
    },
    realizationCriteria: [
      'Angle de bras et trajectoire initiale comprise entre 38° et 42°.',
      'Sommet de parabole situé à mi-chemin entre le cercle et le point de chute.'
    ],
    successCriteria: [
      '4 lancers sur 4 passant au-dessus du ruban tout en retombant loin dans le secteur.',
      'Gain mesurable sur les jets qui respectent l’angle optimal.'
    ],
    differentiation: {
      beginner: 'Ruban à 2,10 m avec poussée de face/profil.',
      intermediate: 'Ruban à 2,50 m avec lancer complet de profil ou dos.',
      advanced: 'Ruban à 2,80 m+ sur élan O’Brien à vitesse maximale.'
    },
    commonErrors: [
      { error: 'Lancer en cloche verticale qui retombe à 4 mètres seulement.', remediation: 'Pousser la hanche vers l’avant contre le butoir pour donner la composante horizontale.' },
      { error: 'Lancer tout droit sous le ruban (trajectoire plate).', remediation: 'Relever le menton et le regard vers le sommet du ciel en face avant l’extension du coude.' }
    ],
    evaluationAndSafety: 'Poteaux placés suffisamment larges sur les côtés du secteur pour ne jamais recevoir le poids.',
    diagram: {
      court: 'poids',
      caption: 'Porte aérienne élastique à 2,50 m devant le cercle pour calibrer l’angle de lâcher (~40°)',
      actors: [
        { x: 74, y: 100, role: 'attacker', label: 'L1' },
        { x: 145, y: 100, role: 'hurdle', label: '38-42°' },
        { x: 280, y: 100, role: 'target', label: 'CHUTE' }
      ],
      arrows: [
        { x1: 84, y1: 100, x2: 274, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'lp-17',
    chapterId: 'poids',
    number: 17,
    theme: 'Lâcher haut & Rattrapage',
    title: 'Inversion des pieds (« rattrapage d’équilibre ») devant le butoir',
    objective: 'Éviter de sortir par-dessus le butoir après un lancer puissant en inversant rapidement les appuis.',
    goal: 'Après le lâcher, inverser le pied arrière et le pied avant en restant en équilibre à l’intérieur du cercle.',
    executionAndConditions:
      'Cercle officiel avec butoir visible, atelier d’abord à vide (5 répétitions) puis avec poids adapté. Juste après que le poids a quitté la main (jamais avant !), le lanceur saute très légèrement sur place pour ramener son pied arrière fléchi contre la face intérieure du butoir tout en lançant l’autre jambe en arrière pour freiner.',
    instructions: [
      'Attendre absolument que le poids soit parti de votre main avant d’inverser vos pieds !',
      'Plier le genou droit (pour droitier) contre le butoir pour absorber votre vitesse vers l’avant.'
    ],
    variables: {
      simplify: 'Inversion à vide sur ligne tracée pour mémoriser le changement de pied sans poids.',
      complexify: 'Enchaîner O’Brien complet + blocage + lâcher haut + rattrapage d’équilibre.'
    },
    realizationCriteria: [
      'Rattrapage déclenché uniquement après le lâcher effectif du poids.',
      'Aucun contact sur le dessus du butoir ou hors du cercle.'
    ],
    successCriteria: [
      '4 lancers puissants sur 4 stabilisés dans le cercle sans mordu.',
      'Sortie calme par la moitié arrière.'
    ],
    differentiation: {
      beginner: 'Inversion simple sans saut haut (ramener le pied arrière en appui stable).',
      intermediate: 'Rattrapage dynamique sur lancer de profil ou pas chassé.',
      advanced: 'Rattrapage réflexe indispensable sur O’Brien à vitesse maximale.'
    },
    commonErrors: [
      { error: 'Sauter en rattrapage avant d’avoir poussé le poids (perte massive de force).', remediation: 'Maintenir les deux pieds collés au sol jusqu’à ce que le poids ait franchi la limite du butoir.' },
      { error: 'Toucher le dessus du butoir lors du changement de pied.', remediation: 'Freiner un peu plus tôt et fléchir le genou de rattrapage.' }
    ],
    evaluationAndSafety: 'Contrôler la hauteur du butoir ; aucun élève devant le cercle.',
    diagram: {
      court: 'poids',
      caption: 'Rattrapage d’équilibre post-lâcher : inversion rapide des pieds sans mordre le butoir',
      actors: [
        { x: 74, y: 100, role: 'attacker', label: 'L1' },
        { x: 96, y: 100, role: 'target', label: 'RAT' },
        { x: 74, y: 150, role: 'coach', label: 'JUGE' }
      ],
      arrows: [
        { x1: 84, y1: 100, x2: 260, y2: 100, type: 'shot' },
        { x1: 96, y1: 104, x2: 64, y2: 104, type: 'pass' }
      ]
    }
  },
  {
    id: 'lp-18',
    chapterId: 'poids',
    number: 18,
    theme: 'Lâcher haut & Rattrapage',
    title: 'Lancers sur cibles de distance (contrat personnel mesuré)',
    objective: 'Engager toute la chaîne motrice pour franchir des zones de performance progressives dans le secteur.',
    goal: 'Atteindre sa zone de distance objectif en validant à la fois la technique et la sécurité du cercle.',
    executionAndConditions:
      'Secteur balisé par des arcs de cercle ou plots latéraux tous les 1,50 m (Zone 1 : 5–6,5 m ; Zone 2 : 6,5–8 m ; Zone 3 : 8–9,5 m ; Zone 4 : > 9,5 m). Chaque élève dispose de 3 lancers avec son poids adapté et annonce sa zone cible avant d’entrer dans le cercle.',
    instructions: [
      'Associer un bon angle d’envol (~40°), une tenue au cou parfaite et un blocage ferme.',
      'Rester concentré dans le cercle jusqu’à la retombée de l’engin.'
    ],
    variables: {
      simplify: 'Partir de profil pour assurer la précision dans l’axe central.',
      complexify: 'Imposer l’élan complet et compter uniquement les lancers dans la moitié centrale du secteur.'
    },
    realizationCriteria: [
      'Trajectoire haute tombant proprement dans le secteur de 34,92°.',
      'Respect complet de la règle de sortie arrière.'
    ],
    successCriteria: [
      'Validation d’au moins 2 lancers dans sa zone objectif ou supérieure.',
      'Zéro faute réglementaire sur les 3 tentatives.'
    ],
    differentiation: {
      beginner: 'Contrat Zone 1 ou 2 avec poids léger/intermédiaire.',
      intermediate: 'Contrat Zone 2 ou 3 avec élan maîtrisé.',
      advanced: 'Contrat Zone 4 avec chaîne motrice complète.'
    },
    commonErrors: [
      { error: 'Forcer du bras et sortir du secteur sur la gauche ou la droite.', remediation: 'Rester aligné face à la cible centrale jusqu’au bout du geste.' },
      { error: 'Se précipiter hors du cercle pour vérifier où est tombé le poids.', remediation: 'Attendre le signal du juge de cercle avant toute sortie.' }
    ],
    evaluationAndSafety: 'Ramassage en groupe unique au sifflet ; rapporter les poids en les portant ou roulant.',
    diagram: {
      court: 'poids',
      caption: 'Secteur gradué en 4 zones de distance pour valider les contrats personnels de performance',
      actors: [
        { x: 74, y: 100, role: 'attacker', label: 'L1' },
        { x: 180, y: 74, role: 'cone', label: 'Z1' },
        { x: 240, y: 58, role: 'cone', label: 'Z2' },
        { x: 300, y: 42, role: 'cone', label: 'Z3' },
        { x: 356, y: 30, role: 'cone', label: 'Z4' }
      ],
      arrows: [
        { x1: 84, y1: 100, x2: 295, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'lp-19',
    chapterId: 'poids',
    number: 19,
    theme: 'Lâcher haut & Rattrapage',
    title: 'Concours collectif par relais de distance (équipes de 4)',
    objective: 'Développer l’entraide technique (coaching par les pairs) et la fiabilité réglementaire sous enjeu d’équipe.',
    goal: 'Cumuler les longueurs valides des 4 équipiers sur 2 manches sans essai nul.',
    executionAndConditions:
      '2 cercles officiels parallèles ou 1 cercle avec rotation rapide par équipes de 4. Le lanceur 1 lance, on plante un repère au point de chute ; le lanceur 2 observe et corrige (tenue au cou / sortie arrière) puis lance ; chaque essai mordu ou jeté hors secteur rapporte 0 m à l’équipe.',
    instructions: [
      'Observer votre coéquipier avant son essai pour vérifier sa tenue au cou et son angle de poussée.',
      'Sécuriser la sortie arrière pour garantir des mètres précieux à votre équipe.'
    ],
    variables: {
      simplify: 'Ajouter un bonus de +50 cm pour chaque équipe réussissant 100 % de sorties arrière propres.',
      complexify: 'Appliquer les mesures officielles au centimètre au décamètre.'
    },
    realizationCriteria: [
      'Application des consignes de sécurité collective et de coaching positif.',
      'Maîtrise technique conservée malgré l’émulation.'
    ],
    successCriteria: [
      'Zéro essai annulé pour sortie avant ou mordu.',
      'Amélioration du score collectif à la 2e manche.'
    ],
    differentiation: {
      beginner: 'Lancers de profil avec poids adaptés à chacun.',
      intermediate: 'Lancers avec pas chassé ou O’Brien et coaching mutuel.',
      advanced: 'Gestion tactique de la prise de risque à la 2e manche.'
    },
    commonErrors: [
      { error: 'Entrer dans le secteur avant que le dernier lanceur de la vague n’ait fini.', remediation: 'Désigner un chef de sécurité par cercle avec drapeau rouge/vert.' },
      { error: 'Se décourager après un jet court.', remediation: 'Corriger immédiatement l’angle d’envol avec le coach partenaire.' }
    ],
    evaluationAndSafety: 'Sécurité absolue du secteur sous la responsabilité du chef de sécurité désigné.',
    diagram: {
      court: 'poids',
      caption: 'Concours collectif par quatuors avec coach de cercle et chef de sécurité secteur',
      actors: [
        { x: 74, y: 100, role: 'attacker', label: 'E1' },
        { x: 46, y: 132, role: 'coach', label: 'COACH' },
        { x: 74, y: 152, role: 'coach', label: 'SEC' },
        { x: 250, y: 100, role: 'target', label: 'CUMUL' }
      ],
      arrows: [
        { x1: 84, y1: 100, x2: 244, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'lp-20',
    chapterId: 'poids',
    number: 20,
    theme: 'Lâcher haut & Rattrapage',
    title: 'Concours officiel de référence (3 essais mesurés + grille)',
    objective: 'Évaluer la performance finale au lancer de poids ainsi que les 4 observables techniques sur la grille.',
    goal: 'Réaliser sa meilleure marque officielle sur 3 essais valides en obtenant les 4 critères positifs.',
    executionAndConditions:
      'Cercle officiel de 2,135 m avec butoir, secteur tracé à 34,92°, décamètre, feuille de concours et organisation en 2 vagues. Pendant qu’un groupe lance ses 3 essais, l’autre assure les fonctions officielles : juge de cercle (tenue/mordu/sortie arrière), mesureur au point de chute, secrétaire et observateur sur la grille APS (Position, Tenue, Poussée, Équilibre).',
    instructions: [
      'Prendre le temps de bien vous placer dos à l’aire avec le poids calé au cou avant de lancer.',
      'En tant que juge/observateur, mesurer au point d’impact le plus proche du cercle et valider la grille.'
    ],
    variables: {
      simplify: 'Autoriser le lancer de profil si le lancer dos au secteur n’est pas encore stabilisé.',
      complexify: 'Exiger l’enchaînement dos au secteur / O’Brien et l’application intégrale du règlement officiel.'
    },
    realizationCriteria: [
      'Position dos au secteur (ou profil maîtrisé), tenue au cou constante.',
      'Poussée complète jambes-bras et équilibre stable dans le cercle.'
    ],
    successCriteria: [
      'Au moins 2 essais mesurés valides sur 3.',
      'Validation de 3 ou 4 critères positifs sur la grille d’observation.'
    ],
    differentiation: {
      beginner: '3 essais validés dans le secteur avec focus sécurité et tenue au cou.',
      intermediate: '3 essais avec translation maîtrisée et objectif de record personnel.',
      advanced: 'Performance maximale avec O’Brien fluide et maîtrise complète des 4 critères.'
    },
    commonErrors: [
      { error: 'Tirer le zéro du décamètre depuis le butoir au lieu du centre du cercle (fausse mesure).', remediation: 'Passer le ruban par le centre du cercle et lire à l’arête intérieure du butoir.' },
      { error: 'Oublier d’attendre le signal avant de pénétrer dans le secteur pour mesurer.', remediation: 'Le mesureur reste sur la ligne extérieure du secteur jusqu’à l’impact du poids.' }
    ],
    evaluationAndSafety: 'Strict respect des zones d’attente ; saisie des performances et observables sur la grille de l’APS.',
    diagram: {
      court: 'poids',
      caption: 'Concours officiel en 3 essais avec jury élève complet (juge, mesureur, secrétaire, observateur)',
      actors: [
        { x: 74, y: 100, role: 'attacker', label: 'L1' },
        { x: 74, y: 146, role: 'coach', label: 'JUGE' },
        { x: 255, y: 162, role: 'coach', label: 'MES' },
        { x: 34, y: 146, role: 'coach', label: 'SEC' }
      ],
      arrows: [
        { x1: 84, y1: 100, x2: 260, y2: 100, type: 'shot' }
      ]
    }
  }
];

export const PPG_SITUATIONS: SituationSheet[] = [
  {
    id: 'pp-01',
    chapterId: 'ppg',
    number: 1,
    theme: 'Circuits HIIT & Cardio',
    title: 'Circuit intermittent 20"/10" à 6 ateliers (inspiré du format Tabata)',
    objective: 'Développer l’endurance cardio-respiratoire et musculaire sur un circuit scolaire 20"/10" inspiré du format intermittent Tabata (sans charge maximale).',
    goal: 'Compléter 2 tours complets de 6 ateliers en maintenant une exécution technique propre du début à la fin.',
    executionAndConditions:
      'Espace de 20 × 15 m organisé en cercle à 6 postes espacés de 3 m (1. Jumping jacks, 2. Montées de genoux, 3. Squats contrôlés, 4. Mountain climbers, 5. Pas chassés navette 4 m, 6. Planche sur avant-bras), tapis individuels et chrono sonore. À la différence du protocole Tabata strict (8 × 20"/10" à intensité supramaximale sur un exercice), ce circuit scolaire adapte le rythme 20" effort / 10" rotation sur 6 ateliers polyvalents (2 tours = 6 min).',
    instructions: [
      'Privilégier la qualité de posture avant la vitesse : dos plat, genoux dans l’axe des pointes de pieds.',
      'Respirer régulièrement pendant les 20 secondes sans jamais bloquer le souffle.'
    ],
    variables: {
      simplify: 'Passer en ratio 20"/20" (plus de récupération) ou retirer les sauts (step jacks sans impact).',
      complexify: 'Réaliser 3 tours complets ou enchaîner un bloc intermittent continu 8 × 20"/10" sur deux postes cardio.'
    },
    realizationCriteria: [
      'Alignement tête-tronc-bassin préservé sur les exercices au sol.',
      'Transition fluide et ordonnée d’un poste à l’autre dans les 10 secondes.'
    ],
    successCriteria: [
      'Validation complète des 12 séquences (2 tours) sans arrêt prématuré.',
      'Maintien d’un rythme régulier entre le 1er et le 2e tour.'
    ],
    differentiation: {
      beginner: 'Option sans impact sur les ateliers cardio et pompes/planche sur genoux.',
      intermediate: 'Exécution standard dynamique sur 2 tours de 6 ateliers.',
      advanced: 'Rythme soutenu sur 3 tours avec option explosive (squat sauté).'
    },
    commonErrors: [
      { error: 'Creuser le bas du dos en fin de mountain climbers ou planche.', remediation: 'Basculer vers l’option sur genoux ou ralentir la cadence en serrant les abdos.' },
      { error: 'Genoux rentrant vers l’intérieur lors des squats.', remediation: 'Pousser activement les genoux vers l’extérieur dans l’axe du 2e orteil.' }
    ],
    evaluationAndSafety: 'Prévoir 2 minutes d’hydratation et retour au calme respiratoire après le circuit ; vérifier l’espacement des tapis.',
    diagram: {
      court: 'ppg',
      caption: 'Circuit intermittent circulaire à 6 postes (20" effort / 10" rotation, 2 tours)',
      actors: [
        { x: 100, y: 44, role: 'mat', label: '1.JJ' },
        { x: 200, y: 44, role: 'mat', label: '2.GEN' },
        { x: 300, y: 44, role: 'mat', label: '3.SQT' },
        { x: 300, y: 156, role: 'mat', label: '4.CLM' },
        { x: 200, y: 156, role: 'mat', label: '5.NAV' },
        { x: 100, y: 156, role: 'mat', label: '6.PLN' },
        { x: 200, y: 100, role: 'coach', label: 'BIP' }
      ],
      arrows: [
        { x1: 120, y1: 44, x2: 180, y2: 44, type: 'run' },
        { x1: 220, y1: 44, x2: 280, y2: 44, type: 'run' },
        { x1: 300, y1: 60, x2: 300, y2: 140, type: 'run' },
        { x1: 280, y1: 156, x2: 220, y2: 156, type: 'run' },
        { x1: 180, y1: 156, x2: 120, y2: 156, type: 'run' },
        { x1: 100, y1: 140, x2: 100, y2: 60, type: 'run' }
      ]
    }
  },
  {
    id: 'pp-02',
    chapterId: 'ppg',
    number: 2,
    theme: 'Circuits HIIT & Cardio',
    title: 'HIIT en binôme « Un travaille / Un coach et compte » (30"/30")',
    objective: 'Maintenir une haute qualité technique en intermittent grâce à la correction directe d’un partenaire.',
    goal: 'Cumuler un score élevé de répétitions propres sur 4 blocs tout en corrigeant efficacement son partenaire.',
    executionAndConditions:
      'Plateau de 20 × 15 m divisé en 8 stations individuelles à 2 tapis côte à côte (fentes alternées, pompes adaptées, corde à sauter / sauts lattes, relevés de bassin, navettes 5 m, gainage commando, burpees doux, simulacre de coups sans contact). Binômes sur chaque poste : A travaille 30 s pendant que B observe la posture et compte uniquement les répétitions propres, puis inversion immédiate.',
    instructions: [
      'En tant que coach, ne comptez une répétition que si l’amplitude complète et la posture sont respectées.',
      'En tant qu’exécutant, écoutez la consigne brève de votre binôme sans vous arrêter.'
    ],
    variables: {
      simplify: 'Réduire l’effort à 20 s / 40 s de récupération/observation.',
      complexify: 'Ajouter une contrainte d’objectif minimal de répétitions à maintenir au 2e tour.'
    },
    realizationCriteria: [
      'Amplitude complète validée (ex. cuisses parallèles en squat, poitrine proche du sol en pompe).',
      'Feedback constructif et précis du partenaire.'
    ],
    successCriteria: [
      'Score du 2e tour à ± 10 % du score du 1er tour.',
      'Validation posturale sur au moins 9 répétitions sur 10 comptabilisées.'
    ],
    differentiation: {
      beginner: 'Pompes inclinées sur banc, fentes peu profondes, pas chassés sans saut.',
      intermediate: 'Exécution standard complète sur 30"/30" pendant 8 minutes.',
      advanced: 'Options pliométriques (fentes sautées, pompes claquées ou rapides).'
    },
    commonErrors: [
      { error: 'Compter des demi-répétitions bâclées pour faire du chiffre.', remediation: 'Instaurer la règle stricte du « zéro répétition validée si posture cassée ».' },
      { error: 'Le binôme observateur reste passif sans regarder son camarade.', remediation: 'Remettre 1 critère précis à surveiller sur chaque fiche de poste.' }
    ],
    evaluationAndSafety: 'Espacer suffisamment les cordes à sauter ; retour au calme en binôme 2 minutes.',
    diagram: {
      court: 'ppg',
      caption: '8 postes en binômes (A travaille 30" / B observe la posture et compte, puis inversion)',
      actors: [
        { x: 90, y: 50, role: 'attacker', label: 'A1' },
        { x: 112, y: 50, role: 'coach', label: 'B1' },
        { x: 200, y: 50, role: 'attacker', label: 'A2' },
        { x: 222, y: 50, role: 'coach', label: 'B2' },
        { x: 300, y: 50, role: 'attacker', label: 'A3' },
        { x: 322, y: 50, role: 'coach', label: 'B3' },
        { x: 140, y: 150, role: 'attacker', label: 'A4' },
        { x: 162, y: 150, role: 'coach', label: 'B4' },
        { x: 260, y: 150, role: 'attacker', label: 'A5' },
        { x: 282, y: 150, role: 'coach', label: 'B5' }
      ],
      arrows: [
        { x1: 124, y1: 50, x2: 188, y2: 50, type: 'pass' },
        { x1: 234, y1: 50, x2: 288, y2: 50, type: 'pass' }
      ]
    }
  },
  {
    id: 'pp-03',
    chapterId: 'ppg',
    number: 3,
    theme: 'Circuits HIIT & Cardio',
    title: 'EMOM 10 minutes (« Chaque minute, un contrat »)',
    objective: 'Gérer intelligemment son rythme d’effort pour gagner du temps de récupération tout en maintenant la régularité.',
    goal: 'Accomplir le nombre exact de répétitions au début de chaque minute durant 10 minutes consécutives.',
    executionAndConditions:
      'Plateau divisé en couloirs ou carrés de 3 × 3 m par élève (ou binômes) avec chronomètre visible affichant chaque minute et tableau des contrats (Minutes impaires : 10 squats + 10 jumping jacks + 20 m navette ; Minutes paires : 8 pompes adaptées + 12 mountain climbers + 15 s planche). Le temps restant dans la minute sert de récupération.',
    instructions: [
      'Adoptez une cadence fluide qui vous laisse environ 15 à 20 secondes de souffle avant la minute suivante.',
      'Ne pas sacrifier la technique pour gagner 3 secondes.'
    ],
    variables: {
      simplify: 'Réduire la durée à 6 minutes ou baisser de 2 répétitions chaque exercice.',
      complexify: 'Monter à 12 minutes et ajouter 2 répétitions à chaque bloc.'
    },
    realizationCriteria: [
      'Respiration contrôlée durant les transitions et récupération active debout.',
      'Régularité du temps d’exécution entre la minute 1 et la minute 10.'
    ],
    successCriteria: [
      'Toutes les tâches bouclées avant la fin de chaque minute durant 10 minutes.',
      'Conservation de la propreté des mouvements jusqu’à la dernière série.'
    ],
    differentiation: {
      beginner: 'Contrat adapté (6 pompes genoux / 8 squats / 1 navette).',
      intermediate: 'Contrat standard (8 pompes / 10 squats / 2 navettes).',
      advanced: 'Contrat intensif (12 répétitions rapides + 20 s gainage).'
    },
    commonErrors: [
      { error: 'Partir à 100 % sur les 2 premières minutes puis déborder dans la minute suivante.', remediation: 'Calibrer le volume dès la minute 1 pour terminer en 40 secondes environ.' },
      { error: 'Se coucher au sol pendant les 15 secondes de repos.', remediation: 'Rester debout en marchant sur place et respirer amplement.' }
    ],
    evaluationAndSafety: 'Afficher clairement les répétitions et le chrono ; hydrater à la 5e minute si nécessaire.',
    diagram: {
      court: 'ppg',
      caption: 'Aire quadrillée de stations individuelles avec chrono central visible pour l’EMOM 10 minutes',
      actors: [
        { x: 100, y: 60, role: 'mat', label: 'E1' },
        { x: 180, y: 60, role: 'mat', label: 'E2' },
        { x: 260, y: 60, role: 'mat', label: 'E3' },
        { x: 100, y: 140, role: 'mat', label: 'E4' },
        { x: 180, y: 140, role: 'mat', label: 'E5' },
        { x: 260, y: 140, role: 'mat', label: 'E6' },
        { x: 340, y: 100, role: 'coach', label: 'CHRONO' }
      ],
      arrows: [
        { x1: 100, y1: 72, x2: 100, y2: 124, type: 'run' },
        { x1: 180, y1: 72, x2: 180, y2: 124, type: 'run' },
        { x1: 260, y1: 72, x2: 260, y2: 124, type: 'run' }
      ]
    }
  },
  {
    id: 'pp-04',
    chapterId: 'ppg',
    number: 4,
    theme: 'Circuits HIIT & Cardio',
    title: 'AMRAP 6 minutes en quatuor (Relais navette + atelier)',
    objective: 'Associer effort intermittent collectif, transitions vives et solidarité d’équipe.',
    goal: 'Cumuler un maximum de tours complets en 6 minutes en enchaînant sprint court et exercice technique.',
    executionAndConditions:
      'Plateau de 20 × 15 m organisé en 6 couloirs parallèles (1 quatuor par couloir) : au bout de 15 m est posé un tapis d’atelier. Le joueur 1 court 15 m, réalise 6 squats complets (ou 6 burpees/pompes), revient taper la main du joueur 2 qui part aussitôt pendant que l’équipe compte à voix haute chaque tour validé.',
    instructions: [
      'Accélérer franchement sur la course mais freiner proprement avant le tapis.',
      'Exécuter toutes les répétitions proprement devant le témoin visuel de votre équipe.'
    ],
    variables: {
      simplify: 'Réduire la distance de course à 10 m et le bloc à 4 répétitions.',
      complexify: 'Doubler la durée à 2 × 5 minutes en changeant d’exercice technique à chaque manche.'
    },
    realizationCriteria: [
      'Passage de relais propre (tape dans la main) derrière la ligne de départ.',
      'Amplitude complète sur l’exercice au bout du couloir.'
    ],
    successCriteria: [
      'Maintien d’une cadence élevée et continue pendant les 6 minutes.',
      'Entraide vocale et respect de la technique sous fatigue.'
    ],
    differentiation: {
      beginner: 'Squats ou pas chassés au bout du couloir (5 répétitions).',
      intermediate: '6 squats sautés ou 6 pompes adaptées au bout du couloir.',
      advanced: '8 burpees complets + sprint retour explosif.'
    },
    commonErrors: [
      { error: 'Partir avant le contact de main sur la ligne.', remediation: 'Placer un plot de ligne de relais que le joueur en attente ne doit pas franchir avant le tap.' },
      { error: 'Tricher sur l’amplitude à l’autre bout par précipitation.', remediation: 'Compter à haute voix avec le regard de l’équipe en bout de couloir.' }
    ],
    evaluationAndSafety: 'Tapis antidérapants bien calés ; espace libre de 2 m entre chaque couloir.',
    diagram: {
      court: 'ppg',
      caption: 'Relais navette 15 m + atelier technique au tapis sur 4 couloirs parallèles (AMRAP 6 min)',
      actors: [
        { x: 56, y: 50, role: 'attacker', label: 'A1' },
        { x: 56, y: 100, role: 'attacker', label: 'B1' },
        { x: 56, y: 150, role: 'attacker', label: 'C1' },
        { x: 330, y: 50, role: 'mat', label: 'ATEL' },
        { x: 330, y: 100, role: 'mat', label: 'ATEL' },
        { x: 330, y: 150, role: 'mat', label: 'ATEL' }
      ],
      arrows: [
        { x1: 66, y1: 50, x2: 312, y2: 50, type: 'run' },
        { x1: 312, y1: 58, x2: 66, y2: 58, type: 'pass' },
        { x1: 66, y1: 100, x2: 312, y2: 100, type: 'run' }
      ]
    }
  },
  {
    id: 'pp-05',
    chapterId: 'ppg',
    number: 5,
    theme: 'Circuits HIIT & Cardio',
    title: 'Circuit pyramide cardio-respiratoire (20"-30"-40"-30"-20")',
    objective: 'Gérer une charge d’effort progressivement croissante puis décroissante en conservant la lucidité respiratoire.',
    goal: 'Traverser les 5 paliers de la pyramide en adaptant sa vitesse d’exécution à la durée annoncée.',
    executionAndConditions:
      'Plateau dégagé avec 5 postes disposés en ligne ou grand rectangle (1. Corde à sauter / rebonds, 2. Fentes dynamiques, 3. Navettes croisées, 4. Gainage dynamique planche-mains, 5. Montées de genoux rapides). Chaque atelier dure successivement 20 s, 30 s, 40 s, 30 s puis 20 s avec toujours 20 s de récupération/rotation entre postes.',
    instructions: [
      'Sur le palier central de 40 secondes, réguler votre cadence dès les 10 premières secondes pour tenir jusqu’au bip.',
      'À l’inverse, libérer toute votre énergie sur le dernier palier court de 20 secondes.'
    ],
    variables: {
      simplify: 'Pyramide réduite à 15"-25"-15" avec 25 s de pause entre ateliers.',
      complexify: 'Enchaîner 2 pyramides complètes avec 3 minutes de récupération active entre les deux.'
    },
    realizationCriteria: [
      'Adaptation consciente du rythme selon la durée du palier.',
      'Respiration rythmée sans apnée ni crispation cervicale.'
    ],
    successCriteria: [
      'Achèvement intégral des 5 paliers sans abandon technique sur le bloc de 40 secondes.',
      'Retour au calme maîtrisé dans les 2 minutes finales.'
    ],
    differentiation: {
      beginner: 'Options à faible impact sur le palier 40 s.',
      intermediate: 'Pyramide standard en maîtrise posturale continue.',
      advanced: 'Haute fréquence maintenue sur tous les paliers y compris le 40 s.'
    },
    commonErrors: [
      { error: 'Partir sur le 40 s à l’allure du 20 s et craquer au bout de 25 secondes.', remediation: 'Annoncer clairement la durée avant chaque départ pour que l’élève calibre son allure.' },
      { error: 'S’affaisser pendant les 20 s de pause.', remediation: 'Marcher lentement autour de son atelier en soufflant profondément.' }
    ],
    evaluationAndSafety: 'Contrôle des alignements articulaires au passage de l’enseignant ; hydratation prévue après la pyramide.',
    diagram: {
      court: 'ppg',
      caption: '5 postes en ligne avec durées pyramidales (20" - 30" - 40" - 30" - 20")',
      actors: [
        { x: 64, y: 100, role: 'mat', label: '20s' },
        { x: 132, y: 100, role: 'mat', label: '30s' },
        { x: 200, y: 100, role: 'mat', label: '40s' },
        { x: 268, y: 100, role: 'mat', label: '30s' },
        { x: 336, y: 100, role: 'mat', label: '20s' },
        { x: 200, y: 36, role: 'coach', label: 'CHRONO' }
      ],
      arrows: [
        { x1: 80, y1: 100, x2: 114, y2: 100, type: 'run' },
        { x1: 148, y1: 100, x2: 182, y2: 100, type: 'run' },
        { x1: 218, y1: 100, x2: 252, y2: 100, type: 'run' },
        { x1: 284, y1: 100, x2: 318, y2: 100, type: 'run' }
      ]
    }
  },
  {
    id: 'pp-06',
    chapterId: 'ppg',
    number: 6,
    theme: 'Parcours motricité & coordination',
    title: 'Échelle de rythme : 5 gammes de coordination d’appuis',
    objective: 'Développer la dissociation jambes-bras, la légèreté des chevilles et la précision motrice à haute fréquence.',
    goal: 'Traverser les 10 barreaux sur 5 enchaînements différents sans jamais toucher ni déplacer l’échelle.',
    executionAndConditions:
      '4 échelles de rythme (ou lattes posées tous les 40 cm au sol) installées en parallèle sur plateau sec, 6 à 8 élèves par file avec zone de retour extérieure. Enchaîner successivement : 1) un pied par case, 2) deux pieds par case, 3) pas latéraux croisés, 4) cloche-pied droite/gauche, 5) dedans-dehors (« Icky Shuffle ») suivi d’une accélération sur 5 m.',
    instructions: [
      'Poser uniquement l’avant-pied dans chaque case en gardant les talons légers au-dessus du sol.',
      'Laisser les bras accompagner le rythme des pieds au lieu de baisser la tête vers le sol.'
    ],
    variables: {
      simplify: 'Démarrer à allure modérée avec regard légèrement devant la case suivante.',
      complexify: 'Enchaîner deux passages en miroir côte à côte ou rajouter un signal visuel à la sortie.'
    },
    realizationCriteria: [
      'Appuis brefs, silencieux et élastiques au milieu des cases.',
      'Dissociation haut/bas sans blocage des bras.'
    ],
    successCriteria: [
      '0 barreau accroché ou déplacé sur au moins 4 des 5 gammes.',
      'Sortie accélérée fluide sur 5 m.'
    ],
    differentiation: {
      beginner: 'Gammes 1, 2 et 3 à vitesse contrôlée sans sortie sprint.',
      intermediate: 'Les 5 gammes complètes avec rythme croissant.',
      advanced: 'Vitesse maximale avec ballon tenu en main ou réaction à couleur levée en sortie.'
    },
    commonErrors: [
      { error: 'Fixer ses propres pieds à la verticale et courber le dos.', remediation: 'Porter le regard deux cases devant l’appui actuel.' },
      { error: 'Courir talons à plat avec bruit sourd.', remediation: 'Rebondir uniquement sur la pointe des pieds comme sur des braises chaudes.' }
    ],
    evaluationAndSafety: 'Échelles parfaitement tendues à plat sans plis ; retour par les couloirs extérieurs.',
    diagram: {
      court: 'ppg',
      caption: '4 échelles parallèles avec sortie accélérée 5 m et couloirs de retour sécurisés',
      actors: [
        { x: 52, y: 48, role: 'attacker', label: 'F1' },
        { x: 52, y: 100, role: 'attacker', label: 'F2' },
        { x: 52, y: 152, role: 'attacker', label: 'F3' },
        { x: 140, y: 48, role: 'hurdle' },
        { x: 170, y: 48, role: 'hurdle' },
        { x: 200, y: 48, role: 'hurdle' },
        { x: 230, y: 48, role: 'hurdle' },
        { x: 340, y: 48, role: 'cone', label: '5m' }
      ],
      arrows: [
        { x1: 62, y1: 48, x2: 330, y2: 48, type: 'run' },
        { x1: 62, y1: 100, x2: 330, y2: 100, type: 'run' },
        { x1: 62, y1: 152, x2: 330, y2: 152, type: 'run' }
      ]
    }
  },
  {
    id: 'pp-07',
    chapterId: 'ppg',
    number: 7,
    theme: 'Parcours motricité & coordination',
    title: 'Parcours en étoile et changements de direction (COD 45°/90°/180°)',
    objective: 'Maîtriser le freinage excentrique et la ré-accélération dans toutes les directions en préservant les genoux.',
    goal: 'Toucher les 4 branches extérieures de l’étoile dans l’ordre annoncé en moins de 14 secondes.',
    executionAndConditions:
      '2 aires de 12 × 12 m équipées d’un plot central et de 4 cônes de couleur aux sommets (à 5 m du centre : devant, gauche, droite, arrière-diagonale), binômes chronométrant. Au signal, l’élève quitte le centre, touche le cône annoncé (ou suit l’ordre Rouge-Bleu-Jaune-Vert) en revenant au centre entre chaque branche.',
    instructions: [
      'Freiner en abaissant les hanches et en poussant sur le pied extérieur avant de repartir vers le centre.',
      'Garder toujours les yeux vers le plot suivant pendant le changement d’appui.'
    ],
    variables: {
      simplify: 'Réduire les branches à 3,5 m et annoncer la séquence complète avant le départ.',
      complexify: 'Annoncer la couleur suivante seulement pendant le retour vers le centre (réaction cognitive).'
    },
    realizationCriteria: [
      'Pied extérieur planté fermement pour bloquer et relancer sans croiser les jambes.',
      'Centre de gravité bas dans tous les virages.'
    ],
    successCriteria: [
      'Zéro glissade ni contournement large autour des plots.',
      'Progression chronométrique d’au moins 1 seconde entre le 1er et le 3e essai.'
    ],
    differentiation: {
      beginner: 'Séquence connue d’avance à allure modérée.',
      intermediate: 'Séquence chronométrée à haute intensité avec pivot bas.',
      advanced: 'Réaction visuelle à la couleur levée par le coach au centre.'
    },
    commonErrors: [
      { error: 'Tourner en grand arc de cercle autour du cône au lieu de freiner net.', remediation: 'Imposer de toucher le sommet du cône avec la main basse pour forcer l’abaissement du bassin.' },
      { error: 'Genou qui rentre vers l’intérieur lors du freinage latéral.', remediation: 'Orienter la pointe de pied et le genou ensemble dans la direction de relance.' }
    ],
    evaluationAndSafety: 'Surface sèche et propre ; 60 s de pause minimale entre deux passages maximaux.',
    diagram: {
      court: 'ppg',
      caption: 'Étoile de changements de direction (4 branches à 5 m) depuis le plot central',
      actors: [
        { x: 200, y: 100, role: 'attacker', label: 'CTR' },
        { x: 200, y: 34, role: 'cone', label: 'N' },
        { x: 290, y: 100, role: 'cone', label: 'E' },
        { x: 200, y: 166, role: 'cone', label: 'S' },
        { x: 110, y: 100, role: 'cone', label: 'O' },
        { x: 350, y: 40, role: 'coach', label: 'CHRONO' }
      ],
      arrows: [
        { x1: 200, y1: 90, x2: 200, y2: 44, type: 'run' },
        { x1: 206, y1: 96, x2: 280, y2: 100, type: 'shot' },
        { x1: 200, y1: 110, x2: 200, y2: 156, type: 'pass' }
      ]
    }
  },
  {
    id: 'pp-08',
    chapterId: 'ppg',
    number: 8,
    theme: 'Parcours motricité & coordination',
    title: 'Parcours d’équilibre dynamique, sauts ciblés et franchissement',
    objective: 'Développer le contrôle proprioceptif, la précision de placement du pied et la fluidité motrice.',
    goal: 'Enchaîner sans faute ni perte d’équilibre les 4 modules du parcours technique.',
    executionAndConditions:
      '2 parcours identiques parallèles sur 20 m composés de : Module 1 (poutre basse ou ligne droite talon-pointe sur 4 m), Module 2 (slalom serré à 5 cônes), Module 3 (6 cerceaux en appuis alternés asymétriques), Module 4 (3 mini-haies de 30 cm suivies d’une réception stabilisée 2 s sur 1 pied).',
    instructions: [
      'Contrôler l’atterrissage final pendant 2 secondes complètes sans poser l’autre pied ni sautiller.',
      'Rester fluide d’un module à l’autre en gérant l’accélération puis le ralentissement précis.'
    ],
    variables: {
      simplify: 'Stabiliser la réception finale sur deux pieds et abaisser les mini-haies à 15 cm.',
      complexify: 'Réaliser le parcours en tenant un ballon de basket en dribble ou un ballon au-dessus de la tête.'
    },
    realizationCriteria: [
      'Absence d’oscillation des bras exagérée sur la poutre/ligne d’équilibre.',
      'Réception silencieuse et amortie par flexion de cheville/genou.'
    ],
    successCriteria: [
      'Parcours bouclé sans pied hors cible ni chute d’obstacle.',
      'Maintien immobile 2 s validé à l’arrivée.'
    ],
    differentiation: {
      beginner: 'Rythme modéré avec réception deux pieds sur tapis.',
      intermediate: 'Rythme dynamique et réception unipodale stabilisée 2 secondes.',
      advanced: 'Chrono rapide avec double tâche (dribble ou passe au partenaire à l’arrivée).'
    },
    commonErrors: [
      { error: 'Passer trop vite à la réception finale et chuter en avant.', remediation: 'Annoncer « 1… 2… TOP ! » à voix haute pour imposer la stabilisation.' },
      { error: 'Regarder ses pieds sur la ligne d’équilibre.', remediation: 'Fixer la fin de la ligne et ouvrir les bras pour l’équilibre latéral.' }
    ],
    evaluationAndSafety: 'Vérifier la stabilité des bancs/poutres basses et l’espace entre haies.',
    diagram: {
      court: 'ppg',
      caption: 'Parcours proprioceptif 4 modules : ligne équilibre → slalom → cerceaux asymétriques → mini-haies & stop',
      actors: [
        { x: 46, y: 100, role: 'attacker', label: 'DEP' },
        { x: 96, y: 100, role: 'mat', label: 'EQ' },
        { x: 165, y: 84, role: 'cone', label: 'SL' },
        { x: 195, y: 116, role: 'cone' },
        { x: 250, y: 100, role: 'target', label: 'CERC' },
        { x: 310, y: 100, role: 'hurdle', label: 'H' },
        { x: 356, y: 100, role: 'cone', label: 'STOP 2s' }
      ],
      arrows: [
        { x1: 56, y1: 100, x2: 145, y2: 96, type: 'run' },
        { x1: 150, y1: 96, x2: 205, y2: 110, type: 'dribble' },
        { x1: 215, y1: 106, x2: 348, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'pp-09',
    chapterId: 'ppg',
    number: 9,
    theme: 'Parcours motricité & coordination',
    title: 'Coordination croisée haute-basse avec cerceaux et passes mur/partenaire',
    objective: 'Synchroniser une tâche de déplacement des membres inférieurs et une manipulation précise des membres supérieurs.',
    goal: 'Enchaîner le déplacement en cerceaux tout en échangeant 6 passes tendues sans perte de balle ni faute d’appuis.',
    executionAndConditions:
      'Plateau divisé en 4 couloirs de 12 m comprenant chacun une ligne de 8 cerceaux décalés et 1 ballon léger, binômes (1 coureur + 1 passeur fixe se déplaçant latéralement à 3 m du couloir). Pendant que le coureur enchaîne les appuis dans les cerceaux, il échange des passes rapides poitrine avec son partenaire.',
    instructions: [
      'Ne pas stopper vos jambes au moment de recevoir ou de lancer le ballon.',
      'Garder les mains prêtes en permanence devant le thorax entre deux pas.'
    ],
    variables: {
      simplify: 'Marcher rapidement dans les cerceaux en échangeant des passes à rebond.',
      complexify: 'Croiser les appuis en pas chassés ou cloche-pied tout en recevant des passes rapides.'
    },
    realizationCriteria: [
      'Dissociation fluide : rythme régulier des pieds malgré les passes.',
      'Passes tendues précises à hauteur du buste.'
    ],
    successCriteria: [
      '6 échanges propres accomplis sur les 8 cerceaux sans chute de ballon.',
      'Zéro arrêt dans le déplacement.'
    ],
    differentiation: {
      beginner: 'Marche dynamique dans cerceaux larges avec passes faciles.',
      intermediate: 'Course légère et passes en continu sur les 8 cerceaux.',
      advanced: 'Sauts latéraux ou croisés avec ballon de basket ou de handball rapide.'
    },
    commonErrors: [
      { error: 'S’arrêter net dans un cerceau dès que le ballon arrive.', remediation: 'Lancer la passe légèrement en avant du partenaire pour l’inciter à avancer.' },
      { error: 'Oublier la cible des cerceaux en regardant uniquement le ballon.', remediation: 'Utiliser la vision périphérique en espaçant les cerceaux régulièrement.' }
    ],
    evaluationAndSafety: 'Permuter les rôles à chaque passage ; cerceaux plats antidérapants.',
    diagram: {
      court: 'ppg',
      caption: '4 couloirs parallèles × 8 cerceaux décalés avec passes latérales en course',
      zones: [
        { x: 86, y: 18, w: 266, h: 36, label: 'Couloir 1 · 8 cerceaux', tone: 'blue' },
        { x: 86, y: 60, w: 266, h: 36, label: 'Couloir 2 · 8 cerceaux', tone: 'emerald' },
        { x: 86, y: 104, w: 266, h: 36, label: 'Couloir 3 · 8 cerceaux', tone: 'amber' },
        { x: 86, y: 148, w: 266, h: 36, label: 'Couloir 4 · 8 cerceaux', tone: 'rose' }
      ],
      actors: [
        { x: 54, y: 36, role: 'attacker', label: 'C1' },
        { x: 185, y: 18, role: 'passer', label: 'P1' },
        { x: 54, y: 78, role: 'attacker', label: 'C2' },
        { x: 185, y: 60, role: 'passer', label: 'P2' },
        { x: 54, y: 122, role: 'attacker', label: 'C3' },
        { x: 185, y: 104, role: 'passer', label: 'P3' },
        { x: 54, y: 166, role: 'attacker', label: 'C4' },
        { x: 185, y: 184, role: 'passer', label: 'P4' }
      ],
      arrows: [
        { x1: 64, y1: 36, x2: 344, y2: 36, type: 'run' },
        { x1: 64, y1: 78, x2: 344, y2: 78, type: 'run' },
        { x1: 64, y1: 122, x2: 344, y2: 122, type: 'run' },
        { x1: 64, y1: 166, x2: 344, y2: 166, type: 'run' },
        { x1: 185, y1: 24, x2: 205, y2: 36, type: 'pass' },
        { x1: 185, y1: 66, x2: 205, y2: 78, type: 'pass' },
        { x1: 185, y1: 110, x2: 205, y2: 122, type: 'pass' },
        { x1: 185, y1: 178, x2: 205, y2: 166, type: 'pass' }
      ],
      steps: [
        {
          stepNumber: 1,
          title: '1. Placement sur 4 couloirs',
          summary: '4 couloirs parallèles de 8 cerceaux balisés ; coureurs au départ face aux passeurs P1–P4.',
          zones: [
            { x: 86, y: 18, w: 266, h: 36, label: 'Couloir 1', tone: 'blue' },
            { x: 86, y: 60, w: 266, h: 36, label: 'Couloir 2', tone: 'emerald' },
            { x: 86, y: 104, w: 266, h: 36, label: 'Couloir 3', tone: 'amber' },
            { x: 86, y: 148, w: 266, h: 36, label: 'Couloir 4', tone: 'rose' }
          ],
          actors: [
            { x: 54, y: 36, role: 'attacker', label: 'C1' },
            { x: 145, y: 18, role: 'passer', label: 'P1' },
            { x: 54, y: 78, role: 'attacker', label: 'C2' },
            { x: 145, y: 60, role: 'passer', label: 'P2' },
            { x: 54, y: 122, role: 'attacker', label: 'C3' },
            { x: 145, y: 104, role: 'passer', label: 'P3' },
            { x: 54, y: 166, role: 'attacker', label: 'C4' },
            { x: 145, y: 184, role: 'passer', label: 'P4' }
          ],
          arrows: [
            { x1: 64, y1: 36, x2: 120, y2: 36, type: 'run' },
            { x1: 64, y1: 78, x2: 120, y2: 78, type: 'run' },
            { x1: 64, y1: 122, x2: 120, y2: 122, type: 'run' },
            { x1: 64, y1: 166, x2: 120, y2: 166, type: 'run' }
          ]
        },
        {
          stepNumber: 2,
          title: '2. Appuis cerceaux + 6 passes',
          summary: 'Les 4 coureurs enchaînent les 8 cerceaux sans s’arrêter en échangeant avec P1–P4.',
          zones: [
            { x: 86, y: 18, w: 266, h: 36, label: 'Couloir 1', tone: 'blue' },
            { x: 86, y: 60, w: 266, h: 36, label: 'Couloir 2', tone: 'emerald' },
            { x: 86, y: 104, w: 266, h: 36, label: 'Couloir 3', tone: 'amber' },
            { x: 86, y: 148, w: 266, h: 36, label: 'Couloir 4', tone: 'rose' }
          ],
          actors: [
            { x: 196, y: 36, role: 'attacker', label: 'C1' },
            { x: 200, y: 18, role: 'passer', label: 'P1' },
            { x: 196, y: 78, role: 'attacker', label: 'C2' },
            { x: 200, y: 60, role: 'passer', label: 'P2' },
            { x: 196, y: 122, role: 'attacker', label: 'C3' },
            { x: 200, y: 104, role: 'passer', label: 'P3' },
            { x: 196, y: 166, role: 'attacker', label: 'C4' },
            { x: 200, y: 184, role: 'passer', label: 'P4' }
          ],
          arrows: [
            { x1: 198, y1: 24, x2: 198, y2: 34, type: 'pass' },
            { x1: 198, y1: 66, x2: 198, y2: 76, type: 'pass' },
            { x1: 198, y1: 110, x2: 198, y2: 120, type: 'pass' },
            { x1: 198, y1: 178, x2: 198, y2: 168, type: 'pass' }
          ]
        },
        {
          stepNumber: 3,
          title: '3. Fin de couloir & permutation',
          summary: 'Arrivée des 4 coureurs en fin de ligne après 6 passes réussies puis permutation.',
          zones: [
            { x: 86, y: 18, w: 266, h: 36, label: 'Couloir 1', tone: 'blue' },
            { x: 86, y: 60, w: 266, h: 36, label: 'Couloir 2', tone: 'emerald' },
            { x: 86, y: 104, w: 266, h: 36, label: 'Couloir 3', tone: 'amber' },
            { x: 86, y: 148, w: 266, h: 36, label: 'Couloir 4', tone: 'rose' }
          ],
          actors: [
            { x: 334, y: 36, role: 'attacker', label: 'C1' },
            { x: 295, y: 18, role: 'passer', label: 'P1' },
            { x: 334, y: 78, role: 'attacker', label: 'C2' },
            { x: 295, y: 60, role: 'passer', label: 'P2' },
            { x: 334, y: 122, role: 'attacker', label: 'C3' },
            { x: 295, y: 104, role: 'passer', label: 'P3' },
            { x: 334, y: 166, role: 'attacker', label: 'C4' },
            { x: 295, y: 184, role: 'passer', label: 'P4' }
          ],
          arrows: [
            { x1: 230, y1: 36, x2: 326, y2: 36, type: 'run' },
            { x1: 230, y1: 78, x2: 326, y2: 78, type: 'run' },
            { x1: 230, y1: 122, x2: 326, y2: 122, type: 'run' },
            { x1: 230, y1: 166, x2: 326, y2: 166, type: 'run' }
          ]
        }
      ]
    }
  },
  {
    id: 'pp-10',
    chapterId: 'ppg',
    number: 10,
    theme: 'Parcours motricité & coordination',
    title: 'Parcours combiné « Miroir à 2 » (imitation et réaction)',
    objective: 'Développer l’anticipation motrice, l’agilité latérale et l’ajustement immédiat des appuis.',
    goal: 'Suivre comme une ombre chaque déplacement et changement de direction du meneur pendant 25 secondes.',
    executionAndConditions:
      'Plateau divisé en 6 couloirs face à face de 8 × 4 m séparés par une ligne centrale tracée (2 joueurs face à face par couloir, 1 ballon ou plot au sol à chaque extrémité). Le joueur A (meneur) se déplace latéralement en pas chassés, feintes, flexions ou sauts dans son rectangle ; le joueur B (miroir) reproduit instantanément et exactement en face.',
    instructions: [
      'Rester toujours bas sur les jambes (posture athlétique), prêt à pousser à gauche ou à droite.',
      'Garder le regard sur les hanches du meneur pour anticiper ses déplacements plutôt que ses pieds.'
    ],
    variables: {
      simplify: 'Déplacements lents sur 15 secondes sans feinte brusque.',
      complexify: 'Au coup de sifflet, les deux sprinter vers le cône du côté libre pour arriver premier.'
    },
    realizationCriteria: [
      'Appuis rasants en pas chassés sans jamais croiser ou entrechoquer les pieds.',
      'Temps de réaction inférieur à 0,5 s sur les changements de direction.'
    ],
    successCriteria: [
      'Maintien face à face (écart < 1 mètre) durant les 25 secondes.',
      'Réactivité explosive sur le sprint final au signal.'
    ],
    differentiation: {
      beginner: 'Séquences de 15 s / 30 s de pause avec déplacements simples.',
      intermediate: 'Séquences de 25 s / 25 s avec feintes de corps et flexions.',
      advanced: 'Séquences de 30 s à haute intensité terminées par un duel de sprint 10 m.'
    },
    commonErrors: [
      { error: 'Se redresser jambes tendues entre deux déplacements.', remediation: 'Maintenir les genoux fléchis à ~130° et les mains à hauteur de taille.' },
      { error: 'Croiser les pieds en se déplaçant vite latéralement.', remediation: 'Exiger la technique de pas chassés « pousse-et-rassemble sans toucher ».' }
    ],
    evaluationAndSafety: 'Séparation stricte des deux couloirs face à face par la ligne centrale (aucune collision frontale).',
    diagram: {
      court: 'ppg',
      caption: 'Face à face miroir dans des rectangles de 8 × 4 m séparés par une ligne de sécurité',
      actors: [
        { x: 110, y: 72, role: 'attacker', label: 'M1' },
        { x: 110, y: 128, role: 'defender', label: 'O1' },
        { x: 280, y: 72, role: 'attacker', label: 'M2' },
        { x: 280, y: 128, role: 'defender', label: 'O2' }
      ],
      arrows: [
        { x1: 110, y1: 72, x2: 165, y2: 72, type: 'run' },
        { x1: 110, y1: 128, x2: 165, y2: 128, type: 'pass' },
        { x1: 280, y1: 72, x2: 225, y2: 72, type: 'run' },
        { x1: 280, y1: 128, x2: 225, y2: 128, type: 'pass' }
      ]
    }
  },
  {
    id: 'pp-11',
    chapterId: 'ppg',
    number: 11,
    theme: 'Gainage & Renforcement poids de corps',
    title: 'Circuit gainage 4 faces (« Avant – Droite – Gauche – Dos »)',
    objective: 'Renforcer de manière équilibrée toute la ceinture abdomino-lombaire et pelvienne sans traumatisme rachidien.',
    goal: 'Maintenir un alignement strict épaule-bassin-cheville pendant 30 s sur chacune des 4 faces.',
    executionAndConditions:
      'Espace calme muni de tapis individuels disposés en carré ou en lignes face au chronomètre central, binômes de contrôle postural. Chaque élève enchaîne 4 postures pendant 20 à 35 s avec 15 s de transition : 1) Planche ventrale sur avant-bras, 2) Planche latérale droite, 3) Planche latérale gauche, 4) Pont fessier / planche dorsale.',
    instructions: [
      'Serrer activement les abdominaux et les fessiers pour éviter de creuser le bas du dos.',
      'Respirer calmement par le nez et la bouche pendant toute la tenue — ne jamais bloquer le souffle.'
    ],
    variables: {
      simplify: 'Tenir 15 s sur les genoux (planche ventrale et latérale) avant de tendre les jambes.',
      complexify: 'Lever alternativement un pied de 5 cm en planche ventrale ou faire un léger mouvement d’abduction en latérale.'
    },
    realizationCriteria: [
      'Segment tronc-bassin-jambes rectiligne (ni fesses trop hautes, ni lombaires cambrées).',
      'Coude exactement à la verticale sous l’épaule en gainage latéral.'
    ],
    successCriteria: [
      'Validation des 4 faces sans relâchement lombaire observée par le binôme.',
      'Tenue complète sur 2 séries progressives.'
    ],
    differentiation: {
      beginner: 'Appui genoux sur les planches ventrale/latérale durant 20 s.',
      intermediate: 'Tenue standard jambes tendues durant 30 s par face.',
      advanced: 'Tenue 40 s avec levé de bras/jambe opposé (Bird-Dog / planche dynamique).'
    },
    commonErrors: [
      { error: 'Creuser le bas du dos lorsque la fatigue apparaît.', remediation: 'Rentrer le nombril, basculer le bassin en rétroversion et poser les genoux dès que le dos creuse.' },
      { error: 'Monter les fesses en « V inversé » pour soulager les abdominaux.', remediation: 'Demander au binôme de poser un repère visuel horizontal le long du dos.' }
    ],
    evaluationAndSafety: 'Arrêter immédiatement toute posture en cas de pincement lombaire pour passer à l’option genoux ; tapis propres.',
    diagram: {
      court: 'ppg',
      caption: 'Tapis individuels face au chrono pour le bloc gainage 4 faces contrôlé en binômes',
      actors: [
        { x: 95, y: 60, role: 'mat', label: 'FACE' },
        { x: 185, y: 60, role: 'mat', label: 'LAT D' },
        { x: 275, y: 60, role: 'mat', label: 'LAT G' },
        { x: 185, y: 145, role: 'mat', label: 'DORSAL' },
        { x: 340, y: 145, role: 'coach', label: 'OBS' }
      ],
      arrows: [
        { x1: 112, y1: 60, x2: 168, y2: 60, type: 'pass' },
        { x1: 202, y1: 60, x2: 258, y2: 60, type: 'pass' },
        { x1: 275, y1: 72, x2: 202, y2: 136, type: 'pass' }
      ]
    }
  },
  {
    id: 'pp-12',
    chapterId: 'ppg',
    number: 12,
    theme: 'Gainage & Renforcement poids de corps',
    title: 'Maîtrise du haut du corps : pompes progressives à 3 niveaux',
    objective: 'Construire la force de poussée des épaules, pectoraux et triceps tout en protégeant l’alignement du dos.',
    goal: 'Réaliser 3 séries de 8 à 12 pompes techniquement irréprochables au niveau adapté à sa force.',
    executionAndConditions:
      'Espace mixte comprenant un banc/gradin stable (niveau 1 : pompes inclinées), des tapis au sol (niveau 2 : pompes sur genoux ; niveau 3 : pompes complètes sur pointes de pieds). Binômes alternant 30 s d’effort contrôlé (descente 2 s, remontée tonique) et 30 s de récupération/correction.',
    instructions: [
      'Placer les mains légèrement plus larges que les épaules et orienter les coudes à 45° en arrière (pas en T à 90°).',
      'Descendre d’un seul bloc rigide (hanches et poitrine en même temps) jusqu’à frôler le sol.'
    ],
    variables: {
      simplify: 'Choisir le niveau incliné contre un banc ou un mur pour réussir 10 répétitions fluides.',
      complexify: 'Marquer une pause de 1 seconde en bas avant de repousser ou surélever légèrement les pieds.'
    },
    realizationCriteria: [
      'Gainage lombaire permanent pendant toute la descente et la poussée.',
      'Amplitude complète jusqu’à flexion des coudes à 90° minimum.'
    ],
    successCriteria: [
      '3 séries complètes avec 0 déformation lombaire observée par le partenaire.',
      'Progression vers un niveau d’inclinaison inférieur au fil des séances.'
    ],
    differentiation: {
      beginner: 'Pompes inclinées mains sur banc/gradin (corps rectiligne).',
      intermediate: 'Pompes propres sur les genoux ou alternées sol/genoux.',
      advanced: 'Pompes complètes pointes de pieds avec rythme 2-0-1.'
    },
    commonErrors: [
      { error: 'Descendre uniquement la tête ou les fesses (« effet vague »).', remediation: 'Serrer fessiers et abdominaux comme en planche avant la première flexion.' },
      { error: 'Écarter les coudes perpendiculairement aux épaules.', remediation: 'Rentrer les coudes en flèche à 45° le long du buste.' }
    ],
    evaluationAndSafety: 'Vérifier la stabilité des bancs s’ils servent d’appui ; pas de compétition de vitesse au détriment du dos.',
    diagram: {
      court: 'ppg',
      caption: '3 lignes évolutives d’apprentissage (Inclinées sur banc / Sur genoux / Complètes au sol)',
      actors: [
        { x: 100, y: 50, role: 'mat', label: 'NIV 1 BANC' },
        { x: 200, y: 100, role: 'mat', label: 'NIV 2 GENOUX' },
        { x: 300, y: 150, role: 'mat', label: 'NIV 3 SOL' }
      ],
      arrows: [
        { x1: 118, y1: 60, x2: 182, y2: 92, type: 'pass' },
        { x1: 218, y1: 110, x2: 282, y2: 142, type: 'pass' }
      ]
    }
  },
  {
    id: 'pp-13',
    chapterId: 'ppg',
    number: 13,
    theme: 'Gainage & Renforcement poids de corps',
    title: 'Membres inférieurs sécurisés : squats, fentes et chaise isométrique',
    objective: 'Renforcer quadriceps, ischio-jambiers et fessiers tout en protégeant l’articulation du genou.',
    goal: 'Réaliser 3 cycles de renforcement des jambes avec alignement genou-cheville irréprochable.',
    executionAndConditions:
      'Zone avec mur libre (pour la chaise) et tapis ou repères au sol pour squats et fentes en 3 ateliers rotatifs (Poste A : 12 squats profonds contrôlés ; Poste B : 10 fentes arrière alternées ; Poste C : 35 s de chaise dos au mur à 90°). 3 rotations continues avec 20 s de transition.',
    instructions: [
      'En squat et en fente, pousser d’abord les hanches vers l’arrière comme pour s’asseoir sur une chaise invisible.',
      'Garder toujours les talons collés au sol et les genoux ouverts dans l’axe des pieds.'
    ],
    variables: {
      simplify: 'Placer un banc derrière soi en squat (effleurer l’assise et remonter) et réduire la chaise à 20 s.',
      complexify: 'Ajouter un temps d’arrêt de 2 secondes en bas du squat ou enchaîner sur fentes sautées.'
    },
    realizationCriteria: [
      'Dos droit neutre (regard horizontal, poitrine ouverte).',
      'Genou ne dépassant jamais excessivement la pointe de pied et sans rotation interne.'
    ],
    successCriteria: [
      'Validation des 3 ateliers par tour sur 3 tours complets.',
      'Absence de décollement des talons.'
    ],
    differentiation: {
      beginner: 'Squats guidés devant banc + chaise à 110°.',
      intermediate: 'Squats complets parallèles + fentes arrière + chaise 90° (35 s).',
      advanced: 'Squats tempo lent (3 s descente) + fentes marchées + chaise unipodale alternée.'
    },
    commonErrors: [
      { error: 'Décoller les talons et basculer le poids sur les orteils.', remediation: 'Élargir légèrement l’écartement des pieds et orienter les pointes à 10° vers l’extérieur.' },
      { error: 'Arrondir le dos en descendant trop bas.', remediation: 'Arrêter la descente juste au-dessus du point où le bassin commence à basculer.' }
    ],
    evaluationAndSafety: 'Interdire la fente avec genou frappant durement le sol ; privilégier les fentes arrière pour protéger la rotule.',
    diagram: {
      court: 'ppg',
      caption: 'Triplette de renforcement des jambes : Squats → Fentes arrière → Chaise murale',
      actors: [
        { x: 100, y: 100, role: 'mat', label: 'SQUATS' },
        { x: 200, y: 100, role: 'mat', label: 'FENTES' },
        { x: 320, y: 100, role: 'mat', label: 'CHAISE MUR' }
      ],
      arrows: [
        { x1: 120, y1: 100, x2: 180, y2: 100, type: 'run' },
        { x1: 220, y1: 100, x2: 296, y2: 100, type: 'run' },
        { x1: 320, y1: 118, x2: 100, y2: 118, type: 'pass' }
      ]
    }
  },
  {
    id: 'pp-14',
    chapterId: 'ppg',
    number: 14,
    theme: 'Gainage & Renforcement poids de corps',
    title: 'Gainage dynamique anti-rotation et chaîne postérieure',
    objective: 'Renforcer les muscles profonds du dos, les obliques et les stabilisateurs d’épaule sollicités en sports collectifs et athlétisme.',
    goal: 'Exécuter les 4 exercices dynamiques sans laisser tourner ou basculer le bassin.',
    executionAndConditions:
      'Tapis individuels alignés en double rangée face au coach ou binôme observateur : 1) Shoulder taps en planche (toucher épaule opposée sans bouger les hanches), 2) Bird-Dog (extension bras/jambe opposés en quadrupédie), 3) Pont fessier unipodal ou bipodal, 4) Superman / nageur dorsal contrôlé. Blocs de 30 s travail / 20 s repos × 2 tours.',
    instructions: [
      'Imaginer avoir un verre d’eau posé sur le bas du dos pendant les shoulder taps : le bassin ne doit pas tanguer.',
      'Sur la chaîne dorsale (pont et nageur), serrer les fessiers et ne pas relever la tête en cassant la nuque.'
    ],
    variables: {
      simplify: 'Écarter davantage les pieds en planche pour élargir la base d’appui lors des shoulder taps.',
      complexify: 'Maintenir une bouteille d’eau ou balle légère immobile sur les lombaires durant le Bird-Dog.'
    },
    realizationCriteria: [
      'Stabilité totale du bassin (zéro balancement droite-gauche).',
      'Mouvements lents, contrôlés et précis plutôt que rapides.'
    ],
    successCriteria: [
      '8/8 répétitions maîtrisées sans perte d’alignement sur chaque poste.',
      'Équilibre entre travail abdominal antérieur et chaîne postérieure.'
    ],
    differentiation: {
      beginner: 'Shoulder taps sur genoux et pont fessier à deux pieds.',
      intermediate: 'Exécution standard complète sur 30 s par exercice.',
      advanced: 'Rythme lent 3 s de maintien en extension maximale sur chaque côté.'
    },
    commonErrors: [
      { error: 'Pivoter tout le tronc dès qu’on lève une main du sol.', remediation: 'Ralentir le geste, appuyer fort dans la main au sol et élargir les pieds.' },
      { error: 'Hyper-cambrer le cou ou le dos dans le Superman.', remediation: 'Regarder le tapis 20 cm devant soi et lever seulement de quelques centimètres en longueur.' }
    ],
    evaluationAndSafety: 'Contrôle visuel par le binôme en face ; mouvement doux sans à-coup.',
    diagram: {
      court: 'ppg',
      caption: 'Double rangée de tapis en face à face pour contrôle mutuel du gainage anti-rotation',
      actors: [
        { x: 100, y: 60, role: 'mat', label: 'A1' },
        { x: 180, y: 60, role: 'mat', label: 'A2' },
        { x: 260, y: 60, role: 'mat', label: 'A3' },
        { x: 100, y: 140, role: 'coach', label: 'B1' },
        { x: 180, y: 140, role: 'coach', label: 'B2' },
        { x: 260, y: 140, role: 'coach', label: 'B3' }
      ],
      arrows: [
        { x1: 100, y1: 126, x2: 100, y2: 74, type: 'pass' },
        { x1: 180, y1: 126, x2: 180, y2: 74, type: 'pass' },
        { x1: 260, y1: 126, x2: 260, y2: 74, type: 'pass' }
      ]
    }
  },
  {
    id: 'pp-15',
    chapterId: 'ppg',
    number: 15,
    theme: 'Gainage & Renforcement poids de corps',
    title: 'Conception autonome d’un mini-circuit personnalisé en équipe',
    objective: 'Rendre l’élève capable de structurer et doser un entraînement équilibré selon les principes de la PPG.',
    goal: 'Créer, justifier et exécuter en équipe de 4 un circuit équilibré de 4 ateliers (Haut / Bas / Gainage / Cardio).',
    executionAndConditions:
      'Plateau équipé de fiches blanches « Architecte PPG », stylos, tapis, plots, lattes et cordes. Chaque équipe de 4 dispose de 6 minutes pour concevoir son circuit de 4 ateliers (en choisissant 1 exercice Haut du corps, 1 Bas du corps, 1 Gainage, 1 Cardio + 2 niveaux de difficulté) puis anime le passage d’un autre groupe sur 2 tours de 30"/20".',
    instructions: [
      'Vérifier que votre circuit alterne les groupes musculaires (ne pas enchaîner deux exercices de bras de suite).',
      'Expliquer clairement les consignes de sécurité et l’option facile/difficile au groupe invité.'
    ],
    variables: {
      simplify: 'Choisir les 4 exercices dans une banque de 12 cartes illustrées fournies.',
      complexify: 'Intégrer un échauffement spécifique de 2 minutes et une grille d’observation des postures.'
    },
    realizationCriteria: [
      'Équilibre des 4 familles motrices respecté et sécurité des espaces.',
      'Précision de l’animation et gestion autonome du chronomètre.'
    ],
    successCriteria: [
      'Circuit validé techniquement sans erreur posturale ni danger.',
      'Exécution réussie des circuits croisés par toute la classe.'
    ],
    differentiation: {
      beginner: 'Utilisation de cartes-exercices pré-remplies à assembler dans le bon ordre.',
      intermediate: 'Création libre sur fiche avec adaptation à deux niveaux.',
      advanced: 'Conception avec justification physiologique (ratio effort/récup, groupes musculaires).'
    },
    commonErrors: [
      { error: 'Choisir uniquement des exercices très durs impossibles à tenir 30 secondes.', remediation: 'Tester obligatoirement 10 secondes de chaque exercice avant de valider son circuit.' },
      { error: 'Oublier la récupération ou mal espacer les tapis.', remediation: 'Faire valider le plan spatial et les temps par l’enseignant avant le lancement.' }
    ],
    evaluationAndSafety: 'Validation systématique du plan d’atelier avant la mise en action du groupe invité.',
    diagram: {
      court: 'ppg',
      caption: '4 zones de conception autonome en quatuor (Cardio, Bas, Gainage, Haut) avec échange inter-équipes',
      actors: [
        { x: 105, y: 55, role: 'mat', label: 'CARDIO' },
        { x: 295, y: 55, role: 'mat', label: 'JAMBES' },
        { x: 295, y: 145, role: 'mat', label: 'GAINAGE' },
        { x: 105, y: 145, role: 'mat', label: 'BRAS' },
        { x: 200, y: 100, role: 'coach', label: 'FICHE' }
      ],
      arrows: [
        { x1: 125, y1: 55, x2: 275, y2: 55, type: 'run' },
        { x1: 295, y1: 68, x2: 295, y2: 132, type: 'run' },
        { x1: 275, y1: 145, x2: 125, y2: 145, type: 'run' },
        { x1: 105, y1: 132, x2: 105, y2: 68, type: 'run' }
      ]
    }
  },
  {
    id: 'pp-16',
    chapterId: 'ppg',
    number: 16,
    theme: 'Vitesse, Agilité & Pliométrie',
    title: 'Pliométrie basse : rebonds élastiques en cerceaux et mini-haies',
    objective: 'Améliorer la réactivité musculo-tendineuse et réduire le temps de contact au sol lors des sauts.',
    goal: 'Franchir 6 obstacles bas enchaînés avec des appuis brefs et silencieux (« ressort »).',
    executionAndConditions:
      '3 lignes parallèles de 6 cerceaux / mini-haies basses (15 à 25 cm souples) espacés de 1,10 m, suivies de 8 m de course accélérée. Groupes de 6 élèves passant avec récupération complète de 45 à 60 s entre les passages (4 séries : pieds joints → cloche-pied D → cloche-pied G → saut en longueur).',
    instructions: [
      'Armer la pointe de pied vers le tibia avant de toucher le sol (ne jamais poser le talon).',
      'Rebondir immédiatement comme un ballon de basket sans fléchir profondément les genoux.'
    ],
    variables: {
      simplify: 'Utiliser uniquement des cerceaux plats au sol sans hauteur de haie.',
      complexify: 'Élever les mini-haies souples à 30 cm et accélérer sur 10 m après le dernier saut.'
    },
    realizationCriteria: [
      'Contact bref, sur l’avant-pied, genoux presque tendus (raideur de cheville).',
      'Utilisation dynamique des deux bras vers le haut à chaque rebond.'
    ],
    successCriteria: [
      'Enchaînement fluide sans temps d’arrêt entre deux obstacles sur 4 séries.',
      'Zéro talon posé ou bruit lourd au sol.'
    ],
    differentiation: {
      beginner: 'Cerceaux au sol avec rebonds modérés pieds joints.',
      intermediate: 'Mini-haies 20 cm avec transition directe en course sur 8 m.',
      advanced: 'Enchaînements unipodaux sur lattes + sprint de 10 m.'
    },
    commonErrors: [
      { error: 'S’arrêter puis plier à 90° devant chaque obstacle.', remediation: 'Rapprocher légèrement les haies et abaisser leur hauteur pour favoriser le rebond continu.' },
      { error: 'Laisser pendre les bras le long du corps.', remediation: 'Impulser simultanément avec les deux coudes vers l’avant-haut.' }
    ],
    evaluationAndSafety: 'Surface souple ou sèche ; limiter le volume total à 40–50 contacts pour préserver les tendons.',
    diagram: {
      court: 'ppg',
      caption: '3 couloirs de pliométrie basse (6 mini-haies souples + sortie sprint 8 m)',
      actors: [
        { x: 52, y: 50, role: 'attacker', label: 'P1' },
        { x: 52, y: 150, role: 'attacker', label: 'P2' },
        { x: 110, y: 50, role: 'hurdle' },
        { x: 145, y: 50, role: 'hurdle' },
        { x: 180, y: 50, role: 'hurdle' },
        { x: 215, y: 50, role: 'hurdle' },
        { x: 340, y: 50, role: 'cone', label: '8m' }
      ],
      arrows: [
        { x1: 62, y1: 50, x2: 332, y2: 50, type: 'shot' },
        { x1: 62, y1: 150, x2: 332, y2: 150, type: 'shot' }
      ]
    }
  },
  {
    id: 'pp-17',
    chapterId: 'ppg',
    number: 17,
    theme: 'Vitesse, Agilité & Pliométrie',
    title: 'Test & Entraînement T-Test d’agilité multidirectionnelle',
    objective: 'Combiner sprint avant, pas chassés latéraux gauche/droite et course arrière dans un enchaînement standardisé.',
    goal: 'Boucler le parcours en « T » le plus vite possible tout en respectant les règles strictes de déplacement et de toucher.',
    executionAndConditions:
      '2 parcours en T installés côte à côte : Plot A au départ, Plot B à 10 m devant, Plot C à 5 m à gauche de B, Plot D à 5 m à droite de B ; chronométreurs binômes. L’élève sprinte de A à B (touche de la main), fait des pas chassés jusqu’à C (touche), pas chassés jusqu’à D (touche), retour en pas chassés à B (touche) puis court en arrière jusqu’à A.',
    instructions: [
      'Ne jamais croiser les jambes durant les pas chassés latéraux entre C et D.',
      'Garder le centre de gravité bas et les yeux ouverts en arrière-diagonale lors du retour final à reculons.'
    ],
    variables: {
      simplify: 'Réduire les distances à 6 m devant et 3 m sur les côtés.',
      complexify: 'Déclencher le départ au signal visuel surprise et battre son temps de référence au 3e essai.'
    },
    realizationCriteria: [
      'Respect exact des déplacements imposés (sprint / pas chassés / reculons).',
      'Contact net de la main sur la base ou sommet de chaque cône.'
    ],
    successCriteria: [
      'Aucune faute de croisement de pieds ni de contournement de plot.',
      'Gain de temps mesuré sur 3 tentatives.'
    ],
    differentiation: {
      beginner: 'Parcours réduit à vitesse maîtrisée sans pression chrono.',
      intermediate: 'T-Test standard chronométré avec 90 s de pause entre essais.',
      advanced: 'T-Test haute vitesse visant les meilleurs temps de référence.'
    },
    commonErrors: [
      { error: 'Se retourner et sprinter face avant pour revenir de B à A.', remediation: 'Imposer la course à reculons buste légèrement penché en avant pour éviter la chute arrière.' },
      { error: 'Oublier de toucher l’un des plots latéraux.', remediation: 'Le chronométreur valide à voix haute « Touché ! » sur chaque plot.' }
    ],
    evaluationAndSafety: 'Vérifier que la zone derrière A est totalement dégagée pour la course à reculons.',
    diagram: {
      court: 'ppg',
      caption: 'Parcours T-Test complet : sprint A→B, pas chassés B→C→D→B, course arrière B→A',
      actors: [
        { x: 200, y: 170, role: 'attacker', label: 'A' },
        { x: 200, y: 60, role: 'cone', label: 'B' },
        { x: 100, y: 60, role: 'cone', label: 'C' },
        { x: 300, y: 60, role: 'cone', label: 'D' },
        { x: 340, y: 160, role: 'coach', label: 'CH' }
      ],
      arrows: [
        { x1: 200, y1: 160, x2: 200, y2: 70, type: 'shot' },
        { x1: 190, y1: 60, x2: 110, y2: 60, type: 'run' },
        { x1: 110, y1: 52, x2: 290, y2: 52, type: 'run' },
        { x1: 290, y1: 68, x2: 210, y2: 68, type: 'run' },
        { x1: 208, y1: 72, x2: 208, y2: 160, type: 'pass' }
      ]
    }
  },
  {
    id: 'pp-18',
    chapterId: 'ppg',
    number: 18,
    theme: 'Vitesse, Agilité & Pliométrie',
    title: 'Départs explosifs sur positions variées (assis, couché, dos, fente)',
    objective: 'Développer la réactivité neuromusculaire et la capacité d’accélération sur les 10 premiers mètres depuis toute posture.',
    goal: 'Réagir instantanément au signal et atteindre la ligne des 12 m en posture d’accélération inclinée.',
    executionAndConditions:
      '4 couloirs parallèles de 15 m, signal sonore ou visuel aléatoire (sifflet ou chute d’un foulard) et zone de décélération de 8 m. Vagues de 4 sprinteurs exécutant 6 départs complets (2 min de pause entre chaque) depuis : 1) position assise face avant, 2) appui facial pompes, 3) dos au sens de course, 4) fente athlétique.',
    instructions: [
      'Ne pas chercher à se relever tout droit dès la première poussée : rester penché vers l’avant sur 5 appuis.',
      'Pousser fort avec les bras dès la première fraction de seconde.'
    ],
    variables: {
      simplify: 'Démarrer uniquement depuis fente debout et genou au sol avec signal annoncé.',
      complexify: 'Départ en duel à 2 avec handicap ou signal visuel surprise.'
    },
    realizationCriteria: [
      'Réaction immédiate sans mouvement parasite vers l’arrière (« faux appel »).',
      'Angle d’inclinaison avant maintenu sur les 6 premiers mètres.'
    ],
    successCriteria: [
      'Sortie dynamique sur les 6 départs avec récupération respectée.',
      'Absence de faux départ anticipé.'
    ],
    differentiation: {
      beginner: 'Postures simples (debout, fente, assis) sur 10 m.',
      intermediate: 'Toutes les postures variées sur 12 m en duels.',
      advanced: 'Duels avec départ dos ou appui facial et chrono sur 15 m.'
    },
    commonErrors: [
      { error: 'Se relever verticalement dès le premier appui et piétiner.', remediation: 'Viser un plot placé 3 m devant soi au ras du sol avec le regard au départ.' },
      { error: 'Chuter en se retournant depuis la position dos au sens de course.', remediation: 'Pivoter bas sur la pointe du pied et non sur les talons.' }
    ],
    evaluationAndSafety: 'Récupération complète 90 s à 2 min obligatoire entre sprints ; retour par les couloirs extérieurs.',
    diagram: {
      court: 'ppg',
      caption: '4 couloirs de départs explosifs sur postures variées avec zone de freinage de 8 m',
      actors: [
        { x: 58, y: 44, role: 'attacker', label: 'D1' },
        { x: 58, y: 82, role: 'attacker', label: 'D2' },
        { x: 58, y: 120, role: 'attacker', label: 'D3' },
        { x: 58, y: 158, role: 'attacker', label: 'D4' },
        { x: 280, y: 100, role: 'cone', label: '12m' },
        { x: 38, y: 100, role: 'coach', label: 'SIG' }
      ],
      arrows: [
        { x1: 68, y1: 44, x2: 274, y2: 44, type: 'shot' },
        { x1: 68, y1: 82, x2: 274, y2: 82, type: 'shot' },
        { x1: 68, y1: 120, x2: 274, y2: 120, type: 'shot' },
        { x1: 68, y1: 158, x2: 274, y2: 158, type: 'shot' }
      ]
    }
  },
  {
    id: 'pp-19',
    chapterId: 'ppg',
    number: 19,
    theme: 'Vitesse, Agilité & Pliométrie',
    title: 'Parcours d’agilité « Illinois modifié » en duels parallèles',
    objective: 'Maintenir la vitesse maximale à travers une alternance de sprints rectilignes et de slaloms serrés.',
    goal: 'Boucler le tracé complet en moins de 18 secondes avec des appuis tranchants autour des plots.',
    executionAndConditions:
      '2 parcours identiques parallèles sur 12 × 6 m (4 cônes alignés au milieu espacés de 2,5 m pour le slalom + 2 cônes aux coins supérieurs). Deux coureurs partent simultanément dos à leur couloir : sprint jusqu’au coin haut → retour en slalom → remontée en slalom → sprint final jusqu’à la ligne d’arrivée.',
    instructions: [
      'Effleurer chaque cône avec l’épaule ou la hanche dans le slalom pour raccourcir la trajectoire.',
      'Libérer toute la vitesse dès le dernier plot contourné.'
    ],
    variables: {
      simplify: 'Élargir l’espace entre les cônes centraux à 3,5 m et réduire à un aller simple.',
      complexify: 'Effectuer le parcours avec un ballon de football au pied ou en dribble de basket.'
    },
    realizationCriteria: [
      'Inclinaison fluide dans les virages du slalom sans perte de vitesse.',
      'Accélération franche sur les deux lignes droites extérieures.'
    ],
    successCriteria: [
      'Parcours accompli sans renverser de cône ni couper le tracé.',
      'Amélioration du temps entre la 1re et la 2e tentative.'
    ],
    differentiation: {
      beginner: 'Parcours raccourci sans pression duel.',
      intermediate: 'Parcours complet chronométré en duel de niveau proche.',
      advanced: 'Parcours avec objet à transporter/dribbler ou chrono cible exigeant.'
    },
    commonErrors: [
      { error: 'Passer trop large autour des plots (mètres parcourus inutiles).', remediation: 'Abaisser le bassin et pivoter sur la jambe extérieure près du plot.' },
      { error: 'Oublier un virage du slalom dans la précipitation.', remediation: 'Annoncer visuellement la couleur du plot de sortie avant le départ.' }
    ],
    evaluationAndSafety: 'Espacer les deux parcours d’au moins 3 mètres ; récupération de 2 min entre passages.',
    diagram: {
      court: 'ppg',
      caption: 'Parcours d’agilité Illinois avec sprint extérieur et double slalom central entre 4 plots',
      actors: [
        { x: 64, y: 156, role: 'attacker', label: 'DEP' },
        { x: 320, y: 156, role: 'cone', label: 'C1' },
        { x: 130, y: 100, role: 'cone', label: 'S1' },
        { x: 175, y: 100, role: 'cone', label: 'S2' },
        { x: 220, y: 100, role: 'cone', label: 'S3' },
        { x: 265, y: 100, role: 'cone', label: 'S4' },
        { x: 320, y: 44, role: 'cone', label: 'ARR' }
      ],
      arrows: [
        { x1: 74, y1: 156, x2: 312, y2: 156, type: 'shot' },
        { x1: 312, y1: 150, x2: 130, y2: 108, type: 'run' },
        { x1: 130, y1: 92, x2: 312, y2: 48, type: 'shot' }
      ]
    }
  },
  {
    id: 'pp-20',
    chapterId: 'ppg',
    number: 20,
    theme: 'Vitesse, Agilité & Pliométrie',
    title: 'Défi final PPG : Olympiades d’ateliers avec grille posturale',
    objective: 'Évaluer à la fois l’engagement physique et la maîtrise technique/posturale sur un circuit complet de fin de cycle.',
    goal: 'Compléter les 6 ateliers de référence en validant les 4 critères de maîtrise sur la grille d’observation.',
    executionAndConditions:
      'Grand circuit de 6 postes polyvalents (1. Squats 30", 2. Gainage planche 30", 3. Pompes adaptées 30", 4. Échelle/mini-haies agilité 30", 5. Fentes 30", 6. Navettes VMA 30") avec 20 s de rotation, organisé en binômes (Vague A réalise 2 tours pendant que Vague B observe et note Posture, Rythme, Amplitude et Respiration sur la grille).',
    instructions: [
      'Montrer une exécution propre, alignée et respirée sur chacun des 6 ateliers.',
      'En tant qu’observateur, cocher fidèlement chaque critère sur la grille APS.'
    ],
    variables: {
      simplify: 'Autoriser systématiquement le niveau adapté sur pompes et planche sans pénalité.',
      complexify: 'Enchaîner 2 tours complets continus (10 minutes) avec évaluation d’endurance posturale au 2e tour.'
    },
    realizationCriteria: [
      'Posture alignée et amplitude complète sur l’ensemble des postes.',
      'Rythme régulier et respiration contrôlée sans apnée.'
    ],
    successCriteria: [
      'Achèvement des 2 tours complets sans abandon ni faute posturale grave.',
      'Validation de 3 ou 4 critères positifs sur la grille PPG.'
    ],
    differentiation: {
      beginner: 'Options adaptées validées avec maintien de la continuité sur 2 tours.',
      intermediate: 'Exécution standard complète sur les 6 postes.',
      advanced: 'Volume élevé et qualité technique intacte jusqu’à la dernière seconde.'
    },
    commonErrors: [
      { error: 'Sacrifier l’amplitude et le dos pour battre un record de répétitions.', remediation: 'Rappeler que seule la maîtrise technique est évaluée positivement sur la grille.' },
      { error: 'Oublier de noter le critère respiration.', remediation: 'Observer le rythme thoracique et l’aisance vocale pendant les 20 s de pause.' }
    ],
    evaluationAndSafety: 'Retour au calme collectif (étirements légers + respiration) de 4 minutes à la fin des deux vagues.',
    diagram: {
      court: 'ppg',
      caption: 'Circuit final d’évaluation PPG à 6 postes en binômes (Exécutant / Observateur sur grille)',
      actors: [
        { x: 95, y: 48, role: 'mat', label: '1.SQT' },
        { x: 200, y: 48, role: 'mat', label: '2.PLN' },
        { x: 305, y: 48, role: 'mat', label: '3.PMP' },
        { x: 305, y: 152, role: 'mat', label: '4.AGI' },
        { x: 200, y: 152, role: 'mat', label: '5.FNT' },
        { x: 95, y: 152, role: 'mat', label: '6.NAV' },
        { x: 200, y: 100, role: 'coach', label: 'OBS' }
      ],
      arrows: [
        { x1: 112, y1: 48, x2: 182, y2: 48, type: 'run' },
        { x1: 218, y1: 48, x2: 288, y2: 48, type: 'run' },
        { x1: 305, y1: 64, x2: 305, y2: 136, type: 'run' },
        { x1: 288, y1: 152, x2: 218, y2: 152, type: 'run' },
        { x1: 182, y1: 152, x2: 112, y2: 152, type: 'run' },
        { x1: 95, y1: 136, x2: 95, y2: 64, type: 'run' }
      ]
    }
  }
];

export const JEUX_SITUATIONS: SituationSheet[] = [
  {
    id: 'jl-01',
    chapterId: 'jeux',
    number: 1,
    theme: 'Jeux de poursuite & esquive',
    title: 'Les voleurs de foulards (esquive et prise d’information à 360°)',
    objective: 'Développer la vigilance périphérique, les changements d’appuis et l’esquive sans choc dans un espace partagé.',
    goal: 'Protéger son foulard pendant 90 secondes tout en réussissant à en subtiliser un maximum aux autres joueurs.',
    executionAndConditions:
      'Aire carrée de 18 × 18 m balisée par 4 cônes avec 1 foulard glissé latéralement dans la ceinture/poche de chaque élève (aucun nœud), effectif de 14 à 20 joueurs par terrain (scinder la classe en 2 terrains si besoin). Au signal, chacun cherche à arracher les foulards adverses sans tirer les vêtements ni bloquer ; un joueur sans foulard fait 5 jumping jacks en bordure pour réentrer.',
    instructions: [
      'Pivoter les hanches pour masquer votre foulard tout en gardant la tête levée sur les poursuivants.',
      'Saisir uniquement le foulard qui pend — tout contact avec le corps ou le maillot est interdit.'
    ],
    variables: {
      simplify: 'Agrandir le terrain à 22 × 22 m ou donner 2 foulards par joueur.',
      complexify: 'Réduire progressivement l’aire de jeu à 12 × 12 m toutes les 30 secondes.'
    },
    realizationCriteria: [
      'Déplacements sur appuis courts et bas avec feintes d’épaule.',
      'Respect intégral de la zone de jeu et fair-play immédiat lorsqu’on est pris.'
    ],
    successCriteria: [
      'Zéro collision frontale ni tirage de maillot durant la manche.',
      'Au moins 2 foulards capturés ou conservation complète du sien.'
    ],
    differentiation: {
      beginner: '2 vies (2 foulards) et zones refuges de 3 secondes dans les coins.',
      intermediate: '1 foulard en jeu continu de 90 secondes.',
      advanced: 'Jeu par équipes de couleurs avec cumul collectif des foulards capturés.'
    },
    commonErrors: [
      { error: 'Cacher le foulard sous le maillot ou le nouer.', remediation: 'Vérifier avant le départ que le foulard pend librement d’au moins 25 cm.' },
      { error: 'Reculer sans regarder derrière soi et bousculer un camarade.', remediation: 'Se déplacer de trois-quarts en balayant constamment l’espace du regard.' }
    ],
    evaluationAndSafety: 'Proscrire le plaquage ou l’obstruction ; interrompre immédiatement au coup de sifflet en cas de jeu trop serré.',
    diagram: {
      court: 'jeux',
      caption: 'Carré de jeu de 18 × 18 m avec zones de pénalité active en bordure pour réentrée rapide',
      zones: [
        { x: 20, y: 14, w: 36, h: 172, label: 'RE-ENT', tone: 'amber' }
      ],
      actors: [
        { x: 140, y: 64, role: 'attacker', label: 'J1' },
        { x: 245, y: 74, role: 'defender', label: 'J2' },
        { x: 195, y: 138, role: 'attacker', label: 'J3' },
        { x: 295, y: 126, role: 'defender', label: 'J4' }
      ],
      arrows: [
        { x1: 148, y1: 66, x2: 235, y2: 74, type: 'run' },
        { x1: 245, y1: 84, x2: 286, y2: 120, type: 'pass' },
        { x1: 195, y1: 130, x2: 148, y2: 74, type: 'run' }
      ]
    }
  },
  {
    id: 'jl-02',
    chapterId: 'jeux',
    number: 2,
    theme: 'Jeux de poursuite & esquive',
    title: 'Épervier évolutif en zones (anticipation des couloirs)',
    objective: 'Lire les déplacements des intercepteurs pour choisir le bon moment et le bon couloir de traversée.',
    goal: 'Traverser d’une maison à l’autre sans être touché par les éperviers centraux pendant 5 vagues.',
    executionAndConditions:
      'Terrain de 28 × 18 m avec deux zones refuges de 3 m aux extrémités et une zone centrale de 22 m où se placent 2 puis 4 chasseurs (éperviers). Au signal « Traversée ! », toute la classe court vers la maison opposée ; les joueurs touchés franchement à l’épaule ou au dos deviennent éperviers à leur tour.',
    instructions: [
      'Ne pas partir tous au même endroit : utiliser toute la largeur des 18 mètres pour étirer les chasseurs.',
      'Feinter un côté avant d’accélérer franchement dans l’espace ouvert.'
    ],
    variables: {
      simplify: 'Ajouter 2 cerceaux refuges temporaires (3 s max) au milieu du terrain.',
      complexify: 'Chaque coureur traverse avec un ballon en dribble (basket/foot) à protéger.'
    },
    realizationCriteria: [
      'Prise d’information sur la position des éperviers avant de s’engager.',
      'Toucher franc et doux à plat de main (jamais de poussée ni croche-pied).'
    ],
    successCriteria: [
      'Au moins 4 traversées réussies sans être touché.',
      'Coopération des éperviers en ligne pour fermer les espaces.'
    ],
    differentiation: {
      beginner: 'Large terrain avec 1 ou 2 éperviers initiaux seulement.',
      intermediate: 'Format standard avec montée progressive du nombre de chasseurs.',
      advanced: 'Traversée avec ballon ou handicap temporel de 2 secondes.'
    },
    commonErrors: [
      { error: 'Foncer tête baissée tout droit dans le paquet central.', remediation: 'Exploiter les couloirs latéraux et changer de direction dès qu’un épervier s’approche.' },
      { error: 'Contester le toucher de l’épervier.', remediation: 'Instaurer la règle du fair-play immédiat et un arbitre de ligne sur le côté.' }
    ],
    evaluationAndSafety: 'Toucher autorisé uniquement sur le dos/épaules à une main ouverte ; interdire les plongeons sur la ligne refuge.',
    diagram: {
      court: 'jeux',
      caption: 'Couloir de 28 × 18 m avec 2 maisons refuges et chasseurs centraux coordonnés',
      zones: [
        { x: 20, y: 14, w: 46, h: 172, label: 'MAISON A', tone: 'emerald' },
        { x: 334, y: 14, w: 46, h: 172, label: 'MAISON B', tone: 'emerald' }
      ],
      actors: [
        { x: 42, y: 50, role: 'attacker', label: 'C1' },
        { x: 42, y: 100, role: 'attacker', label: 'C2' },
        { x: 42, y: 150, role: 'attacker', label: 'C3' },
        { x: 200, y: 65, role: 'defender', label: 'E1' },
        { x: 200, y: 135, role: 'defender', label: 'E2' }
      ],
      arrows: [
        { x1: 52, y1: 50, x2: 330, y2: 40, type: 'run' },
        { x1: 52, y1: 100, x2: 330, y2: 112, type: 'run' },
        { x1: 52, y1: 150, x2: 330, y2: 164, type: 'run' }
      ]
    }
  },
  {
    id: 'jl-03',
    chapterId: 'jeux',
    number: 3,
    theme: 'Jeux de poursuite & esquive',
    title: 'La chaîne des pêcheurs (poursuite coopérative)',
    objective: 'Coordonner des déplacements à plusieurs pour enfermer un espace sans casser la cohésion du groupe.',
    goal: 'Capturer tous les « poissons » en moins de 2 minutes grâce à un filet humain qui s’allonge ou se divise par paires.',
    executionAndConditions:
      'Terrain de 20 × 20 m délimité par des plots, 2 joueurs débutent en « filet » main dans la main tandis que 14 à 18 « poissons » esquivent à l’intérieur. Tout joueur touché par l’un des deux bouts du filet rejoint la chaîne ; dès que la chaîne atteint 4 joueurs, elle se divise en deux chaînes de 2 pour rester rapide et sécurisée.',
    instructions: [
      'Dans le filet, communiquer vocalement (« À gauche ! Ferme ! ») pour rabattre les coureurs vers les coins.',
      'Ne jamais tirer violemment le bras de son partenaire : se déplacer au rythme du groupe.'
    ],
    variables: {
      simplify: 'Utiliser un foulard tenu entre les mains des chasseurs pour éviter tout tirage de poignet.',
      complexify: 'Limiter le filet à 2 chaînes maximum de 3 joueurs seulement.'
    },
    realizationCriteria: [
      'Coordination vitesse et trajectoire entre les membres de la chaîne.',
      'Division automatique dès 4 joueurs pour éviter les collisions.'
    ],
    successCriteria: [
      'Capture complète sans rupture de la chaîne ni chute.',
      'Esquive agile le long des bordures sans sortir des limites.'
    ],
    differentiation: {
      beginner: 'Chaînes limitées à 2 joueurs avec foulards de liaison.',
      intermediate: 'Format standard avec division à 4 joueurs.',
      advanced: 'Addition de zones pièges ou temps chrono limité à 90 secondes.'
    },
    commonErrors: [
      { error: 'Courir dans des directions opposées et tirer les épaules.', remediation: 'Désigner un capitaine d’appel par chaîne qui annonce « Stop / Droite / Gauche ! ».' },
      { error: 'Se laisser enfermer bêtement dans un coin du terrain.', remediation: 'Anticiper l’angle et feinter l’axe pour passer devant la chaîne.' }
    ],
    evaluationAndSafety: 'Division obligatoire à 4 joueurs pour prévenir les blessures aux épaules/bras ; proscrire les prises brutales.',
    diagram: {
      court: 'jeux',
      caption: 'Carré de 20 × 20 m avec duo/trio filet encerclant les poissons sans rupture',
      actors: [
        { x: 145, y: 100, role: 'defender', label: 'F1' },
        { x: 170, y: 112, role: 'defender', label: 'F2' },
        { x: 255, y: 65, role: 'attacker', label: 'P1' },
        { x: 280, y: 140, role: 'attacker', label: 'P2' },
        { x: 110, y: 156, role: 'attacker', label: 'P3' }
      ],
      arrows: [
        { x1: 148, y1: 100, x2: 168, y2: 112, type: 'pass' },
        { x1: 175, y1: 108, x2: 245, y2: 72, type: 'run' },
        { x1: 258, y1: 72, x2: 320, y2: 112, type: 'run' }
      ]
    }
  },
  {
    id: 'jl-04',
    chapterId: 'jeux',
    number: 4,
    theme: 'Jeux de poursuite & esquive',
    title: 'Le chat-perché coopératif à délivrance tactile (Pont & Tunnel)',
    objective: 'Allier vigilance de poursuite et prise de décision altruiste pour délivrer un coéquipier immobilisé.',
    goal: 'Éviter que les 3 chasseurs ne figent l’ensemble de la classe pendant 2 minutes.',
    executionAndConditions:
      'Aire de 22 × 16 m balisée avec 3 chasseurs munis de chasubles vives (ou foulards tenus en main). Tout joueur touché s’immobilise jambes écartées (ou bras en arche). Un coéquipier libre peut le délivrer en passant sous son arche / en tapant ses deux mains (selon variante) sans être touché à son tour.',
    instructions: [
      'Observer les chasseurs avant de vous engager pour délivrer un camarade figé.',
      'Lorsque vous êtes figé, appelez vocalement un coéquipier libre dès que la voie s’écarte.'
    ],
    variables: {
      simplify: 'Délivrance par simple tape sur l’épaule en passant à pleine vitesse.',
      complexify: 'Réduire le nombre de chasseurs à 4 et imposer de passer complètement sous le bras en arche.'
    },
    realizationCriteria: [
      'Solidarité active (ne pas jouer uniquement pour sa survie personnelle).',
      'Réaction rapide de remise en mouvement dès la délivrance.'
    ],
    successCriteria: [
      'Survie collective au terme des 2 minutes.',
      'Zéro choc lors des passages de délivrance.'
    ],
    differentiation: {
      beginner: 'Délivrance rapide par tape épaule avec 2 chasseurs.',
      intermediate: 'Format standard 3 chasseurs avec délivrance sous arche bras levés.',
      advanced: '4 chasseurs sur terrain réduit avec rôle d’appât coordonné.'
    },
    commonErrors: [
      { error: 'Oublier de regarder où sont les chasseurs pendant qu’on délivre.', remediation: 'Ne jamais s’arrêter longtemps ; garder un œil sur le chasseur le plus proche.' },
      { error: 'Les chasseurs restent collés en garde devant un joueur figé (« camping »).', remediation: 'Interdire aux chasseurs de stationner à moins de 3 mètres d’un joueur immobilisé.' }
    ],
    evaluationAndSafety: 'Privilégier le passage sous arche de bras plutôt que sous les jambes pour éviter tout choc à la tête/genou.',
    diagram: {
      court: 'jeux',
      caption: 'Jeu de poursuite et délivrance : les joueurs libres délivrent les partenaires figés en arche',
      actors: [
        { x: 150, y: 80, role: 'cone', label: 'FIGÉ' },
        { x: 120, y: 120, role: 'attacker', label: 'LIB' },
        { x: 260, y: 74, role: 'defender', label: 'CH1' },
        { x: 280, y: 142, role: 'defender', label: 'CH2' }
      ],
      arrows: [
        { x1: 128, y1: 114, x2: 148, y2: 86, type: 'run' },
        { x1: 252, y1: 76, x2: 164, y2: 80, type: 'shot' }
      ]
    }
  },
  {
    id: 'jl-05',
    chapterId: 'jeux',
    number: 5,
    theme: 'Jeux de poursuite & esquive',
    title: 'Les trois camps en triangle (Chasseur – Proie – Chasseur)',
    objective: 'Lire des relations d’opposition paradoxales et changer instantanément de statut attaque/fuite.',
    goal: 'Capturer le plus grand nombre possible d’adversaires de votre équipe cible tout en échappant à votre prédateur.',
    executionAndConditions:
      'Grand terrain carré de 25 × 25 m avec 3 camps refuges aux coins (Rouges chassent Bleus, Bleus chassent Jaunes, Jaunes chassent Rouges) et 3 zones de prison à côté de chaque camp. Tout joueur touché par son prédateur va en prison du camp adverse et peut être libéré par un coéquipier qui lui touche la main.',
    instructions: [
      'Identifier en un coup d’œil la couleur à fuir et la couleur à poursuivre avant chaque course.',
      'Coordonner une sortie collective pour libérer vos partenaires prisonniers en un seul raid.'
    ],
    variables: {
      simplify: 'Attribuer 1 zone refuge neutre de 3 secondes au centre du carré.',
      complexify: 'Inverser la chaîne de chasse (« À l’envers ! ») au coup de sifflet en pleine action.'
    },
    realizationCriteria: [
      'Prise de décision lucide dans un environnement complexe à 3 couleurs.',
      'Changement de rôle instantané sans arrêt.'
    ],
    successCriteria: [
      'Participation active aux attaques et aux libérations collectives.',
      'Respect total des règles de touche douce et de prison.'
    ],
    differentiation: {
      beginner: 'Terrain vaste et règles stables tout au long de la manche.',
      intermediate: 'Format standard 3 couleurs avec stratégie de libération.',
      advanced: 'Inversions de chaîne de prédation annoncées en direct par le maître du jeu.'
    },
    commonErrors: [
      { error: 'Confondre la couleur que l’on chasse avec celle que l’on fuit.', remediation: 'Annoncer à haute voix le schéma sur un tableau visible et vérifier avant de lancer.' },
      { error: 'Rester caché tout le temps dans sa zone de camp.', remediation: 'Limiter le séjour en zone refuge à 5 secondes consécutives maximum.' }
    ],
    evaluationAndSafety: 'Chasubles de 3 couleurs bien distinctes ; interdiction absolue de bloquer l’accès à la prison par contact physique.',
    diagram: {
      court: 'jeux',
      caption: 'Système circulaire à 3 couleurs (Rouges → Bleus → Jaunes → Rouges) avec prisons de camp',
      zones: [
        { x: 24, y: 18, w: 62, h: 42, label: 'ROUGES', tone: 'rose' },
        { x: 314, y: 18, w: 62, h: 42, label: 'BLEUS', tone: 'blue' },
        { x: 169, y: 142, w: 62, h: 42, label: 'JAUNES', tone: 'amber' }
      ],
      actors: [
        { x: 130, y: 64, role: 'attacker', label: 'R1' },
        { x: 245, y: 64, role: 'passer', label: 'B1' },
        { x: 200, y: 112, role: 'defender', label: 'J1' }
      ],
      arrows: [
        { x1: 140, y1: 64, x2: 235, y2: 64, type: 'shot' },
        { x1: 240, y1: 72, x2: 206, y2: 106, type: 'shot' },
        { x1: 192, y1: 106, x2: 138, y2: 72, type: 'shot' }
      ]
    }
  },
  {
    id: 'jl-06',
    chapterId: 'jeux',
    number: 6,
    theme: 'Jeux d’adresse & cibles',
    title: 'Balle aux prisonniers tactique à deux ballons',
    objective: 'Allier esquive dynamique, réception de balle en l’air et précision de lancer sur cible mobile.',
    goal: 'Éliminer tous les joueurs du camp adverse (ou marquer le plus d’éliminations en 4 minutes) tout en protégeant ses cibles.',
    executionAndConditions:
      'Terrain de 20 × 12 m divisé en 2 camps centraux et 2 zones de « prison » derrière les lignes de fond adverses, 2 ballons en mousse souple, 2 équipes de 8 à 12 joueurs. Un joueur touché sous les épaules (sans rebond ni attrapé) rejoint la prison derrière l’adversaire et peut se délivrer en touchant un adversaire depuis la prison.',
    instructions: [
      'Viser impérativement sous la ligne des épaules (cuisses, bassin, pieds) ; tout tir au visage est interdit.',
      'Coopérer par passes rapides avec vos prisonniers pour prendre les adversaires en tenaille.'
    ],
    variables: {
      simplify: 'N’utiliser qu’un seul ballon mousse et autoriser le rebond au sol.',
      complexify: 'Ajouter 1 quille capitaine à protéger au centre : la faire tomber met fin instantanément à la manche.'
    },
    realizationCriteria: [
      'Prise de balle à deux mains sans crainte ou esquive basse rapide.',
      'Passes construites entre camp principal et prison arrière.'
    ],
    successCriteria: [
      'Zéro tir au-dessus des épaules durant toute la partie.',
      'Jeu collectif actif incluant tous les partenaires de l’équipe.'
    ],
    differentiation: {
      beginner: '2 ballons très mous et zone de tir rapprochée sans règle de contre-attrapé.',
      intermediate: 'Format standard avec passe tactique vers la prison.',
      advanced: 'Format à 3 ballons ou avec quille « médecin/roi » à protéger.'
    },
    commonErrors: [
      { error: 'Garder les deux ballons dans un même camp et tirer à l’aveugle de très loin.', remediation: 'Limiter le temps de possession à 5 secondes par camp.' },
      { error: 'Tirer fort vers le haut du corps.', remediation: 'Tout tir au-dessus des épaules libère automatiquement un prisonnier adverse.' }
    ],
    evaluationAndSafety: 'Ballons exclusivement en mousse souple ou très faiblement gonflés ; strict contrôle de la hauteur des tirs.',
    diagram: {
      court: 'jeux',
      caption: 'Balle aux prisonniers à 2 ballons avec zones de prison arrière permettant la tenaille',
      zones: [
        { x: 20, y: 14, w: 36, h: 172, label: 'PRIS B', tone: 'blue' },
        { x: 344, y: 14, w: 36, h: 172, label: 'PRIS A', tone: 'rose' }
      ],
      actors: [
        { x: 135, y: 65, role: 'attacker', label: 'A1' },
        { x: 145, y: 135, role: 'attacker', label: 'A2' },
        { x: 255, y: 74, role: 'defender', label: 'B1' },
        { x: 265, y: 135, role: 'defender', label: 'B2' },
        { x: 362, y: 100, role: 'attacker', label: 'PA' }
      ],
      arrows: [
        { x1: 145, y1: 68, x2: 248, y2: 74, type: 'shot' },
        { x1: 155, y1: 135, x2: 352, y2: 104, type: 'pass' }
      ]
    }
  },
  {
    id: 'jl-07',
    chapterId: 'jeux',
    number: 7,
    theme: 'Jeux d’adresse & cibles',
    title: 'Défense des châteaux (quilles multiples à abattre)',
    objective: 'Construire une attaque collective par passes pour contourner des défenseurs et viser des cibles précises au sol.',
    goal: 'Renverser les 5 quilles (ou cônes) du camp opposé en premier grâce à des tirs tendus précis.',
    executionAndConditions:
      'Terrain de 24 × 14 m coupé par une ligne médiane infranchissable, 5 cônes/quilles alignés devant chaque ligne de fond (sur une bande interdite de 1,5 m devant les quilles) et 3 ballons souples. Deux équipes de 8 à 10 joueurs défendent leurs quilles (interdiction d’entrer dans la zone protégée) et attaquent par passes rapides pour créer l’angle de tir.',
    instructions: [
      'Faire circuler les ballons latéralement d’un coéquipier à l’autre pour ouvrir une fenêtre entre les défenseurs.',
      'Viser le pied de la quille avec une trajectoire rasante ou à rebond contrôlé.'
    ],
    variables: {
      simplify: 'Autoriser le tir à deux mains ou au pied avec ballon mousse.',
      complexify: 'Chaque quille tombée par un défenseur lui-même compte comme point pour l’adversaire.'
    },
    realizationCriteria: [
      'Passes latérales rapides avant de déclencher le tir.',
      'Posture défensive basse jambes écartées devant les quilles.'
    ],
    successCriteria: [
      'Destruction méthodique des 5 quilles adverses.',
      'Respect strict de la zone protégée de 1,5 m devant les quilles.'
    ],
    differentiation: {
      beginner: 'Quilles espacées de 1,5 m avec 4 ballons en jeu.',
      intermediate: 'Format standard 5 quilles / 3 ballons avec zone protégée.',
      advanced: 'Une quille tombée ne se relève jamais ; interdiction de bloquer avec le pied.'
    },
    commonErrors: [
      { error: 'Tous les joueurs reculent se coller devant les quilles et bloquent le jeu.', remediation: 'Tracer la zone interdite devant les quilles : aucun défenseur n’y met les pieds.' },
      { error: 'Tirer droit sur le défenseur en face sans faire de passe.', remediation: 'Règle bonus : une quille renversée juste après une passe compte double !' }
    ],
    evaluationAndSafety: 'Ballons en mousse ; aucune glissade dans la zone des quilles.',
    diagram: {
      court: 'jeux',
      caption: 'Deux camps défendant 5 quilles en zone protégée et attaquant par passes latérales',
      zones: [
        { x: 20, y: 14, w: 30, h: 172, label: 'ZONE Q', tone: 'rose' },
        { x: 350, y: 14, w: 30, h: 172, label: 'ZONE Q', tone: 'blue' }
      ],
      actors: [
        { x: 35, y: 40, role: 'target' },
        { x: 35, y: 100, role: 'target' },
        { x: 35, y: 160, role: 'target' },
        { x: 365, y: 40, role: 'target' },
        { x: 365, y: 100, role: 'target' },
        { x: 365, y: 160, role: 'target' },
        { x: 145, y: 65, role: 'attacker', label: 'A1' },
        { x: 145, y: 135, role: 'attacker', label: 'A2' },
        { x: 255, y: 100, role: 'defender', label: 'D1' }
      ],
      arrows: [
        { x1: 145, y1: 75, x2: 145, y2: 125, type: 'pass' },
        { x1: 155, y1: 135, x2: 355, y2: 156, type: 'shot' }
      ]
    }
  },
  {
    id: 'jl-08',
    chapterId: 'jeux',
    number: 8,
    theme: 'Jeux d’adresse & cibles',
    title: 'Jeu d’opposition sur cible mobile géante (adaptation inspirée du Kin-Ball)',
    objective: 'Déplacer une grosse cible centrale uniquement par des lancers précis de balles légères.',
    goal: 'Faire franchir au gros ballon central (fitball ou ballon géant léger) la ligne de fond adverse en 3 minutes.',
    executionAndConditions:
      'Terrain de 20 × 12 m avec 1 gros ballon (fitball ou ballon de plage lesté) placé exactement sur la ligne médiane, deux équipes placées derrière deux lignes de tir à 4 m du centre, et 10 à 15 petites balles souples/tennis par équipe. Au signal, les joueurs lancent leurs balles pour pousser la cible géante vers le camp adverse ; 2 ramasseurs par camp ramènent les balles tombées derrière la ligne.',
    instructions: [
      'Viser le centre de gravité du gros ballon pour le faire avancer droit vers le camp opposé.',
      'Coordonner des salves collectives de tirs simultanés plutôt que des lancers isolés.'
    ],
    variables: {
      simplify: 'Rapprocher les lignes de tir à 2,5 m de la ligne médiane.',
      complexify: 'Utiliser deux gros ballons simultanément sur le terrain pour obliger à choisir sa cible.'
    },
    realizationCriteria: [
      'Coordination bras-jambes dans le lancer tendu vers une cible en mouvement.',
      'Respect strict de l’interdiction de toucher le gros ballon avec les mains ou les pieds.'
    ],
    successCriteria: [
      'Franchissement effectif de la ligne adverse par la cible géante.',
      'Partage continu des balles entre ramasseurs et tireurs.'
    ],
    differentiation: {
      beginner: 'Gros ballon très léger et distance de tir courte (3 m).',
      intermediate: 'Format standard avec rotation des rôles tireur / ramasseur toutes les 60 s.',
      advanced: 'Cible plus lourde (fitball double ou ballon basket) nécessitant des tirs groupés précis.'
    },
    commonErrors: [
      { error: 'Franchir la ligne de tir sous l’excitation pour tirer de plus près.', remediation: 'Tout tir effectué pied mordant la ligne est annulé et le gros ballon recule de 1 m.' },
      { error: 'Tirer trop haut par-dessus la cible.', remediation: 'Viser le tiers inférieur du gros ballon pour le pousser au ras du sol.' }
    ],
    evaluationAndSafety: 'Strictement interdit de traverser la zone centrale entre les deux lignes de tir durant les salves.',
    diagram: {
      court: 'jeux',
      caption: 'Duel de précision sur cible mobile centrale (fitball) entre deux lignes de tir sécurisées',
      zones: [
        { x: 160, y: 14, w: 80, h: 172, label: 'ZONE CIBLE', tone: 'amber' }
      ],
      actors: [
        { x: 200, y: 100, role: 'ball' },
        { x: 110, y: 55, role: 'attacker', label: 'A1' },
        { x: 110, y: 145, role: 'attacker', label: 'A2' },
        { x: 290, y: 55, role: 'defender', label: 'B1' },
        { x: 290, y: 145, role: 'defender', label: 'B2' }
      ],
      arrows: [
        { x1: 120, y1: 58, x2: 192, y2: 96, type: 'shot' },
        { x1: 280, y1: 142, x2: 208, y2: 104, type: 'shot' }
      ]
    }
  },
  {
    id: 'jl-09',
    chapterId: 'jeux',
    number: 9,
    theme: 'Jeux d’adresse & cibles',
    title: 'Béret d’adresse multi-engins (réaction + cible finale)',
    objective: 'Associer une mise en action explosive sur appel de numéro et une maîtrise émotionnelle immédiate pour viser juste.',
    goal: 'Arriver premier au centre, saisir l’engin assigné et réussir la cible avant l’adversaire.',
    executionAndConditions:
      'Plateau de 20 × 14 m avec deux équipes numérotées de 1 à 8 face à face sur les deux lignes de fond, 1 ballon de basket/hand/foot posé au centre, et 1 cible latérale (panier, mini-but ou cerceau) à chaque extrémité. À l’appel d’un numéro (ou de deux numéros), les appelés sprintent au centre, saisissent l’objet et tentent de marquer dans leur cible.',
    instructions: [
      'Freiner suffisamment tôt à l’approche du centre pour contrôler proprement l’objet sans le chasser au loin.',
      'Prendre une seconde de stabilité avant votre tir ou passe vers la cible.'
    ],
    variables: {
      simplify: 'Placer la cible au centre (un cerceau dans lequel il faut déposer ou tirer de près).',
      complexify: 'Appeler deux numéros par équipe pour imposer au moins une passe avant de tirer à la cible.'
    },
    realizationCriteria: [
      'Réaction immédiate à l’appel du numéro et contrôle rapide de l’engin.',
      'Lucidité technique sur le geste d’adresse malgré la vitesse.'
    ],
    successCriteria: [
      'Point marqué par réussite de la cible (ou retour sain après interception).',
      'Zéro collision frontale au centre grâce au décalage de prise.'
    ],
    differentiation: {
      beginner: 'Appels simples et cible large (cône à toucher ou cerceau).',
      intermediate: 'Appels doubles obligeant une passe + tir au mini-but ou panier.',
      advanced: 'Appels de calculs mentaux simples (« 3 + 4 ! ») pour solliciter la cognition.'
    },
    commonErrors: [
      { error: 'Se jeter tête baissée sur le ballon face à face avec l’adversaire.', remediation: 'Poser deux ballons distincts côte à côte (1 pour chaque camp) ou imposer un contact sans plongeon.' },
      { error: 'Tirer précipitamment en pleine course et rater la cible.', remediation: 'Marquer deux appuis d’arrêt équilibrés avant d’armer le lancer.' }
    ],
    evaluationAndSafety: 'Sécuriser la prise au centre en posant 2 engins espacés de 1,5 m si le duel frontal présente un risque de choc.',
    diagram: {
      court: 'jeux',
      caption: 'Béret d’adresse : sprint central à l’appel du numéro → prise → réussite sur cible',
      actors: [
        { x: 42, y: 65, role: 'attacker', label: '1' },
        { x: 42, y: 135, role: 'attacker', label: '2' },
        { x: 358, y: 65, role: 'defender', label: '1' },
        { x: 358, y: 135, role: 'defender', label: '2' },
        { x: 200, y: 90, role: 'ball' },
        { x: 200, y: 110, role: 'ball' },
        { x: 200, y: 24, role: 'target', label: 'CIBLE A' },
        { x: 200, y: 176, role: 'target', label: 'CIBLE B' }
      ],
      arrows: [
        { x1: 52, y1: 68, x2: 192, y2: 90, type: 'run' },
        { x1: 348, y1: 132, x2: 208, y2: 110, type: 'run' },
        { x1: 200, y1: 84, x2: 200, y2: 32, type: 'shot' }
      ]
    }
  },
  {
    id: 'jl-10',
    chapterId: 'jeux',
    number: 10,
    theme: 'Jeux d’adresse & cibles',
    title: 'Golf-Athlé ou Biathlon d’adresse par équipes (Course + Cible)',
    objective: 'Gérer son essoufflement juste après une course pour retrouver immédiatement du calme et de la précision.',
    goal: 'Boucler le parcours collectif le plus rapidement possible en évitant les tours de pénalité.',
    executionAndConditions:
      'Boucle de course de 150 m autour du plateau et 1 stand de tir central équipé de 4 cibles (cerceaux au sol ou quilles à 6 m de distance) et 3 balles de tennis/mousse par équipe. Chaque équipier court 150 m, arrive au stand et dispose de 3 tirs : chaque cible manquée entraîne 1 petite boucle de pénalité de 30 m avant de passer le relais.',
    instructions: [
      'Prendre 2 grandes respirations profondes à l’arrivée au stand avant de lancer la première balle.',
      'Ralentir les derniers 10 mètres de course pour arriver lucide sur la ligne de tir.'
    ],
    variables: {
      simplify: 'Rapprocher la ligne de tir à 4 m ou utiliser de grandes cibles (paniers/caisses ouvertes).',
      complexify: 'Éloigner les cibles à 8 m ou imposer un tir de précision du mauvais bras / pied.'
    },
    realizationCriteria: [
      'Contrôle respiratoire volontaire à l’entrée du pas de tir.',
      'Geste de lancer fluide sans précipitation.'
    ],
    successCriteria: [
      'Au moins 2 cibles sur 3 réussies dès la 2e rotation.',
      'Enchaînement fluide course → tir → relais.'
    ],
    differentiation: {
      beginner: 'Cible large à 4 m avec 15 s de boucle pénalité courte.',
      intermediate: 'Format Biathlon standard sur 3 passages par élève.',
      advanced: 'Boucle à allure VMA + cibles étroites à 8 m.'
    },
    commonErrors: [
      { error: 'Lancer les 3 balles en rafale sans viser ni souffler.', remediation: 'Imposer de poser le pied derrière la ligne et d’expirer une fois entre chaque lancer.' },
      { error: 'Oublier le comptage des pénalités.', remediation: 'Un coéquipier au stand compte à voix haute les tirs réussis et les boucles.' }
    ],
    evaluationAndSafety: 'Tir uniquement en direction d’un mur ou zone libre sans aucun coureur derrière les cibles.',
    diagram: {
      court: 'jeux',
      caption: 'Biathlon scolaire : boucle aérobie 150 m → stand de 3 tirs de précision → pénalité 30 m si échec',
      zones: [
        { x: 140, y: 74, w: 120, h: 52, label: 'STAND TIR', tone: 'blue' }
      ],
      actors: [
        { x: 155, y: 100, role: 'attacker', label: 'T1' },
        { x: 245, y: 82, role: 'target' },
        { x: 245, y: 100, role: 'target' },
        { x: 245, y: 118, role: 'target' },
        { x: 350, y: 100, role: 'cone', label: 'PEN' }
      ],
      arrows: [
        { x1: 60, y1: 100, x2: 145, y2: 100, type: 'run' },
        { x1: 165, y1: 100, x2: 236, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'jl-11',
    chapterId: 'jeux',
    number: 11,
    theme: 'Jeux d’opposition coopérative',
    title: 'Capture du drapeau stratégique en 2 camps symétriques',
    objective: 'Élaborer une tactique collective répartissant rôles d’attaque, d’infiltration, de défense et de libération.',
    goal: 'Capturer le drapeau/foulard caché dans la base adverse et le ramener dans son propre camp sans être touché.',
    executionAndConditions:
      'Grand terrain de 35 × 20 m coupé par une ligne centrale en deux territoires, chaque camp possédant une zone de « trésor » (cercle de 2 m contenant le foulard, un seul défenseur autorisé dans la zone) et une zone « prison » sur le côté. Tout joueur touché en territoire adverse va en prison ; il est libéré si un coéquipier lui touche la main sans se faire prendre.',
    instructions: [
      'Ne pas partir seul à l’aventure : attaquez à deux ou trois pour diviser l’attention des défenseurs.',
      'Si vous récupérez le drapeau, faites des passes courtes ou foncez vers le couloir laissé libre.'
    ],
    variables: {
      simplify: 'Supprimer la prison (le joueur touché retourne simplement dans son camp pour repartir).',
      complexify: 'Autoriser une passe du drapeau/objet entre coéquipiers pour franchir la ligne médiane.'
    },
    realizationCriteria: [
      'Organisation défensive équilibrée (pas toute l’équipe agglutinée autour du trésor).',
      'Coopération offensive (feintes, diversion, sauvetage des prisonniers).'
    ],
    successCriteria: [
      'Réussite de la capture et du retour ou gestion disciplinée de la défense de territoire.',
      'Participation active de tous les équipiers selon leurs forces.'
    ],
    differentiation: {
      beginner: 'Sans prison (retour au camp), deux trésors à ramener.',
      intermediate: 'Format complet avec prison et libération par touche de main.',
      advanced: 'Possibilité de passer le drapeau en course entre attaquants.'
    },
    commonErrors: [
      { error: 'Tous les joueurs restent en défense chez eux (jeu bloqué à 0–0).', remediation: 'Imposer un maximum de la moitié de l’équipe en défense ; les autres doivent attaquer.' },
      { error: 'Un défenseur campe directement les pieds sur le trésor.', remediation: 'Tracer un cercle interdit de 2 m autour du drapeau où aucun défenseur ne peut pénétrer.' }
    ],
    evaluationAndSafety: 'Touches franches sans pousser ; signal de pause de 1 minute à mi-partie pour ajuster la stratégie d’équipe.',
    diagram: {
      court: 'jeux',
      caption: 'Capture du drapeau : deux camps, zones trésors (cercle 2 m) et prisons latérales',
      zones: [
        { x: 28, y: 74, w: 46, h: 52, label: 'TRÉSOR A', tone: 'rose' },
        { x: 326, y: 74, w: 46, h: 52, label: 'TRÉSOR B', tone: 'blue' },
        { x: 110, y: 14, w: 60, h: 24, label: 'PRIS B', tone: 'amber' },
        { x: 230, y: 162, w: 60, h: 24, label: 'PRIS A', tone: 'amber' }
      ],
      actors: [
        { x: 145, y: 80, role: 'attacker', label: 'A1' },
        { x: 155, y: 135, role: 'attacker', label: 'A2' },
        { x: 265, y: 80, role: 'defender', label: 'B1' },
        { x: 285, y: 135, role: 'defender', label: 'B2' }
      ],
      arrows: [
        { x1: 155, y1: 80, x2: 320, y2: 96, type: 'run' },
        { x1: 265, y1: 88, x2: 245, y2: 112, type: 'shot' }
      ]
    }
  },
  {
    id: 'jl-12',
    chapterId: 'jeux',
    number: 12,
    theme: 'Jeux d’opposition coopérative',
    title: 'La balle au capitaine / balle assise multi-zones',
    objective: 'Transférer les principes universels des sports collectifs (démarquage, passe, interception) dans un jeu ludique sans dribble.',
    goal: 'Faire parvenir le ballon par passes successives jusqu’à son capitaine mobile placé dans la zone d’en-but adverse.',
    executionAndConditions:
      'Terrain de 24 × 14 m avec deux zones d’en-but de 2,5 m aux extrémités où évoluent uniquement les capitaines receveurs (1 par équipe), 1 ballon souple et deux équipes de 6 ou 7 joueurs. Aucun dribble n’est autorisé ; le porteur a 3 secondes pour passer sans contact.',
    instructions: [
      'Dès que vous passez le ballon, sprintez dans un espace libre vers l’avant pour offrir une solution.',
      'Le capitaine doit se déplacer tout le long de sa zone d’en-but pour se démarquer de son vis-à-vis.'
    ],
    variables: {
      simplify: 'Autoriser 2 pas ballon en main et supprimer l’interception directe au sol.',
      complexify: 'Valider un point bonus si tous les coéquipiers sur le terrain ont touché le ballon avant le capitaine.'
    },
    realizationCriteria: [
      'Démarquage actif sans rester agglutiné autour du porteur.',
      'Passes précises en avance sur la course du partenaire.'
    ],
    successCriteria: [
      '3 points marqués dans la zone du capitaine par jeu collectif fluide.',
      'Respect strict de la règle du zéro contact.'
    ],
    differentiation: {
      beginner: 'Terrain large et passe en cloche autorisée librement.',
      intermediate: 'Jeu à 6c6 sans dribble avec rotation du capitaine à chaque but.',
      advanced: 'Obligation d’effectuer 4 passes consécutives avant de viser le capitaine.'
    },
    commonErrors: [
      { error: 'Forme de « grappe » autour du ballon où personne ne s’écarte.', remediation: 'Placer 2 couloirs latéraux bonus : recevoir dans un couloir puis passer au centre vaut double !' },
      { error: 'Lancer long et aveugle dès la récupération.', remediation: 'Limiter les passes longues de zone à zone ou valoriser les passes courtes en appui.' }
    ],
    evaluationAndSafety: 'Distance défensive de 1 m autour du porteur ; aucun arrachage de ballon des mains.',
    diagram: {
      court: 'jeux',
      caption: 'Balle au capitaine 6c6 sans dribble avec zones d’en-but mobiles aux deux extrémités',
      zones: [
        { x: 20, y: 14, w: 36, h: 172, label: 'CAP B', tone: 'blue' },
        { x: 344, y: 14, w: 36, h: 172, label: 'CAP A', tone: 'rose' }
      ],
      actors: [
        { x: 145, y: 100, role: 'attacker', label: 'A1' },
        { x: 220, y: 55, role: 'attacker', label: 'A2' },
        { x: 230, y: 145, role: 'attacker', label: 'A3' },
        { x: 362, y: 65, role: 'passer', label: 'CA' },
        { x: 200, y: 95, role: 'defender', label: 'D1' }
      ],
      arrows: [
        { x1: 155, y1: 96, x2: 212, y2: 58, type: 'pass' },
        { x1: 230, y1: 56, x2: 352, y2: 65, type: 'shot' }
      ]
    }
  },
  {
    id: 'jl-13',
    chapterId: 'jeux',
    number: 13,
    theme: 'Jeux d’opposition coopérative',
    title: 'L’horloge vivante (course poursuite vs passes collectives)',
    objective: 'Opposer deux équipes sur deux tâches motrices complémentaires (rapidité de passe vs vitesse de course en relais).',
    goal: 'Marquer un maximum de passes circulaires avant que l’équipe adverse n’ait bouclé son relais autour du cercle.',
    executionAndConditions:
      'Espace de 20 × 20 m : l’équipe A forme un grand cercle fixe espacé de 3 m avec 1 ballon (rôle : enchaîner le maximum de passes rapides à voix haute) ; l’équipe B s’aligne en file à côté du cercle (rôle : chaque joueur court tour à tour autour du cercle le plus vite possible). On inverse les rôles dès que le dernier coureur de B a fini son tour.',
    instructions: [
      'Au cercle : garder les mains ouvertes et passer droit devant soi sans jamais laisser tomber le ballon (chute = -2 passes).',
      'En course : sprinter à la corde autour du cercle sans gêner les passeurs et taper la main du suivant.'
    ],
    variables: {
      simplify: 'Réduire la taille du cercle de passes pour faciliter la vitesse de transmission.',
      complexify: 'Imposer deux tours par coureur ou deux ballons simultanés dans le cercle.'
    },
    realizationCriteria: [
      'Coordination vitesse/précision des passes sous pression temporelle.',
      'Passage dynamique du relais en course autour du cercle.'
    ],
    successCriteria: [
      'Total de passes supérieur sur les deux manches (score cumulé).',
      'Zéro chute de balle ou faux relais.'
    ],
    differentiation: {
      beginner: 'Passes à deux mains autorisées dans un cercle serré.',
      intermediate: 'Passes rapides en 1 seconde max avec relais complet.',
      advanced: 'Passes à rebond ou main faible alternée avec 2 ballons.'
    },
    commonErrors: [
      { error: 'Lancer fort et imprécis par précipitation (le ballon s’échappe au loin).', remediation: 'Appliquer la pénalité de devoir aller chercher soi-même le ballon tombé.' },
      { error: 'Couper à travers le cercle pendant la course.', remediation: 'Matérialiser le périmètre du cercle par 8 plots à contourner obligatoirement par l’extérieur.' }
    ],
    evaluationAndSafety: 'Maintenir un couloir de course libre de 2 m à l’extérieur du cercle des passeurs.',
    diagram: {
      court: 'jeux',
      caption: 'Équipe A en cercle de passes rapides vs Équipe B en relais de vitesse autour du périmètre',
      actors: [
        { x: 200, y: 45, role: 'attacker', label: 'P1' },
        { x: 255, y: 72, role: 'attacker', label: 'P2' },
        { x: 255, y: 128, role: 'attacker', label: 'P3' },
        { x: 200, y: 155, role: 'attacker', label: 'P4' },
        { x: 145, y: 128, role: 'attacker', label: 'P5' },
        { x: 145, y: 72, role: 'attacker', label: 'P6' },
        { x: 95, y: 100, role: 'passer', label: 'REL' }
      ],
      arrows: [
        { x1: 208, y1: 48, x2: 248, y2: 70, type: 'pass' },
        { x1: 255, y1: 82, x2: 255, y2: 118, type: 'pass' },
        { x1: 95, y1: 88, x2: 145, y2: 32, type: 'run' },
        { x1: 145, y1: 32, x2: 268, y2: 40, type: 'run' }
      ]
    }
  },
  {
    id: 'jl-14',
    chapterId: 'jeux',
    number: 14,
    theme: 'Jeux d’opposition coopérative',
    title: 'Le Transporteur de trésors (stratégie de risque vs sécurité)',
    objective: 'Gérer un dilemme tactique collectif entre attaque directe risquée et transport sécurisé par passes ou relais.',
    goal: 'Ramener le plus grand nombre d’objets précieux dans son camp en 4 minutes.',
    executionAndConditions:
      'Terrain de 26 × 16 m coupé en deux camps avec 2 réserves de 12 objets (balles/foulards/plots) dans les coins arrière des deux camps. Chaque joueur qui franchit la ligne médiane peut voler 1 seul objet dans la réserve adverse sans se faire toucher ; s’il est touché dans le camp ennemi, il repose l’objet et retourne chez lui (ou va en prison).',
    instructions: [
      'Ne pas partir tous à la cueillette en laissant votre propre réserve sans surveillance !',
      'Organiser des paires attaque/couverture et profiter des ouvertures créées.'
    ],
    variables: {
      simplify: 'Autoriser une zone d’immunité de 2 m autour de la réserve pour le voleur.',
      complexify: 'Obliger à ramener l’objet en le passant de main en main à un coéquipier placé derrière la ligne.'
    },
    realizationCriteria: [
      'Répartition équilibrée défense / attaque discutée en équipe.',
      'Vitesse de transition et vigilance sur la ligne médiane.'
    ],
    successCriteria: [
      'Plus de 12 objets conservés au bilan des 4 minutes.',
      'Respect strict de la règle « 1 seul objet par voyage ».'
    ],
    differentiation: {
      beginner: 'Zones de réserve larges sans prison en cas d’interception.',
      intermediate: 'Format standard avec rotation défenseur/attaquant.',
      advanced: 'Possibilité d’utiliser des objets de valeur double placés plus loin.'
    },
    commonErrors: [
      { error: 'Prendre 2 ou 3 balles sous le bras en un seul voyage.', remediation: 'Contrôle strict de la règle « 1 objet = 1 trajet » sous peine d’annulation.' },
      { error: 'S’asseoir sur sa réserve pour empêcher quiconque de prendre un objet.', remediation: 'Interdire aux défenseurs d’entrer dans la zone cerceau de leur propre réserve.' }
    ],
    evaluationAndSafety: 'Toucher propre sans tirer l’objet des mains ; pauses stratégie de 45 secondes entre manches.',
    diagram: {
      court: 'jeux',
      caption: 'Duel de conquête d’objets entre deux réserves opposées avec zones protégées',
      zones: [
        { x: 24, y: 18, w: 50, h: 46, label: 'STOCK A', tone: 'rose' },
        { x: 326, y: 136, w: 50, h: 46, label: 'STOCK B', tone: 'blue' }
      ],
      actors: [
        { x: 140, y: 74, role: 'attacker', label: 'A1' },
        { x: 245, y: 120, role: 'attacker', label: 'A2' },
        { x: 280, y: 74, role: 'defender', label: 'B1' },
        { x: 115, y: 130, role: 'defender', label: 'B2' }
      ],
      arrows: [
        { x1: 245, y1: 120, x2: 320, y2: 148, type: 'run' },
        { x1: 280, y1: 82, x2: 252, y2: 112, type: 'shot' },
        { x1: 115, y1: 122, x2: 78, y2: 66, type: 'run' }
      ]
    }
  },
  {
    id: 'jl-15',
    chapterId: 'jeux',
    number: 15,
    theme: 'Jeux d’opposition coopérative',
    title: 'Ultimate scolaire adapté au frisbee ou anneau mousse',
    objective: 'Développer la coopération sans contact, l’auto-arbitrage et la lecture des trajectoires aériennes.',
    goal: 'Réceptionner le disque ou l’anneau à l’intérieur de la zone d’en-but adverse par passes successives.',
    executionAndConditions:
      'Terrain de 32 × 16 m avec deux zones d’en-but de 4 m aux extrémités, 1 frisbee souple ou anneau mousse et équipes de 5 ou 6 joueurs. Aucun déplacement ballon en main (pied pivot uniquement), aucun contact physique (auto-arbitrage), changement immédiat de possession si le disque touche le sol ou est intercepté.',
    instructions: [
      'Prendre le temps de pivoter sur votre pied d’appui pour éviter la main du défenseur (à 1 mètre minimum).',
      'Courir dans les espaces profonds ou latéraux pour recevoir à deux mains en pince (« sandwich »).'
    ],
    variables: {
      simplify: 'Utiliser un anneau mousse facile à lancer et autoriser 2 pas de décélération après attrapé.',
      complexify: 'Imposer le frisbee officiel et le compte à haute voix de 10 secondes par le défenseur.'
    },
    realizationCriteria: [
      'Lancer horizontal à plat maîtrisé (coup droit ou revers) sans inclinaison brutale.',
      'Auto-arbitrage serein et loyal sur les sorties ou contacts.'
    ],
    successCriteria: [
      'Enchaînement de 4 passes propres menant à un essai en en-but.',
      'Zéro contestation ni jeu dangereux.'
    ],
    differentiation: {
      beginner: 'Anneau mousse ou ballon ovale léger sur terrain de 25×14 m.',
      intermediate: 'Frisbee souple 5c5 avec pied pivot respecté.',
      advanced: 'Ultimate réglementaire avec marquage à 1 mètre et appels longs.'
    },
    commonErrors: [
      { error: 'Envoyer des passes très hautes et flottantes immédiatement interceptées.', remediation: 'Garder le poignet horizontal parallèle au sol au lâcher.' },
      { error: 'Coller le lanceur à 10 cm du visage.', remediation: 'Règle stricte de « distance d’un bras tendu » entre défenseur et lanceur.' }
    ],
    evaluationAndSafety: 'Disques souples ou en plastique flexible uniquement ; aucun lancer brutal à bout portant.',
    diagram: {
      court: 'jeux',
      caption: 'Ultimate scolaire 5c5 avec zones d’en-but de 4 m et pied pivot sans contact',
      zones: [
        { x: 20, y: 14, w: 46, h: 172, label: 'EN-BUT B', tone: 'blue' },
        { x: 334, y: 14, w: 46, h: 172, label: 'EN-BUT A', tone: 'rose' }
      ],
      actors: [
        { x: 145, y: 100, role: 'attacker', label: 'A1' },
        { x: 235, y: 55, role: 'attacker', label: 'A2' },
        { x: 270, y: 145, role: 'attacker', label: 'A3' },
        { x: 165, y: 92, role: 'defender', label: 'D1' },
        { x: 356, y: 112, role: 'target', label: 'BUT' }
      ],
      arrows: [
        { x1: 155, y1: 96, x2: 226, y2: 58, type: 'pass' },
        { x1: 274, y1: 138, x2: 348, y2: 112, type: 'run' },
        { x1: 242, y1: 60, x2: 346, y2: 108, type: 'shot' }
      ]
    }
  },
  {
    id: 'jl-16',
    chapterId: 'jeux',
    number: 16,
    theme: 'Jeux de transition & retour au calme',
    title: 'Relais coopératif de transport sans les mains (Ballon-dos / Cerceau)',
    objective: 'Synchroniser ses appuis et communiquer calmement avec un partenaire pour gérer une tâche d’équilibre collectif.',
    goal: 'Transporter l’objet sur 15 m en duo puis passer le relais sans jamais laisser tomber ni utiliser les mains.',
    executionAndConditions:
      '4 couloirs parallèles de 15 m équipés d’un ballon de gym/handball et d’un plot de demi-tour, équipes de 6 ou 8 réparties en binômes. Les deux partenaires placent le ballon entre leurs deux dos (ou deux ventres/épaules) et se déplacent en pas chassés coordonnés jusqu’au plot puis reviennent transmettre au duo suivant.',
    instructions: [
      'Adapter votre vitesse à celle de votre binôme en vous parlant (« Vite / Stop / Tourne ! »).',
      'Maintenir une pression constante des deux bustes contre le ballon pour qu’il ne glisse pas.'
    ],
    variables: {
      simplify: 'Autoriser deux balles plus légères ou tenir un cerceau à deux sans fermer les doigts.',
      complexify: 'Introduire un slalom de 3 cônes à contourner à l’aller comme au retour.'
    },
    realizationCriteria: [
      'Coordination rythmique de la paire (pas identiques sans tirage).',
      'Maîtrise émotionnelle même en fin de parcours face aux autres équipes.'
    ],
    successCriteria: [
      'Parcours aller-retour complété sans chute du ballon ni aide des mains.',
      'Passage propre au duo suivant.'
    ],
    differentiation: {
      beginner: 'Trajet en ligne droite sur 10 m à allure modérée.',
      intermediate: 'Aller-retour 15 m avec contournement du plot en duo.',
      advanced: 'Double tâche : transport dos-à-dos + slalom serré.'
    },
    commonErrors: [
      { error: 'Un partenaire marche beaucoup plus vite que l’autre et fait tomber le ballon.', remediation: 'Compter à voix haute « Gauche-Droite-Gauche » ensemble dès le départ.' },
      { error: 'Mettre les mains par réflexe si le ballon bouge.', remediation: 'Croiser les bras sur la poitrine durant tout le trajet.' }
    ],
    evaluationAndSafety: 'Sol sec non glissant ; privilégier le rythme calme et la coopération sur la vitesse pure.',
    timing: {
      totalDuration: '8 à 10 min',
      workPerPass: 'Aller-retour calme de 45 s',
      repsOrSeries: '3 passages coopératifs par duo',
      recovery: '30 s d’ajustement entre duos',
      rotations: 'Rotation douce dans le couloir sans élimination',
      explanationTime: '1 min 30 (communication verbale calme)',
      observationFocus: 'Synchronisation des pas et pression constante sans les mains',
    },
    diagram: {
      court: 'jeux',
      caption: 'Relais de coopération en duos dos-à-dos (sans les mains) sur 4 couloirs parallèles',
      actors: [
        { x: 56, y: 50, role: 'attacker', label: 'A1' },
        { x: 76, y: 50, role: 'passer', label: 'A2' },
        { x: 56, y: 130, role: 'attacker', label: 'B1' },
        { x: 76, y: 130, role: 'passer', label: 'B2' },
        { x: 330, y: 50, role: 'cone', label: 'TOUR' },
        { x: 330, y: 130, role: 'cone', label: 'TOUR' }
      ],
      arrows: [
        { x1: 86, y1: 50, x2: 320, y2: 50, type: 'run' },
        { x1: 320, y1: 60, x2: 86, y2: 60, type: 'pass' },
        { x1: 86, y1: 130, x2: 320, y2: 130, type: 'run' }
      ]
    }
  },
  {
    id: 'jl-17',
    chapterId: 'jeux',
    number: 17,
    theme: 'Jeux de transition & retour au calme',
    title: 'La passe à 10 silencieuse (communication non verbale)',
    objective: 'Calmer l’excitation vocale post-effort tout en élevant le niveau d’attention visuelle et d’écoute motrice.',
    goal: 'Réussir 10 passes consécutives sans aucune parole prononcée, en se parlant uniquement par les regards et les appels.',
    executionAndConditions:
      '2 demi-terrains de 18 × 14 m avec 2 équipes de 6 joueurs par terrain et 1 ballon souple. Les joueurs jouent à la passe à 10 dans un silence absolu (aucun mot, aucun cri, aucun sifflement) : toute parole ou chute de ballon remet le compteur de l’équipe à zéro.',
    instructions: [
      'Regarder votre partenaire dans les yeux et lever les deux mains ouvertes pour demander le ballon.',
      'Respirer calmement et maîtriser le rythme plutôt que de courir frénétiquement.'
    ],
    variables: {
      simplify: 'Passer à une passe à 6 en supériorité numérique (6c4).',
      complexify: 'Imposer de passer successivement à un garçon puis une fille (ou alternance main droite/gauche).'
    },
    realizationCriteria: [
      'Attention visuelle constante vers les coéquipiers démarqués.',
      'Silence complet maintenu par toute l’équipe durant la manche.'
    ],
    successCriteria: [
      'Validation d’au moins deux séries de 10 passes silencieuses.',
      'Baisse notable de la fréquence cardiaque et de l’agitation sonore.'
    ],
    differentiation: {
      beginner: 'Jeu en 6c4 avec silence absolu et passes libres.',
      intermediate: 'Jeu équilibré 6c6 avec défense à 1 m sans contact.',
      advanced: 'Passes à 10 avec déplacement obligatoire de 3 m après chaque passe.'
    },
    commonErrors: [
      { error: 'Crier « Passe ! Ici ! » par automatisme.', remediation: 'Transformer le signal vocal en un simple claquement discret des deux mains en cible.' },
      { error: 'Lancer précipitamment sans avoir vu le regard du receveur.', remediation: 'Exiger un contact visuel clair (« eye-contact ») avant de lâcher la balle.' }
    ],
    evaluationAndSafety: 'Activité idéale en transition ou fin de séance ; zéro contact défensif.',
    timing: {
      totalDuration: '7 à 9 min',
      workPerPass: 'Séquences calmes de 2 min',
      repsOrSeries: '3 séquences coopératives silencieuses',
      recovery: '30 s de retour respiratoire calme',
      rotations: 'Changement de rôle ou d’espace en silence',
      explanationTime: '1 min (consigne de silence absolu)',
      observationFocus: 'Contact visuel avant la passe et calme sonore',
    },
    diagram: {
      court: 'jeux',
      caption: 'Passe à 10 silencieuse 6c6 favorisant l’attention visuelle et l’apaisement collectif',
      actors: [
        { x: 110, y: 65, role: 'attacker', label: 'A1' },
        { x: 205, y: 45, role: 'attacker', label: 'A2' },
        { x: 280, y: 100, role: 'attacker', label: 'A3' },
        { x: 195, y: 145, role: 'attacker', label: 'A4' },
        { x: 165, y: 90, role: 'defender', label: 'D1' },
        { x: 245, y: 110, role: 'defender', label: 'D2' }
      ],
      arrows: [
        { x1: 120, y1: 62, x2: 195, y2: 46, type: 'pass' },
        { x1: 215, y1: 50, x2: 272, y2: 94, type: 'pass' },
        { x1: 272, y1: 108, x2: 205, y2: 142, type: 'pass' }
      ]
    }
  },
  {
    id: 'jl-18',
    chapterId: 'jeux',
    number: 18,
    theme: 'Jeux de transition & retour au calme',
    title: 'Défi de précision calme : Pétanque-balles & Cible d’arrêt',
    objective: 'Revenir à un état de maîtrise fine, de respiration posée et de dosage précis de la force après des jeux intenses.',
    goal: 'Placer ses 3 balles le plus près possible du plot cochonnet en dosant le rebond et le roulement.',
    executionAndConditions:
      'Plateau calme divisé en 6 couloirs de tir (1 ligne de lancer, 1 cochonnet ou petit cône cible placé à 8–12 m), équipes de 4 à 5 élèves munies de 3 balles de couleur différente par joueur (tennis ou pétanque souple). Chacun lance ses 3 balles à la cuillère ou en roulant pour approcher la cible sans chasser le partenaire.',
    instructions: [
      'Souffler doucement avant de lâcher votre balle pour relâcher l’épaule et le poignet.',
      'Lire l’inclinaison du sol avant de choisir entre un lancer roulant ou en petite cloche.'
    ],
    variables: {
      simplify: 'Placer la cible à 6 mètres avec un cerceau de bonus autour.',
      complexify: 'Autoriser à dégommer/pousser la balle adverse (« carreau ») ou varier les distances (7 m, 10 m, 13 m).'
    },
    realizationCriteria: [
      'Geste souple, régulier et dosé depuis les jambes fléchies.',
      'Calme, écoute mutuelle et mesure honnête des distances.'
    ],
    successCriteria: [
      'Au moins 2 balles placées à moins de 60 cm du cochonnet.',
      'Auto-arbitrage autonome et serein dans chaque groupe.'
    ],
    differentiation: {
      beginner: 'Cible proche (6 m) dans un grand cerceau cible.',
      intermediate: 'Format pétanque standard à 8–10 m en équipes de 2 contre 2.',
      advanced: 'Distances variées (6 à 14 m) avec possibilité de tir de dégagement.'
    },
    commonErrors: [
      { error: 'Lancer beaucoup trop fort et dépasser la zone de 5 mètres.', remediation: 'Accompagner le balancier du bras bas vers l’avant sans fouetter le poignet.' },
      { error: 'Ne pas corriger la force après un premier tir trop court.', remediation: 'Observer le point de chute exact de la 1re balle pour ajuster de moitié sur la 2e.' }
    ],
    evaluationAndSafety: 'Attendre que tout le groupe ait lancé ses balles avant d’aller mesurer et ramasser.',
    timing: {
      totalDuration: '8 à 10 min',
      workPerPass: 'Salves posées de 60 à 90 s',
      repsOrSeries: '4 salves de 3 lancers par joueur',
      recovery: '30 s de mesure collective et ramassage calme',
      rotations: 'Changement de couloir ou de distance après 2 salves',
      explanationTime: '1 min 30 (dosage et attente groupée)',
      observationFocus: 'Souplesse du balancier et relâchement respiratoire avant le lancer',
    },
    diagram: {
      court: 'jeux',
      caption: 'Ateliers calmes de pétanque-balles par groupes de 4 pour doser finement la précision',
      actors: [
        { x: 64, y: 55, role: 'attacker', label: 'G1' },
        { x: 64, y: 145, role: 'attacker', label: 'G2' },
        { x: 295, y: 55, role: 'target', label: 'CIB' },
        { x: 315, y: 145, role: 'target', label: 'CIB' },
        { x: 270, y: 62, role: 'ball' },
        { x: 300, y: 138, role: 'ball' }
      ],
      arrows: [
        { x1: 74, y1: 55, x2: 264, y2: 62, type: 'pass' },
        { x1: 74, y1: 145, x2: 294, y2: 138, type: 'pass' }
      ]
    }
  },
  {
    id: 'jl-19',
    chapterId: 'jeux',
    number: 19,
    theme: 'Jeux de transition & retour au calme',
    title: 'Parcours zen de mobilité, respiration et équilibre à deux',
    objective: 'Favoriser la récupération active, la souplesse articulaire et le retour au calme physiologique de fin de séance.',
    goal: 'Accomplir en duo les 5 postures de mobilité et d’équilibre en synchronisant souffle profond et relâchement.',
    executionAndConditions:
      'Tapis disposés en grand cercle calme, sans chronomètre de vitesse, binômes côte à côte. Chaque binôme maintient 3 cycles respiratoires profonds (4 s inspire / 6 s expire) sur 5 postures guidées : 1) Étirement grandissement debout, 2) Équilibre en arbre / appui mutuel paume-paume, 3) Fente basse mobilité hanche, 4) Posture du chat-vache (mobilité dorsale), 5) Assis relâché respiration ventrale.',
    instructions: [
      'Ne jamais aller jusqu’à la douleur : cherchez une sensation d’étirement doux et agréable.',
      'Allonger lentement l’expiration pour aider les muscles et le cœur à revenir au calme.'
    ],
    variables: {
      simplify: 'Utiliser un appui léger sur la main du partenaire dans les postures d’équilibre.',
      complexify: 'Réaliser les postures d’équilibre yeux mi-clos ou les yeux fermés sous la vigilance du binôme.'
    },
    realizationCriteria: [
      'Respiration lente, silencieuse et abdominale.',
      'Stabilité et bienveillance mutuelle dans le travail à deux.'
    ],
    successCriteria: [
      'Maintien calme des 5 postures sans bavardage ni agitation.',
      'Baisse tangible de l’excitation et récupération complète.'
    ],
    differentiation: {
      beginner: 'Postures avec amplitudes modérées et appui partenaire.',
      intermediate: 'Enchaînement complet 5 postures × 3 cycles respiratoires.',
      advanced: 'Transitions lentes fluides et contrôle respiratoire autonome.'
    },
    commonErrors: [
      { error: 'Forcer en donnant des à-coups pendant l’étirement.', remediation: 'Rester absolument immobile sur la posture en relâchant progressivement sur l’expiration.' },
      { error: 'Rire ou discuter à voix haute en cassant le calme collectif.', remediation: 'Guider le décompte vocal doucement depuis le centre du cercle.' }
    ],
    evaluationAndSafety: 'Tapis propres et espacés ; transition idéale avant le bilan verbal de fin de séance.',
    timing: {
      totalDuration: '6 à 8 min',
      workPerPass: '5 postures × 3 cycles respiratoires',
      repsOrSeries: '1 cycle complet guidé sans chrono',
      recovery: 'Respiration abdominale lente en continu (4 s / 6 s)',
      rotations: 'Guidage alterné entre les deux partenaires du binôme',
      explanationTime: '1 min (installation sur tapis dans le calme)',
      observationFocus: 'Relâchement progressif et longueur d’expiration',
    },
    diagram: {
      court: 'jeux',
      caption: 'Grand cercle de tapis en binômes pour le retour au calme, mobilité douce et respiration',
      actors: [
        { x: 200, y: 36, role: 'mat', label: 'B1' },
        { x: 295, y: 68, role: 'mat', label: 'B2' },
        { x: 295, y: 132, role: 'mat', label: 'B3' },
        { x: 200, y: 164, role: 'mat', label: 'B4' },
        { x: 105, y: 132, role: 'mat', label: 'B5' },
        { x: 105, y: 68, role: 'mat', label: 'B6' },
        { x: 200, y: 100, role: 'coach', label: 'GUIDE' }
      ],
      arrows: []
    }
  },
  {
    id: 'jl-20',
    chapterId: 'jeux',
    number: 20,
    theme: 'Jeux de transition & retour au calme',
    title: 'Olympiades finales des rôles sociaux et du fair-play',
    objective: 'Synthétiser l’ensemble des compétences motrices, tactiques et citoyennes (arbitrage, entraide, respect) sur un mini-tournoi.',
    goal: 'Cumuler les points sportifs ET les points de fair-play / arbitrage au terme des 3 épreuves tournantes.',
    executionAndConditions:
      'Plateau complet divisé en 3 aires : Aire 1 (Capture du drapeau / Balle au capitaine), Aire 2 (Relais d’adresse Biathlon), Aire 3 (Défi de passes silencieuses), 4 équipes homogènes qui tournent toutes les 6 minutes (3 équipes jouent, 1 équipe assure l’arbitrage, la sécurité et l’observation sur la grille APS : Vigilance, Déplacement, Coopération, Fair-play).',
    instructions: [
      'Appliquer avec rigueur et bienveillance les règles apprises sur chaque jeu.',
      'En tant qu’équipe arbitre, annoncer clairement vos décisions et renseigner la grille de l’APS.'
    ],
    variables: {
      simplify: 'Réduire les manches à 4 minutes avec pauses de régulation entre les tours.',
      complexify: 'Donner un poids prépondérant aux critères de coopération et de fair-play dans le classement final.'
    },
    realizationCriteria: [
      'Vigilance périphérique, mobilité active, solidarité dans les passes et fair-play exemplaire.',
      'Autonomie complète des arbitres et responsables de score.'
    ],
    successCriteria: [
      'Tournoi bouclé dans le calme et l’enthousiasme sans conflit arbitral.',
      'Validation de 3 ou 4 critères positifs sur la grille d’observation.'
    ],
    differentiation: {
      beginner: 'Rotations encadrées avec rappel des règles avant chaque manche.',
      intermediate: 'Tournoi complet en 3 ateliers avec auto-arbitrage assisté.',
      advanced: 'Gestion entièrement autonome des manches, scores et bilans de fair-play.'
    },
    commonErrors: [
      { error: 'Contester une décision d’un camarade arbitre.', remediation: 'Toute contestation donne automatiquement +1 point de fair-play à l’adversaire ; discuter uniquement via le capitaine.' },
      { error: 'Oublier d’impliquer tous les joueurs de l’équipe.', remediation: 'Valoriser la participation collective dans le règlement de chaque épreuve.' }
    ],
    evaluationAndSafety: 'Remise symbolique des résultats de fair-play et bilan final collectif ; rangement commun du matériel.',
    diagram: {
      court: 'jeux',
      caption: 'Olympiades finales à 3 aires tournantes + équipe arbitrage/observation sur grille APS',
      zones: [
        { x: 24, y: 18, w: 112, h: 164, label: 'AIRE 1 CAP.', tone: 'rose' },
        { x: 144, y: 18, w: 112, h: 164, label: 'AIRE 2 BIATH.', tone: 'amber' },
        { x: 264, y: 18, w: 112, h: 164, label: 'AIRE 3 PASSES', tone: 'emerald' }
      ],
      actors: [
        { x: 80, y: 100, role: 'attacker', label: 'EQ1' },
        { x: 200, y: 100, role: 'passer', label: 'EQ2' },
        { x: 320, y: 100, role: 'defender', label: 'EQ3' },
        { x: 200, y: 165, role: 'coach', label: 'ARB/OBS' }
      ],
      arrows: [
        { x1: 96, y1: 100, x2: 184, y2: 100, type: 'pass' },
        { x1: 216, y1: 100, x2: 304, y2: 100, type: 'pass' }
      ]
    }
  }
];
