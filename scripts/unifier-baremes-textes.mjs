// Corrige les textes du site qui annonçaient un barème faux ou périmé (collège « fixe » 12/3/5, lycée 14/3/3 partout,
// TC à 13 ou 14, conceptuel sur 4, gymnastique lycée à difficultés 6, contrats gymniques inexacts…).
// Barème de référence (OP 2009 collège, OP 2007 lycée), procédural / conceptuel / comportemental :
//   1AC 14/3/3 (6+8) · 2AC 13/3/4 (6+7) · 3AC 12/3/5 (6+6) · TC 12/3/5 (6+6) · 1re Bac 13/3/4 (6+7) · 2e Bac 14/3/3 (7+7)
//   Gymnastique lycée (annexe 4 OP 2007) : difficultés 7 + composition 2 + exécution 3 / 4 / 5 ; contrats 2A3B2C, 2B3C2D, 2C3D2E.
//   Gymnastique collège (OP 2009) : contrats 3A2B, 3A2B1C, 2A4B1C.
// Idempotent : chaque remplacement exige que l'ancien OU le nouveau texte soit présent.
import fs from 'node:fs';

const files = {};
const read = (f) => (files[f] ??= fs.readFileSync('public/' + f, 'utf8'));
const list = (re) => fs.readdirSync('public').filter((f) => re.test(f));
let count = 0;
function R(fileRe, from, to) {
  const fl = list(fileRe);
  if (!fl.length) throw new Error('aucun fichier pour ' + fileRe);
  for (const f of fl) {
    let s = read(f);
    if (typeof from === 'string') {
      if (s.includes(from)) { s = s.split(from).join(to); count++; }
      else if (!s.includes(to)) throw new Error(`${f} : introuvable « ${from.slice(0, 90)} »`);
    } else {
      const g = new RegExp(from.source, from.flags.includes('g') ? from.flags : from.flags + 'g');
      if (g.test(s)) { s = s.replace(new RegExp(g.source, g.flags), to); count++; }
      else if (!s.includes(typeof to === 'string' ? to.replace(/\$\d/g, '') .slice(0, 60) : '')) throw new Error(`${f} : motif introuvable ${from}`);
    }
    files[f] = s;
  }
}

const COL_LYC = 'OP 2009 au collège : 14/3/3 en 1AC, 13/3/4 en 2AC, 12/3/5 en 3AC ; OP 2007 au lycée : 12/3/5 en TC, 13/3/4 en 1Bac, 14/3/3 en 2Bac';

// ---------- QCM didactique ----------
R(/^qcm-didactique-eps-maroc\.html$/, 'Conformément aux OP 2007 (12/3/5 au collège) et OP 2009 (14/3/3 en TC, 13/3/4 en 1Bac, 12/3/5 en 2Bac)',
  'Conformément aux OP 2009 au collège (14/3/3 en 1AC, 13/3/4 en 2AC, 12/3/5 en 3AC) et aux OP 2007 au lycée (12/3/5 en TC, 13/3/4 en 1Bac, 14/3/3 en 2Bac)');
R(/^qcm-didactique-eps-maroc\.html$/, 'Collège (12 pts Procédural / 3 pts Conceptuel / 5 pts Comportemental) ; Tronc Commun (14 / 3 / 3) ; 1re Bac (13 / 3 / 4) ; 2e Bac (12 / 3 / 5)',
  '1AC (14 / 3 / 3) ; 2AC (13 / 3 / 4) ; 3AC (12 / 3 / 5) ; Tronc Commun (12 / 3 / 5) ; 1re Bac (13 / 3 / 4) ; 2e Bac (14 / 3 / 3), dans l’ordre procédural / conceptuel / comportemental');

// ---------- Q&R évaluation au bac ----------
R(/^qa-evaluation-eps-bac\.html$/, 'Architecture Détaillée de la Grille Certificative (14 / 3 / 3)', 'Architecture Détaillée de la Grille Certificative (13 / 3 / 4 en 1re Bac, 14 / 3 / 3 en 2e Bac)');
R(/^qa-evaluation-eps-bac\.html$/, "Les Habiletés Motrices et Sportives (14 points sur 20) :</strong> Dans les activités athlétiques (course en durée, sprint, haies, saut en longueur, triple saut, lancer de poids) et en gymnastique au sol, ces 14 points sont scindés à parité égale entre <strong>7 points pour le produit de l'action</strong> (performance chronométrique ou métrique lue sur le barème national différencié Filles / Garçons, ou note de difficulté du code gymnique A/B/C/D) et <strong>7 points pour le processus d'exécution</strong> (qualité biomécanique du geste, régularité d'allure, franchissement ou réception maîtrisée). Dans les sports collectifs (handball, basketball, volleyball, football), les 14 points croisent",
  "Les Habiletés Motrices et Sportives (13 points en 1re Bac, 14 en 2e Bac) :</strong> Dans les activités athlétiques (course en durée, sprint, haies, saut en longueur, triple saut, lancer de poids), ils se partagent entre <strong>le produit de l'action (7 points, en 1re Bac comme en 2e Bac)</strong>, lu sur le barème national différencié Filles / Garçons, et <strong>le processus d'exécution (6 points en 1re Bac, 7 en 2e Bac)</strong> (qualité biomécanique du geste, régularité d'allure, franchissement ou réception maîtrisée). En gymnastique au sol, l'annexe 4 des OP 2007 donne difficultés 7 + composition 2 + exécution 4 (1re Bac) ou 5 (2e Bac). Dans les sports collectifs (handball, basketball, volleyball, football), ces points croisent");
