import { EbookChapterMeta } from './types';

export const CHAPTERS_META: EbookChapterMeta[] = [
  {
    id: 'handball',
    order: 1,
    name: 'Handball',
    shortCode: 'HB',
    category: 'Sports Collectifs',
    themes: ['Passes & Réception', 'Tir & Finition', 'Démarquage & Jeu sans ballon', 'Défense & Gardien'],
    qrUrl: 'https://profeps.ma/aps-handball-eps-maroc.html',
    qrLabel: 'Ressources & Cycles Handball',
    overview: {
      rules: [
        'Maximum 3 pas ballon en main (sans dribble), 3 secondes maximum immobile.',
        'Interdiction d’entrer dans la zone des 6 mètres (réservée au gardien), tir en suspension autorisé au-dessus de la ligne.',
        'Contact physique limité au contrôle frontal ; toute poussée par derrière ou sur bras armé est sanctionnée.',
        'Reprise de dribble interdite (double dribble) ; jeu fluide favorisé par la relance rapide.'
      ],
      dimensions: 'Terrain officiel 40 × 20 m · Zone gardien 6 m · Ligne jet franc 9 m · But 3 × 2 m.',
      warmups: [
        'Manipulation individuelle de balle en mouvement (changements de main, passes contre le mur, coordination).',
        'Passes en binômes puis en triangle avec déplacement immédiat après la passe.',
        'Montée de balle à 3 en passe-et-va sans dribble sur toute la longueur du terrain.'
      ],
      cyclePlan: [
        { session: 1, focus: 'Évaluation diagnostique : match à effectif réduit (5c5) et recueil des observables.' },
        { session: 2, focus: 'Enchaînement passe-réception en mouvement et orientation du corps vers la cible.' },
        { session: 3, focus: 'Conservation du ballon en supériorité numérique et création de couloirs de passe.' },
        { session: 4, focus: 'Appui et suspension : armer le bras et tirer en dehors des 6 m.' },
        { session: 5, focus: 'Fixer-donner et démarquage en profondeur pour créer un tir en position favorable.' },
        { session: 6, focus: 'Organisation offensive : occupation des couloirs latéraux et du poste de pivot.' },
        { session: 7, focus: 'Défense individuelle étagée : se placer entre le ballon et le but.' },
        { session: 8, focus: 'Transition défense-attaque et contre-attaque rapide (relance du gardien).' },
        { session: 9, focus: 'Jeu collectif face à une défense alignée (0-6) : circulation et tirs de loin.' },
        { session: 10, focus: 'Situation de référence aménagée : arbitrage élève et gestion du score.' },
        { session: 11, focus: 'Perfectionnement tactique attaque/défense et régulation personnalisée.' },
        { session: 12, focus: 'Évaluation sommative (situation de référence 7c7 ou 6c6 + grille universelle).' }
      ]
    },
    evaluationGrid: {
      perfLabel: 'Cap. Indiv.',
      procLabel: 'Cap. Collect.',
      criteria: [
        { name: 'Passe', positive: 'Précise', negative: 'Imprécise' },
        { name: 'Réception', positive: 'Assurée', negative: 'Manquée' },
        { name: 'Tir', positive: 'Cadré', negative: 'Hors' },
        { name: 'Démarquage', positive: 'Efficace', negative: 'Passif' }
      ]
    },
    securityAndInclusion: {
      safetyRules: [
        'Interdire strictement les tirs dans le visage du gardien et les ceinturages par derrière.',
        'Vérifier l’absence de ballons roulant dans la zone de réception des tirs en suspension.',
        'Adapter la taille du ballon (T1 / T2) à la préhension de la main pour éviter les entorses digitales.'
      ],
      inclusionGirls: 'Valoriser la passe décisive et la continuité de balle (bonus de points sur jeu sans dribble) pour réduire l’impact du gabarit physique.',
      exemptedStudents: 'Rôles actifs d’arbitre central, juge de zone (6m), secrétaire de table de marque ou observateur sur grille.',
      largeClasses: 'Travailler sur deux demi-terrains en largeur (20×20m) avec 4 équipes en rotation rapide toutes les 4 minutes.'
    }
  },
  {
    id: 'basketball',
    order: 2,
    name: 'Basketball',
    shortCode: 'BB',
    category: 'Sports Collectifs',
    themes: ['Dribble & Protection', 'Passe & Jeu sans ballon', 'Tir & Lay-up', 'Défense & Rebond'],
    qrUrl: 'https://profeps.ma/aps-basketball-eps-maroc.html',
    qrLabel: 'Ressources & Cycles Basketball',
    overview: {
      rules: [
        'Marcher sanctionné au-delà de 2 appuis après arrêt du dribble ; reprise de dribble interdite.',
        'Jeu sans contact : le cylindre du défenseur et du tireur doit être respecté.',
        'Règle des 3 secondes dans la raquette et retour en zone interdit en jeu sur grand terrain.',
        '2 points dans la zone, 3 points derrière l’arc (adaptable à 1 pt / 2 pts en format scolaire).'
      ],
      dimensions: 'Terrain officiel FIBA 28 × 15 m · Raquette 5,8 × 4,9 m · Arc 3 pts à 6,75 m · Panier à 3,05 m.',
      warmups: [
        'Dribble de dextérité à deux mains, changements de rythme et lecture visuelle de signaux levés.',
        'Passes poitrine et à terre en déplacement avec pivot sur pied d’appui.',
        'Lay-ups main droite et main gauche en double vague continue avec rebond.'
      ],
      cyclePlan: [
        { session: 1, focus: 'Évaluation diagnostique : tournoi 3c3 ou 4c4 et repérage des pertes de balle.' },
        { session: 2, focus: 'Dribble tête levée, changement de main et protection par le corps.' },
        { session: 3, focus: 'Triple menace, passe directe/à terre et démarquage en V.' },
        { session: 4, focus: 'Double pas (lay-up) après dribble et après passe en course.' },
        { session: 5, focus: 'Tir en appui et en suspension à mi-distance avec alignement coude-panier.' },
        { session: 6, focus: 'Jeu à 2 et à 3 : passe-et-va (give and go) et coupes vers le cercle.' },
        { session: 7, focus: 'Défense individuelle homme à homme : posture basse et orientation vers la ligne de touche.' },
        { session: 8, focus: 'Rebond défensif (écran de retard) et première passe de contre-attaque.' },
        { session: 9, focus: 'Attaque placée contre défense individuelle : créer le surnombre.' },
        { session: 10, focus: 'Transition attaque-défense et repli défensif prioritaire.' },
        { session: 11, focus: 'Préparation à la situation de référence : arbitrage et tenue de feuille de match.' },
        { session: 12, focus: 'Évaluation sommative en match 4c4 ou 5c5 avec grille d’observation.' }
      ]
    },
    evaluationGrid: {
      perfLabel: 'Cap. Indiv.',
      procLabel: 'Cap. Collect.',
      criteria: [
        { name: 'Dribble', positive: 'Tête haute', negative: 'Yeux balle' },
        { name: 'Passe', positive: 'Précise', negative: 'Interceptée' },
        { name: 'Tir', positive: 'Réussi', negative: 'Raté' },
        { name: 'Démarquage', positive: 'Actif', negative: 'Statique' }
      ]
    },
    securityAndInclusion: {
      safetyRules: [
        'Proscrire le port de bagues, montres et lunettes non sécurisées sous les paniers.',
        'Contrôler l’espace de réception sous le cercle pour éviter les collisions lors des lay-ups.',
        'Nettoyer immédiatement le sol en cas d’humidité ou de poussière glissante.'
      ],
      inclusionGirls: 'Privilégier le format 3c3 demi-terrain qui multiplie les touches de balle et les tirs ouverts sans contact brutal.',
      exemptedStudents: 'Gestion du chronomètre 24s, tenue de la table de marque FIBA et observation des critères individuels.',
      largeClasses: 'Organiser 2 matchs 3c3 simultanés sur les deux demi-terrains et 1 atelier tir/dribble sur panier latéral.'
    }
  },
  {
    id: 'volleyball',
    order: 3,
    name: 'Volleyball',
    shortCode: 'VB',
    category: 'Sports Collectifs',
    themes: ['Touche haute & Passe', 'Manchette & Réception', 'Service & Mise en jeu', 'Attaque, Smash & Contre'],
    qrUrl: 'https://profeps.ma/aps-volleyball-eps-maroc.html',
    qrLabel: 'Ressources & Cycles Volleyball',
    overview: {
      rules: [
        'Maximum 3 touches par équipe (hors contre) avant de renvoyer le ballon dans le camp adverse.',
        'Un même joueur ne peut pas toucher deux fois de suite le ballon (sauf après contre).',
        'Interdiction de toucher le filet ou de mordre la ligne de service lors de la mise en jeu.',
        'Ballon tenu ou porté interdit : la touche doit être brève et nette.'
      ],
      dimensions: 'Terrain officiel FIVB 18 × 9 m · Ligne des 3 m · Filet à 2,24 m (F) / 2,43 m (G) adaptable au niveau.',
      warmups: [
        'Jonglage individuel alternant touche haute et manchette avec déplacements latéraux.',
        'Échanges coopératifs à 2 par-dessus le filet en visant des zones précises.',
        'Frappes contrôlées au sol puis contre le mur pour préparer l’épaule et le poignet.'
      ],
      cyclePlan: [
        { session: 1, focus: 'Évaluation diagnostique 3c3 ou 4c4 : continuité de l’échange et mise en jeu.' },
        { session: 2, focus: 'Touche de balle haute (triangle au-dessus du front) et orientation des appuis.' },
        { session: 3, focus: 'Manchette de réception : plateau avant-bras, jambes fléchies, orientation vers le passeur.' },
        { session: 4, focus: 'Service cuillère puis service tennis sécurisé dans le terrain adverse.' },
        { session: 5, focus: 'Organisation en 3 touches : réceptionneur → passeur (zone 2/3) → attaquant.' },
        { session: 6, focus: 'Placement collectif en triangle/losange et communication ("j’ai !").' },
        { session: 7, focus: 'Attaque placée (balle placée dans les espaces libres) puis smash sur passe haute.' },
        { session: 8, focus: 'Défense basse et couverture de l’attaquant.' },
        { session: 9, focus: 'Contre simple au filet et replacement défensif.' },
        { session: 10, focus: 'Rotations réglementaires et transitions service → défense.' },
        { session: 11, focus: 'Matchs à thème (bonus 3 touches ou point sur attaque placée).' },
        { session: 12, focus: 'Évaluation sommative en 4c4 ou 6c6 avec arbitrage élève et grille.' }
      ]
    },
    evaluationGrid: {
      perfLabel: 'Cap. Indiv.',
      procLabel: 'Cap. Collect.',
      criteria: [
        { name: 'Manchette', positive: 'Bras tendus', negative: 'Pliés' },
        { name: 'Touche', positive: 'Haute', negative: 'Basse' },
        { name: 'Service', positive: 'Réussi', negative: 'Faute' },
        { name: 'Placement', positive: 'Anticipé', negative: 'Retard' }
      ]
    },
    securityAndInclusion: {
      safetyRules: [
        'Vérifier la tension du filet et la protection des poteaux métalliques avant chaque séance.',
        'Interdire le passage des pieds sous le filet (risque d’entorse de cheville au contre).',
        'Avertir vocalement ("Balle !") si un ballon traverse un terrain voisin.'
      ],
      inclusionGirls: 'Activité sans contact physique où la précision technique, la lecture de trajectoire et la coopération priment.',
      exemptedStudents: 'Arbitrage (premier et second arbitre, juges de ligne), marqueur de rotations et observateur des 3 touches.',
      largeClasses: 'Tendre un long filet ou une corde en travers pour créer 3 à 4 terrains réduits de 3c3 / 4c4.'
    }
  },
  {
    id: 'football',
    order: 4,
    name: 'Football',
    shortCode: 'FB',
    category: 'Sports Collectifs',
    themes: ['Conduite & Dribble', 'Passe & Contrôle orienté', 'Finition & Tir', 'Pressing & Défense'],
    qrUrl: 'https://profeps.ma/aps-football-eps-maroc.html',
    qrLabel: 'Ressources & Cycles Football',
    overview: {
      rules: [
        'Jeu au pied et de la tête ; main interdite (hors gardien dans sa surface).',
        'Tacles glissés strictement interdits en EPS pour garantir l’intégrité physique.',
        'Touches au pied ou à la main selon format réduit/grand terrain ; coup franc direct sur faute.',
        'Respect de la règle du hors-jeu sur grand terrain (supprimée en format réduit 5c5/7c7).'
      ],
      dimensions: 'Grand terrain 90–110 × 45–75 m · Format scolaire EPS réduit 40 × 25 m ou 50 × 30 m.',
      warmups: [
        'Conduite de balle multi-surfaces (intérieur, extérieur, semelle) dans un carré balisé.',
        'Rondo 4c1 / 5c2 en 2 touches pour activer prise d’information et précision de passe.',
        'Gammes athlétiques dynamiques (pas chassés, appuis courts, démarrages sur 5m).'
      ],
      cyclePlan: [
        { session: 1, focus: 'Évaluation diagnostique 5c5 ou 7c7 : conservation et progression vers le but.' },
        { session: 2, focus: 'Conduite de balle tête levée et changements de direction dans les espaces libres.' },
        { session: 3, focus: 'Passe précise intérieur du pied et contrôle orienté vers le sens du jeu.' },
        { session: 4, focus: 'Jeu en triangle et une-deux pour éliminer un rideau défensif.' },
        { session: 5, focus: 'Dribble d’élimination en 1c1 et protection de balle.' },
        { session: 6, focus: 'Frappe de balle (coup de pied / plat du pied) et finition devant le but.' },
        { session: 7, focus: 'Utilisation des couloirs latéraux et centres en retrait.' },
        { session: 8, focus: 'Défense de zone et cadrement du porteur sans se jeter.' },
        { session: 9, focus: 'Pressing collectif à la perte et récupération haute.' },
        { session: 10, focus: 'Transitions rapides : jeu long/court dès la récupération.' },
        { session: 11, focus: 'Tournoi de régulation avec coaching par les pairs.' },
        { session: 12, focus: 'Évaluation sommative en situation de référence avec grille d’observation.' }
      ]
    },
    evaluationGrid: {
      perfLabel: 'Cap. Indiv.',
      procLabel: 'Cap. Collect.',
      criteria: [
        { name: 'Conduite', positive: 'Maîtrisée', negative: 'Perdue' },
        { name: 'Passe', positive: 'Précise', negative: 'Imprécise' },
        { name: 'Contrôle', positive: 'Orienté', negative: 'Subi' },
        { name: 'Placement', positive: 'Pertinent', negative: 'Inadapté' }
      ]
    },
    securityAndInclusion: {
      safetyRules: [
        'Interdiction absolue des tacles glissés et des crampons métalliques sur bitume ou synthétique court.',
        'Fixer ou lester les buts amovibles avant toute séance.',
        'Maintenir une distance de sécurité sur les coups francs et frappes puissantes.'
      ],
      inclusionGirls: 'Favoriser les équipes mixtes ou tournois parallèles avec comptabilisation des passes réussies et buts collectifs.',
      exemptedStudents: 'Arbitrage central et de touche, chronométrage des rotations et saisie statistique des passes.',
      largeClasses: 'Diviser le terrain en 2 ou 3 aires de 5c5 avec buts de plots ou mini-buts.'
    }
  },
  {
    id: 'rugby',
    order: 5,
    name: 'Rugby Scolaire / Tag',
    shortCode: 'RG',
    category: 'Sports Collectifs',
    themes: ['Passe en arrière & Soutien', 'Progression & Évitement', 'Plaquage/Tag & Continuité', 'Jeu déployé & Conservation'],
    qrUrl: 'https://profeps.ma/aps-rugby-scolaire-tag-eps-maroc.html',
    qrLabel: 'Ressources & Cycles Rugby',
    overview: {
      rules: [
        'Passe obligatoirement latérale ou vers l’arrière ; tout « en-avant » donne ballon à l’adversaire.',
        'En rugby tag/toucher : 2 mains posées au bassin ou arrachage du ruban tag = arrêt du porteur et passe en 2s.',
        'Hors-jeu : les coéquipiers doivent se replacer derrière la ligne du ballon.',
        'Marque d’essai en aplatissant le ballon (sans plongeon dangereux) dans l’en-but.'
      ],
      dimensions: 'Terrain officiel 100 × 70 m · Format scolaire adapté 45 × 25 m avec en-buts de 5 m.',
      warmups: [
        'Manipulation du ballon ovale en course (passe vrillée, relais en ligne arrière).',
        'Jeux d’évitement 1c1 dans un couloir étroit (appuis, cadrage-débordement).',
        'Roulades sécurisées de chute latérale avec ballon protégé contre le buste.'
      ],
      cyclePlan: [
        { session: 1, focus: 'Découverte et diagnostic en rugby tag : avancer vers l’en-but et passer en arrière.' },
        { session: 2, focus: 'Transport du ballon à deux mains et franchissement de la ligne d’avantage.' },
        { session: 3, focus: 'Passe en arrière en course et replacement en soutien axial/latéral.' },
        { session: 4, focus: 'Fixer un défenseur et libérer dans l’espace libre (2c1).' },
        { session: 5, focus: 'Évitement, feinte de passe et changement d’appuis.' },
        { session: 6, focus: 'Défense en rideau aligné : monter ensemble et arrêter au tag/ceinturage.' },
        { session: 7, focus: 'Continuité du jeu après arrêt (jouer vite / passe après contact sécurisé).' },
        { session: 8, focus: 'Jeu déployé sur la largeur : renversement d’attaque.' },
        { session: 9, focus: 'Organisation attaque/défense en 5c5 ou 7c7.' },
        { session: 10, focus: 'Arbitrage des fautes principales (en-avant, hors-jeu, contact haut).' },
        { session: 11, focus: 'Tournoi préparatoire avec bonus essais après 3 passes.' },
        { session: 12, focus: 'Évaluation sommative en rugby scolaire / tag avec grille d’observation.' }
      ]
    },
    evaluationGrid: {
      perfLabel: 'Cap. Indiv.',
      procLabel: 'Cap. Collect.',
      criteria: [
        { name: 'Passe', positive: 'Arrière', negative: 'En-avant' },
        { name: 'Plaquage', positive: 'Sécurisé', negative: 'Dangereux' },
        { name: 'Soutien', positive: 'Présent', negative: 'Absent' },
        { name: 'Continuité', positive: 'Rapide', negative: 'Lente' }
      ]
    },
    securityAndInclusion: {
      safetyRules: [
        'Sur sol dur (bitume/stabilisé), utiliser exclusivement le rugby tag ou toucher à 2 mains (aucun plaquage au sol).',
        'Interdire tout contact au-dessus des épaules, cravate ou prise du cou.',
        'Apprendre à poser le ballon dans l’en-but debout ou en flexion sans plongeon.'
      ],
      inclusionGirls: 'Le format rugby tag supprime l’appréhension du choc et permet une mixité fluide centrée sur la vitesse et la passe.',
      exemptedStudents: 'Arbitrage des en-avants et hors-jeux, gestion des ceintures tag et comptage des essais/passes.',
      largeClasses: 'Créer 3 couloirs de jeu de 35×15m permettant à 30 élèves de jouer simultanément.'
    }
  },
  {
    id: 'badminton',
    order: 6,
    name: 'Badminton',
    shortCode: 'BD',
    category: 'Raquettes & Gymnastique',
    themes: ['Service & Retour', 'Dégagement & Longueur', 'Amorti & Jeu au filet', 'Smash & Replacement'],
    qrUrl: 'https://profeps.ma/aps-badminton-eps-maroc.html',
    qrLabel: 'Ressources & Cycles Badminton',
    overview: {
      rules: [
        'Service effectué sous la taille en diagonale (carré pair si score pair, impair si impair).',
        'Le volant ne doit jamais toucher le sol ; interdiction de toucher le filet avec la raquette ou le corps.',
        'Point marqué à chaque échange (rally point system) jusqu’à 15 ou 21 points selon format.',
        'En simple, les couloirs latéraux extérieurs sont faute, la ligne de fond compte.'
      ],
      dimensions: 'Terrain BWF 13,40 × 6,10 m (5,18 m en simple) · Filet à 1,55 m aux poteaux (1,524 m au centre).',
      warmups: [
        'Jonglage volant en déplacement (coup droit, revers, tranches) avec prise universelle.',
        'Jeu de jambes en étoile depuis le centre du terrain (chassés + fente avant).',
        'Échanges rapides à mi-terrain sans laisser tomber le volant.'
      ],
      cyclePlan: [
        { session: 1, focus: 'Évaluation diagnostique : montée/descente en simples et continuité de l’échange.' },
        { session: 2, focus: 'Prise de raquette universelle et placement du volant en zone centrale.' },
        { session: 3, focus: 'Service court et service long précis dans les zones réglementaires.' },
        { session: 4, focus: 'Dégagement fond de court pour repousser l’adversaire.' },
        { session: 5, focus: 'Amorti près du filet pour créer une rupture avant/arrière.' },
        { session: 6, focus: 'Replacement dynamique au centre après chaque frappe.' },
        { session: 7, focus: 'Jeu au filet (contre-amorti, lift) et fente avant sécurisée.' },
        { session: 8, focus: 'Smash ou attaque piquée sur volant haut et court.' },
        { session: 9, focus: 'Défense basse et lecture des intentions adverses.' },
        { session: 10, focus: 'Construire le point : alterner fond de court et jeu court.' },
        { session: 11, focus: 'Tournoi de simples/doubles avec arbitrage et fiche d’observation.' },
        { session: 12, focus: 'Évaluation sommative en matchs à niveaux homogènes.' }
      ]
    },
    evaluationGrid: {
      perfLabel: 'Cap. Indiv.',
      procLabel: 'Cap. Collect.',
      criteria: [
        { name: 'Dégagé', positive: 'Fond', negative: 'Court' },
        { name: 'Amorti', positive: 'Près filet', negative: 'Long' },
        { name: 'Service', positive: 'Réglem.', negative: 'Faute' },
        { name: 'Replacement', positive: 'Centre', negative: 'Excentré' }
      ]
    },
    securityAndInclusion: {
      safetyRules: [
        'En double, interdire le croisement dangereux de raquettes : annoncer clairement le volant.',
        'Ramasser immédiatement tout volant tombé sur le terrain voisin après l’échange.',
        'Vérifier la solidité des têtes de raquette et respecter une zone de recul libre derrière les lignes de fond.'
      ],
      inclusionGirls: 'Activité d’adresse et d’intelligence tactique parfaitement adaptée aux duos mixtes et aux tournois par poules de niveau.',
      exemptedStudents: 'Arbitrage de chaise, comptage des points/fautes de service et observation des zones de rupture.',
      largeClasses: 'Utiliser un long filet transversal pour installer 4 à 6 terrains en largeur ou pratiquer la tournante en double.'
    }
  },
  {
    id: 'gymnastique',
    order: 7,
    name: 'Gymnastique au Sol',
    shortCode: 'GY',
    category: 'Raquettes & Gymnastique',
    themes: ['Roulades & Rotations', 'Appuis renversés ATR & Roue', 'Sauts & Équilibres', 'Liaisons, Enchaînement & Parade'],
    qrUrl: 'https://profeps.ma/aps-gymnastique-sol-eps-maroc.html',
    qrLabel: 'Ressources & Cycles Gymnastique',
    overview: {
      rules: [
        'Présenter un enchaînement continu respectant les exigences de difficulté (familles A à E) et d’exécution.',
        'Chaque élément acrobatique doit être précédé et suivi d’une posture maîtrisée ou d’une liaison fluide.',
        'Sortie des limites du praticable pénalisée ; maintien de 2 secondes exigé sur les éléments statiques.',
        'Parade obligatoire en binôme lors de l’apprentissage des appuis renversés.'
      ],
      dimensions: 'Praticable FIG 12 × 12 m (ou bande de tapis 12 × 2 m avec zones de sécurité latérales).',
      warmups: [
        'Mobilisation articulaire complète : poignets, nuque, épaules, colonne vertébrale et chevilles.',
        'Gainage actif en appui facial, dorsal et latéral (cuillère, planche, araignée).',
        'Éducatifs de poussée des bras et regroupement rapide au sol.'
      ],
      cyclePlan: [
        { session: 1, focus: 'Diagnostic : exploration des familles (rotations, appuis, équilibres, sauts) et sécurité.' },
        { session: 2, focus: 'Roulades avant et arrière groupées : menton collé, dos rond, arrivée debout.' },
        { session: 3, focus: 'Apprendre à parer efficacement et placements du dos / gainage.' },
        { session: 4, focus: 'ATR (Appui Tendu Renversé) : alignement mains-épaules-bassin contre mur puis avec parade.' },
        { session: 5, focus: 'Roue latérale et passage par la verticale sur ligne tracée.' },
        { session: 6, focus: 'Équilibres (planche faciale, chandelle, trépied) maintenus 2 secondes.' },
        { session: 7, focus: 'Sauts gymniques (saut droit, groupé, demi-tour, ciseaux) avec réception stabilisée.' },
        { session: 8, focus: 'Roulades avancées (jambes écartées, roulade sautée, ATR-roulade).' },
        { session: 9, focus: 'Liaisons chorégraphiques, changements de direction et occupation de l’espace.' },
        { session: 10, focus: 'Construction du mini-enchaînement individuel sur fiche contrat.' },
        { session: 11, focus: 'Répétition générale avec jugement croisé par les pairs (exécution + difficultés).' },
        { session: 12, focus: 'Évaluation sommative devant jury : présentation de l’enchaînement et grille.' }
      ]
    },
    evaluationGrid: {
      perfLabel: 'Difficulté',
      procLabel: 'Processus',
      criteria: [
        { name: 'Amplitude', positive: 'Suffisante', negative: 'Insuffis.' },
        { name: 'Tenue', positive: 'Gainé', negative: 'Relâché' },
        { name: 'Liaisons', positive: 'Fluides', negative: 'Arrêts' },
        { name: 'Réception', positive: 'Stabilisée', negative: 'Déséquil.' }
      ]
    },
    securityAndInclusion: {
      safetyRules: [
        'Interdire tout exercice de rotation cervicale sans menton rentré ni échauffement préalable de la nuque.',
        'Aligner les tapis sans espace ni chevauchement ; utiliser des tapis de réception épais pour les éléments aériens.',
        'Ne jamais passer d’un atelier à un autre sans validation de la parade active.'
      ],
      inclusionGirls: 'Valoriser la qualité esthétique, l’amplitude, le rythme et la propreté des liaisons autant que la prise de risque.',
      exemptedStudents: 'Juge de difficulté/exécution sur grille d’observation, régisseur des tapis ou assistant sécurité.',
      largeClasses: 'Organiser 4 à 5 ateliers tournants en parallèle (rotations, ATR/roue, équilibres, sauts/liaisons).'
    }
  },
  {
    id: 'vitesse',
    order: 8,
    name: 'Course de Vitesse',
    shortCode: 'CV',
    category: 'Athlétisme',
    themes: ['Réaction & Départ', 'Mise en action & Accélération', 'Foulée & Fréquence maximale', 'Maintien de vitesse & Finish'],
    qrUrl: 'https://profeps.ma/aps-course-vitesse-relais-eps-maroc.html',
    qrLabel: 'Ressources Course de Vitesse',
    overview: {
      rules: [
        'Rester strictement dans son couloir du départ jusqu’au franchissement de la ligne d’arrivée.',
        'Départ commandé (« À vos marques, Prêt, Signal ») : tout mouvement avant le signal constitue un faux départ.',
        'L’arrivée est jugée au passage du buste (torse) sur le plan vertical de la ligne.',
        'Décélération progressive après la ligne sans jamais s’arrêter brutalement.'
      ],
      dimensions: 'Piste en ligne droite 60 m à 100 m · Couloirs de 1,22 m de large · Zone de décélération de 15 m.',
      warmups: [
        'Gammes athlétiques progressives : montées de genoux, talons-fesses, griffés, foulées bondissantes.',
        'Mobilisation dynamique des chevilles, hanches et épaules.',
        '2 à 3 mises en train progressives sur 30 m à 75–85 % de vitesse.'
      ],
      cyclePlan: [
        { session: 1, focus: 'Évaluation diagnostique chronométrée (50/60/80 m) et analyse du profil de vitesse.' },
        { session: 2, focus: 'Réactivité à divers signaux (auditif, visuel, tactile) et départ debout/trépied.' },
        { session: 3, focus: 'Angle d’inclinaison et poussée vers l’arrière dans les 10 premiers mètres.' },
        { session: 4, focus: 'Action active des bras dans l’axe (coude 90°, main du menton à la hanche).' },
        { session: 5, focus: 'Fréquence d’appuis et temps de contact court au sol (lattes / cerceaux).' },
        { session: 6, focus: 'Amplitude et placement du bassin haut en phase de pleine vitesse.' },
        { session: 7, focus: 'Transition mise en action → redressement progressif du buste.' },
        { session: 8, focus: 'Maintien de vitesse maximale sur 40–60 m sans crispation des épaules.' },
        { session: 9, focus: 'Engagement du buste sur la ligne d’arrivée et gestion des duels.' },
        { session: 10, focus: 'Courses à handicap pour niveler les confrontations.' },
        { session: 11, focus: 'Répétition en conditions officielles (starter, chronométreurs, observateurs).' },
        { session: 12, focus: 'Évaluation sommative chronométrée + observation processus sur grille.' }
      ]
    },
    evaluationGrid: {
      perfLabel: 'Performance',
      procLabel: 'Processus',
      criteria: [
        { name: 'Départ', positive: 'Réactif', negative: 'Lent' },
        { name: 'Accélération', positive: 'Progress.', negative: 'Brutale' },
        { name: 'Course', positive: 'Axée', negative: 'Désaxée' },
        { name: 'Finish', positive: 'Engagé', negative: 'Relâché' }
      ]
    },
    securityAndInclusion: {
      safetyRules: [
        'Respecter une récupération complète (2 à 3 min) entre les sprints maximaux pour prévenir les lésions aux ischio-jambiers.',
        'Interdire le retour par les couloirs actifs ; revenir systématiquement par l’extérieur.',
        'Baliser une zone de freinage dégagée de 15 mètres au-delà de la ligne d’arrivée.'
      ],
      inclusionGirls: 'Organiser des séries homogènes et des départs à handicap permettant à chaque élève de vivre des duels serrés.',
      exemptedStudents: 'Starter, chronométreur manuel, juge d’arrivée et observateur du départ/axe de course.',
      largeClasses: 'Constituer des vagues de 4 à 6 couloirs avec rotation immédiate coureur → observateur → récupérateur.'
    }
  },
  {
    id: 'relais',
    order: 9,
    name: 'Course de Relais',
    shortCode: 'CR',
    category: 'Athlétisme',
    themes: ['Transmission montante & descendante', 'Prise de marque & Lancement', 'Zone de transmission 20m', 'Enchaînement collectif'],
    qrUrl: 'https://profeps.ma/aps-course-vitesse-relais-eps-maroc.html',
    qrLabel: 'Ressources Course de Relais',
    overview: {
      rules: [
        'Le témoin doit être transmis de main à main (jamais lancé) à l’intérieur de la zone réglementaire de 20 m.',
        'En cas de chute du témoin, seul le coureur qui l’a fait tomber peut le ramasser sans gêner les autres couloirs.',
        'Le receveur peut prendre son élan dans la zone d’élan (10 m avant), mais la transmission doit avoir lieu dans les 20 m.',
        'Rester dans son couloir après la transmission jusqu’au dégagement complet des adversaires.'
      ],
      dimensions: 'Couloirs de 1,22 m · Zone de pré-élan 10 m + Zone de transmission 20 m (total 30 m).',
      warmups: [
        'Échanges de témoin en marchant puis en trottinant en file (main droite → main gauche).',
        'Gammes de vitesse axées sur le maintien du regard vers l’avant pendant le geste du bras.',
        'Réactions de départ au signal sonore et visuel avec témoin en main.'
      ],
      cyclePlan: [
        { session: 1, focus: 'Diagnostic en duo 2×50m : identifier les arrêts lors du passage du témoin.' },
        { session: 2, focus: 'Technique de transmission à l’aveugle (main droite du donneur vers main gauche du receveur).' },
        { session: 3, focus: 'Signal sonore (« Hop ! ») et ouverture franche de la main receveuse.' },
        { session: 4, focus: 'Prise de marque au sol et déclenchement du receveur à pleine vitesse.' },
        { session: 5, focus: 'Synchronisation des vitesses dans la zone de 20 mètres.' },
        { session: 6, focus: 'Enchaînement complet donneur-receveur en ligne droite (duo).' },
        { session: 7, focus: 'Passage en virage : course à la corde vs couloir extérieur.' },
        { session: 8, focus: 'Relais par équipes de 4 : placement selon profils (départ, virages, ligne droite).' },
        { session: 9, focus: 'Gestion du stress compétitif et passages propres sous pression.' },
        { session: 10, focus: 'Optimisation du temps collectif vs somme des temps individuels.' },
        { session: 11, focus: 'Répétition chronométrée avec juges de zone.' },
        { session: 12, focus: 'Évaluation sommative 4×50m / 4×60m (ou duo) + grille d’observation.' }
      ]
    },
    evaluationGrid: {
      perfLabel: 'Performance',
      procLabel: 'Processus',
      criteria: [
        { name: 'Départ', positive: 'Réactif', negative: 'Lent' },
        { name: 'Course', positive: 'Rapide', negative: 'Lente' },
        { name: 'Transmission', positive: 'Réussie', negative: 'Ratée' },
        { name: 'Zone', positive: 'Respectée', negative: 'Faute' }
      ]
    },
    securityAndInclusion: {
      safetyRules: [
        'Utiliser des témoins en mousse ou plastique léger à bords lisses.',
        'Ne jamais couper un couloir voisin juste après avoir donné le témoin.',
        'Maintenir l’attention visuelle du receveur vers l’avant dès que le signal de départ est franchi.'
      ],
      inclusionGirls: 'Composer des quatuors équilibrés ou mixtes où l’efficacité technique de la transmission rapporte autant que la vitesse brute.',
      exemptedStudents: 'Juge de zone de transmission (entrée/sortie des 20 m), starter, chronométreur.',
      largeClasses: 'Travailler par vagues en couloirs sur navette 2×40m ou 4×50m sur piste balisée.'
    }
  },
  {
    id: 'duree',
    order: 10,
    name: 'Course de Durée',
    shortCode: 'CD',
    category: 'Athlétisme',
    themes: ['Régularité d’allure & VMA', 'Fractionné court & intermittent', 'Gestion de l’effort & Respiration', 'Tactique de course 600m/1000m'],
    qrUrl: 'https://profeps.ma/calculateur-vma.html',
    qrLabel: 'Calculateur VMA & Allures',
    overview: {
      rules: [
        'Courir sans marcher sur l’ensemble de la distance ou durée imposée (ex. 600 m F / 1000 m G).',
        'Respecter les zones de passage ou les temps intermédiaires annoncés pour valider la régularité.',
        'Départ groupé sans bousculade ; dépassement autorisé par l’extérieur uniquement.',
        'Récupération active (marche lente) obligatoire après l’effort — ne jamais s’allonger brutalement.'
      ],
      dimensions: 'Piste ovale 200 m ou 400 m (ou parcours balisé de 200 m avec plots tous les 25 m / 50 m).',
      warmups: [
        'Footing progressif de 5 minutes en aisance respiratoire (pouvoir parler).',
        'Éducatifs de posture économique (alignement buste, déroulé pied, relâchement épaules).',
        '2 accélérations progressives de 60 m à allure cible.'
      ],
      cyclePlan: [
        { session: 1, focus: 'Test de référence VMA (Demi-Cooper 6 min ou Vameval) pour constituer les groupes d’allure.' },
        { session: 2, focus: 'Découverte des sensations d’allure (80 %, 90 %, 100 % VMA) sur plots.' },
        { session: 3, focus: 'Travail intermittent 30"-30" à 100–105 % VMA par groupes de niveau.' },
        { session: 4, focus: 'Course régulière par paliers sonores : supprimer les départs trop rapides.' },
        { session: 5, focus: 'Intermittent moyen (200 m / 300 m) avec temps de passage contrôlés.' },
        { session: 6, focus: 'Respiration rythmée, foulée économique et relâchement des bras.' },
        { session: 7, focus: 'Travail à allure spécifique épreuve (105–110 % VMA) sur 2×400m / 3×300m.' },
        { session: 8, focus: 'Contrat d’allure personnel : annoncer et tenir son temps de passage.' },
        { session: 9, focus: 'Gestion du dernier tiers de course et accélération progressive (finish).' },
        { session: 10, focus: 'Course en binôme : un coureur + un coach chronométreur qui régule l’allure.' },
        { session: 11, focus: 'Répétition générale sur distance de référence (1000 m G / 600 m F).' },
        { session: 12, focus: 'Évaluation sommative chronométrée + régularité sur grille d’observation.' }
      ]
    },
    evaluationGrid: {
      perfLabel: 'Performance',
      procLabel: 'Processus',
      criteria: [
        { name: 'Régularité', positive: 'Constante', negative: 'Variable' },
        { name: 'Allure', positive: 'Adaptée', negative: 'Inadaptée' },
        { name: 'Posture', positive: 'Correcte', negative: 'Effondrée' },
        { name: 'Finish', positive: 'Accéléré', negative: 'Ralenti' }
      ]
    },
    securityAndInclusion: {
      safetyRules: [
        'Adapter l’intensité en période de forte chaleur ou de jeûne ; prévoir hydratation et ombre si possible.',
        'Surveiller les signes d’essoufflement excessif ou de vertige ; autoriser un ralentissement encadré.',
        'Imposer une phase de retour au calme (marche + étirements doux) après chaque bloc intense.'
      ],
      inclusionGirls: 'Les groupes par % de VMA permettent à chaque élève de courir à son niveau physiologique exact sans comparaison injuste.',
      exemptedStudents: 'Gestion du chrono central, annonce des temps de passage aux 100 m / 200 m et relevé de régularité.',
      largeClasses: 'Organiser deux vagues (Vague A court, Vague B observe et note les temps de passage, puis inversion).'
    }
  },
  {
    id: 'longueur',
    order: 11,
    name: 'Saut en Longueur',
    shortCode: 'SL',
    category: 'Athlétisme',
    themes: ['Course d’élan & Étalonnage', 'Impulsion dynamique sur planche', 'Suspension & Équilibre aérien', 'Réception fosse & Ramener'],
    qrUrl: 'https://profeps.ma/aps-saut-longueur-triple-saut-eps-maroc.html',
    qrLabel: 'Ressources Saut en Longueur',
    overview: {
      rules: [
        'L’impulsion doit être donnée sur un seul pied avant la ligne limite de la planche (mordu si dépassée).',
        'La mesure s’effectue perpendiculairement depuis l’empreinte la plus proche de la planche dans le sable.',
        'Sortir de la fosse obligatoirement vers l’avant ou les côtés, jamais en reculant dans ses traces.',
        '3 essais réglementaires retenus (meilleur saut validé).'
      ],
      dimensions: 'Piste d’élan 30–40 m × 1,22 m · Planche d’appel 20 cm (ou zone 50 cm en initiation) · Fosse 9 × 2,75 m.',
      warmups: [
        'Bondissements alternés, cloche-pied sur pied d’appel et sauts de haies basses.',
        'Étalonnage progressif de la course d’élan à rebours depuis la planche.',
        'Mobilité des chevilles et activation des quadriceps/fessiers.'
      ],
      cyclePlan: [
        { session: 1, focus: 'Diagnostic : identifier son pied d’appel et réaliser un saut complet mesuré.' },
        { session: 2, focus: 'Construire une course d’élan progressive et régulière (8 à 12 appuis).' },
        { session: 3, focus: 'Étalonnage de la marque de départ : arriver sur la planche sans piétiner.' },
        { session: 4, focus: 'Placement du bassin haut et avant-dernière foulée rasante (rythme ta-ta-Boum).' },
        { session: 5, focus: 'Impulsion vers l’avant-haut : poussée complète jambe d’appel + genou libre haut.' },
        { session: 6, focus: 'Fixation des bras et équilibre en suspension (position de fente ou ciseaux).' },
        { session: 7, focus: 'Projection des jambes vers l’avant et ramené efficace dans le sable.' },
        { session: 8, focus: 'Enchaîner vitesse maximale d’élan et impulsion sans ralentir.' },
        { session: 9, focus: 'Régulation individuelle des marques en fonction de la vitesse.' },
        { session: 10, focus: 'Concours par binômes (mesure, ratissage et vérification du mordu).' },
        { session: 11, focus: 'Répétition des 3 essais en conditions de concours officiel.' },
        { session: 12, focus: 'Évaluation sommative (meilleure performance mesurée + grille processus).' }
      ]
    },
    evaluationGrid: {
      perfLabel: 'Performance',
      procLabel: 'Processus',
      criteria: [
        { name: 'Course', positive: 'Accélérée', negative: 'Irrégulière' },
        { name: 'Impulsion', positive: 'Sur planche', negative: 'Mordu' },
        { name: 'Envol', positive: 'Équilibré', negative: 'Déséquil.' },
        { name: 'Réception', positive: 'Stable', negative: 'Chute' }
      ]
    },
    securityAndInclusion: {
      safetyRules: [
        'Retourner et ratisser soigneusement le sable avant chaque séance (retirer pierres ou objets durs).',
        'Interdire strictement à quiconque de traverser la piste d’élan pendant la course d’un sauteur.',
        'Placer la zone d’appel à distance sécuritaire du bord de la fosse pour éviter d’atterrir sur le ciment.'
      ],
      inclusionGirls: 'Proposer une zone d’appel élargie au début du cycle pour sécuriser la réussite avant d’affiner sur planche de 20 cm.',
      exemptedStudents: 'Juge de planche (mordu), mesureur au décamètre, secrétaire de concours et ratisseur.',
      largeClasses: 'Organiser deux colonnes parallèles ou associer atelier d’élan/étalonnage sur piste annexe pendant les sauts en fosse.'
    }
  },
  {
    id: 'hauteur',
    order: 12,
    name: 'Saut en Hauteur',
    shortCode: 'SH',
    category: 'Athlétisme',
    themes: ['Course d’élan en J / courbe', 'Impulsion pied extérieur & Montée genou', 'Franchissement dorsal Fosbury', 'Réception sécurisée sur tapis'],
    qrUrl: 'https://profeps.ma/aps-saut-hauteur-fosbury-eps-maroc.html',
    qrLabel: 'Ressources Saut en Hauteur',
    overview: {
      rules: [
        'L’impulsion s’effectue obligatoirement sur un seul pied.',
        'Le saut est nul si la barre tombe sous l’action du sauteur ou si celui-ci touche le tapis sans avoir franchi le plan des poteaux.',
        'Élimination après 3 échecs consécutifs à une même hauteur.',
        'Réception impérative sur le dos/épaules (Fosbury) ou sur les pieds (ciseau) — jamais sur la nuque.'
      ],
      dimensions: 'Aire d’élan en éventail ≥ 15 m · Poteaux espacés de 4 m · Matelas de réception min. 5 × 3 m × 60 cm.',
      warmups: [
        'Courses en cercle et en huit (slalom courbe) pour sentir l’inclinaison centrifuge du corps.',
        'Impulsions verticales rythmées avec montée explosive du genou libre et des bras.',
        'Pont dorsal léger et gainage de la ceinture pelvienne.'
      ],
      cyclePlan: [
        { session: 1, focus: 'Découverte et sécurité : réception dorsale depuis caisse basse et identification du pied d’appel.' },
        { session: 2, focus: 'Saut en ciseau costal avec impulsion verticale et réception debout.' },
        { session: 3, focus: 'Course d’élan en J (partie rectiligne puis courbe) balisée par des plots.' },
        { session: 4, focus: 'Impulsion dynamique du pied extérieur (le plus loin du tapis) + montée du genou.' },
        { session: 5, focus: 'Rotation dorsale naturelle en fin d’impulsion avec élastique.' },
        { session: 6, focus: 'Franchissement en pont dorsal : basculer les épaules et relever les jambes.' },
        { session: 7, focus: 'Synchronisation bras-genou libre à la prise d’appel.' },
        { session: 8, focus: 'Passage progressif de l’élastique à la barre rigide sécurisée.' },
        { session: 9, focus: 'Étalonnage fin de la course en J (7 à 9 appuis).' },
        { session: 10, focus: 'Gestion du concours : choix de la barre de départ et gestion des essais.' },
        { session: 11, focus: 'Concours blanc avec juges élèves et fiche d’observation.' },
        { session: 12, focus: 'Évaluation sommative sur barème hauteur + grille processus.' }
      ]
    },
    evaluationGrid: {
      perfLabel: 'Performance',
      procLabel: 'Processus',
      criteria: [
        { name: 'Course', positive: 'Courbe', negative: 'Droite' },
        { name: 'Impulsion', positive: 'Pied ext.', negative: 'Autre' },
        { name: 'Franchis.', positive: 'Dorsal', negative: 'Autre' },
        { name: 'Réception', positive: 'Dos', negative: 'Danger' }
      ]
    },
    securityAndInclusion: {
      safetyRules: [
        'Utiliser un élastique souple pendant toute la phase d’apprentissage technique avant de passer à la barre.',
        'Vérifier la jonction et le sanglage des tapis de réception ainsi que la distance aux poteaux.',
        'Interdire l’entrée sur le tapis avant que le sauteur précédent ne l’ait totalement quitté.'
      ],
      inclusionGirls: 'Deux sautoirs (hauteur progressive avec élastique vs barre) éliminent la peur du choc et favorisent l’engagement.',
      exemptedStudents: 'Remise en place de la barre, mesure à la toise, tenue de la feuille de concours et contrôle de la courbe.',
      largeClasses: 'Dédoubler sur deux ateliers : sautoir principal avec élastique + atelier course courbe et impulsions sur tapis bas.'
    }
  },
  {
    id: 'poids',
    order: 13,
    name: 'Lancer de Poids',
    shortCode: 'LP',
    category: 'Athlétisme',
    themes: ['Tenue au cou & Placement', 'Élan en translation / O’Brien', 'Blocage & Chaîne motrice', 'Lâcher haut & Rattrapage'],
    qrUrl: 'https://profeps.ma/aps-lancer-poids-eps-maroc.html',
    qrLabel: 'Ressources Lancer de Poids',
    overview: {
      rules: [
        'Le poids doit rester collé au cou (sous le menton, coude haut) jusqu’au déclenchement du lancer — tout lancer en « fouetté » ou derrière l’épaule est nul.',
        'Le lanceur doit quitter le cercle par la moitié arrière uniquement après l’impact du poids.',
        'Interdiction de marcher sur le dessus du butoir ou de sortir du cercle avant la chute de l’engin.',
        'L’engin doit retomber entièrement à l’intérieur du secteur de 34,92°.'
      ],
      dimensions: 'Cercle 2,135 m de diamètre · Butoir haut de 10 cm · Secteur d’atterrissage de 34,92°.',
      warmups: [
        'Mobilisation des poignets, doigts, épaules, hanches et chevilles.',
        'Poussées bilatérales puis unilatérales avec médecine-balls légers (1 à 2 kg).',
        'Gammes d’équilibre sur un pied et sursauts rasants en arrière.'
      ],
      cyclePlan: [
        { session: 1, focus: 'Sécurité absolue de l’aire de lancer, tenue réglementaire au cou et diagnostic sans élan.' },
        { session: 2, focus: 'Lancer de face : poussée des jambes, rotation du bassin et extension complète du bras.' },
        { session: 3, focus: 'Lancer de profil : chemin d’accélération long et blocage du côté gauche (pour droitier).' },
        { session: 4, focus: 'Placement dos au secteur et ouverture bassin → buste → épaule → bras.' },
        { session: 5, focus: 'Découverte du sursaut rasant en translation (pas chassé / O’Brien) à vide.' },
        { session: 6, focus: 'Coordination élan en translation + double appui solide avant le lancer.' },
        { session: 7, focus: 'Angle d’envol optimal (~38° à 42°) à l’aide d’un élastique ou cible haute.' },
        { session: 8, focus: 'Rattrapage d’équilibre après le lâcher sans mordre le butoir.' },
        { session: 9, focus: 'Enchaînement fluide complet dans le cercle réglementaire.' },
        { session: 10, focus: 'Régulation par binômes : observation du coude haut et du blocage.' },
        { session: 11, focus: 'Concours préparatoire avec mesure et respect de la sortie arrière.' },
        { session: 12, focus: 'Évaluation sommative (meilleur jet mesuré sur 3 essais + grille processus).' }
      ]
    },
    evaluationGrid: {
      perfLabel: 'Performance',
      procLabel: 'Processus',
      criteria: [
        { name: 'Position', positive: 'Dos aire', negative: 'Face' },
        { name: 'Tenue', positive: 'Au cou', negative: 'Éloigné' },
        { name: 'Poussée', positive: 'Complète', negative: 'Partielle' },
        { name: 'Équilibre', positive: 'Stable', negative: 'Chute' }
      ]
    },
    securityAndInclusion: {
      safetyRules: [
        'Aucun élève ne doit jamais se trouver dans le secteur de lancer ; ramassage uniquement au signal sonore collectif.',
        'Rapporter le poids en le portant à deux mains ou en le faisant rouler — jamais en le relançant vers les camarades.',
        'Respecter les masses adaptées (3 kg / 4 kg / 5 kg) pour préserver l’épaule et le poignet.'
      ],
      inclusionGirls: 'Adapter la masse de l’engin (3 kg ou médecine-ball 2 kg en initiation) pour privilégier la vitesse de poussée plutôt que la force brute.',
      exemptedStudents: 'Chef de sécurité du secteur, mesureur au décamètre, juge de mordu/sortie arrière et secrétaire.',
      largeClasses: 'Travailler en vagues face à un seul sens de lancer sécurisé, avec ligne d’attente 5 m derrière les cercles.'
    }
  },
  {
    id: 'ppg',
    order: 14,
    name: 'PPG — Circuits & Parcours Physiques',
    shortCode: 'PP',
    category: 'Préparation & Jeux',
    themes: ['Circuits HIIT & Cardio', 'Parcours motricité & coordination', 'Gainage & Renforcement poids de corps', 'Vitesse, Agilité & Pliométrie'],
    qrUrl: 'https://profeps.ma/generateur-intermittent-hiit-cod.html',
    qrLabel: 'Générateur HIIT & Circuits PPG',
    overview: {
      rules: [
        'Privilégier systématiquement la qualité technique et l’alignement postural avant la vitesse ou le nombre de répétitions.',
        'Respecter strictement les ratios effort / récupération (ex. 20"/20", 30"/15", 30"/30").',
        'Adapter l’option d’exercice (facile / standard / avancé) à sa propre capacité du jour.',
        'Effectuer un retour au calme progressif et s’hydrater entre les blocs.'
      ],
      dimensions: 'Espace polyvalent 20 × 15 m ou plateau sportif complet organisé en 6 à 10 ateliers balisés.',
      warmups: [
        'Activation cardio-respiratoire progressive de 4 minutes (pas chassés, montées de genoux, jumping jacks).',
        'Mobilité articulaire dynamique des chevilles, genoux, hanches, rachis et épaules.',
        'Répétition technique à faible intensité des principaux mouvements du circuit.'
      ],
      cyclePlan: [
        { session: 1, focus: 'Bilan moteur initial : gainage, pompes adaptées, squats, navette et souplesse.' },
        { session: 2, focus: 'Apprentissage des postures fondamentales (squat, fente, planche, pompe).' },
        { session: 3, focus: 'Circuit Tabata (20"/10") à faible impact et maîtrise respiratoire.' },
        { session: 4, focus: 'Parcours de coordination, échelle de rythme et changements de direction (COD).' },
        { session: 5, focus: 'Gainage dynamique multi-plans (frontal, dorsal, latéral, anti-rotation).' },
        { session: 6, focus: 'Circuit training en binôme (travail / observation et comptage actif).' },
        { session: 7, focus: 'Pliométrie basse et réactivité des appuis (cerceaux, mini-haies).' },
        { session: 8, focus: 'Parcours mixte force + cardio sur demi-terrain.' },
        { session: 9, focus: 'Autonomie : concevoir son mini-circuit personnalisé de 4 ateliers.' },
        { session: 10, focus: 'Circuit intermittent haute intensité adapté par niveau de VMA.' },
        { session: 11, focus: 'Défi collectif en relais par équipes sur parcours d’obstacles.' },
        { session: 12, focus: 'Bilan de progression final et évaluation de la maîtrise posturale sur grille.' }
      ]
    },
    evaluationGrid: {
      perfLabel: 'Volume / Intens.',
      procLabel: 'Maîtrise Tech.',
      criteria: [
        { name: 'Posture', positive: 'Alignée', negative: 'Cambrée' },
        { name: 'Rythme', positive: 'Régulier', negative: 'Haché' },
        { name: 'Amplitude', positive: 'Complète', negative: 'Partielle' },
        { name: 'Respiration', positive: 'Contrôlée', negative: 'Bloquée' }
      ]
    },
    securityAndInclusion: {
      safetyRules: [
        'Proscrire toute flexion lombaire arrondie, hyper-extension du dos en gainage ou genoux rentrant vers l’intérieur en squat.',
        'Espacer suffisamment les ateliers (minimum 2,5 m) pour éviter toute collision en déplacement rapide.',
        'Prévoir des tapis individuels pour tous les exercices au sol.'
      ],
      inclusionGirls: 'Offrir systématiquement 3 niveaux d’exécution sur chaque atelier pour permettre un progrès réel sans mise en échec.',
      exemptedStudents: 'Coach chrono (gestion des bip d’effort/récupération), correcteur postural sur fiche et comptabilisation des tours.',
      largeClasses: 'Installer 8 à 10 ateliers en boucle avec 3 à 4 élèves par poste (ou binômes alternant travail et coaching).'
    }
  },
  {
    id: 'jeux',
    order: 15,
    name: 'Jeux Ludiques & Collectifs',
    shortCode: 'JL',
    category: 'Préparation & Jeux',
    themes: ['Jeux de poursuite & esquive', 'Jeux d’adresse & cibles', 'Jeux d’opposition coopérative', 'Jeux de transition & retour au calme'],
    qrUrl: 'https://profeps.ma/hub-aps-sports-eps-maroc.html',
    qrLabel: 'Portail Sports & Jeux EPS',
    overview: {
      rules: [
        'Respect strict des limites du terrain et du signal d’arrêt immédiat (coup de sifflet).',
        'Fair-play et auto-arbitrage honnête (reconnaître quand on est touché ou sorti).',
        'Sécurité des contacts : toucher franc à plat avec la main (aucune bousculade ni tirage de maillot).',
        'Participation active de tous les équipiers pour valider les points collectifs.'
      ],
      dimensions: 'Aire modulable de 15 × 15 m à 40 × 20 m selon l’effectif et le matériel disponible.',
      warmups: [
        'Déplacements libres avec changements de direction et réactions aux signaux visuels/sonores.',
        'Manipulation de balles ou foulards en petit groupe pour éveiller la vigilance périphérique.',
        'Échauffement articulaire ludique en miroir par deux.'
      ],
      cyclePlan: [
        { session: 1, focus: 'Jeux de prise d’information périphérique et esquive sans collision.' },
        { session: 2, focus: 'Jeux de réaction rapide et changement de statut attaque/défense.' },
        { session: 3, focus: 'Jeux de coopération et transport collectif sans perte d’engin.' },
        { session: 4, focus: 'Jeux de cibles fixes et mobiles (précision sous pression temporelle).' },
        { session: 5, focus: 'Jeux de conquête d’objets et défense de territoire.' },
        { session: 6, focus: 'Jeux de passes et démarquage transférables aux sports collectifs.' },
        { session: 7, focus: 'Relais ludiques d’adresse et coordination en équipe.' },
        { session: 8, focus: 'Jeux d’opposition paradoxale ou multi-équipes (3 camps).' },
        { session: 9, focus: 'Création de variantes de règles par les élèves pour réguler l’équilibre.' },
        { session: 10, focus: 'Grands jeux collectifs de stratégie et communication non verbale.' },
        { session: 11, focus: 'Olympiades inter-équipes mêlant adresse, vitesse et coopération.' },
        { session: 12, focus: 'Tournoi final festif et auto-évaluation des rôles sociaux sur grille.' }
      ]
    },
    evaluationGrid: {
      perfLabel: 'Efficacité Jeu',
      procLabel: 'Coopération',
      criteria: [
        { name: 'Vigilance', positive: 'Attentif', negative: 'Distrait' },
        { name: 'Déplacement', positive: 'Agile', negative: 'Statique' },
        { name: 'Coopération', positive: 'Solidaire', negative: 'Individuel' },
        { name: 'Fair-play', positive: 'Respectueux', negative: 'Conteste' }
      ]
    },
    securityAndInclusion: {
      safetyRules: [
        'Dans les jeux de balle aux prisonniers ou cibles mobiles, viser exclusivement sous la ligne des épaules.',
        'Enlever les objets dangereux et proscrire les glissades ou blocages aux chevilles.',
        'Adapter la taille de l’aire de jeu à l’effectif pour éviter les chocs frontaux.'
      ],
      inclusionGirls: 'Mettre en place des règles de double score quand toute l’équipe a touché l’objet ou participé à l’action.',
      exemptedStudents: 'Arbitre de zone, maître du jeu, chronométreur des manches et gestionnaire du tableau de score.',
      largeClasses: 'Scinder la classe en 2 terrains de 15–20 joueurs ou 4 équipes tournant en formule mini-championnat.'
    }
  }
];
