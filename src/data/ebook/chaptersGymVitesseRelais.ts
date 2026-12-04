import { SituationSheet } from './types';

export const GYMNASTIQUE_SITUATIONS: SituationSheet[] = [
  {
    id: 'gy-01',
    chapterId: 'gymnastique',
    number: 1,
    theme: 'Roulades & Rotations',
    title: 'Roulade avant groupée en plan incliné puis au sol',
    objective: 'Enrouler la colonne vertébrale en protégeant strictement la nuque et se relever dans l’axe.',
    goal: 'Réaliser 5 roulades avant fluides avec arrivée debout sans appui des mains au sol.',
    executionAndConditions:
      'Praticable ou bande de 3 tapis alignés (12 × 2 m) équipée d’un tremplin/plan incliné en mousse au départ, 1 pareur actif à genoux sur le côté pour un groupe de 6 élèves en rotation. L’élève pose les mains à plat largeur d’épaules, rentre le menton contre la poitrine, pousse des jambes et groupe serré jusqu’à se relever bras tendus.',
    instructions: [
      'Coller le menton sur le sternum (imaginer tenir une balle de tennis sous le menton) avant de pousser.',
      'Poser la base de la nuque et le haut du dos, jamais le sommet du crâne, puis attraper ses tibias pour revenir debout.'
    ],
    variables: {
      simplify: 'Démarrer sur plan incliné descendant pour faciliter le retour sur les pieds.',
      complexify: 'Enchaîner directement sur tapis plat horizontal en terminant par un saut droit extension.'
    },
    realizationCriteria: [
      'Dos arrondi homogène sans choc lombaire sonore sur le tapis.',
      'Mains posées à plat doigts pointés vers l’avant, coudes rentrés.'
    ],
    successCriteria: [
      '5 roulades axées sur 5 essais sans tomber en arrière ni dévier.',
      'Relèvement équilibré sans utiliser les mains pour se repousser.'
    ],
    differentiation: {
      beginner: 'Roulade sur plan incliné avec blocage d’une feuille ou foulard sous le menton.',
      intermediate: 'Roulade avant groupée complète sur tapis plat horizontal.',
      advanced: 'Roulade avant départ jambes tendues ou arrivée jambes écartées.'
    },
    commonErrors: [
      { error: 'Poser le sommet de la tête au sol (compression cervicale dangereuse).', remediation: 'Garder les yeux fixés sur son nombril tout au long de la rotation.' },
      { error: 'Se relever en s’aidant des mains derrière les fesses.', remediation: 'Projeter les épaules et les bras loin devant dès que les pieds touchent.' }
    ],
    evaluationAndSafety: 'Tapis impeccablement alignés sans espace ; parade latérale attentive au niveau de la nuque/bassin.',
    diagram: {
      court: 'gymnastique',
      caption: 'Atelier roulade avant axée sur bande de tapis avec pareur latéral',
      actors: [
        { x: 112, y: 100, role: 'attacker', label: 'G1' },
        { x: 165, y: 100, role: 'mat', label: 'Plan inc.' },
        { x: 245, y: 100, role: 'mat', label: 'Tapis' },
        { x: 200, y: 65, role: 'coach', label: 'Par' }
      ],
      arrows: [
        { x1: 120, y1: 100, x2: 280, y2: 100, type: 'run' }
      ]
    }
  },
  {
    id: 'gy-02',
    chapterId: 'gymnastique',
    number: 2,
    theme: 'Roulades & Rotations',
    title: 'Roulade arrière groupée par poussée active des mains',
    objective: 'Maîtriser le placement des mains près des oreilles et la poussée des bras pour libérer la nuque.',
    goal: 'Franchir la rotation arrière dans l’axe et arriver debout ou sur pieds sans blocage cervical.',
    executionAndConditions:
      'Bande de tapis plats + un plan incliné de descente sur lequel l’élève s’accroupit dos au sens du déplacement, 5 élèves par poste avec 1 pareur placé à hauteur du bassin. L’élève porte ses mains en « serveur de plateau » paumes vers le ciel derrière les épaules, roule en boule et pousse fort pour passer au-dessus de la tête.',
    instructions: [
      'Placer dès le départ les mains collées aux oreilles, pouces vers l’intérieur, paumes face au plafond.',
      'Pousser vigoureusement le tapis avec les deux bras au moment où les hanches montent au-dessus des épaules.'
    ],
    variables: {
      simplify: 'Travailler d’abord la bascule arrière (« culbuto ») avec pose des mains au sol sans passer.',
      complexify: 'Roulade arrière sur tapis plat horizontal puis arrivée jambes tendues écartées.'
    },
    realizationCriteria: [
      'Menton collé à la poitrine pour arrondir le dos.',
      'Poussée symétrique des deux bras dégageant entièrement la tête.'
    ],
    successCriteria: [
      'Passage droit dans l’axe sans rouler sur une seule épaule.',
      'Arrivée contrôlée sur les pieds 4 fois sur 5.'
    ],
    differentiation: {
      beginner: 'Roulade arrière sur pente descendante avec aide au bassin par le pareur.',
      intermediate: 'Roulade arrière groupée autonome sur tapis plat.',
      advanced: 'Roulade arrière piquée jambes tendues ou vers l’ATR.'
    },
    commonErrors: [
      { error: 'Oublier de placer les mains aux épaules (poids bloqué sur le cou).', remediation: 'Vérifier la position « oreilles entre les mains » avant de basculer.' },
      { error: 'Écarter les coudes et tourner de travers.', remediation: 'Rentrer les coudes vers l’intérieur parallèles.' }
    ],
    evaluationAndSafety: 'Parade obligatoire au bassin (soulever légèrement les hanches pendant la poussée des bras) ; arrêt immédiat en cas de douleur cervicale.',
    diagram: {
      court: 'gymnastique',
      caption: 'Roulade arrière sur plan incliné puis plat avec aide manuelle au bassin',
      actors: [
        { x: 278, y: 100, role: 'attacker', label: 'G1' },
        { x: 225, y: 100, role: 'mat', label: 'Pente' },
        { x: 145, y: 100, role: 'mat', label: 'Plat' },
        { x: 200, y: 140, role: 'coach', label: 'Par' }
      ],
      arrows: [
        { x1: 270, y1: 100, x2: 120, y2: 100, type: 'run' }
      ]
    }
  },
  {
    id: 'gy-03',
    chapterId: 'gymnastique',
    number: 3,
    theme: 'Roulades & Rotations',
    title: 'Roulade avant sautée progressive par-dessus boudin mousse',
    objective: 'Enchaîner un petit envol pieds joints et une roulade avant amortie après validation des prérequis et sous parade active.',
    goal: 'Franchir un boudin mousse bas (20–25 cm) puis amortir sur tapis épais sans jamais toucher l’obstacle ni poser la tête.',
    executionAndConditions:
      'Bande de réception composée d’un tapis épais (≥ 10 cm) sanglé devant un boudin mousse souple de 20–25 cm, précédée d’une zone d’appel balisée (6 élèves max par atelier, 1 pareur actif permanent). Prérequis obligatoires : roulade avant groupée fluide et silencieuse au sol validée. Le passage à 35–40 cm n’est autorisé qu’après 3 réceptions amorties consécutives bras fléchis et dos rond.',
    instructions: [
      'Décoller à deux pieds joints, regarder entre ses mains et les poser loin devant le boudin en fléchissant déjà les coudes.',
      'Menton collé au sternum dès la pose des mains pour rouler sur la nuque/épaules et se relever groupé.'
    ],
    variables: {
      simplify: 'Franchir une ligne plate au sol ou un tapis roulé de 10 cm avec arrêt en position groupée.',
      complexify: 'Uniquement après validation des 3 essais parfaits à 25 cm et sous double parade : relever l’obstacle mousse à 35–40 cm.'
    },
    realizationCriteria: [
      'Prérequis acquis : enroulement vertébral sans appui du sommet du crâne et gainage du tronc.',
      'Parade active : pareur latéral à genoux près de la zone de pose des mains, accompagnant l’épaule et le bassin.'
    ],
    successCriteria: [
      '3 passages consécutifs silencieux, sans choc brutal des poignets ni dos plat à 25 cm avant toute progression.',
      'Relèvement dynamique en équilibre dans l’axe du tapis.'
    ],
    differentiation: {
      beginner: 'Ligne au sol ou mousse de 10–15 cm avec tapis de réception épais et pareur.',
      intermediate: 'Envol par-dessus boudin mousse de 25 cm avec amorti bras fléchis validé.',
      advanced: 'Obstacle mousse 35–40 cm (après feu vert du professeur) et enchaînement saut droit.'
    },
    commonErrors: [
      { error: 'Sauter à cloche-pied ou poser les mains trop près de l’obstacle.', remediation: 'Revenir au saut de lapin sans obstacle et tracer des empreintes d’appui mains à 40 cm.' },
      { error: 'Bras verrouillés provoquant un écrasement sur le dos.', remediation: 'Travailler la chute faciale amortie sur tapis mousse épais avant de réessayer l’obstacle.' }
    ],
    evaluationAndSafety: 'Prérequis + pareur latéral + tapis épais ≥ 10 cm + boudin mousse mou obligatoires (zéro haie rigide) ; ne pas monter tant que l’amorti n’est pas maîtrisé.',
    diagram: {
      court: 'gymnastique',
      caption: 'Élan 3 pas + impulsion deux pieds par-dessus boudin mousse + roulade amortie',
      actors: [
        { x: 108, y: 100, role: 'attacker', label: 'G1' },
        { x: 180, y: 100, role: 'hurdle', label: 'Mousse' },
        { x: 245, y: 100, role: 'mat', label: 'Tapis' },
        { x: 215, y: 65, role: 'coach', label: 'Par' }
      ],
      arrows: [
        { x1: 116, y1: 100, x2: 270, y2: 100, type: 'run' }
      ]
    }
  },
  {
    id: 'gy-04',
    chapterId: 'gymnastique',
    number: 4,
    theme: 'Roulades & Rotations',
    title: 'Roulade avant jambes écartées et jambes tendues (piquée)',
    objective: 'Diversifier les formes de rotations avant pour valider des difficultés techniques supérieures.',
    goal: 'Arriver les jambes tendues écartées (ou jointes) et repousser le sol entre les jambes pour se redresser.',
    executionAndConditions:
      'Bande de tapis plats de 10 m, 5 élèves par file et 1 observateur-pareur sur le côté. Après une roulade avant axée, l’élève ouvre les jambes tendues très tard à la fin du roulé et pose les deux mains tout près du bassin entre les cuisses pour se relever en buste droit.',
    instructions: [
      'Garder les genoux absolument tendus et les pointes de pieds tirées dès le deuxième tiers de la roulade.',
      'Placer les mains très en arrière entre les jambes pour pousser les épaules vers le haut.'
    ],
    variables: {
      simplify: 'Surélévation de départ ou tapis épais avec arrivée assis jambes écartées.',
      complexify: 'Départ jambes tendues ET arrivée jambes écartées enchaînée vers une planche.'
    },
    realizationCriteria: [
      'Flexion maximale du tronc vers l’avant avant de pousser avec les mains.',
      'Extension nette des genoux jusqu’au redressement.'
    ],
    successCriteria: [
      'Redressement sans fléchir les genoux 3 fois sur 5.',
      'Fluidité continue sans pause assis au sol.'
    ],
    differentiation: {
      beginner: 'Arrivée jambes écartées avec aide des deux mains du pareur aux épaules.',
      intermediate: 'Roulade avant arrivée jambes écartées autonome.',
      advanced: 'Roulade avant jambes tendues serrées (piquée) arrivée debout.'
    },
    commonErrors: [
      { error: 'Ouvrir les jambes trop tôt (freine la rotation).', remediation: 'Garder les jambes groupées jusqu’à ce que le bas du dos touche le tapis.' },
      { error: 'Poser les mains trop loin devant les pieds.', remediation: 'Toucher presque ses talons avec les paumes entre les cuisses.' }
    ],
    evaluationAndSafety: 'Échauffement préalable des ischio-jambiers et adducteurs indispensable.',
    diagram: {
      court: 'gymnastique',
      caption: 'Roulade avant vers arrivée jambes écartées tendues sur bande de tapis',
      actors: [
        { x: 118, y: 100, role: 'attacker', label: 'G1' },
        { x: 195, y: 100, role: 'mat', label: 'Zone Roul.' },
        { x: 265, y: 100, role: 'target', label: 'Écart' },
        { x: 230, y: 65, role: 'coach', label: 'Par' }
      ],
      arrows: [
        { x1: 126, y1: 100, x2: 260, y2: 100, type: 'run' }
      ]
    }
  },
  {
    id: 'gy-05',
    chapterId: 'gymnastique',
    number: 5,
    theme: 'Roulades & Rotations',
    title: 'Enchaînement combiné de rotations avant/arrière avec demi-tour',
    objective: 'Lier plusieurs rotations sur un même axe sans perte d’équilibre ni arrêt parasite.',
    goal: 'Réaliser un enchaînement fluide (roulade avant → saut demi-tour → roulade arrière) dans le couloir.',
    executionAndConditions:
      'Bande de tapis de 12 × 2 m délimitée par deux lignes parallèles à la craie (couloir de 1 m de large), groupes de 5 élèves passant tour à tour. L’élève réalise une roulade avant, enchaîne un saut droit demi-tour stabilisé puis exécute immédiatement une roulade arrière.',
    instructions: [
      'À la fin de la roulade avant, garder les bras en l’air et fixer un point devant soi pour tourner proprement de 180°.',
      'Amortir le saut demi-tour en fléchissant déjà pour lancer la roulade arrière.'
    ],
    variables: {
      simplify: 'Marquer une pause équilibrée d’une seconde entre chaque élément.',
      complexify: 'Supprimer toute pause et enchaîner sur diagonale complète du praticable.'
    },
    realizationCriteria: [
      'Maintien dans la bande de 1 m de large du début à la fin.',
      'Continuité motrice fluide sans pas de rééquilibrage.'
    ],
    successCriteria: [
      'Zéro sortie de couloir ni chute latérale sur 3 passages.',
      'Liaison nette et esthétique des 3 phases.'
    ],
    differentiation: {
      beginner: 'Roulade avant + demi-tour marché + roulade arrière sur plan incliné.',
      intermediate: 'Roulade avant + saut demi-tour + roulade arrière au sol.',
      advanced: 'Roulade sautée + demi-tour + roulade arrière piquée.'
    },
    commonErrors: [
      { error: 'Perdre l’axe lors du demi-tour sauté.', remediation: 'Sauter verticalement bras collés aux oreilles et fixer le mur opposé.' },
      { error: 'Oublier la position des mains enchaînée à l’arrière.', remediation: 'Ramener les mains aux épaules pendant la flexion finale du demi-tour.' }
    ],
    evaluationAndSafety: 'Un élève à la fois sur la bande de tapis ; pareur prêt à l’entrée de la roulade arrière.',
    diagram: {
      court: 'gymnastique',
      caption: 'Liaison continue dans le couloir : Roulade AV → Saut 1/2 tour → Roulade AR',
      actors: [
        { x: 112, y: 100, role: 'attacker', label: '1' },
        { x: 180, y: 100, role: 'cone', label: '1/2 T' },
        { x: 255, y: 100, role: 'target', label: 'Fin' },
        { x: 215, y: 140, role: 'coach', label: 'Par' }
      ],
      arrows: [
        { x1: 120, y1: 100, x2: 175, y2: 100, type: 'run' },
        { x1: 185, y1: 100, x2: 248, y2: 100, type: 'run' }
      ]
    }
  },
  {
    id: 'gy-06',
    chapterId: 'gymnastique',
    number: 6,
    theme: 'Appuis renversés ATR & Roue',
    title: 'Alignement et poussée d’épaules en araignée contre le mur',
    objective: 'Construire le gainage abdominal-fessier et l’alignement mains-épaules-bassin pour préparer l’ATR.',
    goal: 'Maintenir un alignement vertical tendu ventre face au mur pendant 10 secondes sans cambrer.',
    executionAndConditions:
      'Espace le long d’un mur dégagé garni de tapis au sol (1 tapis par binôme de 2 élèves). L’élève pose les mains à 50 cm du mur, monte progressivement les pieds à reculons contre le mur jusqu’à la verticale complète, rentre le ventre et pousse vers le plafond pendant que le binôme contrôle l’alignement.',
    instructions: [
      'Regarder ses mains (tête neutre entre les bras), serrer fort fessiers et abdominaux pour supprimer le creux lombaire.',
      'Repousser le sol avec les épaules en verrouillant les coudes.'
    ],
    variables: {
      simplify: 'Monter les pieds à mi-hauteur (équerre à 90° sur banc ou mur) pendant 8 s.',
      complexify: 'Approcher les mains à 15 cm du mur pour aligner parfaitement corps vertical et décoller un pied après l’autre.'
    },
    realizationCriteria: [
      'Ligne droite oreilles-épaules-hanches-genoux-chevilles sans dos creux (« banane »).',
      'Descente contrôlée en marchant avec les mains et les pieds (ou quart de tour).'
    ],
    successCriteria: [
      'Tenir 10 secondes en alignement complet sans fléchir les bras.',
      'Zéro cambrure lombaire visible.'
    ],
    differentiation: {
      beginner: 'ATR dorsal incliné pieds sur plinth/banc bas (5 s).',
      intermediate: 'Montée ventre au mur à 30 cm pendant 10 s.',
      advanced: 'ATR complet contre mur avec décollement alternatif d’un talon (équilibre).'
    },
    commonErrors: [
      { error: 'Tête relevée vers l’arrière creusant le bas du dos.', remediation: 'Regarder uniquement l’espace entre les deux pouces.' },
      { error: 'Coudes qui plient par manque de tonus.', remediation: 'Pousser « grand vers le sol » avant de monter les jambes.' }
    ],
    evaluationAndSafety: 'Échauffement complet des poignets au préalable ; mur libre de tout radiateur ou objet saillant.',
    diagram: {
      court: 'gymnastique',
      caption: 'Travail postural d’alignement ventre au mur par binômes observateurs',
      actors: [
        { x: 135, y: 55, role: 'mat', label: 'Mur+Tapis' },
        { x: 135, y: 78, role: 'attacker', label: 'A1' },
        { x: 168, y: 78, role: 'coach', label: 'Par' },
        { x: 255, y: 55, role: 'mat', label: 'Mur+Tapis' },
        { x: 255, y: 78, role: 'attacker', label: 'A2' }
      ],
      arrows: []
    }
  },
  {
    id: 'gy-07',
    chapterId: 'gymnastique',
    number: 7,
    theme: 'Appuis renversés ATR & Roue',
    title: 'Montée à l’ATR avec parade à deux mains (Ciseaux / Tendu)',
    objective: 'Lancer la jambe libre à la verticale et rejoindre les pieds en haut grâce à la poussée de la jambe d’appel.',
    goal: 'Passer par la verticale alignée et tenir 2 secondes avec sécurité de parade.',
    executionAndConditions:
      'Deux postes sur bandes de tapis plats avec 1 gymnaste + 2 pareurs actifs (ou 1 pareur expert côté jambe d’impulsion) par trio. Le gymnaste fait une fente avant loin devant, pose les mains à plat largeur d’épaules, lance la jambe arrière tendue vers le haut et bloque à la verticale contre les mains du pareur.',
    instructions: [
      'Ne pas sauter des deux pieds : fente avant longue, pose des mains loin devant, lancer tendu de la jambe arrière.',
      'Pareur : se placer sur le côté, saisir cuisse ou hanche à deux mains pour bloquer le passage et empêcher le basculement.'
    ],
    variables: {
      simplify: 'Demi-ATR (montée à 45° puis retour en fente sur le pied d’appui).',
      complexify: 'ATR tenu 2 secondes sans contact puis retour en fente avant équilibrée.'
    },
    realizationCriteria: [
      'Alignement mains-épaules-hanches à la verticale sans dépasser.',
      'Retour maîtrisé sur le pied d’impulsion puis l’autre en fente haute.'
    ],
    successCriteria: [
      '3 passages complets par la verticale alignée sur 5 essais.',
      'Parade efficace assurant une descente douce.'
    ],
    differentiation: {
      beginner: 'Montée ciseau bas à 60° + retour.',
      intermediate: 'ATR complet stabilisé 2 s avec pareur en sécurité.',
      advanced: 'ATR autonome maintenu 2 s ou enchaîné en ATR-roulade avant.'
    },
    commonErrors: [
      { error: 'Poser les mains juste à côté des pieds (bloque la montée).', remediation: 'Tracer un repère au sol à 60 cm devant le pied avant pour la pose des mains.' },
      { error: 'Plier la jambe lancée en l’air.', remediation: 'Tendre la jambe arrière comme une flèche avant même que la seconde ne décolle.' }
    ],
    evaluationAndSafety: 'Apprendre la sortie en « quart de tour latéral » (passer une main) avant tout essai autonome pour ne jamais tomber sur le dos.',
    diagram: {
      court: 'gymnastique',
      caption: 'Montée en fente à l’ATR sur bande de tapis avec parade latérale au bassin',
      actors: [
        { x: 135, y: 100, role: 'attacker', label: 'G' },
        { x: 200, y: 100, role: 'mat', label: 'Mains' },
        { x: 200, y: 72, role: 'coach', label: 'Par 1' },
        { x: 200, y: 128, role: 'coach', label: 'Par 2' }
      ],
      arrows: [
        { x1: 144, y1: 100, x2: 192, y2: 100, type: 'run' }
      ]
    }
  },
  {
    id: 'gy-08',
    chapterId: 'gymnastique',
    number: 8,
    theme: 'Appuis renversés ATR & Roue',
    title: 'ATR-roulade avant sur tapis de réception',
    objective: 'Maîtriser la transition entre appui renversé vertical et enroulement avant sécurisé.',
    goal: 'Monter à l’ATR vertical puis fléchir doucement les bras et rentrer la tête pour rouler debout.',
    executionAndConditions:
      'Bande de tapis doublée d’un tapis souple de 5 cm sous la zone d’enroulement, groupes de 4 avec 1 pareur expérimenté aux hanches. L’élève monte en fente à l’ATR, marque un micro-blocage vertical, puis regarde son nombril, fléchit les coudes vers l’extérieur et pose le haut du dos pour rouler debout.',
    instructions: [
      'Attendre d’être bien droit à la verticale avant de déclencher la bascule en avant.',
      'Rentrer fermement le menton et plier les coudes doucement pour amortir la pose de la nuque.'
    ],
    variables: {
      simplify: 'Démarrer en demi-ATR depuis un plinth bas puis roulade.',
      complexify: 'Enchaîner directement ATR maintenu 1 s → roulade avant → saut droit.'
    },
    realizationCriteria: [
      'Aucun claquement du dos au sol lors de la descente.',
      'Jambes maintenues tendues jusqu’à la flexion des bras puis groupées vite.'
    ],
    successCriteria: [
      'Exécution silencieuse et fluide 4 fois sur 5.',
      'Sortie debout équilibrée.'
    ],
    differentiation: {
      beginner: 'ATR à 60° avec pareur contrôlant toute la descente.',
      intermediate: 'ATR-roulade groupée fluide.',
      advanced: 'ATR-roulade jambes tendues ou piquée.'
    },
    commonErrors: [
      { error: 'S’écraser à plat dos dès la montée.', remediation: 'Ne jamais laisser tomber les jambes en avant : freiner activement avec les bras.' },
      { error: 'Garder la tête levée en basculant.', remediation: 'Annoncer « Menton ! » dès le passage vertical.' }
    ],
    evaluationAndSafety: 'Parade obligatoire aux premières séances pour freiner les hanches lors de l’enroulement.',
    diagram: {
      court: 'gymnastique',
      caption: 'ATR-roulade avant : passage vertical puis amorti progressif sur tapis souple',
      actors: [
        { x: 118, y: 100, role: 'attacker', label: 'G' },
        { x: 185, y: 100, role: 'mat', label: 'ATR' },
        { x: 255, y: 100, role: 'mat', label: 'Roul.' },
        { x: 185, y: 68, role: 'coach', label: 'Par' }
      ],
      arrows: [
        { x1: 126, y1: 100, x2: 268, y2: 100, type: 'run' }
      ]
    }
  },
  {
    id: 'gy-09',
    chapterId: 'gymnastique',
    number: 9,
    theme: 'Appuis renversés ATR & Roue',
    title: 'La roue latérale alignée sur ligne droite (« Main-Main-Pied-Pied »)',
    objective: 'Réaliser une roue en passant par la verticale avec rythme régulier des 4 appuis sur une même ligne.',
    goal: 'Exécuter une roue droite jambes tendues sans dévier de la ligne tracée.',
    executionAndConditions:
      'Bande de tapis avec une ligne centrale de ruban adhésif (ou cordelette plate), 5 élèves par ligne et 1 pareur côté dos du gymnaste. Départ en fente face à la ligne, pose successive main-main-pied-pied alignés sur la ligne en gardant le bassin ouvert latéralement et les jambes bien écartées.',
    instructions: [
      'Imaginer glisser entre deux vitres étroites (ne jamais fermer les hanches).',
      'Rythme régulier audible : « Main 1, Main 2, Pied 1, Pied 2 ».'
    ],
    variables: {
      simplify: 'Franchir un petit banc/tapis plié (mains posées dessus) pour obliger à monter le bassin.',
      complexify: 'Roue lancée après sursaut préparatoire, suivie d’une deuxième roue ou rondade.'
    },
    realizationCriteria: [
      'Passage réel par la verticale (jambes au-dessus du bassin, pas sur le côté bas).',
      'Bras et jambes entièrement tendus pendant toute la traversée.'
    ],
    successCriteria: [
      '4 appuis alignés sur le ruban central 4 fois sur 5.',
      'Arrivée stabilisée en fente face à la direction de départ.'
    ],
    differentiation: {
      beginner: 'Roue par-dessus un tapis plié bas pour lever les hanches.',
      intermediate: 'Roue droite alignée sur ligne plate.',
      advanced: 'Roue à une main ou enchaînement roue-roulade / rondade.'
    },
    commonErrors: [
      { error: 'Passer les jambes bas sur le côté (roue de « grenouille »).', remediation: 'Demander au pareur de tenir les hanches vers le haut au passage vertical.' },
      { error: 'Poser les deux mains côte à côte en même temps.', remediation: 'Éloigner les mains l’une après l’autre le long de la ligne.' }
    ],
    evaluationAndSafety: 'Pareur placé derrière le dos du gymnaste, prêt à soutenir les hanches ; jamais du côté où passent les jambes.',
    diagram: {
      court: 'gymnastique',
      caption: 'Alignement Main-Main-Pied-Pied sur ruban central avec pareur côté dos',
      actors: [
        { x: 112, y: 100, role: 'attacker', label: 'Départ' },
        { x: 170, y: 100, role: 'cone', label: 'M1' },
        { x: 205, y: 100, role: 'cone', label: 'M2' },
        { x: 245, y: 100, role: 'cone', label: 'P1' },
        { x: 280, y: 100, role: 'cone', label: 'P2' },
        { x: 205, y: 132, role: 'coach', label: 'Par' }
      ],
      arrows: [
        { x1: 120, y1: 100, x2: 274, y2: 100, type: 'run' }
      ]
    }
  },
  {
    id: 'gy-10',
    chapterId: 'gymnastique',
    number: 10,
    theme: 'Appuis renversés ATR & Roue',
    title: 'La rondade : passage vertical et fermeture explosive (courbette)',
    objective: 'Transformer une prise d’élan vers l’avant en un rebond vertical pieds joints dos à la direction de course.',
    goal: 'Réaliser une rondade dynamique avec fermeture des jambes avant la pose au sol.',
    executionAndConditions:
      'Bande de 12 m avec 1 tapis fin de réception, file de 5 élèves avec 1 pareur aux hanches. Sursaut ras en avant, pose décalée des deux mains (seconde main tournée vers l’intérieur), regroupement rapide des deux jambes à la verticale puis repoussée dynamique des épaules (« courbette ») pour arriver pieds joints.',
    instructions: [
      'Poser la deuxième main tournée d’un quart de tour pour orienter le corps vers l’arrière.',
      'Pousser fort le sol avec les épaules pendant que les deux pieds se serrent pour rebondir haut.'
    ],
    variables: {
      simplify: 'Travailler d’abord la « courbette » : tomber d’un tapis surélevé vers l’ATR et repousser pieds joints.',
      complexify: 'Enchaîner directement rondade + saut droit ou saut groupé stabilisé.'
    },
    realizationCriteria: [
      'Fermeture des jambes avant l’atterrissage.',
      'Rebond immédiat vers le haut à la réception.'
    ],
    successCriteria: [
      'Arrivée dynamique pieds joints buste droit face au départ.',
      'Zéro chute en arrière sur les fesses.'
    ],
    differentiation: {
      beginner: 'Quart de tour final progressif sur une roue.',
      intermediate: 'Rondade après 2 pas d’élan + saut droit.',
      advanced: 'Rondade + saut demi-tour ou enchaînement arrière.'
    },
    commonErrors: [
      { error: 'Rester les bras au sol pendant que les pieds atterrissent.', remediation: 'Pousser vigoureusement le sol avec les poignets dès la verticale.' },
      { error: 'Jambes qui restent écartées à l’arrivée.', remediation: 'Serrer une feuille imaginaire entre les chevilles dès le sommet.' }
    ],
    evaluationAndSafety: 'Parade au niveau de la taille à la sortie ; sol antidérapant sous les mains.',
    diagram: {
      court: 'gymnastique',
      caption: 'Rondade sur bande de 12m suivie de rebond vertical pieds joints',
      actors: [
        { x: 108, y: 100, role: 'attacker', label: 'Élan' },
        { x: 185, y: 100, role: 'cone', label: 'Mains' },
        { x: 255, y: 100, role: 'target', label: 'Rebond' },
        { x: 225, y: 68, role: 'coach', label: 'Par' }
      ],
      arrows: [
        { x1: 116, y1: 100, x2: 248, y2: 100, type: 'run' }
      ]
    }
  },
  {
    id: 'gy-11',
    chapterId: 'gymnastique',
    number: 11,
    theme: 'Sauts & Équilibres',
    title: 'Équilibres statiques : Planche faciale, Arabesque et Trépied',
    objective: 'Maîtriser le placement du bassin, l’alignement postural et le maintien immobile de 2 à 3 secondes.',
    goal: 'Maintenir 3 équilibres différents pendant 3 secondes sans aucun sursaut de compensation.',
    executionAndConditions:
      'Espace praticable aménagé avec 4 tapis de sol répartis en îlots, binômes observateurs avec fiche de critères. Chaque élève enchaîne successivement : planche faciale sur un pied (jambe libre à l’horizontale), arabesque latérale, et trépied (tête + deux mains en triangle équilatéral, genoux sur coudes).',
    instructions: [
      'Fixer un point immobile au sol ou devant soi et contracter abdominaux et fessiers.',
      'Pour le trépied : former un vrai triangle entre le front (haut du front) et les deux mains à largeur d’épaules.'
    ],
    variables: {
      simplify: 'Planche à 45° et maintien de 2 secondes ; trépied avec pareur tenant les hanches.',
      complexify: 'Passer du trépied à l’extension complète en ATR ou enchaîner deux équilibres sans poser le pied.'
    },
    realizationCriteria: [
      'Jambes tendues, pointes de pieds tirées, regard fixe.',
      'Sortie maîtrisée sans chute latérale.'
    ],
    successCriteria: [
      '3 secondes d’immobilité chronométrées par le partenaire sur chaque figure.',
      'Alignement horizontal vérifié pour la planche.'
    ],
    differentiation: {
      beginner: 'Planche basse + chandelle jambes verticales.',
      intermediate: 'Planche horizontale + trépied groupé maintenu 3 s.',
      advanced: 'Planche Y ou passage trépied → montée tendue en ATR.'
    },
    commonErrors: [
      { error: 'Aligner les mains et la tête sur une même ligne au trépied (chute immédiate).', remediation: 'Dessiner un triangle à la craie sur tapis ou poser 3 repères pour le front et les mains.' },
      { error: 'Ouvrir la hanche en planche faciale.', remediation: 'Garder les deux crêtes iliaques parallèles au sol.' }
    ],
    evaluationAndSafety: 'Le partenaire compte à voix haute « 1-2-3 » et pare les hanches au trépied.',
    diagram: {
      court: 'gymnastique',
      caption: 'Ateliers d’équilibres statiques (Planche, Chandelle, Trépied) en binômes',
      actors: [
        { x: 135, y: 65, role: 'attacker', label: 'Eq1' },
        { x: 165, y: 65, role: 'coach', label: 'Obs1' },
        { x: 135, y: 135, role: 'attacker', label: 'Eq2' },
        { x: 165, y: 135, role: 'coach', label: 'Obs2' },
        { x: 255, y: 100, role: 'mat', label: 'Trépied' }
      ],
      arrows: []
    }
  },
  {
    id: 'gy-12',
    chapterId: 'gymnastique',
    number: 12,
    theme: 'Sauts & Équilibres',
    title: 'La chandelle verticale et transition vers pont / relevé',
    objective: 'Gainer la ceinture abdo-pelvienne à la verticale et contrôler le retour au sol.',
    goal: 'Maintenir une chandelle parfaitement droite pendant 3 secondes puis se relever sans les mains.',
    executionAndConditions:
      'Quatre tapis individuels disposés sur le praticable pour des binômes face à face. Depuis la position assise jambes tendues, l’élève roule en arrière sur les épaules, place les mains dans le bas du dos (coudes serrés au sol) ou bras tendus au tapis et pointe les pieds droit au plafond pendant 3 secondes.',
    instructions: [
      'Pousser les hanches au-dessus des épaules sans laisser les pieds partir derrière la tête.',
      'Serrer fessiers et jambes pour aligner chevilles-hanches-épaules, puis redescendre en roulant dynamique pour se lever debout.'
    ],
    variables: {
      simplify: 'Chandelle mains en soutien sous les reins.',
      complexify: 'Chandelle bras tendus au sol (sans soutien des mains) suivie d’un relevé direct sur une jambe ou deux pieds.'
    },
    realizationCriteria: [
      'Appui sur l’arrière des épaules et jamais sur le milieu du cou.',
      'Verticale tenue sans oscillation des jambes.'
    ],
    successCriteria: [
      '3 secondes d’alignement vertical contrôlé par le binôme.',
      'Relevé fluide vers la position debout sans aide des mains.'
    ],
    differentiation: {
      beginner: 'Soutien manuel des reins.',
      intermediate: 'Bras tendus au sol + relevé deux pieds.',
      advanced: 'Chandelle + ouverture écart ou relevé sur un pied en arabesque.'
    },
    commonErrors: [
      { error: 'Hanches fléchies en « banane » avec pieds au-dessus du visage.', remediation: 'Le binôme tient sa main à la verticale au-dessus des épaules pour servir de cible aux pointes.' },
      { error: 'Coudes écartés rendant l’appui instable.', remediation: 'Rapprocher les coudes l’un de l’autre derrière le dos.' }
    ],
    evaluationAndSafety: 'Tapis obligatoire sous le haut du dos ; éviter tout basculement violent sur les cervicales.',
    diagram: {
      court: 'gymnastique',
      caption: 'Chandelle verticale alignée 3s + contrôle visuel par le partenaire',
      actors: [
        { x: 140, y: 65, role: 'mat', label: 'Tapis 1' },
        { x: 140, y: 135, role: 'mat', label: 'Tapis 2' },
        { x: 255, y: 65, role: 'mat', label: 'Tapis 3' },
        { x: 255, y: 135, role: 'mat', label: 'Tapis 4' },
        { x: 168, y: 65, role: 'coach', label: 'Obs' }
      ],
      arrows: []
    }
  },
  {
    id: 'gy-13',
    chapterId: 'gymnastique',
    number: 13,
    theme: 'Sauts & Équilibres',
    title: 'Sauts gymniques : groupé, écart, ciseau et demi-tour',
    objective: 'Développer la détente verticale, l’amplitude gestuelle en l’air et la réception stabilisée (« planter »).',
    goal: 'Exécuter 4 sauts gymniques codifiés avec amplitude maximale et réception immobile de 2 secondes.',
    executionAndConditions:
      'Praticable (12 × 12 m) divisé en 3 lignes de passage de 4 élèves chacune, précédées d’un temps de prise d’élan (pas chassé ou sautillé). Les élèves exécutent successivement sur la diagonale : saut groupé (genoux poitrine), saut écart latéral/frontal, saut de ciseau (ou chat) et saut vertical 360°.',
    instructions: [
      'Prendre l’impulsion jambes tendues-chevilles toniques et monter les bras hauts.',
      'À l’atterrissage, amortir chevilles-genoux-hanches bras devant et bloquer sans faire un seul petit pas (« planter »).'
    ],
    variables: {
      simplify: 'Sauts à l’arrêt avec 180° ou saut groupé simple.',
      complexify: 'Enchaîner deux sauts différents (ex. pas chassé + saut de chat + saut 360°) sans pas d’arrêt.'
    },
    realizationCriteria: [
      'Montée des genoux vers la poitrine (et non talonnage vers les fesses) sur le saut groupé.',
      'Réception silencieuse et stabilisée 2 secondes.'
    ],
    successCriteria: [
      'Amplitude visible (jambes à l’horizontale en saut groupé/écart).',
      'Zéro pas de rééquilibrage sur 3 sauts sur 4.'
    ],
    differentiation: {
      beginner: 'Sauts droits et sauts groupés simples sur place.',
      intermediate: 'Saut ciseau, saut écart et 180° après pas chassé.',
      advanced: 'Saut 360° ou grand jeté jambes tendues 135°+.'
    },
    commonErrors: [
      { error: 'Atterrir jambes raides avec choc violent aux genoux.', remediation: 'Exiger un amorti silencieux (« réception de chat ») en demi-squat.' },
      { error: 'Baisser la tête et les épaules en saut groupé.', remediation: 'Garder le buste droit et monter les genoux vers les mains.' }
    ],
    evaluationAndSafety: 'Praticable ou tapis mousse fermes ; vérification de l’espace libre avant chaque ligne.',
    diagram: {
      court: 'gymnastique',
      caption: 'Traversées en lignes sur diagonales pour sauts groupés, écart, ciseau et tours',
      actors: [
        { x: 118, y: 160, role: 'attacker', label: 'L1' },
        { x: 118, y: 120, role: 'attacker', label: 'L2' },
        { x: 118, y: 80, role: 'attacker', label: 'L3' },
        { x: 275, y: 42, role: 'target', label: 'Arrivée' }
      ],
      arrows: [
        { x1: 126, y1: 158, x2: 272, y2: 46, type: 'run' },
        { x1: 126, y1: 120, x2: 275, y2: 120, type: 'run' },
        { x1: 126, y1: 80, x2: 275, y2: 80, type: 'run' }
      ]
    }
  },
  {
    id: 'gy-14',
    chapterId: 'gymnastique',
    number: 14,
    theme: 'Sauts & Équilibres',
    title: 'Souplesse active et passage du pont sécurisé',
    objective: 'Mobiliser l’ouverture des épaules et l’extension thoracique pour accéder aux éléments arrière.',
    goal: 'Réaliser un pont poussé bras tendus avec ouverture d’épaules au-dessus des mains.',
    executionAndConditions:
      'Tapis individuels au sol en binômes (1 gymnaste + 1 pareur aidant sous les épaules). Allongé sur le dos, pieds près des fesses, mains à plat près des oreilles doigts vers les épaules, l’élève pousse avec les bras et les jambes en montant la poitrine vers le mur derrière les mains pendant 3 secondes.',
    instructions: [
      'Pousser la poitrine et les aisselles au-dessus des poignets pour ne pas concentrer la courbure dans le bas du dos.',
      'Redescendre doucement en rentrant le menton puis enrouler les genoux sur la poitrine (contre-posture).'
    ],
    variables: {
      simplify: 'Pont mains surélevées sur un plinth ou tapis empilé de 20 cm.',
      complexify: 'Décoller une jambe tendue vers le plafond en équilibre sur le pont ou basculer en souplesse arrière avec parade.'
    },
    realizationCriteria: [
      'Coudes complètement verrouillés et poids transféré sur les mains.',
      'Contre-posture systématique dos rond après chaque pont.'
    ],
    successCriteria: [
      'Maintien bras tendus 3 secondes sans douleur lombaire.',
      'Ouverture thoracique nette.'
    ],
    differentiation: {
      beginner: 'Mains surélevées sur tapis plié.',
      intermediate: 'Pont complet au sol maintenu 3 secondes.',
      advanced: 'Descente au pont depuis debout contre mur puis souplesse arrière avec parade.'
    },
    commonErrors: [
      { error: 'Casser uniquement le bas du dos avec épaules loin derrière les mains.', remediation: 'Demander au pareur de tirer doucement les épaules au-dessus des poignets.' },
      { error: 'Oublier la contre-posture après l’effort.', remediation: 'Faire 5 secondes de boule groupée dos rond après chaque essai.' }
    ],
    evaluationAndSafety: 'Échauffement obligatoire du dos et des épaules ; aucune traction forcée du pareur.',
    diagram: {
      court: 'gymnastique',
      caption: 'Ateliers ouverture épaules et pont sécurisé avec contre-posture obligatoire',
      actors: [
        { x: 155, y: 70, role: 'mat', label: 'Pont 1' },
        { x: 185, y: 70, role: 'coach', label: 'Par 1' },
        { x: 155, y: 130, role: 'mat', label: 'Pont 2' },
        { x: 185, y: 130, role: 'coach', label: 'Par 2' }
      ],
      arrows: []
    }
  },
  {
    id: 'gy-15',
    chapterId: 'gymnastique',
    number: 15,
    theme: 'Sauts & Équilibres',
    title: 'Parcours des 4 familles gymniques sans arrêt',
    objective: 'Enchaîner un élément de chaque grande famille (rotation, appui renversé, saut, équilibre) avec propreté.',
    goal: 'Traverser les 4 ateliers continus sur une même ligne en maintenant la tension corporelle.',
    executionAndConditions:
      'Deux longs couloirs de praticable (12 × 2 m chacun) découpés en 4 stations successives : (1) Roulade avant, (2) Saut groupé ou demi-tour, (3) Roue ou ATR court, (4) Planche faciale maintenue 2 s. Cinq élèves par couloir passent en continu avec un observateur à la sortie.',
    instructions: [
      'Ne pas relâcher le gainage entre deux éléments : marcher ou courir sur demi-pointes, bras placés.',
      'Marquer nettement les 2 secondes sur l’équilibre final.'
    ],
    variables: {
      simplify: 'Choix libre d’éléments de base à chaque station.',
      complexify: 'Imposer une liaison chorégraphique (pas chassés, attitude) entre chaque station.'
    },
    realizationCriteria: [
      'Fluidité des transitions sans pas de réajustement disgracieux.',
      'Finition soignée bras hauts au début et à la fin.'
    ],
    successCriteria: [
      '4 éléments validés sur un même passage sans faute majeure.',
      'Durée totale maîtrisée entre 15 et 20 secondes.'
    ],
    differentiation: {
      beginner: 'Éléments simples (roulade AV + saut 180° + roue tapis + planche).',
      intermediate: 'Éléments complets en ligne sans hésitation.',
      advanced: 'Ajout d’une difficulté supérieure (roulade AR piquée ou ATR-roulade).'
    },
    commonErrors: [
      { error: 'S’arrêter, ajuster son vêtement ou marcher normalement entre deux tapis.', remediation: 'Considérer tout le parcours comme un exercice continu jusqu’au salut final.' },
      { error: 'Oublier les 2 secondes de l’équilibre.', remediation: 'Compter à voix haute « 1001, 1002 » avant de saluer.' }
    ],
    evaluationAndSafety: 'Un gymnaste à la fois sur le couloir ; pareur attentif à la station ATR/Roue.',
    diagram: {
      court: 'gymnastique',
      caption: 'Parcours continu des 4 familles gymniques sur bande de 12 mètres',
      actors: [
        { x: 112, y: 100, role: 'attacker', label: 'Roul.' },
        { x: 165, y: 100, role: 'cone', label: 'Saut' },
        { x: 220, y: 100, role: 'mat', label: 'ATR' },
        { x: 275, y: 100, role: 'target', label: 'Planc.' },
        { x: 220, y: 68, role: 'coach', label: 'Par' }
      ],
      arrows: [
        { x1: 120, y1: 100, x2: 268, y2: 100, type: 'run' }
      ]
    }
  },
  {
    id: 'gy-16',
    chapterId: 'gymnastique',
    number: 16,
    theme: 'Liaisons, Enchaînement & Parade',
    title: 'Atelier parade active : placement, saisies et communication',
    objective: 'Savoir parer efficacement ses camarades en sécurité sur roulade arrière, ATR et roue.',
    goal: 'Accompagner chaque camarade de son groupe sur 3 éléments distincts avec la saisie exacte.',
    executionAndConditions:
      'Trois îlots pédagogiques sur le praticable : Îlot 1 (roulade arrière), Îlot 2 (ATR au sol), Îlot 3 (roue latérale) ; trios (1 gymnaste + 1 pareur + 1 vérificateur). Le pareur démontre le placement des pieds, la prise manuelle sans serrer les articulations et l’accompagnement jusqu’à la stabilisation.',
    instructions: [
      'Toujours se placer en fente stable sur le côté (jamais dans l’axe des jambes qui passent).',
      'Accompagner la rotation au niveau du bassin/taille, sans tirer brutalement.'
    ],
    variables: {
      simplify: 'Parer un geste réalisé lentement ou à amplitude réduite.',
      complexify: 'Réagir à une perte d’équilibre simulée à l’ATR en accompagnant la sortie quart de tour.'
    },
    realizationCriteria: [
      'Vigilance continue du pareur jusqu’à ce que le gymnaste ait posé les deux pieds.',
      'Communication préalable (« Prêt ? » / « C’est bon ! »).'
    ],
    successCriteria: [
      'Placements de sécurité et saisies validés sur les 3 ateliers (au moins 5 essais sur 6).',
      'Aucun incident ni chute non contrôlée.'
    ],
    differentiation: {
      beginner: 'Parade à deux pareurs (un de chaque côté).',
      intermediate: 'Parade autonome par un seul pareur.',
      advanced: 'Parade sur liaisons rapides (ATR-roulade ou rondade).'
    },
    commonErrors: [
      { error: 'Pareur distrait qui regarde ailleurs ou recule par peur.', remediation: 'Responsabiliser le rôle de pareur dans la grille d’évaluation.' },
      { error: 'Attraper par les chevilles ou les poignets en déséquilibre.', remediation: 'Saisir exclusivement la taille, les hanches ou l’épaule/bassin.' }
    ],
    evaluationAndSafety: 'Le rôle de pareur est évalué avec la même importance que celui de gymnaste.',
    diagram: {
      court: 'gymnastique',
      caption: 'Formation à la parade active sur 3 ateliers tournants (Roulade AR, ATR, Roue)',
      actors: [
        { x: 135, y: 65, role: 'mat', label: 'I1: RAR' },
        { x: 135, y: 135, role: 'mat', label: 'I2: ATR' },
        { x: 245, y: 100, role: 'mat', label: 'I3: Roue' },
        { x: 165, y: 65, role: 'coach', label: 'P1' },
        { x: 165, y: 135, role: 'coach', label: 'P2' },
        { x: 245, y: 135, role: 'coach', label: 'P3' }
      ],
      arrows: []
    }
  },
  {
    id: 'gy-17',
    chapterId: 'gymnastique',
    number: 17,
    theme: 'Liaisons, Enchaînement & Parade',
    title: 'Liaisons gymniques et occupation des diagonales/médianes',
    objective: 'Supprimer les temps morts entre éléments en utilisant déplacements dansés, tours et attitudes.',
    goal: 'Tracer un parcours occupant au moins deux directions du praticable avec transitions fluides.',
    executionAndConditions:
      'Praticable carré (12 × 12 m) balisé par 4 plots aux coins ; groupes de 4 élèves créant une séquence de 20 secondes liant 3 éléments simples par des pas chassés, demi-tours sur demi-pointe, attitudes ou fentes esthétiques.',
    instructions: [
      'Ne jamais marcher « les bras ballants » entre deux figures : placer bras, port de tête et pointes de pieds.',
      'Utiliser les changements de direction (diagonale puis ligne droite ou cercle) pour mettre en valeur chaque élément.'
    ],
    variables: {
      simplify: 'Liaison imposée sur deux lignes droites parallèles.',
      complexify: 'Création originale sur musique ou rythme frappé incluant sauts et changement de niveau (sol/debout).'
    },
    realizationCriteria: [
      'Continuité rythmique sans coupure ni hésitation.',
      'Occupation d’au moins 75 % de la surface du praticable.'
    ],
    successCriteria: [
      'Zéro temps d’arrêt injustifié (hors équilibres 2 s).',
      'Forte expressivité et tenue posturale.'
    ],
    differentiation: {
      beginner: 'Liaison simple guidée (pas chassé + fente + demi-tour).',
      intermediate: 'Liaison personnalisée entre 4 éléments sur 2 axes.',
      advanced: 'Chorégraphie fluide synchronisée avec changements de rythme.'
    },
    commonErrors: [
      { error: 'Faire tous ses éléments en ligne droite sur 4 mètres au centre.', remediation: 'Obliger de passer près de 3 plots d’angle différents.' },
      { error: 'Regarder ses pieds pendant les déplacements.', remediation: 'Fixer la ligne d’horizon et sourire/assumer sa posture.' }
    ],
    evaluationAndSafety: 'Un passage à la fois sur le praticable pour éviter les croisements.',
    diagram: {
      court: 'gymnastique',
      caption: 'Tracé d’occupation du praticable 12×12m en diagonale et médiane',
      actors: [
        { x: 112, y: 170, role: 'attacker', label: 'Dép' },
        { x: 200, y: 100, role: 'cone', label: 'El.1' },
        { x: 286, y: 30, role: 'cone', label: 'El.2' },
        { x: 286, y: 170, role: 'target', label: 'Fin' }
      ],
      arrows: [
        { x1: 118, y1: 165, x2: 194, y2: 104, type: 'run' },
        { x1: 204, y1: 96, x2: 280, y2: 36, type: 'run' },
        { x1: 286, y1: 36, x2: 286, y2: 162, type: 'run' }
      ]
    }
  },
  {
    id: 'gy-18',
    chapterId: 'gymnastique',
    number: 18,
    theme: 'Liaisons, Enchaînement & Parade',
    title: 'Construction de l’enchaînement individuel sur fiche contrat',
    objective: 'Sélectionner des difficultés adaptées à son potentiel réel pour maximiser la note d’exécution et de difficulté.',
    goal: 'Concevoir et mémoriser un enchaînement complet de 6 à 7 éléments respectant le contrat choisi.',
    executionAndConditions:
      'Praticable découpé en 3 zones d’entraînement parallèles avec fiches-contrat et crayons pour chaque élève (travail en binômes coach-gymnaste). L’élève choisit ses 6 à 7 éléments parmi les familles (A à E selon son niveau), trace son plan au sol et répète trois fois pour stabiliser.',
    instructions: [
      'Ne choisir que des éléments maîtrisés avec propreté (mieux vaut un B parfaitement tendu qu’un C chuté).',
      'Vérifier la présence d’au moins une rotation avant, une rotation arrière, un appui renversé, un équilibre et un saut.'
    ],
    variables: {
      simplify: 'Enchaînement de 5 éléments sur bande linéaire unique.',
      complexify: 'Enchaînement de 7 éléments sur l’ensemble du praticable avec au moins 2 difficultés élevées liées.'
    },
    realizationCriteria: [
      'Cohérence logique de l’ordre des éléments (ex. rondade en fin de diagonale).',
      'Mémorisation totale sans regarder sa fiche.'
    ],
    successCriteria: [
      'Plan écrit validé par le binôme et l’enseignant.',
      'Exécution complète sans oubli ni sortie de zone.'
    ],
    differentiation: {
      beginner: 'Contrat simplifié à dominante A et B.',
      intermediate: 'Contrat standard équilibré (A, B et C).',
      advanced: 'Contrat ambitieux incluant éléments C/D/E et liaisons acrobatiques.'
    },
    commonErrors: [
      { error: 'Empiler des éléments sans lien logique.', remediation: 'Alterner éléments au sol, appuis renversés et déplacements debout.' },
      { error: 'Choisir une figure trop risquée non maîtrisée.', remediation: 'Exiger 3 réussites propres à l’atelier avant d’intégrer l’élément.' }
    ],
    evaluationAndSafety: 'Aucun élément acrobatique aérien dangereux (salto) autorisé ; respect des zones d’échauffement.',
    diagram: {
      court: 'gymnastique',
      caption: 'Conception et répétition en binômes sur 3 zones parallèles du praticable',
      actors: [
        { x: 132, y: 50, role: 'attacker', label: 'G1' },
        { x: 132, y: 100, role: 'attacker', label: 'G2' },
        { x: 132, y: 150, role: 'attacker', label: 'G3' },
        { x: 268, y: 50, role: 'coach', label: 'C1' },
        { x: 268, y: 100, role: 'coach', label: 'C2' },
        { x: 268, y: 150, role: 'coach', label: 'C3' }
      ],
      arrows: [
        { x1: 140, y1: 50, x2: 256, y2: 50, type: 'run' },
        { x1: 140, y1: 100, x2: 256, y2: 100, type: 'run' },
        { x1: 140, y1: 150, x2: 256, y2: 150, type: 'run' }
      ]
    }
  },
  {
    id: 'gy-19',
    chapterId: 'gymnastique',
    number: 19,
    theme: 'Liaisons, Enchaînement & Parade',
    title: 'Jugement croisé par les pairs : observer et corriger',
    objective: 'Identifier les fautes d’exécution (jambes fléchies, arrêts, déséquilibres) pour réguler son propre passage.',
    goal: 'Évaluer avec justesse l’enchaînement d’un camarade et proposer un conseil d’amélioration précis.',
    executionAndConditions:
      'Praticable complet avec table de juges élèves (3 juges assis devant un côté du praticable équipés de grilles d’observation) et 1 gymnaste en passage blanc. Après le passage, les juges annoncent leurs observations sur les 4 critères (Amplitude, Tenue, Liaisons, Réception) avant un second passage correctif.',
    instructions: [
      'Juge : observer l’ensemble du corps (pointes, genoux, dos) et noter un point fort + un point à corriger.',
      'Gymnaste : saluer le jury avant et après l’enchaînement.'
    ],
    variables: {
      simplify: 'Observer uniquement deux critères (Tenue + Réception).',
      complexify: 'Double jury (Difficulté + Exécution) vérifiant le contrat annoncé.'
    },
    realizationCriteria: [
      'Concordance entre l’observation élève et les défauts réels du passage.',
      'Amélioration mesurable lors du deuxième essai.'
    ],
    successCriteria: [
      'Feedback constructif et précis formulé après chaque passage.',
      'Correction effective d’au moins un défaut sur le passage 2.'
    ],
    differentiation: {
      beginner: 'Grille simplifiée oui/non sur 4 critères.',
      intermediate: 'Grille complète d’observation avec conseil technique.',
      advanced: 'Calcul complet des difficultés validées + déductions d’exécution.'
    },
    commonErrors: [
      { error: 'Juges indulgents ou imprécis (« c’était bien »).', remediation: 'Exiger un exemple concret par critère (« genou plié à la roue »).' },
      { error: 'Oublier le salut officiel au début et à la fin.', remediation: 'Conditionner le début du chrono/passage au salut clair.' }
    ],
    evaluationAndSafety: 'Silence respectueux pendant le passage du gymnaste ; aucune parade sur passage sans danger sauf demande préalable.',
    diagram: {
      court: 'gymnastique',
      caption: 'Passage blanc devant jury d’élèves avec grille d’observation croisée',
      actors: [
        { x: 120, y: 155, role: 'attacker', label: 'Gym' },
        { x: 165, y: 184, role: 'coach', label: 'J1' },
        { x: 200, y: 184, role: 'coach', label: 'J2' },
        { x: 235, y: 184, role: 'coach', label: 'J3' }
      ],
      arrows: [
        { x1: 126, y1: 150, x2: 270, y2: 40, type: 'run' },
        { x1: 270, y1: 40, x2: 265, y2: 145, type: 'run' }
      ]
    }
  },
  {
    id: 'gy-20',
    chapterId: 'gymnastique',
    number: 20,
    theme: 'Liaisons, Enchaînement & Parade',
    title: 'Présentation finale de référence devant jury',
    objective: 'Mobiliser concentration, maîtrise corporelle, propreté d’exécution et sens artistique lors du passage sommatif.',
    goal: 'Présenter un enchaînement complet fluide, gainé et sécurisé conforme à son contrat.',
    executionAndConditions:
      'Praticable officiel (12 × 12 m) dégagé, 1 table de jury (enseignant + 2 élèves secrétaires) et zone d’échauffement latérale sur tapis annexes. Chaque élève passe individuellement après annonce de son contrat et salut, sans aide matérielle (sauf parade sécuritaire signalée).',
    instructions: [
      'Respirer calmement avant le salut, visualiser le tracé complet puis dérouler sans précipitation.',
      'Soigner particulièrement chaque entrée, maintien de 2 s et réception stabilisée.'
    ],
    variables: {
      simplify: 'Autoriser une deuxième chance si un élément majeur chute au tout début.',
      complexify: 'Passage unique noté selon difficulté + composition + exécution.'
    },
    realizationCriteria: [
      'Amplitude maximale et tenue gainée sur l’ensemble des éléments.',
      'Liaisons fluides sans arrêts parasites et réceptions propres.'
    ],
    successCriteria: [
      '4 éléments imposés (rotation, ATR/roue, saut, équilibre) maîtrisés sans chute.',
      'Fluidité continue des liaisons sans arrêt ni hésitation parasite.',
      'Réceptions stabilisées pieds joints pendant 2 secondes après chaque saut.',
      'Respect strict des limites et des consignes de sécurité sur le praticable.'
    ],
    differentiation: {
      beginner: 'Contrat adapté avec éléments sécurisés.',
      intermediate: 'Enchaînement complet standard.',
      advanced: 'Haut niveau technique avec difficultés liées sans faute.'
    },
    commonErrors: [
      { error: 'Précipitation due au trac faisant bâcler les réceptions.', remediation: 'Marquer une respiration de 1 s au salut initial.' },
      { error: 'Trous de mémoire en milieu de parcours.', remediation: 'Enchaîner par une liaison simple plutôt que de s’arrêter figé.' }
    ],
    evaluationAndSafety: 'Évaluation à l’aide de la grille 1 ligne (Amplitude / Tenue / Liaisons / Réception).',
    diagram: {
      court: 'gymnastique',
      caption: 'Évaluation sommative sur praticable 12×12m devant table de jury',
      actors: [
        { x: 118, y: 162, role: 'attacker', label: 'Gym' },
        { x: 200, y: 186, role: 'coach', label: 'Jury' },
        { x: 280, y: 38, role: 'target', label: 'Fin' }
      ],
      arrows: [
        { x1: 124, y1: 158, x2: 274, y2: 44, type: 'run' },
        { x1: 274, y1: 44, x2: 145, y2: 44, type: 'run' }
      ],
      steps: [
        {
          stepNumber: 1,
          title: '1. Salut & Lancement diagonal',
          summary: 'Gymnaste au coin départ face au jury : salut réglementaire puis prise d’élan.',
          actors: [
            { x: 118, y: 162, role: 'attacker', label: 'Gym' },
            { x: 200, y: 186, role: 'coach', label: 'Jury' },
            { x: 200, y: 100, role: 'cone', label: 'Axe 1' },
            { x: 280, y: 38, role: 'target', label: 'Fin' }
          ],
          arrows: [
            { x1: 126, y1: 154, x2: 194, y2: 106, type: 'run' }
          ]
        },
        {
          stepNumber: 2,
          title: '2. Enchaînement des éléments clés',
          summary: 'Passage fluide au centre (rotation + ATR/roue + saut) devant l’observation du jury.',
          actors: [
            { x: 206, y: 98, role: 'attacker', label: 'Gym' },
            { x: 200, y: 186, role: 'coach', label: 'Jury' },
            { x: 276, y: 42, role: 'cone', label: 'Virage' },
            { x: 145, y: 44, role: 'target', label: 'Fin' }
          ],
          arrows: [
            { x1: 214, y1: 92, x2: 272, y2: 46, type: 'run' },
            { x1: 268, y1: 44, x2: 205, y2: 44, type: 'run' }
          ]
        },
        {
          stepNumber: 3,
          title: '3. Réception stabilisée & Salut final',
          summary: 'Arrivée en équilibre pieds joints tenu 2 s, liaison de sortie et salut au jury.',
          actors: [
            { x: 148, y: 46, role: 'attacker', label: 'Gym' },
            { x: 200, y: 186, role: 'coach', label: 'Jury' },
            { x: 145, y: 44, role: 'target', label: 'Stop 2s' }
          ],
          arrows: [
            { x1: 256, y1: 44, x2: 156, y2: 44, type: 'run' }
          ]
        }
      ]
    }
  }
];

