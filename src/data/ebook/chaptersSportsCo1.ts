import { SituationSheet } from './types';

export const HANDBALL_SITUATIONS: SituationSheet[] = [
  {
    id: 'hb-01',
    chapterId: 'handball',
    number: 1,
    theme: 'Passes & Réception',
    title: 'Passe et va en étoile à 5 postes',
    objective: 'Automatiser l’enchaînement réception à deux mains, prise d’information et passe tendue en mouvement.',
    goal: 'Réussir 15 passes consécutives sans chute de balle ni marche en occupant dynamiquement les 5 sommets.',
    executionAndConditions:
      'Demi-terrain de 20 × 20 m délimité par 5 plots disposés en étoile (rayon 7 m) et équipé de 2 ballons de handball par groupe de 6 joueurs. Chaque passeur suit sa passe pour prendre la place du réceptionneur suivant ; le porteur oriente ses épaules avant de déclencher la passe à hauteur d’épaule.',
    instructions: [
      'Appeler la balle vocalement et présenter les deux mains en cible ouverte devant la poitrine.',
      'Armer le bras au-dessus de l’épaule et viser la poitrine du partenaire en avance sur sa course.'
    ],
    variables: {
      simplify: 'Réduire la distance entre plots à 5 m et n’utiliser qu’un seul ballon avec passe libre.',
      complexify: 'Introduire 2 ballons simultanés et imposer une passe à rebond ou en course sans arrêt.'
    },
    realizationCriteria: [
      'Amortir la balle vers l’arrière avec les doigts écartés sans la bloquer contre le torse.',
      'Enchaîner réception et passe en maximum 2 appuis dans l’axe de course.'
    ],
    successCriteria: [
      '15 transmissions fluides sans chute de balle ni reprise d’appui.',
      'Temps de maintien en main inférieur à 2 secondes par joueur.'
    ],
    differentiation: {
      beginner: 'Autoriser un contrôle avec arrêt sur deux appuis avant de déclencher la passe.',
      intermediate: 'Enchaîner réception en mouvement et passe tendue en 2 pas.',
      advanced: 'Recevoir dans le dos d’un défenseur passif et passer en appui inversé ou suspension.'
    },
    commonErrors: [
      { error: 'Bras passeur bas entraînant des passes flottantes.', remediation: 'Exiger le coude au-dessus de l’épaule et le fouetté du poignet vers la cible.' },
      { error: 'Réceptionneur statique qui attend le ballon.', remediation: 'Déclencher l’appel de balle par deux pas dynamiques vers le ballon.' }
    ],
    evaluationAndSafety: 'Maintenir une distance de sécurité entre ballons croisés ; comptabiliser les séries réussies sur 90 secondes.',
    diagram: {
      court: 'handball',
      caption: 'Organisation en étoile à 5 plots avec suivi de passe sur demi-terrain (20×20m)',
      actors: [
        { x: 200, y: 36, role: 'attacker', label: 'A1' },
        { x: 292, y: 88, role: 'attacker', label: 'A2' },
        { x: 256, y: 162, role: 'attacker', label: 'A3' },
        { x: 144, y: 162, role: 'attacker', label: 'A4' },
        { x: 108, y: 88, role: 'passer', label: 'A5' },
        { x: 200, y: 100, role: 'cone' }
      ],
      arrows: [
        { x1: 200, y1: 44, x2: 252, y2: 154, type: 'pass' },
        { x1: 256, y1: 154, x2: 116, y2: 92, type: 'pass' },
        { x1: 116, y1: 88, x2: 284, y2: 88, type: 'pass' },
        { x1: 200, y1: 44, x2: 248, y2: 146, type: 'run' }
      ]
    }
  },
  {
    id: 'hb-02',
    chapterId: 'handball',
    number: 2,
    theme: 'Passes & Réception',
    title: 'Horloge des passes sous pression temporelle',
    objective: 'Accélérer la prise de décision et la précision de passe dans un couloir circulaire.',
    goal: 'Effectuer un tour complet plus vite que l’équipe adverse tout en maintenant la propreté technique.',
    executionAndConditions:
      'Terrain complet divisé en deux cercles de 10 m de diamètre balisés par 8 plots chacun, 1 ballon par cercle et 2 équipes de 8 joueurs (1 passeur central + 7 périphériques). Le passeur central échange alternativement avec chaque joueur du cercle puis permute dès le tour bouclé.',
    instructions: [
      'Garder les genoux fléchis et les mains prêtes en permanence autour du cercle.',
      'Donner une passe tendue directe dans la fenêtre de poitrine du passeur central.'
    ],
    variables: {
      simplify: 'Diminuer le rayon du cercle à 3,5 m et autoriser la passe à deux mains.',
      complexify: 'Ajouter un intercepteur actif au milieu qui tente de dévier les transmissions.'
    },
    realizationCriteria: [
      'Orientation préalable des appuis vers le destinataire avant le lâcher.',
      'Passage fluide du ballon sans temps d’arrêt ni rebond parasite.'
    ],
    successCriteria: [
      'Boucler 2 rotations complètes avec zéro ballon perdu.',
      'Maintenir une trajectoire tendue sous le niveau du front.'
    ],
    differentiation: {
      beginner: 'Passes à distance courte avec appel sonore systématique.',
      intermediate: 'Alternance passe directe et passe à rebond selon le signal du coach.',
      advanced: 'Passe instantanée en une touche ou feinte de regard préalable.'
    },
    commonErrors: [
      { error: 'Lancer imprécis par précipitation.', remediation: 'Stabiliser le pied opposé au bras lanceur avant de lâcher.' },
      { error: 'Mains fermées à la réception.', remediation: 'Former un triangle pouces-index face au ballon.' }
    ],
    evaluationAndSafety: 'Vérifier l’espace entre les deux cercles pour éviter toute collision ; chronométrer les séries validées.',
    diagram: {
      court: 'handball',
      caption: 'Double cercle périphérique avec pivot central distributeur',
      actors: [
        { x: 115, y: 100, role: 'passer', label: 'P' },
        { x: 115, y: 42, role: 'attacker', label: '1' },
        { x: 165, y: 70, role: 'attacker', label: '2' },
        { x: 165, y: 130, role: 'attacker', label: '3' },
        { x: 115, y: 158, role: 'attacker', label: '4' },
        { x: 65, y: 130, role: 'attacker', label: '5' },
        { x: 65, y: 70, role: 'attacker', label: '6' },
        { x: 285, y: 100, role: 'passer', label: 'P2' },
        { x: 285, y: 42, role: 'defender', label: 'B1' },
        { x: 335, y: 100, role: 'defender', label: 'B2' },
        { x: 285, y: 158, role: 'defender', label: 'B3' },
        { x: 235, y: 100, role: 'defender', label: 'B4' }
      ],
      arrows: [
        { x1: 115, y1: 50, x2: 115, y2: 90, type: 'pass' },
        { x1: 122, y1: 95, x2: 158, y2: 74, type: 'pass' },
        { x1: 158, y1: 126, x2: 122, y2: 105, type: 'pass' },
        { x1: 285, y1: 50, x2: 285, y2: 90, type: 'pass' }
      ]
    }
  },
  {
    id: 'hb-03',
    chapterId: 'handball',
    number: 3,
    theme: 'Passes & Réception',
    title: 'Montée de balle à trois sans dribble',
    objective: 'Progresser collectivement vers le but adverse en occupant trois couloirs parallèles.',
    goal: 'Traverser les 40 m et armer un tir cadré en maximum 5 passes sans poser le ballon au sol.',
    executionAndConditions:
      'Terrain complet (40 × 20 m) divisé dans la longueur en 3 couloirs matérialisés par des coupelles, avec 1 ballon par trio et 1 gardien dans chaque but. Les vagues partent toutes les 8 secondes : trois joueurs s’élancent en triangle offensif et concluent aux 6 m.',
    instructions: [
      'Courir dans son couloir avec les épaules orientées vers le porteur de balle.',
      'Transmettre dans la course du partenaire (1 m devant lui) sans ralentir.'
    ],
    variables: {
      simplify: 'Départ sans défenseur avec autorisation d’un dribble de régulation.',
      complexify: 'Placer 1 puis 2 défenseurs en repli depuis la ligne médiane.'
    },
    realizationCriteria: [
      'Alignement étagé du triangle : les ailiers restent légèrement en avance ou à hauteur.',
      'Utilisation des 3 pas réglementaires pour absorber la vitesse avant la passe.'
    ],
    successCriteria: [
      'Atteindre la ligne des 9 m sans violation de marcher ni ballon tombé.',
      'Tirer au but en moins de 6 secondes après le départ.'
    ],
    differentiation: {
      beginner: 'Écartement large imposé le long des lignes de touche et axe central.',
      intermediate: 'Croisement obligatoire entre l’arrière et le centre à l’approche des 9 m.',
      advanced: 'Repli défensif immédiat après le tir contre la vague suivante.'
    },
    commonErrors: [
      { error: 'Resserrement des 3 joueurs dans le même couloir.', remediation: 'Imposer de contourner un plot latéral avant de recevoir la seconde passe.' },
      { error: 'Passe dans le dos du coureur.', remediation: 'Viser l’épaule avant du réceptionneur lancé.' }
    ],
    evaluationAndSafety: 'Retour obligatoire par l’extérieur des lignes de touche ; observer la fluidité des passes sans arrêt.',
    diagram: {
      court: 'handball',
      caption: 'Progression en trois couloirs sans dribble jusqu’aux 6 mètres',
      zones: [
        { x: 20, y: 14, w: 360, h: 54, label: 'Couloir gauche', tone: 'blue' },
        { x: 20, y: 132, w: 360, h: 54, label: 'Couloir droit', tone: 'blue' }
      ],
      actors: [
        { x: 48, y: 100, role: 'gk', label: 'G' },
        { x: 88, y: 40, role: 'attacker', label: 'A1' },
        { x: 75, y: 100, role: 'passer', label: 'A2' },
        { x: 88, y: 160, role: 'attacker', label: 'A3' },
        { x: 280, y: 100, role: 'defender', label: 'D1' },
        { x: 365, y: 100, role: 'gk', label: 'G' }
      ],
      arrows: [
        { x1: 84, y1: 96, x2: 145, y2: 44, type: 'pass' },
        { x1: 88, y1: 40, x2: 155, y2: 40, type: 'run' },
        { x1: 155, y1: 44, x2: 215, y2: 100, type: 'pass' },
        { x1: 215, y1: 100, x2: 290, y2: 154, type: 'pass' },
        { x1: 290, y1: 154, x2: 362, y2: 104, type: 'shot' }
      ]
    }
  },
  {
    id: 'hb-04',
    chapterId: 'handball',
    number: 4,
    theme: 'Passes & Réception',
    title: 'Rondo 4 contre 2 avec passe à rebond bonus',
    objective: 'Conserver le ballon sous harcèlement défensif en variant les trajectoires de passe.',
    goal: 'Enchaîner 8 passes consécutives ou réussir 2 passes à rebond entre les défenseurs.',
    executionAndConditions:
      'Carrés de 9 × 9 m tracés avec 4 plots chacun, répartis par trois sur l’aire de jeu ; 1 ballon et 6 joueurs par carré (4 attaquants en périphérie, 2 défenseurs actifs au centre). Rotation des défenseurs après toute interception ou toutes les 90 secondes.',
    instructions: [
      'Se déplacer immédiatement sur les côtés du carré pour offrir deux solutions au porteur.',
      'Utiliser la feinte de passe haute pour ouvrir la ligne de passe à rebond.'
    ],
    variables: {
      simplify: 'Jouer en 5 contre 1 dans un carré agrandi à 11 × 11 m.',
      complexify: 'Limiter le maintien du ballon à 2 secondes et interdire de redonner au passeur.'
    },
    realizationCriteria: [
      'Protection du ballon bras armé éloigné du défenseur.',
      'Rebond placé aux deux tiers de la distance vers le partenaire.'
    ],
    successCriteria: [
      'Conserver la balle sur une séquence de 8 passes sans touche adverse.',
      'Réussir au moins 2 passes à travers le bloc défensif.'
    ],
    differentiation: {
      beginner: 'Défenseurs obligés de défendre bras levés sans interception au corps à corps.',
      intermediate: 'Droit au dribble interdit ; appuis pivotants autorisés.',
      advanced: 'Passe à une main directe après réception en course.'
    },
    commonErrors: [
      { error: 'Porteur figé qui subit la pression.', remediation: 'Utiliser un pas de dégagement latéral pour changer l’angle de passe.' },
      { error: 'Partenaires collés aux angles.', remediation: 'Se déplacer le long de la ligne dès que le ballon circule.' }
    ],
    evaluationAndSafety: 'Aucun contact brutal toléré dans le carré ; évaluer la qualité de disponibilité autour du porteur.',
    diagram: {
      court: 'handball',
      caption: 'Conservation 4c2 en carré de 9×9m avec feinte et passe à rebond',
      zones: [
        { x: 110, y: 36, w: 180, h: 128, label: 'Zone Rondo 9×9m', tone: 'amber' }
      ],
      actors: [
        { x: 115, y: 42, role: 'attacker', label: 'A1' },
        { x: 285, y: 42, role: 'attacker', label: 'A2' },
        { x: 285, y: 158, role: 'passer', label: 'A3' },
        { x: 115, y: 158, role: 'attacker', label: 'A4' },
        { x: 185, y: 88, role: 'defender', label: 'D1' },
        { x: 222, y: 118, role: 'defender', label: 'D2' }
      ],
      arrows: [
        { x1: 277, y1: 154, x2: 124, y2: 48, type: 'pass' },
        { x1: 124, y1: 42, x2: 277, y2: 42, type: 'pass' },
        { x1: 285, y1: 150, x2: 285, y2: 110, type: 'run' },
        { x1: 124, y1: 158, x2: 200, y2: 158, type: 'run' }
      ]
    }
  },
  {
    id: 'hb-05',
    chapterId: 'handball',
    number: 5,
    theme: 'Passes & Réception',
    title: 'Relais de passes diagonales et renversement d’aile',
    objective: 'Changer rapidement l’aile d’attaque par des passes longues tendues ou relayées.',
    goal: 'Transporter le ballon d’une touche à l’autre en 2 passes propres avant le repli du défenseur.',
    executionAndConditions:
      'Demi-terrain de 20 × 20 m avec 1 passeur fixe au poste de demi-centre (11 m) et deux colonnes d’attaquants sur les ailes gauche et droite, munis de 4 ballons ; 2 défenseurs glissent latéralement devant la zone des 6 m pour contester l’accès à l’aile opposée.',
    instructions: [
      'Ailier porteur : adresser une passe sèche au demi-centre en appel de balle.',
      'Demi-centre : orienter immédiatement ses hanches à l’opposé pour libérer l’autre ailier.'
    ],
    variables: {
      simplify: 'Retirer les défenseurs et travailler sur deux touches au centre.',
      complexify: 'Enchaîner directement par un tir en suspension de l’ailier servi.'
    },
    realizationCriteria: [
      'Prise d’information sur le placement adverse avant même de recevoir.',
      'Pivot orienté vers l’aile libre pour gagner du temps sur le replacement.'
    ],
    successCriteria: [
      '8 renversements sur 10 réussis sans toucher les défenseurs.',
      'Ailier servi dans l’espace avant la ligne des 9 m.'
    ],
    differentiation: {
      beginner: 'Relais intermédiaire avec 2 passeurs dans l’axe.',
      intermediate: 'Un seul demi-centre relayeur qui enchaîne réception-passe en 2 appuis.',
      advanced: 'Passe directe sautée (lobée ou tendue) par-dessus la défense si le pivot est pris.'
    },
    commonErrors: [
      { error: 'Demi-centre qui reste dos à l’aile opposée.', remediation: 'Recevoir de profil face au but pour voir les deux côtés.' },
      { error: 'Ailier récepteur immobile sur la ligne.', remediation: 'Déclencher l’appel vers le but au moment du lâcher du premier passeur.' }
    ],
    evaluationAndSafety: 'Limiter le passage à 1 ballon actif par séquence ; vérifier le dégagement des zones d’atterrissage.',
    diagram: {
      court: 'handball',
      caption: 'Renversement aile gauche → demi-centre → aile droite avec glissement défensif',
      actors: [
        { x: 265, y: 28, role: 'attacker', label: 'AG' },
        { x: 225, y: 100, role: 'passer', label: 'DC' },
        { x: 265, y: 172, role: 'attacker', label: 'AD' },
        { x: 315, y: 78, role: 'defender', label: 'D1' },
        { x: 315, y: 122, role: 'defender', label: 'D2' },
        { x: 365, y: 100, role: 'gk', label: 'G' }
      ],
      arrows: [
        { x1: 265, y1: 36, x2: 232, y2: 94, type: 'pass' },
        { x1: 232, y1: 106, x2: 296, y2: 166, type: 'pass' },
        { x1: 265, y1: 172, x2: 332, y2: 152, type: 'run' },
        { x1: 315, y1: 78, x2: 315, y2: 128, type: 'run' }
      ]
    }
  },
  {
    id: 'hb-06',
    chapterId: 'handball',
    number: 6,
    theme: 'Tir & Finition',
    title: 'Tir en appui ciblé aux quatre coins du but',
    objective: 'Maîtriser l’armé du bras, la torsion du buste et la précision du tir à distance.',
    goal: 'Toucher au moins 4 cibles placées dans les lucarnes et coins bas sur 6 tentatives.',
    executionAndConditions:
      'Demi-terrain face au but officiel (3 × 2 m) équipé de 4 cibles (cerceaux suspendus aux angles hauts et plots aux angles bas) et d’un tapis de 6 ballons ; deux groupes de 5 tireurs passent en vagues depuis la ligne des 9 m après passe d’un pourvoyeur fixe.',
    instructions: [
      'Bloquer le pied opposé au bras lanceur devant la ligne des 9 m.',
      'Reculer le coude loin derrière l’épaule et finir l’extension du bras vers la cible choisie.'
    ],
    variables: {
      simplify: 'Tirer à 7,5 m sans défenseur sur but libre ou avec cibles larges.',
      complexify: 'Placer un gardien actif et un défenseur gênant l’angle frontal.'
    },
    realizationCriteria: [
      'Dissociation ceinture pelvienne / ceinture scapulaire avant la frappe.',
      'Regard fixé sur l’angle choisi, jamais sur le ballon.'
    ],
    successCriteria: [
      '4 tirs cadrés touchant les zones latérales sur 6 essais.',
      'Aucun franchissement de la ligne des 6 m.'
    ],
    differentiation: {
      beginner: 'Tir après réception et prise d’appuis stabilisés en 3 pas.',
      intermediate: 'Enchaînement réception en course + tir en appui puissant.',
      advanced: 'Feinte de tir haut suivie d’un tir tendu à rebond au pied du poteau.'
    },
    commonErrors: [
      { error: 'Tir uniquement avec l’avant-bras sans rotation du buste.', remediation: 'Exiger l’ouverture de l’épaule libre vers le but puis son rabattement actif.' },
      { error: 'Tirs systématiquement centrés sur le gardien.', remediation: 'Annoncer à voix haute l’angle visé avant la réception.' }
    ],
    evaluationAndSafety: 'Aucun ramasseur derrière le but ; le gardien porte un masque ou reste attentif, aucun tir dans le visage toléré.',
    diagram: {
      court: 'handball',
      caption: 'Atelier de précision aux 9 mètres sur cible des 4 coins après passe latérale',
      actors: [
        { x: 245, y: 50, role: 'passer', label: 'P' },
        { x: 270, y: 100, role: 'attacker', label: 'A1' },
        { x: 260, y: 120, role: 'attacker', label: 'A2' },
        { x: 340, y: 100, role: 'defender', label: 'D' },
        { x: 374, y: 86, role: 'target', label: 'C1' },
        { x: 374, y: 114, role: 'target', label: 'C2' },
        { x: 368, y: 100, role: 'gk', label: 'G' }
      ],
      arrows: [
        { x1: 245, y1: 58, x2: 290, y2: 96, type: 'pass' },
        { x1: 270, y1: 100, x2: 312, y2: 96, type: 'run' },
        { x1: 314, y1: 96, x2: 374, y2: 86, type: 'shot' }
      ]
    }
  },
  {
    id: 'hb-07',
    chapterId: 'handball',
    number: 7,
    theme: 'Tir & Finition',
    title: 'Suspension verticale au-dessus du mur défensif',
    objective: 'Gagner en hauteur et en temps de suspension pour tirer par-dessus un contre actif.',
    goal: 'Déclencher le tir au sommet du saut avec réception contrôlée dans la zone avant impact au sol.',
    executionAndConditions:
      'Zone des 9 m sur demi-terrain, matérialisée par deux haies basses ou tapis de réception devant les 6 m, 2 ballons et des équipes de 4 (1 passeur, 2 tireurs en colonne, 1 contreur limité à sauter verticalement bras levés).',
    instructions: [
      'Effectuer 3 appuis dynamiques puis pousser fort sur la jambe opposée au bras tireur.',
      'Tirer au point le plus haut de la suspension avant de retomber sur deux pieds.'
    ],
    variables: {
      simplify: 'Contreur passif tenant deux frites en mousse ou positionné à genoux.',
      complexify: 'Contreur mobile latéralement devant l’axe pour obliger un tir en extension latérale.'
    },
    realizationCriteria: [
      'Montée du genou libre vers le haut pour transformer la vitesse horizontale en hauteur.',
      'Armé précoce dès le décollage.'
    ],
    successCriteria: [
      'Franchir le plan vertical du contre et cadrer le tir 4 fois sur 5.',
      'Réception équilibrée sans piétiner la ligne avant le lâcher.'
    ],
    differentiation: {
      beginner: 'Saut sur plot bas (step) avant de transférer au sol.',
      intermediate: 'Suspension après course rectiligne sur 3 pas et passe.',
      advanced: 'Choix tactique : tir par-dessus le contre ou passe au pivot si deux défenseurs montent.'
    },
    commonErrors: [
      { error: 'Saut en longueur vers le gardien au lieu de monter verticalement.', remediation: 'Placer une latte au sol juste devant la zone pour encourager la poussée vers le haut.' },
      { error: 'Lâcher du ballon pendant la descente.', remediation: 'Armer avant l’impulsion et tirer dès le sommet.' }
    ],
    evaluationAndSafety: 'Vérifier l’absence de ballons au sol sous la zone d’atterrissage ; interdire tout contact sur le tireur en l’air.',
    diagram: {
      court: 'handball',
      caption: 'Tir en suspension à 9 mètres au-dessus d’un contre vertical orienté',
      zones: [
        { x: 318, y: 66, w: 32, h: 68, label: 'Zone envol', tone: 'blue' }
      ],
      actors: [
        { x: 242, y: 45, role: 'passer', label: 'P' },
        { x: 245, y: 105, role: 'attacker', label: 'A1' },
        { x: 326, y: 100, role: 'defender', label: 'D1' },
        { x: 368, y: 100, role: 'gk', label: 'G' }
      ],
      arrows: [
        { x1: 245, y1: 53, x2: 295, y2: 100, type: 'pass' },
        { x1: 252, y1: 105, x2: 314, y2: 100, type: 'run' },
        { x1: 316, y1: 100, x2: 374, y2: 90, type: 'shot' }
      ]
    }
  },
  {
    id: 'hb-08',
    chapterId: 'handball',
    number: 8,
    theme: 'Tir & Finition',
    title: 'Finition d’ailier à angle fermé',
    objective: 'Ouvrir l’angle de tir depuis l’aile grâce au saut plongeant vers l’axe du but.',
    goal: 'Sauter depuis le couloir d’aile vers le centre de la zone pour marquer au second poteau ou en lob.',
    executionAndConditions:
      'Demi-terrain avec couloir d’aile gauche et droite balisé par des plots ; deux files de 5 joueurs équipées de 3 ballons chacune, un passeur au poste d’arrière et 1 gardien. Le tireur reçoit sur le plot de corner 6 m, entre en suspension parallèle au but et déclenche avant le contact au sol.',
    instructions: [
      'Prendre l’élan très large près de la touche pour contourner l’angle fermé.',
      'Pousser en diagonale vers le point de penalty pour ouvrir la cage devant le gardien.'
    ],
    variables: {
      simplify: 'Autoriser une prise d’élan plus centrée (à 45°) sans défenseur.',
      complexify: 'Ajouter un défenseur d’aile en poste 1 qui ferme l’extérieur.'
    },
    realizationCriteria: [
      'Extension maximale du bras côté extérieur pour contourner le gardien.',
      'Temps de suspension exploité pour observer le placement du gardien.'
    ],
    successCriteria: [
      'Décoller au-delà du dernier mètre avant la ligne des 6 m.',
      'Marquer 3 buts sur 5 passages en variant premier/second poteau.'
    ],
    differentiation: {
      beginner: 'Réception face au but sans défenseur et plongeon contrôlé vers tapis fin.',
      intermediate: 'Lecture du gardien : tir fort premier poteau ou roulade second poteau.',
      advanced: 'Tir en roucoulette ou chabala (lob) dès que le gardien s’avance.'
    },
    commonErrors: [
      { error: 'Saut droit vers le poteau réduisant l’angle à zéro.', remediation: 'Placer un cône cible à l’intérieur de la zone vers lequel orienter le regard en l’air.' },
      { error: 'Réception dangereuse sur l’épaule.', remediation: 'Atterrir sur les pieds puis amortir éventuellement en roulade latérale.' }
    ],
    evaluationAndSafety: 'Placer un tapis fin dans l’axe si les élèves plongent ; alterner aile gauche et aile droite pour éviter les croisements.',
    diagram: {
      court: 'handball',
      caption: 'Engagement de l’ailier en diagonale dans la zone pour ouvrir l’angle de tir',
      actors: [
        { x: 295, y: 120, role: 'passer', label: 'AR' },
        { x: 352, y: 174, role: 'attacker', label: 'AD' },
        { x: 334, y: 150, role: 'defender', label: 'D1' },
        { x: 372, y: 108, role: 'gk', label: 'G' },
        { x: 344, y: 128, role: 'cone', label: 'Envol' }
      ],
      arrows: [
        { x1: 295, y1: 128, x2: 348, y2: 168, type: 'pass' },
        { x1: 352, y1: 168, x2: 344, y2: 132, type: 'run' },
        { x1: 344, y1: 130, x2: 376, y2: 90, type: 'shot' }
      ]
    }
  },
  {
    id: 'hb-09',
    chapterId: 'handball',
    number: 9,
    theme: 'Tir & Finition',
    title: 'Duel gardien-tireur sur contre-attaque directe',
    objective: 'Gérer la vitesse de course et le duel face au gardien après une relance longue.',
    goal: 'Conclure 4 contre-attaques sur 5 sans marcher ni perdre la maîtrise du dribble.',
    executionAndConditions:
      'Terrain complet (40 × 20 m) avec 2 gardiens dans les buts opposés et 2 files de joueurs derrière les lignes de fond, 4 ballons dans chaque camp. Le gardien relance sur le coureur parti le long du couloir qui conclut seul face au gardien opposé ; le poursuivant part 1,5 seconde après.',
    instructions: [
      'Regarder la balle sur l’épaule intérieure pendant le sprint puis contrôler sans perdre sa vitesse.',
      'Observer la sortie du gardien avant les 9 m pour choisir tir tendu ou lob.'
    ],
    variables: {
      simplify: 'Démarrer sans poursuivant à partir de la ligne médiane.',
      complexify: 'Réduire le retard du poursuivant à 0,5 s pour imposer une protection de balle.'
    },
    realizationCriteria: [
      'Dribble poussé loin devant soi dans la course sans regarder la balle.',
      'Reprise des 3 pas finaux juste avant les 9 m pour armer tôt.'
    ],
    successCriteria: [
      'Aucun marché ou double dribble pendant la course.',
      'Taux de réussite supérieur à 70 % face au gardien.'
    ],
    differentiation: {
      beginner: 'Relance courte au niveau du rond central avant sprint.',
      intermediate: 'Relance longue du gardien et un seul dribble permis.',
      advanced: 'Relance suivie d’une contre-attaque à deux avec passe décisive.'
    },
    commonErrors: [
      { error: 'Perte de contrôle en fixant le sol au dribble.', remediation: 'Exiger la tête levée vers le gardien dès le franchissement des 20 m.' },
      { error: 'Tir précipité aux 11 m par peur du poursuivant.', remediation: 'Utiliser les 3 appuis pour rentrer jusqu’à la limite des 6 m.' }
    ],
    evaluationAndSafety: 'Interdire toute faute par derrière du poursuivant ; un seul coureur par demi-couloir à la fois.',
    diagram: {
      court: 'handball',
      caption: 'Relance longue du gardien sur sprinteur avec poursuivant à retardement',
      actors: [
        { x: 32, y: 100, role: 'gk', label: 'G1' },
        { x: 96, y: 58, role: 'attacker', label: 'A1' },
        { x: 64, y: 128, role: 'defender', label: 'D1' },
        { x: 368, y: 100, role: 'gk', label: 'G2' }
      ],
      arrows: [
        { x1: 40, y1: 96, x2: 185, y2: 64, type: 'pass' },
        { x1: 96, y1: 58, x2: 190, y2: 64, type: 'run' },
        { x1: 195, y1: 64, x2: 315, y2: 92, type: 'dribble' },
        { x1: 315, y1: 92, x2: 368, y2: 104, type: 'shot' },
        { x1: 72, y1: 128, x2: 295, y2: 106, type: 'run' }
      ]
    }
  },
  {
    id: 'hb-10',
    chapterId: 'handball',
    number: 10,
    theme: 'Tir & Finition',
    title: 'Fixation axiale et tir en appui ou décalage pivot',
    objective: 'Enchaîner prise d’intervalle, fixation du défenseur central et tir immédiat ou transmission au pivot.',
    goal: 'Prendre la bonne décision face au défenseur en moins de 2 secondes aux 9 mètres.',
    executionAndConditions:
      'Demi-terrain avec 1 gardien, 1 pivot entre 6 et 9 m, 1 défenseur central mobile et une colonne d’arrières avec 5 ballons. L’arrière attaque l’intervalle : si le défenseur recule, il tire ; si le défenseur sort fort sur lui, il glisse la balle au pivot démarqué.',
    instructions: [
      'Attaquer franchement l’espace entre deux plots (intervalle) bras armé prêt à tirer.',
      'Lire l’orientation des épaules du défenseur avant de choisir tir ou passe au pivot.'
    ],
    variables: {
      simplify: 'Le défenseur annonce à l’avance s’il sort ou s’il reste sur les 6 m.',
      complexify: 'Ajouter un deuxième défenseur pour travailler le 3 contre 2 avec ailier.'
    },
    realizationCriteria: [
      'Menace réelle de tir sur chaque engagement pour obliger le défenseur à réagir.',
      'Passe courte dans la course ou dans le dos du défenseur sorti.'
    ],
    successCriteria: [
      'Choix pertinent (tir sur espace ouvert ou passe si contesté) 4 fois sur 5.',
      'Pivot orienté vers le but dès la réception.'
    ],
    differentiation: {
      beginner: 'Défenseur limité au déplacement latéral sur une ligne.',
      intermediate: 'Lecture libre du 2 contre 1 entre arrière, pivot et défenseur.',
      advanced: 'Intégrer un retour défensif rapide si la passe est interceptée.'
    },
    commonErrors: [
      { error: 'Passer sans avoir menacé le but.', remediation: 'Exiger 2 appuis d’engagement face au but avant toute passe.' },
      { error: 'Pivot immobile caché derrière le défenseur.', remediation: 'Se décaler latéralement du côté opposé à l’engagement.' }
    ],
    evaluationAndSafety: 'Aucun contact sur le dos du pivot ; évaluer la justesse de la lecture offensive.',
    diagram: {
      court: 'handball',
      caption: 'Lecture 2c1 arrière-pivot face au défenseur central aux 9 mètres',
      actors: [
        { x: 235, y: 100, role: 'attacker', label: 'AR' },
        { x: 318, y: 130, role: 'passer', label: 'PV' },
        { x: 318, y: 92, role: 'defender', label: 'D1' },
        { x: 368, y: 100, role: 'gk', label: 'G' }
      ],
      arrows: [
        { x1: 244, y1: 100, x2: 296, y2: 96, type: 'run' },
        { x1: 300, y1: 96, x2: 320, y2: 124, type: 'pass' },
        { x1: 300, y1: 96, x2: 368, y2: 88, type: 'shot' },
        { x1: 320, y1: 128, x2: 368, y2: 112, type: 'shot' }
      ]
    }
  },
  {
    id: 'hb-11',
    chapterId: 'handball',
    number: 11,
    theme: 'Démarquage & Jeu sans ballon',
    title: 'Jeu en 3 contre 2 dans la largeur avec joueur joker',
    objective: 'Exploiter la supériorité numérique en créant des décalages successifs sans dribble.',
    goal: 'Trouver un tir à 6 m complètement démarqué grâce à la fixation-passe.',
    executionAndConditions:
      'Demi-terrain de 20 × 20 m avec 1 gardien, 3 attaquants placés aux postes d’arrières/centre et 2 défenseurs devant la ligne des 6 m (1 ballon). L’attaque démarre de la ligne médiane sans droit au dribble : chaque joueur attaque un défenseur pour libérer le voisin.',
    instructions: [
      'Engager vers le but entre deux défenseurs avant de lâcher la balle au partenaire libre.',
      'Ne jamais couper la course du porteur : rester étagé en profondeur.'
    ],
    variables: {
      simplify: 'Limiter la défense à la zone des 6 m sans sortir au-delà des 7 m.',
      complexify: 'Autoriser les défenseurs à harceler dès 11 m avec un troisième défenseur entrant après 4 s.'
    },
    realizationCriteria: [
      'Course d’attaque perpendiculaire à la ligne de but, non latérale.',
      'Réception en course vers l’avant pour gagner du terrain sur chaque passe.'
    ],
    successCriteria: [
      'Marquer en moins de 10 secondes sur tir ouvert sans contact.',
      'Minimum 2 défenseurs fixés sur l’action.'
    ],
    differentiation: {
      beginner: 'Droit à 1 dribble de relance autorisé.',
      intermediate: 'Zéro dribble, passes enchaînées en 3 pas max.',
      advanced: 'Inclure un croisement ou une permutation avant la fixation finale.'
    },
    commonErrors: [
      { error: 'Passes latérales en crabe sans danger pour la défense.', remediation: 'Placer des plots entre les joueurs obligeant une prise d’intervalle vers l’avant.' },
      { error: 'Repli trop lent des défenseurs.', remediation: 'Changer les rôles dès qu’une attaque réussit ou échoue.' }
    ],
    evaluationAndSafety: 'Jeu contrôlé sans percussion ; comptabiliser les buts marqués en tir libre.',
    diagram: {
      court: 'handball',
      caption: 'Exploitation du 3 contre 2 sans dribble par fixation des intervalles',
      actors: [
        { x: 230, y: 45, role: 'attacker', label: 'A1' },
        { x: 215, y: 100, role: 'passer', label: 'A2' },
        { x: 230, y: 155, role: 'attacker', label: 'A3' },
        { x: 315, y: 78, role: 'defender', label: 'D1' },
        { x: 315, y: 122, role: 'defender', label: 'D2' },
        { x: 368, y: 100, role: 'gk', label: 'G' }
      ],
      arrows: [
        { x1: 222, y1: 100, x2: 292, y2: 92, type: 'run' },
        { x1: 292, y1: 92, x2: 285, y2: 148, type: 'pass' },
        { x1: 238, y1: 155, x2: 325, y2: 146, type: 'run' },
        { x1: 325, y1: 146, x2: 368, y2: 112, type: 'shot' }
      ]
    }
  },
  {
    id: 'hb-12',
    chapterId: 'handball',
    number: 12,
    theme: 'Démarquage & Jeu sans ballon',
    title: 'Démarquage en L et appel dans le dos du défenseur',
    objective: 'Rompre l’alignement défensif par des changements de rythme et de direction sans ballon.',
    goal: 'Recevoir la passe décisive derrière la ligne défensive pour conclure aux 6 m.',
    executionAndConditions:
      'Demi-terrain avec 2 binômes (2 attaquants vs 2 défenseurs) + 1 demi-centre passeur fixe au centre (11 m) et 1 gardien. Chaque attaquant réalise un leurre vers le porteur puis change brutalement d’angle (en L) vers la zone libre derrière son défenseur.',
    instructions: [
      'Pousser deux pas vers l’extérieur pour attirer le défenseur, puis plonger dans son dos.',
      'Lever la main intérieure pour indiquer au passeur le côté de réception souhaité.'
    ],
    variables: {
      simplify: 'Défenseurs tenus de garder un pied sur la ligne des 8 m.',
      complexify: 'Ajouter un duel actif dès la réception jusqu’au tir.'
    },
    realizationCriteria: [
      'Contraste net entre le leurre lent et l’accélération explosive dans l’espace libre.',
      'Contact visuel permanent avec le passeur pendant la course.'
    ],
    successCriteria: [
      'Réussir 4 démarquages dans l’intervalle libre sur 6 tentatives.',
      'Recevoir la balle sans sortir de la course vers le but.'
    ],
    differentiation: {
      beginner: 'Leurre matérialisé par un plot à contourner avant de plonger.',
      intermediate: 'Lecture directe de la position du défenseur (passe devant ou dans le dos).',
      advanced: 'Enchaînement écran puis glissement vers le but.'
    },
    commonErrors: [
      { error: 'Appel déclenché avant que le passeur ne regarde.', remediation: 'Attendre que le passeur lève les yeux avant de changer de rythme.' },
      { error: 'Course trop proche du défenseur.', remediation: 'Contourner largement pour créer une fenêtre de passe.' }
    ],
    evaluationAndSafety: 'Respecter l’alternance des passages gauche/droite ; pas d’accrochage du maillot par le défenseur.',
    diagram: {
      court: 'handball',
      caption: 'Double appel en L (leurre + plongée dans le dos) avec relais du demi-centre',
      actors: [
        { x: 230, y: 100, role: 'passer', label: 'DC' },
        { x: 270, y: 45, role: 'attacker', label: 'A1' },
        { x: 300, y: 55, role: 'defender', label: 'D1' },
        { x: 270, y: 155, role: 'attacker', label: 'A2' },
        { x: 300, y: 145, role: 'defender', label: 'D2' },
        { x: 368, y: 100, role: 'gk', label: 'G' }
      ],
      arrows: [
        { x1: 270, y1: 45, x2: 290, y2: 32, type: 'run' },
        { x1: 290, y1: 32, x2: 325, y2: 72, type: 'run' },
        { x1: 238, y1: 96, x2: 322, y2: 74, type: 'pass' },
        { x1: 325, y1: 72, x2: 368, y2: 96, type: 'shot' }
      ]
    }
  },
  {
    id: 'hb-13',
    chapterId: 'handball',
    number: 13,
    theme: 'Démarquage & Jeu sans ballon',
    title: 'Croisé simple arrière-centre et libération à l’aile',
    objective: 'Désorganiser une défense homme à homme ou alignée par un croisement en profondeur.',
    goal: 'Créer un retard défensif grâce au croisement et conclure dans l’espace ouvert.',
    executionAndConditions:
      'Demi-terrain avec trio offensif (arrière gauche, demi-centre, arrière droit) opposé à 3 défenseurs devant les 6 m, 1 gardien et 1 ballon. Le demi-centre attaque l’intervalle puis croise devant l’arrière gauche qui glisse derrière lui pour récupérer la balle lancée.',
    instructions: [
      'Porteur : fixer le défenseur en course diagonale puis déposer la balle courte en arrière.',
      'Partenaire : déclencher sa course dans le dos du porteur au moment exact du croisement.'
    ],
    variables: {
      simplify: 'Travailler d’abord à vide contre plots puis contre 2 défenseurs passifs.',
      complexify: 'Opposer 3 défenseurs qui doivent communiquer le changement d’adversaire.'
    },
    realizationCriteria: [
      'Passe courte lâchée à hauteur de hanche à l’instant du croisement.',
      'Changement de direction franc du receveur vers le but.'
    ],
    successCriteria: [
      'Obtenir un tir ouvert ou une passe à l’ailier démarqué.',
      'Zéro collision entre attaquants lors du croisement.'
    ],
    differentiation: {
      beginner: 'Croisement ralenti avec arrêt de contrôle autorisé.',
      intermediate: 'Passe en course sans dribble puis tir aux 9 m.',
      advanced: 'Option double croisé ou passe au pivot si la défense glisse trop vite.'
    },
    commonErrors: [
      { error: 'Croisement trop loin du but (13 m) sans menace.', remediation: 'Placer des repères entre 10 et 11 m pour obliger l’engagement.' },
      { error: 'Collision entre les deux attaquants.', remediation: 'Le passeur passe toujours devant le receveur vers la défense.' }
    ],
    evaluationAndSafety: 'Contrôler le respect des couloirs d’entrée ; observer le déclenchement synchronisé.',
    diagram: {
      court: 'handball',
      caption: 'Croisé demi-centre / arrière suivi de tir ou décalage',
      actors: [
        { x: 225, y: 100, role: 'passer', label: 'DC' },
        { x: 245, y: 48, role: 'attacker', label: 'AG' },
        { x: 245, y: 155, role: 'attacker', label: 'AD' },
        { x: 312, y: 65, role: 'defender', label: 'D1' },
        { x: 312, y: 100, role: 'defender', label: 'D2' },
        { x: 312, y: 135, role: 'defender', label: 'D3' },
        { x: 368, y: 100, role: 'gk', label: 'G' }
      ],
      arrows: [
        { x1: 230, y1: 96, x2: 280, y2: 64, type: 'run' },
        { x1: 278, y1: 64, x2: 266, y2: 76, type: 'pass' },
        { x1: 248, y1: 54, x2: 298, y2: 102, type: 'run' },
        { x1: 300, y1: 102, x2: 366, y2: 96, type: 'shot' }
      ]
    }
  },
  {
    id: 'hb-14',
    chapterId: 'handball',
    number: 14,
    theme: 'Démarquage & Jeu sans ballon',
    title: 'Jeu au poste de pivot : bloc et démarquage dorsal',
    objective: 'Utiliser l’espace entre 6 et 9 m pour offrir une solution intérieure et libérer les tireurs.',
    goal: 'Recevoir 4 passes dans la poche des 6 m ou ouvrir l’espace pour un tir de l’arrière.',
    executionAndConditions:
      'Demi-terrain avec 3 attaquants (2 arrières + 1 pivot) contre 3 défenseurs (défense 0-3 devant la zone) et 1 gardien. Le pivot évolue le long de la ligne des 6 m pour offrir un angle de passe dès que la balle circule d’un arrière à l’autre.',
    instructions: [
      'Pivot : garder le bassin bas et le regard sur le porteur en se décalant côté ballon.',
      'Arrière : feinter le tir haut pour passer à rebond dans la main extérieure du pivot.'
    ],
    variables: {
      simplify: 'Limiter les défenseurs à 2 joueurs sur les 6 m.',
      complexify: 'Jeu complet à 4 contre 4 avec ailiers actifs.'
    },
    realizationCriteria: [
      'Pivot orienté de profil pour voir simultanément la balle et le but.',
      'Réception sécurisée à deux mains suivie d’un demi-tour explosif vers la cage.'
    ],
    successCriteria: [
      '3 réceptions propres du pivot en situation de jeu sur 5 séquences.',
      'Zéro passage en zone avant le lâcher du ballon.'
    ],
    differentiation: {
      beginner: 'Pivot fixe dans un couloir balisé entre deux plots.',
      intermediate: 'Déplacement du pivot d’un intervalle à l’autre selon la circulation.',
      advanced: 'Pose de bloc légal (immobile) pour libérer le tir de l’arrière puis glissement.'
    },
    commonErrors: [
      { error: 'Pivot dos au porteur qui ne voit pas le ballon arriver.', remediation: 'Toujours garder une épaule vers la ligne des 6 m et l’autre vers la base arrière.' },
      { error: 'Passe tendue interceptée par la défense.', remediation: 'Privilégier la passe à rebond bas ou lobée douce selon la taille du défenseur.' }
    ],
    evaluationAndSafety: 'Interdire tout bloc en mouvement ou poussée ; observer le timing passe-réception.',
    diagram: {
      court: 'handball',
      caption: 'Démarquage du pivot entre 6 et 9 mètres sur circulation arrière',
      actors: [
        { x: 245, y: 55, role: 'attacker', label: 'AG' },
        { x: 245, y: 145, role: 'passer', label: 'AD' },
        { x: 318, y: 112, role: 'attacker', label: 'PV' },
        { x: 314, y: 74, role: 'defender', label: 'D1' },
        { x: 320, y: 132, role: 'defender', label: 'D2' },
        { x: 368, y: 100, role: 'gk', label: 'G' }
      ],
      arrows: [
        { x1: 245, y1: 63, x2: 245, y2: 137, type: 'pass' },
        { x1: 318, y1: 112, x2: 318, y2: 88, type: 'run' },
        { x1: 253, y1: 140, x2: 314, y2: 92, type: 'pass' },
        { x1: 322, y1: 90, x2: 368, y2: 96, type: 'shot' }
      ]
    }
  },
  {
    id: 'hb-15',
    chapterId: 'handball',
    number: 15,
    theme: 'Démarquage & Jeu sans ballon',
    title: 'Match à thème : bonus passe décisive sans dribble',
    objective: 'Favoriser la circulation collective et la mobilité sans ballon en situation réelle de match.',
    goal: 'Marquer des buts en supprimant le jeu individuel excessif.',
    executionAndConditions:
      'Terrain complet de 40 × 20 m avec deux équipes de 6 joueurs (5 joueurs de champ + 1 gardien), 1 ballon. Le dribble est limité à 1 seul rebond de dégagement par possession ; tout but marqué après au moins 4 passes compte double (2 points).',
    instructions: [
      'Dès la passe donnée, courir vers un espace libre pour redevenir disponible.',
      'Rechercher l’action collective avant l’exploit individuel.'
    ],
    variables: {
      simplify: 'Jouer en 5 contre 4 en attaque avec joker neutre qui joue toujours pour les porteurs.',
      complexify: 'Interdire totalement le dribble et imposer un tir avant 20 secondes.'
    },
    realizationCriteria: [
      'Occupation équilibrée de la largeur et de la profondeur du terrain.',
      'Continuité rapide après récupération du gardien.'
    ],
    successCriteria: [
      'Au moins 60 % des buts inscrits après 4 passes ou plus.',
      'Tous les joueurs d’équipe touchent le ballon sur chaque mi-temps.'
    ],
    differentiation: {
      beginner: 'Dribble autorisé sur 2 rebonds dans son propre camp.',
      intermediate: 'Règle du 1 dribble max et bonus 4 passes.',
      advanced: 'Temps limité à 15 s par possession et défense homme à homme sur tout terrain.'
    },
    commonErrors: [
      { error: 'Joueurs regroupés en grappe autour du ballon.', remediation: 'Sanctionner la grappe par perte de balle si deux partenaires sont à moins de 2 m.' },
      { error: 'Jeu uniquement centré sur deux joueurs forts.', remediation: 'Exiger que 3 joueurs différents aient touché la balle avant de marquer.' }
    ],
    evaluationAndSafety: 'Arbitrage par les pairs en rotation ; grille de suivi des passes et du démarquage.',
    diagram: {
      court: 'handball',
      caption: 'Match à thème 6c6 favorisant largeur et passes sans dribble',
      actors: [
        { x: 40, y: 100, role: 'gk', label: 'G1' },
        { x: 165, y: 40, role: 'attacker', label: 'A1' },
        { x: 155, y: 100, role: 'passer', label: 'A2' },
        { x: 185, y: 162, role: 'attacker', label: 'A3' },
        { x: 280, y: 72, role: 'attacker', label: 'A4' },
        { x: 315, y: 112, role: 'attacker', label: 'A5' },
        { x: 245, y: 70, role: 'defender', label: 'D1' },
        { x: 260, y: 130, role: 'defender', label: 'D2' },
        { x: 322, y: 92, role: 'defender', label: 'D3' },
        { x: 368, y: 100, role: 'gk', label: 'G2' }
      ],
      arrows: [
        { x1: 163, y1: 100, x2: 272, y2: 74, type: 'pass' },
        { x1: 280, y1: 80, x2: 312, y2: 108, type: 'pass' },
        { x1: 185, y1: 162, x2: 285, y2: 158, type: 'run' },
        { x1: 318, y1: 112, x2: 365, y2: 104, type: 'shot' }
      ]
    }
  },
  {
    id: 'hb-16',
    chapterId: 'handball',
    number: 16,
    theme: 'Défense & Gardien',
    title: 'Duel 1 contre 1 : cadrer le porteur sans faute',
    objective: 'Se placer entre le porteur et le but, fléchir les appuis et contrôler le bras tireur de face.',
    goal: 'Empêcher l’attaquant de pénétrer aux 6 m ou récupérer la balle sans commettre de jet franc brutal.',
    executionAndConditions:
      'Demi-terrain découpé en 2 couloirs parallèles de 8 m de large avec 1 gardien par demi-cage (but divisé en deux par un plot central). Deux files d’attaquants à 12 m font face à deux défenseurs placés aux 7 m.',
    instructions: [
      'Défenseur : avancer en pas chassés, buste face à l’attaquant, une main sur l’épaule et l’autre au bras tireur.',
      'Ne jamais tendre le bras par derrière si l’attaquant est passé.'
    ],
    variables: {
      simplify: 'Attaquant limité à un déplacement sans dribble (3 pas max).',
      complexify: 'Autoriser 2 dribbles pour feinter et obliger le défenseur à suivre les appuis.'
    },
    realizationCriteria: [
      'Centre de gravité bas et pieds écartés largeur d’épaules.',
      'Neutralisation frontale avant l’armé du bras.'
    ],
    successCriteria: [
      'Bloquer ou dévier 4 attaques sur 5 sans sanction disciplinaire.',
      'Forcer le tir au-delà des 9 m ou une passe en retrait.'
    ],
    differentiation: {
      beginner: 'Défense à touche deux mains sur les hanches sans blocage complet.',
      intermediate: 'Contrôle frontal actif avec bras levé pour gêner la trajectoire.',
      advanced: 'Orientation du porteur vers son bras faible (côté ligne de touche).'
    },
    commonErrors: [
      { error: 'Défenseur les jambes tendues qui se fait éliminer sur premier pas.', remediation: 'Toucher la ligne des 6 m de la main avant de sortir bas sur l’attaquant.' },
      { error: 'Taper sur le bras armé de côté.', remediation: 'Viser uniquement le buste face à soi et monter verticalement pour contrer.' }
    ],
    evaluationAndSafety: 'Arrêt immédiat si poussée dans le dos ou ceinturage haut ; inversion attaquant/défenseur à chaque passage.',
    diagram: {
      court: 'handball',
      caption: 'Deux couloirs parallèles de duel 1c1 devant la zone des 6 mètres',
      zones: [
        { x: 245, y: 18, w: 135, h: 78, label: 'Couloir 1', tone: 'blue' },
        { x: 245, y: 104, w: 135, h: 78, label: 'Couloir 2', tone: 'emerald' }
      ],
      actors: [
        { x: 255, y: 55, role: 'attacker', label: 'A1' },
        { x: 318, y: 55, role: 'defender', label: 'D1' },
        { x: 255, y: 145, role: 'attacker', label: 'A2' },
        { x: 318, y: 145, role: 'defender', label: 'D2' },
        { x: 370, y: 92, role: 'gk', label: 'G1' },
        { x: 370, y: 112, role: 'gk', label: 'G2' }
      ],
      arrows: [
        { x1: 263, y1: 55, x2: 308, y2: 55, type: 'dribble' },
        { x1: 318, y1: 55, x2: 304, y2: 55, type: 'run' },
        { x1: 263, y1: 145, x2: 308, y2: 145, type: 'dribble' },
        { x1: 318, y1: 145, x2: 304, y2: 145, type: 'run' }
      ]
    }
  },
  {
    id: 'hb-17',
    chapterId: 'handball',
    number: 17,
    theme: 'Défense & Gardien',
    title: 'Défense alignée 0-6 : glissement, flottement et entraide',
    objective: 'Fermer collectivement les intervalles face au ballon par coulissement synchrone.',
    goal: 'Maintenir un bloc hermétique devant les 6 m sans laisser de tir intérieur gratuit.',
    executionAndConditions:
      'Demi-terrain avec 4 défenseurs alignés aux 6 m (postes 1 à 4) face à 4 attaquants placés autour des 10 m avec 1 ballon et 1 gardien. Les attaquants font circuler la balle pour chercher une faille pendant 20 secondes ; les défenseurs montent sur le porteur puis reculent dès qu’il lâche.',
    instructions: [
      'Défenseur face au porteur : sortir aux 7 m bras hauts.',
      'Défenseurs voisins : resserrer vers l’axe (« flotter ») pour fermer l’intervalle.'
    ],
    variables: {
      simplify: 'Circulation lente imposée (passe uniquement après 2 secondes) sans tir lointain.',
      complexify: 'Ajouter un pivot dans le dos de la ligne ou un croisement arrière.'
    },
    realizationCriteria: [
      'Communication verbale permanente (« Je prends ! », « Ferme ! »).',
      'Alignement coordonné sans laisser de trou supérieur à une largeur de bras.'
    ],
    successCriteria: [
      'Repousser 3 attaques de 20 s sur 4 sans tir à 6 m.',
      'Sorties et replis synchronisés à chaque passe.'
    ],
    differentiation: {
      beginner: 'Travail 3 défenseurs vs 3 attaquants à vitesse modérée.',
      intermediate: '4 contre 4 avec autorisation de tir en suspension à 9 m.',
      advanced: '5 contre 5 incluant défense sur pivot et ailiers.'
    },
    commonErrors: [
      { error: 'Tous les défenseurs restent collés aux 6 m sans harceler le porteur.', remediation: 'Obliger le défenseur dans l’axe du ballon à toucher les 8 m.' },
      { error: 'Absence d’entraide quand un coéquipier est battu.', remediation: 'Valoriser la couverture mutuelle par un bonus défensif.' }
    ],
    evaluationAndSafety: 'Contrôler les sorties dans l’axe des genoux ; veiller au respect strict de la zone par les défenseurs.',
    diagram: {
      court: 'handball',
      caption: 'Défense 0-6 étagée : sortie sur porteur et coulissement des voisins',
      actors: [
        { x: 255, y: 38, role: 'attacker', label: 'A1' },
        { x: 230, y: 78, role: 'passer', label: 'A2' },
        { x: 230, y: 122, role: 'attacker', label: 'A3' },
        { x: 255, y: 162, role: 'attacker', label: 'A4' },
        { x: 325, y: 52, role: 'defender', label: 'D1' },
        { x: 300, y: 82, role: 'defender', label: 'D2' },
        { x: 325, y: 112, role: 'defender', label: 'D3' },
        { x: 332, y: 148, role: 'defender', label: 'D4' },
        { x: 370, y: 100, role: 'gk', label: 'G' }
      ],
      arrows: [
        { x1: 238, y1: 82, x2: 238, y2: 118, type: 'pass' },
        { x1: 300, y1: 82, x2: 324, y2: 86, type: 'run' },
        { x1: 325, y1: 112, x2: 298, y2: 116, type: 'run' }
      ]
    }
  },
  {
    id: 'hb-18',
    chapterId: 'handball',
    number: 18,
    theme: 'Défense & Gardien',
    title: 'Défense homme à homme haute et interception',
    objective: 'Anticiper les lignes de passe en défense stricte sur demi-terrain pour récupérer et contre-attaquer.',
    goal: 'Intercepter ou provoquer une perte de balle avant que l’attaque n’entre dans les 9 mètres.',
    executionAndConditions:
      'Terrain complet avec 4 attaquants vs 4 défenseurs actifs dès la ligne médiane + 2 gardiens (1 ballon). Les défenseurs adoptent un marquage strict tout en gardant un œil sur le porteur ; toute interception permet un sprint direct vers le but opposé.',
    instructions: [
      'Se placer en triangle défensif : voir à la fois son joueur direct et le ballon.',
      'Surveiller l’orientation du passeur pour couper la trajectoire au moment du lâcher.'
    ],
    variables: {
      simplify: 'Démarrer le marquage strict uniquement dans le demi-terrain défensif.',
      complexify: 'Défense tout terrain 5 contre 5 avec chronomètre d’attaque à 12 secondes.'
    },
    realizationCriteria: [
      'Posture dynamique sur demi-pointes, jamais les talons plantés.',
      'Pression sur le porteur dès qu’il arrête son dribble.'
    ],
    successCriteria: [
      'Récupérer au moins 3 ballons sur 6 possessions adverses.',
      'Zéro contre-attaque encaissée dans le dos pour prise de risque excessive.'
    ],
    differentiation: {
      beginner: 'Marquage strict à distance d’un bras sans interception agressive.',
      intermediate: 'Harceleur sur porteur + 3 intercepteurs dans les couloirs de passe.',
      advanced: 'Piège défensif orientant le porteur vers la touche pour fermer l’angle.'
    },
    commonErrors: [
      { error: 'Tourner le dos au ballon en fixant uniquement son adversaire.', remediation: 'Se placer de trois-quarts, main vers le porteur.' },
      { error: 'Se jeter dans le vide sur feinte de passe.', remediation: 'Attendre que la balle quitte la main du passeur avant d’intervenir.' }
    ],
    evaluationAndSafety: 'Éviter les chocs frontaux lors des interceptions ; rotation toutes les 3 minutes.',
    diagram: {
      court: 'handball',
      caption: 'Défense haute avec marquage strict et lecture d’interception au centre',
      actors: [
        { x: 185, y: 100, role: 'passer', label: 'A1' },
        { x: 225, y: 46, role: 'attacker', label: 'A2' },
        { x: 235, y: 154, role: 'attacker', label: 'A3' },
        { x: 215, y: 100, role: 'defender', label: 'D1' },
        { x: 248, y: 66, role: 'defender', label: 'D2' },
        { x: 256, y: 136, role: 'defender', label: 'D3' },
        { x: 368, y: 100, role: 'gk', label: 'G' }
      ],
      arrows: [
        { x1: 193, y1: 94, x2: 222, y2: 56, type: 'pass' },
        { x1: 248, y1: 66, x2: 215, y2: 72, type: 'run' },
        { x1: 215, y1: 72, x2: 65, y2: 96, type: 'shot' }
      ]
    }
  },
  {
    id: 'hb-19',
    chapterId: 'handball',
    number: 19,
    theme: 'Défense & Gardien',
    title: 'Parades de gardien : placement en arc et relance éclair',
    objective: 'Optimiser le placement sur l’arc des 6 m, la parade segmentaire et l’enchaînement vers la contre-attaque.',
    goal: 'Arrêter 40 % des tirs cadrés et relancer en moins de 2 secondes sur un coureur lancé.',
    executionAndConditions:
      'Demi-terrain avec 1 gardien dans la cage officielle, 4 tireurs postés à 9 m (aile gauche, arrière gauche, centre, arrière droit) avec chacun 2 ballons et 2 coureurs en attente sur les touches. Après chaque parade ou but, le gardien récupère immédiatement et relance vers l’aile opposée.',
    instructions: [
      'Se déplacer par petits pas chassés le long du demi-cercle de 1 m devant la ligne de but.',
      'Garder les yeux sur la balle jusqu’au contact (bras hauts, jambes écartées dynamiques) sans fermer les yeux.'
    ],
    variables: {
      simplify: 'Tirs uniquement en appui à 9 m en annonçant la zone.',
      complexify: 'Enchaîner deux tirs rapides (9 m puis tir d’ailier) avant la relance longue.'
    },
    realizationCriteria: [
      'Placement toujours bisecteur de l’angle formé par le ballon et les deux poteaux.',
      'Relance tendue au-dessus de l’épaule dans la course du partenaire.'
    ],
    successCriteria: [
      'Aucune rotation de dos face au tireur.',
      'Relance précise en moins de 2 secondes après l’arrêt.'
    ],
    differentiation: {
      beginner: 'Ballons en mousse ou tirs modérés pour construire la confiance sans peur.',
      intermediate: 'Alternance parades hautes/basses et relance à 15 m.',
      advanced: 'Sortie sur tir de l’ailier en réduisant l’angle suivi de relance à 25 m.'
    },
    commonErrors: [
      { error: 'Gardien collé sur sa ligne de but.', remediation: 'Tracer une corde à 80 cm devant la ligne comme repère de placement.' },
      { error: 'Saut prématuré avant que le ballon ne parte.', remediation: 'Rester ancré en équilibre jusqu’au lâcher du bras tireur.' }
    ],
    evaluationAndSafety: 'Strictement interdit de tirer au visage du gardien (sanction immédiate) ; changer de gardien tous les 8 tirs.',
    diagram: {
      court: 'handball',
      caption: 'Déplacement en arc du gardien face aux 4 postes de tir + relance rapide',
      actors: [
        { x: 366, y: 100, role: 'gk', label: 'G' },
        { x: 344, y: 34, role: 'attacker', label: 'T1' },
        { x: 280, y: 66, role: 'attacker', label: 'T2' },
        { x: 266, y: 100, role: 'attacker', label: 'T3' },
        { x: 280, y: 134, role: 'attacker', label: 'T4' },
        { x: 205, y: 162, role: 'passer', label: 'R1' }
      ],
      arrows: [
        { x1: 286, y1: 68, x2: 362, y2: 94, type: 'shot' },
        { x1: 362, y1: 104, x2: 212, y2: 158, type: 'pass' },
        { x1: 205, y1: 162, x2: 110, y2: 150, type: 'run' }
      ]
    }
  },
  {
    id: 'hb-20',
    chapterId: 'handball',
    number: 20,
    theme: 'Défense & Gardien',
    title: 'Transition repli défensif et match de référence 6c6',
    objective: 'Basculer instantanément du statut d’attaquant à celui de défenseur organisé dès la perte de balle.',
    goal: 'Empêcher les buts faciles sur contre-attaque et stabiliser la défense 0-6.',
    executionAndConditions:
      'Terrain complet (40 × 20 m) avec deux équipes de 6 joueurs + 1 équipe de 6 observateurs/arbitres en bord de terrain (1 ballon). Dès que l’attaque tire ou perd la balle, deux plots de repli dans l’axe central doivent être franchis avant d’aller défendre aux 6 m.',
    instructions: [
      'Au tir ou à la perte de balle, sprinter immédiatement dans l’axe central pour protéger les 6 m.',
      'Annoncer à voix haute les attaquants libres pour reformer la ligne défensive.'
    ],
    variables: {
      simplify: 'Droit au repli avec obligation pour le gardien de relancer après 2 secondes.',
      complexify: 'Tout but marqué en moins de 6 secondes sur contre-attaque vaut 2 points.'
    },
    realizationCriteria: [
      'Course de repli tête tournée vers le porteur adverse pour contrôler l’axe.',
      'Reconstitution rapide des postes 1 à 5 devant la zone.'
    ],
    successCriteria: [
      'Moins de 2 buts encaissés sur contre-attaque par mi-temps de 6 minutes.',
      'Conformité réglementaire et respect des zones.'
    ],
    differentiation: {
      beginner: 'Match 5c5 avec arbitrage pédagogique guidé.',
      intermediate: 'Match 6c6 à temps complet avec comptage des transitions réussies.',
      advanced: 'Alternance défense 0-6 et défense 1-5 selon le score.'
    },
    commonErrors: [
      { error: 'Attaquants qui restent observer leur tir pendant que l’adversaire part.', remediation: 'Imposer un sprint de repli immédiat dès que le ballon quitte la main.' },
      { error: 'Défenseurs regroupés du même côté.', remediation: 'Assigner un couloir de repli prioritaire à chaque poste.' }
    ],
    evaluationAndSafety: 'Utilisation de la grille d’observation 1 ligne et gestion de l’arbitrage élève en binôme.',
    diagram: {
      court: 'handball',
      caption: 'Transition attaque-défense sur tout terrain : repli axial rapide vs relance',
      actors: [
        { x: 368, y: 100, role: 'gk', label: 'G2' },
        { x: 325, y: 80, role: 'attacker', label: 'A1' },
        { x: 295, y: 130, role: 'attacker', label: 'A2' },
        { x: 250, y: 100, role: 'defender', label: 'D1' },
        { x: 215, y: 60, role: 'defender', label: 'D2' },
        { x: 120, y: 145, role: 'passer', label: 'CA' },
        { x: 32, y: 100, role: 'gk', label: 'G1' }
      ],
      arrows: [
        { x1: 360, y1: 106, x2: 128, y2: 142, type: 'pass' },
        { x1: 325, y1: 80, x2: 140, y2: 96, type: 'run' },
        { x1: 295, y1: 130, x2: 155, y2: 125, type: 'run' },
        { x1: 120, y1: 145, x2: 44, y2: 106, type: 'dribble' }
      ]
    }
  }
];