R(/^qa-evaluation-eps-bac\.html$/, "Le Savoir-Être, l'Assiduité et les Rôles Sociaux (3 points sur 20)", "Le Savoir-Être, l'Assiduité et les Rôles Sociaux (4 points en 1re Bac, 3 en 2e Bac)");

// ---------- cycle basket lycée ----------
R(/^cycle-basketball-lycee-eps-maroc\.html$/, 'Maîtrise du Barème Certificatif 14 / 3 / 3 au Baccalauréat', 'Maîtrise du Barème Certificatif au Lycée (12 / 3 / 5, 13 / 3 / 4, 14 / 3 / 3)');
R(/^cycle-basketball-lycee-eps-maroc\.html$/, "En 1ère et 2ème année du Bac, la notation sur 20 points accorde 14 points à la compétence motrice en situation de match 5 contre 5 (décomposée entre l'efficacité individuelle dans les rôles de porteur, non-porteur et défenseur, et l'intégration dans l'organisation collective de l'équipe)",
  "Au lycée, la notation sur 20 points accorde 12, 13 puis 14 points (TC, 1re Bac, 2e Bac) à la compétence motrice en situation de match 5 contre 5 : performance individuelle dans les rôles de porteur, non-porteur et défenseur (6, 6 puis 7 points) et processus collectif dans l'organisation de l'équipe (6, 7 puis 7 points)");
R(/^cycle-basketball-lycee-eps-maroc\.html$/, "et 3 points à l'engagement citoyen dans l'arbitrage à deux", "et 5, 4 puis 3 points à l'engagement citoyen dans l'arbitrage à deux");

// ---------- différence OP 2007 / 2009 ----------
R(/^qa-difference-op-2007-2009\.html$/, 'au collège (OP 2009), le barème est fixe de la 1AC à la 3AC selon la clé <strong>12 points (savoir-faire moteur) / 3 points (savoirs conceptuels) / 5 points (savoir-être citoyen)</strong>. Au lycée (OP 2007), cette clé devient progressive : <strong>13 / 3 / 4</strong> en Tronc Commun, puis <strong>14 / 3 / 3</strong> en 1ère Bac et 2ème Bac.',
  'au collège (OP 2009), la clé savoir-faire moteur / savoirs conceptuels / savoir-être citoyen évolue de <strong>14 / 3 / 3</strong> en 1AC à <strong>13 / 3 / 4</strong> en 2AC, puis <strong>12 / 3 / 5</strong> en 3AC. Au lycée (OP 2007), elle repart de <strong>12 / 3 / 5</strong> en Tronc Commun, puis passe à <strong>13 / 3 / 4</strong> en 1ère Bac et <strong>14 / 3 / 3</strong> en 2ème Bac.');

// ---------- concours, comparatif, badminton, OP, éval ----------
R(/^concours\.html$/, 'confusions entre barèmes Collège (12/3/5) et Lycée (13/3/4 et 14/3/3)', 'confusions entre les barèmes par niveau (14/3/3 en 1AC et en 2e Bac, 13/3/4 en 2AC et en 1re Bac, 12/3/5 en 3AC et en TC)');
R(/^comparatif-generateur-eps-gratuit-maroc\.html$/, '(12/3/5 et 13/3/4 au Collège OP 2009 ; 13/3/4 en TC et 14/3/3 en 1Bac/2Bac OP 2007)', `(${COL_LYC})`);
R(/^comparatif-generateur-eps-gratuit-maroc\.html$/, '<strong>OP 2009 au Collège</strong> (12/3/5 ou 13/3/4) et les <strong>OP 2007 au Lycée</strong> (13/3/4 en TC, 14/3/3 en 1Bac et 2Bac)',
  '<strong>OP 2009 au Collège</strong> (14/3/3 en 1AC, 13/3/4 en 2AC, 12/3/5 en 3AC) et les <strong>OP 2007 au Lycée</strong> (12/3/5 en TC, 13/3/4 en 1Bac, 14/3/3 en 2Bac)');
R(/^comparatif-generateur-eps-gratuit-maroc\.html$/, 'OP 2009 Collège (12/3/5 ou 13/3/4) et OP 2007 Lycée (13/3/4 en TC ; 14/3/3 ou Processus/Produit en 1Bac et 2Bac)',
  'OP 2009 Collège (14/3/3 en 1AC, 13/3/4 en 2AC, 12/3/5 en 3AC) et OP 2007 Lycée (12/3/5 en TC, 13/3/4 en 1Bac, 14/3/3 en 2Bac)');
