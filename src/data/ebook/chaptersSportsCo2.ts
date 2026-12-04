import { SituationSheet } from './types';

export const FOOTBALL_SITUATIONS: SituationSheet[] = [
  {
    id: 'fb-01',
    chapterId: 'football',
    number: 1,
    theme: 'Conduite & Dribble',
    title: 'Conduite multi-surfaces et changements de direction au carré',
    objective: 'Maîtriser le ballon près des pieds avec l’intérieur, l’extérieur et la semelle tout en levant la tête.',
    goal: 'Enchaîner 4 changements de direction rapides sans perdre le contrôle ni toucher un partenaire.',
    executionAndConditions:
      'Demi-terrain balisé en deux carrés de 15 × 15 m avec 4 portes de plots colorés à l’intérieur ; 8 à 10 joueurs par carré avec chacun 1 ballon. Au signal visuel de la main levée, chaque joueur accélère vers une porte libre, effectue un crochet extérieur ou une semelle puis repart.',
    instructions: [
      'Effleurer la balle à chaque appui en gardant le genou souple et la tête haute.',
      'Freiner avec la semelle devant la porte puis pousser franchement de l’extérieur du pied dans le nouvel axe.'
    ],
    variables: {
      simplify: 'Évoluer à vitesse de trot avec pied fort autorisé librement.',
      complexify: 'Imposer le pied faible uniquement et ajouter 2 chasseurs sans ballon qui tentent d’effleurer les balles.'
    },
    realizationCriteria: [
      'Ballon toujours maintenu dans un rayon d’un mètre autour des appuis.',
      'Changement de rythme franc à la sortie de chaque porte.'
    ],
    successCriteria: [
      'Franchir 10 portes en 45 secondes sans collision ni sortie du carré.',
      'Alternance effective des deux pieds sur les changements de direction.'
    ],
    differentiation: {
      beginner: 'Conduite libre avec arrêt semelle avant de pivoter.',
      intermediate: 'Crochet intérieur/extérieur en mouvement sans arrêt complet.',
      advanced: 'Feinte de corps + double contact / rateau enchaîné à haute vitesse.'
    },
    commonErrors: [
      { error: 'Pousser la balle trop loin et perdre l’information autour de soi.', remediation: 'Limiter chaque touche à 50 cm maximum devant la pointe du pied.' },
      { error: 'Yeux rivés sur le ballon.', remediation: 'Annoncer la couleur d’un plot levé par l’enseignant toutes les 5 secondes.' }
    ],
    evaluationAndSafety: 'Espacer suffisamment les carrés ; chaussures adaptées sans crampons dangereux.',
    diagram: {
      court: 'football',
      caption: 'Évolution multi-surfaces dans un carré 15×15m avec portes colorées',
      zones: [
        { x: 110, y: 36, w: 180, h: 128, label: 'Zone Conduite 15×15m', tone: 'emerald' }
      ],
      actors: [
        { x: 140, y: 65, role: 'attacker', label: '1' },
        { x: 240, y: 70, role: 'attacker', label: '2' },
        { x: 155, y: 135, role: 'attacker', label: '3' },
        { x: 250, y: 130, role: 'attacker', label: '4' },
        { x: 200, y: 100, role: 'cone', label: 'Porte' }
      ],
      arrows: [
        { x1: 140, y1: 65, x2: 194, y2: 96, type: 'dribble' },
        { x1: 194, y1: 96, x2: 158, y2: 130, type: 'dribble' },
        { x1: 240, y1: 70, x2: 206, y2: 104, type: 'dribble' }
      ]
    }
  },
  {
    id: 'fb-02',
    chapterId: 'football',
    number: 2,
    theme: 'Conduite & Dribble',
    title: 'Slalom en double vague et protection de balle',
    objective: 'Enchaîner prise de vitesse balle au pied et dribble d’élimination latéral.',
    goal: 'Boucler le slalom et franchir la ligne de but balle contrôlée sans toucher un jalon.',
    executionAndConditions:
      'Terrain de 40 × 25 m équipé de 2 couloirs parallèles de 20 m jalonnés chacun de 5 plots espacés en quinconce, 2 groupes de 6 joueurs avec 3 ballons par file. Départ dès que le précédent atteint le 3e plot ; à la sortie du dernier plot, le joueur réalise un tir placé dans un mini-but.',
    instructions: [
      'Pousser le ballon côté extérieur du pied en fonction de l’angle du plot.',
      'Interposer l’épaule et la hanche entre le plot (défenseur fictif) et le ballon.'
    ],
    variables: {
      simplify: 'Plots espacés de 4 m avec conduite au pied préféré.',
      complexify: 'Remplacer le dernier plot par un défenseur actif en duel 1 contre 1.'
    },
    realizationCriteria: [
      'Touches rapides courtes avec les deux pieds sans casser la course.',
      'Accélération marquée sur les 5 derniers mètres après le dernier obstacle.'
    ],
    successCriteria: [
      'Aucun plot renversé sur 5 passages.',
      'Finition cadrée dans le mini-but à l’issue du slalom.'
    ],
    differentiation: {
      beginner: 'Slalom large à vitesse progressive.',
      intermediate: 'Passage rapide pied droit/pied gauche à ras des plots.',
      advanced: 'Feinte de frappe suivie d’un crochet extérieur avant de conclure.'
    },
    commonErrors: [
      { error: 'Utiliser uniquement l’intérieur du même pied en contournant très large.', remediation: 'Imposer extérieur pied droit à droite, extérieur pied gauche à gauche.' },
      { error: 'Tir précipité en déséquilibre à la sortie.', remediation: 'Poser une touche de préparation 1,5 m avant de frapper.' }
    ],
    evaluationAndSafety: 'Retour par l’extérieur des couloirs ; pas de tacle toléré si duel ajouté.',
    diagram: {
      court: 'football',
      caption: 'Double couloir de slalom en quinconce suivi de frappe en mini-but',
      actors: [
        { x: 45, y: 55, role: 'attacker', label: 'A1' },
        { x: 105, y: 40, role: 'cone' },
        { x: 165, y: 70, role: 'cone' },
        { x: 225, y: 40, role: 'cone' },
        { x: 285, y: 70, role: 'cone' },
        { x: 45, y: 145, role: 'attacker', label: 'A2' },
        { x: 105, y: 130, role: 'cone' },
        { x: 165, y: 160, role: 'cone' },
        { x: 225, y: 130, role: 'cone' },
        { x: 285, y: 160, role: 'cone' },
        { x: 374, y: 55, role: 'target', label: 'But1' },
        { x: 374, y: 145, role: 'target', label: 'But2' }
      ],
      arrows: [
        { x1: 52, y1: 55, x2: 105, y2: 70, type: 'dribble' },
        { x1: 105, y1: 70, x2: 165, y2: 40, type: 'dribble' },
        { x1: 165, y1: 40, x2: 225, y2: 70, type: 'dribble' },
        { x1: 225, y1: 70, x2: 285, y2: 40, type: 'dribble' },
        { x1: 285, y1: 40, x2: 370, y2: 55, type: 'shot' }
      ]
    }
  },
  {
    id: 'fb-03',
    chapterId: 'football',
    number: 3,
    theme: 'Conduite & Dribble',
    title: 'Duel 1 contre 1 en couloir : feinte et prise de porte',
    objective: 'Déborder un défenseur face à soi par une feinte d’épaule suivie d’un changement de rythme.',
    goal: 'Franchir l’une des deux portes de plots situées derrière le défenseur en gardant la balle.',
    executionAndConditions:
      'Quatre couloirs de 15 × 8 m aménagés côte à côte avec chacun 2 portes de 2 m à la ligne de fond opposée, 1 ballon et 4 joueurs par couloir (rotation en binômes). L’attaquant démarre de sa ligne pour battre le défenseur placé au centre et conduire le ballon arrêté dans l’une des deux portes.',
    instructions: [
      'Fixer le défenseur au centre pour ouvrir les deux portes latérales.',
      'Feinter d’un côté avec l’épaule et les hanches, puis pousser vite de l’extérieur du pied dans la porte libre.'
    ],
    variables: {
      simplify: 'Défenseur limité au recul sans droit d’avancer au-delà de la ligne médiane.',
      complexify: 'Si le défenseur récupère, il attaque immédiatement la porte opposée.'
    },
    realizationCriteria: [
      'Démarrage explosif dès que le défenseur pose son appui côté feinte.',
      'Contrôle net du ballon dans la porte (pas de coup de pied lointain).'
    ],
    successCriteria: [
      'Éliminer son vis-à-vis 3 fois sur 5 passages.',
      'Zéro tacle ni charge d’épaule violente.'
    ],
    differentiation: {
      beginner: 'Portes élargies à 3 m.',
      intermediate: 'Duel libre dans le couloir de 8 m avec inversion immédiate à la perte.',
      advanced: 'Temps limité à 7 secondes pour conclure le duel.'
    },
    commonErrors: [
      { error: 'Faire la feinte à 4 m du défenseur (sans le fixer).', remediation: 'Approcher jusqu’à 1,5 m avant de déclencher la feinte.' },
      { error: 'Pousser le ballon trop loin et sortir du terrain.', remediation: 'Conserver une touche courte de suivi après le débordement.' }
    ],
    evaluationAndSafety: 'Aucun tacle au sol toléré ; sanctionner toute charge dans le dos.',
    diagram: {
      court: 'football',
      caption: 'Duel 1c1 en couloir de 15×8m avec 2 portes cibles',
      zones: [
        { x: 40, y: 24, w: 320, h: 68, label: 'Couloir 1', tone: 'blue' },
        { x: 40, y: 108, w: 320, h: 68, label: 'Couloir 2', tone: 'emerald' }
      ],
      actors: [
        { x: 64, y: 58, role: 'attacker', label: 'A1' },
        { x: 200, y: 58, role: 'defender', label: 'D1' },
        { x: 344, y: 36, role: 'target', label: 'P1' },
        { x: 344, y: 80, role: 'target', label: 'P2' },
        { x: 64, y: 142, role: 'attacker', label: 'A2' },
        { x: 200, y: 142, role: 'defender', label: 'D2' }
      ],
      arrows: [
        { x1: 72, y1: 58, x2: 180, y2: 58, type: 'dribble' },
        { x1: 180, y1: 58, x2: 336, y2: 38, type: 'dribble' }
      ]
    }
  },
  {
    id: 'fb-04',
    chapterId: 'football',
    number: 4,
    theme: 'Conduite & Dribble',
    title: 'Élimination et débordement dans le couloir latéral',
    objective: 'Exploiter la largeur pour éliminer l’arrière latéral et adresser un centre en retrait.',
    goal: 'Gagner la ligne de corner ou entrer dans la surface après un duel en bord de touche.',
    executionAndConditions:
      'Demi-terrain de 25 × 25 m avec deux couloirs latéraux délimités de 5 m de large, 1 gardien, 2 ailiers vs 2 défenseurs latéraux et 2 attaquants axiaux en attente (4 ballons). L’ailier reçoit dans le couloir, élimine son défenseur et centre devant le but pour les axiaux.',
    instructions: [
      'Prendre le ballon en course vers l’avant pour attaquer l’espace dans le dos du défenseur.',
      'Lever la tête avant le centre pour repérer l’appel au premier ou second poteau.'
    ],
    variables: {
      simplify: 'Défenseur latéral obligé de rester dans le couloir jusqu’à la ligne des 16 m.',
      complexify: 'Ajouter 1 défenseur central qui coupe la trajectoire du centre.'
    },
    realizationCriteria: [
      'Débordement en vitesse par l’extérieur ou repiquage intérieur selon le placement adverse.',
      'Centre tendu à ras de terre ou à mi-hauteur en retrait.'
    ],
    successCriteria: [
      '4 débordements suivis d’un centre exploitable sur 6 tentatives.',
      'Enchaînement fluide sans sortie du ballon en touche.'
    ],
    differentiation: {
      beginner: 'Duel sans pression du défenseur sur les 5 premiers mètres.',
      intermediate: '1c1 réel dans le couloir suivi de centre devant le but.',
      advanced: 'Possibilité de combiner en une-deux avec l’attaquant axial pour entrer dans le couloir.'
    },
    commonErrors: [
      { error: 'Centrer tête baissée directement dans les mains du gardien.', remediation: 'Marquer un appui de contrôle et regarder la course de l’attaquant avant de frapper.' },
      { error: 'S’enfermer contre la ligne de touche.', remediation: 'Conserver 1 m de marge par rapport à la touche pour garder l’option extérieure.' }
    ],
    evaluationAndSafety: 'Alternance côté droit / côté gauche pour développer les deux pieds ; pas de contact brutal dans le dos.',
    diagram: {
      court: 'football',
      caption: 'Duel de couloir latéral suivi d’un centre en retrait pour deux axiaux',
      zones: [
        { x: 200, y: 14, w: 180, h: 36, label: 'Couloir droit', tone: 'amber' }
      ],
      actors: [
        { x: 225, y: 32, role: 'attacker', label: 'AD' },
        { x: 295, y: 36, role: 'defender', label: 'DL' },
        { x: 270, y: 95, role: 'attacker', label: 'AC1' },
        { x: 265, y: 138, role: 'attacker', label: 'AC2' },
        { x: 370, y: 100, role: 'gk', label: 'G' }
      ],
      arrows: [
        { x1: 233, y1: 32, x2: 348, y2: 30, type: 'dribble' },
        { x1: 348, y1: 32, x2: 330, y2: 96, type: 'pass' },
        { x1: 270, y1: 95, x2: 330, y2: 96, type: 'run' },
        { x1: 332, y1: 96, x2: 372, y2: 104, type: 'shot' }
      ]
    }
  },
  {
    id: 'fb-05',
    chapterId: 'football',
    number: 5,
    theme: 'Conduite & Dribble',
    title: 'Match à zones de dribble obligatoires (stop-ball)',
    objective: 'Savoir alterner conduite rapide dans les zones libres et passe collective pour conclure.',
    goal: 'Marquer en stoppant le ballon contrôlé dans la zone d’en-but adverse.',
    executionAndConditions:
      'Terrain de 40 × 25 m avec deux zones d’en-but de 3 m de profondeur aux extrémités (sans gardien), opposant 2 équipes de 5 contre 5 (1 ballon). Un point est validé uniquement lorsqu’un joueur pénètre dans la zone d’en-but en conduite de balle et l’immobilise sous la semelle.',
    instructions: [
      'Dribbler pour avancer dès que l’espace devant soi est ouvert.',
      'Passer dès qu’un ou deux défenseurs ferment la porte, puis replonger dans l’espace.'
    ],
    variables: {
      simplify: 'Jouer en 5 contre 4 avec 1 joker neutre pour les porteurs.',
      complexify: 'Limiter la conservation individuelle à 4 secondes et rajouter 2 mini-buts latéraux.'
    },
    realizationCriteria: [
      'Maîtrise du freinage final dans la zone d’en-but sans laisser filer le ballon dehors.',
      'Prise d’information pour ne pas dribbler tête baissée dans deux défenseurs.'
    ],
    successCriteria: [
      'Au moins 4 stop-balls validés par mi-temps de 6 minutes.',
      'Zéro tacle glissé pendant toute la rencontre.'
    ],
    differentiation: {
      beginner: 'Zone d’en-but de 4 m de profondeur.',
      intermediate: 'Format 5c5 stop-ball sur toute la largeur.',
      advanced: 'Obligation d’effectuer une élimination 1c1 avant d’entrer dans la zone.'
    },
    commonErrors: [
      { error: 'Entrer en dribble seul dans un mur de 3 joueurs.', remediation: 'Valoriser la passe dans le couloir opposé pour lancer le partenaire en 1c1.' },
      { error: 'Pousser le ballon trop fort et le perdre derrière la ligne.', remediation: 'Utiliser l’arrêt semelle ou l’amorti intérieur.' }
    ],
    evaluationAndSafety: 'Arbitrage élève strict sur l’interdiction des tacles glissés.',
    diagram: {
      court: 'football',
      caption: 'Jeu 5c5 avec conclusion en stop-ball dans les zones d’en-but',
      zones: [
        { x: 20, y: 14, w: 32, h: 172, label: 'Stop-ball', tone: 'blue' },
        { x: 348, y: 14, w: 32, h: 172, label: 'Stop-ball', tone: 'emerald' }
      ],
      actors: [
        { x: 140, y: 60, role: 'attacker', label: 'A1' },
        { x: 175, y: 120, role: 'passer', label: 'A2' },
        { x: 255, y: 145, role: 'attacker', label: 'A3' },
        { x: 220, y: 95, role: 'defender', label: 'D1' },
        { x: 280, y: 125, role: 'defender', label: 'D2' }
      ],
      arrows: [
        { x1: 182, y1: 118, x2: 248, y2: 142, type: 'pass' },
        { x1: 255, y1: 145, x2: 360, y2: 158, type: 'dribble' }
      ]
    }
  },
  {
    id: 'fb-06',
    chapterId: 'football',
    number: 6,
    theme: 'Passe & Contrôle orienté',
    title: 'Contrôle orienté en triangle et passe intérieur du pied',
    objective: 'Préparer la passe suivante dès la première touche grâce au contrôle orienté.',
    goal: 'Enchaîner contrôle orienté hors du plot et passe tendue en 2 touches maximales.',
    executionAndConditions:
      'Quatre triangles de 8 m de côté matérialisés par des plots, 4 à 5 joueurs et 1 ballon par triangle. Le passeur adresse une passe appuyée ; le receveur contourne un plot central par un contrôle orienté de l’intérieur ou extérieur du pied vers le 3e sommet puis enchaîne sa passe et suit son ballon.',
    instructions: [
      'S’orienter de trois-quarts avant l’arrivée de la balle pour voir à la fois passeur et receveur.',
      'Amortir et pousser la balle dans la direction de la passe suivante en une seule touche.'
    ],
    variables: {
      simplify: 'Autoriser 3 touches (contrôle d’arrêt + conduite + passe).',
      complexify: 'Imposer le changement de sens à chaque coup de sifflet et alterner pied droit/gauche.'
    },
    realizationCriteria: [
      'Pied d’appui orienté vers le futur partenaire au moment du contrôle.',
      'Passe rasante, appuyée et précise avec le plat du pied.'
    ],
    successCriteria: [
      '12 enchaînements consécutifs en 2 touches sans touche supplémentaire ni balle perdue.',
      'Respect de la trajectoire rasante sans rebond excessif.'
    ],
    differentiation: {
      beginner: 'Triangles de 6 m avec contrôle d’arrêt toléré.',
      intermediate: 'Contrôle orienté en 1 touche + passe en 2e touche.',
      advanced: 'Contrôle orienté sous pression d’un défenseur passif arrivant dans le dos.'
    },
    commonErrors: [
      { error: 'Contrôle bloqué sous les pieds obligeant une touche en plus.', remediation: 'Laisser filer la balle de 60 cm devant soi vers le sommet suivant.' },
      { error: 'Passe molle qui n’arrive pas.', remediation: 'Verrouiller la cheville pied à 90° et traverser le centre du ballon.' }
    ],
    evaluationAndSafety: 'Distance de sécurité entre les 4 triangles ; échange régulier de sens de rotation.',
    diagram: {
      court: 'football',
      caption: 'Circulation en triangle (8 m) avec contrôle orienté autour du plot central',
      actors: [
        { x: 105, y: 45, role: 'attacker', label: '1' },
        { x: 185, y: 100, role: 'passer', label: '2' },
        { x: 105, y: 155, role: 'attacker', label: '3' },
        { x: 165, y: 100, role: 'cone' }
      ],
      arrows: [
        { x1: 112, y1: 50, x2: 178, y2: 96, type: 'pass' },
        { x1: 178, y1: 104, x2: 112, y2: 150, type: 'pass' },
        { x1: 105, y1: 146, x2: 105, y2: 54, type: 'pass' }
      ]
    }
  },
  {
    id: 'fb-07',
    chapterId: 'football',
    number: 7,
    theme: 'Passe & Contrôle orienté',
    title: 'Rondo 4 contre 1 / 5 contre 2 en 2 touches',
    objective: 'Prendre l’information avant la réception et offrir deux solutions d’appui latérales au porteur.',
    goal: 'Réussir 10 passes consécutives sans perdre le ballon face aux chasseurs.',
    executionAndConditions:
      'Deux ou trois zones carrées de 10 × 10 m balisées par des coupelles, 6 à 7 joueurs et 1 ballon par carré. Quatre ou cinq passeurs se placent sur les côtés du carré contre 1 ou 2 chasseurs au milieu ; celui qui rate sa passe ou se fait intercepter prend la place du chasseur le plus ancien.',
    instructions: [
      'Ne jamais rester derrière le défenseur : ouvrir toujours deux angles de passe à gauche et à droite.',
      'Regarder autour de soi avant que le ballon n’arrive pour savoir s’il faut jouer en 1 ou 2 touches.'
    ],
    variables: {
      simplify: '4 contre 1 en touches libres dans un carré de 12 × 12 m.',
      complexify: '5 contre 2 limité strictement à 2 touches avec bonus +1 pour toute passe entre les 2 défenseurs.'
    },
    realizationCriteria: [
      'Déplacements permanents le long des côtés du carré pour libérer des lignes.',
      'Passes sèches à ras du sol.'
    ],
    successCriteria: [
      'Série de 10 passes réussie au moins deux fois en 4 minutes.',
      'Zéro contrôle manqué par manque de concentration.'
    ],
    differentiation: {
      beginner: 'Nombre de touches illimité en 5c1.',
      intermediate: 'Maximum 2 touches en 4c2 ou 5c2.',
      advanced: '1 touche obligatoire ou 2 touches alternées.'
    },
    commonErrors: [
      { error: 'Rester immobile aux quatre coins sans offrir de soutien.', remediation: 'Exiger que les deux voisins du porteur avancent ou reculent sur leur ligne.' },
      { error: 'Passes aériennes en cloche faciles à lire.', remediation: 'Ballon obligatoirement sous hauteur de genou.' }
    ],
    evaluationAndSafety: 'Interdiction des tacles dans le rondo ; changement rapide des chasseurs toutes les 60 s si aucune perte.',
    diagram: {
      court: 'football',
      caption: 'Rondo 5c2 en carré 10×10m : création permanente de deux angles de passe',
      zones: [
        { x: 115, y: 36, w: 170, h: 128, label: 'Rondo 10×10m', tone: 'blue' }
      ],
      actors: [
        { x: 122, y: 42, role: 'attacker', label: '1' },
        { x: 278, y: 42, role: 'attacker', label: '2' },
        { x: 278, y: 158, role: 'attacker', label: '3' },
        { x: 122, y: 158, role: 'passer', label: '4' },
        { x: 200, y: 42, role: 'attacker', label: '5' },
        { x: 180, y: 92, role: 'defender', label: 'D1' },
        { x: 222, y: 118, role: 'defender', label: 'D2' }
      ],
      arrows: [
        { x1: 128, y1: 152, x2: 124, y2: 50, type: 'pass' },
        { x1: 130, y1: 42, x2: 192, y2: 42, type: 'pass' },
        { x1: 208, y1: 42, x2: 270, y2: 42, type: 'pass' }
      ]
    }
  },
  {
    id: 'fb-08',
    chapterId: 'football',
    number: 8,
    theme: 'Passe & Contrôle orienté',
    title: 'Combinaison une-deux et prise de profondeur',
    objective: 'Éliminer un défenseur grâce à une passe appui-remise rapide suivie d’une course derrière lui.',
    goal: 'Effacer le rideau défensif par le jeu à deux et finir par une frappe dans le but.',
    executionAndConditions:
      'Demi-terrain avec 1 gardien, 2 files d’attaquants à 25 m, 1 joueur appui dos au but à 16 m et 1 ou 2 défenseurs entre eux (4 ballons). Le porteur donne dans les pieds de l’appui puis sprinte dans l’espace libre pour recevoir la remise en une touche et frapper.',
    instructions: [
      'Porteur : conduire droit sur le défenseur pour le fixer avant de lâcher la passe à l’appui.',
      'Appui : orienter son corps pour remettre en une touche douce dans la course du partenaire.'
    ],
    variables: {
      simplify: 'Travailler d’abord face à un plot symbolique avant d’ajouter un défenseur passif.',
      complexify: 'Défenseur actif qui peut choisir de suivre le coureur ou de fermer l’appui (2c1 réel).'
    },
    realizationCriteria: [
      'Passe d’appui précise sur le pied éloigné du défenseur.',
      'Accélération immédiate après avoir donné le ballon (passe-et-va).'
    ],
    successCriteria: [
      'Remise en une touche exploitable 4 fois sur 5.',
      'Frappe cadrée en sortie de combinaison.'
    ],
    differentiation: {
      beginner: 'Appui autorisé à bloquer puis remettre en deux touches.',
      intermediate: 'Remise directe en une touche dans l’axe ou côté opposé.',
      advanced: 'Si le défenseur anticipe le une-deux, l’appui pivote lui-même vers le but.'
    },
    commonErrors: [
      { error: 'Passer trop tôt avant de fixer le défenseur.', remediation: 'Ne passer qu’à moins de 2,5 m du plot ou défenseur.' },
      { error: 'Remise trop forte allant jusqu’au gardien.', remediation: 'Caresser la balle de l’intérieur du pied sans frapper fort.' }
    ],
    evaluationAndSafety: 'Le tireur prend la place du joueur appui ; retour par le côté opposé.',
    diagram: {
      court: 'football',
      caption: 'Fixation + passe appui-remise (une-deux) dans la course vers la surface',
      actors: [
        { x: 185, y: 100, role: 'attacker', label: 'A1' },
        { x: 255, y: 100, role: 'defender', label: 'D1' },
        { x: 280, y: 55, role: 'passer', label: 'AP' },
        { x: 370, y: 100, role: 'gk', label: 'G' }
      ],
      arrows: [
        { x1: 193, y1: 100, x2: 235, y2: 100, type: 'dribble' },
        { x1: 235, y1: 100, x2: 274, y2: 60, type: 'pass' },
        { x1: 235, y1: 100, x2: 300, y2: 112, type: 'run' },
        { x1: 280, y1: 62, x2: 300, y2: 108, type: 'pass' },
        { x1: 302, y1: 112, x2: 366, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'fb-09',
    chapterId: 'football',
    number: 9,
    theme: 'Passe & Contrôle orienté',
    title: 'Jeu en appui-soutien à 3 dans le couloir central',
    objective: 'Traverser la zone médiane en utilisant le troisième homme face à un pressing adverse.',
    goal: 'Trouver le joueur libre face au jeu en 3 passes (A → B → C).',
    executionAndConditions:
      'Rectangle central de 30 × 18 m divisé en 3 zones transversales, avec 3 attaquants (1 défenseur-relanceur en zone 1, 1 milieu en zone 2, 1 attaquant en zone 3) face à 2 défenseurs (1 en zone 2, 1 en zone 3), 3 ballons. Le relanceur saute une ligne vers l’attaquant qui remise en soutien au milieu arrivé lancé face au but.',
    instructions: [
      'Attaquant en pointe : décrocher vers le ballon pour attirer le défenseur et remiser court en soutien.',
      'Milieu : arriver lancé face au jeu pour recevoir la remise et progresser.'
    ],
    variables: {
      simplify: 'Sans opposition en zone 2.',
      complexify: 'Opposition active dans toutes les zones avec conclusion sur mini-buts.'
    },
    realizationCriteria: [
      'Timing du décrochage de l’attaquant et de la course du milieu.',
      'Remise en une ou deux touches devant le milieu face au jeu.'
    ],
    successCriteria: [
      'Franchir la ligne médiane balle contrôlée 4 fois sur 5.',
      'Jeu fluide face au sens d’attaque.'
    ],
    differentiation: {
      beginner: 'Zones délimitées obligeant les défenseurs à rester dans leur secteur.',
      intermediate: 'Jeu libre appui-soutien jusqu’au franchissement de la ligne finale.',
      advanced: 'Enchaînement avec dédoublement sur l’aile et finition.'
    },
    commonErrors: [
      { error: 'Milieu immobile caché derrière le défenseur.', remediation: 'Changer d’angle latéral dès que la passe part vers la pointe.' },
      { error: 'Attaquant qui essaie de se retourner systématiquement dos au but.', remediation: 'Imposer la remise en 1 touche en soutien si un défenseur est dans son dos.' }
    ],
    evaluationAndSafety: 'Changement des défenseurs toutes les 4 actions ; respect du jeu propre au sol.',
    diagram: {
      court: 'football',
      caption: 'Principe du 3e homme : passe verticale → remise en soutien → lancement face au jeu',
      actors: [
        { x: 64, y: 100, role: 'passer', label: 'A1' },
        { x: 165, y: 138, role: 'attacker', label: 'A2' },
        { x: 265, y: 80, role: 'attacker', label: 'A3' },
        { x: 295, y: 80, role: 'defender', label: 'D2' },
        { x: 195, y: 100, role: 'defender', label: 'D1' }
      ],
      arrows: [
        { x1: 72, y1: 98, x2: 256, y2: 82, type: 'pass' },
        { x1: 260, y1: 86, x2: 215, y2: 126, type: 'pass' },
        { x1: 165, y1: 138, x2: 215, y2: 126, type: 'run' },
        { x1: 215, y1: 126, x2: 335, y2: 112, type: 'dribble' }
      ]
    }
  },
  {
    id: 'fb-10',
    chapterId: 'football',
    number: 10,
    theme: 'Passe & Contrôle orienté',
    title: 'Match de possession 6 contre 6 avec cibles ou jokers extérieurs',
    objective: 'Conserver et progresser collectivement grâce aux appuis extérieurs et à la largeur.',
    goal: 'Trouver successivement les deux cibles opposées sans perdre la balle.',
    executionAndConditions:
      'Terrain de 40 × 25 m avec 2 équipes de 5 contre 5 à l’intérieur et 2 joueurs cibles (1 de chaque équipe sur les lignes de fond opposées), 1 ballon. Chaque équipe marque 1 point lorsqu’elle transmet la balle d’une cible à l’autre après au moins 4 passes.',
    instructions: [
      'Aérer les positions pour occuper toute la largeur du rectangle.',
      'Utiliser les cibles en bout de terrain pour renverser le jeu dès que l’axe est bloqué.'
    ],
    variables: {
      simplify: '3 touches autorisées et les cibles jouent avec les deux équipes (jokers neutres).',
      complexify: '2 touches maximales à l’intérieur du carré et pression immédiate.'
    },
    realizationCriteria: [
      'Prise d’information avant chaque passe pour anticiper le côté libre.',
      'Contrôles orientés vers l’avant ou vers l’aile opposée.'
    ],
    successCriteria: [
      'Réussir 3 liaisons cible-cible en 5 minutes.',
      'Moins de 3 passes interceptées par manque de précision.'
    ],
    differentiation: {
      beginner: 'Format 4c4 + 2 jokers.',
      intermediate: 'Format 5c5 + 2 cibles dédiées.',
      advanced: 'La cible qui reçoit entre sur le terrain en conduite et le passeur prend sa place.'
    },
    commonErrors: [
      { error: 'Jeu concentré d’un seul côté sans basculer.', remediation: 'Doubler le point si la passe traverse d’un couloir latéral à l’autre.' },
      { error: 'Cibles statiques cachées derrière les adversaires.', remediation: 'Obliger la cible à coulisser le long de la ligne de fond face au porteur.' }
    ],
    evaluationAndSafety: 'Rotation des cibles toutes les 2 minutes ; contrôle du fair-play.',
    diagram: {
      court: 'football',
      caption: 'Jeu de conservation et progression cible-à-cible sur 40×25m',
      actors: [
        { x: 26, y: 100, role: 'passer', label: 'C1' },
        { x: 118, y: 55, role: 'attacker', label: 'A1' },
        { x: 175, y: 138, role: 'attacker', label: 'A2' },
        { x: 270, y: 65, role: 'attacker', label: 'A3' },
        { x: 145, y: 95, role: 'defender', label: 'D1' },
        { x: 225, y: 110, role: 'defender', label: 'D2' },
        { x: 374, y: 100, role: 'passer', label: 'C2' }
      ],
      arrows: [
        { x1: 34, y1: 96, x2: 112, y2: 58, type: 'pass' },
        { x1: 124, y1: 60, x2: 170, y2: 132, type: 'pass' },
        { x1: 182, y1: 134, x2: 264, y2: 68, type: 'pass' },
        { x1: 278, y1: 68, x2: 366, y2: 96, type: 'pass' }
      ]
    }
  },
  {
    id: 'fb-11',
    chapterId: 'football',
    number: 11,
    theme: 'Finition & Tir',
    title: 'Frappe coup de pied et plat du pied sur cible aux 16 m',
    objective: 'Maîtriser la pose du pied d’appui, l’inclinaison du buste et la surface de frappe.',
    goal: 'Cadrer au moins 4 tirs sur 6 dans les zones latérales du but sans envoyer le ballon au-dessus.',
    executionAndConditions:
      'Demi-terrain avec 1 but officiel muni de 2 plots placés à 1 m des poteaux (zones cibles), 1 gardien, 1 passeur fixe sur le côté de la surface et une colonne de tireurs à 18 m avec 6 ballons. Le tireur pousse sa balle devant lui ou reçoit une passe rasante puis frappe sans temps mort.',
    instructions: [
      'Poser le pied d’appui exactement à hauteur du ballon (à 20 cm sur le côté), pointé vers la cible.',
      'Pencher légèrement le buste au-dessus du ballon et traverser le centre avec le cou-de-pied (lacets) ou le plat du pied.'
    ],
    variables: {
      simplify: 'Frappe après balle arrêtée ou conduite lente à 12 m sans gardien.',
      complexify: 'Frappe en une touche sur passe latérale avec gardien actif.'
    },
    realizationCriteria: [
      'Cheville fermement verrouillée pendant toute la traversée du ballon.',
      'Réception équilibrée sur la jambe de frappe après le tir.'
    ],
    successCriteria: [
      '5 frappes rasantes ou à mi-hauteur cadrées sur 6 tentatives.',
      'Trajectoires tendues et puissantes dans les coins.'
    ],
    differentiation: {
      beginner: 'Précision recherchée avec l’intérieur du pied à 11 m.',
      intermediate: 'Frappe cou-de-pied après contrôle orienté à 16 m.',
      advanced: 'Enchaînement contrôle aérien/rebond + demi-volée ou reprise directe.'
    },
    commonErrors: [
      { error: 'Ballon qui passe largement au-dessus de la barre.', remediation: 'Placer le pied d’appui plus en avant et garder les épaules au-dessus du ballon.' },
      { error: 'Frapper du bout des orteils (pointu).', remediation: 'Tendre la pointe de pied vers le bas et verrouiller la cheville.' }
    ],
    evaluationAndSafety: 'Un seul tireur actif dans l’axe ; aucun élève derrière les filets ou sur les côtés de la cage.',
    diagram: {
      court: 'football',
      caption: 'Atelier finition à 16 m : contrôle orienté sur passe latérale et frappe cadrée',
      actors: [
        { x: 245, y: 100, role: 'attacker', label: 'T1' },
        { x: 300, y: 40, role: 'passer', label: 'P' },
        { x: 374, y: 86, role: 'target', label: 'C1' },
        { x: 374, y: 114, role: 'target', label: 'C2' },
        { x: 368, y: 100, role: 'gk', label: 'G' }
      ],
      arrows: [
        { x1: 300, y1: 48, x2: 295, y2: 98, type: 'pass' },
        { x1: 252, y1: 100, x2: 292, y2: 100, type: 'run' },
        { x1: 298, y1: 100, x2: 370, y2: 88, type: 'shot' }
      ]
    }
  },
  {
    id: 'fb-12',
    chapterId: 'football',
    number: 12,
    theme: 'Finition & Tir',
    title: 'Face à face attaquant-gardien après prise de profondeur',
    objective: 'Conserver son sang-froid dans le duel avec le gardien en choisissant frappe placée ou dribble d’évitement.',
    goal: 'Marquer 4 duels sur 6 avant le retour du défenseur poursuivant.',
    executionAndConditions:
      'Demi-terrain de 35 × 25 m avec 1 gardien dans le but, 1 passeur au rond central et deux couloirs d’appels (4 ballons). L’attaquant fait un appel entre deux plots, reçoit la passe lancée et dispose de 5 secondes pour battre le gardien tandis qu’un défenseur part 2 m derrière lui.',
    instructions: [
      'Dernière touche de contrôle en diagonale pour se donner de l’angle devant le gardien.',
      'Observer si le gardien reste sur sa ligne (tir placé) ou sort vite (crochet ou lob).'
    ],
    variables: {
      simplify: 'Sans poursuivant, duel pur 1 contre gardien.',
      complexify: 'Départ du poursuivant à seulement 1 m pour presser la prise de décision.'
    },
    realizationCriteria: [
      'Vitesse maintenue sur la conduite sans fixer le ballon.',
      'Finition propre côté opposé au déplacement du gardien.'
    ],
    successCriteria: [
      '4 buts sur 6 duels en situation chronométrée.',
      'Aucun heurt dangereux avec le gardien.'
    ],
    differentiation: {
      beginner: 'Gardien limité à la petite surface de but.',
      intermediate: 'Gardien libre de sortir dans les 16 m.',
      advanced: 'Duel à deux attaquants contre 1 défenseur + gardien.'
    },
    commonErrors: [
      { error: 'Tirer droit sur le corps du gardien sorti.', remediation: 'Exiger d’élever le regard dès l’entrée de la surface.' },
      { error: 'Pousser le ballon trop loin dans les gants du gardien.', remediation: 'Dosage court sur l’avant-dernière touche.' }
    ],
    evaluationAndSafety: 'Sécurité absolue pour le gardien (aucun contact pied en avant toléré) ; sifflet d’arrêt si chute.',
    diagram: {
      court: 'football',
      caption: 'Duel face à face attaquant-gardien après passe en profondeur et pression arrière',
      actors: [
        { x: 200, y: 100, role: 'passer', label: 'P' },
        { x: 245, y: 70, role: 'attacker', label: 'A1' },
        { x: 222, y: 78, role: 'defender', label: 'D1' },
        { x: 368, y: 100, role: 'gk', label: 'G' }
      ],
      arrows: [
        { x1: 208, y1: 96, x2: 295, y2: 78, type: 'pass' },
        { x1: 252, y1: 70, x2: 298, y2: 78, type: 'run' },
        { x1: 298, y1: 78, x2: 335, y2: 92, type: 'dribble' },
        { x1: 335, y1: 92, x2: 372, y2: 110, type: 'shot' },
        { x1: 228, y1: 78, x2: 325, y2: 96, type: 'run' }
      ]
    }
  },
  {
    id: 'fb-13',
    chapterId: 'football',
    number: 13,
    theme: 'Finition & Tir',
    title: 'Enchaînement trois ateliers de finition rapide',
    objective: 'Répéter la finition sous fatigue et dans des angles variés (axe, 45°, centre en retrait).',
    goal: 'Adapter le geste technique (frappe directe, contrôle-tir, reprise en mouvement) à chaque situation.',
    executionAndConditions:
      'Demi-terrain avec 1 but gardé et 3 postes placés à 16–20 m : Poste A (passe centrale + tir), Poste B (slalom court + tir), Poste C (centre d’un partenaire en retrait + reprise directe), 6 ballons répartis. Chaque attaquant réalise les 3 tirs à la suite en 25 secondes puis laisse place au suivant.',
    instructions: [
      'Rester alerte entre chaque station et ajuster ses petits pas avant de frapper.',
      'Sur centre en retrait, orienter son pied parallèlement au sol pour ne pas lever la balle.'
    ],
    variables: {
      simplify: 'Contrôle autorisé sur le centre en retrait et distance réduite à 12 m.',
      complexify: 'Une seule touche autorisée sur le poste A et sur le poste C.'
    },
    realizationCriteria: [
      'Qualité des petits appuis d’ajustement avant chaque frappe.',
      'Réactivité et lucidité maintenues jusqu’au 3e tir.'
    ],
    successCriteria: [
      'Au moins 2 buts marqués ou 3 frappes cadrées par passage.',
      'Rythme de passage fluide sans attente.'
    ],
    differentiation: {
      beginner: '2 touches libres à chaque atelier.',
      intermediate: 'Alternance pied droit et pied gauche selon le côté.',
      advanced: 'Défenseur perturbateur sur le second tir.'
    },
    commonErrors: [
      { error: 'Manquer d’équilibre sur la reprise directe.', remediation: 'Ralentir le dernier pas et fixer le regard sur le point d’impact du ballon.' },
      { error: 'Oublier la gestion de l’effort entre les 3 tirs.', remediation: 'Récupérer par un trot léger avant de rentrer dans l’axe.' }
    ],
    evaluationAndSafety: 'Deux gardiens en rotation toutes les 3 séquences ; ramasseurs derrière la ligne de but hors cage.',
    diagram: {
      court: 'football',
      caption: 'Circuit en 3 temps : frappe axiale, slalom-tir et reprise sur centre en retrait',
      actors: [
        { x: 245, y: 100, role: 'attacker', label: 'A' },
        { x: 265, y: 48, role: 'cone', label: 'B' },
        { x: 332, y: 162, role: 'passer', label: 'C' },
        { x: 300, y: 122, role: 'cone', label: 'Reprise' },
        { x: 368, y: 100, role: 'gk', label: 'G' }
      ],
      arrows: [
        { x1: 252, y1: 100, x2: 366, y2: 92, type: 'shot' },
        { x1: 245, y1: 100, x2: 268, y2: 52, type: 'run' },
        { x1: 270, y1: 52, x2: 366, y2: 108, type: 'shot' },
        { x1: 332, y1: 156, x2: 302, y2: 124, type: 'pass' }
      ]
    }
  },
  {
    id: 'fb-14',
    chapterId: 'football',
    number: 14,
    theme: 'Finition & Tir',
    title: 'Croisement des appels devant le but et centre',
    objective: 'Synchroniser deux appels complémentaires (premier poteau et point de penalty) sur un centre.',
    goal: 'Arriver lancé dans la zone de finition au moment exact où le centre arrive.',
    executionAndConditions:
      'Demi-terrain avec 1 ailier centreur à droite, 1 à gauche, 2 attaquants axiaux partant de 22 m, 1 défenseur passif dans la surface et 1 gardien (4 ballons). L’attaquant 1 attaque le premier poteau pour attirer la défense tandis que l’attaquant 2 coupe au point de penalty/second poteau.',
    instructions: [
      'Ne pas partir trop tôt dans la surface : déclencher la course au moment où le centreur regarde le ballon.',
      'Croiser les courses si le défenseur suit le premier attaquant.'
    ],
    variables: {
      simplify: 'Sans défenseur, centre roulé à terre.',
      complexify: '2 défenseurs dans la surface qui défendent la zone de but.'
    },
    realizationCriteria: [
      'Appels nets, échelonnés et différenciés (jamais sur la même ligne).',
      'Finition en une touche de l’intérieur du pied ou de la tête.'
    ],
    successCriteria: [
      'Reprise cadrée dans la surface 4 fois sur 6.',
      'Zéro position de hors-jeu imaginaire ou collision entre axiaux.'
    ],
    differentiation: {
      beginner: 'Centres courts à ras de terre.',
      intermediate: 'Centres tendus à mi-hauteur ou aériens.',
      advanced: 'Possibilité pour l’ailier de centrer en retrait à l’entrée des 16 m.'
    },
    commonErrors: [
      { error: 'Les deux attaquants courent au même endroit.', remediation: 'Fixer deux cibles distinctes (cône rouge premier poteau, cône jaune point de penalty).' },
      { error: 'Arriver trop vite et se retrouver sous le ballon.', remediation: 'Temporiser 1 seconde aux 16 m avant d’exploser.' }
    ],
    evaluationAndSafety: 'Interdire le jeu dangereux pied haut ; tête ou reprise basse sécurisée.',
    diagram: {
      court: 'football',
      caption: 'Double appel premier poteau / second poteau sur centre de l’ailier',
      actors: [
        { x: 350, y: 28, role: 'passer', label: 'AD' },
        { x: 255, y: 80, role: 'attacker', label: 'A1' },
        { x: 255, y: 122, role: 'attacker', label: 'A2' },
        { x: 332, y: 92, role: 'defender', label: 'D1' },
        { x: 370, y: 100, role: 'gk', label: 'G' }
      ],
      arrows: [
        { x1: 262, y1: 80, x2: 344, y2: 86, type: 'run' },
        { x1: 262, y1: 122, x2: 325, y2: 112, type: 'run' },
        { x1: 350, y1: 36, x2: 328, y2: 110, type: 'pass' },
        { x1: 328, y1: 112, x2: 370, y2: 106, type: 'shot' }
      ]
    }
  },
  {
    id: 'fb-15',
    chapterId: 'football',
    number: 15,
    theme: 'Finition & Tir',
    title: 'Match 4 contre 4 sur double but avec gardiens',
    objective: 'Multiplier les situations de tir rapide en espace réduit avec transitions instantanées.',
    goal: 'Prendre sa chance dès qu’une fenêtre de tir s’ouvre sans sur-dribbler.',
    executionAndConditions:
      'Terrain réduit de 30 × 20 m avec 2 grands buts gardés (1 gardien par but) et 2 équipes de 4 joueurs de champ + 1 équipe en attente (1 ballon). Dès la récupération ou sortie de but, le tir est autorisé depuis n’importe quel point de la moitié offensive ; rotation des équipes toutes les 4 minutes.',
    instructions: [
      'Dès qu’un partenaire se démarque ou que la ligne de tir est dégagée, armer vite.',
      'Suivre systématiquement chaque frappe pour profiter d’un ballon repoussé.'
    ],
    variables: {
      simplify: 'Élargir les buts à 5 m pour favoriser la réussite des tireurs.',
      complexify: 'Limiter à 3 touches par joueur et imposer le tir dans les 10 secondes.'
    },
    realizationCriteria: [
      'Orientation rapide du corps vers le but dès le contrôle.',
      'Enchaînement fluide tir → replacement défensif.'
    ],
    successCriteria: [
      'Au moins 8 frappes cadrées par match de 4 minutes.',
      'Ratio élevé de buts et parades.'
    ],
    differentiation: {
      beginner: '4c4 avec gardiens fixes.',
      intermediate: '4c4 avec rebonds suivis et corners joués vite au pied.',
      advanced: 'Match à bonus : but en 1 touche = 2 points.'
    },
    commonErrors: [
      { error: 'Chercher une passe de trop dans la surface au lieu de tirer.', remediation: 'Valoriser la prise d’initiative (1 point même sur poteau ou parade spectaculaire).' },
      { error: 'Ne pas défendre après un tir raté.', remediation: 'Tout tireur qui rate doit récupérer le ballon ou sprinter dans son camp.' }
    ],
    evaluationAndSafety: 'Matchs courts et dynamiques gérés avec arbitres élèves.',
    diagram: {
      court: 'football',
      caption: 'Format intense 4c4 + gardiens sur 30×20m favorisant les tirs rapides',
      actors: [
        { x: 32, y: 100, role: 'gk', label: 'G1' },
        { x: 145, y: 60, role: 'attacker', label: 'A1' },
        { x: 165, y: 138, role: 'attacker', label: 'A2' },
        { x: 255, y: 78, role: 'passer', label: 'A3' },
        { x: 280, y: 135, role: 'attacker', label: 'A4' },
        { x: 230, y: 100, role: 'defender', label: 'D1' },
        { x: 295, y: 80, role: 'defender', label: 'D2' },
        { x: 368, y: 100, role: 'gk', label: 'G2' }
      ],
      arrows: [
        { x1: 172, y1: 135, x2: 248, y2: 82, type: 'pass' },
        { x1: 262, y1: 80, x2: 364, y2: 96, type: 'shot' }
      ]
    }
  },
  {
    id: 'fb-16',
    chapterId: 'football',
    number: 16,
    theme: 'Pressing & Défense',
    title: 'Cadrement défensif 1 contre 1 sans se jeter',
    objective: 'Freiner la progression du porteur en se plaçant de trois-quarts sans tacle.',
    goal: 'Ralentir l’attaquant et l’orienter vers la ligne de touche pour récupérer proprement.',
    executionAndConditions:
      'Demi-terrain découpé en 3 couloirs de 20 × 8 m avec 1 attaquant et 1 défenseur en attente aux extrémités opposées (3 ballons). Le défenseur sort en courant vers l’attaquant, freine à 1,5 m en posture de profil (« surfeur ») et l’accompagne jusqu’à récupérer ou forcer une sortie.',
    instructions: [
      'Sprinter vite pour réduire la distance pendant la passe, puis freiner en petits appuis rapides à 1,5 m.',
      'Se placer de profil pour orienter le porteur vers son mauvais pied ou vers la touche.'
    ],
    variables: {
      simplify: 'Attaquant progresse à vitesse moyenne dans un couloir étroit de 6 m.',
      complexify: 'Couloir élargi à 10 m avec deux portes cibles derrière le défenseur.'
    },
    realizationCriteria: [
      'Appuis fléchis sur l’avant-pied, jamais les deux pieds sur la même ligne.',
      'Intervention du pied avant uniquement lorsque l’attaquant pousse le ballon trop loin.'
    ],
    successCriteria: [
      'Empêcher le débordement 4 fois sur 5 sans faute ni tacle glissé.',
      'Interception propre ou sortie forcée en touche.'
    ],
    differentiation: {
      beginner: 'Distance limite matérialisée par une ligne de plots.',
      intermediate: 'Duel réel 1c1 dans couloir.',
      advanced: 'Duel 1c2 où un second attaquant tente de dédoubler.'
    },
    commonErrors: [
      { error: 'Se jeter les deux pieds joints ou tacler dès la première feinte.', remediation: 'Interdire de tendre la jambe tant que la balle n’est pas exposée.' },
      { error: 'Laisser l’attaquant rentrer dans l’axe du terrain.', remediation: 'Fermer systématiquement le pied intérieur.' }
    ],
    evaluationAndSafety: 'Zéro tacle au sol ; rotation des binômes toutes les 4 répétitions.',
    diagram: {
      court: 'football',
      caption: 'Sortie rapide + freinage de profil (1,5 m) pour cadrer le porteur en couloir',
      actors: [
        { x: 64, y: 60, role: 'attacker', label: 'A1' },
        { x: 245, y: 60, role: 'defender', label: 'D1' },
        { x: 64, y: 140, role: 'attacker', label: 'A2' },
        { x: 245, y: 140, role: 'defender', label: 'D2' }
      ],
      arrows: [
        { x1: 72, y1: 60, x2: 175, y2: 60, type: 'dribble' },
        { x1: 245, y1: 60, x2: 192, y2: 60, type: 'run' },
        { x1: 192, y1: 60, x2: 225, y2: 32, type: 'run' }
      ]
    }
  },
  {
    id: 'fb-17',
    chapterId: 'football',
    number: 17,
    theme: 'Pressing & Défense',
    title: 'Défense à deux : cadrage + couverture mutuelle',
    objective: 'Coordonner le premier défenseur (qui cadre le porteur) et le second (qui assure la couverture dans l’axe).',
    goal: 'Empêcher deux attaquants d’accéder au but ou de passer dans l’intervalle axial.',
    executionAndConditions:
      'Demi-terrain avec 1 gardien, 2 attaquants partant de la ligne médiane contre 2 défenseurs placés devant les 18 m (4 ballons). Si l’attaquant porteur dribble le premier défenseur, le second coulisse en couverture pendant que le premier revient fermer l’axe.',
    instructions: [
      'Défenseur 1 : cadrer le ballon pour empêcher la passe intérieure.',
      'Défenseur 2 : se placer 3 m en retrait et en biais côté axe pour couvrir le dos du partenaire.'
    ],
    variables: {
      simplify: 'Attaquants limités à 3 passes maximales pour tirer.',
      complexify: 'Ajouter un 3e attaquant et un 3e défenseur (3c3 avec coulissement de ligne).'
    },
    realizationCriteria: [
      'Communication audible (« Je cadre ! », « Je couvre ! »).',
      'Échelonnement en diagonale des deux défenseurs (jamais alignés à plat).'
    ],
    successCriteria: [
      'Stopper 3 attaques sur 5 ou forcer un tir lointain hors surface.',
      'Aucune passe filtrée dans l’espace entre les deux défenseurs.'
    ],
    differentiation: {
      beginner: 'Repères au sol indiquant la position du joueur en couverture.',
      intermediate: '2 contre 2 libre face à un but gardé.',
      advanced: 'Récupération suivie d’une contre-attaque vers deux mini-buts opposés.'
    },
    commonErrors: [
      { error: 'Les deux défenseurs sortent ensemble sur le porteur.', remediation: 'Seul le défenseur le plus proche attaque la balle, l’autre reste en retrait.' },
      { error: 'Trop grand écart entre cadreur et couvreur (> 8 m).', remediation: 'Maintenir une distance de 3 à 5 m entre les deux équipiers.' }
    ],
    evaluationAndSafety: 'Contrôle strict de l’intégrité physique ; inversion attaque/défense toutes les 3 vagues.',
    diagram: {
      court: 'football',
      caption: 'Échelonnement défensif 2c2 : D1 cadre le porteur pendant que D2 couvre l’intervalle',
      actors: [
        { x: 215, y: 58, role: 'attacker', label: 'A1' },
        { x: 220, y: 138, role: 'attacker', label: 'A2' },
        { x: 265, y: 66, role: 'defender', label: 'D1' },
        { x: 295, y: 100, role: 'defender', label: 'D2' },
        { x: 368, y: 100, role: 'gk', label: 'G' }
      ],
      arrows: [
        { x1: 222, y1: 60, x2: 256, y2: 64, type: 'dribble' },
        { x1: 265, y1: 66, x2: 258, y2: 64, type: 'run' },
        { x1: 295, y1: 100, x2: 285, y2: 88, type: 'run' }
      ]
    }
  },
  {
    id: 'fb-18',
    chapterId: 'football',
    number: 18,
    theme: 'Pressing & Défense',
    title: 'Pressing haut collectif à 4 contre 4 sur relance adverse',
    objective: 'Déclencher un pressing coordonné dès la passe en retrait ou contrôle manqué.',
    goal: 'Récupérer le ballon dans la moitié adverse en moins de 8 secondes.',
    executionAndConditions:
      'Terrain de 35 × 25 m avec 1 grand but gardé défendu par les blancs (4 joueurs + gardien) et 2 mini-buts cibles pour l’équipe au pressing (4 joueurs bleus), 3 ballons dans la cage. Le gardien blanc relance au pied dans sa surface ; les 4 bleus ferment les lignes de passe et attaquent à la moindre balle lente.',
    instructions: [
      'Signal de pressing : dès que la balle va vers le défenseur latéral ou sur contrôle imprécis.',
      'Celui qui presse le porteur courbe sa course pour couper la passe en retrait au centre.'
    ],
    variables: {
      simplify: 'L’équipe qui relance n’a pas le droit aux longs ballons par-dessus le pressing.',
      complexify: 'Jeu libre total pour les relanceurs (passe longue autorisée si l’axe s’ouvre).'
    },
    realizationCriteria: [
      'Bloc équipe compact montant ensemble (distance < 12 m entre les lignes).',
      'Fermeture des couloirs intérieurs avant d’intervenir.'
    ],
    successCriteria: [
      'Récupérer 3 ballons dans les 20 derniers mètres sur 6 relances.',
      'Conclure vite vers le grand but après récupération.'
    ],
    differentiation: {
      beginner: 'Pressing déclenché au signal de l’enseignant.',
      intermediate: 'Lecture autonome de la passe latérale pour presser.',
      advanced: 'Intégration d’une ligne médiane avec hors-jeu fictif.'
    },
    commonErrors: [
      { error: 'Un seul attaquant court sans être suivi par ses coéquipiers.', remediation: 'Ne déclencher le pressing que si au moins deux partenaires ferment les appuis.' },
      { error: 'Courir droit sur le ballon et laisser l’axe ouvert.', remediation: 'Course arquée (« banane ») pour fermer l’intérieur.' }
    ],
    evaluationAndSafety: 'Rotation des équipes toutes les 4 minutes ; arbitres sur les touches.',
    diagram: {
      court: 'football',
      caption: 'Pressing collectif sur relance courte : course arquée et fermeture des appuis',
      actors: [
        { x: 32, y: 100, role: 'gk', label: 'G' },
        { x: 88, y: 48, role: 'attacker', label: 'R1' },
        { x: 88, y: 152, role: 'attacker', label: 'R2' },
        { x: 155, y: 100, role: 'attacker', label: 'R3' },
        { x: 145, y: 52, role: 'defender', label: 'P1' },
        { x: 175, y: 100, role: 'defender', label: 'P2' },
        { x: 165, y: 145, role: 'defender', label: 'P3' }
      ],
      arrows: [
        { x1: 40, y1: 96, x2: 82, y2: 52, type: 'pass' },
        { x1: 145, y1: 52, x2: 96, y2: 50, type: 'run' },
        { x1: 175, y1: 100, x2: 148, y2: 100, type: 'run' },
        { x1: 165, y1: 145, x2: 112, y2: 145, type: 'run' }
      ]
    }
  },
  {
    id: 'fb-19',
    chapterId: 'football',
    number: 19,
    theme: 'Pressing & Défense',
    title: 'Bloc défensif coulissant à 4 contre 5',
    objective: 'Coulisser latéralement en bloc compact pour protéger l’axe du but face à des renversements.',
    goal: 'Fermer tous les intervalles intérieurs malgré l’infériorité numérique.',
    executionAndConditions:
      'Demi-terrain avec 1 gardien, une ligne de 4 défenseurs placés à 18 m et 5 attaquants (2 ailiers, 2 milieux, 1 pointe) faisant circuler le ballon (1 ballon). Les attaquants cherchent la passe verticale dans la surface ; les 4 défenseurs coulissent ensemble à chaque changement d’aile.',
    instructions: [
      'Suivre le déplacement du ballon en gardant un écart maximum de 5 m entre défenseurs voisins.',
      'Toujours protéger l’axe central : abandonner momentanément l’ailier le plus éloigné du ballon.'
    ],
    variables: {
      simplify: 'Attaquants limités à la circulation périphérique sans percussion dribble.',
      complexify: 'Jeu libre 5 contre 4 jusqu’au but.'
    },
    realizationCriteria: [
      'Déplacement simultané des 4 défenseurs au rythme des passes.',
      'Alignement cohérent et vigilance sur la profondeur.'
    ],
    successCriteria: [
      'Repousser 4 attaques sur 5 sans tir à l’intérieur de la surface.',
      'Aucune passe filtrée entre les centraux.'
    ],
    differentiation: {
      beginner: 'Défense à 4 contre 4 sans pointe fixe.',
      intermediate: '4 contre 5 avec coulissement complet.',
      advanced: 'Contre-attaque sur 2 mini-buts dès récupération par la défense.'
    },
    commonErrors: [
      { error: 'Le latéral opposé reste collé à la touche en créant un trou géant au centre.', remediation: 'Imposer au défenseur opposé de rentrer dans la largeur de la surface.' },
      { error: 'Se faire aspirer vers l’avant trop vite.', remediation: 'Avancer uniquement sur passe en arrière ou contrôle long.' }
    ],
    evaluationAndSafety: 'Changement de rôle après 5 attaques ou 2 buts concédés.',
    diagram: {
      court: 'football',
      caption: 'Coulissement latéral d’une ligne de 4 défenseurs face à 5 attaquants',
      actors: [
        { x: 225, y: 38, role: 'attacker', label: 'A1' },
        { x: 205, y: 80, role: 'passer', label: 'A2' },
        { x: 205, y: 120, role: 'attacker', label: 'A3' },
        { x: 225, y: 162, role: 'attacker', label: 'A4' },
        { x: 280, y: 100, role: 'attacker', label: 'A5' },
        { x: 312, y: 52, role: 'defender', label: 'D1' },
        { x: 312, y: 84, role: 'defender', label: 'D2' },
        { x: 312, y: 116, role: 'defender', label: 'D3' },
        { x: 312, y: 148, role: 'defender', label: 'D4' },
        { x: 368, y: 100, role: 'gk', label: 'G' }
      ],
      arrows: [
        { x1: 210, y1: 86, x2: 222, y2: 156, type: 'pass' },
        { x1: 312, y1: 52, x2: 312, y2: 72, type: 'run' },
        { x1: 312, y1: 84, x2: 312, y2: 104, type: 'run' },
        { x1: 312, y1: 116, x2: 312, y2: 136, type: 'run' },
        { x1: 312, y1: 148, x2: 312, y2: 162, type: 'run' }
      ]
    }
  },
  {
    id: 'fb-20',
    chapterId: 'football',
    number: 20,
    theme: 'Pressing & Défense',
    title: 'Match de référence 7 contre 7 avec transitions chronométrées',
    objective: 'Appliquer les principes offensifs et défensifs dans un match complet sur terrain adapté.',
    goal: 'Construire le jeu depuis sa zone défensive et réagir collectivement à la perte.',
    executionAndConditions:
      'Terrain de 50 × 30 m avec grands buts de foot à 7 et gardiens, opposant 2 équipes de 7 joueurs (1-2-3-1) + équipe d’arbitrage/observation (1 ballon). Règles officielles foot à 7 (pas de tacles glissés, touches jouées au pied en conduite ou passe), mi-temps de 7 minutes avec bonus +1 pt sur but marqué moins de 8 s après récupération haute.',
    instructions: [
      'À la récupération : regarder vite vers l’avant pour profiter du déséquilibre adverse.',
      'À la perte : les deux joueurs les plus proches pressent 3 secondes pendant que les autres se replacent.'
    ],
    variables: {
      simplify: 'Sans hors-jeu avec relance protégée dans la zone du gardien.',
      complexify: 'Application de la règle du hors-jeu dans les 13 derniers mètres et 3 touches max dans son camp.'
    },
    realizationCriteria: [
      'Occupation rationnelle des couloirs et de l’axe en attaque.',
      'Cohésion du bloc et respect strict des règles.'
    ],
    successCriteria: [
      'Transitions rapides visibles et réduction des pertes dans sa propre moitié.',
      'Arbitrage et tenue de grille validés par les élèves.'
    ],
    differentiation: {
      beginner: 'Match 5c5 sur terrain réduit sans hors-jeu.',
      intermediate: 'Match 7c7 scolaire classique.',
      advanced: 'Match 7c7 avec coaching tactique autonome à la pause.'
    },
    commonErrors: [
      { error: 'Jeu anarchique en grappe dès que la fatigue arrive.', remediation: 'Maintenir un joueur en largeur sur chaque touche en permanence.' },
      { error: 'Contestation des décisions arbitrales.', remediation: 'Seul le capitaine communique calmement avec l’arbitre élève.' }
    ],
    evaluationAndSafety: 'Évaluation complète sur la grille 1 ligne (Conduite / Passe / Contrôle / Placement).',
    diagram: {
      court: 'football',
      caption: 'Situation de référence 7c7 (1-2-3-1) avec transitions attaque-défense',
      actors: [
        { x: 32, y: 100, role: 'gk', label: 'G1' },
        { x: 96, y: 65, role: 'attacker', label: 'A2' },
        { x: 96, y: 135, role: 'attacker', label: 'A3' },
        { x: 175, y: 40, role: 'attacker', label: 'A4' },
        { x: 170, y: 100, role: 'passer', label: 'A5' },
        { x: 175, y: 160, role: 'attacker', label: 'A6' },
        { x: 255, y: 100, role: 'attacker', label: 'A7' },
        { x: 270, y: 65, role: 'defender', label: 'D1' },
        { x: 270, y: 135, role: 'defender', label: 'D2' },
        { x: 368, y: 100, role: 'gk', label: 'G2' }
      ],
      arrows: [
        { x1: 178, y1: 100, x2: 248, y2: 100, type: 'pass' },
        { x1: 175, y1: 40, x2: 295, y2: 46, type: 'run' },
        { x1: 255, y1: 100, x2: 295, y2: 52, type: 'pass' },
        { x1: 295, y1: 52, x2: 364, y2: 96, type: 'shot' }
      ]
    }
  }
];

export const RUGBY_SITUATIONS: SituationSheet[] = [
  {
    id: 'rg-01',
    chapterId: 'rugby',
    number: 1,
    theme: 'Passe en arrière & Soutien',
    title: 'Relais en ligne arrière (vague de 4 joueurs)',
    objective: 'Maîtriser la passe latérale ou vers l’arrière en pleine course sans jamais faire d’en-avant.',
    goal: 'Traverser les 40 m en faisant circuler le ballon d’un bord à l’autre en 3 passes propres.',
    executionAndConditions:
      'Terrain de 40 × 25 m balisé en 4 couloirs longitudinaux, 2 groupes de 8 joueurs répartis en vagues de 4 (1 ballon par vague). Les 4 joueurs courent vers l’en-but opposé en échelon arrière ; dès qu’un joueur a reçu, il court 5 m droit devant puis passe en arrière au suivant.',
    instructions: [
      'Courir droit vers l’en-but adverse, tourner uniquement les épaules et la tête pour passer.',
      'Receveur : rester légèrement en retrait du porteur et présenter deux mains ouvertes à hauteur de poitrine.'
    ],
    variables: {
      simplify: 'Vitesse de course modérée (trot) et distance réduite à 2 m entre joueurs.',
      complexify: 'Accélération maximale + retour en passe vers le premier joueur après l’aller.'
    },
    realizationCriteria: [
      'Trajectoire du ballon orientée vers l’arrière par rapport à la ligne du porteur.',
      'Passage de balle à deux mains avec accompagnement des poignets.'
    ],
    successCriteria: [
      'Zéro en-avant ni balle tombée sur 4 traversées.',
      'Échelonnement respecté tout au long des 40 mètres.'
    ],
    differentiation: {
      beginner: 'Passe à deux mains à l’arrêt ou au trot.',
      intermediate: 'Passe en course rapide avec redressement de course.',
      advanced: 'Passe vrillée longue sautant un partenaire.'
    },
    commonErrors: [
      { error: 'Passer en courant en diagonale (ce qui pousse la balle vers l’avant).', remediation: 'Garder les pointes de pied pointées droit vers la ligne d’en-but.' },
      { error: 'Receveur qui dépasse le porteur.', remediation: 'Rester toujours 1,5 m derrière les hanches du porteur.' }
    ],
    evaluationAndSafety: 'Retour des vagues par l’extérieur du terrain ; aucun plaquage ni contact.',
    diagram: {
      court: 'rugby',
      caption: 'Échelonnement offensif en ligne de 4 avec passes strictement en arrière',
      actors: [
        { x: 105, y: 40, role: 'passer', label: '1' },
        { x: 92, y: 80, role: 'attacker', label: '2' },
        { x: 80, y: 120, role: 'attacker', label: '3' },
        { x: 68, y: 160, role: 'attacker', label: '4' }
      ],
      arrows: [
        { x1: 112, y1: 40, x2: 165, y2: 40, type: 'run' },
        { x1: 165, y1: 44, x2: 150, y2: 78, type: 'pass' },
        { x1: 150, y1: 80, x2: 215, y2: 80, type: 'run' },
        { x1: 215, y1: 84, x2: 200, y2: 118, type: 'pass' },
        { x1: 200, y1: 120, x2: 270, y2: 120, type: 'run' },
        { x1: 270, y1: 124, x2: 255, y2: 158, type: 'pass' }
      ]
    }
  },
  {
    id: 'rg-02',
    chapterId: 'rugby',
    number: 2,
    theme: 'Passe en arrière & Soutien',
    title: 'Fixer et donner en 2 contre 1 dans le couloir',
    objective: 'Attirer le défenseur sur soi avant de libérer le partenaire lancé à hauteur.',
    goal: 'Marquer l’essai 4 fois sur 5 en exploitant le surnombre.',
    executionAndConditions:
      'Trois couloirs parallèles de 20 × 8 m avec zone d’en-but, 1 ballon et 5 joueurs par couloir (rotation par trios : 2 attaquants vs 1 défenseur). Le porteur attaque directement le défenseur central puis lâche la balle en arrière à son soutien dès que le défenseur s’engage.',
    instructions: [
      'Porteur : courir tout droit face au défenseur balle à deux mains, sans passer trop tôt.',
      'Soutien : maintenir sa course légèrement en arrière et à l’extérieur.'
    ],
    variables: {
      simplify: 'Défenseur ne peut pas se déplacer latéralement de plus de 2 m.',
      complexify: 'Défenseur libre de feinter sur le soutien pour obliger le porteur à garder et accélérer.'
    },
    realizationCriteria: [
      'Fixation réelle (distance < 2 m) obligeant le défenseur à choisir.',
      'Passe douce dans la course du soutien sans ralentissement.'
    ],
    successCriteria: [
      'Franchir la défense sans être tagué/touché 4 fois sur 5.',
      'Aplatir le ballon debout ou fléchi dans l’en-but sans plonger.'
    ],
    differentiation: {
      beginner: 'Couloir élargi à 10 m.',
      intermediate: '2c1 complet avec lecture libre (garder ou passer).',
      advanced: 'Enchaînement 2c1 suivi immédiatement d’un deuxième 2c1 dans le couloir suivant.'
    },
    commonErrors: [
      { error: 'Passer à 5 m du défenseur (le défenseur glisse sur le second).', remediation: 'Interdire la passe avant le passage d’un plot repère à 2 m du défenseur.' },
      { error: 'Soutien trop près qui gêne la passe.', remediation: 'Conserver 3 m d’écart latéral.' }
    ],
    evaluationAndSafety: 'Arrêt au toucher 2 mains ou ceinture tag ; aucun plongeon en en-but.',
    diagram: {
      court: 'rugby',
      caption: 'Duel 2c1 en couloir : fixation du défenseur et passe dans la course',
      zones: [
        { x: 45, y: 26, w: 300, h: 66, label: 'Couloir 1', tone: 'emerald' },
        { x: 45, y: 108, w: 300, h: 66, label: 'Couloir 2', tone: 'blue' }
      ],
      actors: [
        { x: 75, y: 50, role: 'passer', label: 'A1' },
        { x: 65, y: 74, role: 'attacker', label: 'A2' },
        { x: 205, y: 58, role: 'defender', label: 'D1' },
        { x: 75, y: 132, role: 'passer', label: 'B1' },
        { x: 65, y: 156, role: 'attacker', label: 'B2' },
        { x: 205, y: 140, role: 'defender', label: 'D2' }
      ],
      arrows: [
        { x1: 82, y1: 50, x2: 190, y2: 56, type: 'run' },
        { x1: 190, y1: 58, x2: 180, y2: 74, type: 'pass' },
        { x1: 72, y1: 74, x2: 350, y2: 74, type: 'run' }
      ]
    }
  },
  {
    id: 'rg-03',
    chapterId: 'rugby',
    number: 3,
    theme: 'Passe en arrière & Soutien',
    title: 'Jeu du « toucher-passe » à 3 contre 2',
    objective: 'Offrir un soutien immédiat au porteur dès qu’il est menacé ou arrêté par la défense.',
    goal: 'Enchaîner 3 libérations après toucher sans perdre le ballon pour aplatir dans l’en-but.',
    executionAndConditions:
      'Terrain de 30 × 20 m avec zones d’en-but, 3 attaquants vs 2 défenseurs (1 ballon). Dès qu’un défenseur touche à deux mains (ou arrache le ruban tag) du porteur, celui-ci doit s’arrêter sur place et passer en arrière dans les 2 secondes à un coéquipier venu en soutien.',
    instructions: [
      'Porteur touché : lever le ballon à deux mains, pivoter face à ses coéquipiers et passer vite.',
      'Soutiens : sprinter dans le dos du porteur et appeler fort (« Soutien ! »).'
    ],
    variables: {
      simplify: 'Délai de 3 secondes après toucher et défenseur recule d’un mètre.',
      complexify: '3 contre 3 avec passe obligatoire en moins de 1,5 seconde sous peine de ballon rendu.'
    },
    realizationCriteria: [
      'Soutien toujours présent dans le triangle arrière derrière le ballon.',
      'Passe propre malgré la pression immédiate du second défenseur.'
    ],
    successCriteria: [
      'Marquer l’essai en moins de 4 touchers.',
      'Zéro en-avant ni perte de balle lors des libérations.'
    ],
    differentiation: {
      beginner: '4 attaquants vs 2 défenseurs.',
      intermediate: '3 contre 2 avec règle des 2 secondes.',
      advanced: '4 contre 4 avec 5 touchers maximum avant changement de camp.'
    },
    commonErrors: [
      { error: 'Les partenaires restent devant le porteur (hors-jeu).', remediation: 'Tout joueur devant le porteur au moment du toucher doit passer derrière avant de recevoir.' },
      { error: 'Jeter le ballon à l’aveugle derrière soi.', remediation: 'Tourner la tête pour identifier le partenaire avant de lâcher.' }
    ],
    evaluationAndSafety: 'Toucher franc des hanches aux épaules ; jamais au visage ni dans le dos violemment.',
    diagram: {
      court: 'rugby',
      caption: 'Libération après toucher en 3 contre 2 avec remplacement de soutien',
      actors: [
        { x: 145, y: 100, role: 'passer', label: 'A1' },
        { x: 120, y: 65, role: 'attacker', label: 'A2' },
        { x: 120, y: 135, role: 'attacker', label: 'A3' },
        { x: 162, y: 100, role: 'defender', label: 'D1' },
        { x: 245, y: 120, role: 'defender', label: 'D2' }
      ],
      arrows: [
        { x1: 145, y1: 100, x2: 124, y2: 132, type: 'pass' },
        { x1: 120, y1: 135, x2: 295, y2: 155, type: 'run' },
        { x1: 120, y1: 65, x2: 265, y2: 115, type: 'run' }
      ]
    }
  },
  {
    id: 'rg-04',
    chapterId: 'rugby',
    number: 4,
    theme: 'Passe en arrière & Soutien',
    title: 'Soutien axial et redoublement (passe intérieure)',
    objective: 'Créer une rupture dans l’axe grâce à la passe redoublée ou au croisement intérieur.',
    goal: 'Prendre à contre-pied la défense qui glisse vers l’aile.',
    executionAndConditions:
      'Demi-terrain de 25 × 20 m avec 3 attaquants contre 2 défenseurs mobiles latéralement (1 ballon). Le premier attaquant attaque vers la gauche et passe à l’ailier qui attaquait l’extérieur ; pendant ce temps, le passeur coupe à l’intérieur dans le dos pour recevoir une passe courte de retour.',
    instructions: [
      'Ailier : menacer d’abord la ligne de touche pour faire glisser les défenseurs.',
      'Premier passeur : accélérer à l’intérieur juste derrière son ailier pour recevoir dans l’intervalle ouvert.'
    ],
    variables: {
      simplify: 'Travail face à 1 défenseur glissant puis 2 défenseurs.',
      complexify: 'Défenseurs libres de communiquer et de basculer.'
    },
    realizationCriteria: [
      'Changement de direction net de l’attaquant qui redouble.',
      'Passe intérieure douce posée devant la poitrine du coureur.'
    ],
    successCriteria: [
      'Créer 3 franchissements francs dans l’axe sur 5 passages.',
      'Aucune passe en avant.'
    ],
    differentiation: {
      beginner: 'Parcours matérialisé au sol avec plots de repère.',
      intermediate: 'Lecture simple : si la défense glisse vite, redoubler dedans.',
      advanced: 'Jeu libre à 4 contre 3 avec choix entre extérieur et redoublement.'
    },
    commonErrors: [
      { error: 'Oublier d’attirer la défense vers l’extérieur avant de repiquer.', remediation: 'Obliger l’ailier à faire 3 appuis vers la touche avant de passer.' },
      { error: 'Courir trop vite et se retrouver en avant du ballon.', remediation: 'Temporiser d’un pas avant de couper derrière le porteur.' }
    ],
    evaluationAndSafety: 'Pas de collision volontaire ; changement de vagues fluide.',
    diagram: {
      court: 'rugby',
      caption: 'Passe extérieure suivie du redoublement intérieur dans l’intervalle ouvert',
      actors: [
        { x: 120, y: 125, role: 'passer', label: 'A1' },
        { x: 105, y: 75, role: 'attacker', label: 'A2' },
        { x: 205, y: 105, role: 'defender', label: 'D1' },
        { x: 215, y: 60, role: 'defender', label: 'D2' }
      ],
      arrows: [
        { x1: 126, y1: 120, x2: 165, y2: 78, type: 'pass' },
        { x1: 105, y1: 75, x2: 170, y2: 50, type: 'run' },
        { x1: 120, y1: 125, x2: 205, y2: 75, type: 'run' },
        { x1: 170, y1: 52, x2: 196, y2: 75, type: 'pass' },
        { x1: 205, y1: 75, x2: 344, y2: 88, type: 'run' }
      ]
    }
  },
  {
    id: 'rg-05',
    chapterId: 'rugby',
    number: 5,
    theme: 'Passe en arrière & Soutien',
    title: 'Rugby à 5 sans en-avant avec bonus de passe',
    objective: 'Transférer la passe en arrière et le soutien permanent en match fluide.',
    goal: 'Construire des essais collectifs grâce à l’enchaînement des passes arrière.',
    executionAndConditions:
      'Terrain de 40 × 25 m avec en-buts de 5 m opposant 2 équipes de 5 joueurs équipées de ceintures tag (1 ballon). Règle : l’équipe en attaque dispose de 5 tags maximum pour marquer ; tout essai inscrit après au moins 3 passes vaut 2 points.',
    instructions: [
      'Rester constamment disponible derrière la ligne du ballon pour soutenir le porteur.',
      'En défense, monter en ligne alignée pour obliger le porteur à passer.'
    ],
    variables: {
      simplify: 'Droit à 6 tags et remise en jeu lente.',
      complexify: '4 tags maximum et changement automatique si la passe est lâchée.'
    },
    realizationCriteria: [
      'Soutien actif des 4 coéquipiers derrière le porteur.',
      'Transmission rapide avant d’être arrêté par le défenseur.'
    ],
    successCriteria: [
      'Réduction nette des en-avants (moins de 2 par mi-temps).',
      'Au moins 50 % d’essais collectifs après plusieurs passes.'
    ],
    differentiation: {
      beginner: 'Toucher à 2 mains ou tag avec 6 essais par possession.',
      intermediate: 'Rugby tag 5c5 officiel à 5 tags.',
      advanced: 'Temps de libération limité à 2 s après arrachage du ruban.'
    },
    commonErrors: [
      { error: 'Un joueur fonce seul à chaque ballon sans regarder ses soutiens.', remediation: 'Limiter les courses individuelles : obligation de passer dès qu’un défenseur est à 1 m.' },
      { error: 'Joueurs hors-jeu devant le porteur.', remediation: 'Rappel systématique de l’arbitre élève : « Derrière le ballon ! ».' }
    ],
    evaluationAndSafety: 'Ceintures portées au-dessus du maillot ; interdiction formelle d’arracher le maillot.',
    diagram: {
      court: 'rugby',
      caption: 'Match rugby tag 5c5 : circulation en largeur et soutien permanent',
      actors: [
        { x: 130, y: 100, role: 'passer', label: 'A1' },
        { x: 112, y: 50, role: 'attacker', label: 'A2' },
        { x: 112, y: 150, role: 'attacker', label: 'A3' },
        { x: 88, y: 100, role: 'attacker', label: 'A4' },
        { x: 225, y: 65, role: 'defender', label: 'D1' },
        { x: 225, y: 105, role: 'defender', label: 'D2' },
        { x: 225, y: 145, role: 'defender', label: 'D3' }
      ],
      arrows: [
        { x1: 126, y1: 96, x2: 116, y2: 56, type: 'pass' },
        { x1: 112, y1: 50, x2: 295, y2: 36, type: 'run' },
        { x1: 88, y1: 100, x2: 245, y2: 52, type: 'run' }
      ]
    }
  },
  {
    id: 'rg-06',
    chapterId: 'rugby',
    number: 6,
    theme: 'Progression & Évitement',
    title: 'Cadrage-débordement dans le couloir étroit',
    objective: 'Éliminer un défenseur en 1 contre 1 grâce aux changements d’appuis et de rythme sans contact.',
    goal: 'Franchir la ligne défensive par la feinte d’appuis sans se faire toucher.',
    executionAndConditions:
      'Quatre couloirs de 15 × 6 m équipés chacun d’une ceinture tag ou règle toucher 2 mains, 1 ballon par couloir (groupes de 4). L’attaquant part balle à deux mains, bloque un appui fort devant le défenseur (cadrage) puis explose côté opposé (débordement) pour franchir la ligne d’en-but.',
    instructions: [
      'Porter la balle à deux mains devant le nombril pour garder la menace de feinte intacte.',
      'Poser un appui net côté gauche (épaules engagées) puis rebondir vite à droite.'
    ],
    variables: {
      simplify: 'Couloir élargi à 8 m avec défenseur partant en retard d’un mètre.',
      complexify: 'Couloir réduit à 5 m avec défenseur en avance.'
    },
    realizationCriteria: [
      'Dissimulation du ballon contre le buste au passage du défenseur.',
      'Accélération franche immédiatement après l’évitement.'
    ],
    successCriteria: [
      'Passer le défenseur sans toucher 3 fois sur 5.',
      'Rester dans les limites du couloir.'
    ],
    differentiation: {
      beginner: 'Appuis guidés sur des lattes en zig-zag avant le duel.',
      intermediate: '1c1 libre en couloir de 6 m.',
      advanced: 'Enchaînement deux duels successifs dans deux zones consécutives.'
    },
    commonErrors: [
      { error: 'Courir en ligne courbe très lente dès le départ.', remediation: 'Attaquer droit sur le défenseur avant le dernier mètre.' },
      { error: 'Ballon tenu sous un seul bras loin du corps.', remediation: 'Obligation de tenir la balle à deux mains jusqu’au passage.' }
    ],
    evaluationAndSafety: 'Aucun blocage avec les mains ou coudes par l’attaquant (interdiction de raffut en scolaire).',
    diagram: {
      court: 'rugby',
      caption: 'Atelier cadrage-débordement 1c1 dans un couloir de 15×6m',
      zones: [
        { x: 60, y: 26, w: 280, h: 66, label: 'Couloir A', tone: 'blue' },
        { x: 60, y: 108, w: 280, h: 66, label: 'Couloir B', tone: 'amber' }
      ],
      actors: [
        { x: 80, y: 58, role: 'attacker', label: 'A1' },
        { x: 200, y: 58, role: 'defender', label: 'D1' },
        { x: 80, y: 142, role: 'attacker', label: 'A2' },
        { x: 200, y: 142, role: 'defender', label: 'D2' }
      ],
      arrows: [
        { x1: 88, y1: 58, x2: 185, y2: 52, type: 'run' },
        { x1: 185, y1: 52, x2: 225, y2: 76, type: 'run' },
        { x1: 225, y1: 76, x2: 344, y2: 72, type: 'run' }
      ]
    }
  },
  {
    id: 'rg-07',
    chapterId: 'rugby',
    number: 7,
    theme: 'Progression & Évitement',
    title: 'Franchissement de la ligne d’avantage en course axiale',
    objective: 'Gagner du terrain vers l’avant avant de transmettre pour faire reculer la défense adverse.',
    goal: 'Franchir au moins 2 zones de terrain avant de libérer la balle.',
    executionAndConditions:
      'Terrain de 35 × 20 m découpé en 3 bandes transversales de 10 m, opposant 4 attaquants à 3 défenseurs (1 ballon). Une équipe ne peut passer à un partenaire latéral que si le porteur a avancé au moins d’une zone ou fixé deux défenseurs.',
    instructions: [
      'Ne pas passer en crabe parallèlement à sa ligne : avancer d’abord pour fixer les défenseurs.',
      'Dès qu’un adversaire vient au contact/tag, passer dans l’espace qui vient de se libérer.'
    ],
    variables: {
      simplify: '4 attaquants vs 2 défenseurs.',
      complexify: '4 attaquants vs 4 défenseurs avec 1 seule passe autorisée par bande.'
    },
    realizationCriteria: [
      'Course perpendiculaire à la ligne d’en-but sur chaque prise de balle.',
      'Utilisation de la vitesse de course avant le lâcher.'
    ],
    successCriteria: [
      'Gagner au moins 2 bandes sur 3 possessions.',
      'Essais inscrits sans reculer collectivement.'
    ],
    differentiation: {
      beginner: 'Zones matérialisées avec point bonus à chaque ligne franchie.',
      intermediate: 'Progression continue jusqu’à l’en-but.',
      advanced: 'Intégration d’une défense montante agressive.'
    },
    commonErrors: [
      { error: 'Passer latéralement à 5 m derrière le point de départ.', remediation: 'Interdire les passes entre joueurs n’ayant pas gagné d’espace vers l’avant.' },
      { error: 'S’arrêter face au défenseur.', remediation: 'Attaquer la demi-épaule extérieure (l’intervalle entre deux défenseurs).' }
    ],
    evaluationAndSafety: 'Contrôle des tags/touchers par l’arbitre ; aucun choc frontal.',
    diagram: {
      court: 'rugby',
      caption: 'Progression par zones successives (gain de la ligne d’avantage)',
      zones: [
        { x: 120, y: 16, w: 80, h: 168, label: 'Zone 1', tone: 'blue' },
        { x: 200, y: 16, w: 80, h: 168, label: 'Zone 2', tone: 'emerald' }
      ],
      actors: [
        { x: 75, y: 100, role: 'passer', label: 'A1' },
        { x: 64, y: 50, role: 'attacker', label: 'A2' },
        { x: 64, y: 150, role: 'attacker', label: 'A3' },
        { x: 190, y: 95, role: 'defender', label: 'D1' },
        { x: 265, y: 145, role: 'defender', label: 'D2' }
      ],
      arrows: [
        { x1: 82, y1: 100, x2: 185, y2: 96, type: 'run' },
        { x1: 185, y1: 96, x2: 180, y2: 56, type: 'pass' },
        { x1: 64, y1: 50, x2: 265, y2: 52, type: 'run' }
      ]
    }
  },
  {
    id: 'rg-08',
    chapterId: 'rugby',
    number: 8,
    theme: 'Progression & Évitement',
    title: 'Slalom d’évitement et duel à deux portes',
    objective: 'Enchaîner prise d’information rapide et choix de porte libre sous la pression d’un poursuivant.',
    goal: 'Choisir la porte non gardée et y déposer le ballon avant d’être rattrapé.',
    executionAndConditions:
      'Deux couloirs de 20 × 10 m munis chacun d’un plot de départ, d’une porte droite et d’une porte gauche à l’en-but (4 ballons). L’attaquant part 1 m devant le défenseur, contourne deux plots en S puis choisit une porte ; le défenseur tente de le toucher ou arracher son ruban avant la marque.',
    instructions: [
      'Changer de direction sec autour des plots sans perdre de vitesse.',
      'Regarder la course du défenseur pour filer dans la porte opposée à son déplacement.'
    ],
    variables: {
      simplify: 'Avance de 2 m pour l’attaquant.',
      complexify: 'Défenseur placé de face au milieu du couloir pour obliger un évitement frontal.'
    },
    realizationCriteria: [
      'Appuis courts et rapides au contournement.',
      'Ballon bien protégé près du corps.'
    ],
    successCriteria: [
      'Marquer 4 essais sur 5 tentatives.',
      'Zéro lâcher de ballon dans la précipitation.'
    ],
    differentiation: {
      beginner: 'Slalom sans poursuivant puis avec poursuivant modéré.',
      intermediate: 'Poursuite directe à 1 m.',
      advanced: 'Ajout d’un second attaquant pour jouer le 2c1 final si bloqué.'
    },
    commonErrors: [
      { error: 'Choisir la porte au hasard sans observer le défenseur.', remediation: 'Annoncer à voix haute la porte au franchissement du second plot.' },
      { error: 'Plonger dans l’en-but sous la pression du poursuivant.', remediation: 'Sanctionner tout plongeon par annulation immédiate de l’essai.' }
    ],
    evaluationAndSafety: 'Aplatir debout en fléchissant les genoux ; pas de poussée dans le dos.',
    diagram: {
      court: 'rugby',
      caption: 'Slalom sous poursuite avec choix tactique de porte droite ou gauche',
      actors: [
        { x: 64, y: 100, role: 'attacker', label: 'A' },
        { x: 45, y: 100, role: 'defender', label: 'D' },
        { x: 145, y: 78, role: 'cone' },
        { x: 215, y: 122, role: 'cone' },
        { x: 350, y: 45, role: 'target', label: 'P1' },
        { x: 350, y: 155, role: 'target', label: 'P2' }
      ],
      arrows: [
        { x1: 72, y1: 100, x2: 145, y2: 65, type: 'run' },
        { x1: 145, y1: 65, x2: 215, y2: 135, type: 'run' },
        { x1: 215, y1: 135, x2: 344, y2: 48, type: 'run' }
      ]
    }
  },
  {
    id: 'rg-09',
    chapterId: 'rugby',
    number: 9,
    theme: 'Progression & Évitement',
    title: 'Jeu des 3 couloirs : attaque de la défense désordonnée',
    objective: 'Repérer la zone défensive en sous-nombre et y diriger l’attaque rapidement.',
    goal: 'Identifier si la supériorité est au centre ou sur une aile dès la mise en jeu.',
    executionAndConditions:
      'Terrain de 40 × 25 m divisé visuellement en 3 couloirs (gauche, axe, droit), opposant 5 attaquants à 4 défenseurs (1 ballon). Au coup de sifflet, les 4 défenseurs choisissent de défendre 2 couloirs en laissant un couloir moins gardé ; les attaquants doivent trouver en 2 passes ce secteur.',
    instructions: [
      'Lever la tête avant même le coup de sifflet pour compter les défenseurs dans chaque couloir.',
      'Enchaîner passe-passe rapide si le surnombre est loin à l’aile.'
    ],
    variables: {
      simplify: 'Les défenseurs ne peuvent pas quitter leur couloir initial pendant 3 secondes.',
      complexify: '5 défenseurs mobiles librement dès la première seconde.'
    },
    realizationCriteria: [
      'Prise d’information préalable à l’action.',
      'Passes tendues précises pour battre le glissement défensif.'
    ],
    successCriteria: [
      'Attaquer l’espace en surnombre 4 fois sur 5.',
      'Essais inscrits sans perte de balle.'
    ],
    differentiation: {
      beginner: '5c3 avec liberté d’espace.',
      intermediate: '5c4 avec lecture des couloirs.',
      advanced: '5c5 avec un défenseur retardé de 3 m au coup d’envoi.'
    },
    commonErrors: [
      { error: 'Foncer dans le couloir où il y a déjà 3 défenseurs.', remediation: 'Annonce obligatoire par le demi d’ouverture (« Libre à droite ! »).' },
      { error: 'Passes trop lentes en cloche permettant aux défenseurs de revenir.', remediation: 'Exiger des passes sèches devant les partenaires.' }
    ],
    evaluationAndSafety: 'Arbitrage des hors-jeux et tags ; rotation des équipes toutes les 4 séquences.',
    diagram: {
      court: 'rugby',
      caption: 'Lecture du surnombre sur 3 couloirs en 5 contre 4',
      zones: [
        { x: 56, y: 16, w: 288, h: 56, label: 'Couloir libre (2v1)', tone: 'emerald' }
      ],
      actors: [
        { x: 100, y: 100, role: 'passer', label: 'A1' },
        { x: 88, y: 45, role: 'attacker', label: 'A2' },
        { x: 88, y: 155, role: 'attacker', label: 'A3' },
        { x: 205, y: 45, role: 'defender', label: 'D1' },
        { x: 205, y: 100, role: 'defender', label: 'D2' },
        { x: 205, y: 132, role: 'defender', label: 'D3' },
        { x: 205, y: 162, role: 'defender', label: 'D4' }
      ],
      arrows: [
        { x1: 100, y1: 92, x2: 90, y2: 52, type: 'pass' },
        { x1: 88, y1: 45, x2: 344, y2: 36, type: 'run' }
      ]
    }
  },
  {
    id: 'rg-10',
    chapterId: 'rugby',
    number: 10,
    theme: 'Progression & Évitement',
    title: 'Défi de continuité après chute sécurisée (au sol sans choc)',
    objective: 'Apprendre à poser le ballon immédiatement disponible pour son soutien en cas de chute au sol.',
    goal: 'Libérer le ballon en moins d’une seconde vers son camp tout en protégeant l’engin.',
    executionAndConditions:
      'Surface gazonnée ou munie de tapis de protection (bande 15 × 6 m), 3 groupes de 4 joueurs avec 1 ballon par groupe. Le porteur court lentement jusqu’au tapis, s’enroule sur le côté en protégeant la balle contre sa poitrine, se tourne vers son camp et tend les bras pour libérer au soutien qui relance.',
    instructions: [
      'Ne jamais tendre le bras pour amortir la chute : enrouler épaule-flanc-hanche en gardant la balle serrée.',
      'Au sol, pivoter face à son soutien et libérer le ballon à deux mains sans le lâcher devant.'
    ],
    variables: {
      simplify: 'À genoux puis chute latérale lente sur tapis épais.',
      complexify: 'Après un double toucher deux mains à la taille ou un arrachage de tag sur herbe/tapis, libération dynamique en 1 s.'
    },
    realizationCriteria: [
      'Protection du ballon des deux mains contre le buste pendant le contact au sol.',
      'Libération vers l’arrière dès l’arrivée du soutien.'
    ],
    successCriteria: [
      'Aucune main posée à plat au sol lors de la chute.',
      'Relance du soutien fluide sans arrêt de jeu.'
    ],
    differentiation: {
      beginner: 'Uniquement sur tapis gymnique à faible vitesse.',
      intermediate: 'Enchaînement course modérée → enroulé → libération au soutien.',
      advanced: 'Jeu au toucher avec mise au sol contrôlée uniquement sur terrain souple.'
    },
    commonErrors: [
      { error: 'Tendue du bras vers le sol (risque d’entorse poignet/épaule).', remediation: 'Garder toujours les deux mains serrées sur le ballon.' },
      { error: 'Garder la balle bloquée sous le ventre (pénalité).', remediation: 'Pivoter sur le côté et pousser les bras en arrière vers son camp.' }
    ],
    evaluationAndSafety: 'Situation exclusivement pratiquée sur gazon souple ou tapis ; sur bitume, rester strictement en rugby tag debout.',
    diagram: {
      court: 'rugby',
      caption: 'Atelier sur tapis : enroulé sécurisé + libération au soutien en 1 seconde',
      actors: [
        { x: 96, y: 100, role: 'attacker', label: 'A1' },
        { x: 70, y: 100, role: 'passer', label: 'S1' },
        { x: 180, y: 100, role: 'mat', label: 'Tapis' },
        { x: 265, y: 100, role: 'attacker', label: 'A2' }
      ],
      arrows: [
        { x1: 104, y1: 100, x2: 170, y2: 100, type: 'run' },
        { x1: 170, y1: 100, x2: 135, y2: 100, type: 'pass' },
        { x1: 78, y1: 100, x2: 135, y2: 100, type: 'run' }
      ]
    }
  },
  {
    id: 'rg-11',
    chapterId: 'rugby',
    number: 11,
    theme: 'Tag sans contact & Continuité',
    title: 'Arrêt défensif sécurisé en Rugby Tag : arrachage du ruban sans contact',
    objective: 'Stopper l’avancée du porteur par l’arrachage net du ruban tag sans choc ni prise corporelle.',
    goal: 'Arrêter l’attaquant en toute sécurité en ciblant exclusivement les rubans à la taille.',
    executionAndConditions:
      'Trois couloirs de 10 × 6 m équipés de ceintures tag (ou jeu au toucher bassin à 2 mains sur tout sol), 4 joueurs par couloir et 1 ballon. Le défenseur avance face au porteur marchant puis trottant, fléchit les genoux et réalise l’arrachage net du ruban tag à la ceinture sans jamais saisir le corps ni pousser.',
    instructions: [
      'Fléchir les jambes pour descendre les appuis à hauteur de la ceinture du porteur et cadrer devant lui.',
      'Arracher fermement un ruban tag, crier « Tag ! » en levant la main et le restituer après la passe.'
    ],
    variables: {
      simplify: 'Porteur progresse à vitesse de marche/trot léger sur trajectoire prévisible.',
      complexify: 'Porteur libre de feinter et changer de direction à vitesse modérée dans le couloir.'
    },
    realizationCriteria: [
      'Appuis bas, buste équilibré, intervention ciblant uniquement la ceinture tag latérale.',
      'Arrêt sans choc corporel, sans tirer le maillot ni accrocher les bras.'
    ],
    successCriteria: [
      'Au moins 4 arrêts sur 5 obtenus par arrachage net du ruban tag (ou toucher 2 mains à la taille).',
      'Zéro plaquage, zéro ceinturage et zéro chute dangereuse.'
    ],
    differentiation: {
      beginner: 'Double toucher 2 mains à la taille à allure modérée.',
      intermediate: 'Arrachage net du ruban tag sur duel 1c1 dans le couloir.',
      advanced: 'Arrachage de ruban sur porteur lancé suivi d’un replacement immédiat à 3 m.'
    },
    commonErrors: [
      { error: 'Sauter bras tendus vers les épaules ou saisir le maillot.', remediation: 'Fixer la ceinture tag comme unique cible visuelle et rester à distance de bras.' },
      { error: 'Se pencher dos rond jambes tendues.', remediation: 'Descendre le centre de gravité avant d’avancer la main vers le ruban.' }
    ],
    evaluationAndSafety: 'Règle absolue EPS scolaire : Rugby Tag sans plaquage ni ceinturage sur toute surface.',
    diagram: {
      court: 'rugby',
      caption: 'Intervention défensive basse sécurisée (bassin/rubans tag) en 1c1',
      actors: [
        { x: 96, y: 58, role: 'attacker', label: 'A1' },
        { x: 225, y: 58, role: 'defender', label: 'D1' },
        { x: 96, y: 142, role: 'attacker', label: 'A2' },
        { x: 225, y: 142, role: 'defender', label: 'D2' }
      ],
      arrows: [
        { x1: 104, y1: 58, x2: 168, y2: 58, type: 'run' },
        { x1: 218, y1: 58, x2: 174, y2: 58, type: 'run' },
        { x1: 104, y1: 142, x2: 168, y2: 142, type: 'run' },
        { x1: 218, y1: 142, x2: 174, y2: 142, type: 'run' }
      ]
    }
  },
  {
    id: 'rg-12',
    chapterId: 'rugby',
    number: 12,
    theme: 'Tag sans contact & Continuité',
    title: 'Défense en rideau aligné (« monter ensemble »)',
    objective: 'Défendre collectivement sur une même ligne sans laisser de porte ouverte entre deux partenaires.',
    goal: 'Empêcher une équipe de 4 attaquants de franchir la ligne médiane en avançant ensemble.',
    executionAndConditions:
      'Terrain de 30 × 20 m avec 4 défenseurs alignés face à 4 attaquants (1 ballon). Au signal, les 4 défenseurs avancent ensemble jusqu’à la ligne d’avantage en gardant un écart de 3 m entre eux tout en coulissant latéralement vers le ballon.',
    instructions: [
      'Ne jamais sortir seul devant les coéquipiers : avancer au rythme du défenseur le plus proche du ballon.',
      'Annoncer son attaquant à voix haute (« J’ai le 1 ! », « J’ai le 2 ! »).'
    ],
    variables: {
      simplify: 'Attaque sans droit au redoublement.',
      complexify: '5 contre 5 avec changement de sens rapide de l’attaque.'
    },
    realizationCriteria: [
      'Ligne défensive continue et parallèle à la ligne d’en-but.',
      'Communication constante entre voisins.'
    ],
    successCriteria: [
      'Stopper l’attaque avant qu’elle ne franchisse 10 m sur 4 séquences sur 5.',
      'Aucun intervalle supérieur à 4 m entre défenseurs.'
    ],
    differentiation: {
      beginner: 'Corde ou bande visuelle tenue par les défenseurs à l’entraînement initial.',
      intermediate: 'Ligne de 4 défenseurs libres en rugby tag.',
      advanced: '5c5 complet avec montée rapide et replacement après tag.'
    },
    commonErrors: [
      { error: 'Un défenseur reste en arrière et crée le hors-jeu ou un trou.', remediation: 'Un capitaine de défense crie « Ligne ! » à chaque passe.' },
      { error: 'Toute la ligne court vers le premier joueur en laissant l’aile libre.', remediation: 'Chaque défenseur prend son vis-à-vis en glissant d’un demi-pas.' }
    ],
    evaluationAndSafety: 'Contrôler le replacement immédiat derrière le point du tag en jeu continu.',
    diagram: {
      court: 'rugby',
      caption: 'Montée collective en rideau aligné de 4 défenseurs face à l’attaque',
      actors: [
        { x: 112, y: 40, role: 'passer', label: 'A1' },
        { x: 100, y: 80, role: 'attacker', label: 'A2' },
        { x: 88, y: 120, role: 'attacker', label: 'A3' },
        { x: 76, y: 160, role: 'attacker', label: 'A4' },
        { x: 225, y: 40, role: 'defender', label: 'D1' },
        { x: 225, y: 80, role: 'defender', label: 'D2' },
        { x: 225, y: 120, role: 'defender', label: 'D3' },
        { x: 225, y: 160, role: 'defender', label: 'D4' }
      ],
      arrows: [
        { x1: 225, y1: 40, x2: 185, y2: 40, type: 'run' },
        { x1: 225, y1: 80, x2: 185, y2: 80, type: 'run' },
        { x1: 225, y1: 120, x2: 185, y2: 120, type: 'run' },
        { x1: 225, y1: 160, x2: 185, y2: 160, type: 'run' }
      ]
    }
  },
  {
    id: 'rg-13',
    chapterId: 'rugby',
    number: 13,
    theme: 'Tag sans contact & Continuité',
    title: 'Continuité après tag : jeu debout à 1 passe immédiate',
    objective: 'Maintenir la vitesse offensive après arrêt en enchaînant passe rapide et remise en jeu.',
    goal: 'Réduire à zéro les temps morts après chaque tag défensif.',
    executionAndConditions:
      'Terrain de 40 × 25 m opposant 5 contre 5 avec ceintures tag (1 ballon). Dès qu’un ruban est arraché, le défenseur le pose au sol à l’endroit du tag et recule à 3 m ; l’attaquant s’arrête, passe en arrière dans les 2 secondes et remet immédiatement son tag en jeu avant de repartir.',
    instructions: [
      'Dès que l’adversaire saisit le ruban, s’arrêter net et passer à son soutien déjà lancé.',
      'En défense, laisser le joueur passer et se replacer vite à 3 m derrière le point du tag.'
    ],
    variables: {
      simplify: '6 tags avant perte de balle.',
      complexify: 'Seulement 4 tags et interdiction au joueur touché de passer deux fois au même.'
    },
    realizationCriteria: [
      'Soutien proche arrivant lancé sur la passe de libération.',
      'Replacement défensif strict sans bloquer la passe.'
    ],
    successCriteria: [
      'Moins de 2 secondes entre le cri « Tag ! » et la reprise de course du soutien.',
      'Fluidité totale des enchaînements offensifs.'
    ],
    differentiation: {
      beginner: 'Délai de 3 secondes pour trouver son soutien.',
      intermediate: '2 secondes maximales avec replacement à 3 m.',
      advanced: 'Passe autorisée même pendant l’action si réalisée avant le retrait du tag (offload).'
    },
    commonErrors: [
      { error: 'Le défenseur reste devant le porteur et empêche la passe.', remediation: 'Règle stricte : le défenseur qui a tagué lève le ruban et recule de 3 pas.' },
      { error: 'L’attaquant continue de courir 5 m après le tag.', remediation: 'Siffler pénalité de retour de balle au-delà de 2 pas après le tag.' }
    ],
    evaluationAndSafety: 'Interdiction de lancer le ruban tag loin ; le poser ou le rendre main à main après la passe.',
    diagram: {
      court: 'rugby',
      caption: 'Enchaînement continu après tag : arrêt, passe arrière en 2s et relance lancée',
      actors: [
        { x: 165, y: 100, role: 'passer', label: 'A1' },
        { x: 185, y: 100, role: 'defender', label: 'D1' },
        { x: 145, y: 65, role: 'attacker', label: 'A2' },
        { x: 145, y: 135, role: 'attacker', label: 'A3' },
        { x: 255, y: 80, role: 'defender', label: 'D2' },
        { x: 255, y: 135, role: 'defender', label: 'D3' }
      ],
      arrows: [
        { x1: 162, y1: 104, x2: 148, y2: 130, type: 'pass' },
        { x1: 145, y1: 135, x2: 280, y2: 162, type: 'run' },
        { x1: 185, y1: 100, x2: 235, y2: 100, type: 'run' }
      ]
    }
  },
  {
    id: 'rg-14',
    chapterId: 'rugby',
    number: 14,
    theme: 'Tag sans contact & Continuité',
    title: 'Transition éclair : contre-attaque sur ballon récupéré',
    objective: 'Exploiter immédiatement une faute adverse ou une interception pour attaquer l’en-but opposé.',
    goal: 'Marquer dans les 6 secondes suivant la récupération avant que la défense ne se réorganise.',
    executionAndConditions:
      'Terrain complet scolaire (45 × 25 m) avec 2 équipes de 6 contre 6 (1 ballon). Chaque équipe attaque vers l’en-but adverse ; dès qu’un en-avant est commis ou qu’un tag atteint la limite, le jeu reprend sans coup de sifflet par une passe immédiate au sol ou en main vers les espaces libres.',
    instructions: [
      'À la récupération, écarter vite la balle loin de la zone dense.',
      'Anciens attaquants : sprinter immédiatement vers son camp pour reconstituer le rideau défensif.'
    ],
    variables: {
      simplify: 'Droit de jouer la pénalité rapidement uniquement après contact des deux pieds sur la marque.',
      complexify: 'Relance libre immédiate sans arrêt ; essai doublé si marqué en moins de 3 passes après interception.'
    },
    realizationCriteria: [
      'Prise de décision instantanée sur l’espace laissé libre.',
      'Repli collectif coordonné des défenseurs battus.'
    ],
    successCriteria: [
      'Au moins 2 contre-attaques rapides réussies par mi-temps.',
      'Réorganisation défensive sous 5 secondes.'
    ],
    differentiation: {
      beginner: '5 contre 5 avec relance annoncée par l’arbitre.',
      intermediate: '6 contre 6 avec pénalité jouée vite.',
      advanced: 'Jeu libre total avec arbitrage élève réactif.'
    },
    commonErrors: [
      { error: 'S’arrêter de jouer et attendre le sifflet du professeur.', remediation: 'Habituer les élèves à jouer l’avantage immédiatement sur en-avant.' },
      { error: 'Oublier de se replacer en défense.', remediation: 'Sanctionner les joueurs hors-jeu qui interfèrent.' }
    ],
    evaluationAndSafety: 'Fluidité et fair-play ; éviter les croisements brusques.',
    diagram: {
      court: 'rugby',
      caption: 'Contre-attaque immédiate après récupération vers l’aile opposée libre',
      actors: [
        { x: 165, y: 120, role: 'passer', label: 'B1' },
        { x: 145, y: 65, role: 'attacker', label: 'B2' },
        { x: 125, y: 40, role: 'attacker', label: 'B3' },
        { x: 205, y: 110, role: 'defender', label: 'A1' },
        { x: 225, y: 145, role: 'defender', label: 'A2' }
      ],
      arrows: [
        { x1: 162, y1: 112, x2: 148, y2: 72, type: 'pass' },
        { x1: 145, y1: 65, x2: 128, y2: 44, type: 'pass' },
        { x1: 125, y1: 40, x2: 52, y2: 36, type: 'run' },
        { x1: 205, y1: 110, x2: 110, y2: 75, type: 'run' }
      ]
    }
  },
  {
    id: 'rg-15',
    chapterId: 'rugby',
    number: 15,
    theme: 'Tag sans contact & Continuité',
    title: 'Défense inversée : harcèlement sur 3 passes',
    objective: 'Développer l’agressivité positive de la montée défensive et l’entraide entre défenseurs.',
    goal: 'Empêcher l’attaque d’atteindre la ligne des 5 m en 3 tentatives de tag.',
    executionAndConditions:
      'Terrain de 25 × 20 m avec 1 en-but, opposant 4 attaquants à 3 défenseurs (1 ballon). Les attaquants partent de la ligne opposée et n’ont droit qu’à 3 tags maximum pour aplatir ; chaque tag oblige la défense à reculer uniquement d’un mètre pour maintenir la pression.',
    instructions: [
      'Défenseurs : monter très vite sur le premier receveur pour l’empêcher de prendre de l’élan.',
      'Se réaligner sans tarder après chaque tag.'
    ],
    variables: {
      simplify: '4 attaquants vs 2 défenseurs sur 25 m de large.',
      complexify: '4 attaquants vs 4 défenseurs sur 18 m de large.'
    },
    realizationCriteria: [
      'Vitesse de montée et lecture des passes adverses.',
      'Fermeture des espaces intérieurs.'
    ],
    successCriteria: [
      'Défense invaincue 3 fois sur 5 séries.',
      'Aucune faute de hors-jeu ni contact dangereux.'
    ],
    differentiation: {
      beginner: '4 tags accordés à l’attaque.',
      intermediate: '3 tags sur 20 m de large.',
      advanced: '2 tags sur 18 m de large avec remise en jeu chronométrée.'
    },
    commonErrors: [
      { error: 'Reculer en attendant l’attaque sur sa ligne d’en-but.', remediation: 'Interdire de reculer : tout défenseur doit toucher la ligne médiane avant le duel.' },
      { error: 'Se faire éliminer à la moindre feinte par précipitation.', remediation: 'Freiner les derniers mètres sur petits appuis bas.' }
    ],
    evaluationAndSafety: 'Alterner attaque/défense toutes les 2 séries ; comptabiliser les stops défensifs.',
    diagram: {
      court: 'rugby',
      caption: 'Défi défensif en 3 tags max sur terrain 25×20m',
      actors: [
        { x: 112, y: 50, role: 'attacker', label: 'A1' },
        { x: 100, y: 100, role: 'passer', label: 'A2' },
        { x: 112, y: 150, role: 'attacker', label: 'A3' },
        { x: 88, y: 125, role: 'attacker', label: 'A4' },
        { x: 255, y: 55, role: 'defender', label: 'D1' },
        { x: 255, y: 100, role: 'defender', label: 'D2' },
        { x: 255, y: 145, role: 'defender', label: 'D3' }
      ],
      arrows: [
        { x1: 106, y1: 96, x2: 110, y2: 56, type: 'pass' },
        { x1: 255, y1: 55, x2: 190, y2: 52, type: 'run' },
        { x1: 255, y1: 100, x2: 195, y2: 96, type: 'run' },
        { x1: 255, y1: 145, x2: 195, y2: 140, type: 'run' }
      ]
    }
  },
  {
    id: 'rg-16',
    chapterId: 'rugby',
    number: 16,
    theme: 'Jeu déployé & Conservation',
    title: 'Renversement d’attaque d’une touche à l’autre',
    objective: 'Déplacer le ballon rapidement vers l’aile opposée après avoir fixé la défense d’un côté.',
    goal: 'Basculer le jeu d’une touche à l’autre en 4 passes fluides pour marquer à l’aile libre.',
    executionAndConditions:
      'Terrain large de 40 × 30 m avec deux équipes de 6 contre 5 (1 ballon). L’attaque fixe d’abord près d’une touche (1er tag) puis déploie immédiatement à l’opposé via un relayeur central (demi) vers les trois-quarts lancés en éventail.',
    instructions: [
      'Relayeur : se placer rapidement derrière le tag et annoncer « Large opposé ! ».',
      'Trois-quarts : s’étager en profondeur sur toute la demi-largeur libre.'
    ],
    variables: {
      simplify: '6 contre 4 avec 1 seule défense tolérée côté fermé.',
      complexify: '6 contre 6 réel avec 1 passe sautée autorisée.'
    },
    realizationCriteria: [
      'Étagement oblique régulier vers l’aile ouverte.',
      'Passes appuyées devant le buste pour maintenir la vitesse.'
    ],
    successCriteria: [
      'Atteindre l’aile opposée en moins de 5 secondes après le tag.',
      'Marquer 3 essais débordés sur l’aile libre.'
    ],
    differentiation: {
      beginner: 'Plots placés pour guider l’étagement en éventail.',
      intermediate: 'Renversement après 1er point de fixation.',
      advanced: 'Choix réel entre continuer petit côté ou renverser grand côté.'
    },
    commonErrors: [
      { error: 'Trois-quarts alignés à plat sans profondeur (impossibilité de passer en courant).', remediation: 'Exiger 2 m de décalage en arrière par joueur.' },
      { error: 'Passe qui freine le jeu car trop molle.', remediation: 'Travailler la sortie rapide du poignet des deux côtés.' }
    ],
    evaluationAndSafety: 'Arbitre attentif aux en-avants sur passes longues.',
    diagram: {
      court: 'rugby',
      caption: 'Fixation côté fermé puis déploiement en éventail vers la touche libre',
      actors: [
        { x: 145, y: 155, role: 'passer', label: 'A1' },
        { x: 165, y: 155, role: 'defender', label: 'D1' },
        { x: 132, y: 120, role: 'passer', label: 'DM' },
        { x: 118, y: 85, role: 'attacker', label: 'A2' },
        { x: 102, y: 55, role: 'attacker', label: 'A3' },
        { x: 86, y: 28, role: 'attacker', label: 'A4' }
      ],
      arrows: [
        { x1: 142, y1: 148, x2: 134, y2: 126, type: 'pass' },
        { x1: 132, y1: 112, x2: 120, y2: 90, type: 'pass' },
        { x1: 118, y1: 80, x2: 104, y2: 60, type: 'pass' },
        { x1: 100, y1: 50, x2: 88, y2: 32, type: 'pass' },
        { x1: 86, y1: 28, x2: 344, y2: 26, type: 'run' }
      ]
    }
  },
  {
    id: 'rg-17',
    chapterId: 'rugby',
    number: 17,
    theme: 'Jeu déployé & Conservation',
    title: 'Passe sautée tactique pour déborder l’aile',
    objective: 'Sauter un partenaire pour gagner un temps d’avance sur une défense montante rapide.',
    goal: 'Servir directement l’ailier démarqué par-dessus ou devant le leurre du centre.',
    executionAndConditions:
      'Demi-terrain de 25 × 25 m avec 4 attaquants contre 3 défenseurs (3 ballons). Le joueur 10 passe ou feinte vers le centre (12) qui fait un appel leurre droit devant le défenseur, tandis que 10 adresse une passe tendue (sautée) directement dans la course de l’ailier (11).',
    instructions: [
      'Leurre (12) : courir très fort droit sur le défenseur bras ouverts pour l’aspirer.',
      'Passeur (10) : lancer tendu juste devant la poitrine de l’ailier sans trajectoire haute.'
    ],
    variables: {
      simplify: 'Travailler contre plots puis 2 défenseurs lents.',
      complexify: 'Défense libre de choisir entre bloquer le leurre ou sortir sur l’ailier (lecture réelle).'
    },
    realizationCriteria: [
      'Course engagée du leurre devant le nez du passeur.',
      'Passe longue précise sans flottement.'
    ],
    successCriteria: [
      'L’ailier reçoit lancé 4 fois sur 5 sans interception.',
      'Décision correcte si la défense n’est pas attirée par le leurre (passe courte au 12).'
    ],
    differentiation: {
      beginner: 'Passe sautée sur distance courte de 8 m.',
      intermediate: 'Lecture simple : leurre aspiré → passe sautée.',
      advanced: 'Combinaison complète 4c4 avec option croisé ou sautée.'
    },
    commonErrors: [
      { error: 'Passe trop lobée interceptée par le défenseur du milieu.', remediation: 'Viser en ligne tendue à hauteur d’épaule.' },
      { error: 'Le leurre passe derrière le porteur et coupe la trajectoire.', remediation: 'Le leurre court légèrement devant et dans le sens de la défense pour s’effacer.' }
    ],
    evaluationAndSafety: 'Changer de rôle tous les 3 passages.',
    diagram: {
      court: 'rugby',
      caption: 'Appel leurre du centre et passe sautée tendue vers l’ailier lancé',
      actors: [
        { x: 112, y: 120, role: 'passer', label: '10' },
        { x: 110, y: 80, role: 'attacker', label: '12' },
        { x: 95, y: 40, role: 'attacker', label: '11' },
        { x: 215, y: 90, role: 'defender', label: 'D1' },
        { x: 215, y: 55, role: 'defender', label: 'D2' }
      ],
      arrows: [
        { x1: 110, y1: 80, x2: 195, y2: 88, type: 'run' },
        { x1: 116, y1: 114, x2: 165, y2: 44, type: 'pass' },
        { x1: 95, y1: 40, x2: 344, y2: 36, type: 'run' }
      ]
    }
  },
  {
    id: 'rg-18',
    chapterId: 'rugby',
    number: 18,
    theme: 'Jeu déployé & Conservation',
    title: 'Conservation « Passes à 10 » avec ballon ovale',
    objective: 'Développer la disponibilité collective, l’occupation de l’espace et la sûreté de passe sous pression.',
    goal: 'Réaliser 8 passes en arrière ou latérales consécutives sans perte de balle ni en-avant.',
    executionAndConditions:
      'Carré de 22 × 22 m divisé en 2 zones de 12 joueurs chacune (6 contre 6, 1 ballon par carré). L’équipe en possession cherche 8 passes consécutives en avançant vers n’importe quel côté (en-avant strictement interdit par rapport à l’orientation de l’attaque).',
    instructions: [
      'Communiquer en permanence pour signaler sa position derrière le porteur.',
      'S’orienter toujours face à la ligne d’attaque choisie pour éviter la confusion avant/arrière.'
    ],
    variables: {
      simplify: 'Passes toutes directions autorisées pendant les 2 premières minutes d’échauffement.',
      complexify: 'Interdiction de garder la balle plus de 3 secondes (chrono vocal des défenseurs).'
    },
    realizationCriteria: [
      'Aération constante du carré sans attroupement autour du porteur.',
      'Précision des passes à deux mains.'
    ],
    successCriteria: [
      'Valider 3 séries de 8 passes en 5 minutes.',
      'Moins de 2 interceptions par perte de vigilance.'
    ],
    differentiation: {
      beginner: '6 contre 4.',
      intermediate: '6 contre 6 avec touche à deux mains sur le porteur (doit passer en 2s).',
      advanced: 'Obligation de franchir la ligne médiane tous les 3 échanges.'
    },
    commonErrors: [
      { error: 'Passer sans réfléchir en créant un en-avant.', remediation: 'Conserver un sens d’attaque clair (toujours vers la même ligne d’en-but).' },
      { error: 'Rester caché derrière un adversaire.', remediation: 'Bouger dès que la passe précédente est déclenchée.' }
    ],
    evaluationAndSafety: 'Aucun contact brutal ; jeu basé sur l’esquive et la passe.',
    diagram: {
      court: 'rugby',
      caption: 'Conservation 6c6 en carré 22×22m (passes arrière exclusivement)',
      zones: [
        { x: 100, y: 26, w: 200, h: 148, label: 'Zone Conservation', tone: 'emerald' }
      ],
      actors: [
        { x: 135, y: 65, role: 'passer', label: 'A1' },
        { x: 122, y: 135, role: 'attacker', label: 'A2' },
        { x: 195, y: 55, role: 'attacker', label: 'A3' },
        { x: 245, y: 145, role: 'attacker', label: 'A4' },
        { x: 165, y: 98, role: 'defender', label: 'D1' },
        { x: 215, y: 112, role: 'defender', label: 'D2' }
      ],
      arrows: [
        { x1: 135, y1: 72, x2: 124, y2: 128, type: 'pass' },
        { x1: 130, y1: 135, x2: 238, y2: 144, type: 'pass' }
      ]
    }
  },
  {
    id: 'rg-19',
    chapterId: 'rugby',
    number: 19,
    theme: 'Jeu déployé & Conservation',
    title: 'Lancement de jeu sur remise en touche / pénalité jouée vite',
    objective: 'S’organiser collectivement dès la remise en jeu pour prendre la défense de vitesse.',
    goal: 'Construire une attaque coordonnée à partir d’un arrêt de jeu.',
    executionAndConditions:
      'Terrain de 40 × 25 m avec deux équipes de 6 joueurs (1 ballon). À chaque sortie en touche, un lanceur joue vite avec un coéquipier à 3 m ou lance en ligne courte vers deux sauteurs/réceptionneurs (sans soulever) qui déclenchent immédiatement l’attaque déployée.',
    instructions: [
      'Sur touche : deux réceptionneurs en ligne à 5 m ; lancement rapide vers le joueur libre.',
      'Sur pénalité : taper légèrement du pied en main, puis lancer les soutiens dans l’intervalle.'
    ],
    variables: {
      simplify: 'Remise en jeu par passe simple à deux mains sans touche formelle.',
      complexify: 'Touche réglementaire à 3 joueurs avec défense alignée à 5 m.'
    },
    realizationCriteria: [
      'Rapidité de mise en place collective (< 4 secondes).',
      'Liaison directe entre le réceptionneur de touche et l’ouverture.'
    ],
    successCriteria: [
      'Au moins 4 remises en jeu sur 5 conservées par l’équipe lanceuse.',
      'Gain de terrain systématique dès la première passe.'
    ],
    differentiation: {
      beginner: 'Touche jouée rapidement au sol vers le partenaire le plus proche.',
      intermediate: 'Lancer à deux mains en zone 1 ou zone 2.',
      advanced: 'Combinaison codée dès la touche (fermé / large / redoublement).'
    },
    commonErrors: [
      { error: 'Lancer trop long ou pas droit.', remediation: 'Viser le partenaire avant à 5 m avec trajectoire tendue.' },
      { error: 'Rester immobile après la touche.', remediation: 'Annonce sonore immédiate « Jeu ! » pour déclencher la ligne.' }
    ],
    evaluationAndSafety: 'Aucun soulevé en l’air (sécurité scolaire) ; saut simple ou réception au sol.',
    diagram: {
      court: 'rugby',
      caption: 'Lancement rapide après touche vers la ligne des trois-quarts',
      actors: [
        { x: 165, y: 180, role: 'passer', label: 'L' },
        { x: 165, y: 145, role: 'attacker', label: 'T1' },
        { x: 145, y: 125, role: 'passer', label: 'DM' },
        { x: 120, y: 90, role: 'attacker', label: 'A2' },
        { x: 100, y: 50, role: 'attacker', label: 'A3' },
        { x: 215, y: 120, role: 'defender', label: 'D1' },
        { x: 215, y: 65, role: 'defender', label: 'D2' }
      ],
      arrows: [
        { x1: 165, y1: 174, x2: 165, y2: 152, type: 'pass' },
        { x1: 162, y1: 140, x2: 148, y2: 128, type: 'pass' },
        { x1: 142, y1: 118, x2: 122, y2: 94, type: 'pass' },
        { x1: 116, y1: 84, x2: 102, y2: 56, type: 'pass' },
        { x1: 100, y1: 50, x2: 344, y2: 45, type: 'run' }
      ]
    }
  },
  {
    id: 'rg-20',
    chapterId: 'rugby',
    number: 20,
    theme: 'Jeu déployé & Conservation',
    title: 'Tournoi final de référence 7 contre 7 Rugby Tag',
    objective: 'Mobiliser toutes les compétences (passe arrière, soutien, évitement, défense alignée) en match officiel.',
    goal: 'Gérer un match complet avec arbitrage autonome et efficacité collective.',
    executionAndConditions:
      'Terrain de 45 × 25 m avec en-buts de 5 m opposant 2 équipes de 7 joueurs (1 ballon) et 1 équipe d’arbitres/observateurs (1 arbitre central, 2 juges de touche, observateurs sur grille). Matchs de 8 minutes en 5 tags maximum avant changement de camp, application stricte des en-avants et hors-jeux.',
    instructions: [
      'Avancer droit, passer avant d’être arrêté, soutenir derrière le porteur.',
      'En défense, monter en rideau et se replacer derrière la ligne du tag.'
    ],
    variables: {
      simplify: '6 tags accordés et essai à 1 pt universel.',
      complexify: 'Essai en coin = 2 pts, essai axial = 1 pt pour encourager le jeu déployé.'
    },
    realizationCriteria: [
      'Respect constant de la règle de passe en arrière et du non-contact.',
      'Continuité et fluidité des actions.'
    ],
    successCriteria: [
      'Match fluide avec moins de 3 en-avants par mi-temps.',
      'Observation complète sur la grille 1 ligne.'
    ],
    differentiation: {
      beginner: '5 contre 5 sur terrain 35×20m.',
      intermediate: '7 contre 7 scolaire rugby tag.',
      advanced: 'Gestion tactique autonome des remplacements et choix de jeu.'
    },
    commonErrors: [
      { error: 'Contestation des tags ou hors-jeux.', remediation: 'Seul l’arbitre central siffle ; respect immédiat de sa décision.' },
      { error: 'Fatigue entraînant des passes négligées.', remediation: 'Rotations fluides toutes les 4 minutes.' }
    ],
    evaluationAndSafety: 'Évaluation sur grille 1 ligne (Passe / Tag sans contact / Soutien / Continuité) ; sécurité maximale sans choc.',
    diagram: {
      court: 'rugby',
      caption: 'Situation de référence 7c7 Rugby Tag : déploiement et défense alignée',
      actors: [
        { x: 145, y: 100, role: 'passer', label: 'A1' },
        { x: 130, y: 60, role: 'attacker', label: 'A2' },
        { x: 112, y: 30, role: 'attacker', label: 'A3' },
        { x: 130, y: 140, role: 'attacker', label: 'A4' },
        { x: 112, y: 170, role: 'attacker', label: 'A5' },
        { x: 225, y: 40, role: 'defender', label: 'D1' },
        { x: 225, y: 80, role: 'defender', label: 'D2' },
        { x: 225, y: 120, role: 'defender', label: 'D3' },
        { x: 225, y: 160, role: 'defender', label: 'D4' }
      ],
      arrows: [
        { x1: 140, y1: 94, x2: 132, y2: 66, type: 'pass' },
        { x1: 126, y1: 56, x2: 114, y2: 36, type: 'pass' },
        { x1: 112, y1: 30, x2: 344, y2: 26, type: 'run' }
      ]
    }
  }
];

export const BADMINTON_SITUATIONS: SituationSheet[] = [
  {
    id: 'bd-01',
    chapterId: 'badminton',
    number: 1,
    theme: 'Service & Retour',
    title: 'Service court de revers ciblé sur ligne de service',
    objective: 'Maîtriser le service court rasant au-dessus du filet en prise revers pour neutraliser l’adversaire.',
    goal: 'Placer 8 services sur 10 dans le tapis cible juste derrière la ligne de service court.',
    executionAndConditions:
      'Quatre terrains réglementaires (13,40 × 5,18 m utiles en simple, ou 6,10 m en largeur totale de double), 2 joueurs et 5 volants par terrain ; 1 tapis ou cerceau posé en coin avant-intérieur du carré de service opposé. Le serveur en position pied droit devant (droitier) effectue 10 services de revers en visant la zone cible puis inverse avec le partenaire.',
    instructions: [
      'Tenir la raquette en prise revers (pouce sur le plat du manche), volant présenté par la jupe avec frappe entièrement sous la hauteur réglementaire BWF de 1,15 m depuis le sol (repère côtes flottantes en initiation).',
      'Pousser doucement avec le pouce et l’avant-bras pour que le volant frôle la bande du filet.'
    ],
    variables: {
      simplify: 'Cible élargie à tout le tiers avant du carré de service sans contrainte diagonale.',
      complexify: 'Placer un partenaire en réception qui attaque tout service dépassant 30 cm au-dessus du filet.'
    },
    realizationCriteria: [
      'Point d’impact strictement sous la hauteur réglementaire (≤ 1,15 m depuis le sol), tête de raquette orientée vers le bas.',
      'Trajectoire rasante atteignant son sommet avant ou au-dessus du filet.'
    ],
    successCriteria: [
      '8 services réglementaires sur 10 dans le carré diagonal (couloirs latéraux de double exclus en simple).',
      'Au moins 5 sur 10 dans la zone cible courte.'
    ],
    differentiation: {
      beginner: 'Service coup droit simple en poussée douce sous la taille.',
      intermediate: 'Service court de revers sur cible fixe sous 1,15 m.',
      advanced: 'Alternance secrète entre service court rasant et flick-serve (service long rapide en simple 5,18 m).'
    },
    commonErrors: [
      { error: 'Volant qui monte trop haut en cloche (facile à attaquer).', remediation: 'Tendre une ficelle à 30 cm au-dessus du filet et exiger de passer en dessous.' },
      { error: 'Frappe au-dessus de la limite réglementaire (1,15 m / côtes).', remediation: 'Tenir le volant bas devant le bassin avant le lâcher avec contrôle visuel du partenaire.' }
    ],
    evaluationAndSafety: 'Attention au geste ample avec raquette près du visage du receveur ; un seul serveur actif par demi-terrain.',
    diagram: {
      court: 'badminton',
      caption: 'Précision du service court de revers en diagonale sur cible ligne avant',
      actors: [
        { x: 145, y: 120, role: 'attacker', label: 'S1' },
        { x: 262, y: 65, role: 'target', label: 'C1' },
        { x: 145, y: 80, role: 'attacker', label: 'S2' },
        { x: 262, y: 135, role: 'target', label: 'C2' }
      ],
      arrows: [
        { x1: 152, y1: 116, x2: 256, y2: 68, type: 'shot' },
        { x1: 152, y1: 84, x2: 256, y2: 132, type: 'shot' }
      ]
    }
  },
  {
    id: 'bd-02',
    chapterId: 'badminton',
    number: 2,
    theme: 'Service & Retour',
    title: 'Service long haut en coup droit vers le fond de court',
    objective: 'Repousser l’adversaire jusque sur sa ligne de fond par un service long et haut en cloche.',
    goal: 'Faire retomber 7 volants sur 10 dans le couloir de fond de simple (dernier mètre).',
    executionAndConditions:
      'Quatre terrains avec 2 joueurs et 6 volants par terrain ; une zone cible de 1 m de profondeur est délimitée au fond du carré diagonal par des lattes. Le serveur frappe en coup droit ample (rotation hanches-épaule-poignet) et cherche une trajectoire verticale retombant près de la ligne de fond.',
    instructions: [
      'Pied gauche en avant (droitier), poids transféré d’arrière en avant lors de la frappe.',
      'Laisser tomber le volant devant soi et fouetter loin vers le haut et l’avant.'
    ],
    variables: {
      simplify: 'Autoriser à se rapprocher d’un mètre de la ligne de service.',
      complexify: 'Service long face à un receveur qui tente de frapper avant que le volant ne descende.'
    },
    realizationCriteria: [
      'Trajectoire haute en cloche obligeant le volant à retomber presque à la verticale.',
      'Fin du geste raquette haute au-dessus de l’épaule opposée.'
    ],
    successCriteria: [
      '7 services sur 10 retombant dans la zone cible du fond.',
      'Zéro faute de pied ou de hauteur de raquette.'
    ],
    differentiation: {
      beginner: 'Service dans le dernier tiers du terrain.',
      intermediate: 'Service long haut dans le dernier mètre réglementaire.',
      advanced: 'Service haut dirigé vers le coin revers du receveur.'
    },
    commonErrors: [
      { error: 'Trajectoire tendue trop basse (interceptée à mi-court).', remediation: 'Chercher à toucher virtuellement le plafond du gymnase.' },
      { error: 'Frapper avec le bras raide sans fouetté du poignet.', remediation: 'Relâcher la prise puis accélérer au moment de l’impact.' }
    ],
    evaluationAndSafety: 'Vérifier l’espace libre derrière soi avant d’armer la raquette en amplitude.',
    diagram: {
      court: 'badminton',
      caption: 'Service long haut de coup droit visant la bande de fond de court en diagonale',
      zones: [
        { x: 326, y: 34, w: 42, h: 66, label: 'Zone fond', tone: 'blue' }
      ],
      actors: [
        { x: 132, y: 125, role: 'attacker', label: 'S' },
        { x: 335, y: 66, role: 'target', label: 'Fond' }
      ],
      arrows: [
        { x1: 140, y1: 122, x2: 330, y2: 68, type: 'shot' }
      ]
    }
  },
  {
    id: 'bd-03',
    chapterId: 'badminton',
    number: 3,
    theme: 'Service & Retour',
    title: 'Retour agressif de service court (Attaque rapide au filet)',
    objective: 'Prendre le volant très haut et tôt dès la ligne de service court pour prendre l’initiative de l’échange.',
    goal: 'Attaquer au filet ou pousser vite au fond sur 4 services courts sur 5.',
    executionAndConditions:
      'Terrains de simple opposant 1 serveur (enchaînant 6 services courts/longs variés) et 1 receveur placé près de la ligne avant en fente prête (4 volants). Le receveur doit lire le service dès la sortie de raquette et avancer vite vers le filet pour bloquer ou pousser dans un espace libre.',
    instructions: [
      'Receveur : raquette haute devant le visage, genoux fléchis, talon arrière décollé.',
      'Dès que le volant part court, se fendre vers l’avant et frapper au sommet de la trajectoire.'
    ],
    variables: {
      simplify: 'Serveur annonce uniquement des services courts.',
      complexify: 'Serveur alterne service court et service long pour piéger l’anticipation.'
    },
    realizationCriteria: [
      'Fente avant équilibrée jambe droite devant (droitier) sans toucher le filet.',
      'Tampon sec ou poussée rapide dans les couloirs arrière.'
    ],
    successCriteria: [
      'Prise de volant au-dessus du niveau de la bande blanche sur services courts.',
      'Réussite de retour sur services longs sans être débordé.'
    ],
    differentiation: {
      beginner: 'Retour en contre-amorti simple au filet.',
      intermediate: 'Choix tactique : poussée tendue vers les coins fond ou attaque rapide au filet.',
      advanced: 'Lancement complet de l’échange jusqu’à la fin du point.'
    },
    commonErrors: [
      { error: 'Attendre avec la raquette basse le long de la cuisse.', remediation: 'Garder la raquette levée à hauteur des yeux au moment du service.' },
      { error: 'Se jeter en avant et se faire surprendre par un service long.', remediation: 'Conserver un appui prêt à pousser vers l’arrière.' }
    ],
    evaluationAndSafety: 'Ne jamais frapper en direction du visage du serveur à bout portant ; viser les côtés.',
    diagram: {
      court: 'badminton',
      caption: 'Prise d’initiative immédiate en retour de service court ou long',
      actors: [
        { x: 135, y: 120, role: 'passer', label: 'S' },
        { x: 265, y: 78, role: 'attacker', label: 'R' },
        { x: 350, y: 45, role: 'target', label: 'Fond' },
        { x: 225, y: 50, role: 'target', label: 'Filet' }
      ],
      arrows: [
        { x1: 142, y1: 116, x2: 245, y2: 78, type: 'pass' },
        { x1: 265, y1: 78, x2: 245, y2: 78, type: 'run' },
        { x1: 245, y1: 78, x2: 344, y2: 48, type: 'shot' }
      ]
    }
  },
  {
    id: 'bd-04',
    chapterId: 'badminton',
    number: 4,
    theme: 'Service & Retour',
    title: 'Match à thème « Début de point en 3 frappes »',
    objective: 'Gagner la bataille tactique des trois premières frappes (Service → Retour → 3e frappe).',
    goal: 'Construire un avantage dès le service et son retour pour conclure ou dominer l’échange.',
    executionAndConditions:
      'Tous les terrains en simples 1 contre 1 (ou tournante à 3 par terrain avec 1 arbitre-observateur) avec 2 volants par terrain. Si un joueur gagne l’échange avant ou sur la 3e frappe grâce à un service précis ou un retour agressif, il marque 2 points au lieu d’1.',
    instructions: [
      'Serveur : observer le placement du receveur (trop près du filet → service long ; trop reculé → service court).',
      'Receveur : ne pas relever mollement au centre, chercher les 4 coins.'
    ],
    variables: {
      simplify: 'Services uniquement courts avec jeu normal ensuite.',
      complexify: 'Matchs courts en 11 points avec obligation d’alterner service court et long.'
    },
    realizationCriteria: [
      'Lecture claire du placement adverse avant de servir.',
      'Replacement immédiat au centre après chaque retour.'
    ],
    successCriteria: [
      'Moins de 2 fautes de service sur un set de 11 points.',
      'Variation efficace des mises en jeu.'
    ],
    differentiation: {
      beginner: 'Service libre réglementaire.',
      intermediate: 'Bonus 2 pts sur domination des 3 premières frappes.',
      advanced: 'Application stricte des règles BWF (paires/impaires).'
    },
    commonErrors: [
      { error: 'Servir toujours au même endroit mécaniquement.', remediation: 'Changer de zone dès que l’adversaire anticipe.' },
      { error: 'Oublier la diagonale réglementaire.', remediation: 'Vérification systématique par l’arbitre élève avant le service.' }
    ],
    evaluationAndSafety: 'Respect des lignes de simple (couloirs latéraux out) ; rotation toutes les 4 minutes.',
    diagram: {
      court: 'badminton',
      caption: 'Duel tactique service ↔ retour ↔ 3e frappe en simple avec arbitre',
      actors: [
        { x: 132, y: 125, role: 'attacker', label: 'A' },
        { x: 280, y: 70, role: 'defender', label: 'B' },
        { x: 200, y: 184, role: 'coach', label: 'Arb' }
      ],
      arrows: [
        { x1: 140, y1: 120, x2: 262, y2: 72, type: 'pass' },
        { x1: 262, y1: 72, x2: 72, y2: 152, type: 'shot' },
        { x1: 72, y1: 152, x2: 335, y2: 48, type: 'shot' }
      ]
    }
  },
  {
    id: 'bd-05',
    chapterId: 'badminton',
    number: 5,
    theme: 'Service & Retour',
    title: 'Défi de double en service-retour et formation attaque/défense',
    objective: 'Gérer la coordination à deux partenaires lors du service et de l’entrée dans l’échange.',
    goal: 'Enchaîner service court du joueur avant et prise d’attaque du partenaire arrière.',
    executionAndConditions:
      'Terrains complets de double (13,40 × 6,10 m toute largeur utilisée), 4 joueurs par terrain (2 vs 2) et 2 volants. Chaque paire joue des manches de 11 points en double : le serveur sert court puis couvre le filet tandis que son partenaire arrière attaque tout renvoi haut adverse.',
    instructions: [
      'En double, privilégier le service court de revers pour garder l’attaque.',
      'Le partenaire du serveur se place juste derrière lui au centre prêt à attaquer.'
    ],
    variables: {
      simplify: 'Droit au service libre en deux essais.',
      complexify: 'Le serveur reste fixé dans les 2 m avant pendant 2 frappes pour travailler le partage avant/arrière.'
    },
    realizationCriteria: [
      'Positionnement avant-arrière de la paire qui attaque, côte à côte de celle qui défend.',
      'Annonce claire des volants au milieu.'
    ],
    successCriteria: [
      'Zéro collision de raquette entre partenaires.',
      'Organisation claire selon la trajectoire montante ou descendante.'
    ],
    differentiation: {
      beginner: 'Partage simple terrain gauche / terrain droit.',
      intermediate: 'Transition avant/arrière à l’attaque, côte à côte en défense.',
      advanced: 'Rotations fluides pendant des échanges complets.'
    },
    commonErrors: [
      { error: 'Relever systématiquement les services en cloche haute.', remediation: 'Encourager les drives plats ou amortis courts au filet.' },
      { error: 'Deux joueurs reculent sur le même volant.', remediation: 'Annoncer « J’ai ! » dès que le volant monte.' }
    ],
    evaluationAndSafety: 'Sécurité raquette primordiale : pas de grand geste latéral près du partenaire.',
    diagram: {
      court: 'badminton',
      caption: 'Organisation en double : formation avant-arrière au service vs défense côte à côte',
      actors: [
        { x: 145, y: 120, role: 'passer', label: 'A1' },
        { x: 85, y: 100, role: 'attacker', label: 'A2' },
        { x: 270, y: 65, role: 'defender', label: 'B1' },
        { x: 295, y: 135, role: 'defender', label: 'B2' }
      ],
      arrows: [
        { x1: 152, y1: 118, x2: 262, y2: 70, type: 'pass' },
        { x1: 262, y1: 70, x2: 96, y2: 50, type: 'shot' },
        { x1: 85, y1: 100, x2: 96, y2: 50, type: 'run' }
      ]
    }
  },
  {
    id: 'bd-06',
    chapterId: 'badminton',
    number: 6,
    theme: 'Dégagement & Longueur',
    title: 'Dégagement haut fond-à-fond en coopération',
    objective: 'Acquérir la rotation d’épaule, l’extension du bras et le fouetté du poignet pour envoyer le volant jusqu’au fond.',
    goal: 'Maintenir une série de 16 dégagements consécutifs retombant derrière la ligne des 2 derniers mètres.',
    executionAndConditions:
      'Quatre terrains utilisés en couloirs longs (deux paires en parallèle par terrain soit 16 élèves actifs simultanément), 1 volant par paire. Les deux partenaires se placent derrière leur ligne de service long et s’échangent uniquement des dégagements hauts en cloche visant le dernier mètre adverse.',
    instructions: [
      'Se placer de profil sous le volant, main libre pointant le volant avant de frapper.',
      'Frapper au point le plus haut avec rotation complète hanche-épaule-coude-poignet.'
    ],
    variables: {
      simplify: 'Distance réduite au milieu de terrain puis recul progressif.',
      complexify: 'Imposer de revenir toucher un plot central entre chaque dégagement.'
    },
    realizationCriteria: [
      'Prise de volant haute bras presque tendu devant l’épaule.',
      'Volant retombant verticalement dans le dernier tiers du terrain.'
    ],
    successCriteria: [
      'Série de 16 échanges sans faute ni frappe courte.',
      'Trajectoire dépassant largement la hauteur du filet (plus de 4 m).'
    ],
    differentiation: {
      beginner: 'Frappe de mi-court à mi-court.',
      intermediate: 'Dégagement fond-à-fond en couloir.',
      advanced: 'Dégagement offensif tendu (bas et rapide) pour surprendre le replacement.'
    },
    commonErrors: [
      { error: 'Frapper face au filet sans armer ni tourner les épaules.', remediation: 'Exiger la position de profil (« arme ton arc ») avant la frappe.' },
      { error: 'Volant pris trop bas ou derrière la tête.', remediation: 'Reculer d’un pas chassé plus tôt pour garder le volant devant soi.' }
    ],
    evaluationAndSafety: 'Rester strictement dans son demi-couloir ; attention à ne pas croiser les volants.',
    diagram: {
      court: 'badminton',
      caption: 'Échanges coopératifs fond-à-fond en deux couloirs parallèles par terrain',
      actors: [
        { x: 56, y: 60, role: 'attacker', label: 'A1' },
        { x: 344, y: 60, role: 'passer', label: 'B1' },
        { x: 56, y: 140, role: 'attacker', label: 'A2' },
        { x: 344, y: 140, role: 'passer', label: 'B2' }
      ],
      arrows: [
        { x1: 64, y1: 60, x2: 336, y2: 60, type: 'pass' },
        { x1: 336, y1: 140, x2: 64, y2: 140, type: 'pass' }
      ]
    }
  },
  {
    id: 'bd-07',
    chapterId: 'badminton',
    number: 7,
    theme: 'Dégagement & Longueur',
    title: 'Déplacement en pas chassés + ciseaux en fond de court',
    objective: 'Reculer vite vers le fond pour frapper un dégagement puis revenir vers l’avant grâce au ciseau de jambes.',
    goal: 'Enchaîner recul équilibré, frappe haute et reprise d’appui vers le centre.',
    executionAndConditions:
      'Terrains avec 1 lanceur/pourvoyeur près du filet (avec 6 volants) et 1 joueur actif au centre du camp opposé. Le lanceur envoie haut au fond coup droit puis au fond revers ; le joueur recule en pas chassés, effectue une rotation ciseau en frappant un dégagement long et revient au centre.',
    instructions: [
      'Reculer de profil en pas chassés (jamais à reculons de face).',
      'Au moment de la frappe, inverser les jambes en l’air (ciseau) pour être déjà tourné vers l’avant à la réception.'
    ],
    variables: {
      simplify: 'Lancers annoncés uniquement côté coup droit.',
      complexify: 'Enchaînement aléatoire fond gauche / fond droit sur 8 volants rapides.'
    },
    realizationCriteria: [
      'Fluidité du ciseau permettant le retour sans temps mort.',
      'Qualité du dégagement maintenue malgré le déplacement.'
    ],
    successCriteria: [
      'Revenir au centre avant que le lanceur n’envoie le volant suivant.',
      '6 dégagements sur 8 atteignant le dernier mètre adverse.'
    ],
    differentiation: {
      beginner: 'Recul simple sans ciseau obligatoire.',
      intermediate: 'Pas chassés + ciseau + dégagement haut.',
      advanced: 'Enchaîner fond droit puis contrepied fond revers.'
    },
    commonErrors: [
      { error: 'Courir à reculons dos au sol (risque de chute).', remediation: 'Pivoter immédiatement de profil dès le départ du volant.' },
      { error: 'Rester bloqué au fond après la frappe.', remediation: 'La jambe arrière du ciseau pousse directement vers le T central.' }
    ],
    evaluationAndSafety: 'Vérifier que le sol est sec et sans volant traînant sous les pieds lors du recul.',
    diagram: {
      court: 'badminton',
      caption: 'Déplacement fond droit / fond revers depuis le centre avec retour dynamique',
      actors: [
        { x: 184, y: 100, role: 'coach', label: 'L' },
        { x: 270, y: 100, role: 'attacker', label: 'J' },
        { x: 344, y: 45, role: 'cone', label: 'Fond D' },
        { x: 344, y: 155, role: 'cone', label: 'Fond G' }
      ],
      arrows: [
        { x1: 192, y1: 96, x2: 336, y2: 48, type: 'pass' },
        { x1: 274, y1: 94, x2: 336, y2: 48, type: 'run' },
        { x1: 336, y1: 50, x2: 64, y2: 100, type: 'shot' }
      ]
    }
  },
  {
    id: 'bd-08',
    chapterId: 'badminton',
    number: 8,
    theme: 'Dégagement & Longueur',
    title: 'Match « Lignes de fond » : interdit de jouer court',
    objective: 'Repousser l’adversaire et tester sa patience tactique sur le jeu long fond-à-fond.',
    goal: 'Gagner le point en débordant l’adversaire sur les deux coins du fond de court.',
    executionAndConditions:
      'Quatre terrains en simples 1 contre 1 avec zone interdite devant la ligne de service court (toute frappe tombant avant les 3 m du filet adverse est faute), 2 volants par terrain. Les joueurs s’affrontent en 11 points uniquement par dégagements et attaques tendues vers le fond.',
    instructions: [
      'Alterner dégagement croisé et dégagement long de ligne pour faire courir l’adversaire d’un coin à l’autre.',
      'Revenir systématiquement sur le T central après chaque coup.'
    ],
    variables: {
      simplify: 'Zone interdite limitée à 1,5 m du filet.',
      complexify: 'Ajouter l’obligation de viser l’un des 4 coins (toute balle au centre donne 1 pt bonus à l’adversaire).'
    },
    realizationCriteria: [
      'Profondeur constante des trajectoires au-delà de la ligne des deux tiers.',
      'Utilisation fréquente du dégagement offensif tendu pour prendre de vitesse.'
    ],
    successCriteria: [
      'Moins de 2 fautes dans la zone avant sur un set.',
      'Construction claire par écartement gauche-droite.'
    ],
    differentiation: {
      beginner: 'Jeu long libre sur toute la largeur.',
      intermediate: 'Simple avec zone avant exclue.',
      advanced: 'Jeu long avec obligation d’attaquer en smash ou dégagement tendu dès qu’une balle est courte.'
    },
    commonErrors: [
      { error: 'Renvoyer systématiquement sur l’adversaire dans l’axe.', remediation: 'Compter double tout point gagné sur diagonale vers le coin opposé.' },
      { error: 'Dégagements trop courts qui retombent à mi-terrain.', remediation: 'Accélérer la rotation de l’avant-bras au moment du contact.' }
    ],
    evaluationAndSafety: 'Arbitre élève gérant les fautes de zone courte et le score.',
    diagram: {
      court: 'badminton',
      caption: 'Duel simple 1c1 fond-à-fond : zone avant neutralisée pour travailler la longueur',
      zones: [
        { x: 148, y: 18, w: 104, h: 164, label: 'Zone interdite', tone: 'rose' }
      ],
      actors: [
        { x: 75, y: 100, role: 'attacker', label: 'A' },
        { x: 325, y: 100, role: 'defender', label: 'B' }
      ],
      arrows: [
        { x1: 82, y1: 96, x2: 336, y2: 45, type: 'shot' },
        { x1: 336, y1: 45, x2: 64, y2: 155, type: 'shot' }
      ]
    }
  },
  {
    id: 'bd-09',
    chapterId: 'badminton',
    number: 9,
    theme: 'Dégagement & Longueur',
    title: 'Défense haute sous pression (Sauver et repousser)',
    objective: 'Transformer une attaque adverse puissante en un dégagement haut de survie qui donne le temps de se replacer.',
    goal: 'Relever 6 smashs ou attaques tendues sur 8 jusque dans le tiers arrière adverse.',
    executionAndConditions:
      'Terrains en binômes ou trios avec 1 attaquant posté à mi-court (6 volants) et 1 défenseur bas en ligne médiane défensive. L’attaquant enchaîne des frappes descendantes contrôlées à gauche ou à droite du corps ; le défenseur en prise revers relève loin au fond pour casser le rythme.',
    instructions: [
      'Position basse fléchie, raquette devant le ventre en prise revers universelle (couvre tout le corps).',
      'Effectuer un geste compact de bas en haut avec un coup de poignet sec pour envoyer loin derrière l’attaquant.'
    ],
    variables: {
      simplify: 'Frappes descendantes modérées en rythme régulier.',
      complexify: 'L’attaquant choisit librement gauche, droite ou corps puis suit son attaque.'
    },
    realizationCriteria: [
      'Absence de grand geste arrière (armé court devant soi).',
      'Hauteur et profondeur du dégagement défensif.'
    ],
    successCriteria: [
      'Renvoyer 6 balles sur 8 au-delà de la ligne de service court adverse.',
      'Aucune rotation de dos par appréhension.'
    ],
    differentiation: {
      beginner: 'Défense basse par renvoi simple au filet.',
      intermediate: 'Relance haute profonde en prise revers.',
      advanced: 'Alternance défense haute longue et contre-amorti croisé au filet.'
    },
    commonErrors: [
      { error: 'Geste ample qui arrive toujours en retard sur balle rapide.', remediation: 'Limiter le recul de la raquette au niveau du buste.' },
      { error: 'Renvoyer bas sur le filet (donne un smash facile).', remediation: 'Orienter la face du tamis vers le haut et suivre vers le plafond.' }
    ],
    evaluationAndSafety: 'L’attaquant adapte sa puissance au niveau de son binôme ; interdiction de viser le visage.',
    diagram: {
      court: 'badminton',
      caption: 'Défense basse compacte face aux attaques descendantes et relance longue au fond',
      actors: [
        { x: 145, y: 100, role: 'coach', label: 'AT' },
        { x: 295, y: 100, role: 'attacker', label: 'DEF' }
      ],
      arrows: [
        { x1: 152, y1: 100, x2: 288, y2: 120, type: 'shot' },
        { x1: 288, y1: 120, x2: 56, y2: 55, type: 'pass' }
      ]
    }
  },
  {
    id: 'bd-10',
    chapterId: 'badminton',
    number: 10,
    theme: 'Dégagement & Longueur',
    title: 'Revers haut de dégagement en fond de court',
    objective: 'Gérer une balle en retard sur son côté revers en dégageant loin malgré le placement dos au filet.',
    goal: 'Sortir d’une situation défensive côté revers sans offrir de balle courte au centre.',
    executionAndConditions:
      'Terrains en binômes avec 1 lanceur en zone avant qui envoie en lob sur le coin revers du partenaire (5 volants par série). Le défenseur se déplace en fente vers le coin arrière gauche, tourne le dos au filet en prise revers (pouce sur le biseau), frappe vers le haut et revient vite au centre.',
    instructions: [
      'Poser le pied côté raquette (pied droit pour droitier) loin derrière vers le coin, dos partiellement tourné.',
      'Mener le coude vers le haut puis fouetter fermement du poignet avec le pouce en appui.'
    ],
    variables: {
      simplify: 'Frapper côté coup droit en contournant (round-the-head) si le temps le permet.',
      complexify: 'Alterner un envoi au coin revers (dégagement revers) et un amorti au filet.'
    },
    realizationCriteria: [
      'Prise revers modifiée permettant d’ouvrir le tamis vers le haut.',
      'Reprise d’équilibre rapide après la frappe pour revenir au T.'
    ],
    successCriteria: [
      'Franchir le filet et dépasser la ligne de service court 4 fois sur 5.',
      'Zéro torsion excessive du poignet.'
    ],
    differentiation: {
      beginner: 'Droit d’amortir court côté revers en sécurité.',
      intermediate: 'Dégagement revers au-delà du milieu de court adverse.',
      advanced: 'Dégagement revers long ligne ou croisé jusqu’au fond.'
    },
    commonErrors: [
      { error: 'Garder la prise coup droit (poignée poêle à frire) en revers.', remediation: 'Tourner d’un quart de tour pour placer le pouce sur le plat large du manche.' },
      { error: 'S’arrêter au fond après le coup.', remediation: 'Pousser sur la jambe avant/d’appui dès la frappe pour revenir au centre.' }
    ],
    evaluationAndSafety: 'Échauffement attentif de l’épaule et du poignet avant les répétitions revers.',
    diagram: {
      court: 'badminton',
      caption: 'Défense du coin revers en fond de court avec dégagement de sortie',
      actors: [
        { x: 180, y: 100, role: 'coach', label: 'L' },
        { x: 280, y: 100, role: 'attacker', label: 'J' },
        { x: 348, y: 155, role: 'cone', label: 'Coin R' }
      ],
      arrows: [
        { x1: 186, y1: 104, x2: 340, y2: 150, type: 'pass' },
        { x1: 284, y1: 106, x2: 342, y2: 150, type: 'run' },
        { x1: 342, y1: 150, x2: 72, y2: 140, type: 'shot' }
      ]
    }
  },
  {
    id: 'bd-11',
    chapterId: 'badminton',
    number: 11,
    theme: 'Amorti & Jeu au filet',
    title: 'Amorti depuis le fond de court (Drop shot)',
    objective: 'Masquer l’intention avec un armé de dégagement et décélérer au contact pour poser le volant juste derrière le filet.',
    goal: 'Faire retomber le volant dans la zone avant des 2 mètres après une préparation identique au dégagement.',
    executionAndConditions:
      'Terrains en binômes avec 1 pourvoyeur qui envoie des dégagements hauts et 1 attaquant au fond (5 volants par série). L’attaquant recule, arme comme pour un dégagement mais amortit la vitesse pour poser le volant dans deux tapis placés devant le filet adverse.',
    instructions: [
      'Conserver exactement la même préparation haute (bras et épaule) que pour un dégagement.',
      'Décélérer le poignet au dernier moment pour couper/effleurer le bouchon vers le bas près de la bande.'
    ],
    variables: {
      simplify: 'Frappe d’amorti sans replacement au centre entre les coups.',
      complexify: 'Alterner sur commande visuelle un dégagement long puis un amorti court.'
    },
    realizationCriteria: [
      'Trajectoire rasante descendant immédiatement après la bande blanche.',
      'Prise de volant devant soi en hauteur.'
    ],
    successCriteria: [
      '7 amortis sur 10 franchissent le filet et retombent avant la ligne de service court.',
      'Impossibilité pour l’observateur de deviner le coup avant l’impact.'
    ],
    differentiation: {
      beginner: 'Amorti lent en cloche douce depuis mi-terrain.',
      intermediate: 'Amorti droit et croisé depuis le fond.',
      advanced: 'Amorti coupé rapide (slice) plongeant vite derrière le filet.'
    },
    commonErrors: [
      { error: 'Volant qui retombe trop loin au milieu du terrain (offrant une attaque).', remediation: 'Placer une corde à 30 cm au-dessus du filet et viser juste derrière la bande.' },
      { error: 'Téléphoner l’amorti en abaissant le coude.', remediation: 'Exiger la vitesse d’armé identique jusqu’à 20 cm du volant.' }
    ],
    evaluationAndSafety: 'Contrôle des déplacements vers l’avant ; éviter de glisser sur un volant tombé au filet.',
    diagram: {
      court: 'badminton',
      caption: 'Amorti depuis le fond de court visant les 2 zones devant le filet',
      zones: [
        { x: 202, y: 34, w: 48, h: 132, label: 'Zone Amorti', tone: 'amber' }
      ],
      actors: [
        { x: 265, y: 100, role: 'coach', label: 'P' },
        { x: 64, y: 55, role: 'attacker', label: 'A' },
        { x: 225, y: 50, role: 'target', label: 'C1' },
        { x: 225, y: 150, role: 'target', label: 'C2' }
      ],
      arrows: [
        { x1: 258, y1: 96, x2: 72, y2: 58, type: 'pass' },
        { x1: 72, y1: 58, x2: 220, y2: 52, type: 'shot' },
        { x1: 72, y1: 58, x2: 220, y2: 148, type: 'shot' }
      ]
    }
  },
  {
    id: 'bd-12',
    chapterId: 'badminton',
    number: 12,
    theme: 'Amorti & Jeu au filet',
    title: 'Contre-amortis et jeu fin près du filet (Net play)',
    objective: 'Maîtriser le toucher de raquette en fente avant pour déposer le volant juste derrière la bande blanche.',
    goal: 'Enchaîner 10 échanges courts au filet sans relever la balle.',
    executionAndConditions:
      'Quatre terrains utilisés en zone avant uniquement (entre les deux lignes de service court), 2 paires face à face par terrain (8 joueurs actifs sur 4 mini-terrains avec 1 volant par paire). Les joueurs s’échangent des amortis doux et contre-amortis en se fendant vers l’avant et en reculant d’un pas entre chaque frappe.',
    instructions: [
      'Avancer en fente pied droit devant, bras tendu, raquette tenue souple comme une cuillère.',
      'Laisser rebondir doucement le volant sur le tamis incliné vers le haut pour le faire mourir juste derrière le filet.'
    ],
    variables: {
      simplify: 'Échanges coopératifs à vitesse lente sans point.',
      complexify: 'Match en 7 points dans la seule zone des 2 mètres avant (si le volant dépasse la ligne de service court, faute).'
    },
    realizationCriteria: [
      'Prise de volant le plus haut possible près de la bande.',
      'Doigts relâchés sur le manche (prise souple) pour absorber la vitesse.'
    ],
    successCriteria: [
      '10 contre-amortis consécutifs passant à moins de 25 cm au-dessus de la bande.',
      'Aucune touche du filet avec la raquette.'
    ],
    differentiation: {
      beginner: 'Contre-amorti droit en coopératif.',
      intermediate: 'Alternance contre-amorti droit et croisé.',
      advanced: 'Contre-amorti spin (brossé) suivi d’une attaque si l’adversaire relève.'
    },
    commonErrors: [
      { error: 'Donner un coup sec qui envoie le volant à mi-terrain.', remediation: 'Ne faire aucun mouvement d’arrière en avant : seulement accompagner.' },
      { error: 'Frapper les deux pieds collés face au filet.', remediation: 'Exiger la fente avant jambe droite fléchie et pied gauche en ancrage arrière.' }
    ],
    evaluationAndSafety: 'Attention à la zone de filet partagée : ne jamais passer la raquette au-dessus du filet avant l’impact.',
    diagram: {
      court: 'badminton',
      caption: 'Duel de toucher et contre-amortis dans la zone avant des 2 mètres',
      zones: [
        { x: 148, y: 34, w: 104, h: 132, label: 'Zone Jeu au filet', tone: 'blue' }
      ],
      actors: [
        { x: 175, y: 65, role: 'attacker', label: 'A1' },
        { x: 225, y: 65, role: 'passer', label: 'B1' },
        { x: 175, y: 135, role: 'attacker', label: 'A2' },
        { x: 225, y: 135, role: 'passer', label: 'B2' }
      ],
      arrows: [
        { x1: 182, y1: 65, x2: 218, y2: 65, type: 'pass' },
        { x1: 182, y1: 135, x2: 218, y2: 135, type: 'pass' }
      ]
    }
  },
  {
    id: 'bd-13',
    chapterId: 'badminton',
    number: 13,
    theme: 'Amorti & Jeu au filet',
    title: 'Alternance Avant-Arrière en coopération rythmée (1-2)',
    objective: 'Lier dégagement long et amorti court dans une mécanique fluide de déplacement avant-arrière.',
    goal: 'Construire le point par la rupture de profondeur avant/arrière.',
    executionAndConditions:
      'Quatre terrains (2 joueurs par terrain, 1 volant). Joueur A joue alternativement 1 dégagement haut fond de court et 1 amorti court au filet ; Joueur B répond à l’amorti par un lift haut vers le fond et au dégagement par un amorti au filet, créant un va-et-vient continu.',
    instructions: [
      'À chaque coup joué, revenir immédiatement au centre en surveillant la frappe adverse.',
      'Enchaîner fente avant sur balle courte puis pas chassés vers l’arrière sur balle haute.'
    ],
    variables: {
      simplify: 'Travail à rythme lent avec 1 frappe libre d’ajustement.',
      complexify: 'Match libre où tout point gagné sur amorti après un dégagement vaut 2 points.'
    },
    realizationCriteria: [
      'Contraste net entre la zone arrière (derniers 1,5 m) et la zone avant (premiers 2 m).',
      'Stabilité du buste lors des fentes avant.'
    ],
    successCriteria: [
      'Tenir 16 échanges complets (8 cycles avant-arrière) sans erreur.',
      'Passage systématique par le centre du terrain.'
    ],
    differentiation: {
      beginner: 'Rythme modéré avec annonce vocale (« Fond ! » / « Court ! »).',
      intermediate: 'Enchaînement continu 1-2 sans annonce.',
      advanced: 'Opposition réelle : chaque joueur choisit librement de casser le rythme.'
    },
    commonErrors: [
      { error: 'Oublier de revenir au centre et subir la balle suivante.', remediation: 'Placer un cerceau au centre où un pied doit repasser après chaque frappe.' },
      { error: 'Lift du filet trop bas intercepté à mi-court.', remediation: 'Pousser le lift haut vers le plafond jusqu’au fond.' }
    ],
    evaluationAndSafety: 'Éviter les glissades par des chaussures adhérentes ; pause de 45 s toutes les 2 minutes.',
    diagram: {
      court: 'badminton',
      caption: 'Enchaînement coopératif avant-arrière : Dégagé → Amorti → Lift → Amorti',
      actors: [
        { x: 100, y: 100, role: 'attacker', label: 'A' },
        { x: 300, y: 100, role: 'passer', label: 'B' }
      ],
      arrows: [
        { x1: 96, y1: 92, x2: 336, y2: 65, type: 'pass' },
        { x1: 336, y1: 68, x2: 175, y2: 125, type: 'shot' },
        { x1: 175, y1: 125, x2: 336, y2: 140, type: 'pass' }
      ]
    }
  },
  {
    id: 'bd-14',
    chapterId: 'badminton',
    number: 14,
    theme: 'Amorti & Jeu au filet',
    title: 'Fixation au filet et lob offensif d’attaque',
    objective: 'Attirer l’adversaire très près du filet par un jeu court puis le dépasser par un lob rapide dans le dos.',
    goal: 'Mettre l’adversaire en retard au fond grâce à une feinte basse au filet.',
    executionAndConditions:
      'Terrains en simples 1 contre 1 avec 1 observateur-compteur (2 volants). Le jeu démarre au filet ; après 2 échanges courts obligatoires près du filet, un des joueurs déclenche un lob offensif tendu par-dessus la raquette adverse vers un coin du fond de court puis l’échange continue librement.',
    instructions: [
      'Présenter la raquette comme pour un contre-amorti très court afin d’aspirer l’adversaire au filet.',
      'Au dernier dixième de seconde, donner un coup de poignet vif vers le haut-fond sans trop monter.'
    ],
    variables: {
      simplify: 'Le lobeur choisit quand déclencher sur un simple échange coopératif au filet.',
      complexify: 'Match libre avec bonus +2 pts sur tout point gagné après feinte au filet + lob.'
    },
    realizationCriteria: [
      'Armé identique jusqu’à l’impact entre contre-amorti et lob.',
      'Trajectoire juste assez haute pour passer hors d’atteinte du saut adverse.'
    ],
    successCriteria: [
      'Dépasser l’adversaire 4 fois sur 6 sans sortir derrière la ligne de fond.',
      'Reprise d’initiative immédiate si le volant revient court.'
    ],
    differentiation: {
      beginner: 'Lob haut sécurisé au-dessus de l’adversaire.',
      intermediate: 'Lob offensif rapide dans les coins arrière.',
      advanced: 'Double feinte au filet (contre-amorti croisé ou lob croisé).'
    },
    commonErrors: [
      { error: 'Lob trop bas intercepté d’un coup de poignet par le joueur au filet.', remediation: 'Viser 3 m au-dessus de la raquette tendue de l’adversaire.' },
      { error: 'Lob trop long qui sort derrière la ligne.', remediation: 'Diminuer le mouvement d’épaule et privilégier le coup de doigt.' }
    ],
    evaluationAndSafety: 'Veiller aux fentes avant sans glisser sur la ligne de service court.',
    diagram: {
      court: 'badminton',
      caption: 'Duel au filet suivi de lob offensif dans le dos vers le coin arrière',
      actors: [
        { x: 175, y: 100, role: 'attacker', label: 'A' },
        { x: 222, y: 95, role: 'defender', label: 'B' },
        { x: 344, y: 45, role: 'target', label: 'Lob' }
      ],
      arrows: [
        { x1: 182, y1: 100, x2: 214, y2: 96, type: 'pass' },
        { x1: 182, y1: 96, x2: 338, y2: 48, type: 'shot' }
      ]
    }
  },
  {
    id: 'bd-15',
    chapterId: 'badminton',
    number: 15,
    theme: 'Amorti & Jeu au filet',
    title: 'Match tactique « Créer puis exploiter la rupture »',
    objective: 'Construire un échange patient en longueur ou largeur avant d’achever par un coup décisif.',
    goal: 'Identifier le moment exact où l’adversaire est en déséquilibre pour placer l’amorti ou l’attaque.',
    executionAndConditions:
      'Quatre terrains en simples (poule montée-descente de 4 minutes par match, 2 volants par terrain). Règle tactique : il est interdit d’attaquer dès la 2e frappe ; chaque joueur doit d’abord obliger l’adversaire à se déplacer deux fois (fond/côté) avant d’avoir le droit de placer l’amorti court ou le smash gagnant.',
    instructions: [
      'Déplacer l’adversaire loin de son T central avant de tenter le coup gagnant.',
      'Rester patient sur les coups défensifs en attendant la balle courte.'
    ],
    variables: {
      simplify: 'Libre dès la 3e frappe de l’échange.',
      complexify: 'Le point n’est validé que s’il finit par un amorti au filet ou une attaque dans l’espace libre.'
    },
    realizationCriteria: [
      'Variation cohérente des zones (fond gauche, fond droit, avant).',
      'Adaptation rapide entre phase de construction et phase de finition.'
    ],
    successCriteria: [
      'Moins de 25 % de fautes directes non provoquées.',
      'Points gagnés majoritairement dans les espaces ouverts.'
    ],
    differentiation: {
      beginner: 'Matchs à thème simples en 11 points.',
      intermediate: 'Système montée-descente avec règle de construction.',
      advanced: 'Observation croisée des zones d’impact gagnantes par un pair.'
    },
    commonErrors: [
      { error: 'Tenter un amorti impossible depuis une position de grand retard.', remediation: 'En retard, toujours jouer haut et long pour se donner du temps.' },
      { error: 'Oublier la règle de replacement au centre.', remediation: 'Visualiser le retour systématique sur le T.' }
    ],
    evaluationAndSafety: 'Fluidité des rotations montée-descente au signal du sifflet.',
    diagram: {
      court: 'badminton',
      caption: 'Construction tactique en triangle sur simple : écarter au fond puis finir au filet',
      actors: [
        { x: 100, y: 100, role: 'attacker', label: 'A' },
        { x: 300, y: 100, role: 'defender', label: 'B' },
        { x: 344, y: 45, role: 'cone', label: '1' },
        { x: 225, y: 150, role: 'target', label: '2' }
      ],
      arrows: [
        { x1: 108, y1: 96, x2: 336, y2: 48, type: 'pass' },
        { x1: 108, y1: 104, x2: 222, y2: 148, type: 'shot' }
      ]
    }
  },
  {
    id: 'bd-16',
    chapterId: 'badminton',
    number: 16,
    theme: 'Smash & Replacement',
    title: 'Technique du smash piqué depuis la mi-cour',
    objective: 'Frapper le volant haut devant soi avec pronation de l’avant-bras et trajectoire descendante rapide.',
    goal: 'Réussir 7 smashs piqués cadrés dans le terrain sur 10 balles hautes offertes.',
    executionAndConditions:
      'Quatre terrains en binômes : 1 lanceur en fond de court qui sert des dégagements hauts courts (tombant à mi-terrain) et 1 smasheur placé au T avec un panier de 6 volants ; deux cibles posées sur les couloirs à mi-court opposé. Rotation toutes les 10 frappes.',
    instructions: [
      'Reculer derrière le volant, pointer la main libre vers lui et armer le coude haut.',
      'Frapper au point maximal devant l’épaule en fouettant vers le bas par rotation de l’avant-bras.'
    ],
    variables: {
      simplify: 'Smash à l’arrêt depuis 2,5 m du filet sans défenseur.',
      complexify: 'Smash depuis les deux tiers du terrain suivi d’un replacement pour tuer un éventuel retour au filet.'
    },
    realizationCriteria: [
      'Impact devant la tête (jamais derrière) et trajectoire rectiligne plongeante.',
      'Passage dynamique du poids de la jambe arrière vers l’avant.'
    ],
    successCriteria: [
      '7 frappes sur 10 passant le filet et piquant avant la ligne de fond.',
      'Zéro balle frappée dans le filet par prise tardive.'
    ],
    differentiation: {
      beginner: 'Demi-smash contrôlé (attaque placée descendante).',
      intermediate: 'Smash complet en appui depuis mi-terrain.',
      advanced: 'Smash sauté ou smash long suivi au filet.'
    },
    commonErrors: [
      { error: 'Ballon envoyé dans le bas du filet.', remediation: 'Frapper plus haut devant le front et moins incliner le tamis.' },
      { error: 'Frapper avec l’épaule crispée et bras plié.', remediation: 'Relâcher le bras avant l’accélération brutale au moment de la frappe.' }
    ],
    evaluationAndSafety: 'Le partenaire lanceur recule derrière la ligne de fond après son envoi pour éviter tout impact direct.',
    diagram: {
      court: 'badminton',
      caption: 'Atelier smash piqué sur balle haute à mi-court vers cibles latérales',
      actors: [
        { x: 344, y: 100, role: 'coach', label: 'L' },
        { x: 112, y: 100, role: 'attacker', label: 'SM' },
        { x: 278, y: 45, role: 'target', label: 'C1' },
        { x: 278, y: 155, role: 'target', label: 'C2' }
      ],
      arrows: [
        { x1: 336, y1: 100, x2: 120, y2: 100, type: 'pass' },
        { x1: 120, y1: 96, x2: 272, y2: 48, type: 'shot' },
        { x1: 120, y1: 104, x2: 272, y2: 152, type: 'shot' }
      ]
    }
  },
  {
    id: 'bd-17',
    chapterId: 'badminton',
    number: 17,
    theme: 'Smash & Replacement',
    title: 'Jeu de jambes en étoile à 6 directions depuis le T central',
    objective: 'Automatiser le démarrage explosif (« split-step ») et le retour systématique vers le centre.',
    goal: 'Toucher les 6 zones périphériques en gardant équilibre, économie d’appuis et regard vers le filet.',
    executionAndConditions:
      'Quatre terrains équipés chacun de 6 volants posés à l’envers sur les 6 points extrêmes du terrain (2 filets, 2 côtés, 2 fonds), 2 joueurs par terrain (1 coureur + 1 coach au centre opposé). Au signal du coach qui pointe un coin, le joueur sprinte en fente/pas chassés, touche le volant de la raquette et revient toucher le T central.',
    instructions: [
      'Effectuer un léger sursaut dynamique (« split-step ») au centre au moment où le coach pointe.',
      'Garder toujours les épaules face au filet et finir chaque déplacement par une fente équilibrée.'
    ],
    variables: {
      simplify: 'Enchaîner 4 directions annoncées à l’avance (avant G/D, arrière G/D).',
      complexify: 'Enchaîner 10 déplacements aléatoires en 30 secondes avec frappe réelle de volants lancés.'
    },
    realizationCriteria: [
      'Pied droit en avant sur toutes les arrivées vers le filet (pour droitier).',
      'Retour systématique en appui équilibré sur le T avant la cible suivante.'
    ],
    successCriteria: [
      'Réaliser 8 touches de coins en 25 secondes sans croisement désordonné.',
      'Aucun volant renversé par déséquilibre.'
    ],
    differentiation: {
      beginner: 'Déplacements sans raquette ou sans chronomètre.',
      intermediate: 'Étoile à 6 points avec raquette en simulation de frappe.',
      advanced: 'Multivolan réel (6 à 8 volants envoyés en rythme rapide par le partenaire).'
    },
    commonErrors: [
      { error: 'Oublier de revenir au centre et rester bloqué sur un côté.', remediation: 'Poser un plot plat au centre sur lequel il faut poser le pied entre chaque coin.' },
      { error: 'Arriver à l’avant sur le pied gauche (droitier) en déséquilibre.', remediation: 'Finir systématiquement en fente avec la jambe du bras raquette.' }
    ],
    evaluationAndSafety: 'Alterner passage travail (25 s) et observation/récupération (35 s) ; attention à l’adhérence du sol.',
    diagram: {
      court: 'badminton',
      caption: 'Jeu de jambes en étoile à 6 points avec retour systématique sur le T central',
      actors: [
        { x: 105, y: 100, role: 'attacker', label: 'T' },
        { x: 175, y: 42, role: 'cone', label: '1' },
        { x: 175, y: 158, role: 'cone', label: '2' },
        { x: 112, y: 42, role: 'cone', label: '3' },
        { x: 112, y: 158, role: 'cone', label: '4' },
        { x: 58, y: 42, role: 'cone', label: '5' },
        { x: 58, y: 158, role: 'cone', label: '6' },
        { x: 245, y: 100, role: 'coach', label: 'C' }
      ],
      arrows: [
        { x1: 112, y1: 96, x2: 170, y2: 46, type: 'run' },
        { x1: 105, y1: 94, x2: 112, y2: 48, type: 'run' },
        { x1: 100, y1: 96, x2: 62, y2: 46, type: 'run' },
        { x1: 105, y1: 106, x2: 62, y2: 154, type: 'run' }
      ]
    }
  },
  {
    id: 'bd-18',
    chapterId: 'badminton',
    number: 18,
    theme: 'Smash & Replacement',
    title: 'Enchaînement Smash suivi au filet (Attaque en deux temps)',
    objective: 'Exploiter la défense courte provoquée par son smash en avançant vite pour conclure au filet.',
    goal: 'Suivre son attaque vers l’avant pour finir le point en 2 coups.',
    executionAndConditions:
      'Quatre terrains en trios avec 1 défenseur bas, 1 attaquant smasheur et 1 lanceur de réserve (4 volants). Le smasheur attaque depuis les 2/3 du terrain, puis pousse immédiatement vers la ligne de service court pour intercepter ou amortir le renvoi défensif bas.',
    instructions: [
      'Ne pas regarder son smash depuis le fond : dès l’impact, reprendre l’équilibre vers l’avant.',
      'Arriver devant raquette haute prête à pousser ou amortir si le défenseur contre.'
    ],
    variables: {
      simplify: 'Défenseur renvoie obligatoirement en amorti court au filet.',
      complexify: 'Défenseur choisit librement entre bloc court au filet ou dégagement haut au fond.'
    },
    realizationCriteria: [
      'Enchaînement sans pause entre l’atterrissage du smash et l’avancée au filet.',
      'Raquette maintenue haute en avance de phase.'
    ],
    successCriteria: [
      'Conclure 4 attaques en 2 temps sur 6.',
      'Lecture pertinente si le défenseur renvoie long (recul rapide).'
    ],
    differentiation: {
      beginner: 'Demi-smash puis avance au filet sur renvoi prévisible.',
      intermediate: 'Smash + suivi au filet contre défenseur libre.',
      advanced: 'Séquence complète jusqu’à la fin réelle du point.'
    },
    commonErrors: [
      { error: 'Rester figé au fond après un gros smash.', remediation: 'Imposer au smasheur de poser le pied droit sur la ligne de service court après la frappe.' },
      { error: 'Avancer tellement vite qu’on se fait lobé au-dessus de la tête.', remediation: 'S’arrêter en split-step au centre dès que le défenseur touche le volant.' }
    ],
    evaluationAndSafety: 'Le défenseur reste protégé à distance réglementaire ; rotation tous les 6 volants.',
    diagram: {
      court: 'badminton',
      caption: 'Attaque en 2 temps : Smash fond/mi-court puis montée au filet sur retour court',
      actors: [
        { x: 96, y: 100, role: 'attacker', label: 'A' },
        { x: 295, y: 100, role: 'defender', label: 'D' }
      ],
      arrows: [
        { x1: 104, y1: 100, x2: 288, y2: 100, type: 'shot' },
        { x1: 100, y1: 100, x2: 165, y2: 100, type: 'run' },
        { x1: 288, y1: 100, x2: 175, y2: 100, type: 'pass' },
        { x1: 170, y1: 100, x2: 245, y2: 50, type: 'shot' }
      ]
    }
  },
  {
    id: 'bd-19',
    chapterId: 'badminton',
    number: 19,
    theme: 'Smash & Replacement',
    title: 'Drive plat rapide à mi-terrain et réflexes',
    objective: 'Maîtriser les échanges rapides horizontaux ras du filet en prise courte et changement rapide coup droit/revers.',
    goal: 'Soutenir 15 frappes tendues rapides à hauteur d’épaule sans lever le volant.',
    executionAndConditions:
      'Quatre terrains utilisés par 2 paires face à face (16 joueurs actifs simultanément), placées au milieu de leur demi-court (1 volant par paire). Les joueurs échangent des drives tendus rapides à moins de 40 cm au-dessus de la bande du filet.',
    instructions: [
      'Raccourcir la prise sur le manche (remonter la main vers le cône) pour plus de maniabilité.',
      'Raquette toujours devant le visage, petits coups secs de l’avant-bras et du poignet.'
    ],
    variables: {
      simplify: 'Échanges coopératifs rythmés à mi-vitesse.',
      complexify: 'Match de drives jusqu’à 11 points : toute balle qui monte en cloche ou sort en fond perd le point.'
    },
    realizationCriteria: [
      'Basculer rapidement entre prise coup droit et pouce revers.',
      'Trajectoire tendue parallèle au sol frôlant la bande.'
    ],
    successCriteria: [
      'Série de 15 drives consécutifs en coopération.',
      'Réactivité immédiate sur les volants au corps.'
    ],
    differentiation: {
      beginner: 'Drive modéré à 3,5 m du filet.',
      intermediate: 'Drive rapide avec jeu au corps et changement de couloir.',
      advanced: 'Drive + déviation amortie sur balle trop tendue.'
    },
    commonErrors: [
      { error: 'Grand balancier du bras mettant l’élève toujours en retard.', remediation: 'Fixer le coude près du buste et n’utiliser que l’avant-bras.' },
      { error: 'S’affoler sur une balle vers la poitrine.', remediation: 'Utiliser la prise revers devant le buste pour protéger toute la zone centrale.' }
    ],
    evaluationAndSafety: 'Ne jamais frapper à bout portant à moins de 2 m ; maintenir les yeux fixés sur le volant.',
    diagram: {
      court: 'badminton',
      caption: 'Échanges tendus rapides (drives) à mi-terrain face à face',
      actors: [
        { x: 140, y: 65, role: 'attacker', label: 'A1' },
        { x: 260, y: 65, role: 'passer', label: 'B1' },
        { x: 140, y: 135, role: 'attacker', label: 'A2' },
        { x: 260, y: 135, role: 'passer', label: 'B2' }
      ],
      arrows: [
        { x1: 148, y1: 65, x2: 252, y2: 65, type: 'shot' },
        { x1: 252, y1: 135, x2: 148, y2: 135, type: 'shot' }
      ]
    }
  },
  {
    id: 'bd-20',
    chapterId: 'badminton',
    number: 20,
    theme: 'Smash & Replacement',
    title: 'Tournoi de référence « Ronde Italienne » et évaluation',
    objective: 'Appliquer l’ensemble du répertoire (service, dégagement, amorti, smash, replacement) en match complet.',
    goal: 'Gagner l’échange par rupture tactique tout en limitant les fautes directes.',
    executionAndConditions:
      'Quatre terrains en poules de niveaux homogènes (3 joueurs par terrain : 2 joueurs en match de 15 points + 1 arbitre-observateur remplissant la grille 1 ligne, 2 volants par terrain). Rotation après chaque set de 15 points (ou toutes les 6 minutes) avec montée/descente de terrain selon les résultats.',
    instructions: [
      'Enchaîner systématiquement frappe → replacement au centre T → lecture adverse.',
      'Varier jeu long, amorti au filet et attaque piquée dès que l’adversaire se découvre.'
    ],
    variables: {
      simplify: 'Sets en 11 points sans contrainte de score pair/impair.',
      complexify: 'Règlement BWF complet (21 pts, zone de service paire/impaire, coaching interdit en cours d’échange).'
    },
    realizationCriteria: [
      'Replacement effectif vers le centre après 80 % des frappes.',
      'Utilisation pertinente des 4 zones (avant/arrière, gauche/droite).'
    ],
    successCriteria: [
      'Arbitrage autonome sans erreur de décompte ni de lignes.',
      'Maîtrise des 4 observables de la grille.'
    ],
    differentiation: {
      beginner: 'Poule adaptée avec liberté technique.',
      intermediate: 'Simple réglementaire avec bonus sur point gagnant par smash ou amorti.',
      advanced: 'Poule haute avec comptage du ratio coups gagnants / fautes directes.'
    },
    commonErrors: [
      { error: 'Oublier le côté du service selon score pair/impair.', remediation: 'Annoncer le score avant chaque service et vérifier l’alignement.' },
      { error: 'Jouer sans rythme en renvoyant toujours au milieu.', remediation: 'L’observateur note les coups envoyés aux 4 extrémités du court.' }
    ],
    evaluationAndSafety: 'Évaluation finale sur la grille 1 ligne (Dégagé / Amorti / Service / Replacement).',
    diagram: {
      court: 'badminton',
      caption: 'Tournoi de simple en poules homogènes avec arbitre-observateur sur grille',
      actors: [
        { x: 100, y: 100, role: 'attacker', label: 'J1' },
        { x: 300, y: 100, role: 'defender', label: 'J2' },
        { x: 200, y: 185, role: 'coach', label: 'Arb' }
      ],
      arrows: [
        { x1: 108, y1: 96, x2: 336, y2: 45, type: 'pass' },
        { x1: 336, y1: 45, x2: 175, y2: 145, type: 'shot' },
        { x1: 175, y1: 145, x2: 335, y2: 155, type: 'shot' }
      ]
    }
  }
];
