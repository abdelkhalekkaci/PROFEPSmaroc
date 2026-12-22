// Unifie les grilles d'évaluation sommative du site sur le barème officiel des OP (cf. scripts/lib/grille-op.mjs) :
// performance + processus + comportemental + conceptuel = 20, points selon le niveau (1AC → 2e Bac).
// Chaque grille garde les critères de sa page, répartis dans les 4 composantes. Idempotent (marqueurs GRILLE_OP).
import fs from 'node:fs';
import { grilleOP, COLLEGE, LYCEE, TOUS } from './lib/grille-op.mjs';

const CONC = {
  badminton: ['Règles et principes du jeu', 'Règles du simple (service, zones, let, faute de filet), nom des frappes (dégagé, amorti, smash) et principe « jouer loin de l’adversaire », expliqués à l’oral ou dans un court questionnaire'],
  basket: ['Règles et principes du jeu', 'Règles (marcher, reprise de dribble, contacts, 3 secondes), vocabulaire (démarquage, écran, contre-attaque) et principes d’attaque et de défense, expliqués à l’oral ou dans un court questionnaire'],
  basket3x3: ['Règles et principes du 3x3', 'Check ball, sortie derrière l’arc après un changement de possession, valeur des paniers (1 et 2 points), shot clock de 12 s et principes du surnombre'],
  handball: ['Règles et principes du jeu', 'Règles (zone, marcher, reprise de dribble, passage en force), vocabulaire et principes d’attaque et de défense, expliqués à l’oral ou dans un court questionnaire'],
  volley: ['Règles et principes du jeu', 'Règles (3 touches, rotation, filet, service), rôle de chaque joueur dans la chaîne réception-passe-attaque, expliqués à l’oral ou dans un court questionnaire'],
  beach: ['Règles et principes du 2 contre 2', 'Touches autorisées, filet, changement de côté, signaux de main et annonces, occupation du terrain à deux'],
  football: ['Règles et principes du jeu', 'Lois du jeu adaptées (fautes, touche, corner, hors-jeu simplifié) et principes collectifs (largeur, profondeur, soutien), expliqués à l’oral ou dans un court questionnaire'],
  rugby: ['Règles et principes du jeu', 'Règles de sécurité et de jeu (en-avant, hors-jeu, tag ou plaquage autorisé) et principes « avancer, soutenir, continuer », expliqués à l’oral ou dans un court questionnaire'],
  tt: ['Règles et principes du jeu', 'Règles du service et du décompte des points, nom des coups (coup droit, revers, effets) et principes tactiques, expliqués à l’oral ou dans un court questionnaire'],
  duree: ['Connaissances sur l’effort', 'Calculer son allure à partir de sa VMA, lire ses temps de passage, citer les repères de l’effort (souffle, fréquence cardiaque) et expliquer son projet'],
  vitesse: ['Connaissances sur la course', 'Règles du départ (positions, faux départ, couloir), repères techniques (inclinaison, fréquence, relâchement) et lecture de son temps'],
};