R(/^article-badminton-eps\.html$/, 'Collège (OP 2009 : 12/3/5 ou 13/3/4)</strong> et du <strong>Lycée Qualifiant (OP 2007 : 13/3/4 en TC, 14/3/3 en 1Bac/2Bac)',
  'Collège (OP 2009 : 14/3/3 en 1AC, 13/3/4 en 2AC, 12/3/5 en 3AC)</strong> et du <strong>Lycée Qualifiant (OP 2007 : 12/3/5 en TC, 13/3/4 en 1Bac, 14/3/3 en 2Bac)');
R(/^orientations-pedagogiques-eps-2007-2009\.html$/, 'Notation officielle sur 20 : <strong>TC (13/3/4)</strong> • <strong>1BAC &amp; 2BAC (14/3/3)</strong> ou <strong>Processus /6 + Produit /6 + Conceptuel /3 + Comportemental /5</strong>.',
  'Notation officielle sur 20 : <strong>TC (12/3/5)</strong> • <strong>1BAC (13/3/4)</strong> • <strong>2BAC (14/3/3)</strong>, la note motrice se partageant en performance + processus : 6 + 6, 6 + 7 puis 7 + 7.');
R(/^article-eval\.html$/, "Au cycle secondaire collégial (OP 2007), la grille officielle répartit systématiquement les 20 points en 12 points pour les habiletés motrices et sportives (savoir-faire), 3 points pour les connaissances conceptuelles et réglementaires (savoirs) et 5 points pour le comportement, l'assiduité et l'implication dans les rôles sociaux (savoir-être). Au lycée qualifiant (OP 2009), cette pondération évolue progressivement vers l'exigence de performance et de maîtrise d'exécution : 13/3/4 en Tronc Commun, puis 14/3/3 en Première et Deuxième année du Baccalauréat pour les activités collectives (et 14 points partagés en 7 points produit / 7 points processus en athlétisme et gymnastique).",
  "Au cycle secondaire collégial (OP 2009), la grille officielle répartit les 20 points entre les habiletés motrices et sportives (savoir-faire), les connaissances conceptuelles et réglementaires (savoirs, toujours 3 points) et le comportement, l'assiduité et l'implication dans les rôles sociaux (savoir-être) : 14/3/3 en 1AC, 13/3/4 en 2AC et 12/3/5 en 3AC. Au lycée qualifiant (OP 2007), la part motrice remonte : 12/3/5 en tronc commun, 13/3/4 en 1re année et 14/3/3 en 2e année du Baccalauréat. La note motrice se partage entre performance et processus (6 + 6, 6 + 7 puis 7 + 7) ; en gymnastique, entre difficultés 7, composition 2 et exécution 3, 4 ou 5.");

// ---------- règlements ----------
R(/^reglement-football-lois-jeu-ifab-arbitrage-eps\.html$/, /Au Collège \(OP 2009\) en sports collectifs : Habiletés motrices \/ Produit (&amp;|&) Processus = 12 pts \(6 pts individuel \+ 6 pts collectif\), Connaissances réglementaires = 3 pts, Comportements et attitudes \(arbitrage, fair-play\) = 5 pts\. Au Lycée \(OP 2007\) : Habiletés motrices = 14 pts \(TC\), 13 pts \(1Bac\) ou 12 pts \(2Bac\), Connaissances = 3 pts, Attitudes\/Rôles sociaux = 3 pts \(TC\), 4 pts \(1Bac\) ou 5 pts \(2Bac\)\./,
  'Au Collège (OP 2009) en sports collectifs : Habiletés motrices = 14 pts en 1AC (6 individuel + 8 collectif), 13 pts en 2AC (6 + 7) ou 12 pts en 3AC (6 + 6), Connaissances réglementaires = 3 pts, Comportements et attitudes (arbitrage, fair-play) = 3, 4 ou 5 pts. Au Lycée (OP 2007) : Habiletés motrices = 12 pts en TC (6 + 6), 13 pts en 1Bac (6 + 7) ou 14 pts en 2Bac (7 + 7), Connaissances = 3 pts, Attitudes/Rôles sociaux = 5 pts (TC), 4 pts (1Bac) ou 3 pts (2Bac).');
R(/^reglement-volleyball-fivb-gestes-arbitrage-eps\.html$/, '(/4 au Collège et TC, /3 en 1Bac et 2Bac)', '(/3 à tous les niveaux)');
R(/^reglement-volleyball-fivb-gestes-arbitrage-eps\.html$/, '(Connaissances /3 pts + Rôle Social /5 pts = /8 pts OP Maroc)', '(Connaissances /3 pts + Rôle social /3 à /5 pts selon le niveau)');

// ---------- tables de marque, outils ----------
R(/^table-de-marque-handball-eps\.html$/, '(<strong>Collège &amp; Tronc Commun : 13 pts Procédural + 3 pts Conceptuel + 4 pts Comportemental = 20</strong> ; <strong>1Bac &amp; 2Bac : 14 pts Procédural + 3 pts Conceptuel + 3 pts Comportemental = 20</strong>)',
  '(procédural / conceptuel / comportemental : <strong>14 / 3 / 3 en 1AC et en 2e Bac</strong>, <strong>13 / 3 / 4 en 2AC et en 1re Bac</strong>, <strong>12 / 3 / 5 en 3AC et en tronc commun</strong>)');