export const VITESSE_SITUATIONS: SituationSheet[] = [
  {
    id: 'cv-01',
    chapterId: 'vitesse',
    number: 1,
    theme: 'Réaction & Départ',
    title: 'Départs multi-positions sur signaux variés (auditif/visuel)',
    objective: 'Réduire le temps de latence motrice et projeter le centre de gravité dès la perception du signal.',
    goal: 'Réagir instantanément sans faux départ et franchir la porte des 10 m en tête.',
    executionAndConditions:
      'Piste de 40 m découpée en 6 couloirs parallèles, plots à 10 m et 20 m, 4 vagues de 6 sprinters. Au signal sonore (claquoir) ou visuel (chute d’un foulard), les coureurs s’élancent depuis des positions variées (debout de face, assis, à genoux, trépied) sur 20 m.',
    instructions: [
      'Concentrer toute son attention sur le signal (ne pas regarder les voisins).',
      'Pousser fort vers l’arrière avec la jambe avant en envoyant les bras vite dès le signal.'
    ],
    variables: {
      simplify: 'Signal sonore unique prévisible (« À vos marques, Prêt, Hop ») en départ debout.',
      complexify: 'Signal visuel ou tactile inattendu suivi d’un duel sur 25 m.'
    },
    realizationCriteria: [
      'Absence de mouvement parasite en arrière avant d’avancer (« pas de recul »).',
      'Corps incliné à 45° sur les 5 premiers mètres.'
    ],
    successCriteria: [
      'Zéro faux départ sur 6 essais.',
      'Premier appui posé franchement devant le bassin en projection avant.'
    ],
    differentiation: {
      beginner: 'Départ debout avec écartement confortable des pieds.',
      intermediate: 'Départ trépied (une main au sol) ou quatre appuis.',
      advanced: 'Départ en starting-blocks ou position fléchie basse avec réaction instantanée.'
    },
    commonErrors: [
      { error: 'Se redresser tout droit dès le premier pas.', remediation: 'Tendre une cordelette basse ou incliner un ruban à 1,50 m à 3 m du départ pour rester bas.' },
      { error: 'Reculer d’un petit pas pour prendre de l’élan.', remediation: 'Charger déjà 70 % du poids sur le pied avant au « Prêt ! ».' }
    ],
    evaluationAndSafety: 'Retour obligatoire à la marche par l’extérieur des couloirs ; récupération complète de 2 min à 2 min 30 entre sprints.',
    diagram: {
      court: 'vitesse',
      caption: 'Départs réactifs en 6 couloirs sur 20m avec repères aux 10m',
      actors: [
        { x: 48, y: 35, role: 'attacker', label: '1' },
        { x: 48, y: 61, role: 'attacker', label: '2' },
        { x: 48, y: 87, role: 'attacker', label: '3' },
        { x: 48, y: 113, role: 'attacker', label: '4' },
        { x: 48, y: 139, role: 'attacker', label: '5' },
        { x: 48, y: 165, role: 'attacker', label: '6' },
        { x: 35, y: 185, role: 'coach', label: 'Start' }
      ],
      arrows: [
        { x1: 56, y1: 35, x2: 195, y2: 35, type: 'run' },
        { x1: 56, y1: 61, x2: 195, y2: 61, type: 'run' },
        { x1: 56, y1: 87, x2: 195, y2: 87, type: 'run' },
        { x1: 56, y1: 113, x2: 195, y2: 113, type: 'run' },
        { x1: 56, y1: 139, x2: 195, y2: 139, type: 'run' },
        { x1: 56, y1: 165, x2: 195, y2: 165, type: 'run' }
      ]
    }
  },
  {
    id: 'cv-02',
    chapterId: 'vitesse',
    number: 2,
    theme: 'Réaction & Départ',
    title: 'Départ en « chute avant » et projection du bassin',
    objective: 'Ressentir le déséquilibre contrôlé vers l’avant qui déclenche une poussée horizontale efficace.',
    goal: 'Transformer la chute du buste en une accélération puissante sur les 15 premiers mètres.',
    executionAndConditions:
      'Six couloirs parallèles sur 25 m avec lignes à 0 m, 5 m et 15 m. En position debout pieds parallèles ou légèrement décalés, l’élève se laisse tomber droit comme une planche vers l’avant jusqu’à la limite du déséquilibre et jaillit par 6 appuis explosifs jusqu’à la ligne des 15 m.',
    instructions: [
      'Rester totalement gainé des chevilles aux épaules pendant le basculement (sans plier la taille).',
      'Au dernier moment, rattraper la chute en poussant très fort le pied arrière vers l’arrière.'
    ],
    variables: {
      simplify: 'Partenaire place ses mains légèrement devant les épaules pour rassurer au début.',
      complexify: 'Enchaîner directement par une phase d’accélération jusqu’à 30 m.'
    },
    realizationCriteria: [
      'Alignement parfait tête-tronc-jambe d’appui au premier pas.',
      'Angle du corps incliné maintenu sur les 5–6 premiers mètres.'
    ],
    successCriteria: [
      'Aucun redressement précoce des épaules.',
      'Poussée puissante sans piétinement sur place.'
    ],
    differentiation: {
      beginner: 'Chute depuis pieds joints sur 10 m.',
      intermediate: 'Chute avant depuis pied d’appel choisi sur 20 m.',
      advanced: 'Transfert direct de cette sensation vers le départ trépied commandé.'
    },
    commonErrors: [
      { error: 'Plier les hanches (« fesses en arrière ») au lieu de tomber en bloc.', remediation: 'Contracter les fessiers et avancer les hanches d’un seul bloc.' },
      { error: 'Faire de minuscules pas pour éviter de tomber.', remediation: 'Pousser vigoureusement le genou libre vers l’avant-haut.' }
    ],
    evaluationAndSafety: 'Sol sec et adhérent obligatoire ; pas de bousculade entre couloirs.',
    diagram: {
      court: 'vitesse',
      caption: 'Départ en chute avant gainée dans les 6 couloirs (zone de projection 15m)',
      zones: [
        { x: 48, y: 22, w: 120, h: 156, label: 'Zone projection 15m', tone: 'amber' }
      ],
      actors: [
        { x: 48, y: 48, role: 'attacker', label: '1' },
        { x: 48, y: 100, role: 'attacker', label: '2' },
        { x: 48, y: 152, role: 'attacker', label: '3' }
      ],
      arrows: [
        { x1: 56, y1: 48, x2: 185, y2: 48, type: 'run' },
        { x1: 56, y1: 100, x2: 185, y2: 100, type: 'run' },
        { x1: 56, y1: 152, x2: 185, y2: 152, type: 'run' }
      ]
    }
  },
  {
    id: 'cv-03',
    chapterId: 'vitesse',
    number: 3,
    theme: 'Réaction & Départ',
    title: 'Calage du départ trépied / starting-blocks commandé',
    objective: 'Maîtriser les 3 commandements réglementaires (« À vos marques, Prêt, Signal ») sans faux départ.',
    goal: 'Stabiliser le placement du « Prêt » pendant 2 secondes et exploser au claquoir.',
    executionAndConditions:
      'Piste de 30 m à 6 couloirs équipés (starting-blocks ou repères de distance au pied : 2 pieds et 3 pieds derrière la ligne), 1 élève starter + 1 chronométreur/observateur par couloir. Chaque coureur effectue 4 départs complets sur commandement sur 25 m avec récupération de 2 min.',
    instructions: [
      '« À vos marques » : poser les mains juste derrière la ligne, écartées largeur d’épaules, genou arrière au sol.',
      '« Prêt » : monter le bassin légèrement plus haut que les épaules, poids sur les mains, fixer le sol à 1 m devant.'
    ],
    variables: {
      simplify: 'Départ debout ou trépied sans bloc avec 2 secondes d’attente fixe.',
      complexify: 'Temps de tenue aléatoire au « Prêt » (entre 1,5 et 3 secondes) comme en compétition officielle.'
    },
    realizationCriteria: [
      'Immobilisation complète au « Prêt » avant le claquoir.',
      'Ouverture explosive du bras opposé à la jambe avant.'
    ],
    successCriteria: [
      '4 départs propres sur 4 sans anticiper le signal.',
      'Passage des 20 m plus rapide que sur départ debout.'
    ],
    differentiation: {
      beginner: 'Départ debout ou trépied simplifié.',
      intermediate: 'Départ accroupi avec placement exact des appuis.',
      advanced: 'Départ en starting-blocks réglés individuellement.'
    },
    commonErrors: [
      { error: 'Monter les fesses trop haut (jambes tendues).', remediation: 'Garder un angle de ~90° au genou avant et ~120° au genou arrière.' },
      { error: 'Relever immédiatement la tête au signal.', remediation: 'Maintenir le regard vers la piste pendant les 5 premières foulées.' }
    ],
    evaluationAndSafety: 'Le starter annonce clairement les commandes ; récupération complète respectée.',
    diagram: {
      court: 'vitesse',
      caption: 'Protocole complet de départ commandé sur 25m avec starter et observateurs',
      actors: [
        { x: 48, y: 35, role: 'attacker', label: 'C1' },
        { x: 48, y: 87, role: 'attacker', label: 'C2' },
        { x: 48, y: 139, role: 'attacker', label: 'C3' },
        { x: 35, y: 185, role: 'coach', label: 'Starter' },
        { x: 245, y: 185, role: 'passer', label: 'Obs' }
      ],
      arrows: [
        { x1: 56, y1: 35, x2: 245, y2: 35, type: 'run' },
        { x1: 56, y1: 87, x2: 245, y2: 87, type: 'run' },
        { x1: 56, y1: 139, x2: 245, y2: 139, type: 'run' }
      ]
    }
  },
  {
    id: 'cv-04',
    chapterId: 'vitesse',
    number: 4,
    theme: 'Réaction & Départ',
    title: 'Jeu de poursuite réactive « Chat et Souris » en couloir',
    objective: 'Déclencher un sprint maximal en réaction directe au démarrage d’un adversaire.',
    goal: 'Échapper au poursuivant jusqu’à la ligne des 25 m (ou rattraper le coureur avant la ligne).',
    executionAndConditions:
      'Quatre couloirs de 25 m munis de repères à 0 m (poursuivant), +1,5 m (poursuivi) et 25 m (ligne refuge), binômes appariés par vitesse équivalente. Dès que le poursuivi (souris) choisit de partir sans signal externe, le poursuivant (chat) démarre instantanément pour tenter de toucher son épaule avant 25 m.',
    instructions: [
      'Poursuivant : fixer les hanches ou les talons du coureur devant soi et réagir au moindre frémissement.',
      'Poursuivi : feindre l’immobilité puis exploser d’un coup sans avertissement.'
    ],
    variables: {
      simplify: 'Écart porté à 2 m ou 2,5 m pour la souris.',
      complexify: 'Écart réduit à 1 m sur 30 m ; inversion des rôles à chaque manche.'
    },
    realizationCriteria: [
      'Zéro temps perdu entre la réaction et la poussée horizontale.',
      'Course parfaitement axée dans son couloir.'
    ],
    successCriteria: [
      'Maintenir l’engagement maximal sur les 25 m.',
      'Duels serrés validant l’intensité de départ.'
    ],
    differentiation: {
      beginner: 'Départ debout face à la piste.',
      intermediate: 'Souris et chat dos à dos ou en position trépied.',
      advanced: 'Enchaînement sur 40 m pour tester la vitesse lancée.'
    },
    commonErrors: [
      { error: 'Tourner la tête pour regarder le poursuivant (freine la course).', remediation: 'Interdire de tourner la tête : courir droit jusqu’au franchissement des 25 m.' },
      { error: 'Toucher brutal dans le dos.', remediation: 'Un simple effleurement ou dépassement latéral valide la prise.' }
    ],
    evaluationAndSafety: 'Zone de décélération dégagée de 15 m après la ligne des 25 m ; paires de même niveau.',
    diagram: {
      court: 'vitesse',
      caption: 'Duel de poursuite réactive en couloir (écart 1,5m, arrivée à 25m)',
      actors: [
        { x: 48, y: 48, role: 'defender', label: 'Chat' },
        { x: 75, y: 48, role: 'attacker', label: 'Souris' },
        { x: 48, y: 126, role: 'defender', label: 'Chat2' },
        { x: 75, y: 126, role: 'attacker', label: 'Souris2' }
      ],
      arrows: [
        { x1: 54, y1: 48, x2: 265, y2: 48, type: 'run' },
        { x1: 82, y1: 48, x2: 265, y2: 48, type: 'run' },
        { x1: 54, y1: 126, x2: 265, y2: 126, type: 'run' }
      ]
    }
  },
  {
    id: 'cv-05',
    chapterId: 'vitesse',
    number: 5,
    theme: 'Réaction & Départ',
    title: 'Départ en réaction avec prise de choix (couloir droit / gauche)',
    objective: 'Allier réactivité cognitive immédiate et vitesse de mise en action dès les premiers mètres.',
    goal: 'Identifier la couleur/direction annoncée au signal et accélérer instantanément dans le bon couloir.',
    executionAndConditions:
      'Zone de départ centrale menant vers deux portes de plots de couleurs différentes (bleu à gauche, jaune à droite) à 15 m, 2 groupes de 6 élèves en duel deux par deux. Au signal du coach qui lève un cône bleu ou jaune, les deux sprinters jaillissent vers le couloir de la couleur désignée.',
    instructions: [
      'Rester bas fléchi en position d’éveil devant les deux couloirs.',
      'Pousser immédiatement vers la direction vue sans temps d’hésitation.'
    ],
    variables: {
      simplify: 'Annoncer la couleur vocalement 0,5 s avant le coup de sifflet.',
      complexify: 'Signal visuel inversé (si cône bleu levé → courir vers jaune) pour développer l’inhibition cognitive.'
    },
    realizationCriteria: [
      'Orientation franche des appuis dès le premier pas.',
      'Maintien de l’accélération après le choix de direction.'
    ],
    successCriteria: [
      'Au moins 4 bons couloirs sur 5 choisis sans hésitation (< 0,5 s).',
      'Accélération maximale soutenue jusqu’aux 20 m.'
    ],
    differentiation: {
      beginner: 'Annonce simple directe.',
      intermediate: 'Signal visuel simultané au départ.',
      advanced: 'Règle inversée ou double signal.'
    },
    commonErrors: [
      { error: 'Partir dans l’axe puis freiner pour bifurquer.', remediation: 'Orienter la tête et le regard dès la sortie d’appui.' },
      { error: 'Hésiter entre les deux couloirs.', remediation: 'Accepter l’erreur possible et privilégier la vitesse de décision.' }
    ],
    evaluationAndSafety: 'Espacer les deux couloirs de sortie d’au moins 3 m pour éviter tout croisement entre les deux sprinters.',
    diagram: {
      court: 'vitesse',
      caption: 'Départ duel avec choix réactif de couloir (bleu ou jaune) à 15 mètres',
      actors: [
        { x: 48, y: 80, role: 'attacker', label: 'A' },
        { x: 48, y: 120, role: 'passer', label: 'B' },
        { x: 225, y: 55, role: 'target', label: 'Bleu' },
        { x: 225, y: 145, role: 'target', label: 'Jaune' },
        { x: 112, y: 184, role: 'coach', label: 'Signal' }
      ],
      arrows: [
        { x1: 56, y1: 80, x2: 220, y2: 55, type: 'run' },
        { x1: 56, y1: 120, x2: 220, y2: 58, type: 'run' }
      ]
    }
  },
  {
    id: 'cv-06',
    chapterId: 'vitesse',
    number: 6,
    theme: 'Mise en action & Accélération',
    title: 'Foulées progressives sur lattes espacées (Rythme d’accélération)',
    objective: 'Construire l’allongement progressif de la foulée et le redressement graduel du buste sur 25 m.',
    goal: 'Poser exactement un pied entre chaque latte sans piétiner ni casser l’élan.',
    executionAndConditions:
      'Trois couloirs équipés chacun d’une série de 10 lattes au sol dont l’écartement augmente progressivement (0,90 m, 1,05 m, 1,20 m, 1,35 m, 1,50 m… jusqu’à 1,80 m), suivis de 15 m libres. Vagues de 3 coureurs espacées de 60 s de repos.',
    instructions: [
      'Démarrer buste penché sur les premières lattes rapprochées en poussant fort vers l’arrière.',
      'Laisser la foulée s’ouvrir naturellement au fil des lattes et se redresser progressivement jusqu’à la sortie.'
    ],
    variables: {
      simplify: 'Ajuster les lattes pour petites foulées (écart de +10 cm par intervalle).',
      complexify: 'Accélérer jusqu’à 40 m en maintenant la fréquence maximale après la dernière latte.'
    },
    realizationCriteria: [
      'Appui dynamique sous le bassin sur la plante du pied (jamais sur le talon).',
      'Balancier actif des bras dans l’axe avant-arrière.'
    ],
    successCriteria: [
      'Aucun piétinement ni doublon d’appui dans les intervalles.',
      'Redressement complet achevé uniquement vers la 8e latte.'
    ],
    differentiation: {
      beginner: 'Trois couloirs de largeurs différentes (Petit / Moyen / Grand gabarit).',
      intermediate: 'Passage rapide sur couloir adapté suivi de 15 m lancés.',
      advanced: 'Départ trépied dès la première latte avec chronométrage sur 30 m.'
    },
    commonErrors: [
      { error: 'Sauter à cloche-pied ou allonger artificiellement en posant le talon devant.', remediation: 'Choisir le couloir de lattes adapté à sa taille de jambe.' },
      { error: 'Se redresser dès le 2e mètre.', remediation: 'Garder les yeux posés à 3 m devant soi sur les 5 premières lattes.' }
    ],
    evaluationAndSafety: 'Utiliser des lattes plates antidérapantes (jamais de bâtons ronds qui roulent sous les pieds).',
    diagram: {
      court: 'vitesse',
      caption: 'Lattes à écartement progressif pour calibrer la mise en action',
      actors: [
        { x: 48, y: 61, role: 'attacker', label: 'G1' },
        { x: 88, y: 61, role: 'hurdle' },
        { x: 112, y: 61, role: 'hurdle' },
        { x: 140, y: 61, role: 'hurdle' },
        { x: 174, y: 61, role: 'hurdle' },
        { x: 214, y: 61, role: 'hurdle' },
        { x: 48, y: 139, role: 'attacker', label: 'G2' },
        { x: 88, y: 139, role: 'hurdle' },
        { x: 118, y: 139, role: 'hurdle' },
        { x: 154, y: 139, role: 'hurdle' },
        { x: 196, y: 139, role: 'hurdle' },
        { x: 245, y: 139, role: 'hurdle' }
      ],
      arrows: [
        { x1: 56, y1: 61, x2: 344, y2: 61, type: 'run' },
        { x1: 56, y1: 139, x2: 344, y2: 139, type: 'run' }
      ]
    }
  },
  {
    id: 'cv-07',
    chapterId: 'vitesse',
    number: 7,
    theme: 'Mise en action & Accélération',
    title: 'Travail des bras et poussée inclinée avec élastique / résistance douce',
    objective: 'Sentir l’ancrage horizontal et la puissance de poussée des hanches et des bras en phase d’accélération.',
    goal: 'Maintenir une forte inclinaison du tronc vers l’avant tout en conservant un axe rectiligne.',
    executionAndConditions:
      'Quatre couloirs de 20 m avec binômes (1 coureur + 1 partenaire freinant légèrement à l’aide d’un élastique souple ou mains devant les épaules sur 5 m puis lâchant). Au signal, le sprinter pousse 5 m contre résistance douce puis accélère librement sur 15 m.',
    instructions: [
      'Coudes pliés à 90°, envoyer la main arrière jusqu’à la hanche et la main avant à hauteur du menton.',
      'Pousser comme pour repousser la piste en arrière sans cambrer les lombaires.'
    ],
    variables: {
      simplify: 'Appui statique incliné mains sur mur : 3 séries de 10 montées de genoux rapides.',
      complexify: 'Sprint de 30 m après 5 m d’accélération freinée.'
    },
    realizationCriteria: [
      'Alignement parfait cheville-hanche-épaule à chaque poussée.',
      'Aucune rotation parasite du buste ni croisement des bras devant la poitrine.'
    ],
    successCriteria: [
      'Maintien de l’angle d’inclinaison sur les 5–8 premiers mètres.',
      'Passage fluide vers la course redressée sans cassure.'
    ],
    differentiation: {
      beginner: 'Montées de genoux inclinées contre mur ou partenaire.',
      intermediate: 'Résistance douce sur 5 m + lâcher sur 20 m.',
      advanced: 'Travail combiné avec chronométrage sur 20 m pour comparer la poussée.'
    },
    commonErrors: [
      { error: 'Partenaire qui freine trop fort (casse la foulée).', remediation: 'Résistance très légère juste pour ressentir la poussée avant.' },
      { error: 'Bras tendus ou qui balancent latéralement.', remediation: 'Garder les coudes serrés frôlant les côtes.' }
    ],
    evaluationAndSafety: 'Jamais d’élastique autour du cou ; tenir exclusivement à la taille avec sangle adaptée.',
    diagram: {
      court: 'vitesse',
      caption: 'Poussée inclinée contre résistance douce sur 5m puis accélération libre 15m',
      actors: [
        { x: 48, y: 61, role: 'attacker', label: 'A1' },
        { x: 35, y: 61, role: 'coach', label: 'P1' },
        { x: 48, y: 139, role: 'attacker', label: 'A2' },
        { x: 35, y: 139, role: 'coach', label: 'P2' },
        { x: 120, y: 100, role: 'cone', label: 'Lâcher' }
      ],
      arrows: [
        { x1: 56, y1: 61, x2: 280, y2: 61, type: 'run' },
        { x1: 56, y1: 139, x2: 280, y2: 139, type: 'run' }
      ]
    }
  },
  {
    id: 'cv-08',
    chapterId: 'vitesse',
    number: 8,
    theme: 'Mise en action & Accélération',
    title: 'Transition « Assis → Accélération → Redressement » aux 20 m',
    objective: 'Maîtriser le redressement progressif de la tête et du buste sans rupture de rythme.',
    goal: 'Atteindre sa vitesse maximale au plot des 20 m dans une posture haute et relâchée.',
    executionAndConditions:
      'Piste de 50 m à 4 couloirs avec plots colorés à 0 m, 10 m (fin de poussée), 20 m (redressement achevé) et 45 m. Quatre vagues courent avec deux observateurs latéraux postés aux 10 m et 20 m pour noter l’évolution de l’inclinaison.',
    instructions: [
      'De 0 à 10 m : regarder devant ses pieds à 2 m, poussées longues.',
      'De 10 à 20 m : monter progressivement le regard vers l’horizon et placer les genoux hauts.'
    ],
    variables: {
      simplify: 'Distance d’accélération raccourcie à 30 m.',
      complexify: 'Sprint complet sur 60 m avec prise de temps partiel aux 20 m et 60 m.'
    },
    realizationCriteria: [
      'Redressement fluide millimètre par millimètre (pas de coup de tête brutal).',
      'Épaules basses et visage relâché dès les 20 m.'
    ],
    successCriteria: [
      'Validation des 2 repères de posture par l’observateur latéral.',
      'Vitesse maximale atteinte sans crispation.'
    ],
    differentiation: {
      beginner: 'Course sur 35 m avec plots de repère.',
      intermediate: 'Sprint 50 m avec contrôle de transition aux 15–20 m.',
      advanced: 'Sprint 60 m avec mesure de la vitesse lancée entre 20 et 50 m.'
    },
    commonErrors: [
      { error: 'Relever le menton d’un coup dès le 3e pas.', remediation: 'Fixer un plot posé à 12 m jusqu’à le dépasser.' },
      { error: 'Crisper les trapèzes en montant les épaules aux oreilles.', remediation: 'Relâcher la mâchoire et secouer les doigts avant de partir.' }
    ],
    evaluationAndSafety: 'Récupération de 2 minutes minimum entre efforts maximaux de 50 m.',
    diagram: {
      court: 'vitesse',
      caption: 'Zonage de la course : poussée (0-10m) → redressement (10-20m) → pleine vitesse',
      zones: [
        { x: 48, y: 22, w: 68, h: 156, label: '0-10m Poussée', tone: 'rose' },
        { x: 116, y: 22, w: 68, h: 156, label: '10-20m Redres.', tone: 'amber' }
      ],
      actors: [
        { x: 48, y: 61, role: 'attacker', label: '1' },
        { x: 48, y: 139, role: 'attacker', label: '2' },
        { x: 116, y: 185, role: 'coach', label: 'O1' },
        { x: 184, y: 185, role: 'coach', label: 'O2' }
      ],
      arrows: [
        { x1: 56, y1: 61, x2: 344, y2: 61, type: 'run' },
        { x1: 56, y1: 139, x2: 344, y2: 139, type: 'run' }
      ]
    }
  },
  {
    id: 'cv-09',
    chapterId: 'vitesse',
    number: 9,
    theme: 'Mise en action & Accélération',
    title: 'Départ lancé sur 15 m + Zone chronométrée 20 m',
    objective: 'Isoler et mesurer la capacité d’accélération pure en arrivant déjà en vitesse.',
    goal: 'Améliorer son chrono sur le tronçon 15–35 m grâce au placement haut et à la fréquence.',
    executionAndConditions:
      'Piste de 50 m à 3 couloirs balisés par deux lignes de chronométrage à 15 m et 35 m, 2 élèves chronométreurs par couloir. Le coureur accélère progressivement sur les 15 premiers mètres puis maintient sa vitesse maximale sur les 20 m chronométrés avant de décélérer.',
    instructions: [
      'Arriver à la ligne des 15 m déjà redressé, bassin haut et appuis vifs.',
      'Chercher à « griffer » le sol vers l’arrière à chaque foulée sans allonger excessivement.'
    ],
    variables: {
      simplify: 'Zone lancée de 10 m + zone mesurée de 15 m.',
      complexify: 'Comparaison entre 20 m départ arrêté et 20 m départ lancé pour analyser le gain.'
    },
    realizationCriteria: [
      'Temps de contact au sol très bref et sonore (« appuis rebondissants »).',
      'Alignement strict dans le couloir.'
    ],
    successCriteria: [
      'Régularité ou progression du chrono sur 3 passages.',
      'Décélération progressive après 35 m.'
    ],
    differentiation: {
      beginner: 'Sensation de vitesse fluide sans obsession du chrono.',
      intermediate: 'Mesure exacte des 20 m lancés.',
      advanced: 'Analyse de l’indice de vitesse (m/s) et comparaison avec le départ arrêté.'
    },
    commonErrors: [
      { error: 'Freiner juste après la ligne des 35 m avant même d’y être.', remediation: 'Viser un plot placé à 40 m (« courir à travers la ligne »).' },
      { error: 'Retomber lourdement sur les talons.', remediation: 'Maintenir la cheville armée pointe relevée avant le contact.' }
    ],
    evaluationAndSafety: 'Le chronométreur aux 35 m baisse le bras net quand le coureur entre aux 15 m pour déclencher le chrono sans erreur.',
    diagram: {
      court: 'vitesse',
      caption: 'Élan 15m + tronçon chronométré 20m lancé + décélération',
      zones: [
        { x: 145, y: 22, w: 135, h: 156, label: 'Zone Chrono 20m', tone: 'blue' }
      ],
      actors: [
        { x: 48, y: 61, role: 'attacker', label: '1' },
        { x: 48, y: 139, role: 'attacker', label: '2' },
        { x: 145, y: 185, role: 'passer', label: 'Top' },
        { x: 280, y: 185, role: 'coach', label: 'Ch' }
      ],
      arrows: [
        { x1: 56, y1: 61, x2: 344, y2: 61, type: 'run' },
        { x1: 56, y1: 139, x2: 344, y2: 139, type: 'run' }
      ]
    }
  },
  {
    id: 'cv-10',
    chapterId: 'vitesse',
    number: 10,
    theme: 'Mise en action & Accélération',
    title: 'Relais navette d’accélération sur 30 m en équipe',
    objective: 'Répéter des accélérations explosives courtes à pleine intensité dans une logique ludique de défi.',
    goal: 'Enchaîner 4 accélérations de 30 m propres en maintenant la qualité technique malgré l’enjeu.',
    executionAndConditions:
      'Quatre couloirs de 30 m face à face, 4 équipes de 6 joueurs (3 à chaque extrémité du couloir). Le joueur 1 sprinte 30 m et tape doucement la main (ou transmet un foulard) du joueur 2 qui part dans l’autre sens, et ainsi de suite jusqu’à ce que tous aient réalisé 2 allers-retours.',
    instructions: [
      'Toucher la main du partenaire à pleine vitesse en freinant seulement dans la zone refuge après la ligne.',
      'Coureur en attente : pied arrière contre un repère, prêt à jaillir dès le contact.'
    ],
    variables: {
      simplify: 'Distance de 20 m avec 2 passages par élève.',
      complexify: 'Départ obligatoirement de dos ou assis avant le toucher du partenaire.'
    },
    realizationCriteria: [
      'Aucune collision au passage grâce au décalage droite/gauche dans le couloir.',
      'Qualité constante de poussée sur chaque répétition.'
    ],
    successCriteria: [
      'Zéro faute de passage et récupération respectée entre manches.',
      'Course maintenue rapide jusqu’aux 30 m.'
    ],
    differentiation: {
      beginner: 'Couloir large avec passage main ouverte à droite.',
      intermediate: 'Navette 30 m en équipes équilibrées.',
      advanced: 'Départ accroupi avec transmission rapide d’un anneau.'
    },
    commonErrors: [
      { error: 'Ralentir à 25 m pour tendre la main.', remediation: 'Garder le bras tendu dès 27 m et dépasser le partenaire sur le côté.' },
      { error: 'Partenaire qui part avant le toucher.', remediation: 'Un observateur surveille la ligne de chaque côté.' }
    ],
    evaluationAndSafety: 'Séparation nette droite/gauche à l’arrivée dans la zone d’attente pour éviter tout choc frontal.',
    diagram: {
      court: 'vitesse',
      caption: 'Relais navette d’accélération 30m en 4 couloirs face à face',
      actors: [
        { x: 48, y: 48, role: 'attacker', label: 'A1' },
        { x: 265, y: 48, role: 'passer', label: 'A2' },
        { x: 48, y: 100, role: 'attacker', label: 'B1' },
        { x: 265, y: 100, role: 'passer', label: 'B2' },
        { x: 48, y: 152, role: 'attacker', label: 'C1' },
        { x: 265, y: 152, role: 'passer', label: 'C2' }
      ],
      arrows: [
        { x1: 56, y1: 44, x2: 258, y2: 44, type: 'run' },
        { x1: 258, y1: 52, x2: 56, y2: 52, type: 'run' },
        { x1: 56, y1: 96, x2: 258, y2: 96, type: 'run' }
      ]
    }
  },
  {
    id: 'cv-11',
    chapterId: 'vitesse',
    number: 11,
    theme: 'Foulée & Fréquence maximale',
    title: 'Gammes techniques rapides : montées de genoux et griffés sur 20 m',
    objective: 'Automatiser le placement haut du bassin, la montée du genou à l’horizontale et le griffé actif sous la hanche.',
    goal: 'Enchaîner 15 m d’éducatif technique puis libérer instantanément en sprint sur 20 m.',
    executionAndConditions:
      'Quatre couloirs de 35 m munis de repères à 15 m et 35 m. Les coureurs réalisent successivement sur les 15 premiers mètres : (1) montées de genoux dynamiques, (2) jambes tendues (« griffés »), (3) skipping unilatéral droit/gauche, puis enchaînent sans rupture en sprint pur jusqu’aux 35 m.',
    instructions: [
      'Bassin haut et buste vertical (ne jamais se pencher en arrière pendant les montées de genoux).',
      'Armer la pointe de pied vers le haut (« cheville armée ») et rebondir vif sur l’avant-pied.'
    ],
    variables: {
      simplify: 'Uniquement 10 m d’éducatif suivi de 15 m de course fluide.',
      complexify: 'Enchaîner skipping sur fréquence maximale puis sprint 30 m.'
    },
    realizationCriteria: [
      'Appui bref et tonique (talon ne touche jamais le sol).',
      'Transition sans à-coup entre l’éducatif et la pleine course.'
    ],
    successCriteria: [
      'Maintien de la verticalité du tronc pendant l’ensemble du passage.',
      'Amélioration visible de l’amplitude dès le passage en course.'
    ],
    differentiation: {
      beginner: 'Rythme modéré avec mains aux hanches pour sentir le bassin.',
      intermediate: 'Éducatif + transition course rapide avec bras actifs.',
      advanced: 'Rythme très élevé sur lattes rapprochées puis ouverture complète.'
    },
    commonErrors: [
      { error: 'Se pencher en arrière en montant les genoux.', remediation: 'Garder le sternum légèrement en avant des hanches.' },
      { error: 'Mouvement mou sur les talons.', remediation: 'Écouter le claquement sec et bref de l’avant-pied au sol.' }
    ],
    evaluationAndSafety: 'Récupération en marchant de retour par l’extérieur ; échauffement des mollets préalable.',
    diagram: {
      court: 'vitesse',
      caption: 'Éducatifs techniques (0-15m) suivis d’une libération en sprint (15-35m)',
      zones: [
        { x: 48, y: 22, w: 120, h: 156, label: 'Éducatifs 15m', tone: 'emerald' }
      ],
      actors: [
        { x: 48, y: 61, role: 'attacker', label: '1' },
        { x: 48, y: 113, role: 'attacker', label: '2' },
        { x: 48, y: 165, role: 'attacker', label: '3' }
      ],
      arrows: [
        { x1: 56, y1: 61, x2: 344, y2: 61, type: 'run' },
        { x1: 56, y1: 113, x2: 344, y2: 113, type: 'run' },
        { x1: 56, y1: 165, x2: 344, y2: 165, type: 'run' }
      ]
    }
  },
  {
    id: 'cv-12',
    chapterId: 'vitesse',
    number: 12,
    theme: 'Foulée & Fréquence maximale',
    title: 'Atelier de fréquence pure : échelle de rythme + sprint',
    objective: 'Maximiser la vitesse gestuelle et réduire le temps de contact au sol en phase lancée.',
    goal: 'Passer dans 12 cerceaux ou échelles en moins de 3 secondes puis projeter sur 20 m.',
    executionAndConditions:
      'Deux couloirs équipés chacun d’une échelle de rythme de 8 m (ou 12 lattes espacées de 50 cm), suivie de 20 m de piste libre. Le coureur attaque en appuis ultra-rapides (1 ou 2 appuis par case selon consigne) puis ouvre brutalement la foulée sur 20 m.',
    instructions: [
      'Frapper le sol vite sous le centre de gravité, bras ultra-dynamiques en synchronisation.',
      'À la sortie de l’échelle, ne pas freiner : garder la fréquence tout en allongeant vers l’avant.'
    ],
    variables: {
      simplify: '1 appui par intervalle de 60 cm.',
      complexify: '2 appuis par case sur les 8 premières cases puis 1 appui maximal.'
    },
    realizationCriteria: [
      'Absence de regard baissé sur les dernières cases.',
      'Rebond réactif des chevilles sans affaissement du genou.'
    ],
    successCriteria: [
      'Aucune latte accrochée ni décalage latéral.',
      'Sensation nette d’accélération à la sortie de l’échelle.'
    ],
    differentiation: {
      beginner: '1 appui régulier par case.',
      intermediate: 'Fréquence rapide + sprint 20 m.',
      advanced: 'Alternance fréquence (lattes serrées) → amplitude (cerceaux à 1,70 m).'
    },
    commonErrors: [
      { error: 'S’arrêter net à la sortie de l’échelle.', remediation: 'Fixer la ligne des 20 m dès l’avant-dernière latte.' },
      { error: 'Piétiner sans action des bras.', remediation: 'Crier « Bras rapides ! » pendant le passage sur échelle.' }
    ],
    evaluationAndSafety: 'Vérifier que les lattes/échelles restent plates au sol ; récupération complète de 2 minutes entre répétitions.',
    diagram: {
      court: 'vitesse',
      caption: 'Échelle de fréquence rapide (8m) débouchant sur sprint lancé 20m',
      actors: [
        { x: 48, y: 61, role: 'attacker', label: 'A1' },
        { x: 96, y: 61, role: 'hurdle' },
        { x: 112, y: 61, role: 'hurdle' },
        { x: 128, y: 61, role: 'hurdle' },
        { x: 144, y: 61, role: 'hurdle' },
        { x: 48, y: 139, role: 'attacker', label: 'A2' },
        { x: 96, y: 139, role: 'hurdle' },
        { x: 112, y: 139, role: 'hurdle' },
        { x: 128, y: 139, role: 'hurdle' },
        { x: 144, y: 139, role: 'hurdle' }
      ],
      arrows: [
        { x1: 56, y1: 61, x2: 335, y2: 61, type: 'run' },
        { x1: 56, y1: 139, x2: 335, y2: 139, type: 'run' }
      ]
    }
  },
  {
    id: 'cv-13',
    chapterId: 'vitesse',
    number: 13,
    theme: 'Foulée & Fréquence maximale',
    title: 'Développement de l’amplitude : foulées balisées à 1,50–1,80 m',
    objective: 'Combattre la petite foulée étriquée en apprenant à pousser loin devant et griffer le sol.',
    goal: 'Couvrir 25 m en un nombre réduit d’appuis tout en maintenant la vitesse de passage.',
    executionAndConditions:
      'Trois couloirs adaptés selon taille (plots/lattes placés à 1,50 m, 1,65 m et 1,80 m d’intervalle sur 20 m après un pré-élan de 10 m). Chaque élève choisit le couloir légèrement supérieur à sa foulée naturelle et cherche à poser un appui par intervalle sans sauter trop haut.',
    instructions: [
      'Pousser complètement la jambe arrière et monter le genou avant haut vers l’avant.',
      'Éviter de « bondir vers le ciel » : garder le bassin rasant sur une trajectoire horizontale.'
    ],
    variables: {
      simplify: 'Prendre un couloir plus court de 15 cm.',
      complexify: 'Compter ses appuis sur 40 m et tenter de diminuer d’1 appui à chrono égal.'
    },
    realizationCriteria: [
      'Pied qui attaque le sol sous le bassin ou juste devant, jamais talon loin devant.',
      'Hauteur du bassin constante sans oscillation verticale excessive.'
    ],
    successCriteria: [
      'Franchir la ligne des 30 m en respectant tous les intervalles.',
      'Amélioration du temps chronométrique à effort égal.'
    ],
    differentiation: {
      beginner: 'Couloir à 1,45–1,50 m.',
      intermediate: 'Couloir à 1,65 m après 10 m d’élan.',
      advanced: 'Couloir à 1,80–1,95 m avec mesure chrono.'
    },
    commonErrors: [
      { error: 'Réaliser des sauts en hauteur lents pour atteindre la latte suivante.', remediation: 'Accélérer la vitesse d’élan avant la première marque.' },
      { error: 'Atterrir sur le talon (coup de frein).', remediation: 'Tirer activement la jambe vers l’arrière juste avant le contact au sol.' }
    ],
    evaluationAndSafety: 'Échauffement musculaire complet des ischio-jambiers avant tout travail d’amplitude maximale.',
    diagram: {
      court: 'vitesse',
      caption: '3 couloirs d’amplitude différenciés (1,50m / 1,65m / 1,80m) après 10m d’élan',
      actors: [
        { x: 48, y: 48, role: 'attacker', label: '1.5m' },
        { x: 145, y: 48, role: 'hurdle' },
        { x: 195, y: 48, role: 'hurdle' },
        { x: 245, y: 48, role: 'hurdle' },
        { x: 48, y: 100, role: 'attacker', label: '1.65m' },
        { x: 145, y: 100, role: 'hurdle' },
        { x: 205, y: 100, role: 'hurdle' },
        { x: 265, y: 100, role: 'hurdle' },
        { x: 48, y: 152, role: 'attacker', label: '1.8m' }
      ],
      arrows: [
        { x1: 56, y1: 48, x2: 344, y2: 48, type: 'run' },
        { x1: 56, y1: 100, x2: 344, y2: 100, type: 'run' },
        { x1: 56, y1: 152, x2: 344, y2: 152, type: 'run' }
      ]
    }
  },
  {
    id: 'cv-14',
    chapterId: 'vitesse',
    number: 14,
    theme: 'Foulée & Fréquence maximale',
    title: 'Sprint « In and Out » (Accélérer – Maintenir relâché – Réaccélérer)',
    objective: 'Apprendre à conserver sa vitesse maximale dans le relâchement musculaire sans crispation.',
    goal: 'Maintenir la fluidité du sprint en phase de relâchement sans perte de vitesse.',
    executionAndConditions:
      'Piste de 60 m à 4 couloirs balisés en trois zones de 20 m (Zone 1 : Accélération / Zone 2 : Flottement relâché / Zone 3 : Réaccélération). Au départ commandé, le coureur sprinte 20 m, maintient l’élan en relâchant épaules et visage entre 20 et 40 m, puis réappuie sur les 20 derniers mètres.',
    instructions: [
      'Dans la zone centrale, baisser les épaules, ouvrir légèrement les mains et laisser « tourner les jambes ».',
      'Dans la dernière zone, réengager les bras et les genoux pour relancer sans crisper la mâchoire.'
    ],
    variables: {
      simplify: 'Travail sur 45 m (15 m + 15 m + 15 m).',
      complexify: 'Comparaison chronométrique entre un 60 m crispé et un 60 m en « In and Out ».'
    },
    realizationCriteria: [
      'Contraste visible entre crispation et relâchement des trapèzes et mains.',
      'Vitesse élevée maintenue dans la zone de flottement.'
    ],
    successCriteria: [
      'Chrono final égal ou meilleur malgré la phase de relâchement.',
      'Aucune cassure d’axe.'
    ],
    differentiation: {
      beginner: 'Zones de 15 m chacune à 85 % d’intensité.',
      intermediate: 'Zones de 20 m avec retour au calme actif.',
      advanced: 'Séquence complète 60 m à vitesse maximale.'
    },
    commonErrors: [
      { error: 'Ralentir fortement en zone 2 (trottiner).', remediation: 'Expliquer que « relâcher » signifie garder 98 % de vitesse sans contracter les bras/visage.' },
      { error: 'Poings serrés et épaules montées jusqu’aux oreilles.', remediation: 'Courir pouce posé doucement sur l’index.' }
    ],
    evaluationAndSafety: 'Récupération stricte de 3 minutes après chaque 60 m ; hydratation entre séries.',
    diagram: {
      court: 'vitesse',
      caption: 'Sprint fractionné « In & Out » sur 60m : Accélérer (20m) → Relâcher (20m) → Relancer (20m)',
      zones: [
        { x: 48, y: 22, w: 96, h: 156, label: 'IN Accél.', tone: 'rose' },
        { x: 144, y: 22, w: 100, h: 156, label: 'OUT Relâché', tone: 'blue' },
        { x: 244, y: 22, w: 110, h: 156, label: 'IN Finish', tone: 'emerald' }
      ],
      actors: [
        { x: 48, y: 61, role: 'attacker', label: '1' },
        { x: 48, y: 139, role: 'attacker', label: '2' }
      ],
      arrows: [
        { x1: 56, y1: 61, x2: 354, y2: 61, type: 'run' },
        { x1: 56, y1: 139, x2: 354, y2: 139, type: 'run' }
      ]
    }
  },
  {
    id: 'cv-15',
    chapterId: 'vitesse',
    number: 15,
    theme: 'Foulée & Fréquence maximale',
    title: 'Alignement et axe de course (« Courir sur un rail »)',
    objective: 'Éliminer les oscillations latérales du tronc et des bras qui font perdre du temps et de l’énergie.',
    goal: 'Maintenir une trajectoire rectiligne parfaite et des appuis parallèles sur 50 m.',
    executionAndConditions:
      'Piste à 4 couloirs dont le centre est matérialisé sur 40 m par deux lignes parallèles espacées de 20 cm (ou corde tendue au sol), 1 observateur placé exactement dans l’axe derrière la ligne d’arrivée. Chaque coureur sprinte sur 40 m en posant ses pieds juste à gauche et à droite du rail central sans croiser.',
    instructions: [
      'Fixer droit devant un point sur la ligne d’arrivée à hauteur des yeux.',
      'Éviter que les mains ne croisent la ligne médiane du sternum devant le corps.'
    ],
    variables: {
      simplify: 'Vitesse sub-maximale (85 %) pour sentir l’alignement.',
      complexify: 'Sprint maximal 50 m avec retour vidéo ou grille d’observation stricte de face.'
    },
    realizationCriteria: [
      'Pieds posés parallèles dans l’axe (sans pointes ouvertes « en canard »).',
      'Stabilité totale de la tête et des épaules.'
    ],
    successCriteria: [
      'Zéro croisement de ligne centrale ni balancement latéral.',
      'Validation de l’axe par l’observateur en bout de couloir.'
    ],
    differentiation: {
      beginner: 'Marche rapide puis course à 80 % le long de la ligne.',
      intermediate: 'Sprint 40 m sur le rail avec observation frontale.',
      advanced: 'Sprint 60 m en couloir réglementaire sous fatigue.'
    },
    commonErrors: [
      { error: 'Bras gauche/droit qui traverse devant le nez.', remediation: 'Tenir deux petits bâtons ou foulards qui restent parallèles pendant le sprint.' },
      { error: 'Pose des pieds en canard vers l’extérieur.', remediation: 'Travailler des déroulés lents pied dans l’axe avant le sprint.' }
    ],
    evaluationAndSafety: 'Observateur placé 5 m après la zone de freinage pour garantir sa propre sécurité.',
    diagram: {
      court: 'vitesse',
      caption: 'Course sur rail axial (20 cm) avec observateur frontal en bout de piste',
      actors: [
        { x: 48, y: 61, role: 'attacker', label: '1' },
        { x: 48, y: 139, role: 'attacker', label: '2' },
        { x: 374, y: 61, role: 'coach', label: 'Obs1' },
        { x: 374, y: 139, role: 'coach', label: 'Obs2' }
      ],
      arrows: [
        { x1: 56, y1: 61, x2: 350, y2: 61, type: 'run' },
        { x1: 56, y1: 139, x2: 350, y2: 139, type: 'run' }
      ]
    }
  },
  {
    id: 'cv-16',
    chapterId: 'vitesse',
    number: 16,
    theme: 'Maintien de vitesse & Finish',
    title: 'Engagement du buste sur la ligne d’arrivée (« Casser le fil »)',
    objective: 'Gagner de précieux dixièmes sur la ligne en projetant le torse au dernier appui sans freiner.',
    goal: 'Franchir la ligne d’arrivée à pleine vitesse puis décélérer uniquement au-delà des 5 m suivants.',
    executionAndConditions:
      'Piste de 50 m à 4 couloirs avec un ruban léger en papier/laine (ou élastique très souple tenu par deux élèves sur le côté) tendu sur la ligne d’arrivée des 50 m et une ligne de freinage marquée à 65 m. Les coureurs s’élancent par vagues de 4 et apprennent à « casser le fil » avec le torse.',
    instructions: [
      'Ne jamais sauter sur la ligne d’arrivée (le saut ralentit) : courir comme si la ligne était 5 m plus loin.',
      'Sur la dernière foulée, envoyer les deux bras vers l’arrière et projeter la poitrine sur la ligne.'
    ],
    variables: {
      simplify: 'Travail à vitesse modérée sur 20 m pour coordonner la projection du buste.',
      complexify: 'Arrivée groupée en duel serré sur 60 m avec jugement photo/œil à la ligne.'
    },
    realizationCriteria: [
      'Aucune décélération visible dans les 5 derniers mètres.',
      'Torse passant en avant de la tête et des jambes sur le plan vertical.'
    ],
    successCriteria: [
      'Décélération amorcée uniquement après la ligne des 50 m.',
      'Engagement juste sur le fil sans chute.'
    ],
    differentiation: {
      beginner: 'Courir fort 5 m au-delà de la ligne sans projection particulière.',
      intermediate: 'Projection simple du buste au franchissement.',
      advanced: 'Finish engagé au coude-à-coude sur 60/80 m.'
    },
    commonErrors: [
      { error: 'Se redresser et ralentir 3 mètres avant la ligne.', remediation: 'Placer la ligne d’arrivée réelle au plot rouge à +5 m dans sa tête.' },
      { error: 'Tendre les mains ou la tête en avant (ce n’est pas le torse qui compte).', remediation: 'Envoyer les bras derrière les fesses pour offrir la poitrine.' }
    ],
    evaluationAndSafety: 'Le ruban doit casser ou se détacher sans aucune résistance ; zone de freinage de 15 m libre.',
    diagram: {
      court: 'vitesse',
      caption: 'Traversée à pleine vitesse et engagement du buste sur la ligne + décélération 15m',
      zones: [
        { x: 354, y: 22, w: 26, h: 156, label: 'Freinage', tone: 'blue' }
      ],
      actors: [
        { x: 48, y: 48, role: 'attacker', label: '1' },
        { x: 48, y: 100, role: 'attacker', label: '2' },
        { x: 48, y: 152, role: 'attacker', label: '3' },
        { x: 354, y: 185, role: 'coach', label: 'Juge' }
      ],
      arrows: [
        { x1: 56, y1: 48, x2: 374, y2: 48, type: 'run' },
        { x1: 56, y1: 100, x2: 374, y2: 100, type: 'run' },
        { x1: 56, y1: 152, x2: 374, y2: 152, type: 'run' }
      ]
    }
  },
  {
    id: 'cv-17',
    chapterId: 'vitesse',
    number: 17,
    theme: 'Maintien de vitesse & Finish',
    title: 'Courses à handicap pour duels équilibrés',
    objective: 'Stimuler le maintien de vitesse maximale jusqu’au bout grâce à une confrontation serrée sur la ligne.',
    goal: 'Résister au retour de l’adversaire ou rattraper son retard avant les 60 mètres.',
    executionAndConditions:
      'Piste de 60 m à 4 couloirs : d’après les temps de référence relevés précédemment, les coureurs de vitesses différentes partent avec des handicaps métriques calculés (0 m, +2 m, +4 m, +6 m) pour que les 4 sprinters arrivent virtuellement ensemble à la ligne d’arrivée.',
    instructions: [
      'Coureur de tête : ne jamais se retourner ; rester concentré sur son rythme et relâcher les épaules.',
      'Coureur de derrière : grignoter mètre après mètre grâce à l’amplitude dans les 20 derniers mètres.'
    ],
    variables: {
      simplify: 'Handicaps larges sur 50 m pour garantir des arrivées serrées.',
      complexify: 'Ajuster les handicaps au mètre près sur 80 m après chaque série.'
    },
    realizationCriteria: [
      'Respect de son couloir et de la ligne de départ attribuée.',
      'Engagement total jusqu’au franchissement de la ligne.'
    ],
    successCriteria: [
      'Écart à l’arrivée inférieur à 0,3 seconde entre les 4 coureurs.',
      'Maintien technique de la posture jusqu’à la fin.'
    ],
    differentiation: {
      beginner: 'Séries sur 50 m avec départ debout.',
      intermediate: 'Séries à handicap sur 60 m.',
      advanced: 'Séries sur 80 m avec chronométrage précis.'
    },
    commonErrors: [
      { error: 'Se crisper quand un adversaire revient à sa hauteur.', remediation: 'Relâcher volontairement les mains et augmenter la fréquence de bras.' },
      { error: 'Partir avant le signal pour compenser l’écart.', remediation: 'Application stricte des 3 commandements par le starter.' }
    ],
    evaluationAndSafety: 'Récupération de 3 minutes minimum entre deux séries ; retour par l’extérieur.',
    diagram: {
      court: 'vitesse',
      caption: 'Départs échelonnés à handicap pour provoquer un finish serré aux 60m',
      actors: [
        { x: 48, y: 48, role: 'attacker', label: '0m' },
        { x: 75, y: 87, role: 'attacker', label: '+2m' },
        { x: 100, y: 126, role: 'attacker', label: '+4m' },
        { x: 125, y: 165, role: 'attacker', label: '+6m' },
        { x: 354, y: 185, role: 'coach', label: 'Arr.' }
      ],
      arrows: [
        { x1: 56, y1: 48, x2: 354, y2: 48, type: 'run' },
        { x1: 83, y1: 87, x2: 354, y2: 87, type: 'run' },
        { x1: 108, y1: 126, x2: 354, y2: 126, type: 'run' },
        { x1: 133, y1: 165, x2: 354, y2: 165, type: 'run' }
      ]
    }
  },
  {
    id: 'cv-18',
    chapterId: 'vitesse',
    number: 18,
    theme: 'Maintien de vitesse & Finish',
    title: 'Résistance à la vitesse sur 80 m / 100 m progressif',
    objective: 'Combattre la baisse de fréquence et de longueur de foulée dans les 25 derniers mètres.',
    goal: 'Tenir la cadence des bras et la hauteur du bassin au-delà des 50 mètres sans s’effondrer.',
    executionAndConditions:
      'Piste de 80 m à 4 couloirs balisés à 30 m, 60 m et 80 m, avec un binôme observateur situé à 65 m qui vérifie que le coureur garde son genou haut et son bassin aligné. Trois vagues avec récupération complète de 4 minutes entre les 2 répétitions.',
    instructions: [
      'À 50 m, quand les jambes semblent lourdes, maintenir activement le mouvement des coudes vers l’arrière.',
      'Ne pas cambrer le dos ni laisser tomber les talons au sol.'
    ],
    variables: {
      simplify: 'Distance adaptée à 60 m avec 3 min de repos.',
      complexify: 'Sprint 80 m complet avec comparaison des chronos à 60 m et 80 m.'
    },
    realizationCriteria: [
      'Absence d’affaissement du bassin dans le dernier tiers.',
      'Continuité de la poussée active.'
    ],
    successCriteria: [
      'Écart de vitesse faible entre le tronçon 30–60 m et 60–80 m.',
      'Posture droite conservée à l’arrivée.'
    ],
    differentiation: {
      beginner: 'Courir 60 m à 95 % en privilégiant la propreté technique.',
      intermediate: 'Courir 60 m à 80 m à pleine intensité.',
      advanced: '2 × 80 m à 100 % avec mesure temps intermédiaire aux 50 m.'
    },
    commonErrors: [
      { error: 'Se crisper les dents serrées et bloquer sa respiration.', remediation: 'Expirer court et souple vers 40 m pour relâcher la ceinture scapulaire.' },
      { error: 'Partir trop lentement pour économiser.', remediation: 'Engager à 100 % dès les premiers mètres et gérer la posture.' }
    ],
    evaluationAndSafety: 'Attention particulière à l’échauffement préalable et au retour au calme (marche 2 min) pour éviter toute contracture.',
    diagram: {
      court: 'vitesse',
      caption: 'Sprint long 60-80m avec observation de la tenue du bassin dans le dernier tiers',
      zones: [
        { x: 255, y: 22, w: 99, h: 156, label: 'Résistance Finish', tone: 'amber' }
      ],
      actors: [
        { x: 48, y: 48, role: 'attacker', label: '1' },
        { x: 48, y: 100, role: 'attacker', label: '2' },
        { x: 48, y: 152, role: 'attacker', label: '3' },
        { x: 295, y: 185, role: 'coach', label: 'Obs' }
      ],
      arrows: [
        { x1: 56, y1: 48, x2: 354, y2: 48, type: 'run' },
        { x1: 56, y1: 100, x2: 354, y2: 100, type: 'run' },
        { x1: 56, y1: 152, x2: 354, y2: 152, type: 'run' }
      ]
    }
  },
  {
    id: 'cv-19',
    chapterId: 'vitesse',
    number: 19,
    theme: 'Maintien de vitesse & Finish',
    title: 'Atelier complet d’officiels : starter, chronométreurs et juges',
    objective: 'Maîtriser les règles officielles d’organisation et fiabiliser la prise de chronomètre manuel.',
    goal: 'Gérer une série de 60 m / 80 m en autonomie totale avec une précision de chronométrage < 0,2 s.',
    executionAndConditions:
      'Piste réglementaire avec 4 couloirs actifs, 1 élève starter (avec claquoir ou sifflet + bras levé pour être vu à l’arrivée), 4 chronométreurs à la ligne d’arrivée et 4 observateurs sur grille. Le starter baisse son bras vif au signal ; les chronométreurs déclenchent à la fumée/bras puis stoppent au passage du torse.',
    instructions: [
      'Chronométreur : déclencher au signal VISUEL du starter (bras qui tombe, jamais au son qui a du retard).',
      'Arrêter le chrono dès que le torse (pas les bras ni la tête) touche le plan vertical de la ligne.'
    ],
    variables: {
      simplify: 'Deux chronos sur le même coureur pour comparer et corriger l’écart.',
      complexify: 'Gestion complète d’un tableau de séries par les élèves avec saisie sur le calculateur.'
    },
    realizationCriteria: [
      'Synchronisation stricte entre le signal visuel du starter et le déclenchement.',
      'Observation fiable des 4 critères de processus.'
    ],
    successCriteria: [
      'Écart inférieur à 0,2 s entre deux chronométreurs sur un même couloir.',
      'Rotation rapide des rôles officiels / coureurs.'
    ],
    differentiation: {
      beginner: 'Utilisation d’un chronomètre simple avec annonce vocale.',
      intermediate: 'Double chronométrage manuel comparé.',
      advanced: 'Gestion intégrale du meeting classe (starter, juges de faux départ, chronos, secrétaires).'
    },
    commonErrors: [
      { error: 'Attendre d’entendre le coup de sifflet à 80 m (retard de 0,25 s).', remediation: 'Fixer la main ou le drapeau levé du starter.' },
      { error: 'Regarder le coureur 10 m avant la ligne et rater la ligne.', remediation: 'Se placer exactement dans l’alignement de la ligne blanche d’arrivée.' }
    ],
    evaluationAndSafety: 'Les observateurs restent derrière les lignes extérieures hors de la zone de décélération.',
    diagram: {
      court: 'vitesse',
      caption: 'Simulation officielle : starter visuel, coureurs en couloirs et chronométreurs alignés',
      actors: [
        { x: 48, y: 48, role: 'attacker', label: 'C1' },
        { x: 48, y: 100, role: 'attacker', label: 'C2' },
        { x: 48, y: 152, role: 'attacker', label: 'C3' },
        { x: 35, y: 185, role: 'coach', label: 'Start' },
        { x: 354, y: 18, role: 'passer', label: 'Ch1' },
        { x: 354, y: 185, role: 'passer', label: 'Ch2' }
      ],
      arrows: [
        { x1: 56, y1: 48, x2: 354, y2: 48, type: 'run' },
        { x1: 56, y1: 100, x2: 354, y2: 100, type: 'run' },
        { x1: 56, y1: 152, x2: 354, y2: 152, type: 'run' }
      ]
    }
  },
  {
    id: 'cv-20',
    chapterId: 'vitesse',
    number: 20,
    theme: 'Maintien de vitesse & Finish',
    title: 'Évaluation sommative de référence (60 m / 80 m) + grille',
    objective: 'Réaliser sa meilleure performance chronométrique en mobilisant départ, accélération, axe et finish.',
    goal: 'Produire deux essais optimaux en série homogène tout en validant les critères de processus.',
    executionAndConditions:
      'Piste officielle de 60 m / 80 m à 4 couloirs homogènes par niveau chronométrique, 2 essais séparés par au moins 6 minutes de récupération complète. Chaque vague est encadrée par la vague suivante (starter, chronométreurs et observateurs sur grille 1 ligne).',
    instructions: [
      'Appliquer la routine de départ maîtrisée et rester concentré sur son propre couloir.',
      'Donner son maximum jusqu’après la ligne avant de relâcher progressivement.'
    ],
    variables: {
      simplify: 'Distance adaptée à 50/60 m avec départ libre debout.',
      complexify: 'Distance 60/80 m avec départ commandé réglementaire et tolérance zéro faux départ.'
    },
    realizationCriteria: [
      'Départ réactif sans mouvement parasite.',
      'Accélération progressive, course axée et finish engagé.'
    ],
    successCriteria: [
      'Meilleure performance retenue sur les 2 essais.',
      'Validation des 4 observables sur la grille 1 ligne.'
    ],
    differentiation: {
      beginner: 'Séries sur 50/60 m adaptées.',
      intermediate: 'Épreuve standard avec 2 essais chronométrés.',
      advanced: 'Conditions compétition complètes avec starting-blocks.'
    },
    commonErrors: [
      { error: 'Négliger l’échauffement spécifique avant l’épreuve.', remediation: 'Conduire 12 min d’échauffement progressif + 2 accélérations avant le 1er essai.' },
      { error: 'S’arrêter trop brusquement après la ligne.', remediation: 'Décélérer sur 15 m puis marcher 2 minutes.' }
    ],
    evaluationAndSafety: 'Grille 1 ligne (Départ / Accélération / Course / Finish) renseignée puis saisie dans le calculateur ProfEPS.ma.',
    diagram: {
      court: 'vitesse',
      caption: 'Épreuve sommative 60m/80m en séries homogènes avec jury élève',
      actors: [
        { x: 48, y: 48, role: 'attacker', label: 'S1' },
        { x: 48, y: 87, role: 'attacker', label: 'S2' },
        { x: 48, y: 126, role: 'attacker', label: 'S3' },
        { x: 48, y: 165, role: 'attacker', label: 'S4' },
        { x: 35, y: 18, role: 'coach', label: 'Start' },
        { x: 354, y: 185, role: 'passer', label: 'Jury' }
      ],
      arrows: [
        { x1: 56, y1: 48, x2: 354, y2: 48, type: 'run' },
        { x1: 56, y1: 87, x2: 354, y2: 87, type: 'run' },
        { x1: 56, y1: 126, x2: 354, y2: 126, type: 'run' },
        { x1: 56, y1: 165, x2: 354, y2: 165, type: 'run' }
      ]
    }
  }
];