// [fichier, id, clé de repérage (texte présent dans la table d'origine), options de grilleOP]
const GRILLES = [
  // ---- cycles collège / lycée (8 pages) ----
  ['cycle-badminton-college-eps-maroc.html', 'bad-c', 'Critères de réalisation (technique)', { famille: 'renvoi', niveaux: COLLEGE, lignes: {
    perf: [['Maîtrise technique', 'Prise universelle correcte ; service bas réglementaire ; coup droit et revers différenciés ; déplacements (fente avant, pas chassés) et retour au centre']],
    proc: [['Gestion tactique du duel', 'Points marqués en exploitant les espaces libres ; variation des trajectoires (long / court) ; ratio échanges gagnés / fautes directes']],
    comp: [['Rôles sociaux et attitude', 'Arbitrage correct (service, let, out, faute de filet) ; marquage du score ; respect de l’adversaire et du matériel']],
    conc: [CONC.badminton] } }],
  ['cycle-badminton-lycee-eps-maroc.html', 'bad-l', 'Critères de réalisation (technique)', { famille: 'renvoi', niveaux: LYCEE, lignes: {
    perf: [['Maîtrise technique', 'Service bas et haut ajustés ; coup droit et revers en déplacement réel ; smash contrôlé sur volant haut ; amorti près du filet']],
    proc: [['Gestion tactique du duel', 'Construction du point par variations de trajectoires (court-long, croisé-long de ligne) ; exploitation des espaces libres ; ciblage des zones de fragilité adverses ; ratio points gagnants / fautes directes']],
    comp: [['Rôles sociaux et attitude', 'Arbitrage seul aux règles BWF adaptées (service, let, out, faute de filet) ; feuille de score tenue ; observation d’un camarade avec fiche tactique ; respect de l’adversaire']],
    conc: [CONC.badminton] } }],
  ['cycle-basketball-college-eps-maroc.html', 'bb-c', 'Critères de réalisation (technique)', { famille: 'collectif', niveaux: COLLEGE, lignes: {
    perf: [['Jeu individuel (technique)', 'Qualité du dribble (tête levée, main faible utilisée) ; passe précise (poitrine ou rebond) ; tir en course (coordination double pas + tir)']],
    proc: [['Jeu collectif (efficacité de l’équipe)', 'Paniers marqués ; passes décisives ; rapport bons choix / mauvais choix (tirer, passer, dribbler)']],
    comp: [['Rôles sociaux et attitude', 'Arbitrage correct (marcher, reprise, fautes) ; observation et conseil ; respect des règles']],
    conc: [CONC.basket] } }],
  ['cycle-basketball-lycee-eps-maroc.html', 'bb-l', 'Critères de réalisation (technique)', { famille: 'collectif', niveaux: LYCEE, lignes: {
    perf: [['Jeu individuel (technique)', 'Tir en course et en suspension précis ; passe ajustée (poitrine, rebond, baseball) ; dribble de débordement ; pose d’écran']],
    proc: [['Jeu collectif (tactique et efficacité)', 'Ratio tirs cadrés / tentés ; contre-attaques réussies ; exploitation de l’écran ; qualité de la défense homme à homme (sur son joueur, en aide)']],
    comp: [['Rôles sociaux et attitude', 'Arbitrage complet ; feuille de match et chronométrage ; observation technico-tactique ; respect des consignes tactiques']],
    conc: [CONC.basket] } }],
  ['cycle-handball-college-eps-maroc.html', 'hb-c', 'Critères de réalisation (technique)', { famille: 'collectif', niveaux: COLLEGE, lignes: {
    perf: [['Jeu individuel (technique)', 'Qualité de la passe (passe à bras cassé, précision) ; qualité du dribble (tête levée, changement de direction) ; tir en course (enchaînement 3 pas + armé du bras)']],
    proc: [['Jeu collectif (efficacité de l’équipe)', 'Passes décisives ; buts marqués ; rapport tirs cadrés / tirs totaux']],
    comp: [['Rôles sociaux et attitude', 'Arbitrage correct ; communication avec les partenaires ; respect des règles et des adversaires']],
    conc: [CONC.handball] } }],
  ['cycle-handball-lycee-eps-maroc.html', 'hb-l', 'Critères de réalisation (technique)', { famille: 'collectif', niveaux: LYCEE, lignes: {
    perf: [['Jeu individuel (technique)', 'Passe à bras cassé précise, dribble tête levée, tir en suspension (6 m et 9 m), armé correct']],
    proc: [['Jeu collectif (tactique et efficacité)', 'Tirs cadrés / tentés ; montées de balle réussies ; qualité du repli défensif ; occupation de son rôle']],
    comp: [['Rôles sociaux et attitude', 'Arbitrage complet (marcher, double, faute offensive, zone) ; feuille de match ; observation tactique d’un équipier']],
    conc: [CONC.handball] } }],
  ['cycle-volleyball-college-eps-maroc.html', 'vb-c', 'Critères de réalisation (technique)', { famille: 'collectif', niveaux: COLLEGE, lignes: {
    perf: [['Jeu individuel (technique)', 'Qualité de la passe haute (placement des mains, extension du corps) ; qualité de la manchette (avant-bras joints, plateforme fixe) ; service par en bas régulier']],
    proc: [['Jeu collectif (efficacité de l’équipe)', 'Passes consécutives en match ; services réussis ; capacité à maintenir l’échange']],
    comp: [['Rôles sociaux et attitude', 'Arbitrage correct ; observation et conseil à un partenaire ; respect des règles et des adversaires']],
    conc: [CONC.volley] } }],
  ['cycle-volleyball-lycee-eps-maroc.html', 'vb-l', 'Critères de réalisation (technique)', { famille: 'collectif', niveaux: LYCEE, lignes: {
    perf: [['Jeu individuel (technique)', 'Qualité de la manchette et de la passe haute ; service par en haut réglementaire ; attaque orientée']],
    proc: [['Jeu collectif (efficacité collective)', 'Échanges avec chaîne complète réception-passe-attaque ; attaques placées dans un espace libre ; ratio points gagnés / fautes directes']],
    comp: [['Rôles sociaux et attitude', 'Arbitrage complet (service, let, filet, empiétement) ; tenue de la feuille de match ; coaching et observation sur un match']],
    conc: [CONC.volley] } }],
  // ---- course de durée (fiche PDF) ----
  ['cycle-course-de-duree-eps-college-lycee-pdf.html', 'cd-c', 'Grille collège sur 20', { famille: 'athle', niveaux: ['3AC'], caption: 'Grille collège (3e année) sur 20, barème des OP 2009.', lignes: {
    perf: [['Performance', 'Distance parcourue au regard de sa VMA']],
    proc: [['Respect du projet', 'Écart entre distance annoncée et distance réalisée'], ['Régularité', 'Écart entre les temps de passage']],
    comp: [['Attitude et rôles', 'S’échauffer seul, observer un camarade, respecter les consignes']],
    conc: [['Connaissances sur l’effort', 'Calculer son allure à partir de sa VMA, lire ses temps de passage, expliquer son projet']] } }],
  ['cycle-course-de-duree-eps-college-lycee-pdf.html', 'cd-l', 'Grille lycée sur 20', { famille: 'athle', niveaux: ['TC'], caption: 'Grille lycée (tronc commun) sur 20, barème des OP 2007.', lignes: {
    perf: [['Performance', 'Respect des allures choisies (écart prévu / réalisé)']],
    proc: [['Pertinence du projet', 'Cohérence entre le mobile, la VMA et les allures choisies, tenue de chaque allure']],
    comp: [['Attitude et rôles', 'Échauffement autonome, rôle d’observateur']],
    conc: [['Analyse de sa course', 'Lecture des sensations et des temps, ajustements proposés à partir de sa VMA']] } }],
  // ---- articles ----
  ['article-football-eps.html', 'foot', 'Conduite de balle, passe, tir, contrôle', { famille: 'collectif', niveaux: TOUS, lignes: {
    perf: [['Jeu individuel : conduite de balle, passe, tir, contrôle', 'Qualité des enchaînements, précision des passes, efficacité au tir']],
    proc: [['Jeu collectif : placement, prise de décision, lecture du jeu', 'Se démarquer, choisir la bonne option, occuper l’espace avec ses partenaires']],
    comp: [['Respect des règles, fair-play, communication', 'Prise en charge des rôles (capitaine, arbitre), attitude positive']],
    conc: [CONC.football] } }],
  ['article-rugby-eps-maroc.html', 'rugby', 'Passe, r&eacute;ception, course avec ballon', { famille: 'collectif', niveaux: TOUS, lignes: {
    perf: [['Jeu individuel : passe, réception, course avec ballon, évitement', 'Qualité des passes (précision, rotation), réception sûre, protection du ballon, appuis et feintes']],
    proc: [['Jeu collectif : placement, soutien, prise de décision, lecture du jeu', 'Se placer en soutien, lire les espaces libres, choisir passe ou course, enchaîner les phases']],
    comp: [['Respect des règles, fair-play, sécurité, communication', 'Règles de sécurité appliquées, respect de l’adversaire et de l’arbitre, communication avec les partenaires']],
    conc: [CONC.rugby] } }],
  ['article-handball-eps.html', 'hand', 'Indicateurs de niveau 1', { famille: 'collectif', niveaux: TOUS, lignes: {
    perf: [['Jeu individuel : passes, déplacements, tir', 'Niveau 1 : passe réussie à 3 m, tir cadré, dribble sans perte de balle. Niveau 2 : passe précise sous pression, tir puissant et cadré, enchaînement dribble-tir']],
    proc: [['Jeu collectif : lecture du jeu, décision, espace', 'Niveau 1 : passe au partenaire libre, se démarque, joue vers l’avant. Niveau 2 : crée des espaces, anticipe, utilise la largeur et la profondeur']],
    comp: [['Application du règlement et rôles', 'Niveau 1 : respecte les règles de base (zone, pas, possession). Niveau 2 : arbitre correctement un match']],
    conc: [['Règles et principes du jeu', 'Explique les règles appliquées (zone, marcher, reprise de dribble, passage en force) et les principes d’attaque et de défense']] } }],
  ['article-tennis-de-table-eps.html', 'tt', 'Qualité des coups, déplacements, précision', { famille: 'renvoi', niveaux: TOUS, lignes: {
    perf: [['Qualité des coups, déplacements, précision', 'Niveau 1 : renvoie la balle, service correct, déplacements de base. Niveau 2 : variété des coups, déplacements fluides, précision']],
    proc: [['Placement, choix du coup, lecture du jeu', 'Niveau 1 : joue vers l’avant, alterne coup droit et revers. Niveau 2 : place la balle, varie les effets, anticipe l’adversaire']],
    comp: [['Respect des règles, arbitrage, fair-play', 'Niveau 1 : respecte les règles et accepte les décisions. Niveau 2 : arbitre correctement, fair-play, gère ses émotions']],
    conc: [CONC.tt] } }],
  ['article-eps-coupe-du-monde-2030.html', 'cdm', 'Maîtrise de la passe', { famille: 'collectif', niveaux: TOUS, lignes: {
    perf: [['Maîtrise de la passe', 'Passe précise au pied, dirigée vers un partenaire démarqué'], ['Contrôle du ballon', 'Contrôle orienté, garde le ballon sous contrôle face à un adversaire'], ['Tir cadré', 'Au moins 2 tirs cadrés sur 5 tentatives en situation de jeu']],
    proc: [['Démarquage', 'Se déplace pour offrir une solution de passe (distance, angle)'], ['Prise de décision', 'Choisit le bon moment pour passer, dribbler ou tirer'], ['Organisation collective', 'Participe à la construction du jeu, s’implique en défense']],
    comp: [['Fair-play', 'Respecte l’adversaire et l’arbitre, accepte les décisions'], ['Rôle social', 'Assume correctement son rôle d’arbitre ou d’observateur']],
    conc: [CONC.football] } }],
  ['article-beach-volley-eps.html', 'beach', 'Avant-bras joints, trajectoire', { famille: 'collectif', niveaux: TOUS, lignes: {
    perf: [['Manchette', 'Avant-bras joints, trajectoire maîtrisée, balle envoyée vers le passeur (3 réussites sur 5)'], ['Passe haute stricte', 'Pas de double contact, prise en main neutre, direction précise (2 réussites sur 4)'], ['Service', 'Service flottant maîtrisé, dans le terrain adverse, placement après le service (3 réussites sur 5)'], ['Smash / attaque', 'Contact au-dessus du filet, direction maîtrisée, pas de faute au filet (2 réussites sur 4)']],
    proc: [['Communication et signaux', 'Annonces « mien / toi » audibles, signaux de main avant chaque attaque adverse (observés sur 10 échanges)'], ['Exploitation des espaces', 'Attaques dirigées dans les espaces libres, variation des zones d’attaque'], ['Organisation défensive', 'Couverture permanente du terrain, repositionnement après chaque action']],
    comp: [['Fair-play', 'Accepte les décisions de l’arbitre, respecte l’adversaire, gère ses erreurs'], ['Arbitrage', 'Arbitre correctement un match lors des rotations, applique les règles du beach'], ['Communication positive', 'Encourage son partenaire, se concerte entre les points, règle les conflits par le dialogue']],
    conc: [CONC.beach] } }],
  ['article-fiche-seance-athletisme-eps.html', 'athle-vit', 'Départ (technique)', { famille: 'athle', niveaux: ['TC'], lignes: {
    perf: [['Temps sur 80 m (G) / 60 m (F)', 'Barème chiffré du niveau : note maximale à G ≤ 10 s / F ≤ 9 s ; note minimale au-delà de G 14 s / F 12 s']],
    proc: [['Départ', 'Départ explosif, angle optimal, extension complète, réaction immédiate'], ['Accélération', 'Accélération progressive sur 30 à 40 m, vitesse maximale atteinte'], ['Phase de vitesse maximale', 'Relâchement, grande amplitude de foulée, bras dynamiques, corps axé']],
    comp: [['Rôles d’officiel et attitude', 'Starter, chronométreur ou juge à l’arrivée tenu avec sérieux ; échauffement autonome ; respect des consignes de sécurité']],
    conc: [CONC.vitesse] } }],
];