R(/^tables-de-marque-eps\.html$/, 'le volet conceptuel et comportemental sur 6 points', 'le volet conceptuel et comportemental sur 6 à 8 points selon le niveau (3 points conceptuels + 3 à 5 points comportementaux)');
R(/^widget-vma\.html$/, 'les 3 points de connaissances théoriques et les 7 points de processus du barème', 'les 3 points de connaissances théoriques et les 6 à 8 points de processus du barème');
R(/^(hub-outils-sport-performance|evaluation-eps)\.html$/, '(12 pts = 6+6, 13 pts = 6+7, 14 pts = 7+7)', '(12 pts = 6+6 ; 13 pts = 6+7 ; 14 pts = 6+8 en 1AC ou 7+7 en 2e Bac)');
R(/^evaluation-eps\.html$/, "la note motrice de 12 points au collège ou 14 points au lycée (7 points performance chronométrique ou métrique différenciée filles/garçons + 7 points maîtrise technique d'exécution) est complétée par les connaissances théoriques (3 points) et les attitudes citoyennes (5 points au collège, 3 ou 4 points au lycée)",
  "la note motrice (14, 13 puis 12 points de la 1AC à la 3AC ; 12, 13 puis 14 points du TC à la 2e Bac) associe la performance chronométrique ou métrique différenciée filles/garçons (6 points, 7 en 2e Bac) et la maîtrise technique d'exécution (8, 7, 6, 6, 7 puis 7 points) ; elle est complétée par les connaissances théoriques (3 points) et les attitudes citoyennes (3, 4 puis 5 points au collège ; 5, 4 puis 3 points au lycée)");
R(/^evaluation-eps\.html$/, '>10 à 14 pts</div>', '>12 à 14 pts</div>');
R(/^aps-badminton-tennis-table-eps-maroc\.html$/, 'Produit Individuel (6 pts) + Grille Processus /7 pts', 'Performance (6 pts, 7 en 2e Bac) + grille processus (6 à 8 pts selon le niveau)');
R(/^article-fiche-seance-athletisme-eps\.html$/, '(sur <strong>/12</strong> au Collège et TC, <strong>/13</strong> en 1Bac, <strong>/14</strong> en 2Bac)',
  '(sur <strong>/14, /13 puis /12</strong> de la 1AC à la 3AC, <strong>/12</strong> en TC, <strong>/13</strong> en 1Bac, <strong>/14</strong> en 2Bac)');

// ---------- note procédurale (course de durée, 3 pages) ----------
R(/^(aps-course-duree-demi-fond-eps-maroc|qa-duree-seance-eps|vma-differencier-course-duree-eps)\.html$/, 'Note procédurale : <strong>12 pts</strong> au Collège/TC (6 Perf + 6 Processus), <strong>13 pts</strong> en 1Bac (6 Perf + 7 Processus), <strong>14 pts</strong> en 2Bac (7 Perf + 7 Processus).',
  'Note procédurale : <strong>14 pts</strong> en 1AC (6 Perf + 8 Processus), <strong>13 pts</strong> en 2AC (6 + 7), <strong>12 pts</strong> en 3AC et en TC (6 + 6), <strong>13 pts</strong> en 1Bac (6 + 7), <strong>14 pts</strong> en 2Bac (7 + 7).');

// ---------- encadré « pondération certificative » (5 pages VMA / course de durée) ----------
R(/^(article-course-duree-eps|article-test-vma-eps|article-6-minute-mas-test-protocol|article-test-demi-cooper-vma|article-test-vameval-vma)\.html$/,
  "Au <strong>Collège (OP 2009)</strong> : <strong>/12 pts</strong> (Performance + Régularité d'allure / Écart au projet) + <strong>/4 pts</strong> Connaissances + <strong>/4 pts</strong> Comportement.<br>Au <strong>Lycée (OP 2007)</strong> : <strong>/14 pts</strong> (<strong>/7 pts Produit</strong> barème performance + <strong>/7 pts Processus</strong> régularité inter-tours et respect du contrat de VMA) + <strong>/3 pts</strong> Connaissances + <strong>/3 pts</strong> Comportement.",
  "Au <strong>Collège (OP 2009)</strong> : <strong>/14, /13 puis /12 pts</strong> en 1AC, 2AC, 3AC (<strong>/6 pts Performance</strong> + <strong>/8, /7 puis /6 pts Processus</strong> : régularité d'allure, écart au projet) + <strong>/3 pts</strong> Connaissances + <strong>/3, /4 puis /5 pts</strong> Comportement.<br>Au <strong>Lycée (OP 2007)</strong> : <strong>/12, /13 puis /14 pts</strong> en TC, 1Bac, 2Bac (<strong>/6, /6 puis /7 pts Produit</strong> barème performance + <strong>/6, /7 puis /7 pts Processus</strong> régularité inter-tours et respect du contrat de VMA) + <strong>/3 pts</strong> Connaissances + <strong>/5, /4 puis /3 pts</strong> Comportement.");