export const RELAIS_SITUATIONS: SituationSheet[] = [
  {
    id: 'cr-01',
    chapterId: 'relais',
    number: 1,
    theme: 'Transmission montante & descendante',
    title: 'Initiation à l’aveugle en file (marche puis trot)',
    objective: 'Maîtriser la pose franche du témoin dans la main ouverte sans jamais se retourner.',
    goal: 'Transmettre le témoin tout au long d’une file de 6 coureurs à l’allure du trot sans chute.',
    executionAndConditions:
      'Quatre couloirs de 40 m accueillant chacun une colonne de 6 élèves espacés d’1,5 m avec 1 témoin en mousse/plastique lisse par colonne. En marchant puis en trottant ensemble, le dernier remonte ou passe le témoin vers l’avant : au cri « Hop ! », le receveur tend le bras en arrière paume ouverte.',
    instructions: [
      'Donneur : garder le témoin vertical/oblique et frapper fermement de bas en haut (ou haut en bas) dans le V pouce-index.',
      'Receveur : ne jamais tourner la tête ; garder la main immobile derrière la hanche jusqu’au contact.'
    ],
    variables: {
      simplify: 'Sur place puis à la marche lente avec vérification visuelle tolérée au début.',
      complexify: 'Enchaîner à vitesse de course moyenne sur 50 m en alternant main droite → main gauche.'
    },
    realizationCriteria: [
      'Main receveuse stable et ouverte (pouce écarté vers le corps, 4 doigts joints).',
      'Regard du receveur maintenu droit vers l’avant.'
    ],
    successCriteria: [
      '5 passages propres consécutifs à l’aveugle sans chute de témoin.',
      'Fluidité du signal sonore « Hop ! ».'
    ],
    differentiation: {
      beginner: 'Transmission montante simple (mouvement naturel vers le haut).',
      intermediate: 'Transmission descendante (donneur pose par le haut dans paume vers le ciel).',
      advanced: 'Alternance droite → gauche → droite en file rapide.'
    },
    commonErrors: [
      { error: 'Receveur qui agite la main en cherchant le témoin derrière lui.', remediation: 'Tenir le bras immobile à hauteur de hanche jusqu’à sentir le témoin.' },
      { error: 'Donneur qui lance ou pousse dans les doigts fermés.', remediation: 'Exiger la forme « pistolet / V » nette avant le dépôt.' }
    ],
    evaluationAndSafety: 'Utiliser des témoins légers en mousse ou PVC lisse ; maintenir 1,5 m entre coureurs.',
    diagram: {
      court: 'relais',
      caption: 'Transmission à l’aveugle en colonne dynamique (signal « Hop ! »)',
      actors: [
        { x: 64, y: 61, role: 'passer', label: '4' },
        { x: 96, y: 61, role: 'attacker', label: '3' },
        { x: 128, y: 61, role: 'attacker', label: '2' },
        { x: 160, y: 61, role: 'attacker', label: '1' },
        { x: 64, y: 139, role: 'passer', label: 'D' },
        { x: 96, y: 139, role: 'attacker', label: 'C' },
        { x: 128, y: 139, role: 'attacker', label: 'B' },
        { x: 160, y: 139, role: 'attacker', label: 'A' }
      ],
      arrows: [
        { x1: 72, y1: 61, x2: 152, y2: 61, type: 'pass' },
        { x1: 168, y1: 61, x2: 270, y2: 61, type: 'run' },
        { x1: 72, y1: 139, x2: 152, y2: 139, type: 'pass' }
      ]
    }
  },
  {
    id: 'cr-02',
    chapterId: 'relais',
    number: 2,
    theme: 'Transmission montante & descendante',
    title: 'Passage alterné Main Droite → Main Gauche (système français)',
    objective: 'Éviter les changements de main du témoin en cours de course grâce à l’alternance gauche/droite.',
    goal: 'Transmettre sans jamais changer le témoin de main durant sa propre course.',
    executionAndConditions:
      'Quatre couloirs sur 60 m avec 4 relayeurs placés tous les 15 m (coureur 1 porte main droite côté intérieur du couloir, passe dans la main gauche de 2 côté extérieur, qui passe dans la main droite de 3, etc.), 1 témoin par couloir.',
    instructions: [
      'Coureur 1 court à gauche du couloir (témoin main droite) et vise le bras gauche de 2 placé à droite du couloir.',
      'Personne ne change le témoin de main entre la réception et la passe suivante.'
    ],
    variables: {
      simplify: 'Répéter en marchant puis en trottinant en ligne droite sur 40 m.',
      complexify: 'À pleine vitesse dans les 4 postes en respectant le placement gauche/droite dans le couloir.'
    },
    realizationCriteria: [
      'Respect rigoureux de l’espace intérieur/extérieur du couloir pour ne jamais se percuter.',
      'Passage net de la main droite vers la main gauche et inversement.'
    ],
    successCriteria: [
      'Zéro changement de main en course sur 3 passages complets.',
      'Aucune gêne mutuelle dans le couloir de 1,22 m.'
    ],
    differentiation: {
      beginner: 'Duo simple 1 (main droite) → 2 (main gauche).',
      intermediate: 'Quatuor complet sur ligne droite 60 m.',
      advanced: 'Quatuor sur piste ovale avec virages (coureurs 1 et 3 corde, 2 et 4 extérieur).'
    },
    commonErrors: [
      { error: 'Se retrouver pile derrière le receveur au risque de se marcher sur les talons.', remediation: 'Décaler systématiquement les lignes de course (gauche vs droite du couloir).' },
      { error: 'Changer automatiquement le témoin de main dès qu’on le reçoit.', remediation: 'Répéter à voix haute avant le départ : « Je reçois gauche, je garde gauche ! ».' }
    ],
    evaluationAndSafety: 'Vérifier l’espacement latéral dans le couloir avant chaque passage.',
    diagram: {
      court: 'relais',
      caption: 'Alternance Main Droite ↔ Main Gauche avec décalage latéral dans le couloir',
      actors: [
        { x: 64, y: 65, role: 'passer', label: '1(MD)' },
        { x: 165, y: 52, role: 'attacker', label: '2(MG)' },
        { x: 255, y: 65, role: 'passer', label: '3(MD)' },
        { x: 335, y: 52, role: 'attacker', label: '4(MG)' }
      ],
      arrows: [
        { x1: 72, y1: 65, x2: 158, y2: 56, type: 'pass' },
        { x1: 172, y1: 54, x2: 248, y2: 64, type: 'pass' },
        { x1: 262, y1: 64, x2: 328, y2: 56, type: 'pass' }
      ]
    }
  },
  {
    id: 'cr-03',
    chapterId: 'relais',
    number: 3,
    theme: 'Transmission montante & descendante',
    title: 'Synchronisation du signal sonore et précision du bras tendu',
    objective: 'Réduire le temps bras tendu (qui freine la course) au strict minimum (~1 seconde).',
    goal: 'Ne tendre le bras qu’au signal « Hop ! » du donneur à 1,5 m derrière.',
    executionAndConditions:
      'Trois couloirs de 50 m en binômes (donneur part à 15 m derrière, receveur attend à l’entrée de la zone), 1 témoin par binôme. Le receveur court bras libres comme un vrai sprinter ; dès que le donneur est à portée de bras, il crie « Hop ! », le receveur tend le bras en arrière et saisit au vol.',
    instructions: [
      'Receveur : courir les premiers mètres en balançant les deux bras normalement pour prendre de la vitesse.',
      'Donneur : ne crier « Hop ! » que lorsqu’on est certain d’atteindre la main en 2 foulées.'
    ],
    variables: {
      simplify: 'Crier « Hop ! » dès l’entrée dans la zone à 3 m d’écart.',
      complexify: 'Donneur lance le signal uniquement lorsque la distance est inférieure à 1,5 m.'
    },
    realizationCriteria: [
      'Maintien de la vitesse de course pendant la transmission sans freinage.',
      'Timing précis entre l’appel vocal, l’ouverture de la main et le dépôt.'
    ],
    successCriteria: [
      'Bras tendu moins de 3 foulées avant le contact.',
      '4 transmissions propres sur 5 à vitesse élevée.'
    ],
    differentiation: {
      beginner: 'Vitesse sub-maximale (80 %) avec bras déjà prêt à l’entrée de zone.',
      intermediate: 'Course bras libres puis ouverture au « Hop ! ».',
      advanced: 'Passage à vitesse maximale 100 % avec chronométrage.'
    },
    commonErrors: [
      { error: 'Receveur tend le bras dès le premier pas (perd 20 % de sa vitesse).', remediation: 'Interdire de tendre la main avant d’entendre le signal.' },
      { error: 'Donneur crie trop tard et percute le partenaire.', remediation: 'Crier dès le franchissement d’un plot situé à 2 m du receveur.' }
    ],
    evaluationAndSafety: 'Contrôler que les couloirs voisins ne crient pas de faux signaux ; utiliser des prénoms si besoin (« Hop Ali ! »).',
    diagram: {
      court: 'relais',
      caption: 'Déclenchement tardif du bras receveur au signal sonore dans la zone 20m',
      actors: [
        { x: 100, y: 61, role: 'passer', label: 'D1' },
        { x: 175, y: 61, role: 'attacker', label: 'R1' },
        { x: 100, y: 139, role: 'passer', label: 'D2' },
        { x: 175, y: 139, role: 'attacker', label: 'R2' }
      ],
      arrows: [
        { x1: 108, y1: 61, x2: 225, y2: 61, type: 'run' },
        { x1: 182, y1: 61, x2: 335, y2: 61, type: 'run' },
        { x1: 108, y1: 139, x2: 225, y2: 139, type: 'run' }
      ]
    }
  },
  {
    id: 'cr-04',
    chapterId: 'relais',
    number: 4,
    theme: 'Transmission montante & descendante',
    title: 'Transmission descendante « coup de hache » sur témoin libre',
    objective: 'Gagner en sûreté et en amplitude de réception grâce au geste descendant dans la paume vers le ciel.',
    goal: 'Réussir 5 transmissions descendantes propres à pleine vitesse en gardant le témoin bien saisi par le bout.',
    executionAndConditions:
      'Quatre couloirs de 50 m en binômes (1 témoin par binôme). Le receveur tend le bras en arrière presque horizontal, paume tournée vers le haut et pouce vers l’extérieur ; le donneur saisit la base du témoin et le dépose de haut en bas fermement dans la paume ouverte.',
    instructions: [
      'Receveur : présenter une « table » ferme paume vers le ciel, doigts collés, pouce écarté.',
      'Donneur : tenir le témoin par le tiers inférieur afin d’offrir une grande surface libre au receveur.'
    ],
    variables: {
      simplify: 'Travail à vitesse modérée sur 30 m.',
      complexify: 'Comparaison chronométrée entre passage montant et descendant sur 50 m.'
    },
    realizationCriteria: [
      'Aucun glissement du témoin des doigts lors du choc descendant.',
      'Donneur garde assez de témoin libre (min 12 cm).'
    ],
    successCriteria: [
      '5 passages sur 5 sans chute ni hésitation.',
      'Position optimale de prise immédiate pour la course suivante.'
    ],
    differentiation: {
      beginner: 'Geste descendant lent sur place puis marche.',
      intermediate: 'Transmission descendante en vitesse dans la zone.',
      advanced: 'Enchaînement à 4 coureurs en rythme maximal.'
    },
    commonErrors: [
      { error: 'Tenir le témoin par le milieu (plus aucune place pour la main du receveur).', remediation: 'Mettre un ruban adhésif au milieu : donneur saisit dessous, receveur saisit dessus.' },
      { error: 'Main receveuse trop basse près des genoux.', remediation: 'Monter le poignet au niveau de la taille/épaule.' }
    ],
    evaluationAndSafety: 'Attention au contact sec sans taper sur les doigts du partenaire.',
    diagram: {
      court: 'relais',
      caption: 'Passage descendant : paume vers le ciel du receveur et dépôt par le haut',
      actors: [
        { x: 112, y: 100, role: 'passer', label: 'D' },
        { x: 185, y: 100, role: 'attacker', label: 'R' },
        { x: 265, y: 100, role: 'target', label: 'Sortie' }
      ],
      arrows: [
        { x1: 120, y1: 100, x2: 225, y2: 100, type: 'run' },
        { x1: 192, y1: 100, x2: 260, y2: 100, type: 'pass' }
      ]
    }
  },
  {
    id: 'cr-05',
    chapterId: 'relais',
    number: 5,
    theme: 'Transmission montante & descendante',
    title: 'Défi technique de transmission sans rupture à 3 coureurs',
    objective: 'Enchaîner deux passages successifs (réception puis passe) en maintenant une vitesse constante.',
    goal: 'Couvrir 90 m en trio plus vite que la somme des chronos individuels grâce aux passages lancés.',
    executionAndConditions:
      'Piste de 90 m (ou 2 × 45 m) sur 4 couloirs avec 3 relayeurs par couloir (1 témoin par trio) et un chronométreur à l’arrivée. Le coureur 2 reçoit au 25e mètre, sprinte 30 m et transmet au coureur 3 au 55e mètre qui finit aux 90 m.',
    instructions: [
      'Coureur 2 : rester très vigilant pour enchaîner réception propre et relance immédiate vers 3.',
      'Ne pas relâcher son effort une fois le témoin donné : freiner progressivement dans son couloir.'
    ],
    variables: {
      simplify: 'Distances réduites (3 × 25 m = 75 m) avec marques fixes.',
      complexify: '3 × 40 m en confrontation directe contre les autres couloirs.'
    },
    realizationCriteria: [
      'Aucun arrêt du témoin entre les coureurs.',
      'Respect des couloirs après transmission.'
    ],
    successCriteria: [
      'Zéro chute de témoin sur les 2 transmissions.',
      'Gain de temps par rapport aux 3 chronos individuels additionnés.'
    ],
    differentiation: {
      beginner: 'Zones élargies à 25 m pour sécuriser la passe.',
      intermediate: 'Zones réglementaires de 20 m.',
      advanced: 'Calcul précis de l’écart entre somme des temps et temps du trio.'
    },
    commonErrors: [
      { error: 'Coureur 2 qui s’arrête à moitié après avoir pris le témoin.', remediation: 'Fixer déjà les yeux sur le coureur 3 dès le passage de témoin.' },
      { error: 'Couper le couloir voisin en s’écartant.', remediation: 'Attendre que tous les adversaires soient passés avant de sortir de son couloir.' }
    ],
    evaluationAndSafety: 'Contrôler la zone d’arrivée et les retours en marchant par l’extérieur.',
    diagram: {
      court: 'relais',
      caption: 'Enchaînement en trio sur 90m (2 transmissions dans le même couloir)',
      actors: [
        { x: 48, y: 61, role: 'passer', label: '1' },
        { x: 165, y: 61, role: 'attacker', label: '2' },
        { x: 265, y: 61, role: 'attacker', label: '3' },
        { x: 354, y: 61, role: 'target', label: 'Fin' }
      ],
      arrows: [
        { x1: 56, y1: 61, x2: 185, y2: 61, type: 'run' },
        { x1: 185, y1: 61, x2: 280, y2: 61, type: 'pass' },
        { x1: 280, y1: 61, x2: 350, y2: 61, type: 'run' }
      ]
    }
  },
  {
    id: 'cr-06',
    chapterId: 'relais',
    number: 6,
    theme: 'Prise de marque & Lancement',
    title: 'Étalonnage de la marque de déclenchement (en pieds / mètres)',
    objective: 'Déterminer la distance exacte de marque pour que donneur et receveur se rejoignent au milieu de la zone à pleine vitesse.',
    goal: 'Caler une marque personnelle fiable permettant la passe au centre des 20 m sans freinage.',
    executionAndConditions:
      'Quatre couloirs équipés d’un décamètre ou plots de 4 à 10 m en amont de la zone d’élan (1 ruban adhésif ou plot marqueur par duo). Le receveur choisit une marque initiale (ex. 16 pieds ou 5 m avant lui) : quand le donneur lancé franchit la marque, le receveur part à 100 %. Un observateur note si le contact a lieu trop tôt, au milieu ou trop tard, puis ajuste la marque.',
    instructions: [
      'Si le donneur rattrape trop tôt → reculer la marque de 2 pieds (plus loin derrière).',
      'Si le donneur peine à rattraper → avancer la marque de 2 pieds (plus près).'
    ],
    variables: {
      simplify: 'Marque fixe imposée à 5 m pour tout le monde puis ajustement simple (+/- 1 m).',
      complexify: 'Étalonnage individuel précis au pied près pour chaque paire 1→2, 2→3, 3→4.'
    },
    realizationCriteria: [
      'Départ à 100 % du receveur sans hésitation au passage de la marque.',
      'Vitesse maximale des deux coureurs au moment de la jonction.'
    ],
    successCriteria: [
      'Transmission réalisée entre les 8 et 16 mètres de la zone 3 fois de suite.',
      'Zéro piétinement d’attente.'
    ],
    differentiation: {
      beginner: 'Marque calibrée à 4–5 m à vitesse modérée.',
      intermediate: 'Étalonnage fin en 3 essais de réglage.',
      advanced: 'Marque ajustée pour tenir compte de la fatigue de fin de course en virage.'
    },
    commonErrors: [
      { error: 'Receveur qui regarde derrière lui 3 fois après son départ.', remediation: 'Un seul regard sur la marque avant de partir ; une fois franchie, sprint tête droite.' },
      { error: 'Partir au petit trot par peur de ne pas recevoir.', remediation: 'Insister : « Fais confiance à ta marque, cours à fond ! ».' }
    ],
    evaluationAndSafety: 'Marque posée uniquement avec ruban plat adhésif (jamais d’objet dur au milieu du couloir).',
    diagram: {
      court: 'relais',
      caption: 'Étalonnage de la marque de déclenchement pour jonction au cœur des 20m',
      actors: [
        { x: 48, y: 61, role: 'passer', label: 'Donneur' },
        { x: 132, y: 61, role: 'cone', label: 'Marque' },
        { x: 170, y: 61, role: 'attacker', label: 'Recev.' },
        { x: 225, y: 185, role: 'coach', label: 'Obs' }
      ],
      arrows: [
        { x1: 56, y1: 61, x2: 220, y2: 61, type: 'run' },
        { x1: 176, y1: 61, x2: 265, y2: 61, type: 'run' }
      ]
    }
  },
  {
    id: 'cr-07',
    chapterId: 'relais',
    number: 7,
    theme: 'Prise de marque & Lancement',
    title: 'Départ du receveur en position trois-appuis avec torsion de tête',
    objective: 'Gagner en explosivité dès la première foulée tout en conservant le contrôle visuel de la marque.',
    goal: 'Démarrer instantanément à l’instant précis où le donneur pose le pied sur le ruban.',
    executionAndConditions:
      'Quatre couloirs avec zone d’élan (10 m avant les 20 m), binômes avec 1 témoin et 1 observateur à hauteur de la marque. Le receveur se place fléchi une main au sol (ou position basse prête), regarde sous son épaule vers la marque et décolle explosivement au passage du partenaire.',
    instructions: [
      'Ne pas regarder directement le donneur : fixer la marque blanche au sol jusqu’à ce que ses chaussures la coupent.',
      'Dès l’impact sur la marque, tourner la tête vers l’avant et pousser très fort vers la zone.'
    ],
    variables: {
      simplify: 'Départ debout trois-quarts face à la marque.',
      complexify: 'Départ trois-appuis complet en début de zone d’élan avec donneur lancé depuis 30 m.'
    },
    realizationCriteria: [
      'Démarrage net sans faux pas en arrière.',
      'Position basse puissante sur les 4 premières foulées.'
    ],
    successCriteria: [
      'Retard inférieur à 0,2 s entre passage sur marque et décollage du receveur.',
      'Réussite de la transmission en pleine accélération.'
    ],
    differentiation: {
      beginner: 'Position debout tournée sur le côté.',
      intermediate: 'Position trépied adaptée (main avant levée, tête tournée).',
      advanced: 'Départ explosif sur virage ou ligne droite avec vitesse maximale du donneur.'
    },
    commonErrors: [
      { error: 'Fixer le buste du donneur au loin et partir trop tôt.', remediation: 'Cacher la vue au loin et ne regarder que les 50 cm devant le ruban.' },
      { error: 'Rester tourné sur le côté pendant les 3 premières foulées.', remediation: 'Ramener les épaules face au couloir dès le premier appui.' }
    ],
    evaluationAndSafety: 'Récupération 90 s entre répétitions ; vérifier que le ruban reste bien fixé.',
    diagram: {
      court: 'relais',
      caption: 'Placement du receveur à l’entrée de zone d’élan et contrôle visuel de la marque',
      actors: [
        { x: 64, y: 100, role: 'passer', label: 'D' },
        { x: 132, y: 100, role: 'cone', label: 'Marque' },
        { x: 170, y: 100, role: 'attacker', label: 'R' },
        { x: 132, y: 185, role: 'coach', label: 'Obs' }
      ],
      arrows: [
        { x1: 72, y1: 100, x2: 225, y2: 100, type: 'run' },
        { x1: 178, y1: 100, x2: 280, y2: 100, type: 'run' }
      ]
    }
  },
  {
    id: 'cr-08',
    chapterId: 'relais',
    number: 8,
    theme: 'Prise de marque & Lancement',
    title: 'Courir vite sans attendre : confiance dans la vitesse de lancement',
    objective: 'Supprimer le réflexe d’attendre le donneur en comprenant que le témoin va plus vite quand les deux courent.',
    goal: 'Atteindre sa vitesse de croisière avant de tendre le bras pour recevoir.',
    executionAndConditions:
      'Piste de 60 m avec plots à 15 m, 25 m (entrée zone) et 45 m (sortie zone), 1 observateur mesurant le temps de traversée du témoin entre 20 m et 50 m. Si le receveur part trop lentement ou freine en zone, l’observateur signale la perte de vitesse sur le témoin.',
    instructions: [
      '« Cours comme si tu voulais t’échapper du donneur ! » sur les 10 premiers mètres.',
      'C’est au donneur de te rattraper grâce à ta marque ; toi tu ne freines jamais.'
    ],
    variables: {
      simplify: 'Donneur part avec 2 m d’avance réelle pour rassurer le receveur.',
      complexify: 'Donneur fatigue simulée (vient de courir 50 m à bloc) obligeant le receveur à ajuster le timing.'
    },
    realizationCriteria: [
      'Absence de décélération visible dans la zone d’élan.',
      'Vitesse du témoin continue de bout en bout.'
    ],
    successCriteria: [
      'Temps de passage sur les 30 m centraux inférieur à la somme des temps arrêtés.',
      'Confiance mutuelle visible entre les partenaires.'
    ],
    differentiation: {
      beginner: 'Marque courte de sécurité (3,5 m) pour faciliter le rattrapage.',
      intermediate: 'Marque réelle de compétition (5–7 m).',
      advanced: 'Mesure chrono comparée sur la zone de 30 m (20→50 m).'
    },
    commonErrors: [
      { error: 'Regarder derrière soi en courant (perte immédiate de vitesse).', remediation: 'Interdire tout coup d’œil après le premier mètre.' },
      { error: 'Donneur qui ralentit à 2 m du receveur.', remediation: 'Continuer à pousser jusqu’après le dépôt du témoin.' }
    ],
    evaluationAndSafety: 'Récupération 2 minutes entre passages ; retours calmes hors piste.',
    diagram: {
      court: 'relais',
      caption: 'Chronométrage du témoin en zone lancée (20m → 50m) pour vérifier l’absence de freinage',
      zones: [
        { x: 145, y: 22, w: 140, h: 156, label: 'Tronçon témoin 30m', tone: 'emerald' }
      ],
      actors: [
        { x: 48, y: 61, role: 'passer', label: 'D' },
        { x: 170, y: 61, role: 'attacker', label: 'R' },
        { x: 215, y: 185, role: 'coach', label: 'Ch' }
      ],
      arrows: [
        { x1: 56, y1: 61, x2: 245, y2: 61, type: 'run' },
        { x1: 178, y1: 61, x2: 335, y2: 61, type: 'run' }
      ]
    }
  },
  {
    id: 'cr-09',
    chapterId: 'relais',
    number: 9,
    theme: 'Prise de marque & Lancement',
    title: 'Adaptation de marque sur donneur rapide vs donneur fatigué',
    objective: 'Comprendre et anticiper les variations de vitesse d’arrivée du donneur en fin de course.',
    goal: 'Réussir la transmission malgré un donneur plus rapide ou plus lent que d’habitude.',
    executionAndConditions:
      'Deux couloirs sur 80 m (donneur effectue d’abord 50 m à 100 % ou 80 % avant d’arriver sur le receveur, sans le prévenir à l’avance), trios avec observateur. Le receveur part à sa marque, sent si le signal « Hop ! » tarde ou arrive tôt, et adapte son bras pour sécuriser le passage avant la ligne des 20 m.',
    instructions: [
      'Si tu n’entends pas « Hop ! » après 12 m dans la zone, garde ta vitesse mais reste prêt à écouter ; si le donneur crie « Ralentis ! », décélère légèrement sans t’arrêter.',
      'Donneur : communiquer par le volume de la voix si l’écart est plus grand que prévu.'
    ],
    variables: {
      simplify: 'Distance courte de 30 m pour le donneur.',
      complexify: 'Donneur parcourt 60 m à fond avant la transmission pour simuler une fatigue réelle.'
    },
    realizationCriteria: [
      'Communication d’urgence efficace entre partenaires.',
      'Sauvetage réussi à l’intérieur des 20 m même en cas d’imprévu.'
    ],
    successCriteria: [
      '4 transmissions sur 5 validées à l’intérieur des limites réglementaires.',
      'Zéro chute ni hors zone.'
    ],
    differentiation: {
      beginner: 'Adaptation sur vitesse modérée.',
      intermediate: 'Gestion de la fatigue après 50 m de course.',
      advanced: 'Simulation complète de fin de 4×60 m sous pression.'
    },
    commonErrors: [
      { error: 'Sortir de la zone des 20 m avant d’avoir reçu le témoin.', remediation: 'Connaître la ligne de sortie (plot rouge) et ajuster dans les 3 derniers mètres.' },
      { error: 'S’arrêter brutalement et se faire percuter.', remediation: 'Décélérer progressivement uniquement si le partenaire crie « Freine ! ».' }
    ],
    evaluationAndSafety: 'Échauffement suffisant avant des sprints de 60 m ; pause de 3 minutes.',
    diagram: {
      court: 'relais',
      caption: 'Gestion de la transmission après 50m d’effort réel du donneur',
      actors: [
        { x: 48, y: 100, role: 'passer', label: 'D (50m)' },
        { x: 170, y: 100, role: 'attacker', label: 'R' },
        { x: 260, y: 18, role: 'cone', label: 'Limite 20m' }
      ],
      arrows: [
        { x1: 56, y1: 100, x2: 245, y2: 100, type: 'run' },
        { x1: 178, y1: 100, x2: 335, y2: 100, type: 'run' }
      ]
    }
  },
  {
    id: 'cr-10',
    chapterId: 'relais',
    number: 10,
    theme: 'Prise de marque & Lancement',
    title: 'Défi vitesse de réaction de la paire face à l’horloge',
    objective: 'Perfectionner la réactivité au passage de marque pour gagner des centièmes décisifs.',
    goal: 'Battre le record de la paire sur 40 m incluant le passage en zone.',
    executionAndConditions:
      'Quatre couloirs de 40 m (donneur part à 20 m en amont de la zone, receveur part de l’entrée zone pour finir aux 40 m), 2 chronos par couloir mesurant exclusivement le temps du témoin entre l’entrée de la zone d’élan et les 40 m.',
    instructions: [
      'Ne laisser aucun dixième au démarrage de la marque : « marque coupée = déjà parti ».',
      'Passage dynamique sans changer la trajectoire de course.'
    ],
    variables: {
      simplify: 'Deux essais pour battre son propre record sans opposition.',
      complexify: 'Confrontation directe entre deux paires dans les couloirs voisins.'
    },
    realizationCriteria: [
      'Absence de crispation à l’instant du passage.',
      'Vitesse maximale tenue jusqu’aux 40 m.'
    ],
    successCriteria: [
      'Amélioration du temps entre essai 1 et essai 2.',
      'Passage net au deuxième tiers de la zone.'
    ],
    differentiation: {
      beginner: 'Focus sur propreté technique avant le chrono.',
      intermediate: 'Recherche de performance chronométrique sur 2×20 m.',
      advanced: 'Optimisation fine des marques avec analyse du delta.'
    },
    commonErrors: [
      { error: 'Oublier la technique et jeter la main par envie d’aller trop vite.', remediation: 'Conserver les repères précis (« Hop ! » + paume fixe).' },
      { error: 'Partir avant le passage sur la marque par précipitation.', remediation: 'Un observateur valide ou annule le départ si anticipé.' }
    ],
    evaluationAndSafety: 'Récupération complète de 2 à 3 minutes entre les 2 essais.',
    diagram: {
      court: 'relais',
      caption: 'Duel de paires chronométré sur 40m incluant lancement et transmission',
      actors: [
        { x: 48, y: 61, role: 'passer', label: 'A1' },
        { x: 170, y: 61, role: 'attacker', label: 'A2' },
        { x: 48, y: 139, role: 'passer', label: 'B1' },
        { x: 170, y: 139, role: 'attacker', label: 'B2' },
        { x: 354, y: 185, role: 'coach', label: 'Ch' }
      ],
      arrows: [
        { x1: 56, y1: 61, x2: 245, y2: 61, type: 'run' },
        { x1: 178, y1: 61, x2: 354, y2: 61, type: 'run' },
        { x1: 56, y1: 139, x2: 245, y2: 139, type: 'run' },
        { x1: 178, y1: 139, x2: 354, y2: 139, type: 'run' }
      ]
    }
  },
  {
    id: 'cr-11',
    chapterId: 'relais',
    number: 11,
    theme: 'Zone de transmission 20m',
    title: 'Utilisation réglementaire de la zone de pré-élan (10 m + 20 m)',
    objective: 'Distinguer zone d’élan (10 m pour accélérer) et zone de transmission (20 m pour passer le témoin).',
    goal: 'Réaliser la transmission exclusivement entre la ligne des 0 m et celle des 20 m.',
    executionAndConditions:
      'Piste réglementaire balisée : ligne d’élan (jaune, -10 m), ligne d’entrée de zone (blanche, 0 m), ligne de sortie de zone (rouge, +20 m). Deux juges de zone élève postés sur les lignes blanche et rouge vérifient que le témoin change de main strictement à l’intérieur des 20 m.',
    instructions: [
      'Receveur : s’élancer depuis la ligne jaune (-10 m) pour entrer déjà lancé dans la zone blanche.',
      'Donneur : ne jamais lâcher le témoin avant la ligne blanche ni après la ligne rouge.'
    ],
    variables: {
      simplify: 'Marquer le centre des 20 m par un grand plot vert (« zone idéale »).',
      complexify: 'Disqualification immédiate si le témoin touche la main avant l’entrée ou après la sortie.'
    },
    realizationCriteria: [
      'Prise de vitesse effective dans les 10 m de pré-élan.',
      'Transmission réalisée entre le 10e et le 18e mètre de la zone.'
    ],
    successCriteria: [
      '5 passages sur 5 validés par les juges de zone.',
      'Aucun lancer de témoin en bout de zone.'
    ],
    differentiation: {
      beginner: 'Zone tolérée de 25 m avec rappel visuel net.',
      intermediate: 'Zone officielle 10 m + 20 m.',
      advanced: 'Passage ciblé dans les 5 derniers mètres (vitesse maximale).'
    },
    commonErrors: [
      { error: 'Receveur qui part déjà sur la ligne d’entrée (0 m) et perd 10 m d’élan.', remediation: 'Expliquer l’intérêt de la zone jaune : plus on accélère avant d’entrer, plus la passe est rapide.' },
      { error: 'Passer trop tôt à 1 m de l’entrée.', remediation: 'Reculer la marque de lancement de 2 m.' }
    ],
    evaluationAndSafety: 'Les juges lèvent un fanion vert (valide) ou rouge (hors zone) en observant les pieds et le témoin.',
    diagram: {
      court: 'relais',
      caption: 'Décomposition 10m de pré-élan + 20m de transmission contrôlée par 2 juges',
      zones: [
        { x: 120, y: 22, w: 50, h: 156, label: 'Élan 10m', tone: 'blue' },
        { x: 170, y: 22, w: 90, h: 156, label: 'Transmission 20m', tone: 'amber' }
      ],
      actors: [
        { x: 48, y: 61, role: 'passer', label: 'D' },
        { x: 126, y: 61, role: 'attacker', label: 'R' },
        { x: 170, y: 185, role: 'coach', label: 'J.Ent' },
        { x: 260, y: 185, role: 'coach', label: 'J.Sor' }
      ],
      arrows: [
        { x1: 56, y1: 61, x2: 245, y2: 61, type: 'run' },
        { x1: 134, y1: 61, x2: 335, y2: 61, type: 'run' }
      ]
    }
  },
  {
    id: 'cr-12',
    chapterId: 'relais',
    number: 12,
    theme: 'Zone de transmission 20m',
    title: 'Gestion de la chute de témoin et maintien du couloir',
    objective: 'Maîtriser les procédures réglementaires en cas d’incident de passage sans paniquer ni gêner les adversaires.',
    goal: 'Récupérer proprement un témoin échappé et dégager son couloir après la passe.',
    executionAndConditions:
      'Quatre couloirs sur 50 m avec scénario simulé en zone : dans la moitié des essais, le témoin tombe volontairement au sol à l’entrée de zone ; le donneur (responsable de l’incident tant qu’il n’est pas transmis) ou le receveur (s’il l’a touché) le ramasse sans entrer dans le couloir voisin et relance. Puis le donneur attend la fin de vague dans son couloir.',
    instructions: [
      'En cas de chute : seul celui qui l’a fait tomber peut le ramasser ; ne jamais empiéter sur le couloir voisin.',
      'Après avoir donné le témoin : continuer dans son couloir en ralentissant sans couper la route.'
    ],
    variables: {
      simplify: 'Simulation lente expliquée étape par étape.',
      complexify: 'Scénario imprévu en confrontation directe entre 4 couloirs.'
    },
    realizationCriteria: [
      'Réaction calme sans cris ni blocage des adversaires.',
      'Respect strict des lignes blanches du couloir.'
    ],
    successCriteria: [
      'Aucune gêne d’un couloir voisin sur 4 manches.',
      'Application exacte de la règle du ramassage.'
    ],
    differentiation: {
      beginner: 'Règle verbale vérifiée par quizz rapide sur la piste.',
      intermediate: 'Simulation pratique en couloirs.',
      advanced: 'Application réelle en compétition arbitrée.'
    },
    commonErrors: [
      { error: 'Le receveur sort immédiatement à gauche ou droite juste après le passage.', remediation: 'Rester dans son couloir 10 secondes jusqu’à l’arrêt complet de la série.' },
      { error: 'Lancer le témoin de loin dans les derniers mètres.', remediation: 'Sanctionner tout lancer de témoin (transmission de main à main obligatoire).' }
    ],
    evaluationAndSafety: 'Sécurité des appuis lors du freinage ; zéro croisement sauvage sur la piste.',
    diagram: {
      court: 'relais',
      caption: 'Procédure réglementaire : ramassage dans son couloir et maintien après passe',
      actors: [
        { x: 185, y: 61, role: 'passer', label: 'D1' },
        { x: 215, y: 61, role: 'attacker', label: 'R1' },
        { x: 185, y: 113, role: 'passer', label: 'D2' },
        { x: 215, y: 113, role: 'attacker', label: 'R2' }
      ],
      arrows: [
        { x1: 192, y1: 61, x2: 248, y2: 61, type: 'run' },
        { x1: 222, y1: 61, x2: 335, y2: 61, type: 'run' },
        { x1: 192, y1: 113, x2: 248, y2: 113, type: 'run' }
      ]
    }
  },
  {
    id: 'cr-13',
    chapterId: 'relais',
    number: 13,
    theme: 'Zone de transmission 20m',
    title: 'Passage en zone sous pression de couloirs voisins (confrontation)',
    objective: 'Conserver son calme et sa précision acoustique/tactile lorsque d’autres équipes courent au coude-à-coude.',
    goal: 'Réussir un passage propre dans les 20 m malgré le bruit et le duel latéral.',
    executionAndConditions:
      'Quatre couloirs occupés simultanément par 4 paires adverses (1 témoin par paire) sur 60 m. Départ simultané au claquoir : les 4 donneurs arrivent ensemble dans la zone des 20 m ; chaque paire utilise un code vocal personnalisé (prénom ou mot clé) pour ne pas confondre les signaux.',
    instructions: [
      'Utiliser le prénom du receveur avant le « Hop ! » (« Sami, Hop ! »).',
      'Rester concentré uniquement sur son propre couloir sans regarder les voisins.'
    ],
    variables: {
      simplify: 'Utiliser un couloir sur deux (couloirs 1, 3, 5) pour espacer les cris.',
      complexify: 'Couloirs adjacents complets 1 à 4 avec départ en duel serré.'
    },
    realizationCriteria: [
      'Aucun déclenchement de main sur le cri du couloir voisin.',
      'Maintien de la vitesse optimale dans la zone.'
    ],
    successCriteria: [
      '4 couloirs validés simultanément sans faute de zone ni confusion vocale.',
      'Forte intensité compétitive respectueuse.'
    ],
    differentiation: {
      beginner: 'Couloirs espacés avec mot clé simple.',
      intermediate: 'Confrontation directe sur 4 couloirs adjacents.',
      advanced: 'Relais sur 4 × 50 m complet en duel.'
    },
    commonErrors: [
      { error: 'Tendre la main quand le couloir voisin crie « Hop ! ».', remediation: 'Codifier le signal personnel de l’équipe avant le départ.' },
      { error: 'Ralentir pour observer qui est devant.', remediation: 'Fixer la ligne blanche devant soi.' }
    ],
    evaluationAndSafety: 'Respect absolu des couloirs après transmission.',
    diagram: {
      court: 'relais',
      caption: 'Confrontation simultanée de 4 paires dans la zone des 20m avec codes vocaux',
      actors: [
        { x: 88, y: 35, role: 'passer', label: 'A1' },
        { x: 175, y: 35, role: 'attacker', label: 'A2' },
        { x: 88, y: 61, role: 'passer', label: 'B1' },
        { x: 175, y: 61, role: 'attacker', label: 'B2' },
        { x: 88, y: 87, role: 'passer', label: 'C1' },
        { x: 175, y: 87, role: 'attacker', label: 'C2' },
        { x: 88, y: 113, role: 'passer', label: 'D1' },
        { x: 175, y: 113, role: 'attacker', label: 'D2' }
      ],
      arrows: [
        { x1: 96, y1: 35, x2: 245, y2: 35, type: 'run' },
        { x1: 96, y1: 61, x2: 245, y2: 61, type: 'run' },
        { x1: 96, y1: 87, x2: 245, y2: 87, type: 'run' },
        { x1: 96, y1: 113, x2: 245, y2: 113, type: 'run' }
      ]
    }
  },
  {
    id: 'cr-14',
    chapterId: 'relais',
    number: 14,
    theme: 'Zone de transmission 20m',
    title: 'Passage corde / extérieur en virage de piste 200 m / 400 m',
    objective: 'Adapter le placement dans le couloir et la visibilité de marque lorsque la transmission a lieu en sortie de virage.',
    goal: 'Exécuter un passage fluide du couloir intérieur (donneur) vers le couloir extérieur (receveur) sans couper la corde.',
    executionAndConditions:
      'Virage de piste balisé par des plots en arc (ou couloir courbé de 40 m sur plateau), 3 binômes en alternance avec 1 témoin chacun. Le receveur se place à l’extérieur du couloir et regarde vers l’intérieur au-dessus de son épaule gauche pour voir arriver le donneur qui court à la corde (main droite).',
    instructions: [
      'Donneur : serrer la ligne intérieure du virage pour minimiser la distance et tendre le témoin main droite.',
      'Receveur : rester près de la ligne extérieure, recevoir main gauche et attaquer droit la ligne droite.'
    ],
    variables: {
      simplify: 'Virage à rayon large parcouru à 80 % de vitesse.',
      complexify: 'Enchaînement virage complet (50 m) → passage entrée ligne droite à 100 %.'
    },
    realizationCriteria: [
      'Trajectoire tangente fluide sans mordre la ligne intérieure.',
      'Adaptation de l’angle du regard sur la marque en courbe.'
    ],
    successCriteria: [
      'Zéro mordu de corde ni collision en zone.',
      'Transmission maintenue rapide à la sortie du virage.'
    ],
    differentiation: {
      beginner: 'Courbe matérialisée par plots à vitesse modérée.',
      intermediate: 'Passage virage → ligne droite sur 2 × 50 m.',
      advanced: 'Relais complet sur piste 200 m ou 400 m.'
    },
    commonErrors: [
      { error: 'Poser la marque en ligne droite alors que le donneur arrive en courbe.', remediation: 'Placer la marque à la corde à l’intérieur du couloir.' },
      { error: 'Receveur qui sort vers l’extérieur sous la force centrifuge.', remediation: 'Incliner légèrement le corps vers l’intérieur de la courbe.' }
    ],
    evaluationAndSafety: 'Contrôler les appuis sur terrain sec dans les virages ; un seul duo par virage.',
    diagram: {
      court: 'relais',
      caption: 'Passage en sortie de virage : donneur à la corde (MD) → receveur extérieur (MG)',
      actors: [
        { x: 75, y: 155, role: 'passer', label: 'D(corde)' },
        { x: 175, y: 100, role: 'cone', label: 'Marque' },
        { x: 205, y: 65, role: 'attacker', label: 'R(ext)' },
        { x: 335, y: 45, role: 'target', label: 'Ligne' }
      ],
      arrows: [
        { x1: 82, y1: 150, x2: 195, y2: 75, type: 'run' },
        { x1: 212, y1: 64, x2: 330, y2: 46, type: 'run' }
      ]
    }
  },
  {
    id: 'cr-15',
    chapterId: 'relais',
    number: 15,
    theme: 'Zone de transmission 20m',
    title: 'Relais en « Zone Contrôlée » avec bonus technique',
    objective: 'Récompenser la précision de la transmission autant que la vitesse brute.',
    goal: 'Effectuer la passe exactement dans le dernier tiers de la zone (vitesse maximale) sans faute.',
    executionAndConditions:
      'Quatre couloirs de 60 m avec la zone des 20 m subdivisée en 3 secteurs : Zone A (0–7 m : +0 pt), Zone B (7–14 m : +1 pt), Zone C (14–19 m : +2 pts bonus), et au-delà = faute. Deux paires par couloir s’affrontent en cumulant points de victoire et points de zone.',
    instructions: [
      'Reculer légèrement sa marque pour obliger la jonction dans les zones B ou C à vitesse maximale.',
      'Ne pas prendre un risque extrême qui ferait sortir de la zone au-delà de 20 m.'
    ],
    variables: {
      simplify: 'Cibler simplement la moitié centrale (5–15 m).',
      complexify: 'Cumul sur 3 passages successifs en changeant d’ordre de coureurs.'
    },
    realizationCriteria: [
      'Lecture exacte du point de jonction par le juge de zone.',
      'Réglage intelligent de la marque entre les manches.'
    ],
    successCriteria: [
      'Atteindre les zones B ou C sur au moins 3 passages sur 4 sans aucune sortie.',
      'Vitesse de transmission optimale.'
    ],
    differentiation: {
      beginner: 'Objectif simple : dans la zone 20 m.',
      intermediate: 'Ciblage des deux derniers tiers (7–19 m).',
      advanced: 'Ciblage fin dans la fenêtre optimale 12–18 m.'
    },
    commonErrors: [
      { error: 'Reculer la marque trop d’un coup (passage après les 20 m).', remediation: 'Ajuster par pas de 50 cm (2 pieds) maximum.' },
      { error: 'S’arrêter pour attendre la zone B.', remediation: 'Ne jamais freiner : c’est la marque qui règle le lieu de passe.' }
    ],
    evaluationAndSafety: 'Arbitrage des zones assuré par les pairs munis de plots colorés.',
    diagram: {
      court: 'relais',
      caption: 'Subdivision pédagogique de la zone 20m (A: 0-7m, B: 7-14m, C: 14-19m)',
      zones: [
        { x: 170, y: 22, w: 30, h: 156, label: 'A', tone: 'blue' },
        { x: 200, y: 22, w: 30, h: 156, label: 'B +1', tone: 'emerald' },
        { x: 230, y: 22, w: 30, h: 156, label: 'C +2', tone: 'amber' }
      ],
      actors: [
        { x: 48, y: 100, role: 'passer', label: 'D' },
        { x: 165, y: 100, role: 'attacker', label: 'R' }
      ],
      arrows: [
        { x1: 56, y1: 100, x2: 245, y2: 100, type: 'run' },
        { x1: 172, y1: 100, x2: 335, y2: 100, type: 'run' }
      ]
    }
  },
  {
    id: 'cr-16',
    chapterId: 'relais',
    number: 16,
    theme: 'Enchaînement collectif',
    title: 'Constitution stratégique de l’équipe 4 × 50 m / 4 × 60 m',
    objective: 'Répartir les 4 relayeurs selon leurs qualités motrices (départ, vitesse pure, maniabilité, finish).',
    goal: 'Optimiser la composition et l’ordre des 4 coureurs pour réaliser le meilleur temps collectif.',
    executionAndConditions:
      'Piste ou ligne droite navette de 4 × 50 m avec 4 équipes de 4 élèves (plus chronométreurs/observateurs). Avant les essais, chaque équipe analyse le profil de ses membres (réactif au départ, spécialiste transmission, plus rapide en finish) pour choisir les postes 1 à 4 et calibrer les 3 marques.',
    instructions: [
      'Poste 1 : meilleur partant/réactif ; Poste 2 & 3 : fiables techniquement en double rôle (reçoit puis donne) ; Poste 4 : meilleur sprinter/finisher.',
      'Vérifier les 3 alternances : 1 (MD) → 2 (MG) → 3 (MD) → 4 (MG).'
    ],
    variables: {
      simplify: 'Relais aller-retour en 2 × 50 m si la piste fait moins de 100 m.',
      complexify: 'Relais complet sur boucle de 200 m (4 × 50 m) ou 240 m (4 × 60 m).'
    },
    realizationCriteria: [
      'Cohérence de la répartition justifiée par les élèves.',
      'Enchaînement exact des mains droite/gauche.'
    ],
    successCriteria: [
      '3 transmissions validées dans les zones sur la course complète.',
      'Temps d’équipe amélioré entre essai 1 et essai 2.'
    ],
    differentiation: {
      beginner: 'Relais en duo 2 × 50 m.',
      intermediate: 'Quatuor 4 × 50 m sur piste ou navette.',
      advanced: '4 × 60 m ou 4 × 100 m sur piste ovale avec virages.'
    },
    commonErrors: [
      { error: 'Mettre les deux joueurs les moins sûrs ensemble à la suite.', remediation: 'Associer systématiquement les transmissions par complémentarité.' },
      { error: 'Oublier d’inverser gauche/droite aux postes 2 et 3.', remediation: 'Vérification visuelle en file avant d’aller sur les marques.' }
    ],
    evaluationAndSafety: 'Récupération de 5 minutes entre les deux courses de 4×50m.',
    diagram: {
      court: 'relais',
      caption: 'Organisation stratégique des 4 postes (MD→MG→MD→MG) sur relais complet',
      actors: [
        { x: 48, y: 100, role: 'passer', label: '1:MD' },
        { x: 132, y: 100, role: 'attacker', label: '2:MG' },
        { x: 222, y: 100, role: 'passer', label: '3:MD' },
        { x: 305, y: 100, role: 'attacker', label: '4:MG' }
      ],
      arrows: [
        { x1: 56, y1: 100, x2: 145, y2: 100, type: 'run' },
        { x1: 145, y1: 100, x2: 235, y2: 100, type: 'pass' },
        { x1: 235, y1: 100, x2: 315, y2: 100, type: 'pass' },
        { x1: 315, y1: 100, x2: 365, y2: 100, type: 'run' }
      ]
    }
  },
  {
    id: 'cr-17',
    chapterId: 'relais',
    number: 17,
    theme: 'Enchaînement collectif',
    title: 'Relais poursuite par équipes mixtes à handicap',
    objective: 'Développer l’engagement collectif, la solidarité et la gestion émotionnelle dans une finale serrée.',
    goal: 'Coopérer efficacement lors des 3 passages sous pression de l’équipe voisine.',
    executionAndConditions:
      'Quatre équipes hétérogènes/mixtes réparties en couloirs sur 4 × 50 m avec départ échelonné selon l’indice de vitesse collective calculé sur les essais précédents. Chaque équipe dispose de 2 minutes de concertation avant le départ pour vérifier ses marques.',
    instructions: [
      'Encourager ses équipiers depuis le bord sans pénétrer sur la piste.',
      'Garder le témoin en sécurité jusqu’au franchissement complet de la ligne par le 4e relayeur.'
    ],
    variables: {
      simplify: 'Tolérance sur la zone d’élan si les équipes débutent.',
      complexify: 'Respect intégral des zones 20 m avec pénalité de +2 secondes par faute de zone.'
    },
    realizationCriteria: [
      'Solidarité et communication positive avant et pendant la course.',
      'Qualité technique maintenue malgré l’excitation de la confrontation.'
    ],
    successCriteria: [
      'Zéro disqualification dans l’ensemble des équipes.',
      'Arrivée serrée à moins de 1 seconde entre les équipes.'
    ],
    differentiation: {
      beginner: 'Duo mixte 2 × 50 m.',
      intermediate: 'Quatuor mixte 4 × 50 m à handicap.',
      advanced: 'Grand relais 4 × 80 m ou 4 × 100 m.'
    },
    commonErrors: [
      { error: 'Précipitation lors de la passe finale quand l’autre équipe revient.', remediation: 'Rester focalisé sur le « Hop ! » et la pose nette.' },
      { error: 'Entrer sur la piste pour féliciter le 4e coureur avant que les autres couloirs finissent.', remediation: 'Rester hors piste jusqu’au signal de fin de course.' }
    ],
    evaluationAndSafety: 'Sécurité des arrivées en décélération ; zone libre de 20 m.',
    diagram: {
      court: 'relais',
      caption: 'Finale par équipes mixtes équilibrées sur 4 couloirs avec juges',
      actors: [
        { x: 48, y: 35, role: 'attacker', label: 'Eq1' },
        { x: 64, y: 61, role: 'attacker', label: 'Eq2' },
        { x: 80, y: 87, role: 'attacker', label: 'Eq3' },
        { x: 96, y: 113, role: 'attacker', label: 'Eq4' },
        { x: 215, y: 185, role: 'coach', label: 'Juges' }
      ],
      arrows: [
        { x1: 56, y1: 35, x2: 354, y2: 35, type: 'run' },
        { x1: 72, y1: 61, x2: 354, y2: 61, type: 'run' },
        { x1: 88, y1: 87, x2: 354, y2: 87, type: 'run' },
        { x1: 104, y1: 113, x2: 354, y2: 113, type: 'run' }
      ]
    }
  },
  {
    id: 'cr-18',
    chapterId: 'relais',
    number: 18,
    theme: 'Enchaînement collectif',
    title: 'Calcul d’efficacité du relais : Indice de Transmission',
    objective: 'Évaluer mathématiquement la qualité collective des passages en comparant temps individuel et temps collectif.',
    goal: 'Obtenir un gain positif grâce aux passages lancés (temps relais < somme des temps individuels).',
    executionAndConditions:
      'Piste de 2 × 50 m (ou 4 × 50 m) : chaque élève connaît son temps chronométré sur 50 m départ arrêté. L’équipe réalise deux essais chronométrés de relais ; avec un observateur secrétaire, elle soustrait le temps du relais de la somme des 50 m individuels pour mesurer le gain net.',
    instructions: [
      'Comparer les deux résultats pour comprendre l’impact d’un passage lancé sans freinage.',
      'Identifier quelle transmission (1→2, 2→3 ou 3→4) a fait perdre ou gagner du temps.'
    ],
    variables: {
      simplify: 'Calcul simple en binôme sur 2 × 50 m.',
      complexify: 'Analyse complète sur quatuor 4 × 50 m avec régulation technique immédiate entre essai 1 et essai 2.'
    },
    realizationCriteria: [
      'Fiabilité du relevé chronométrique.',
      'Analyse objective du gain ou de la perte.'
    ],
    successCriteria: [
      'Temps de relais inférieur d’au moins 0,5 s (duo) ou 1,5 s (quatuor) à la somme individuelle.',
      'Compréhension directe du principe d’efficacité collective.'
    ],
    differentiation: {
      beginner: 'Duo 2 × 50 m.',
      intermediate: 'Quatuor 4 × 50 m avec feuille de calcul simple.',
      advanced: 'Optimisation scientifique des marques pour gagner encore 0,5 s.'
    },
    commonErrors: [
      { error: 'Temps de relais plus lent que la somme individuelle (arrêts en zone).', remediation: 'Revenir à l’ajustement des marques pour lancer le receveur plus tôt.' },
      { error: 'Erreurs de chronométrage manuel.', remediation: 'Utiliser deux chronométreurs indépendants et faire la moyenne.' }
    ],
    evaluationAndSafety: 'Activité transversale EPS-Mathématiques ; récupération complète entre les deux essais.',
    diagram: {
      court: 'relais',
      caption: 'Évaluation de l’indice d’efficacité : Temps Relais vs Somme des temps individuels',
      actors: [
        { x: 48, y: 100, role: 'passer', label: 'A1' },
        { x: 185, y: 100, role: 'attacker', label: 'A2' },
        { x: 354, y: 185, role: 'coach', label: 'Chrono' },
        { x: 215, y: 18, role: 'coach', label: 'Secrét.' }
      ],
      arrows: [
        { x1: 56, y1: 100, x2: 205, y2: 100, type: 'run' },
        { x1: 192, y1: 100, x2: 354, y2: 100, type: 'run' }
      ]
    }
  },
  {
    id: 'cr-19',
    chapterId: 'relais',
    number: 19,
    theme: 'Enchaînement collectif',
    title: 'Répétition générale en conditions officielles d’examen',
    objective: 'Valider les automatismes de placement, marques, commandements et arbitrage avant la séance finale.',
    goal: 'Boucler la course de référence dans le plein respect du règlement sans stress parasite.',
    executionAndConditions:
      'Piste configurée exactement comme pour l’évaluation sommative (couloirs, zones 10+20 m, marques adhésives posées en 2 min avant départ). Une équipe court pendant que l’autre assure l’ensemble de l’arbitrage officiel (starter, 2 juges par zone, chronométreurs, observateurs sur grille).',
    instructions: [
      'Installer sa marque proprement et vérifier sa position (gauche/droite du couloir) avant le « À vos marques ».',
      'Rester concentré jusqu’au franchissement de la ligne finale.'
    ],
    variables: {
      simplify: 'Droit à un redémarrage si faux départ technique ou marque décollée.',
      complexify: 'Conditions strictes zéro tolérance (1 seul passage chronométré sous pression).'
    },
    realizationCriteria: [
      'Autonomie complète des équipes dans la mise en place (< 2 min).',
      'Précision de l’observation par les pairs.'
    ],
    successCriteria: [
      'Toutes les transmissions réussies dans les zones.',
      'Feedback précis donné immédiatement après la course.'
    ],
    differentiation: {
      beginner: 'Relais en duo 2 × 50 m.',
      intermediate: 'Relais 4 × 50 m ou 4 × 60 m.',
      advanced: 'Relais 4 × 100 m sur anneau complet.'
    },
    commonErrors: [
      { error: 'Oublier le témoin ou la marque lors de la mise en place.', remediation: 'Check-list rapide par le capitaine d’équipe (« Témoin ? Marques ? Mains ? »).' },
      { error: 'Juges de zone distraits pendant l’action.', remediation: 'Désigner un responsable de chaque zone de transmission.' }
    ],
    evaluationAndSafety: 'Vérifier le port de chaussures lacées et l’absence d’obstacles sur la piste.',
    diagram: {
      court: 'relais',
      caption: 'Répétition générale complète avec juges de zone, starter et chronométreurs',
      actors: [
        { x: 48, y: 61, role: 'passer', label: '1' },
        { x: 145, y: 61, role: 'attacker', label: '2' },
        { x: 245, y: 61, role: 'attacker', label: '3' },
        { x: 35, y: 185, role: 'coach', label: 'Start' },
        { x: 205, y: 185, role: 'coach', label: 'Juge Z' }
      ],
      arrows: [
        { x1: 56, y1: 61, x2: 180, y2: 61, type: 'run' },
        { x1: 180, y1: 61, x2: 270, y2: 61, type: 'pass' },
        { x1: 270, y1: 61, x2: 354, y2: 61, type: 'run' }
      ]
    }
  },
  {
    id: 'cr-20',
    chapterId: 'relais',
    number: 20,
    theme: 'Enchaînement collectif',
    title: 'Épreuve sommative 4 × 50 m / 4 × 60 m (ou Duo) + Grille',
    objective: 'Produire la meilleure performance collective chronométrée en validant la maîtrise technique des passages.',
    goal: 'Réaliser un relais réglementaire fluide sans chute de témoin ni sortie de zone.',
    executionAndConditions:
      'Piste réglementaire avec 2 essais officiels par équipe (meilleur temps retenu, repos min. 6 min entre essais). Chaque coureur est observé par un pair sur la grille 1 ligne (Départ / Course / Transmission / Zone) pendant que les chronométreurs relèvent le temps officiel d’équipe.',
    instructions: [
      'Appliquer avec sérénité les marques validées et maintenir l’effort maximal du premier au dernier mètre.',
      'Rester dans son couloir après passage jusqu’au dégagement total de la piste.'
    ],
    variables: {
      simplify: 'Format Duo 2 × 50 m ou tolérance d’une erreur de marque avant départ.',
      complexify: 'Format Quatuor officiel 4 × 60 m / 4 × 100 m avec application stricte des zones 20 m.'
    },
    realizationCriteria: [
      'Transmission à vitesse élevée à l’aveugle.',
      'Respect strict de la zone de transmission de 20 mètres.'
    ],
    successCriteria: [
      'Course validée sans disqualification sur au moins un des deux essais.',
      'Validation positive des 4 critères de processus.'
    ],
    differentiation: {
      beginner: 'Format duo 2 × 50 m.',
      intermediate: 'Quatuor 4 × 50 m / 4 × 60 m.',
      advanced: 'Relais sur piste complète avec mesure temps et indice collectif.'
    },
    commonErrors: [
      { error: 'Perdre le témoin sous la pression de la note.', remediation: 'Conserver la concentration sur le son « Hop ! » et garder le poing fermé après contact.' },
      { error: 'Oublier de transmettre de main à main dans la zone.', remediation: 'Juges attentifs à chaque entrée/sortie.' }
    ],
    evaluationAndSafety: 'Grille 1 ligne (Départ / Course / Transmission / Zone) reliée au calculateur de note ProfEPS.',
    diagram: {
      court: 'relais',
      caption: 'Épreuve finale de référence 4×50m / 4×60m avec évaluation complète sur grille',
      actors: [
        { x: 48, y: 48, role: 'passer', label: 'A1' },
        { x: 170, y: 48, role: 'attacker', label: 'A2' },
        { x: 48, y: 126, role: 'passer', label: 'B1' },
        { x: 170, y: 126, role: 'attacker', label: 'B2' },
        { x: 354, y: 185, role: 'coach', label: 'Jury' }
      ],
      arrows: [
        { x1: 56, y1: 48, x2: 245, y2: 48, type: 'run' },
        { x1: 178, y1: 48, x2: 354, y2: 48, type: 'run' },
        { x1: 56, y1: 126, x2: 245, y2: 126, type: 'run' },
        { x1: 178, y1: 126, x2: 354, y2: 126, type: 'run' }
      ]
    }
  }
];