const files = {};
const read = (f) => (files[f] ??= fs.readFileSync('public/' + f, 'utf8'));

for (const [file, id, key, opts] of GRILLES) {
  let s = read(file);
  const mS = `<!-- GRILLE_OP_START ${id} -->`, mE = `<!-- GRILLE_OP_END ${id} -->`;
  let a, b, open;
  if (s.includes(mS)) {
    a = s.indexOf(mS); b = s.indexOf(mE) + mE.length;
    open = s.slice(a + mS.length, s.indexOf('>', a + mS.length) + 1);
  } else {
    const i = s.indexOf(key);
    if (i < 0) throw new Error(`${file} : grille « ${key} » introuvable`);
    a = s.lastIndexOf('<table', i); b = s.indexOf('</table>', i) + 8;
    open = s.slice(a, s.indexOf('>', a) + 1);
  }
  s = s.slice(0, a) + grilleOP({ id, tableOpen: open, ...opts }) + s.slice(b);
  files[file] = s;
}

// ---- textes qui annonçaient l'ancienne répartition ----
const COL = 'performance 6 + processus 8, 7 ou 6 + comportemental 3, 4 ou 5 + conceptuel 3 (1AC, 2AC, 3AC)';
const LYC = 'performance 6, 6 ou 7 + processus 6, 7 ou 7 + comportemental 5, 4 ou 3 + conceptuel 3 (TC, 1re Bac, 2e Bac)';
const TXT = [
  [/cycle-\w+-college-eps-maroc\.html/, /Notation sur 20 : technique \(8 pts\) \+ [^<]*?\(8 pts\) \+ rôle social \(4 pts\)/g, `Notation sur 20 (barème OP) : ${COL}`],
  [/cycle-\w+-lycee-eps-maroc\.html/, /Notation sur 20 : technique \(6\) \+ [^<]*?\(8\) \+ rôle social \(6\)/g, `Notation sur 20 (barème OP) : ${LYC}`],
  [/cycle-\w+-college-eps-maroc\.html/, /évalué selon la grille : technique \(8\) \+ [^.]*?\(8\) \+ rôle social \(4\)\./g, `évalué selon la grille du barème OP : ${COL}.`],
  [/cycle-\w+-lycee-eps-maroc\.html/, /évalué selon la grille : technique \(6\) \+ [^.]*?\(8\) \+ rôle social \(6\)\./g, `évalué selon la grille du barème OP : ${LYC}.`],
  [/article-football-eps\.html|article-rugby-eps-maroc\.html/, /Voici une grille sur 20 points (é|&eacute;)quilibr(é|&eacute;)e entre les trois dimensions\./g, 'Voici une grille sur 20 points conforme au barème officiel : performance individuelle, processus collectif, comportemental et conceptuel, avec les points de chaque niveau.'],
  [/article-eps-coupe-du-monde-2030\.html/, /Voici une grille sur 20 points équilibrée et applicable en contexte marocain\./g, 'Voici une grille sur 20 points conforme au barème officiel des OP, avec les points de chaque niveau.'],
  [/article-beach-volley-eps\.html/, /évalue l'élève selon les trois dimensions indissociables : motrice, tactique, et sociale\/affective\./g, 'évalue l’élève selon les quatre composantes du barème officiel : performance individuelle, processus collectif, comportemental et conceptuel.'],
  [/article-fiche-seance-athletisme-eps\.html/, /Voici un exemple de grille pour la course de vitesse au Tronc Commun \(sur 20 points\) :/g, 'Voici un exemple de grille pour la course de vitesse au tronc commun (sur 20 points, barème OP 2007 : 6 + 6 + 5 + 3) :'],
];
for (const [fre, re, to] of TXT) {
  for (const f of fs.readdirSync('public').filter((x) => fre.test(x))) {
    const s = read(f);
    files[f] = s.replace(re, to);
  }
}

for (const [f, s] of Object.entries(files)) {
  fs.writeFileSync('public/' + f, s);
}
console.log('grilles OP :', GRILLES.length, '· fichiers :', Object.keys(files).length);

// ---- grilles à descripteurs de niveau (badminton, basket-ball, basket 3x3) : on garde les colonnes de niveau,
// on remplace les dimensions par les composantes OP, on retire les points par critère et on ajoute la ligne conceptuelle ----
const P_PERF = '6 pts (7 en 2e Bac)';
const P_PROC = '1AC 8 · 2AC 7 · 3AC 6 · TC 6 · 1re Bac 7 · 2e Bac 7';
const P_COMP = '1AC 3 · 2AC 4 · 3AC 5 · TC 5 · 1re Bac 4 · 2e Bac 3';
const lab = (t, p) => `<strong>${t}</strong><br><em>${p}</em>`;
const RECAP = (perf, proc, comp, conc, extra) => `<div class="success-box"><!-- GRILLE_OP_RECAP -->
                <h4>Barème sur 20 (OP 2009 au collège, OP 2007 au lycée)</h4>
                <ul style="margin: 0.5rem 0 0; padding-left: 1.5rem;">
                    <li><strong>${perf[0]}</strong> : ${perf[1]} = <strong>6 points</strong> (7 en 2e Bac)</li>
                    <li><strong>${proc[0]}</strong> : ${proc[1]} = <strong>8, 7 ou 6 points</strong> en 1AC, 2AC, 3AC ; <strong>6, 7 ou 7 points</strong> en TC, 1re Bac, 2e Bac</li>
                    <li><strong>Comportemental</strong> : ${comp} = <strong>3, 4 ou 5 points</strong> au collège ; <strong>5, 4 ou 3 points</strong> au lycée</li>
                    <li><strong>Conceptuel</strong> : ${conc} = <strong>3 points</strong></li>
                    <li><strong>Total : 20 points</strong> à chaque niveau</li>
                </ul>
                <p style="margin-top: 0.75rem;">${extra} Le <a href="/calculateur-note-eps-maroc.html">calculateur de notes EPS</a> applique ce barème niveau par niveau.</p>
            </div>`;
const DESC = [
  { file: 'article-badminton-eps.html', key: 'Insuffisant (1)', dims: [
      ['<strong>Motrice (10 pts)</strong>', lab('Performance (maîtrise technique)', P_PERF)],
      ['<strong>Tactique (7 pts)</strong>', lab('Processus (gestion tactique du duel)', P_PROC)],
      ['<strong>Sociale / Affective (3 pts)</strong>', lab('Comportemental', P_COMP)]],
    conc: ['Règles et principes du jeu', 'Ne connaît pas les règles du service et du score', 'Connaît les règles de base sans pouvoir les expliquer', 'Explique les règles du simple et le nom des frappes', 'Explique règles, frappes et choix tactiques (jouer loin de l’adversaire)'],
    recap: RECAP(['Performance (maîtrise technique)', 'service + échanges/renvois + déplacements'], ['Processus (gestion tactique du duel)', 'exploitation des espaces + variation du jeu + construction du point'], 'fair-play + arbitrage + coopération', 'règles du simple, nom des frappes, principes tactiques',
      'Le processus pèse autant ou plus que la performance : un élève moins puissant qui lit bien le jeu, varie ses frappes et respecte les règles peut obtenir une excellente note.') },
  { file: 'article-basketball-eps.html', key: 'Niveau 1 (1-2 pts)', dims: [
      ['<strong>Motrice (10 pts)</strong>', lab('Performance individuelle', P_PERF)],
      ['<strong>Tactique (7 pts)</strong>', lab('Processus collectif', P_PROC)],
      ['<strong>Sociale (3 pts)</strong>', lab('Comportemental', P_COMP)]],
    conc: ['Règles et principes du jeu', 'Confond les règles de base (marcher, reprise de dribble)', 'Connaît les règles et les fautes principales', 'Explique les règles, le démarquage et la contre-attaque'],
    recap: RECAP(['Performance individuelle', 'dribble + passe + tir'], ['Processus collectif', 'démarquage + décision'], 'fair-play + rôle social', 'règles, vocabulaire et principes d’attaque et de défense',
      'Le jeu collectif pèse autant ou plus que la technique individuelle : un élève techniquement limité qui se démarque bien et prend de bonnes décisions peut obtenir une excellente note.') },
  { file: 'article-basket-3x3-eps.html', key: 'Insuffisant (0)', dropPoints: true, dims: [
      ['<strong>Motrice</strong><br><em>(10 pts)</em>', lab('Performance individuelle', P_PERF)],
      ['<strong>Tactique</strong><br><em>(7 pts)</em>', lab('Processus collectif', P_PROC)],
      ['<strong>Sociale / Arbitrage</strong><br><em>(3 pts)</em>', lab('Comportemental (arbitrage, fair-play)', P_COMP)]],
    conc: ['Règles et principes du 3x3', 'Ignore le check ball et la sortie derrière l’arc', 'Connaît le check ball et la valeur des paniers', 'Explique les règles 3x3 (arc, shot clock de 12 s)', 'Explique les règles et le principe du surnombre'] },
];
for (const D of DESC) {
  let s = read(D.file);
  if (s.includes('<!-- GRILLE_OP_DESC -->')) continue;
  const i = s.indexOf(D.key);
  if (i < 0) throw new Error(D.file + ' : grille à descripteurs introuvable');
  const a = s.lastIndexOf('<table', i), b = s.indexOf('</table>', i) + 8;
  let t = s.slice(a, b);
  const ws = (x) => new RegExp(x.replace(/[.*+?^${}()|[\]\\]/g, (c) => '\\' + c).replace(/></g, '>\\s*<'));
  for (const [from, to] of D.dims) { const re = ws(from); if (!re.test(t)) throw new Error(D.file + ' : ' + from); t = t.replace(re, to); }
  t = t.replace(/<th>\s*Dimension\s*<\/th>/, '<th>Composante</th>');
  t = t.replace(/(<td>[^<]+?) \(\d+(?:,\d+)? pts?\)<\/td>/g, '$1</td>');
  if (D.dropPoints) t = t.replace(/\s*<th>Points<\/th>/, '').replace(/\s*<td><strong>\d+ pts?<\/strong><\/td>/g, '');
  const [cc, ...cells] = D.conc;
  t = t.replace('</tbody>', `<tr><td>${lab('Conceptuel', '3 pts')}</td><td>${cc}</td>${cells.map((c) => `<td>${c}</td>`).join('')}</tr></tbody>`);
  t = t.replace('<table', '<!-- GRILLE_OP_DESC --><table');
  s = s.slice(0, a) + t + s.slice(b);
  if (D.recap) {
    const c = s.indexOf('<div class="success-box">', a + t.length);
    const e = s.indexOf('</div>', c) + 6;
    if (c < 0 || !/Barème (récapitulatif )?sur 20/.test(s.slice(c, e))) throw new Error(D.file + ' : encadré barème introuvable');
    s = s.slice(0, c) + D.recap + s.slice(e);
  }
  files[D.file] = s;
  fs.writeFileSync('public/' + D.file, s);
  console.log('✔ descripteurs', D.file);
}