// ---------- article course de durée : introduction et tableau des niveaux ----------
R(/^article-course-duree-eps\.html$/, '(Collège — 1AC, 2AC, 3AC : 12 pts Moteur + 3 pts Conceptuel + 5 pts Comportemental = /20)', '(Collège — 1AC, 2AC, 3AC : 14, 13 puis 12 pts moteurs + 3 pts conceptuels + 3, 4 puis 5 pts comportementaux = /20)');
R(/^article-course-duree-eps\.html$/, '(Lycée Qualifiant — TC, 1BAC, 2BAC : Processus /6 + Produit /6 + Conceptuel /3 + Comportemental /5 = /20)', '(Lycée Qualifiant — TC, 1BAC, 2BAC : Produit /6, /6, /7 + Processus /6, /7, /7 + Conceptuel /3 + Comportemental /5, /4, /3 = /20)');
R(/^article-course-duree-eps\.html$/, 'Barème : 12 / 3 / 5 = 20 pts', 'Barème : 1AC 6+8 / 3 / 3 · 2AC 6+7 / 3 / 4 · 3AC 6+6 / 3 / 5');
R(/^article-course-duree-eps\.html$/, '<strong>6 pts (Processus)</strong><br>Écart &le; &plusmn;5 sec', '<strong>6 à 8 pts (Processus)</strong><br>Écart &le; &plusmn;5 sec');
R(/^article-course-duree-eps\.html$/, "<strong>3 pts Conceptuel + 5 pts Comportemental (8 pts)</strong><br>Échauffement autonome", "<strong>3 pts Conceptuel + 3 à 5 pts Comportemental</strong><br>Échauffement autonome");
R(/^article-course-duree-eps\.html$/, 'Barème : 6 + 6 / 3 / 5 (ou 14/3/3)', 'Barème : 1BAC 6+7 / 3 / 4 · 2BAC 7+7 / 3 / 3');
R(/^article-course-duree-eps\.html$/, '<strong>6 à 7 pts (Processus)</strong>', '<strong>7 pts (Processus)</strong>');
R(/^article-course-duree-eps\.html$/, '<strong>3 pts Conceptuel + 3 à 5 pts Comportemental</strong><br>Justification', '<strong>3 pts Conceptuel + 4 ou 3 pts Comportemental</strong><br>Justification');

// ---------- article barèmes bac sport ----------
const BAC = /^article-baremes-bac-sport-maroc-officiels-libres\.html$/;
R(BAC, '(7 pts Produit + 7 pts Processus en Athlétisme ; 14 pts Difficulté/Composition/Exécution en Gymnastique ; 6 pts Individuel + 8 pts Collectif en Sports Collectifs)',
  '(7 pts Produit + 7 pts Processus en Athlétisme ; difficultés 7 + composition 2 + exécution 5 en Gymnastique ; 7 pts Individuel + 7 pts Collectif en Sports Collectifs)');
R(BAC, "Difficulté (A, B, C), Composition de l'enchaînement &amp; Exécution", 'Difficultés 7 (contrat 2C + 3D + 2E) + Composition 2 + Exécution 5');
R(BAC, '(6 pts Capacité individuelle + 8 pts Rendement collectif dans le jeu)', '(7 pts Performance individuelle + 7 pts Processus collectif dans le jeu)');
R(BAC, "les habiletés motrices sont notées sur <strong>12 points</strong> (Athlétisme/Gym) ou <strong>12 points</strong> (Sports Collectifs : 6 pts individuel + 6 pts collectif), les connaissances conceptuelles sur <strong>3 points</strong> et les connaissances comportementales sur <strong>5 points</strong>",
  "les habiletés motrices sont notées sur <strong>14, 13 puis 12 points</strong> de la 1AC à la 3AC (performance 6 + processus 8, 7 puis 6 ; en sports collectifs, 6 pts individuel + 8, 7 ou 6 pts collectif), les connaissances conceptuelles sur <strong>3 points</strong> et les connaissances comportementales sur <strong>3, 4 puis 5 points</strong>");
R(BAC, 'la part motrice passe à <strong>14 points</strong> (et 3 pts conceptuel + 3 pts comportemental)', 'la part motrice passe de <strong>12 points</strong> en TC à <strong>13</strong> en 1re Bac et <strong>14</strong> en 2e Bac (3 pts conceptuel ; 5, 4 puis 3 pts comportemental)');
R(BAC, 'comprenant au moins <strong>3 éléments de difficulté A, 3 éléments de difficulté B et 2 éléments de difficulté C</strong> (3A + 3B + 2C en 2e Bac ; contre 4A + 2B + 1C en 1re Bac et 4A + 2B en Tronc Commun)',
  'comprenant au moins <strong>2 éléments de difficulté C, 3 éléments de difficulté D et 2 éléments de difficulté E</strong> (2C + 3D + 2E en 2e Bac ; contre 2B + 3C + 2D en 1re Bac et 2A + 3B + 2C en Tronc Commun, soit 2 × 0,5 + 3 × 1 + 2 × 1,5 = 7 points de difficulté à chaque niveau)');