export const BASKETBALL_SITUATIONS: SituationSheet[] = [
  {
    id: 'bb-01',
    chapterId: 'basketball',
    number: 1,
    theme: 'Dribble & Protection',
    title: 'Dribble tête levée avec lecture de signaux',
    objective: 'Dissocier le contrôle manuel du ballon de la prise d’information visuelle.',
    goal: 'Maintenir un dribble actif pendant 45 secondes tout en énonçant les chiffres ou couleurs montrés.',
    executionAndConditions:
      'Demi-terrain de 14 × 15 m accueillant 12 à 15 élèves équipés chacun d’un ballon et de 4 cônes colorés aux angles ; un observateur ou l’enseignant lève des doigts ou change la couleur de cône pendant que les joueurs se déplacent librement en évitant toute collision.',
    instructions: [
      'Pousser la balle du bout des doigts (jamais avec la paume) à hauteur de hanche.',
      'Garder le menton haut pour lire les signaux et éviter les partenaires.'
    ],
    variables: {
      simplify: 'Dribble sur place puis en marche rapide avec main forte uniquement.',
      complexify: 'Imposer changement de main devant ou entre les jambes à chaque coup de sifflet.'
    },
    realizationCriteria: [
      'Souplesse du poignet absorbant le rebond sans baisser la tête.',
      'Position basse des appuis pour changer de direction instantanément.'
    ],
    successCriteria: [
      'Annoncer correctement 100 % des signaux visuels sans perdre le ballon.',
      'Aucun heurt ni arrêt involontaire du dribble.'
    ],
    differentiation: {
      beginner: 'Dribble main dominante en vitesse modérée.',
      intermediate: 'Alternance main droite / main gauche toutes les 5 secondes.',
      advanced: 'Dribble avec balle de tennis lancée-rattrapée de la main libre.'
    },
    commonErrors: [
      { error: 'Regarder la balle au moindre changement de rythme.', remediation: 'Utiliser des lunettes cache-bas ou imposer la lecture continue des doigts levés.' },
      { error: 'Claquer la balle avec la paume.', remediation: 'Travailler des séries basses à hauteur de cheville uniquement avec la pulpe.' }
    ],
    evaluationAndSafety: 'Espacer les joueurs sur la totalité du demi-terrain ; stopper immédiatement si un ballon roule.',
    diagram: {
      court: 'basketball',
      caption: 'Évolution libre en dribble tête levée avec lecture visuelle sur demi-terrain',
      actors: [
        { x: 60, y: 45, role: 'attacker', label: '1' },
        { x: 130, y: 140, role: 'attacker', label: '2' },
        { x: 160, y: 65, role: 'attacker', label: '3' },
        { x: 95, y: 100, role: 'attacker', label: '4' },
        { x: 190, y: 100, role: 'coach', label: 'C' }
      ],
      arrows: [
        { x1: 60, y1: 45, x2: 118, y2: 75, type: 'dribble' },
        { x1: 130, y1: 140, x2: 88, y2: 120, type: 'dribble' },
        { x1: 160, y1: 65, x2: 148, y2: 125, type: 'dribble' }
      ]
    }
  },
  {
    id: 'bb-02',
    chapterId: 'basketball',
    number: 2,
    theme: 'Dribble & Protection',
    title: 'Slalom explosif et changements de main protégés',
    objective: 'Enchaîner vitesse de course et changement de main devant un obstacle.',
    goal: 'Franchir la ligne de plots sans toucher un cône ni commettre de reprise de dribble.',
    executionAndConditions:
      'Terrain complet équipé de 2 couloirs parallèles comportant 5 plots espacés de 3,5 m chacun, 2 colonnes de 6 joueurs avec 3 ballons par colonne. Départ dès que le précédent franchit le troisième plot ; arrivée conclue par un tir ou une passe vers l’arrière.',
    instructions: [
      'Changer de main à distance d’un bras devant le plot (crossover bas, main libre en bouclier).',
      'Accélérer brusquement après chaque contournement.'
    ],
    variables: {
      simplify: 'Espacer les plots à 5 m et autoriser le changement de main libre.',
      complexify: 'Remplacer 2 plots par des défenseurs semi-actifs qui tendent un bras.'
    },
    realizationCriteria: [
      'Dribble court côté extérieur du plot pour protéger la balle.',
      'Changement net de rythme entre la feinte lente et l’accélération.'
    ],
    successCriteria: [
      'Boucler le slalom en moins de 7 secondes sans perte de balle.',
      'Respect des changements de main gauche/droite à chaque plot.'
    ],
    differentiation: {
      beginner: 'Changement de main frontal en ralentissant devant chaque plot.',
      intermediate: 'Crossover bas + main protectrice et accélération sur 3 appuis.',
      advanced: 'Alterner passage dans le dos, entre les jambes et reverse pivot.'
    },
    commonErrors: [
      { error: 'Passer la main sous le ballon (porter de balle).', remediation: 'Garder la paume au-dessus de l’équateur du ballon lors du changement.' },
      { error: 'Contournement trop large éloigné du plot.', remediation: 'Effleurer presque l’épaule contre le plot virtuel.' }
    ],
    evaluationAndSafety: 'Retour obligatoire par les couloirs extérieurs hors piste de slalom ; zéro ballon abandonné sur le parquet.',
    diagram: {
      court: 'basketball',
      caption: 'Double couloir de slalom avec changements de main protégés et finition',
      actors: [
        { x: 45, y: 55, role: 'attacker', label: 'A1' },
        { x: 100, y: 45, role: 'cone' },
        { x: 160, y: 65, role: 'cone' },
        { x: 220, y: 45, role: 'cone' },
        { x: 280, y: 65, role: 'cone' },
        { x: 45, y: 145, role: 'attacker', label: 'A2' },
        { x: 100, y: 135, role: 'cone' },
        { x: 160, y: 155, role: 'cone' },
        { x: 220, y: 135, role: 'cone' },
        { x: 280, y: 155, role: 'cone' }
      ],
      arrows: [
        { x1: 52, y1: 55, x2: 100, y2: 65, type: 'dribble' },
        { x1: 100, y1: 65, x2: 160, y2: 45, type: 'dribble' },
        { x1: 160, y1: 45, x2: 220, y2: 65, type: 'dribble' },
        { x1: 220, y1: 65, x2: 280, y2: 45, type: 'dribble' },
        { x1: 280, y1: 45, x2: 364, y2: 96, type: 'shot' }
      ]
    }
  },
  {
    id: 'bb-03',
    chapterId: 'basketball',
    number: 3,
    theme: 'Dribble & Protection',
    title: 'Le roi du carré : protection sous pression',
    objective: 'Protéger son dribble avec le corps, le bras libre et des appuis bas dans un espace restreint.',
    goal: 'Conserver son ballon pendant 30 secondes dans le cercle tout en chassant celui des adversaires.',
    executionAndConditions:
      'Deux zones de 7 × 7 m (raquette ou cercle central élargi), 6 à 8 joueurs chacun muni d’un ballon. Chacun dribble en continu et tente de toucher ou sortir le ballon d’un camarade hors de la zone sans cesser de dribbler soi-même ; tout joueur éliminé réalise 5 dribbles rapides autour du carré avant de rentrer.',
    instructions: [
      'Placer son corps entre le ballon et l’adversaire le plus proche.',
      'Dribbler bas au niveau du genou avec la main éloignée du danger.'
    ],
    variables: {
      simplify: 'Agrandir le carré à 10 × 10 m et limiter à 5 joueurs par carré.',
      complexify: 'Réduire progressivement le carré à l’intérieur de la raquette (5,8 × 4,9 m).'
    },
    realizationCriteria: [
      'Épaule et hanche interposées en écran entre l’adversaire et le ballon.',
      'Utilisation du bras non dribbleur en protection souple (sans pousser).'
    ],
    successCriteria: [
      'Rester dans les 3 derniers survivants sur 3 manches consécutives.',
      'Zéro reprise de dribble ou double dribble.'
    ],
    differentiation: {
      beginner: 'Dribble main libre au choix dans une zone ample.',
      intermediate: 'Imposer la main faible pendant 15 secondes.',
      advanced: 'Deux chasseurs sans ballon dédiés uniquement à l’interception.'
    },
    commonErrors: [
      { error: 'Dribbler trop haut devant son nombril.', remediation: 'Fléchir les hanches et garder le rebond sous le niveau de la hanche.' },
      { error: 'Tourner le dos sans surveiller le jeu.', remediation: 'Se mettre de profil pour garder l’œil sur la zone.' }
    ],
    evaluationAndSafety: 'Interdiction formelle de frapper les bras ou de pousser ; toucher uniquement le ballon.',
    diagram: {
      court: 'basketball',
      caption: 'Jeu de protection du dribble dans la raquette et cercle central',
      zones: [
        { x: 155, y: 55, w: 90, h: 90, label: 'Zone Protection', tone: 'amber' }
      ],
      actors: [
        { x: 175, y: 78, role: 'attacker', label: '1' },
        { x: 222, y: 76, role: 'attacker', label: '2' },
        { x: 178, y: 124, role: 'attacker', label: '3' },
        { x: 222, y: 122, role: 'attacker', label: '4' },
        { x: 200, y: 100, role: 'defender', label: '5' }
      ],
      arrows: [
        { x1: 175, y1: 78, x2: 168, y2: 108, type: 'dribble' },
        { x1: 200, y1: 100, x2: 218, y2: 80, type: 'dribble' },
        { x1: 222, y1: 122, x2: 196, y2: 132, type: 'dribble' }
      ]
    }
  },
  {
    id: 'bb-04',
    chapterId: 'basketball',
    number: 4,
    theme: 'Dribble & Protection',
    title: 'Duel d’attaque 1 contre 1 depuis la ligne des 3 points',
    objective: 'Déclencher le premier pas d’attaque depuis la position de triple menace et gagner le panier.',
    goal: 'Dépasser le défenseur sur le premier appui ou créer de l’espace pour le tir.',
    executionAndConditions:
      'Demi-terrain avec 1 attaquant en tête de raquette ou à 45°, 1 défenseur à 1 m devant lui et une file de partenaires derrière la ligne de fond (2 ballons par panier). L’attaquant choisit départ croisé ou direct, limité à maximum 3 dribbles pour conclure au panier.',
    instructions: [
      'Recevoir fléchi en position de triple menace (prêt à tirer, passer ou partir).',
      'Attaquer l’épaule du défenseur en posant la balle loin devant sur le premier pas.'
    ],
    variables: {
      simplify: 'Défenseur tient les mains dans le dos sur les 2 premiers mètres.',
      complexify: 'Limiter l’attaquant à 2 dribbles maximum et 6 secondes pour tirer.'
    },
    realizationCriteria: [
      'Pied d’appui maintenu tant que le ballon n’est pas lâché au sol (pas de marcher).',
      'Premier dribble poussé devant soi pour prendre l’avantage d’épaule.'
    ],
    successCriteria: [
      'Aucun marcher au démarrage sur 5 duels.',
      'Obtenir un tir ouvert dans la raquette 3 fois sur 5.'
    ],
    differentiation: {
      beginner: 'Départ sur passe simple de l’observateur vers le joueur.',
      intermediate: 'Feinte de tir ou jab-step avant de driver main forte ou faible.',
      advanced: 'Si la voie est coupée, arrêt simultané et tir en suspension ou step-back.'
    },
    commonErrors: [
      { error: 'Lever le pied de pivot avant que le ballon ne touche le sol (marcher).', remediation: 'Compter à voix haute « balle au sol avant pied ».' },
      { error: 'Dribble inutile sur place devant le défenseur.', remediation: 'Interdire tout dribble latéral : le premier dribble doit avancer vers le cercle.' }
    ],
    evaluationAndSafety: 'Le joueur suivant attend hors terrain que la possession et le rebond soient terminés.',
    diagram: {
      court: 'basketball',
      caption: 'Duel 1c1 en 3 dribbles max depuis la ligne à 3 points vers le cercle',
      actors: [
        { x: 298, y: 100, role: 'attacker', label: 'A1' },
        { x: 318, y: 100, role: 'defender', label: 'D1' },
        { x: 370, y: 100, role: 'target', label: 'Panier' }
      ],
      arrows: [
        { x1: 304, y1: 104, x2: 344, y2: 126, type: 'dribble' },
        { x1: 344, y1: 126, x2: 368, y2: 102, type: 'shot' }
      ]
    }
  },
  {
    id: 'bb-05',
    chapterId: 'basketball',
    number: 5,
    theme: 'Dribble & Protection',
    title: 'Jeu de transition sans dribble en 2 passes ou 1 dribble',
    objective: 'Savoir utiliser le dribble uniquement pour progresser vite ou éliminer, jamais par automatisme.',
    goal: 'Remonter les 28 m et conclure avec un maximum de 3 dribbles collectifs.',
    executionAndConditions:
      'Terrain complet en 3 contre 3 avec 2 équipes sur le terrain et 1 équipe en attente (1 ballon). Le dribble est autorisé uniquement pour sortir de la pression ou attaquer directement le panier (max 2 dribbles par possession individuelle).',
    instructions: [
      'Lever la tête immédiatement après la réception pour chercher le partenaire en avant.',
      'N’utiliser le dribble que si aucun coéquipier n’est démarqué ou pour pénétrer.'
    ],
    variables: {
      simplify: 'Droit à 4 dribbles par joueur mais bonus +1 point si panier sans dribble.',
      complexify: 'Un seul dribble autorisé par possession d’équipe.'
    },
    realizationCriteria: [
      'Position triple menace conservée dès la réception.',
      'Avancée rapide dans les couloirs extérieurs dès le rebond.'
    ],
    successCriteria: [
      'Moins de 2 pertes de balle sur la montée de terrain.',
      'Tirs pris dans la raquette après relance rapide.'
    ],
    differentiation: {
      beginner: 'Autoriser le dribble dans sa moitié défensive uniquement.',
      intermediate: 'Règle des 2 dribbles max sur tout le terrain.',
      advanced: 'Match continu en 4c4 avec chronomètre 14 secondes par attaque.'
    },
    commonErrors: [
      { error: 'Dribbler automatiquement à la réception avant même de regarder.', remediation: 'Imposer 1 seconde d’arrêt visuel (« triple menace ») à chaque réception.' },
      { error: 'Rester bloqué après avoir consommé ses dribbles.', remediation: 'Pivoter et offrir des angles d’appui avec des coéquipiers mobiles.' }
    ],
    evaluationAndSafety: 'Arbitrage des marchers et reprises de dribble confié à l’équipe en attente.',
    diagram: {
      court: 'basketball',
      caption: 'Transition 3c3 tout terrain en économie de dribble',
      actors: [
        { x: 52, y: 100, role: 'passer', label: 'A1' },
        { x: 145, y: 40, role: 'attacker', label: 'A2' },
        { x: 175, y: 155, role: 'attacker', label: 'A3' },
        { x: 245, y: 82, role: 'defender', label: 'D1' },
        { x: 270, y: 122, role: 'defender', label: 'D2' },
        { x: 310, y: 100, role: 'defender', label: 'D3' }
      ],
      arrows: [
        { x1: 60, y1: 96, x2: 145, y2: 44, type: 'pass' },
        { x1: 150, y1: 44, x2: 265, y2: 72, type: 'dribble' },
        { x1: 268, y1: 74, x2: 332, y2: 132, type: 'pass' },
        { x1: 175, y1: 155, x2: 335, y2: 132, type: 'run' },
        { x1: 335, y1: 132, x2: 368, y2: 102, type: 'shot' }
      ]
    }
  },
  {
    id: 'bb-06',
    chapterId: 'basketball',
    number: 6,
    theme: 'Passe & Jeu sans ballon',
    title: 'Passes poitrine et à terre sur pivot défendu',
    objective: 'Sécuriser la passe sous pression par le choix de trajectoire et le jeu de pivot.',
    goal: 'Réussir 10 passes propres d’affilée devant un défenseur actif sans interception.',
    executionAndConditions:
      'Demi-terrain divisé en 4 ateliers de 3 joueurs chacun avec 1 ballon et 2 plots distants de 4 m. Deux passeurs se font face tandis que le troisième joueur harcèle le porteur bras écartés pendant 3 secondes pour l’obliger à pivoter et passer à terre ou au-dessus.',
    instructions: [
      'Protéger le ballon en effectuant un grand pas de côté sur son pied de pivot.',
      'Viser le sol aux deux tiers de la distance si le défenseur garde les bras hauts.'
    ],
    variables: {
      simplify: 'Défenseur immobile ne bougeant que les bras.',
      complexify: 'Défenseur suit les pivots du porteur en exerçant une pression active sur 5 secondes.'
    },
    realizationCriteria: [
      'Extension symétrique des deux pouces vers l’extérieur et vers le bas.',
      'Réceptionneurs toujours mobiles d’un pas pour ouvrir la ligne de passe.'
    ],
    successCriteria: [
      '9 passes réussies sur 10 sans contact ni déviation.',
      'Zéro marcher lors des pivots.'
    ],
    differentiation: {
      beginner: 'Passe à deux mains à distance courte avec défenseur passif.',
      intermediate: 'Alternance passe directe et passe à terre selon la garde du défenseur.',
      advanced: 'Feinte de passe haute puis passe rapide à terre sous le bras.'
    },
    commonErrors: [
      { error: 'Passer à travers le buste du défenseur.', remediation: 'Utiliser un pas d’ouverture latéral pour sortir du cylindre adverse.' },
      { error: 'Rebond trop proche de soi donnant une balle molle.', remediation: 'Placer un cerceau au sol aux 2/3 de la trajectoire comme cible de rebond.' }
    ],
    evaluationAndSafety: 'Distance minimale de 3 m entre trios ; rotation des rôles toutes les 5 passes.',
    diagram: {
      court: 'basketball',
      caption: 'Atelier passe sous pression : pivot d’ouverture et choix passe haute/terre',
      actors: [
        { x: 85, y: 65, role: 'passer', label: 'P1' },
        { x: 102, y: 65, role: 'defender', label: 'D1' },
        { x: 165, y: 65, role: 'attacker', label: 'P2' },
        { x: 85, y: 140, role: 'passer', label: 'P3' },
        { x: 102, y: 140, role: 'defender', label: 'D2' },
        { x: 165, y: 140, role: 'attacker', label: 'P4' }
      ],
      arrows: [
        { x1: 88, y1: 65, x2: 88, y2: 48, type: 'run' },
        { x1: 90, y1: 48, x2: 160, y2: 65, type: 'pass' },
        { x1: 88, y1: 140, x2: 88, y2: 158, type: 'run' },
        { x1: 90, y1: 158, x2: 160, y2: 140, type: 'pass' }
      ]
    }
  },
  {
    id: 'bb-07',
    chapterId: 'basketball',
    number: 7,
    theme: 'Passe & Jeu sans ballon',
    title: 'Give and Go (Passe-et-va) sur aile à 45°',
    objective: 'Enchaîner passe vers l’aile et coupe explosive vers le panier pour recevoir en course.',
    goal: 'Convertir 4 coupes sur 5 par un double pas ou un tir proche du cercle.',
    executionAndConditions:
      'Demi-terrain avec 1 passeur en tête de raquette, 1 relais fixe à 45° et une file à l’opposé (3 ballons). L’attaquant passe au relais à 45°, feinte à l’opposé puis coupe devant le défenseur vers le cercle pour recevoir la passe de retour et finir.',
    instructions: [
      'Ne jamais rester statique après avoir passé : regarder son défenseur et couper vite.',
      'Relais à 45° : anticiper la coupe par une passe sèche en avant du coureur.'
    ],
    variables: {
      simplify: 'Travail sans défenseur avec plot symbolique à contourner.',
      complexify: 'Défenseur actif en poste 1 qui tente de suivre ou de couper la ligne de passe.'
    },
    realizationCriteria: [
      'Forte accélération dès le pied posé devant le plot ou le défenseur.',
      'Mains offertes côté panier pour faciliter la passe dans la course.'
    ],
    successCriteria: [
      'Réception en mouvement à l’intérieur de la ligne des 3 points.',
      'Finition sans arrêt brutal ni marcher.'
    ],
    differentiation: {
      beginner: 'Passe retour à l’arrêt si besoin puis finition en 2 appuis.',
      intermediate: 'Give-and-go complet avec lay-up sans dribble.',
      advanced: 'Si le défenseur coupe l’axe, back-door (coupe dans le dos) le long de la ligne de fond.'
    },
    commonErrors: [
      { error: 'Couper mollement au petit trot.', remediation: 'Exiger un pas en retrait puis un sprint plein axe.' },
      { error: 'Relais qui garde la balle trop longtemps.', remediation: 'Relais obligé de passer en moins de 1,5 seconde.' }
    ],
    evaluationAndSafety: 'Le tireur récupère son propre rebond et change de poste (tête → aile → fin de file).',
    diagram: {
      court: 'basketball',
      caption: 'Passe-et-va (Give and Go) entre tête de raquette et poste à 45°',
      actors: [
        { x: 278, y: 100, role: 'attacker', label: 'A1' },
        { x: 300, y: 95, role: 'defender', label: 'D1' },
        { x: 324, y: 40, role: 'passer', label: 'R' },
        { x: 370, y: 100, role: 'target', label: 'Cercle' }
      ],
      arrows: [
        { x1: 284, y1: 94, x2: 320, y2: 48, type: 'pass' },
        { x1: 282, y1: 104, x2: 332, y2: 88, type: 'run' },
        { x1: 324, y1: 48, x2: 344, y2: 92, type: 'pass' },
        { x1: 344, y1: 92, x2: 368, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'bb-08',
    chapterId: 'basketball',
    number: 8,
    theme: 'Passe & Jeu sans ballon',
    title: 'Démarquage en V à l’aile contre défenseur collé',
    objective: 'Se libérer d’un marquage serré pour recevoir la balle en sécurité à l’extérieur de l’arc.',
    goal: 'Obtenir 4 réceptions propres derrière la ligne à 3 points en utilisant le contact d’appel.',
    executionAndConditions:
      'Demi-terrain avec 1 meneur en tête de raquette, 2 ailiers à 45° marqués par 2 défenseurs serrés et 1 file d’attente (2 ballons). L’ailier marche vers le panier jusqu’à toucher la zone, bloque un appui intérieur puis ressort explosivement vers la balle.',
    instructions: [
      'Conduire son défenseur vers le bas de la raquette puis pousser sur le pied intérieur pour ressortir.',
      'Présenter la main extérieure en cible dès la sortie de la ligne à 3 points.'
    ],
    variables: {
      simplify: 'Défenseur limité à suivre à demi-vitesse.',
      complexify: 'Autoriser le back-door vers le cercle si le défenseur ferme totalement la passe extérieure.'
    },
    realizationCriteria: [
      'Changement de vitesse net entre l’entrée dans la raquette et la sortie vers l’aile.',
      'Réception sur un pied puis arrêt simultané face au cercle.'
    ],
    successCriteria: [
      'Sortir de l’influence défensive avec au moins 1,5 m d’avance.',
      'Enchaîner directement par une position de triple menace.'
    ],
    differentiation: {
      beginner: 'Plots au sol indiquant le sommet du V dans la raquette.',
      intermediate: 'Lecture du défenseur : sortie extérieure ou coupe back-door.',
      advanced: 'Enchaîner réception + tir ou attaque immédiate du panier en 1 contre 1.'
    },
    commonErrors: [
      { error: 'Faire le V sans rentrer assez profondément.', remediation: 'Obliger à poser un pied à l’intérieur de la raquette avant de ressortir.' },
      { error: 'Recevoir dos au panier sans voir son défenseur.', remediation: 'Pivoter face au cercle dès que la balle touche les mains.' }
    ],
    evaluationAndSafety: 'Alternance côté gauche et côté droit pour éviter les croisements sous l’anneau.',
    diagram: {
      court: 'basketball',
      caption: 'Démarquage en V des deux ailiers avec option passe extérieure ou back-door',
      actors: [
        { x: 265, y: 100, role: 'passer', label: 'M' },
        { x: 325, y: 40, role: 'attacker', label: 'A1' },
        { x: 315, y: 58, role: 'defender', label: 'D1' },
        { x: 325, y: 160, role: 'attacker', label: 'A2' },
        { x: 315, y: 142, role: 'defender', label: 'D2' }
      ],
      arrows: [
        { x1: 325, y1: 40, x2: 336, y2: 75, type: 'run' },
        { x1: 336, y1: 75, x2: 304, y2: 36, type: 'run' },
        { x1: 272, y1: 94, x2: 304, y2: 40, type: 'pass' }
      ]
    }
  },
  {
    id: 'bb-09',
    chapterId: 'basketball',
    number: 9,
    theme: 'Passe & Jeu sans ballon',
    title: 'Jeu à 3 en passe-et-remplace sans dribble',
    objective: 'Maintenir une géométrie offensive en triangle avec permutation continue des postes.',
    goal: 'Construire un tir proche du cercle en enchaînant 5 passes et replacements coordonnés.',
    executionAndConditions:
      'Demi-terrain avec 3 attaquants (1 meneur + 2 ailiers) contre 2 puis 3 défenseurs (1 ballon). Règle d’or : après chaque passe, l’attaquant coupe vers le panier ; s’il n’est pas servi, il ressort côté opposé pendant que l’autre ailier monte remplacer en tête de raquette.',
    instructions: [
      'Ne jamais rester deux joueurs au même poste : dès qu’une place se libère, l’occuper.',
      'Chercher la passe dans le timing de la coupe avant de renverser.'
    ],
    variables: {
      simplify: 'Contre 2 défenseurs passifs sans interruption du jeu.',
      complexify: '3 défenseurs actifs en marquage individuel strict.'
    },
    realizationCriteria: [
      'Écartement constant des 3 joueurs au-delà de l’arc.',
      'Coupes tranchantes passant sous le panier avant de ressortir.'
    ],
    successCriteria: [
      'Fluidité des rotations sur 20 secondes sans erreur de placement.',
      'Au moins 2 opportunités de passe intérieure créées.'
    ],
    differentiation: {
      beginner: 'Parcours fléché au sol par des plots sur les 3 sommets.',
      intermediate: 'Rotation libre à 3 avec option d’attaque en 1 dribble sur décalage.',
      advanced: 'Intégration d’un 4e joueur (pivot en poste bas).'
    },
    commonErrors: [
      { error: 'Oublier de remonter en tête après le départ du meneur.', remediation: 'Désigner un chef d’orchestre qui annonce « Monte ! » à la coupe.' },
      { error: 'Attaquants immobiles qui regardent la balle.', remediation: 'Limiter la conservation individuelle à 2 secondes maximum.' }
    ],
    evaluationAndSafety: 'Changement de trio toutes les 2 attaques ; arbitre élève vérifiant les 3 secondes raquette.',
    diagram: {
      court: 'basketball',
      caption: 'Mouvement perpétuel passe-et-coupe-et-remplace à 3 sur demi-terrain',
      actors: [
        { x: 268, y: 100, role: 'passer', label: '1' },
        { x: 325, y: 36, role: 'attacker', label: '2' },
        { x: 325, y: 164, role: 'attacker', label: '3' },
        { x: 318, y: 80, role: 'defender', label: 'D1' },
        { x: 318, y: 120, role: 'defender', label: 'D2' }
      ],
      arrows: [
        { x1: 274, y1: 94, x2: 320, y2: 42, type: 'pass' },
        { x1: 270, y1: 104, x2: 350, y2: 112, type: 'run' },
        { x1: 350, y1: 112, x2: 326, y2: 160, type: 'run' },
        { x1: 325, y1: 164, x2: 268, y2: 106, type: 'run' }
      ]
    }
  },
  {
    id: 'bb-10',
    chapterId: 'basketball',
    number: 10,
    theme: 'Passe & Jeu sans ballon',
    title: 'Match 4 contre 4 à bonus de jeu sans ballon',
    objective: 'Transférer les coupes et démarquages en match compétitif.',
    goal: 'Marquer davantage de paniers après coupe ou écran que sur exploit individuel en dribble.',
    executionAndConditions:
      'Terrain complet (28 × 15 m) ou 2 demi-terrains en 4 contre 4 avec 1 ballon par terrain et 2 équipes tournantes. Un panier marqué directement après passe sur coupe vaut 3 points au lieu de 2 ; une passe interceptée redonne possession immédiate.',
    instructions: [
      'Aérer le jeu : occuper les deux coins, la tête de raquette et le poste opposé.',
      'Couper vers le panier dès que le porteur fixe son défenseur.'
    ],
    variables: {
      simplify: 'Droit de jouer sans chronomètre de possession.',
      complexify: 'Interdire plus de 3 dribbles consécutifs par joueur.'
    },
    realizationCriteria: [
      'Utilisation fréquente des passes à terre et des renversements.',
      'Repli équilibré pour éviter les contre-attaques adverses.'
    ],
    successCriteria: [
      'Au moins 50 % des points inscrits suite à une passe décisive.',
      'Espace raquette libéré en permanence lorsque la balle est en périphérie.'
    ],
    differentiation: {
      beginner: '4c4 avec défense flottante autorisée dans la raquette.',
      intermediate: '4c4 homme à homme avec bonus coupe.',
      advanced: 'Intégration de l’écran porteur (pick and roll) en jeu libre.'
    },
    commonErrors: [
      { error: 'Tous les joueurs dans la raquette bloquant les espaces.', remediation: 'Interdire de stationner plus de 2 secondes dans la raquette sans ballon.' },
      { error: 'Tirs précipités de loin dès la première passe.', remediation: 'Exiger 3 passes minimum avant de pouvoir tirer.' }
    ],
    evaluationAndSafety: 'Matchs de 5 minutes arbitrés par 2 élèves sur grille 1 ligne.',
    diagram: {
      court: 'basketball',
      caption: 'Organisation espacée 4c4 (4 extérieurs) favorisant les coupes et pénétrations',
      actors: [
        { x: 265, y: 100, role: 'passer', label: 'A1' },
        { x: 318, y: 38, role: 'attacker', label: 'A2' },
        { x: 368, y: 24, role: 'attacker', label: 'A3' },
        { x: 332, y: 158, role: 'attacker', label: 'A4' },
        { x: 295, y: 95, role: 'defender', label: 'D1' },
        { x: 325, y: 58, role: 'defender', label: 'D2' },
        { x: 350, y: 132, role: 'defender', label: 'D4' }
      ],
      arrows: [
        { x1: 274, y1: 96, x2: 314, y2: 44, type: 'pass' },
        { x1: 332, y1: 158, x2: 348, y2: 108, type: 'run' },
        { x1: 318, y1: 42, x2: 346, y2: 104, type: 'pass' },
        { x1: 348, y1: 108, x2: 368, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'bb-11',
    chapterId: 'basketball',
    number: 11,
    theme: 'Tir & Lay-up',
    title: 'Double pas (lay-up) en double vague avec rebond',
    objective: 'Maîtriser le rythme des 2 appuis (droite-gauche / gauche-droite) et le lâcher doux contre la planche.',
    goal: 'Enchaîner 10 doubles pas réussis sur 12 tentatives en ciblant le carré blanc de la planche.',
    executionAndConditions:
      'Demi-terrain avec deux colonnes à 45° (ligne de 3 points) : colonne droite tire, colonne gauche récupère le rebond puis passe au suivant ; 4 ballons dans la file de tir. Rotation systématique tireur → file rebondeur et rebondeur → file tireur.',
    instructions: [
      'À droite : poser le pied droit, puis le pied gauche qui propulse le genou droit vers le haut.',
      'Déposer la balle doucement sur le coin supérieur du petit carré de la planche.'
    ],
    variables: {
      simplify: 'Démarrer à 2 pas du cercle sans dribble (balle en main).',
      complexify: 'Imposer la finition main gauche côté gauche et une passe rapide après rebond.'
    },
    realizationCriteria: [
      'Protection du ballon devant le buste pendant les deux pas (sans redribbler).',
      'Tir en fin de montée avec extension complète du bras vers l’anneau.'
    ],
    successCriteria: [
      'Zéro marcher sur la prise d’appuis.',
      'Rebond capté avant que la balle ne touche le sol.'
    ],
    differentiation: {
      beginner: 'Plots au sol marquant exactement l’appui 1 (droit) et l’appui 2 (gauche).',
      intermediate: 'Double pas après 1 ou 2 dribbles en vitesse.',
      advanced: 'Double pas après passe en course + finition avec main intérieure ou inversée.'
    },
    commonErrors: [
      { error: 'Saut en longueur loin sous le panier au lieu de monter haut.', remediation: 'Exiger la montée du genou côté tir vers le filet.' },
      { error: 'Ballon projeté trop fort contre la planche.', remediation: 'Accompagner du bout des doigts en douceur (tir « déposé »).' }
    ],
    evaluationAndSafety: 'Vérifier le dégagement sous le panier ; le rebondeur passe le ballon en sortant par la touche.',
    diagram: {
      court: 'basketball',
      caption: 'Double vague continue lay-up main droite et rebond-relance côté opposé',
      actors: [
        { x: 290, y: 40, role: 'attacker', label: 'T1' },
        { x: 265, y: 28, role: 'attacker', label: 'T2' },
        { x: 342, y: 145, role: 'passer', label: 'R1' },
        { x: 312, y: 162, role: 'passer', label: 'R2' },
        { x: 370, y: 100, role: 'target', label: 'Panier' }
      ],
      arrows: [
        { x1: 296, y1: 44, x2: 346, y2: 88, type: 'dribble' },
        { x1: 346, y1: 88, x2: 368, y2: 98, type: 'shot' },
        { x1: 364, y1: 105, x2: 346, y2: 140, type: 'pass' },
        { x1: 342, y1: 145, x2: 274, y2: 34, type: 'pass' }
      ]
    }
  },
  {
    id: 'bb-12',
    chapterId: 'basketball',
    number: 12,
    theme: 'Tir & Lay-up',
    title: 'Mécanique du tir en appui (BEEF) à 5 spots',
    objective: 'Construire un geste de tir reproductible basé sur l’alignement, la poussée et le fouetté du poignet.',
    goal: 'Réussir au moins 3 tirs sur 5 depuis chaque spot à mi-distance.',
    executionAndConditions:
      'Deux paniers utilisés en binômes ou trios avec 1 ballon par paire et 5 plots disposés en arc à 4 m du cercle (deux coins, deux 45°, axe). Un joueur tire 5 fois par plot pendant que son binôme observe le geste (coude sous la balle, fouetté) et assure les rebonds.',
    instructions: [
      'Aligner pieds, hanche et coude face au panier ; poser la balle sur les doigts de la main tireuse.',
      'Terminer bras tendu en cassant le poignet (« main dans le panier ») et maintenir la posture 1 seconde.'
    ],
    variables: {
      simplify: 'Tirer à 2,5 m du panier sur 10 répétitions proches pour ancrer la trajectoire haute.',
      complexify: 'Reculer à la ligne des lancers francs puis à 5,5 m après réception d’une passe.'
    },
    realizationCriteria: [
      'Main guide uniquement latérale sans pousser le ballon.',
      'Trajectoire en cloche retombant verticalement dans l’anneau.'
    ],
    successCriteria: [
      'Réaliser 15 paniers réussis sur l’ensemble des 5 spots.',
      'Geste fluide sans à-coup entre la flexion et l’extension.'
    ],
    differentiation: {
      beginner: 'Tir proche à une main avec appui stabilisé.',
      intermediate: 'Enchaînement flexion-extension après auto-passe.',
      advanced: 'Catch-and-shoot dynamique après déplacement entre plots.'
    },
    commonErrors: [
      { error: 'Coude écarté vers l’extérieur donnant une rotation latérale.', remediation: 'Exiger que le coude reste vertical au-dessus du genou droit/gauche.' },
      { error: 'Trajectoire tendue et plate.', remediation: 'Viser au-dessus du bord avant de l’anneau en finissant les doigts vers le haut puis le bas.' }
    ],
    evaluationAndSafety: 'Éviter que les ballons des deux groupes sous le même panier ne se croisent ; utiliser un panier par 4 élèves max.',
    diagram: {
      court: 'basketball',
      caption: 'Parcours des 5 spots à mi-distance en binômes tireur-rebondeur',
      actors: [
        { x: 365, y: 36, role: 'cone', label: 'S1' },
        { x: 325, y: 50, role: 'cone', label: 'S2' },
        { x: 304, y: 100, role: 'attacker', label: 'T' },
        { x: 325, y: 150, role: 'cone', label: 'S4' },
        { x: 365, y: 164, role: 'cone', label: 'S5' },
        { x: 354, y: 118, role: 'passer', label: 'R' }
      ],
      arrows: [
        { x1: 312, y1: 100, x2: 368, y2: 100, type: 'shot' },
        { x1: 354, y1: 118, x2: 314, y2: 104, type: 'pass' }
      ]
    }
  },
  {
    id: 'bb-13',
    chapterId: 'basketball',
    number: 13,
    theme: 'Tir & Lay-up',
    title: 'Arrêt simultané et tir en suspension (Jump Shot)',
    objective: 'Enchaîner course rapide, arrêt équilibré et déclenchement d’un tir en suspension.',
    goal: 'Stabiliser les appuis avant le saut vertical et marquer sur 50 % des tentatives en mouvement.',
    executionAndConditions:
      'Demi-terrain avec 1 passeur sous le panier et deux colonnes d’attaquants derrière l’arc (4 ballons). Le tireur lance la balle vers l’avant, la récupère sur un arrêt simultané à deux pieds à 4 m du cercle et monte immédiatement pour un tir en suspension.',
    instructions: [
      'Arriver bas sur deux appuis parallèles (bruit unique au sol) face au panier.',
      'Pousser verticalement et déclencher au point haut de la suspension.'
    ],
    variables: {
      simplify: 'Travailler après 1 dribble lent puis arrêt simultané.',
      complexify: 'Ajouter un défenseur qui sort tardivement bras levé pour contester le tir.'
    },
    realizationCriteria: [
      'Aucun pas supplémentaire après l’arrêt simultané.',
      'Épaules stables et équilibrées lors du décollage vertical.'
    ],
    successCriteria: [
      'Arrêts propres sans marcher 5 fois sur 5.',
      'Maintien d’un atterrissage au même point que le décollage.'
    ],
    differentiation: {
      beginner: 'Arrêt simultané à 3 m suivi d’un tir en appui simple.',
      intermediate: 'Arrêt simultané suivi de jump shot vertical à mi-distance.',
      advanced: 'Feinte de jump shot pour faire sauter le défenseur puis 1 dribble vers le lay-up.'
    },
    commonErrors: [
      { error: 'Saut vers l’avant déséquilibrant la trajectoire.', remediation: 'Matérialiser une croix de ruban au sol : décoller et atterrir sur la croix.' },
      { error: 'Tir déclenché pendant la retombée.', remediation: 'Armer la balle au-dessus du front dès la phase de montée.' }
    ],
    evaluationAndSafety: 'Le tireur récupère sa balle et passe sous le panier ; zéro contact sous le tireur en suspension.',
    diagram: {
      court: 'basketball',
      caption: 'Réception en mouvement, arrêt simultané dans la zone et jump shot',
      actors: [
        { x: 255, y: 55, role: 'attacker', label: 'A1' },
        { x: 255, y: 145, role: 'attacker', label: 'A2' },
        { x: 356, y: 100, role: 'passer', label: 'P' },
        { x: 312, y: 65, role: 'cone', label: 'Arrêt' }
      ],
      arrows: [
        { x1: 263, y1: 58, x2: 308, y2: 66, type: 'dribble' },
        { x1: 312, y1: 66, x2: 368, y2: 96, type: 'shot' },
        { x1: 356, y1: 100, x2: 263, y2: 142, type: 'pass' }
      ]
    }
  },
  {
    id: 'bb-14',
    chapterId: 'basketball',
    number: 14,
    theme: 'Tir & Lay-up',
    title: 'Double pas après passe en course à deux (Vague rapide)',
    objective: 'Coordonner la passe en avant et le lay-up à pleine vitesse sur tout terrain.',
    goal: 'Traverser les 28 m à deux en moins de 5 secondes et marquer sur lay-up.',
    executionAndConditions:
      'Terrain complet avec deux files derrière une ligne de fond, 4 ballons, 2 joueurs par vague occupant deux couloirs parallèles (centre et aile). Les joueurs échangent 3 passes tendues sans dribble jusqu’à la ligne des 3 points où le dernier receveur conclut en lay-up.',
    instructions: [
      'Sprinter droit dans son couloir tout en gardant le regard oblique vers le ballon.',
      'Recevoir dans la zone des 3 points sur le premier des deux pas du lay-up.'
    ],
    variables: {
      simplify: 'Autoriser 1 dribble de régulation pour ajuster les pas du lay-up.',
      complexify: 'Placer 1 défenseur en repli dans la raquette pour obliger une passe extra ou un floater.'
    },
    realizationCriteria: [
      'Passe placée devant le coureur pour ne pas casser sa vitesse.',
      'Dernier appui dynamique vers le haut pour déposer sur la planche.'
    ],
    successCriteria: [
      'Atteindre le panier opposé en 3 ou 4 passes sans chute de balle.',
      'Réussir au moins 60 % des finitions en course.'
    ],
    differentiation: {
      beginner: 'Vague à vitesse modérée avec 1 dribble autorisé avant le double pas.',
      intermediate: 'Zéro dribble tout terrain avec finition en course.',
      advanced: 'Vague à 3 joueurs avec décision contre 2 défenseurs en repli.'
    },
    commonErrors: [
      { error: 'Ralentir fortement pour recevoir la dernière passe.', remediation: 'Demander la passe plus tôt, juste à l’entrée de la ligne des 3 points.' },
      { error: 'Passer trop bas dans les pieds.', remediation: 'Viser entre la poitrine et l’épaule avancée.' }
    ],
    evaluationAndSafety: 'Retour par les deux côtés hors terrain pour ne pas croiser la vague suivante.',
    diagram: {
      court: 'basketball',
      caption: 'Vague rapide à 2 tout terrain conclue par lay-up sans dribble',
      actors: [
        { x: 40, y: 60, role: 'attacker', label: 'A1' },
        { x: 40, y: 140, role: 'passer', label: 'A2' },
        { x: 370, y: 100, role: 'target', label: 'Panier' }
      ],
      arrows: [
        { x1: 48, y1: 136, x2: 140, y2: 64, type: 'pass' },
        { x1: 48, y1: 60, x2: 150, y2: 60, type: 'run' },
        { x1: 150, y1: 66, x2: 245, y2: 136, type: 'pass' },
        { x1: 48, y1: 140, x2: 250, y2: 140, type: 'run' },
        { x1: 255, y1: 134, x2: 332, y2: 76, type: 'pass' },
        { x1: 334, y1: 76, x2: 368, y2: 98, type: 'shot' }
      ]
    }
  },
  {
    id: 'bb-15',
    chapterId: 'basketball',
    number: 15,
    theme: 'Tir & Lay-up',
    title: 'Défi de tir en équipe sous contrainte chronométrée',
    objective: 'Conserver la précision technique du tir malgré la pression du score et du chrono.',
    goal: 'Atteindre 21 points en équipe en combinant tirs à mi-distance (2 pts) et lay-ups (1 pt).',
    executionAndConditions:
      'Deux demi-terrains simultanés opposant deux équipes de 4 à 5 joueurs par panier (2 ballons par équipe). Chaque joueur tire soit un tir à mi-distance (2 pts), soit un lay-up (1 pt) après récupération de son propre rebond ; la passe suivante revient au coéquipier suivant.',
    instructions: [
      'Ne pas précipiter le geste même sous pression : rester fidèle à l’alignement du coude.',
      'Suivre immédiatement son tir pour capter le rebond avant le rebond au sol.'
    ],
    variables: {
      simplify: 'Tirs libres uniquement à 3 m avec cible de 15 points.',
      complexify: 'Inclure un tir à 3 points obligatoire pour valider la victoire finale.'
    },
    realizationCriteria: [
      'Équilibre des deux appuis avant chaque tentative extérieure.',
      'Enchaînement fluide tir → rebond → passe tendue.'
    ],
    successCriteria: [
      'Atteindre le score cible avec moins de 3 pertes de balle au rebond.',
      'Maintien de la qualité d’exécution jusqu’au dernier tir.'
    ],
    differentiation: {
      beginner: 'Distance réduite à la ligne basse de raquette.',
      intermediate: 'Choix stratégique entre 1 pt sûr et 2 pts mi-distance.',
      advanced: 'Format compétitif avec pénalité de -1 pt si la balle sort hors limites.'
    },
    commonErrors: [
      { error: 'Tirer en reculant sous l’effet de la fatigue ou hâte.', remediation: 'Marquer une micro-pause de 0,5 s en flexion avant de monter.' },
      { error: 'Oublier le rebond et attendre la balle.', remediation: 'Chaque tireur est responsable de sa propre balle jusqu’à la passe suivante.' }
    ],
    evaluationAndSafety: 'Un panier par groupe de 8–10 élèves ; aucune course transversale sous l’anneau.',
    diagram: {
      court: 'basketball',
      caption: 'Défi simultané de tirs à 1 pt (lay-up) et 2 pts (mi-distance) sur 2 paniers',
      actors: [
        { x: 85, y: 100, role: 'attacker', label: 'Eq1' },
        { x: 64, y: 60, role: 'passer', label: '1' },
        { x: 30, y: 100, role: 'target', label: 'P1' },
        { x: 315, y: 100, role: 'attacker', label: 'Eq2' },
        { x: 336, y: 140, role: 'passer', label: '2' },
        { x: 370, y: 100, role: 'target', label: 'P2' }
      ],
      arrows: [
        { x1: 78, y1: 100, x2: 34, y2: 100, type: 'shot' },
        { x1: 322, y1: 100, x2: 366, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'bb-16',
    chapterId: 'basketball',
    number: 16,
    theme: 'Défense & Rebond',
    title: 'Pas chassés défensifs et orientation vers la touche',
    objective: 'Contenir un dribbleur dans le couloir latéral grâce au déplacement défensif sans croiser les pieds.',
    goal: 'Empêcher l’attaquant d’accéder à l’axe central (la raquette) pendant toute la remontée.',
    executionAndConditions:
      'Terrain complet divisé en 2 couloirs longitudinaux de 6 m de large balisés par des plots, avec binômes (1 dribbleur + 1 défenseur) et 1 ballon par paire. L’attaquant remonte le couloir en zig-zag contrôlé pendant que le défenseur recule en pas chassés en le poussant vers la ligne extérieure.',
    instructions: [
      'Rester assis sur ses appuis (dos droit, centre de gravité bas), ne jamais croiser les jambes.',
      'Placer son pied avant en barrage vers l’axe pour fermer la porte intérieure.'
    ],
    variables: {
      simplify: 'Vitesse modérée imposée au dribbleur avec arrêt autorisé.',
      complexify: 'Duel libre sur les 20 derniers mètres jusqu’au tir.'
    },
    realizationCriteria: [
      'Distance d’un bras maintenue entre défenseur et porteur.',
      'Bras actifs sans faute de contact sur le poignet.'
    ],
    successCriteria: [
      'Maintenir l’attaquant hors du couloir central sur toute la longueur.',
      'Zéro croisement de pieds ni perte d’équilibre.'
    ],
    differentiation: {
      beginner: 'Défense mains dans le dos pour prioriser le jeu de jambes.',
      intermediate: 'Bras ouverts (un bas sur le dribble, un haut sur la ligne de passe).',
      advanced: 'Enchaîner par un contest de tir et un écran de retard final.'
    },
    commonErrors: [
      { error: 'Sauter en croisant les appuis dès un changement de direction.', remediation: 'Travailler sur des pas courts et rapides en gardant les hanches basses.' },
      { error: 'Se coller au porteur et se faire déborder sur un démarrage.', remediation: 'Conserver un coussin d’un avant-bras devant le ballon.' }
    ],
    evaluationAndSafety: 'Départ des binômes espacés de 4 secondes ; aucune faute par coup sur les mains.',
    diagram: {
      court: 'basketball',
      caption: 'Contention du porteur en pas chassés vers la ligne de touche',
      zones: [
        { x: 20, y: 18, w: 360, h: 52, label: 'Couloir orientation touche', tone: 'blue' }
      ],
      actors: [
        { x: 65, y: 52, role: 'attacker', label: 'A1' },
        { x: 96, y: 58, role: 'defender', label: 'D1' },
        { x: 65, y: 148, role: 'attacker', label: 'A2' },
        { x: 96, y: 142, role: 'defender', label: 'D2' }
      ],
      arrows: [
        { x1: 72, y1: 52, x2: 180, y2: 34, type: 'dribble' },
        { x1: 102, y1: 58, x2: 208, y2: 44, type: 'run' },
        { x1: 72, y1: 148, x2: 180, y2: 164, type: 'dribble' },
        { x1: 102, y1: 142, x2: 208, y2: 154, type: 'run' }
      ]
    }
  },
  {
    id: 'bb-17',
    chapterId: 'basketball',
    number: 17,
    theme: 'Défense & Rebond',
    title: 'Écran de retard (Box-out) et sécurisation du rebond',
    objective: 'Couper la route du rebondeur offensif après un tir en prenant position devant lui.',
    goal: 'Capter 4 rebonds défensifs sur 5 avant que l’attaquant ne touche le ballon.',
    executionAndConditions:
      'Demi-terrain autour de la raquette avec 3 attaquants à l’extérieur et 3 défenseurs à l’intérieur, 1 coach ou élève lanceur à la ligne des 3 points avec 2 ballons. Au moment où le lanceur tire, chaque défenseur cherche son attaquant, pivote en contact contrôlé dos à lui et protège l’espace jusqu’à la prise de balle.',
    instructions: [
      'Au départ du tir, localiser d’abord son attaquant avant de regarder le ballon.',
      'Pivoter avec le dos ou les fesses vers l’attaquant, coudes écartés, mains hautes.'
    ],
    variables: {
      simplify: '1 contre 1 autour du lancer franc sans les autres joueurs.',
      complexify: 'Dès le rebond capté, lancer une contre-attaque en 3 contre 3 vers l’autre panier.'
    },
    realizationCriteria: [
      'Contact maîtrisé sur les hanches de l’attaquant pour le maintenir hors raquette.',
      'Saut à deux mains au rebond et balle protégée sous le menton.'
    ],
    successCriteria: [
      'Aucun rebond offensif concédé sur 4 séries de 3 tirs.',
      'Première passe d’ouverture effectuée en moins de 2 secondes.'
    ],
    differentiation: {
      beginner: 'Attaquant partant à vitesse réduite de la ligne des 3 points.',
      intermediate: 'Jeu à 2 contre 2 puis 3 contre 3 réel au signal du tir.',
      advanced: 'Intégration complète en match avec point bonus sur rebond défensif suivi de relance.'
    },
    commonErrors: [
      { error: 'Regarder la balle en l’air et laisser l’attaquant passer devant.', remediation: 'Crier « Écran ! » et toucher d’abord le bras de son joueur avant de pivoter.' },
      { error: 'Baisser la balle au niveau de la taille après le rebond.', remediation: 'Garder les coudes hauts et le ballon sous le menton (« chin it »).' }
    ],
    evaluationAndSafety: 'Aucun coup de coude ni accrochage ; travailler la stabilité sur deux appuis à l’atterrissage.',
    diagram: {
      court: 'basketball',
      caption: 'Écran de retard 3c3 au déclenchement du tir et protection du rebond',
      actors: [
        { x: 265, y: 100, role: 'coach', label: 'Tireur' },
        { x: 310, y: 55, role: 'attacker', label: 'A1' },
        { x: 325, y: 66, role: 'defender', label: 'D1' },
        { x: 310, y: 145, role: 'attacker', label: 'A2' },
        { x: 325, y: 134, role: 'defender', label: 'D2' },
        { x: 370, y: 100, role: 'target', label: 'Panier' }
      ],
      arrows: [
        { x1: 274, y1: 100, x2: 366, y2: 100, type: 'shot' },
        { x1: 325, y1: 66, x2: 318, y2: 60, type: 'run' },
        { x1: 325, y1: 134, x2: 318, y2: 140, type: 'run' }
      ]
    }
  },
  {
    id: 'bb-18',
    chapterId: 'basketball',
    number: 18,
    theme: 'Défense & Rebond',
    title: 'Aide et reprise défensive (Help and Recover)',
    objective: 'Protéger la raquette lorsqu’un coéquipier est battu puis se replacer rapidement sur son joueur.',
    goal: 'Fermer l’accès au cercle sans laisser de tir ouvert gratuit à l’extérieur.',
    executionAndConditions:
      'Demi-terrain avec 2 attaquants (1 en tête de raquette, 1 à 45° côté faible) et 2 défenseurs correspondants (1 ballon). Quand le porteur passe son défenseur en dribble vers la raquette, le défenseur côté faible vient faire aide dans la raquette puis revient vite sur son joueur dès la passe ressortie.',
    instructions: [
      'Défenseur côté opposé au ballon : garder un pied dans la raquette (position d’aide).',
      'Si le porteur pénètre, stopper son chemin ; s’il ressort la balle, sprinter bras levé sur son attaquant.'
    ],
    variables: {
      simplify: 'L’attaquant qui pénètre doit impérativement passer à l’extérieur (pas de tir).',
      complexify: '3 contre 3 avec choix libre du porteur (finir, passer au corner ou ressortir).'
    },
    realizationCriteria: [
      'Vision simultanée du ballon et de son attaquant (triangle défensif).',
      'Freinage en petits appuis rapides (« close-out ») lors du retour sur tireur.'
    ],
    successCriteria: [
      'Aucun lay-up facile encaissé dans la raquette sur 5 possessions.',
      'Contestation active de tous les tirs extérieurs.'
    ],
    differentiation: {
      beginner: 'Repères au sol dans la raquette pour le défenseur en aide.',
      intermediate: '2 contre 2 réel avec liberté de finition.',
      advanced: '3 contre 3 avec rotation défensive sur troisième joueur.'
    },
    commonErrors: [
      { error: 'Rester collé à son joueur côté opposé et regarder le lay-up.', remediation: 'Exiger la présence du défenseur opposé sur la ligne médiane imaginaire panier-panier.' },
      { error: 'Arriver lancé sur le tireur sans freiner (faute ou débordement).', remediation: 'Ralentir sur les 3 derniers pas bas, main levée.' }
    ],
    evaluationAndSafety: 'Éviter les collisions dans l’axe du cercle (zone de non-charge respectée).',
    diagram: {
      court: 'basketball',
      caption: 'Aide défensive côté faible dans la raquette puis close-out sur passe ressortie',
      actors: [
        { x: 268, y: 100, role: 'attacker', label: 'A1' },
        { x: 288, y: 100, role: 'defender', label: 'D1' },
        { x: 325, y: 162, role: 'attacker', label: 'A2' },
        { x: 344, y: 105, role: 'defender', label: 'D2' }
      ],
      arrows: [
        { x1: 274, y1: 96, x2: 342, y2: 88, type: 'dribble' },
        { x1: 344, y1: 105, x2: 346, y2: 92, type: 'run' },
        { x1: 342, y1: 88, x2: 326, y2: 154, type: 'pass' },
        { x1: 346, y1: 92, x2: 332, y2: 146, type: 'run' }
      ]
    }
  },
  {
    id: 'bb-19',
    chapterId: 'basketball',
    number: 19,
    theme: 'Défense & Rebond',
    title: 'Repli défensif en infériorité 2 contre 3 (11-Man Break)',
    objective: 'Gérer le repli en infériorité numérique en protégeant d’abord le panier avant d’absorber l’aile.',
    goal: 'Ralentir la contre-attaque jusqu’au retour du troisième partenaire.',
    executionAndConditions:
      'Terrain complet (28 × 15 m) avec 3 attaquants partant de la ligne de fond et 2 défenseurs positionnés au niveau des lancers francs opposés (1 ballon). Dès que le rebond est pris, les 3 attaquants remontent plein champ contre les 2 défenseurs qui doivent protéger la raquette en tandem vertical.',
    instructions: [
      'Défenseur le plus haut : ralentir le porteur dans l’axe sans se jeter.',
      'Défenseur le plus bas : protéger le cercle et contrôler les deux ailes.'
    ],
    variables: {
      simplify: 'Ajouter un 3e défenseur retardé qui touche la ligne de fond avant de revenir.',
      complexify: 'Limiter l’attaque à 6 secondes ou un seul passage dans la moitié adverse.'
    },
    realizationCriteria: [
      'Communication claire (« J’ai balle ! », « Je couvre dessous ! »).',
      'Placement en « I » (tandem vertical) dans la raquette plutôt qu’en ligne horizontale.'
    ],
    successCriteria: [
      'Stopper ou forcer un tir difficile hors raquette 3 fois sur 5.',
      'Aucune passe directe facile sous l’anneau.'
    ],
    differentiation: {
      beginner: 'Jeu en 2 contre 1 sur demi-terrain.',
      intermediate: '3 contre 2 tout terrain avec rotation immédiate.',
      advanced: 'Continu 3c2 puis les 2 défenseurs + le lanceur attaquent en 3c2 dans l’autre sens.'
    },
    commonErrors: [
      { error: 'Les deux défenseurs sortent sur le porteur en laissant un joueur seul sous le cercle.', remediation: 'Seul le défenseur haut sort à 3 points, le second ne quitte jamais la raquette.' },
      { error: 'Recul passif jusque sous le panier.', remediation: 'Stopper le porteur au niveau de la ligne à 3 points en feintant l’intervention.' }
    ],
    evaluationAndSafety: 'Contrôler le flux sous le cercle ; dégagement rapide vers les côtés après chaque séquence.',
    diagram: {
      court: 'basketball',
      caption: 'Défense en tandem vertical 2 contre 3 sur contre-attaque tout terrain',
      actors: [
        { x: 110, y: 100, role: 'passer', label: 'A1' },
        { x: 145, y: 36, role: 'attacker', label: 'A2' },
        { x: 145, y: 164, role: 'attacker', label: 'A3' },
        { x: 292, y: 100, role: 'defender', label: 'D1' },
        { x: 344, y: 100, role: 'defender', label: 'D2' }
      ],
      arrows: [
        { x1: 118, y1: 100, x2: 262, y2: 100, type: 'dribble' },
        { x1: 145, y1: 36, x2: 325, y2: 46, type: 'run' },
        { x1: 145, y1: 164, x2: 325, y2: 154, type: 'run' },
        { x1: 292, y1: 100, x2: 274, y2: 100, type: 'run' }
      ]
    }
  },
  {
    id: 'bb-20',
    chapterId: 'basketball',
    number: 20,
    theme: 'Défense & Rebond',
    title: 'Tournoi de référence 3x3 demi-terrain',
    objective: 'Appliquer l’ensemble des principes offensifs, défensifs et de rebond en format intense.',
    goal: 'Gérer en autonomie les transitions attaque-défense avec sortie derrière l’arc.',
    executionAndConditions:
      'Deux demi-terrains simultanés (14 × 15 m) accueillant chacun 2 équipes de 3 joueurs + 1 équipe arbitre/table de marque (1 ballon par terrain). Règles officielles 3x3 : panier = 1 pt (2 pts derrière l’arc), obligation de ressortir la balle derrière l’arc à chaque changement de possession, matchs de 5 minutes.',
    instructions: [
      'À la récupération du rebond défensif, sortir vite en passe ou dribble au-delà de l’arc.',
      'En défense, contester chaque tir et bloquer systématiquement son adversaire au rebond.'
    ],
    variables: {
      simplify: 'Droit de marquer directement sans ressortir l’arc sur rebond offensif uniquement.',
      complexify: 'Chrono de possession à 12 secondes géré par les arbitres élèves.'
    },
    realizationCriteria: [
      'Respect immédiat de la sortie derrière l’arc avant d’attaquer.',
      'Enchaînement défense homme à homme, rebond et relance.'
    ],
    successCriteria: [
      'Tenue fluide du match et de la marque par les élèves.',
      'Efficacité offensive supérieure à 35 % aux tirs.'
    ],
    differentiation: {
      beginner: 'Poules homogènes de 3c3 avec tolérance sur les appuis.',
      intermediate: '3c3 réglementaire à 1 pt / 2 pts.',
      advanced: 'Système montée-descente avec arbitrage complet et grille d’observation.'
    },
    commonErrors: [
      { error: 'Tirer sans avoir ressorti les deux pieds derrière l’arc.', remediation: 'Sanctionner par perte immédiate de possession.' },
      { error: 'Oublier de défendre après un panier encaissé.', remediation: 'Rappeler le jeu continu sans temps mort après panier.' }
    ],
    evaluationAndSafety: 'Utilisation de la grille 1 ligne (Dribble / Passe / Tir / Démarquage) en rotation par les équipes arbitres.',
    diagram: {
      court: 'basketball',
      caption: 'Deux matchs 3x3 simultanés sur les deux demi-terrains avec sortie à l’arc',
      actors: [
        { x: 88, y: 65, role: 'attacker', label: 'A1' },
        { x: 64, y: 138, role: 'attacker', label: 'A2' },
        { x: 108, y: 100, role: 'passer', label: 'A3' },
        { x: 74, y: 74, role: 'defender', label: 'D1' },
        { x: 312, y: 65, role: 'attacker', label: 'B1' },
        { x: 336, y: 138, role: 'attacker', label: 'B2' },
        { x: 292, y: 100, role: 'passer', label: 'B3' },
        { x: 326, y: 74, role: 'defender', label: 'E1' }
      ],
      arrows: [
        { x1: 104, y1: 96, x2: 88, y2: 72, type: 'pass' },
        { x1: 88, y1: 65, x2: 34, y2: 96, type: 'shot' },
        { x1: 296, y1: 96, x2: 312, y2: 72, type: 'pass' },
        { x1: 312, y1: 65, x2: 366, y2: 96, type: 'shot' }
      ]
    }
  }
];

export const VOLLEYBALL_SITUATIONS: SituationSheet[] = [
  {
    id: 'vb-01',
    chapterId: 'volleyball',
    number: 1,
    theme: 'Touche haute & Passe',
    title: 'Triangle tactile et passe haute en binôme face au mur',
    objective: 'Stabiliser la prise de balle en « coupe » au-dessus du front et la poussée coordonnée jambes-bras.',
    goal: 'Enchaîner 20 touches hautes propres consécutives au-dessus d’une ligne cible à 2,50 m.',
    executionAndConditions:
      'Longueur du terrain ou mur de gymnase divisé par zones de 2,5 m pour des binômes munis chacun d’1 ballon ; à défaut de mur, deux partenaires face à face séparés de 4 m de part et d’autre du filet bas. Chaque joueur effectue une auto-passe de contrôle suivie d’une passe haute vers le mur ou le partenaire.',
    instructions: [
      'Se placer sous le ballon avant le contact : former un triangle pouces-index juste au-dessus du front.',
      'Pousser simultanément avec les chevilles, les genoux et les doigts vers le haut et l’avant.'
    ],
    variables: {
      simplify: 'Autoriser un blocage de 1 seconde dans les mains au-dessus du front avant de pousser.',
      complexify: 'Supprimer l’auto-passe de contrôle et enchaîner en direct après un quart de tour sur soi.'
    },
    realizationCriteria: [
      'Contact simultané et silencieux des dix doigts sans claquement de paume.',
      'Trajectoire haute en cloche offrant du temps au réceptionneur.'
    ],
    successCriteria: [
      '20 répétitions sans perte ni faute de ballon porté.',
      'Ballon renvoyé au-dessus du repère visuel fixé.'
    ],
    differentiation: {
      beginner: 'Alterner un rattraper-lancer au front et une touche haute directe.',
      intermediate: 'Enchaînement continu en 1 touche à 4 m par-dessus filet.',
      advanced: 'Passe haute après déplacement latéral de 2 m entre chaque frappe.'
    },
    commonErrors: [
      { error: 'Prendre le ballon devant le menton (bras tombants).', remediation: 'Se baisser davantage sous la balle pour garder les mains au-dessus des yeux.' },
      { error: 'Doigts raides provoquant une douleur ou mauvaise direction.', remediation: 'Assouplir les poignets en formant la forme exacte du ballon.' }
    ],
    evaluationAndSafety: 'Espacer les binômes d’au moins 2 m ; ne jamais lancer un ballon au ras du sol.',
    diagram: {
      court: 'volleyball',
      caption: 'Échanges coopératifs en touche haute de part et d’autre du filet (4 m)',
      actors: [
        { x: 152, y: 45, role: 'attacker', label: '1A' },
        { x: 248, y: 45, role: 'passer', label: '1B' },
        { x: 152, y: 100, role: 'attacker', label: '2A' },
        { x: 248, y: 100, role: 'passer', label: '2B' },
        { x: 152, y: 155, role: 'attacker', label: '3A' },
        { x: 248, y: 155, role: 'passer', label: '3B' }
      ],
      arrows: [
        { x1: 160, y1: 45, x2: 240, y2: 45, type: 'pass' },
        { x1: 160, y1: 100, x2: 240, y2: 100, type: 'pass' },
        { x1: 160, y1: 155, x2: 240, y2: 155, type: 'pass' }
      ]
    }
  },
  {
    id: 'vb-02',
    chapterId: 'volleyball',
    number: 2,
    theme: 'Touche haute & Passe',
    title: 'Relais de passeurs mobiles au poste 2/3',
    objective: 'Orienter ses appuis perpendiculairement au filet avant de distribuer une passe haute vers l’aile.',
    goal: 'Transformer une balle venant du fond de court en une passe parallèle au filet exploitable par l’attaquant.',
    executionAndConditions:
      'Demi-terrain avec 1 lanceur en zone 6 (fond de court), 1 passeur en zone 2/3 près du filet et 1 réceptionneur cible en zone 4 (aile gauche), 3 ballons dans le panier. Le passeur quitte le centre vers la zone 2/3, s’oriente face au poste 4 et délivre une passe haute ; rotation après 5 balles.',
    instructions: [
      'Placer le pied droit légèrement en avant près du filet pour éviter d’envoyer la balle chez l’adversaire.',
      'Donner de la hauteur (au moins 2 m au-dessus du filet) pour laisser le temps au frappeur.'
    ],
    variables: {
      simplify: 'Lancer facile à deux mains depuis les 3 m sans déplacement long.',
      complexify: 'Varier la direction : passe avant en zone 4 ou passe arrière vers la zone 2.'
    },
    realizationCriteria: [
      'Arrêt équilibré sous la balle avant la touche.',
      'Trajectoire parallèle à la bande du filet à environ 50 cm de celui-ci.'
    ],
    successCriteria: [
      '4 passes sur 5 retombant dans la cible (cerceau ou zone de frappe en poste 4).',
      'Zéro ballon franchissant le filet par erreur.'
    ],
    differentiation: {
      beginner: 'Passeur fixe déjà orienté vers l’aile.',
      intermediate: 'Déplacement de 3 m vers la zone 2/3 suivi de l’orientation avant frappe.',
      advanced: 'Passe en suspension ou distribution alternée avant/arrière.'
    },
    commonErrors: [
      { error: 'Envoyer la balle directement de l’autre côté du filet.', remediation: 'Tourner totalement les épaules parallèlement au filet avant le contact.' },
      { error: 'Passe trop basse et trop tendue.', remediation: 'Exagérer la poussée des jambes vers le plafond.' }
    ],
    evaluationAndSafety: 'Vérifier la distance au poteau ; le cibleur attrape la balle et la roule sous le filet.',
    diagram: {
      court: 'volleyball',
      caption: 'Orientation du passeur en zone 2/3 pour alimenter l’attaque en zone 4',
      actors: [
        { x: 65, y: 100, role: 'coach', label: 'L' },
        { x: 184, y: 120, role: 'passer', label: 'P' },
        { x: 175, y: 42, role: 'target', label: 'Z4' },
        { x: 184, y: 164, role: 'cone', label: 'Z2' }
      ],
      arrows: [
        { x1: 74, y1: 102, x2: 176, y2: 118, type: 'pass' },
        { x1: 184, y1: 112, x2: 176, y2: 50, type: 'pass' }
      ]
    }
  },
  {
    id: 'vb-03',
    chapterId: 'volleyball',
    number: 3,
    theme: 'Touche haute & Passe',
    title: 'Défi de continuité 2 contre 2 en coopération',
    objective: 'Communiquer et organiser systématiquement la passe haute vers le partenaire mieux placé.',
    goal: 'Réaliser 12 échanges continus au-dessus du filet en utilisant obligatoirement 2 ou 3 touches par camp.',
    executionAndConditions:
      'Terrain partagé en 2 mini-terrains de 4,5 × 9 m dans la largeur, filet à hauteur adaptée, 1 ballon par terrain et 4 joueurs (2 vs 2). Le premier joueur amortit vers le haut au centre, le second passe en touche haute vers l’adversaire et tous cherchent le record collectif.',
    instructions: [
      'Annoncer « J’ai ! » dès que la balle franchit le filet.',
      'La première touche doit monter très haut dans son propre terrain, jamais directement en face.'
    ],
    variables: {
      simplify: 'Autoriser une touche de contrôle individuelle (auto-passe) avant la passe.',
      complexify: 'Imposer 3 touches obligatoires par camp avant de renvoyer.'
    },
    realizationCriteria: [
      'Replacement au centre du demi-terrain dès que la balle est renvoyée.',
      'Adaptation de la hauteur de passe à la position du coéquipier.'
    ],
    successCriteria: [
      'Série de 12 franchissements du filet sans chute de balle.',
      'Au moins 80 % des touches effectuées au-dessus de la tête.'
    ],
    differentiation: {
      beginner: '1 rebond au sol toléré sur balle difficile.',
      intermediate: '2 ou 3 touches obligatoires sans rebond.',
      advanced: 'Alterner un renvoi long en fond de court et un renvoi court aux 3 m.'
    },
    commonErrors: [
      { error: 'Renvoyer systématiquement dès la première touche par panique.', remediation: 'Valider uniquement les passages où au moins 2 joueurs ont touché la balle.' },
      { error: 'Deux joueurs s’arrêtent en se regardant tomber le ballon.', remediation: 'Désigner un responsable de la zone courte et un du fond à chaque rotation.' }
    ],
    evaluationAndSafety: 'Séparer les deux mini-terrains par des plots ou une marge d’un mètre pour éviter les télescopages.',
    diagram: {
      court: 'volleyball',
      caption: 'Coopération 2c2 sur terrain réduit avec construction en 2-3 touches',
      zones: [
        { x: 30, y: 18, w: 340, h: 78, label: 'Terrain A', tone: 'blue' },
        { x: 30, y: 104, w: 340, h: 78, label: 'Terrain B', tone: 'emerald' }
      ],
      actors: [
        { x: 96, y: 48, role: 'attacker', label: '1' },
        { x: 162, y: 66, role: 'passer', label: '2' },
        { x: 242, y: 48, role: 'attacker', label: '3' },
        { x: 308, y: 66, role: 'passer', label: '4' },
        { x: 112, y: 145, role: 'attacker', label: '5' },
        { x: 288, y: 145, role: 'passer', label: '6' }
      ],
      arrows: [
        { x1: 104, y1: 50, x2: 156, y2: 64, type: 'pass' },
        { x1: 168, y1: 64, x2: 236, y2: 50, type: 'pass' },
        { x1: 120, y1: 145, x2: 280, y2: 145, type: 'pass' }
      ]
    }
  },
  {
    id: 'vb-04',
    chapterId: 'volleyball',
    number: 4,
    theme: 'Touche haute & Passe',
    title: 'Tournante géante en passe haute par-dessus le filet',
    objective: 'Enchaîner touche haute de renvoi, déplacement latéral rapide et lecture de trajectoire.',
    goal: 'Maintenir le ballon en vie le plus longtemps possible lors des rotations de file.',
    executionAndConditions:
      'Terrain complet (18 × 9 m) divisé en 2 files face à face de 6 à 8 joueurs derrière la ligne des 3 m de chaque côté du filet, 1 ballon actif. Chaque joueur réalise une passe haute par-dessus le filet puis contourne en courant le poteau (ou passe sous la bande extérieure) pour rejoindre la file opposée.',
    instructions: [
      'Effectuer une passe haute haute en cloche au centre du camp opposé (zone 3/6).',
      'Courir immédiatement par l’extérieur du poteau pour ne pas gêner le joueur suivant.'
    ],
    variables: {
      simplify: 'Diminuer la distance au filet à 2 m et autoriser 1 auto-passe.',
      complexify: 'Passer en 2 touches (contrôle + passe) ou utiliser 2 ballons simultanés.'
    },
    realizationCriteria: [
      'Placement anticipé sous le ballon avant de frapper.',
      'Passage par l’extérieur du terrain sans toucher le filet.'
    ],
    successCriteria: [
      '30 franchissements consécutifs sans faute de l’ensemble de la classe.',
      'Fluidité totale des rotations.'
    ],
    differentiation: {
      beginner: 'File autorisée à attraper puis relancer en touche haute si balle trop basse.',
      intermediate: 'Touche haute directe vers la zone centrale.',
      advanced: 'Mode élimination ludique : celui qui rate passe juge de ligne / compteur.'
    },
    commonErrors: [
      { error: 'Passer en courant et perdre la précision.', remediation: 'Marquer un arrêt complet des deux pieds juste avant le contact.' },
      { error: 'Couper devant le filet au lieu de contourner le poteau.', remediation: 'Matérialiser la porte de contournement par un plot vert à 1 m du poteau.' }
    ],
    evaluationAndSafety: 'Veiller à ce que la rotation se fasse toujours dans le même sens horaire autour des poteaux.',
    diagram: {
      court: 'volleyball',
      caption: 'Tournante continue en touche haute avec contournement extérieur des poteaux',
      actors: [
        { x: 130, y: 100, role: 'attacker', label: 'A1' },
        { x: 88, y: 100, role: 'attacker', label: 'A2' },
        { x: 270, y: 100, role: 'passer', label: 'B1' },
        { x: 312, y: 100, role: 'passer', label: 'B2' },
        { x: 200, y: 20, role: 'cone', label: 'Poteau' }
      ],
      arrows: [
        { x1: 138, y1: 100, x2: 262, y2: 100, type: 'pass' },
        { x1: 130, y1: 92, x2: 200, y2: 14, type: 'run' },
        { x1: 200, y1: 14, x2: 312, y2: 88, type: 'run' },
        { x1: 270, y1: 108, x2: 200, y2: 186, type: 'run' }
      ]
    }
  },
  {
    id: 'vb-05',
    chapterId: 'volleyball',
    number: 5,
    theme: 'Touche haute & Passe',
    title: 'Passe haute de précision vers 3 zones cibles',
    objective: 'Calibrer la force et la direction de sa passe en fonction de la zone demandée.',
    goal: 'Placer 8 passes sur 10 dans la zone annoncée juste avant le contact.',
    executionAndConditions:
      'Demi-terrain avec 1 serveur/lanceur, 1 passeur aux 3 m et 3 tapis/cerceaux placés aux zones 4, 3 et 2 près du filet, 4 ballons dans un bac. Juste au moment où la balle quitte la main du lanceur, celui-ci annonce le numéro de zone (2, 3 ou 4) ; le passeur s’ajuste et vise le cerceau correspondant.',
    instructions: [
      'Lire rapidement la consigne puis orienter le bassin vers la cible annoncée.',
      'Ajuster la poussée des jambes pour une cloche haute et précise.'
    ],
    variables: {
      simplify: 'Annoncer la zone avant le lancer.',
      complexify: 'Annonce visuelle par doigts levés pour forcer le passeur à garder la tête haute.'
    },
    realizationCriteria: [
      'Mains stables sans rotation asymétrique des poignets.',
      'Hauteur permettant une attaque confortable.'
    ],
    successCriteria: [
      'Toucher au moins 7 fois sur 10 le cerceau visé.',
      'Respect de la zone des 3 mètres sans faute de filet.'
    ],
    differentiation: {
      beginner: 'Deux cibles larges seulement (gauche ou droite).',
      intermediate: 'Trois cibles avec annonce auditive tardive.',
      advanced: 'Enchaîner avec un véritable attaquant qui conclut en smash ou balle placée.'
    },
    commonErrors: [
      { error: 'Compenser par un coup de poignet brusque au lieu de pivoter les appuis.', remediation: 'Exiger l’orientation des pointes de pied vers le cerceau.' },
      { error: 'Ballon trop près du filet tombant derrière.', remediation: 'Placer les cerceaux à 60 cm en retrait du plan du filet.' }
    ],
    evaluationAndSafety: 'Un ramasseur par côté de cible pour éviter l’accumulation de ballons au pied du filet.',
    diagram: {
      court: 'volleyball',
      caption: 'Travail de précision du passeur vers les cibles Z4, Z3 et Z2',
      actors: [
        { x: 64, y: 100, role: 'coach', label: 'L' },
        { x: 148, y: 100, role: 'passer', label: 'P' },
        { x: 186, y: 40, role: 'target', label: 'Z4' },
        { x: 186, y: 100, role: 'target', label: 'Z3' },
        { x: 186, y: 160, role: 'target', label: 'Z2' }
      ],
      arrows: [
        { x1: 72, y1: 100, x2: 140, y2: 100, type: 'pass' },
        { x1: 152, y1: 94, x2: 182, y2: 44, type: 'pass' },
        { x1: 156, y1: 100, x2: 180, y2: 100, type: 'pass' },
        { x1: 152, y1: 106, x2: 182, y2: 156, type: 'pass' }
      ]
    }
  },
  {
    id: 'vb-06',
    chapterId: 'volleyball',
    number: 6,
    theme: 'Manchette & Réception',
    title: 'Construction du plateau de manchette en trio',
    objective: 'Acquérir le contact symétrique sur les avant-bras tendus avec amorti contrôlé des jambes.',
    goal: 'Réceptionner 10 balles lancées à hauteur de bassin en les orientant vers le passeur cible.',
    executionAndConditions:
      'Demi-terrain organisé en 4 ateliers de 3 joueurs chacun avec 1 ballon : 1 lanceur à 5 m, 1 réceptionneur entre deux plots, et 1 passeur cible placé devant à droite. Le lanceur envoie des balles tendues sous la poitrine ; le réceptionneur renvoie en manchette en cloche haute dans les mains du passeur.',
    instructions: [
      'Joindre les mains pouces parallèles vers le sol et verrouiller les coudes sans plier les bras.',
      'Orienter le plateau vers le passeur en poussant avec les jambes (ne jamais fouetter avec les épaules).'
    ],
    variables: {
      simplify: 'Lancer doux en cloche et distance réduite à 3,5 m.',
      complexify: 'Lancer plus rapide ou latéral obligeant un déplacement préalable avant l’arrêt.'
    },
    realizationCriteria: [
      'Surface de frappe plane sur la face interne des avant-bras.',
      'Flexion préalable des genoux et extension douce vers l’avant-haut.'
    ],
    successCriteria: [
      '8 réceptions sur 10 atteignant la zone du passeur sans qu’il bouge de plus d’un pas.',
      'Zéro bras fléchi à l’impact.'
    ],
    differentiation: {
      beginner: 'Auto-manchette sur balle lâchée par soi-même pour sentir le contact.',
      intermediate: 'Réception sur lancer franc dirigée vers un passeur latéral.',
      advanced: 'Réception après service cuillère ou tennis depuis l’autre camp.'
    },
    commonErrors: [
      { error: 'Plier les coudes et renvoyer la balle derrière soi.', remediation: 'Garder les pouces pointés vers le sol jusqu’après le départ du ballon.' },
      { error: 'Balancer violemment les bras vers le haut.', remediation: 'Imaginer que le plateau reste immobile et que seuls les genoux montent.' }
    ],
    evaluationAndSafety: 'Attention à ne pas croiser les pouces l’un sur l’autre (risque d’entorse) ; rotation toutes les 6 balles.',
    diagram: {
      court: 'volleyball',
      caption: 'Trio réception en manchette : lanceur → réceptionneur → passeur cible (Z2/3)',
      actors: [
        { x: 265, y: 100, role: 'coach', label: 'L' },
        { x: 75, y: 100, role: 'attacker', label: 'R' },
        { x: 175, y: 65, role: 'passer', label: 'P' }
      ],
      arrows: [
        { x1: 256, y1: 100, x2: 84, y2: 100, type: 'pass' },
        { x1: 82, y1: 96, x2: 168, y2: 68, type: 'pass' }
      ]
    }
  },
  {
    id: 'vb-07',
    chapterId: 'volleyball',
    number: 7,
    theme: 'Manchette & Réception',
    title: 'Déplacement latéral et réception en manchette orientée',
    objective: 'Se déplacer vite en pas chassés pour placer son corps derrière la balle avant la frappe.',
    goal: 'Arriver à l’arrêt face à la trajectoire et renvoyer vers la zone avant malgré les balles excentrées.',
    executionAndConditions:
      'Terrain complet avec 2 lanceurs postés derrière le filet et 2 files de réceptionneurs en zone 5 et zone 1 (4 ballons par atelier). Le lanceur envoie alternativement à gauche ou à droite d’un plot central ; le réceptionneur se déplace vite, s’arrête bas et oriente le plateau vers la zone 3.',
    instructions: [
      'Se déplacer mains libres et rapides, ne joindre les mains qu’au tout dernier moment.',
      'Orienter la hanche intérieure vers la zone 3 pour diriger l’angle de rebond.'
    ],
    variables: {
      simplify: 'Direction annoncée d’avance avec lancer en cloche.',
      complexify: 'Enchaîner 3 balles consécutives gauche-droite-avant sans temps mort.'
    },
    realizationCriteria: [
      'Arrêt total des appuis avant le contact ballon-avant-bras.',
      'Buste légèrement incliné vers l’avant pour maîtriser la hauteur.'
    ],
    successCriteria: [
      'Au moins 7 balles sur 10 renvoyées dans le demi-terrain avant (zone des 3 m).',
      'Aucun croisement anarchique de jambes.'
    ],
    differentiation: {
      beginner: 'Déplacement court de 1,5 m autour du plot.',
      intermediate: 'Déplacement de 3 m latéral + balle courte.',
      advanced: 'Réception sur service flottant suivi d’une course vers l’attaque.'
    },
    commonErrors: [
      { error: 'Courir avec les mains déjà jointes (ralentit la course).', remediation: 'Maintenir les bras libres pendant la course et verrouiller au moment du freinage.' },
      { error: 'Frapper en déséquilibre latéral.', remediation: 'Passer les appuis au-delà du ballon pour fermer l’angle vers le centre.' }
    ],
    evaluationAndSafety: 'Espacer les deux zones de réception pour éviter toute collision en course latérale.',
    diagram: {
      court: 'volleyball',
      caption: 'Déplacement latéral et réception orientée vers le poste de passeur (Z3)',
      actors: [
        { x: 255, y: 100, role: 'coach', label: 'L' },
        { x: 75, y: 100, role: 'attacker', label: 'R' },
        { x: 180, y: 100, role: 'target', label: 'Z3' },
        { x: 75, y: 55, role: 'cone', label: 'C1' },
        { x: 75, y: 145, role: 'cone', label: 'C2' }
      ],
      arrows: [
        { x1: 75, y1: 100, x2: 75, y2: 62, type: 'run' },
        { x1: 248, y1: 94, x2: 82, y2: 60, type: 'pass' },
        { x1: 82, y1: 62, x2: 174, y2: 96, type: 'pass' }
      ]
    }
  },
  {
    id: 'vb-08',
    chapterId: 'volleyball',
    number: 8,
    theme: 'Manchette & Réception',
    title: 'Organisation à trois réceptionneurs (Formation en W / ligne)',
    objective: 'Partager l’espace de réception sans zones mortes ni hésitations collectives.',
    goal: 'Réceptionner 8 services sur 10 en zone 2/3 avec prise d’initiative claire.',
    executionAndConditions:
      'Demi-terrain avec 3 réceptionneurs alignés en arc en fond/milieu de court, 1 passeur fixe en zone 2/3 et 2 serveurs dans le camp opposé (6 ballons). Au moment du service, celui sur qui la balle arrive annonce « J’ai ! » et relance en manchette haute pendant que ses deux voisins s’effacent et se préparent en soutien.',
    instructions: [
      'Règle des zones : toute balle tombant entre deux joueurs revient à celui qui la voit de face (ou au joueur de gauche par convention).',
      'Annoncer fort avant le franchissement du filet pour lever toute ambiguïté.'
    ],
    variables: {
      simplify: 'Services cuillère réguliers dans la moitié arrière.',
      complexify: 'Services tennis variés (courts aux 3 m et longs en ligne de fond).'
    },
    realizationCriteria: [
      'Communication vocale précoce et maintien de l’attention.',
      'Première touche haute donnant du temps au passeur.'
    ],
    successCriteria: [
      'Aucune balle tombée entre deux joueurs sans tentative de sauvetage.',
      'Passeur en mesure de distribuer en touche haute 7 fois sur 10.'
    ],
    differentiation: {
      beginner: 'Zones de responsabilité tracées à la craie ou par plots.',
      intermediate: 'Réception en arc + passe vers les deux ailes.',
      advanced: 'Organisation complète avec enchaînement réception → passe → attaque.'
    },
    commonErrors: [
      { error: 'Silence total entraînant le ballon tombé au milieu.', remediation: 'Imposer l’annonce obligatoire « Moi ! » ; tout silence donne le point au serveur.' },
      { error: 'Tous les joueurs reculent trop près du fond.', remediation: 'Placer la ligne de base à 5,5 m du filet.' }
    ],
    evaluationAndSafety: 'Rotation des postes (serveurs → réceptionneurs → passeur) toutes les 6 balles.',
    diagram: {
      court: 'volleyball',
      caption: 'Réception à 3 en arc vers le passeur Z2/3 face aux serveurs',
      actors: [
        { x: 64, y: 48, role: 'attacker', label: 'R5' },
        { x: 52, y: 100, role: 'attacker', label: 'R6' },
        { x: 64, y: 152, role: 'attacker', label: 'R1' },
        { x: 180, y: 120, role: 'passer', label: 'P' },
        { x: 374, y: 70, role: 'coach', label: 'S1' },
        { x: 374, y: 130, role: 'coach', label: 'S2' }
      ],
      arrows: [
        { x1: 366, y1: 72, x2: 72, y2: 146, type: 'shot' },
        { x1: 72, y1: 146, x2: 172, y2: 122, type: 'pass' }
      ]
    }
  },
  {
    id: 'vb-09',
    chapterId: 'volleyball',
    number: 9,
    theme: 'Manchette & Réception',
    title: 'Défense basse et sauvetage sur balle piquée',
    objective: 'Réagir vite à une balle rapide ou amortie en fléchissant bas pour maintenir l’échange.',
    goal: 'Relever 6 attaques sur 10 vers le centre du camp.',
    executionAndConditions:
      'Demi-terrain avec 2 défenseurs en zone arrière (postes 5 et 1), 1 cible en zone 3 et 1 attaquant/lanceur sur caisse ou au sol de l’autre côté du filet (5 ballons). L’attaquant frappe ou pousse des balles variées dans les 6 m ; les défenseurs en posture basse relèvent vers la zone centrale.',
    instructions: [
      'À l’impact de l’attaquant, rester immobile et très bas sur les pointes de pieds (« split-step »).',
      'Présenter un plateau souple pour amortir la vitesse de la balle.'
    ],
    variables: {
      simplify: 'Balles lancées à deux mains en trajectoire tendue modérée.',
      complexify: 'Alternance frappe rapide en fond de court et balle amortie derrière le filet.'
    },
    realizationCriteria: [
      'Centre de gravité abaissé sous le niveau des hanches au moment du déclenchement.',
      'Rebond orienté vers le haut du terrain (jamais tendu vers l’adversaire).'
    ],
    successCriteria: [
      'Sauver au moins 6 balles sur 10 en restant à l’intérieur du terrain.',
      'Réactivité immédiate sur les balles courtes aux 3 m.'
    ],
    differentiation: {
      beginner: 'Démarrage en position déjà fléchie face à l’attaquant.',
      intermediate: 'Lecture du bras du frappeur pour anticiper attaque forte ou amortie.',
      advanced: 'Relance immédiate après défense vers une contre-attaque en 3 touches.'
    },
    commonErrors: [
      { error: 'Rester droit jambes tendues pendant la prise d’élan adverse.', remediation: 'Exiger genoux fléchis mains devant les cuisses dès le saut du frappeur.' },
      { error: 'Reculer sous la pression d’une balle forte.', remediation: 'Tenir sa ligne et absorber avec les épaules relâchées.' }
    ],
    evaluationAndSafety: 'Port de genouillères recommandé si travail au sol ; ne pas frapper à bout portant.',
    diagram: {
      court: 'volleyball',
      caption: 'Posture basse de défense arrière face à l’attaque adverse',
      actors: [
        { x: 215, y: 55, role: 'defender', label: 'AT' },
        { x: 90, y: 55, role: 'attacker', label: 'D5' },
        { x: 90, y: 145, role: 'attacker', label: 'D1' },
        { x: 168, y: 100, role: 'target', label: 'Z3' }
      ],
      arrows: [
        { x1: 208, y1: 58, x2: 98, y2: 138, type: 'shot' },
        { x1: 96, y1: 140, x2: 162, y2: 104, type: 'pass' }
      ]
    }
  },
  {
    id: 'vb-10',
    chapterId: 'volleyball',
    number: 10,
    theme: 'Manchette & Réception',
    title: 'Circuit de transition Manchette + Passe + Renvoi',
    objective: 'Enchaîner individuellement réception en manchette et orientation collective en situation fluide.',
    goal: 'Stabiliser le jeu en 3 touches dès la mise en jeu sans rupture.',
    executionAndConditions:
      'Terrain complet avec 2 équipes de 4 joueurs (1 passeur fixe près du filet + 3 réceptionneurs-attaquants) et 1 ballon. Le jeu démarre par un service cuillère facile ; toute équipe qui valide 3 touches (manchette → passe haute → attaque/renvoi) avant de marquer double ses points.',
    instructions: [
      'Première touche obligatoirement en manchette haute vers le centre.',
      'Soutenir son coéquipier pour garantir la continuité jusqu’à la 3e touche.'
    ],
    variables: {
      simplify: 'La première balle peut être attrapée puis relancée en passe si elle est hors portée.',
      complexify: 'Service tennis libre et obligation de renvoyer par attaque sautée ou placée.'
    },
    realizationCriteria: [
      'Cohérence de la chaîne réception → passeur → frappeur.',
      'Maintien des 3 touches sur plus de la moitié des échanges.'
    ],
    successCriteria: [
      'Au moins 60 % des services réceptionnés sans point direct adverse.',
      'Score bonifié par les constructions à 3 touches.'
    ],
    differentiation: {
      beginner: 'Match 3c3 avec premier renvoi toléré en 2 touches.',
      intermediate: 'Match 4c4 avec bonus 3 touches.',
      advanced: '4c4 avec rotation complète du passeur à chaque changement de service.'
    },
    commonErrors: [
      { error: 'Manchette envoyée directement dans le camp opposé.', remediation: 'Réduire l’inclinaison du plateau en poussant uniquement vers le haut.' },
      { error: 'Passeur qui reste collé au milieu si la manchette est courte.', remediation: 'Passeur mobile prêt à courir vers toute première touche.' }
    ],
    evaluationAndSafety: 'Matchs en 15 points avec arbitrage élève sur grille d’observation.',
    diagram: {
      court: 'volleyball',
      caption: 'Enchaînement complet 4c4 : manchette (1) → passe haute (2) → renvoi placé (3)',
      actors: [
        { x: 65, y: 100, role: 'attacker', label: 'R6' },
        { x: 96, y: 48, role: 'attacker', label: 'A4' },
        { x: 96, y: 152, role: 'attacker', label: 'A2' },
        { x: 180, y: 92, role: 'passer', label: 'P' },
        { x: 280, y: 55, role: 'defender', label: 'B1' },
        { x: 315, y: 100, role: 'defender', label: 'B2' },
        { x: 280, y: 145, role: 'defender', label: 'B3' }
      ],
      arrows: [
        { x1: 72, y1: 100, x2: 172, y2: 94, type: 'pass' },
        { x1: 176, y1: 86, x2: 104, y2: 52, type: 'pass' },
        { x1: 104, y1: 48, x2: 335, y2: 145, type: 'shot' }
      ]
    }
  },
  {
    id: 'vb-11',
    chapterId: 'volleyball',
    number: 11,
    theme: 'Service & Mise en jeu',
    title: 'Service cuillère ciblé sur zones numérotées',
    objective: 'Maîtriser le lancer bas, le balancier rectiligne et la frappe paume dure au service cuillère.',
    goal: 'Réussir 8 services sur 10 en touchant la moitié de terrain visée.',
    executionAndConditions:
      'Terrain complet avec 4 tapis/cibles placés dans chaque camp (zones 1, 5, 6 et avant), 2 lignes de 6 serveurs derrière la ligne de fond (6 m pour débutants, 9 m réglementaire) avec 1 ballon par élève. Chacun sert 5 fois sur une cible annoncée puis traverse pour récupérer de l’autre côté.',
    instructions: [
      'Pied opposé au bras frappeur en avant, ballon tenu bas devant la hanche du bras frappeur.',
      'Lâcher légèrement (10 cm) et frapper avec le talon de la paume dans un balancier droit.'
    ],
    variables: {
      simplify: 'Avancer la ligne de service à 6 m du filet ou baisser le filet.',
      complexify: 'Service réglementaire derrière la ligne des 9 m en visant les couloirs latéraux.'
    },
    realizationCriteria: [
      'Ne pas lancer le ballon trop haut ni marcher sur la ligne avant l’impact.',
      'Accompagnement du bras frappeur en direction de la cible visée.'
    ],
    successCriteria: [
      '8 services réglementaires sur 10 franchissant le filet dans les limites.',
      'Au moins 5 sur 10 dans le secteur désigné.'
    ],
    differentiation: {
      beginner: 'Service depuis 6 m sans contrainte de cible précise.',
      intermediate: 'Service à 9 m vers moitié gauche ou droite du camp opposé.',
      advanced: 'Service précis sur joueur cible ou zone courte aux 3 mètres.'
    },
    commonErrors: [
      { error: 'Frapper avec les doigts mous au lieu du talon de la main.', remediation: 'Tendre la main ferme ou fermer le poing légèrement plat en initiation.' },
      { error: 'Lancer la balle devant le pied gauche au lieu du côté bras frappeur.', remediation: 'Aligner balle, épaule frappeuse et cible.' }
    ],
    evaluationAndSafety: 'Attendre le signal sonore de l’enseignant avant chaque salve collective de services et de ramassage.',
    diagram: {
      court: 'volleyball',
      caption: 'Salves alternées de service cuillère sur cibles Z1, Z5 et Z6',
      actors: [
        { x: 22, y: 40, role: 'attacker', label: 'S1' },
        { x: 22, y: 100, role: 'attacker', label: 'S2' },
        { x: 22, y: 160, role: 'attacker', label: 'S3' },
        { x: 332, y: 45, role: 'target', label: 'Z5' },
        { x: 344, y: 100, role: 'target', label: 'Z6' },
        { x: 332, y: 155, role: 'target', label: 'Z1' }
      ],
      arrows: [
        { x1: 30, y1: 42, x2: 326, y2: 46, type: 'shot' },
        { x1: 30, y1: 100, x2: 336, y2: 100, type: 'shot' },
        { x1: 30, y1: 158, x2: 326, y2: 154, type: 'shot' }
      ]
    }
  },
  {
    id: 'vb-12',
    chapterId: 'volleyball',
    number: 12,
    theme: 'Service & Mise en jeu',
    title: 'Service tennis : lancer vertical, armé et frappe flottante',
    objective: 'Déclencher un service haut (tennis) régulier, tendu et maîtrisé derrière la ligne des 9 m.',
    goal: 'Enchaîner un lancer régulier et une frappe haute bras tendu avec 70 % de réussite.',
    executionAndConditions:
      'Terrain complet avec 6 binômes face à face (1 ballon par binôme) : d’abord de part et d’autre du filet à 5 m puis recul progressif jusqu’aux 9 m. Le serveur s’exécute 5 fois pendant que le réceptionneur contrôle en manchette ou capture la balle.',
    instructions: [
      'Lancer le ballon verticalement devant l’épaule frappeuse (sans rotation), juste au-dessus de l’allonge du bras.',
      'Armer le coude haut derrière la tête, ouvrir la poitrine puis frapper centre ballon paume ouverte.'
    ],
    variables: {
      simplify: 'Travailler le lancer-rattraper au sol puis service à 6 m sans filet haut.',
      complexify: 'Service tennis flottant à 9 m visant les angles du fond de terrain.'
    },
    realizationCriteria: [
      'Lancer vertical reproductible (si le lancer est mauvais, laisser tomber la balle sans frapper).',
      'Frappe haute main ferme arrêtée net (service flottant) ou accompagnée.'
    ],
    successCriteria: [
      '7 services sur 10 validés dans le terrain opposé.',
      'Aucun franchissement de ligne avant contact.'
    ],
    differentiation: {
      beginner: 'Service cuillère sécurisé ou tennis à 6 m.',
      intermediate: 'Service tennis complet à 9 m dans le camp adverse.',
      advanced: 'Service flottant ciblant les zones de conflit entre deux réceptionneurs.'
    },
    commonErrors: [
      { error: 'Lancer derrière la tête obligeant à cambrer le dos.', remediation: 'Poser un repère au sol 30 cm devant le pied avant : la balle non frappée doit y tomber.' },
      { error: 'Frapper bras fléchi sous le niveau de la tête.', remediation: 'Exiger le contact au point le plus haut de l’extension.' }
    ],
    evaluationAndSafety: 'Éviter que les serveurs ne tirent sans que les partenaires d’en face ne soient attentifs.',
    diagram: {
      court: 'volleyball',
      caption: 'Progression du service tennis en binômes avec contrôle en réception',
      actors: [
        { x: 24, y: 45, role: 'attacker', label: 'S1' },
        { x: 24, y: 100, role: 'attacker', label: 'S2' },
        { x: 24, y: 155, role: 'attacker', label: 'S3' },
        { x: 325, y: 45, role: 'passer', label: 'R1' },
        { x: 325, y: 100, role: 'passer', label: 'R2' },
        { x: 325, y: 155, role: 'passer', label: 'R3' }
      ],
      arrows: [
        { x1: 32, y1: 45, x2: 318, y2: 45, type: 'shot' },
        { x1: 32, y1: 100, x2: 318, y2: 100, type: 'shot' },
        { x1: 32, y1: 155, x2: 318, y2: 155, type: 'shot' }
      ]
    }
  },
  {
    id: 'vb-13',
    chapterId: 'volleyball',
    number: 13,
    theme: 'Service & Mise en jeu',
    title: 'Duel service-réception avec pression du score',
    objective: 'Maintenir la qualité du service face à une véritable réception organisée et inverser les rôles sous pression.',
    goal: 'Marquer des points directs sans concéder de fautes de service gratuites.',
    executionAndConditions:
      'Terrain complet opposant une équipe de 3 serveurs (en rotation derrière les 9 m) et une équipe de 3 réceptionneurs + 1 passeur cible dans l’autre camp (4 ballons). Chaque service vaut : Ace ou faute de réception = +2 pts pour serveurs ; réception propre dans les mains du passeur = +1 pt pour réceptionneurs ; faute de service = +2 pts pour réceptionneurs.',
    instructions: [
      'Serveur : viser le joueur le plus excentré ou l’intervalle libre, mais sécuriser si l’équipe adverse mène.',
      'Réceptionneurs : communiquer avant le coup de sifflet et orienter haut vers le passeur.'
    ],
    variables: {
      simplify: 'Service cuillère uniquement avec bonus si cible touchée.',
      complexify: 'Service libre après sprint rapide depuis le filet (simulation d’effort en match).'
    },
    realizationCriteria: [
      'Rituel calme et reproductible du serveur avant chaque mise en jeu.',
      'Adaptation de la puissance selon l’enjeu du score.'
    ],
    successCriteria: [
      'Moins de 15 % de fautes de service directes.',
      'Plus de 65 % de réceptions exploitables pour l’équipe receveuse.'
    ],
    differentiation: {
      beginner: 'Service cuillère avec ligne rapprochée à 7 m.',
      intermediate: 'Choix libre cuillère/tennis à 9 m.',
      advanced: 'Imposer service flottant ou dirigé vers une zone précise.'
    },
    commonErrors: [
      { error: 'Prendre un risque excessif menant à 3 fautes de suite.', remediation: 'Appliquer la règle de sécurité : après 1 faute, service cuillère obligatoire.' },
      { error: 'Oublier de rentrer vite en défense après avoir servi.', remediation: 'Chaque serveur doit atteindre la ligne des 3 m ou sa zone défensive juste après la frappe.' }
    ],
    evaluationAndSafety: 'Arbitre élève vérifiant l’absence de faute de pied sur la ligne de fond.',
    diagram: {
      court: 'volleyball',
      caption: 'Duel tactique 3 serveurs vs 3 réceptionneurs + passeur cible',
      actors: [
        { x: 24, y: 75, role: 'coach', label: 'S1' },
        { x: 24, y: 125, role: 'coach', label: 'S2' },
        { x: 222, y: 100, role: 'passer', label: 'P' },
        { x: 325, y: 45, role: 'attacker', label: 'R1' },
        { x: 344, y: 100, role: 'attacker', label: 'R2' },
        { x: 325, y: 155, role: 'attacker', label: 'R3' }
      ],
      arrows: [
        { x1: 32, y1: 78, x2: 336, y2: 100, type: 'shot' },
        { x1: 336, y1: 100, x2: 230, y2: 100, type: 'pass' }
      ]
    }
  },
  {
    id: 'vb-14',
    chapterId: 'volleyball',
    number: 14,
    theme: 'Service & Mise en jeu',
    title: 'Service tactique et transition immédiate vers la défense',
    objective: 'Enchaîner sans temps mort le service, l’entrée dans le terrain et le placement défensif.',
    goal: 'Être déjà en posture basse défensive avant que l’adversaire ne touche la deuxième balle.',
    executionAndConditions:
      'Terrain complet avec 2 équipes de 4 contre 4 (1 ballon). L’équipe au service débute chaque point par un service réglementaire ; si le serveur n’est pas arrivé dans son carré défensif arrière avant la 2e touche adverse, son équipe perd le droit de contre-attaquer sur cet échange.',
    instructions: [
      'Enchaîner la frappe de service par un pas en avant immédiat vers sa zone arrière (zone 1 ou 5).',
      'Observer la qualité de la réception adverse pour anticiper si l’attaque sera forte ou gratuite.'
    ],
    variables: {
      simplify: 'Droit de rentrer uniquement jusqu’à la ligne des 6 m.',
      complexify: 'Service dirigé sur un joueur puis repli défensif croisé avec permutation.'
    },
    realizationCriteria: [
      'Fluidité du passage du geste technique de service à la course de placement.',
      'Arrêt dynamique en posture basse au moment de l’attaque adverse.'
    ],
    successCriteria: [
      '100 % des placements défensifs achevés avant le renvoi adverse.',
      'Continuité du jeu sur 3 touches.'
    ],
    differentiation: {
      beginner: 'Service cuillère puis entrée rapide.',
      intermediate: 'Service tennis + prise de poste défensif en losange.',
      advanced: 'Système 4c4 complet avec couverture et appel de balle.'
    },
    commonErrors: [
      { error: 'Rester derrière la ligne de fond pour admirer son service.', remediation: 'Donner un bonus de point si toute l’équipe est en poste avant le retour du ballon.' },
      { error: 'Entrer en marchant sans regarder l’adversaire.', remediation: 'Garder les yeux fixés sur le passeur opposé pendant le sprint d’entrée.' }
    ],
    evaluationAndSafety: 'Matchs à thème arbitrés ; vérification des placements avant chaque échange.',
    diagram: {
      court: 'volleyball',
      caption: 'Transition du serveur vers sa zone défensive pendant la réception adverse',
      actors: [
        { x: 24, y: 155, role: 'attacker', label: 'S1' },
        { x: 96, y: 55, role: 'attacker', label: 'A2' },
        { x: 165, y: 100, role: 'attacker', label: 'A3' },
        { x: 96, y: 145, role: 'cone', label: 'Poste S1' },
        { x: 222, y: 100, role: 'passer', label: 'P' },
        { x: 325, y: 145, role: 'defender', label: 'R1' }
      ],
      arrows: [
        { x1: 32, y1: 155, x2: 318, y2: 145, type: 'shot' },
        { x1: 32, y1: 155, x2: 88, y2: 145, type: 'run' },
        { x1: 318, y1: 142, x2: 228, y2: 104, type: 'pass' }
      ]
    }
  },
  {
    id: 'vb-15',
    chapterId: 'volleyball',
    number: 15,
    theme: 'Service & Mise en jeu',
    title: 'Défi collectif des 5 services consécutifs par équipe',
    objective: 'Construire la régularité et le sang-froid au service en situation de contrat collectif.',
    goal: 'Valider 5 services réussis d’affilée par les 5 joueurs d’une équipe avant l’équipe voisine.',
    executionAndConditions:
      'Terrain complet divisé en 2 couloirs de 4,5 m avec deux équipes de 5 joueurs chacune (5 ballons par équipe). Chaque joueur sert à tour de rôle ; si les 5 passent le filet sans faute dans la zone adverse, l’équipe gagne 1 set. En cas d’échec au 4e joueur, toute l’équipe réalise 5 squats rapides puis recommence à zéro.',
    instructions: [
      'Encourager le partenaire sous pression sans bruit parasite au moment du lancer.',
      'Choisir le service que l’on maîtrise à 90 % pour valider la série.'
    ],
    variables: {
      simplify: 'Contrat à 4 services réussis sur 5 ou ligne à 7 m.',
      complexify: 'Service obligatoire dans le dernier tiers du terrain adverse (entre 6 et 9 m).'
    },
    realizationCriteria: [
      'Concentration maintenue sur la routine respiratoire avant le lancer.',
      'Trajectoire haute et franche.'
    ],
    successCriteria: [
      'Réussir une série complète de 5/5 en moins de 3 minutes.',
      'Maintien de la technique malgré la pression du dernier serveur.'
    ],
    differentiation: {
      beginner: 'Service cuillère à 6–7 m autorisé.',
      intermediate: 'Service à 9 m libre.',
      advanced: 'Service tennis obligatoire pour les joueurs avancés.'
    },
    commonErrors: [
      { error: 'Précipitation du 5e serveur qui veut finir vite.', remediation: 'Imposer une inspiration calme et 2 rebonds au sol avant de lancer.' },
      { error: 'Tirs trop plats qui finissent dans la bande du filet.', remediation: 'Viser au moins 1,5 m au-dessus de la bande blanche.' }
    ],
    evaluationAndSafety: 'Travail dans le même sens ou couloirs séparés pour éviter les ballons croisés.',
    diagram: {
      court: 'volleyball',
      caption: 'Challenge collectif des 5 services en série sur deux couloirs parallèles',
      zones: [
        { x: 255, y: 18, w: 115, h: 78, label: 'Cible Eq 1', tone: 'blue' },
        { x: 255, y: 104, w: 115, h: 78, label: 'Cible Eq 2', tone: 'amber' }
      ],
      actors: [
        { x: 24, y: 55, role: 'attacker', label: 'Eq1' },
        { x: 24, y: 145, role: 'passer', label: 'Eq2' }
      ],
      arrows: [
        { x1: 32, y1: 55, x2: 315, y2: 55, type: 'shot' },
        { x1: 32, y1: 145, x2: 315, y2: 145, type: 'shot' }
      ]
    }
  },
  {
    id: 'vb-16',
    chapterId: 'volleyball',
    number: 16,
    theme: 'Attaque, Smash & Contre',
    title: 'Élan d’attaque en 3 pas (Gauche-Droite-Gauche) sans ballon',
    objective: 'Maîtriser l’élan d’attaque, le blocage des deux pieds et la détente verticale près du filet.',
    goal: 'Transformer la vitesse horizontale en saut vertical pur sans toucher le filet.',
    executionAndConditions:
      'Demi-terrain côté zone 4 et zone 2 avec 6 lattes ou cerceaux repères posés au sol à la ligne des 3 m jusqu’à 1 m du filet, 2 ballons tenus en hauteur par un passeur ou coach sur tabouret. Les attaquants passent en deux files : pas d’orientation gauche, puis grand pas droite-gauche explosif avec lancer des bras en arrière puis vers le haut.',
    instructions: [
      'Pour un droitier : petit pas gauche d’ajustement, puis grand pas ras droite-gauche qui freine et propulse vers le plafond.',
      'Lancer les deux bras loin derrière lors du dernier pas puis les fouetter vers le haut.'
    ],
    variables: {
      simplify: 'Saut simple avec toucher de balle tenue immobile par le partenaire.',
      complexify: 'Frapper une balle lancée en cloche haute par le passeur en zone 3.'
    },
    realizationCriteria: [
      'Pied droit orienté légèrement en travers pour bloquer l’avancée vers le filet.',
      'Zéro contact avec la bande du filet à la montée comme à l’atterrissage.'
    ],
    successCriteria: [
      'Rythme « pa… pa-pam » parfaitement audible sur les 3 derniers appuis.',
      'Point de contact bras tendu devant l’épaule.'
    ],
    differentiation: {
      beginner: 'Marques au sol obligatoires pour fixer les appuis droite-gauche.',
      intermediate: 'Frappe contrôlée à deux mains puis à une main en cloche.',
      advanced: 'Smash fouetté complet au-dessus d’un filet réglementaire.'
    },
    commonErrors: [
      { error: 'Sauter vers l’avant et finir dans le filet.', remediation: 'Placer une ligne limite à 80 cm du filet interdisant toute réception au-delà.' },
      { error: 'Frapper la balle derrière la tête.', remediation: 'Démarrer la course plus loin derrière la ligne des 3 m pour garder la balle devant soi.' }
    ],
    evaluationAndSafety: 'Insister sur l’atterrissage souple sur deux pieds (genoux fléchis) à bonne distance du filet.',
    diagram: {
      court: 'volleyball',
      caption: 'Apprentissage de l’élan 3 pas (G-D-G) et frappe haute en zones 4 et 2',
      actors: [
        { x: 118, y: 36, role: 'attacker', label: 'A4' },
        { x: 180, y: 100, role: 'passer', label: 'P' },
        { x: 118, y: 164, role: 'attacker', label: 'A2' },
        { x: 175, y: 48, role: 'cone', label: 'Appel' },
        { x: 175, y: 152, role: 'cone', label: 'Appel' }
      ],
      arrows: [
        { x1: 126, y1: 38, x2: 170, y2: 46, type: 'run' },
        { x1: 178, y1: 92, x2: 178, y2: 52, type: 'pass' },
        { x1: 176, y1: 48, x2: 318, y2: 142, type: 'shot' }
      ]
    }
  },
  {
    id: 'vb-17',
    chapterId: 'volleyball',
    number: 17,
    theme: 'Attaque, Smash & Contre',
    title: 'Attaque placée dans les espaces libres (Roll shot / Balle poussée)',
    objective: 'Privilégier la lecture tactique des espaces libres plutôt que la force brute en attaque.',
    goal: 'Marquer en visant les zones inoccupées du camp adverse par-dessus le contre ou dans les coins.',
    executionAndConditions:
      'Terrain complet avec 1 équipe de 3 attaquants (passeur + 2 ailiers) face à 2 défenseurs mobiles dans l’autre camp (4 ballons). Les défenseurs changent de placement (par exemple l’un monte court, l’autre recule à gauche) avant la passe ; l’attaquant doit poser ou frapper doucement dans la zone laissée libre.',
    instructions: [
      'Observer les défenseurs adverses dès la prise d’élan (pendant que la balle monte).',
      'Frapper balle roulée (roll shot) avec le poignet vers le fond ou amortir doucement aux 3 m.'
    ],
    variables: {
      simplify: 'Défenseurs figés dès le lancer de la passe.',
      complexify: 'Ajouter 1 contreur actif devant le filet obligeant à contourner ou lober.'
    },
    realizationCriteria: [
      'Même geste d’armé haut pour masquer l’intention jusqu’au dernier instant.',
      'Contrôle précis de la profondeur du renvoi.'
    ],
    successCriteria: [
      '7 balles sur 10 placées dans le quart de terrain libre.',
      'Moins de 2 balles sorties hors limites.'
    ],
    differentiation: {
      beginner: 'Renvoi placé sans saut (en appui au sol ou sur petite impulsion).',
      intermediate: 'Attaque placée sautée après passe haute.',
      advanced: 'Choix réel entre smash diagonal puissant et feinte lobée.'
    },
    commonErrors: [
      { error: 'Frapper les yeux fermés droit devant soi sur le défenseur.', remediation: 'Demander au partenaire d’annoncer « Fond ! » ou « Court ! » pour habituer au balayage visuel.' },
      { error: 'Pousser avec balle portée à deux mains.', remediation: 'Contact bref d’une seule main (phalanges ou paume souple).' }
    ],
    evaluationAndSafety: 'Rotation des rôles toutes les 5 attaques ; respect du non-franchissement de la ligne médiane.',
    diagram: {
      court: 'volleyball',
      caption: 'Lecture des espaces libres face à 2 défenseurs décalés',
      zones: [
        { x: 255, y: 112, w: 110, h: 66, label: 'Espace libre', tone: 'emerald' }
      ],
      actors: [
        { x: 180, y: 92, role: 'passer', label: 'P' },
        { x: 145, y: 40, role: 'attacker', label: 'A4' },
        { x: 255, y: 45, role: 'defender', label: 'D1' },
        { x: 332, y: 78, role: 'defender', label: 'D2' }
      ],
      arrows: [
        { x1: 175, y1: 86, x2: 175, y2: 46, type: 'pass' },
        { x1: 148, y1: 42, x2: 174, y2: 46, type: 'run' },
        { x1: 180, y1: 46, x2: 312, y2: 148, type: 'shot' }
      ]
    }
  },
  {
    id: 'vb-18',
    chapterId: 'volleyball',
    number: 18,
    theme: 'Attaque, Smash & Contre',
    title: 'Contre simple au filet et replacement de couverture',
    objective: 'Sauter verticalement devant l’attaquant avec les mains pénétrantes au-dessus du filet sans faute.',
    goal: 'Fermer l’axe d’attaque en toute sécurité et enchaîner le replacement en défense basse.',
    executionAndConditions:
      'Terrain complet équipé de 2 zones d’attaque en poste 4 et poste 2 (4 ballons). D’un côté, un lanceur envoie des balles hautes près du filet pour un attaquant qui frappe modérément ; de l’autre, deux contreurs s’alignent face au frappeur, sautent juste après son impulsion mains ouvertes puis reculent vite vers les 3 m.',
    instructions: [
      'Contreur : partir genoux fléchis à 40 cm du filet, mains devant les épaules.',
      'Pousser les mains vers le haut et légèrement par-dessus la bande sans jamais toucher le filet.'
    ],
    variables: {
      simplify: 'Contrer une balle lancée ou poussée doucement sans smash puissant.',
      complexify: 'Déplacement en pas chassés du centre (poste 3) vers l’aile (poste 4 ou 2) avant de sauter.'
    },
    realizationCriteria: [
      'Saut strictement vertical sans avancer les pieds sous le filet.',
      'Doigts écartés, poignets gainés pour renvoyer la balle vers le bas.'
    ],
    successCriteria: [
      'Zéro faute de filet ni d’empiétement sur 8 sauts.',
      'Replacement immédiat en posture basse après l’atterrissage.'
    ],
    differentiation: {
      beginner: 'Saut devant balle tenue à l’arrêt pour travailler le placement des mains.',
      intermediate: 'Contre simple à un joueur face à l’attaque prévisible.',
      advanced: 'Contre coordonné + enchaînement défense du partenaire derrière.'
    },
    commonErrors: [
      { error: 'Sauter trop tôt avant le frappeur.', remediation: 'Observer d’abord les épaules de l’attaquant et décoller juste après son pied d’appel.' },
      { error: 'Taper du plat des mains en reculant les bras (risque de filet).', remediation: 'Garder les mains gainées au-dessus du plan de la bande.' }
    ],
    evaluationAndSafety: 'Sécurité impérative : pas d’atterrissage sur la ligne médiane (risque d’entorse mutuelle).',
    diagram: {
      court: 'volleyball',
      caption: 'Placement et saut vertical du contre au filet puis replacement aux 3 m',
      actors: [
        { x: 180, y: 100, role: 'passer', label: 'P' },
        { x: 145, y: 45, role: 'attacker', label: 'AT' },
        { x: 214, y: 45, role: 'defender', label: 'C1' },
        { x: 214, y: 155, role: 'defender', label: 'C2' }
      ],
      arrows: [
        { x1: 180, y1: 92, x2: 180, y2: 50, type: 'pass' },
        { x1: 152, y1: 45, x2: 178, y2: 45, type: 'run' },
        { x1: 214, y1: 155, x2: 214, y2: 62, type: 'run' },
        { x1: 184, y1: 45, x2: 208, y2: 45, type: 'shot' }
      ]
    }
  },
  {
    id: 'vb-19',
    chapterId: 'volleyball',
    number: 19,
    theme: 'Attaque, Smash & Contre',
    title: 'Couverture d’attaque et attaque sur passe de contre-attaque',
    objective: 'Organiser les partenaires autour du frappeur pour récupérer un éventuel ballon contré.',
    goal: 'Ne perdre aucun point sur contre adverse et relancer immédiatement une seconde attaque.',
    executionAndConditions:
      'Demi-terrain avec 1 équipe complète de 4 joueurs en attaque (passeur + 2 ailiers + 1 arrière) face à 2 contreurs sur caisse stable ou au sol de l’autre côté (4 ballons). Quand l’ailier attaque, les 3 coéquipiers s’approchent en arc à 2,5 m pour récupérer la balle contrée et relancer.',
    instructions: [
      'Dès que la balle monte vers l’attaquant, ses équipiers s’avancent fléchis près du sol.',
      'En cas de contre, relever haut vers le centre pour permettre une nouvelle construction.'
    ],
    variables: {
      simplify: 'Un seul contreur passif qui dévie systématiquement la balle vers le camp attaquant.',
      complexify: 'Match 4c4 réel avec double bonus si un point est gagné après défense sur contre.'
    },
    realizationCriteria: [
      'Placement serré et bas des trois joueurs de couverture autour du point de frappe.',
      'Réactivité immédiate de l’arrière et du passeur.'
    ],
    successCriteria: [
      'Sauver 3 ballons contrés sur 5 et relancer en 3 touches.',
      'Communication active pendant toute la séquence.'
    ],
    differentiation: {
      beginner: 'Zones de couverture tracées au sol par 3 plots.',
      intermediate: 'Couverture réactive sur attaque en poste 4 ou poste 2.',
      advanced: 'Enchaînement complet défense → contre-attaque → couverture.'
    },
    commonErrors: [
      { error: 'Partenaires qui restent plantés en fond de court en regardant l’attaquant.', remediation: 'Imposer de toucher la ligne des 3 m au moment où l’attaquant décolle.' },
      { error: 'Couverture trop haute (debout) incapable de sauver une balle piquée.', remediation: 'Se mettre presque accroupi mains devant.' }
    ],
    evaluationAndSafety: 'Vérifier la stabilité des contreurs au sol ; aucune caisse glissante utilisée.',
    diagram: {
      court: 'volleyball',
      caption: 'Arc de couverture rapproché des 3 équipiers derrière l’attaquant en zone 4',
      actors: [
        { x: 184, y: 42, role: 'attacker', label: 'A4' },
        { x: 158, y: 80, role: 'passer', label: 'P' },
        { x: 118, y: 65, role: 'attacker', label: 'A6' },
        { x: 124, y: 26, role: 'attacker', label: 'A5' },
        { x: 214, y: 42, role: 'defender', label: 'C' }
      ],
      arrows: [
        { x1: 188, y1: 42, x2: 208, y2: 42, type: 'shot' },
        { x1: 208, y1: 42, x2: 162, y2: 76, type: 'pass' },
        { x1: 158, y1: 80, x2: 175, y2: 120, type: 'pass' }
      ]
    }
  },
  {
    id: 'vb-20',
    chapterId: 'volleyball',
    number: 20,
    theme: 'Attaque, Smash & Contre',
    title: 'Match de référence 4c4 / 6c6 avec rotations et grille',
    objective: 'Intégrer service, manchette, passe haute, attaque et défense dans le respect des rotations officielles.',
    goal: 'Construire le point en 3 touches dans un cadre compétitif arbitré par les pairs.',
    executionAndConditions:
      'Terrain complet réglementaire (18 × 9 m) opposant 2 équipes de 4 à 6 joueurs (1 ballon), avec 1 équipe en observation/arbitrage (1er arbitre, marqueur de rotation, 2 juges de ligne, observateurs sur grille). Sets en 15 points avec rotation horaire obligatoire à chaque reprise de service.',
    instructions: [
      'Respecter l’ordre de rotation au service et annoncer clairement chaque ballon.',
      'Rechercher l’organisation systématique en 3 touches (réception → passeur → attaquant).'
    ],
    variables: {
      simplify: 'Format 4 contre 4 avec bonus +1 pt sur tout point conclu après 3 touches.',
      complexify: 'Format 6 contre 6 complet avec contre autorisé pour les joueurs avant uniquement.'
    },
    realizationCriteria: [
      'Positionnement collectif adapté en réception et en défense.',
      'Respect strict des règles de touche, filet et rotation.'
    ],
    successCriteria: [
      'Arbitrage autonome sans intervention professorale.',
      'Plus de 50 % des attaques issues d’une construction à 3 touches.'
    ],
    differentiation: {
      beginner: 'Tolérance légère sur première manchette difficile en 4c4.',
      intermediate: 'Règlement scolaire officiel en 4c4 avec grille d’observation.',
      advanced: '6c6 avec spécialisation passeur/attaquants et contre.'
    },
    commonErrors: [
      { error: 'Oublier la rotation lors de la récupération du service.', remediation: 'Annonce systématique du serveur suivant par le marqueur élève.' },
      { error: 'Perte de cohésion après 2 points encaissés.', remediation: 'Instaurer un regroupement rapide de 5 secondes au centre entre les points.' }
    ],
    evaluationAndSafety: 'Évaluation à l’aide de la grille 1 ligne (Manchette / Touche / Service / Placement) et du calculateur ProfEPS.',
    diagram: {
      court: 'volleyball',
      caption: 'Situation de référence 6c6 avec rotations horaires et rôle des officiels',
      actors: [
        { x: 168, y: 40, role: 'attacker', label: 'A4' },
        { x: 168, y: 100, role: 'passer', label: 'A3' },
        { x: 168, y: 160, role: 'attacker', label: 'A2' },
        { x: 64, y: 40, role: 'attacker', label: 'A5' },
        { x: 64, y: 100, role: 'attacker', label: 'A6' },
        { x: 64, y: 160, role: 'attacker', label: 'A1' },
        { x: 232, y: 40, role: 'defender', label: 'B2' },
        { x: 232, y: 100, role: 'defender', label: 'B3' },
        { x: 232, y: 160, role: 'defender', label: 'B4' },
        { x: 336, y: 100, role: 'defender', label: 'B6' },
        { x: 200, y: 14, role: 'coach', label: 'Arb' }
      ],
      arrows: [
        { x1: 64, y1: 152, x2: 162, y2: 104, type: 'pass' },
        { x1: 168, y1: 92, x2: 168, y2: 48, type: 'pass' },
        { x1: 174, y1: 42, x2: 325, y2: 145, type: 'shot' }
      ]
    }
  }
];