R(BAC, 'Décomposition de la Note Motrice (/14 points)', 'Décomposition de la Note Motrice (annexe 4 des OP 2007)');
R(BAC, '4 éléments A + 2 éléments B + 1 élément C', '2 éléments B + 3 éléments C + 2 éléments D');
R(BAC, '4 éléments A + 2 éléments B</strong>', '2 éléments A + 3 éléments B + 2 éléments C</strong>');
R(BAC, '3 éléments A + 3 éléments B + 2 éléments C', '2 éléments C + 3 éléments D + 2 éléments E');
R(BAC, "• Difficulté (Note D) : <strong>6 pts</strong><br>• Composition &amp; occupation de l'espace : <strong>3 pts</strong><br>• Exécution technique &amp; tenue (Note E) : <strong>5 pts</strong>",
  '• Difficultés (2A + 3B + 2C) : <strong>7 pts</strong><br>• Composition (4 familles différentes) : <strong>2 pts</strong><br>• Exécution technique &amp; tenue : <strong>3 pts</strong><br>• Total : <strong>12 pts</strong>');
R(BAC, '• Difficulté (Note D) : <strong>6 pts</strong><br>• Composition &amp; rythme : <strong>3 pts</strong><br>• Exécution (alignement, réception pilée) : <strong>5 pts</strong>',
  '• Difficultés (2B + 3C + 2D) : <strong>7 pts</strong><br>• Composition (4 familles différentes) : <strong>2 pts</strong><br>• Exécution (alignement, réception pilée) : <strong>4 pts</strong><br>• Total : <strong>13 pts</strong>');
R(BAC, '• Difficulté (3A+3B+2C) : <strong>6 pts</strong><br>• Composition &amp; originalité : <strong>3 pts</strong><br>• Exécution (fautes -0,1 / -0,3 / -0,5 / chute -1,0) : <strong>5 pts</strong>',
  '• Difficultés (2C + 3D + 2E) : <strong>7 pts</strong><br>• Composition (4 familles différentes) : <strong>2 pts</strong><br>• Exécution (fautes -0,1 / -0,3 / -0,5 / chute -1,0) : <strong>5 pts</strong><br>• Total : <strong>14 pts</strong>');
R(BAC, 'Grille d\'Évaluation des Sports Collectifs en 2e Bac (6 pts Individuel + 8 pts Collectif)', 'Grille d\'Évaluation des Sports Collectifs en 2e Bac (7 pts Individuel + 7 pts Collectif)');
R(BAC, "(<strong>6 points</strong>) et l'intégration au projet tactique de l'équipe (<strong>8 points</strong>)", "(<strong>7 points</strong>) et l'intégration au projet tactique de l'équipe (<strong>7 points</strong>)");
R(BAC, 'Note Individuelle en Situation de Jeu (6 points)', 'Note Individuelle en Situation de Jeu (7 points)');
R(BAC, "Note Collective dans le Projet d'Équipe (8 points)", "Note Collective dans le Projet d'Équipe (7 points)");

// ---------- page arabe des OP ----------
const AR = /^ar-orientations-pedagogiques-eps-maroc\.html$/;
R(AR, 'في السلك الإعدادي (توجيهات 2009) تُخصّص 12 نقطة للمهارات الحركية، 3 نقط للمعارف المفاهيمية و 5 نقط للمعارف السلوكية (لتعزيز التربية على المواطنة والانضباط). أما في السلك التأهيلي (توجيهات 2007) فتُخصّص 14 نقطة للمهارات الحركية، 3 نقط للمعارف المفاهيمية و 3 نقط للمعارف السلوكية.',
  'في السلك الإعدادي (توجيهات 2009) تُخصّص للمهارات الحركية 14 نقطة في السنة الأولى و13 في الثانية و12 في الثالثة، و3 نقط للمعارف المفاهيمية، و3 ثم 4 ثم 5 نقط للمعارف السلوكية (لتعزيز التربية على المواطنة والانضباط). أما في السلك التأهيلي (توجيهات 2007) فتُخصّص للمهارات الحركية 12 نقطة في الجذع المشترك و13 في الأولى باكالوريا و14 في الثانية باكالوريا، و3 نقط للمعارف المفاهيمية، و5 ثم 4 ثم 3 نقط للمعارف السلوكية.');
R(AR, 'كيف تتوزع الـ 14 نقطة الخاصة بالمهارات الحركية في الرياضات الجماعية بالسلك التأهيلي (OP 2007) ؟', 'كيف تتوزع نقط المهارات الحركية في الرياضات الجماعية بالسلك التأهيلي (OP 2007) ؟');
R(AR, 'تنقسم الـ 14 نقطة الحركية إلى 6 نقط للقدرة الفردية (التحكم التقني الفردي) و 8 نقط للمردودية الجماعية داخل مشروع الفريق.',
  'تنقسم النقطة الحركية إلى أداء فردي (التحكم التقني الفردي) وسيرورة جماعية (المردودية الجماعية داخل مشروع الفريق): 6 + 6 في الجذع المشترك، و6 + 7 في الأولى باكالوريا، و7 + 7 في الثانية باكالوريا.');
const arCell = (mot, det, comp) => `• المهارات الحركية : <strong>${mot}</strong>${det}<br>• المعارف المفاهيمية : <strong>03 نقط</strong><br>• المعارف السلوكية : <strong>${comp}</strong>`;
R(AR, /• المهارات الحركية : <strong>12 نقطة<\/strong> \(6 فردي \+ 6 جماعي\)<br>\s*• المعارف المفاهيمية : <strong>03 نقط<\/strong><br>\s*• المعارف السلوكية : <strong>05 نقط<\/strong>/, arCell('14 / 13 / 12 نقطة', ' (6 فردي + 8 / 7 / 6 جماعي، 1AC / 2AC / 3AC)', '03 / 04 / 05 نقط'));
R(AR, /• المهارات الحركية : <strong>14 نقطة<\/strong> \(6 فردي \+ 8 جماعي\)<br>\s*• المعارف المفاهيمية : <strong>03 نقط<\/strong><br>\s*• المعارف السلوكية : <strong>03 نقط<\/strong>/, arCell('12 / 13 / 14 نقطة', ' (6 / 6 / 7 فردي + 6 / 7 / 7 جماعي، TC / 1Bac / 2Bac)', '05 / 04 / 03 نقط'));
R(AR, /• المهارات الحركية : <strong>12 نقطة<\/strong><br>\s*• المعارف المفاهيمية : <strong>03 نقط<\/strong><br>\s*• المعارف السلوكية : <strong>05 نقط<\/strong>/, arCell('14 / 13 / 12 نقطة', ' (1AC / 2AC / 3AC)', '03 / 04 / 05 نقط'));
R(AR, /• المهارات الحركية : <strong>14 نقطة<\/strong><br>\s*• المعارف المفاهيمية : <strong>03 نقط<\/strong><br>\s*• المعارف السلوكية : <strong>03 نقط<\/strong>/, arCell('12 / 13 / 14 نقطة', ' (TC / 1Bac / 2Bac)', '05 / 04 / 03 نقط'));

// ---------- hub APS : tableau des OTI et barèmes (6 niveaux, dans l'ordre) ----------
{
  const f = 'hub-aps-sports-eps-maroc.html';
  let s = read(f), k = 0;
  const V = [[14, 6, 8, 3], [13, 6, 7, 4], [12, 6, 6, 5], [12, 6, 6, 5], [13, 6, 7, 4], [14, 7, 7, 3]];
  s = s.replace(/<td>Habiletés motrices : <strong>\d+ pts<\/strong>(?: \(performance \d \+ processus \d\))? · Connaissances conceptuelles : <strong>3 pts<\/strong> · Comportement \/ Rôles sociaux : <strong>\d pts<\/strong><\/td>/g, () => {
    const [m, p, q, c] = V[k++];
    return `<td>Habiletés motrices : <strong>${m} pts</strong> (performance ${p} + processus ${q}) · Connaissances conceptuelles : <strong>3 pts</strong> · Comportement / Rôles sociaux : <strong>${c} pts</strong></td>`;
  });
  if (k !== 6) throw new Error(f + ' : ' + k + ' lignes de barème (6 attendues)');
  files[f] = s; count++;
}

// ---------- gymnastique au sol : contrats officiels et barème par niveau ----------
{
  const f = 'aps-gymnastique-sol-eps-maroc.html';
  let s = read(f);
  const REF = { '1AC': 'OP 2009 · 3A + 2B', '2AC': 'OP 2009 · 3A + 2B + 1C', '3AC': 'OP 2009 · 2A + 4B + 1C', TC: 'OP 2007 · 2A + 3B + 2C', '1BAC': 'OP 2007 · 2B + 3C + 2D', '2BAC': 'OP 2007 · 2C + 3D + 2E' };
  for (const [lv, ref] of Object.entries(REF)) {
    const re = new RegExp(`(data-level="${lv}"[^>]*>\\s*<span class="school-lvl-code">[^<]*</span>\\s*<span class="school-lvl-ref">)[^<]*(</span>)`);
    if (!re.test(s)) throw new Error(f + ' : bouton niveau ' + lv);
    s = s.replace(re, `$1${ref}$2`);
  }
  const BAR = {
    '1AC': 'Habiletés motrices : 14 pts (Difficultés 6 pts + Composition et exécution 8 pts) · Comportement & rôles sociaux : 3 pts · Connaissances conceptuelles : 3 pts',
    '2AC': 'Habiletés motrices : 13 pts (Difficultés 6 pts + Composition et exécution 7 pts) · Comportement & rôles sociaux : 4 pts · Connaissances conceptuelles : 3 pts',
    '3AC': 'Habiletés motrices : 12 pts (Difficultés 6 pts + Composition et exécution 6 pts) · Comportement & rôles sociaux : 5 pts · Connaissances conceptuelles : 3 pts',
    TC: 'Habiletés motrices : 12 pts (Difficultés 7 pts + Composition 2 pts + Exécution 3 pts) · Comportement & rôles sociaux : 5 pts · Connaissances conceptuelles : 3 pts',
    '1BAC': 'Habiletés motrices : 13 pts (Difficultés 7 pts + Composition 2 pts + Exécution 4 pts) · Comportement & rôles sociaux : 4 pts · Connaissances conceptuelles : 3 pts',
    '2BAC': 'Habiletés motrices : 14 pts (Difficultés 7 pts + Composition 2 pts + Exécution 5 pts) · Comportement & rôles sociaux : 3 pts · Connaissances conceptuelles : 3 pts',
  };
  // textes propres à chaque niveau dans l'objet du studio : [ancien, nouveau]
  const LV = {
    '1AC': [['5 éléments (4A + 1B)', '5 éléments (3A + 2B)'], ['composé de 4 éléments de difficulté A et 1 élément de difficulté B', 'composé de 3 éléments de difficulté A et 2 éléments de difficulté B'], ["Rédiger sa Fiche Projet d'Enchaînement (4A + 1B)", "Rédiger sa Fiche Projet d'Enchaînement (3A + 2B)"]],
    '2AC': [['5 éléments (3A + 2B)', '6 éléments (3A + 2B + 1C)']],
    '3AC': [['6 éléments (2A + 3B + 1C)', '7 éléments (2A + 4B + 1C)']],
    TC: [['5 éléments minimum (3B + 2C)', '7 éléments (2A + 3B + 2C)'], ['5 éléments (3B + 2C)', '7 éléments (2A + 3B + 2C)']],
    '1BAC': [['6 éléments (2B + 3C + 1D)', '7 éléments (2B + 3C + 2D)']],
    '2BAC': [['complet de haut niveau (3C + 3D ou équivalent selon projet)', 'complet de haut niveau de 7 éléments (2C + 3D + 2E)'], ['Enchaînement de 6 éléments (3C + 3D)', 'Enchaînement de 7 éléments (2C + 3D + 2E)']],
  };
  const keys = Object.keys(BAR);
  for (let i = 0; i < keys.length; i++) {
    const lv = keys[i];
    const a = s.indexOf(`"${lv}": {`);
    const b = i + 1 < keys.length ? s.indexOf(`"${keys[i + 1]}": {`, a) : s.indexOf('};', a);
    if (a < 0 || b < 0) throw new Error(f + ' : objet ' + lv);
    let blk = s.slice(a, b);
    blk = blk.replace(/bareme: "[^"]*"/, `bareme: "${BAR[lv]}"`);
    for (const [o, n] of LV[lv]) if (blk.includes(o)) blk = blk.split(o).join(n);
    s = s.slice(0, a) + blk + s.slice(b);
  }
  // aperçu statique (1AC) et mode d'emploi du jury
  s = s.split('5 éléments (4A + 1B)').join('5 éléments (3A + 2B)');
  s = s.split("Rédiger sa Fiche Projet d'Enchaînement (4A + 1B)").join("Rédiger sa Fiche Projet d'Enchaînement (3A + 2B)");
  s = s.split('composé de 4 éléments de difficulté A et 1 élément de difficulté B').join('composé de 3 éléments de difficulté A et 2 éléments de difficulté B');
  s = s.split('Habiletés motrices (Difficulté 6 pts + Exécution/Composition 6 pts) : 12 pts · Connaissances : 3 pts · Rôles sociaux (Parade/Jugement) : 5 pts (Total /20)').join(BAR['1AC'] + ' (Total /20)');
  s = s.split('<strong>5 à 6 éléments</strong>').join('<strong>5 à 7 éléments</strong>');
  s = s.split('<strong>1AC : 4A+1B</strong> · <strong>3AC : 2A+3B+1C</strong> · <strong>2Bac : 3C+3D</strong>').join('<strong>1AC : 3A+2B</strong> · <strong>3AC : 2A+4B+1C</strong> · <strong>2Bac : 2C+3D+2E</strong>');
  if (/4A ?\+ ?1B|3C ?\+ ?3D\b|2A ?\+ ?3B ?\+ ?1C|2B ?\+ ?3C ?\+ ?1D|\(3B ?\+ ?2C\)/.test(s)) throw new Error(f + ' : contrat gymnique erroné restant');
  files[f] = s; count++;
}

// ---------- aperçu statique (1AC) des studios de cycles : recopié depuis les données JS du niveau 1AC ----------
for (const f of ['aps-course-duree-demi-fond-eps-maroc.html', 'aps-course-vitesse-relais-eps-maroc.html', 'aps-gymnastique-sol-eps-maroc.html']) {
  let s = read(f);
  const a = s.indexOf('"1AC": {');
  const blk = s.slice(a, s.indexOf('"2AC": {', a));
  const get = (k) => { const m = blk.match(new RegExp(`${k}: "((?:[^"\\\\]|\\\\.)*)"`)); if (!m) throw new Error(f + ' : ' + k); return JSON.parse('"' + m[1] + '"'); };
  const html = `<p><strong>5. Situation de Référence &amp; Barème Officiel (/20) :</strong> ${get('situationRef')} — <em>${get('bareme')}</em></p>`;
  const re = /<p><strong>5\. Situation de Référence &amp; Barème Officiel \(\/20\) :<\/strong> (?!\$\{)[^\n]*?<\/p>/;
  if (!re.test(s)) throw new Error(f + ' : aperçu statique introuvable');
  s = s.replace(re, html.replace(/\$/g, '$$$$'));
  files[f] = s;
}

for (const [f, s] of Object.entries(files)) fs.writeFileSync('public/' + f, s);
console.log('remplacements :', count, '· fichiers :', Object.keys(files).length);
