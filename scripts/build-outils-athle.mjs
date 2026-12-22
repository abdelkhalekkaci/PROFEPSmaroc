// Génère les 3 pages outils athlétisme (longueur/triple saut, hauteur, haies) à partir du gabarit calculateur-asr.
// Usage : node scripts/build-outils-athle.mjs   (idempotent : réécrit les 3 pages à l'identique)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUB = path.join(ROOT, 'public');
const TPL = 'calculateur-asr-reserve-vitesse.html';
const VER = '20261222';
const read = (f) => fs.readFileSync(path.join(PUB, f), 'utf8').replace(/\r\n/g, '\n');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const t = (tag, fr, en, attrs = '') => `<${tag}${attrs ? ' ' + attrs : ''} data-en="${esc(en)}">${fr}</${tag}>`;

// ---------- briques d'interface ----------
const q = (n, fr, en, body, helpFr, helpEn) => `
          <div class="at-q">
            <p class="at-q__label"><span class="at-q__num">${n}</span>${t('span', fr, en)}</p>
            ${body}${helpFr ? `\n            ${t('p', helpFr, helpEn, 'class="at-q__help"')}` : ''}
          </div>`;
const stepper = (id, min, max, step, val, unit, labelFr, labelEn) => `<div class="at-stepper" data-target="${id}" data-step="${step}">
              <button type="button" data-d="-1" aria-label="−">−</button>
              <output id="${id}Out" for="${id}">${val}<small>${unit}</small></output>
              <button type="button" data-d="1" aria-label="+">+</button>
            </div>
            <input class="at-range" type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}" aria-label="${esc(labelFr)}">`;
const chips = (name, items, val, cls = '') => `<div class="at-chips${cls ? ' ' + cls : ''}" data-name="${name}" data-value="${val}" role="group">${items.map(([v, fr, en, sFr, sEn]) =>
  `<button type="button" class="at-chip" data-v="${v}" aria-pressed="${String(v) === String(val)}">${t('span', fr, en ?? fr)}${sFr ? t('small', sFr, sEn ?? sFr) : ''}</button>`).join('')}</div>`;
const answer = (p, kFr = 'Votre réponse', kEn = 'Your answer') => `
          <div class="at-answer" id="${p}Answer" aria-live="polite">
            ${t('div', kFr, kEn, 'class="at-answer__k"')}
            <div class="at-answer__big" id="${p}Big">…</div>
            <p class="at-answer__txt" id="${p}Txt"></p>
          </div>`;
const actions = `
          <div class="at-actions">
            <button type="button" class="at-btn at-btn--main" data-at-action="print">🖨️ ${t('span', 'Imprimer la fiche', 'Print the sheet')}</button>
            <button type="button" class="at-btn" data-at-action="copy">📋 ${t('span', 'Copier le résultat', 'Copy the result')}</button>
          </div>`;
const more = (id, fr, en) => `
          <details class="at-more">
            ${t('summary', fr, en)}
            <div class="at-more__body" id="${id}"></div>
          </details>`;
const svg = (id, h, label) => `<svg class="at-svg" id="${id}" viewBox="0 0 800 ${h}" role="img" aria-label="${esc(label)}"></svg>`;
const tabs = (list) => `
      <div class="at-tabs" role="tablist">${list.map(([panel, ico, fr, en, sFr, sEn], i) => `
        <button type="button" class="at-tab" role="tab" data-panel="${panel}" aria-selected="${i === 0}"><span class="at-tab__ico" aria-hidden="true">${ico}</span><span>${t('strong', fr, en)}${t('small', sFr, sEn)}</span></button>`).join('')}
      </div>`;
const panel = (id, active, left, right) => `
      <section class="at-panel${active ? ' is-active' : ''}" id="${id}" role="tabpanel">
        <div>${left}
        </div>
        <div>${right}
        </div>
      </section>`;

// ---------- les 3 pages ----------
const PAGES = [
  {
    slug: 'calculateur-marque-elan-saut-longueur-triple-saut',
    title: 'Calculateur marque d\'élan saut en longueur & triple saut | ProfEPS',
    desc: 'Calculez en 2 clics la marque d\'élan au saut en longueur (en mètres et en pieds) et les marques des 3 bonds du triple saut. Outil gratuit pour prof d\'EPS et entraîneur, avec schéma imprimable.',
    h1Fr: 'Marque d\'élan au saut en longueur et marques du triple saut',
    h1En: 'Long jump run-up mark & triple jump marks calculator',
    leadFr: 'Entrez la taille de l\'élève et le nombre de foulées : l\'outil vous dit où poser la marque de départ, en mètres et en pieds. Pour le triple saut, il trace les marques des 3 bonds et la bonne planche.',
    leadEn: 'Enter the athlete\'s height and number of strides: the tool tells you where to put the starting mark, in metres and foot-lengths. For the triple jump, it draws the marks of the 3 phases and picks the right board.',
    crumb: 'Marque d\'élan longueur & triple saut',
    silo: ['aps-saut-longueur-triple-saut-eps-maroc.html', 'Saut en longueur & triple saut en EPS'],
    card: `${tabs([
      ['marque-elan', '📏', 'Marque d\'élan', 'Run-up mark', 'Longueur : où placer le départ ?', 'Long jump: where to start?'],
      ['triple-saut', '🦘', 'Triple saut', 'Triple jump', 'Marques des 3 bonds et planche', '3 phase marks and board'],
    ])}${panel('marque-elan', true,
      q(1, 'Taille de l\'élève', 'Athlete\'s height', stepper('elTaille', 130, 200, 1, 170, 'cm', 'Taille de l\'élève'), 'Une estimation suffit : la foulée d\'élan vaut environ 1,11 fois la taille.', 'An estimate is enough: a run-up stride is about 1.11 × height.') +
      q(2, 'Nombre de foulées d\'élan', 'Number of run-up strides', chips('elFoulees', [[8, '8', null, 'débutant', 'beginner'], [10, '10', null, 'collège', 'middle school'], [12, '12', null, 'lycée', 'high school'], [14, '14'], [16, '16', null, 'confirmé', 'advanced'], [18, '18']], 12), 'On compte chaque appui. Collège : 8 à 10, lycée : 10 à 14, athlètes licenciés : 16 à 18.', 'Count every foot contact. Middle school: 8–10, high school: 10–14, club athletes: 16–18.') +
      `\n          <ul class="at-tips">${t('li', 'Mord la planche ? Reculez la marque d\'un pied.', 'Fouls the board? Move the mark back one foot-length.')}${t('li', 'Appel trop loin de la planche ? Avancez d\'un pied.', 'Takes off too far from the board? Move it forward one foot-length.')}</ul>`,
      answer('el') + `\n          <div class="at-mini" id="elMini"></div>\n          ${svg('elSvg', 170, 'Schéma de la piste d\'élan')}` + actions + more('elTable', 'Tableau pour toute la classe (8 à 18 foulées)', 'Table for the whole class (8–18 strides)'))}${panel('triple-saut', false,
      q(1, 'Performance visée au triple saut', 'Target triple jump distance', stepper('tsTotal', 6, 15, 0.05, 9, 'm', 'Performance visée'), 'Une valeur réaliste : la meilleure marque de l\'élève ou l\'objectif du cycle.', 'A realistic value: the athlete\'s best or the target for the unit.') +
      q(2, 'Planche d\'appel (distance au sable)', 'Take-off board (distance to sand)', chips('tsPlanche', [[5, '5 m'], [7, '7 m'], [9, '9 m'], [11, '11 m'], [13, '13 m']], 7), 'L\'outil vous prévient si la planche est trop loin pour l\'élève.', 'The tool warns you if the board is too far for the athlete.') +
      `\n          <ul class="at-tips">${t('li', 'Répartition conseillée : cloche-pied 35 %, foulée 30 %, saut 35 %.', 'Recommended split: hop 35%, step 30%, jump 35%.')}${t('li', 'Posez un plot ou une latte sur chaque marque pour guider le rythme.', 'Put a cone or a stick on each mark to guide the rhythm.')}</ul>`,
      answer('ts') + `\n          <div class="at-mini" id="tsMini"></div>\n          ${svg('tsSvg', 170, 'Schéma des 3 bonds du triple saut')}` + actions + more('tsTable', 'Tableau des marques de 7 à 13 m', 'Mark table from 7 to 13 m'))}`,
    content: `
      <h2>Calculer la marque d'élan au saut en longueur en 2 réglages</h2>
      <p>Une bonne course d'élan est la clé du saut en longueur : l'élève doit arriver sur la planche à vitesse maximale, sans piétiner ni mordre. Le plus difficile pour l'enseignant est de trouver vite, pour chaque élève, l'endroit où poser la marque de départ. Ce calculateur répond en une phrase : il vous donne la distance à la planche en mètres et en « pieds » (les chaussures posées bout à bout), la méthode utilisée sur le terrain quand on n'a pas de décamètre.</p>
      <p>Le calcul repose sur une règle simple : la foulée moyenne de la course d'élan vaut environ <strong>1,11 fois la taille</strong> de l'élève. Un élève de 1,70 m fait des foulées d'environ 1,89 m ; avec 12 foulées, la marque se place donc à environ 22,6 m de la planche. La longueur du pied est estimée à 15,8 % de la taille, ce qui permet de convertir cette distance en nombre de pieds (environ 84 pieds dans cet exemple).</p>
      <div class="at-how">
        <div><b>1. Mesurer</b>Notez la taille de l'élève (une estimation au centimètre près suffit).</div>
        <div><b>2. Choisir</b>Sélectionnez le nombre de foulées adapté au niveau de la classe.</div>
        <div><b>3. Ajuster</b>Faites 3 essais, puis avancez ou reculez la marque d'un pied.</div>
      </div>
      <h3>Combien de foulées d'élan en EPS ?</h3>
      <p>Au collège, une course de <strong>8 à 10 foulées</strong> suffit : l'élève garde le contrôle de sa vitesse et réussit plus souvent son appel. Au lycée, on passe à <strong>10 à 14 foulées</strong>. Les athlètes licenciés utilisent 16 à 18 foulées, voire plus. Comptez chaque appui au sol, en démarrant le pied d'appel sur la marque : c'est la façon la plus simple de rendre le départ reproductible d'un essai à l'autre.</p>
      <h3>Ajuster la marque après les premiers essais</h3>
      <p>Le calcul donne un point de départ fiable, mais chaque élève a sa propre foulée. Observez trois essais : si l'élève mord la planche, reculez la marque d'un pied ; s'il prend son appel trop loin, avancez-la d'un pied. Demandez à un camarade de regarder l'appel : c'est un excellent rôle d'observateur pour les élèves dispensés ou en attente. Le tableau « pour toute la classe » vous évite de refaire le calcul pour chaque nombre de foulées.</p>

      <h2>Triple saut : placer les marques des 3 bonds</h2>
      <p>Au triple saut, la difficulté vient du rythme : l'élève enchaîne un <strong>cloche-pied</strong> (même pied à l'appel et à la réception), une <strong>foulée bondissante</strong> (changement de pied) et un <strong>saut</strong> final dans le sable. Une répartition équilibrée, proche de <strong>35 % / 30 % / 35 %</strong>, évite le défaut le plus fréquent : un premier bond trop long qui « écrase » la foulée et casse la vitesse.</p>
      <p>Indiquez la performance visée et la planche utilisée : l'outil trace la marque 1 (fin du cloche-pied) et la marque 2 (fin de la foulée), mesurées depuis la planche. Pour un objectif de 9 m, on obtient 3,15 m pour le cloche-pied, 2,70 m pour la foulée et 3,15 m pour le saut : les marques se placent à 3,15 m et 5,85 m de la planche. Posez un plot, une latte ou un cerceau sur chaque marque : les élèves visualisent le rythme « long – court – long » et corrigent seuls leur répartition.</p>
      <h3>Quelle planche choisir ?</h3>
      <p>Le choix de la planche dépend du niveau. L'outil applique ces repères : moins de 8,20 m, planche à 5 ou 7 m ; jusqu'à 10,20 m, planche à 7 ou 9 m ; jusqu'à 11,80 m, planche à 9 m ; au-delà, planche à 11 m. Si la planche choisie est trop loin, la réponse passe en orange : l'élève risque de ne pas atteindre le sable, ce qui est dangereux. Mieux vaut une planche plus proche et un élève qui réussit.</p>

      <h2>Erreurs fréquentes et conseils pour la séance</h2>
      <ul>
        <li><strong>Accélérer trop tard</strong> : la vitesse doit augmenter progressivement jusqu'à la planche, sans freinage sur les dernières foulées.</li>
        <li><strong>Regarder la planche</strong> : l'élève doit regarder devant lui ; la marque de départ bien placée fait le travail.</li>
        <li><strong>Cloche-pied trop haut</strong> au triple saut : il doit être rasant pour garder la vitesse horizontale.</li>
        <li><strong>Pas de repère visuel</strong> : utilisez des plots de couleur pour la marque de départ et les marques de bonds.</li>
      </ul>
      <p>Pour la notation, utilisez le <a href="calculateur-note-eps-maroc.html">calculateur de note EPS</a> qui applique le barème officiel (performance, processus, comportement, connaissances). Retrouvez la progression complète, les situations d'apprentissage et les grilles dans le <a href="aps-saut-longueur-triple-saut-eps-maroc.html">silo saut en longueur et triple saut</a>, et les règles officielles dans le <a href="reglement-saut-longueur-triple-saut-athletisme-eps.html">règlement du saut en longueur et du triple saut</a>.</p>`,
    faq: [
      ['Comment calculer la marque d\'élan au saut en longueur ?', 'Multipliez la taille de l\'élève par 1,11 pour obtenir la longueur moyenne d\'une foulée d\'élan, puis multipliez par le nombre de foulées. Pour 1,70 m et 12 foulées : 1,70 × 1,11 × 12 ≈ 22,6 m. Le calculateur fait ce calcul et convertit la distance en pieds.'],
      ['Combien de foulées d\'élan pour un élève au collège ?', 'Au collège, 8 à 10 foulées suffisent pour garder le contrôle de la vitesse et réussir l\'appel. Au lycée, on utilise 10 à 14 foulées.'],
      ['Quelle répartition des bonds au triple saut ?', 'Une répartition équilibrée proche de 35 % pour le cloche-pied, 30 % pour la foulée et 35 % pour le saut est conseillée chez les jeunes. Elle évite un premier bond trop long qui casse la vitesse.'],
      ['Que faire si l\'élève mord la planche ?', 'Reculez la marque de départ d\'un pied (une chaussure). S\'il prend son appel trop loin de la planche, avancez-la d\'un pied. Ajustez après trois essais.'],
      ['Quelle planche choisir au triple saut en EPS ?', 'Pour une performance inférieure à 8,20 m, une planche à 5 ou 7 m ; jusqu\'à 10,20 m, 7 ou 9 m ; jusqu\'à 11,80 m, 9 m ; au-delà, 11 m.'],
    ],
    links: [
      ['aps-saut-longueur-triple-saut-eps-maroc.html', 'Silo saut en longueur & triple saut', 'Progression, situations, évaluation'],
      ['reglement-saut-longueur-triple-saut-athletisme-eps.html', 'Règlement longueur & triple saut', 'Essais, planche, mesure'],
      ['calculateur-course-elan-j-fosbury-saut-hauteur.html', 'Calculateur saut en hauteur', 'Course en J et départage'],
      ['calculateur-haies-indice-perte-intervalle.html', 'Calculateur course de haies', 'Indice de perte et intervalle'],
      ['calculateur-note-eps-maroc.html', 'Calculateur de note EPS', 'Barème officiel par niveau'],
      ['ebook-athletisme-performance.html', 'Ebook Athlétisme Performance', 'Séances prêtes à l\'emploi'],
    ],
  },
  {
    slug: 'calculateur-course-elan-j-fosbury-saut-hauteur',
    title: 'Calculateur course d\'élan en J Fosbury & départage saut en hauteur | ProfEPS',
    desc: 'Tracez la course d\'élan en J du Fosbury selon la taille et le pied d\'appel, et départagez deux ex aequo au saut en hauteur selon la règle officielle. Outil gratuit pour prof d\'EPS.',
    h1Fr: 'Course d\'élan en J du Fosbury et départage des ex aequo',
    h1En: 'Fosbury J-curve run-up & high jump tie-break calculator',
    leadFr: 'Choisissez le pied d\'appel et la taille : l\'outil place la marque de départ, le début du virage et le point d\'appel sur un schéma. Deuxième onglet : qui gagne quand deux élèves franchissent la même hauteur ?',
    leadEn: 'Pick the take-off foot and height: the tool places the start mark, the start of the curve and the take-off point on a diagram. Second tab: who wins when two athletes clear the same height?',
    crumb: 'Course en J Fosbury & départage',
    silo: ['aps-saut-hauteur-fosbury-eps-maroc.html', 'Saut en hauteur Fosbury en EPS'],
    card: `${tabs([
      ['course-en-j', '↪️', 'Course en J', 'J-curve run-up', 'Où placer la marque de départ ?', 'Where to put the start mark?'],
      ['departage', '⚖️', 'Départage ex aequo', 'Tie-break', 'Même hauteur : qui est devant ?', 'Same height: who ranks ahead?'],
    ])}${panel('course-en-j', true,
      q(1, 'Pied d\'appel', 'Take-off foot', chips('hjPied', [['G', 'Gauche', 'Left', 'départ à droite', 'start on the right'], ['D', 'Droit', 'Right', 'départ à gauche', 'start on the left']], 'G', 'at-seg'), 'Le pied d\'appel est le pied le plus éloigné de la barre au moment de l\'impulsion.', 'The take-off foot is the foot farthest from the bar at take-off.') +
      q(2, 'Taille de l\'élève', 'Athlete\'s height', stepper('hjTaille', 130, 205, 1, 170, 'cm', 'Taille de l\'élève'), 'Toutes les distances sont proportionnelles à la taille.', 'All distances scale with height.') +
      `\n          <ul class="at-tips">${t('li', 'Course de 8 foulées : 4 en ligne droite, 4 dans le virage.', '8-stride run-up: 4 straight, 4 on the curve.')}${t('li', 'Pendant le virage, l\'élève penche le corps vers l\'intérieur, sans baisser l\'épaule.', 'On the curve, the athlete leans inwards without dropping the shoulder.')}</ul>`,
      answer('hj') + `\n          <div class="at-mini" id="hjMini"></div>\n          ${svg('hjSvg', 420, 'Schéma vu de dessus de la course d\'élan en J')}` + actions)}${panel('departage', false,
      q('A', 'Athlète A : dernière barre franchie au…', 'Athlete A: last height cleared at…', chips('tieA', [[1, '1er essai', '1st try', 'O'], [2, '2e essai', '2nd try', 'XO'], [3, '3e essai', '3rd try', 'XXO']], 2, 'at-seg at-seg3')) +
      q('A', 'Athlète A : échecs aux barres d\'avant', 'Athlete A: failures at earlier heights', chips('tieAx', [[0, '0'], [1, '1'], [2, '2'], [3, '3']], 0)) +
      q('B', 'Athlète B : dernière barre franchie au…', 'Athlete B: last height cleared at…', chips('tieB', [[1, '1er essai', '1st try', 'O'], [2, '2e essai', '2nd try', 'XO'], [3, '3e essai', '3rd try', 'XXO']], 1, 'at-seg at-seg3')) +
      q('B', 'Athlète B : échecs aux barres d\'avant', 'Athlete B: failures at earlier heights', chips('tieBx', [[0, '0'], [1, '1'], [2, '2'], [3, '3']], 1)),
      answer('tie', 'Classement', 'Ranking') +
      `\n          <ul class="at-tips">${t('li', '<strong>Règle 1</strong> : le moins d\'essais à la dernière hauteur franchie.', '<strong>Rule 1</strong>: fewest attempts at the last height cleared.')}${t('li', '<strong>Règle 2</strong> : le moins d\'échecs sur tout le concours.', '<strong>Rule 2</strong>: fewest failures in the whole competition.')}${t('li', '<strong>Toujours égaux</strong> : ex aequo, ou barrage pour la 1re place.', '<strong>Still tied</strong>: shared place, or jump-off for 1st place.')}</ul>` + actions)}`,
    content: `
      <h2>Tracer la course d'élan en J du Fosbury, sans décamètre ni calcul</h2>
      <p>Au saut en hauteur, la réussite du Fosbury flop se joue avant la barre : une course en J bien tracée donne à l'élève la vitesse et l'inclinaison qui lui permettent de tourner le dos à la barre au moment de l'impulsion. Le problème, en cours d'EPS, est de placer rapidement une marque de départ différente pour chaque élève. Ce calculateur le fait à partir de deux informations seulement : le <strong>pied d'appel</strong> et la <strong>taille</strong>.</p>
      <p>Première règle : un élève qui prend son appel du <strong>pied gauche part à droite</strong> du tapis, et inversement. Le pied d'appel est toujours le pied le plus éloigné de la barre. L'outil calcule ensuite trois repères proportionnels à la taille : l'<strong>écart latéral</strong> entre la marque de départ et le poteau proche (2,15 × la taille), le <strong>recul</strong> perpendiculaire à la barre (6,40 × la taille) et le <strong>début du virage</strong> (2,95 × la taille). Pour un élève de 1,70 m : marque de départ à 3,65 m sur le côté du poteau et 10,88 m en arrière, virage à 5,02 m de la barre.</p>
      <div class="at-how">
        <div><b>1. Départ</b>Posez un plot à l'écart et au recul indiqués : c'est la marque de départ.</div>
        <div><b>2. Virage</b>Un deuxième plot marque le début de la courbe (4 dernières foulées).</div>
        <div><b>3. Appel</b>L'impulsion se fait à environ 80 cm du poteau proche, devant la barre.</div>
      </div>
      <h3>Le point d'appel</h3>
      <p>Le point d'appel se situe à environ <strong>0,48 × la taille</strong> devant le plan de la barre (environ 82 cm pour 1,70 m), et à environ 80 cm du poteau proche. Un appel trop près de la barre fait tomber l'élève sur la barre en montant ; trop loin, il redescend avant de la franchir. Matérialisez ce point avec un trait de craie ou un morceau de ruban adhésif : l'élève le vise pendant ses premiers essais, puis s'en passe.</p>
      <h3>Une course en 8 foulées</h3>
      <p>La course classique compte <strong>8 foulées</strong> : 4 en ligne droite pour prendre de la vitesse, puis 4 dans le virage. Dans la courbe, l'élève incline tout le corps vers l'intérieur, comme un cycliste dans un virage, sans baisser l'épaule. Au collège, on peut commencer avec 5 ou 6 foulées (2 droites, 3 ou 4 en courbe) en gardant la même logique de placement.</p>

      <h2>Départager deux ex aequo au saut en hauteur</h2>
      <p>Lors d'un concours de classe ou d'une compétition scolaire, deux élèves terminent souvent avec la même meilleure hauteur. Le règlement prévoit un départage en deux étapes, que l'outil applique automatiquement :</p>
      <ol>
        <li><strong>Moins d'essais à la dernière hauteur franchie</strong> : celui qui a passé la barre au 1er essai (O) est devant celui qui l'a passée au 2e (XO) ou au 3e essai (XXO).</li>
        <li><strong>Si l'égalité persiste, moins d'échecs sur tout le concours</strong> : on additionne les échecs aux barres précédentes et ceux de la dernière hauteur franchie.</li>
        <li><strong>Égalité parfaite</strong> : les élèves sont classés ex aequo ; pour la première place seulement, on organise un barrage (un essai par hauteur), sauf si les deux athlètes acceptent de partager le titre.</li>
      </ol>
      <p>Exemple : A passe la dernière barre en XO sans échec avant ; B la passe en O mais a eu un échec plus tôt. B est devant, car la règle 1 suffit : les échecs précédents ne comptent que si la règle 1 ne départage pas. C'est une question classique des QCM et des concours d'enseignement.</p>

      <h2>Conseils pour la séance et la sécurité</h2>
      <ul>
        <li>Vérifiez que le tapis de réception est assez grand et bien positionné avant tout saut en Fosbury.</li>
        <li>Commencez avec un élastique à la place de la barre : les élèves osent davantage.</li>
        <li>Faites travailler la course en J seule, sans sauter, en courant autour d'un cerceau ou d'un plot.</li>
        <li>Notez la marque de départ de chaque élève sur une fiche : il la retrouve d'une séance à l'autre.</li>
      </ul>
      <p>Pour la note, utilisez le <a href="calculateur-note-eps-maroc.html">calculateur de note EPS</a> qui applique le barème officiel. La progression complète, les situations d'apprentissage et l'évaluation se trouvent dans le <a href="aps-saut-hauteur-fosbury-eps-maroc.html">silo saut en hauteur</a>, et les règles officielles (essais, barre, départage) dans le <a href="reglement-saut-hauteur-perche-athletisme-eps.html">règlement du saut en hauteur et de la perche</a>.</p>`,
    faq: [
      ['De quel côté partir au Fosbury flop ?', 'Un élève qui prend son appel du pied gauche part du côté droit du tapis ; un élève qui prend son appel du pied droit part du côté gauche. Le pied d\'appel est le pied le plus éloigné de la barre.'],
      ['Comment placer la marque de départ de la course en J ?', 'La marque se place à environ 2,15 fois la taille sur le côté du poteau proche et 6,40 fois la taille en arrière de la barre. Pour 1,70 m : 3,65 m sur le côté et 10,88 m en arrière. Le virage commence à 2,95 fois la taille de la barre.'],
      ['Où se situe le point d\'appel au saut en hauteur ?', 'Environ 0,48 fois la taille devant le plan de la barre (80 à 85 cm pour la plupart des élèves), à environ 80 cm du poteau proche.'],
      ['Comment départager deux ex aequo au saut en hauteur ?', 'D\'abord le moins d\'essais à la dernière hauteur franchie, puis le moins d\'échecs sur tout le concours. Si l\'égalité persiste, les athlètes sont ex aequo ; pour la première place, on organise un barrage.'],
      ['Combien de foulées pour la course d\'élan en J ?', 'Huit foulées : quatre en ligne droite et quatre dans le virage. Au collège, on peut commencer avec cinq ou six foulées.'],
    ],
    links: [
      ['aps-saut-hauteur-fosbury-eps-maroc.html', 'Silo saut en hauteur Fosbury', 'Progression, situations, évaluation'],
      ['reglement-saut-hauteur-perche-athletisme-eps.html', 'Règlement saut en hauteur', 'Essais, barre, départage'],
      ['calculateur-marque-elan-saut-longueur-triple-saut.html', 'Calculateur saut en longueur', 'Marque d\'élan et triple saut'],
      ['calculateur-haies-indice-perte-intervalle.html', 'Calculateur course de haies', 'Indice de perte et intervalle'],
      ['calculateur-note-eps-maroc.html', 'Calculateur de note EPS', 'Barème officiel par niveau'],
      ['ebook-athletisme-performance.html', 'Ebook Athlétisme Performance', 'Séances prêtes à l\'emploi'],
    ],
  },
  {
    slug: 'calculateur-haies-indice-perte-intervalle',
    title: 'Calculateur course de haies : indice de perte ΔT & intervalle | ProfEPS',
    desc: 'Mesurez le temps perdu aux haies (T haies − T plat), obtenez un diagnostic clair et l\'intervalle idéal selon la taille de l\'élève. Outil gratuit pour prof d\'EPS, avec estimation de note.',
    h1Fr: 'Course de haies : temps perdu et intervalle idéal',
    h1En: 'Hurdles calculator: time lost & ideal hurdle spacing',
    leadFr: 'Entrez deux chronos (sur le plat et avec les haies) : l\'outil vous dit combien de temps l\'élève perd et quoi corriger. Deuxième onglet : la taille suffit pour choisir l\'intervalle et tracer les zones d\'appel et de reprise.',
    leadEn: 'Enter two times (flat and with hurdles): the tool tells you how much time the athlete loses and what to fix. Second tab: height alone gives the hurdle spacing and the take-off and landing zones.',
    crumb: 'Haies : indice de perte & intervalle',
    silo: ['aps-course-haies-eps-maroc.html', 'Course de haies en EPS'],
    card: `${tabs([
      ['temps-perdu', '⏱️', 'Temps perdu', 'Time lost', 'Combien coûtent les haies ?', 'How much do hurdles cost?'],
      ['intervalle', '📐', 'Intervalle & zones', 'Spacing & zones', 'Quel écart entre les haies ?', 'How far apart?'],
    ])}${panel('temps-perdu', true,
      q(1, 'Chrono sur le plat (sans haies)', 'Flat time (no hurdles)', stepper('hdPlat', 6, 16, 0.05, 8.2, 's', 'Chrono sur le plat'), 'Même distance que la course de haies : 50 m au collège (1AC, 2AC), 60 m ensuite.', 'Same distance as the hurdle race: 50 m or 60 m.') +
      q(2, 'Chrono avec les 4 haies', 'Time with the 4 hurdles', stepper('hdHaies', 6.5, 20, 0.05, 9.35, 's', 'Chrono avec les haies')) +
      `
          <details class="at-more">
            ${t('summary', 'Estimer la note EPS Maroc (facultatif)', 'Estimate the Moroccan PE grade (optional)')}
            <div class="at-more__body">
              <label>${t('span', 'Niveau', 'Grade')}<select class="at-select" id="hdNiv"><option value="1AC">1AC · 50 m</option><option value="2AC">2AC · 50 m</option><option value="3AC">3AC · 60 m</option><option value="TC">Tronc commun · 60 m</option><option value="1BAC">1re Bac · 60 m</option><option value="2BAC" selected>2e Bac · 60 m</option></select></label>
              <label>${t('span', 'Sexe', 'Sex')}<select class="at-select" id="hdSexe"><option value="G">Garçons</option><option value="F">Filles</option></select></label>
              <label>${t('span', 'Appuis entre les haies', 'Strides between hurdles')}<select class="at-select" id="hdRythme"><option value="3" selected>3 appuis réguliers</option><option value="4">4 appuis réguliers</option><option value="5">5 appuis réguliers</option><option value="irr">Irrégulier / piétinement</option></select></label>
              <p class="at-answer__txt" id="hdNote" style="margin-top:.7rem"></p>
              ${t('p', 'Estimation indicative (performance + processus du barème officiel). La note finale reste celle de l\'enseignant.', 'Indicative estimate. The final grade is set by the teacher.', 'class="at-q__help"')}
            </div>
          </details>`,
      answer('hd', 'Temps perdu aux haies', 'Time lost over hurdles') + `\n          <div class="at-mini" id="hdMini"></div>\n          ${svg('hdSvg', 160, 'Comparaison des chronos sur le plat et avec haies')}` + actions)}${panel('intervalle', false,
      q(1, 'Taille de l\'élève', 'Athlete\'s height', stepper('ivTaille', 130, 205, 1, 172, 'cm', 'Taille de l\'élève'), 'L\'outil propose le couloir qui permet de courir en 3 appuis réguliers.', 'The tool suggests the lane that allows 3 regular strides.') +
      `\n          <ul class="at-tips">${t('li', 'Proposez 3 ou 4 couloirs d\'intervalles différents : chaque élève choisit le sien.', 'Set up 3 or 4 lanes with different spacings: each athlete picks one.')}${t('li', 'Appel loin, reprise près : environ 2/3 du franchissement avant la haie, 1/3 après.', 'Take off far, land close: about 2/3 of the clearance before the hurdle, 1/3 after.')}</ul>`,
      answer('iv', 'Couloir conseillé', 'Suggested lane') + `\n          <div class="at-mini" id="ivMini"></div>\n          ${svg('ivSvg', 190, 'Schéma de l\'intervalle entre deux haies')}` + actions)}`,
    content: `
      <h2>Mesurer le temps perdu aux haies : l'indice ΔT</h2>
      <p>En course de haies, la question n'est pas seulement « combien de temps ? », mais « combien de temps l'élève perd-il en franchissant les haies ? ». La méthode la plus simple consiste à chronométrer l'élève deux fois sur la <strong>même distance</strong> : une fois sur le plat, une fois avec les haies. La différence, appelée <strong>indice de perte</strong> ou ΔT (T haies − T plat), mesure directement la qualité du franchissement, indépendamment de la vitesse de l'élève.</p>
      <p>Exemple : 8,20 s sur le plat, 9,35 s avec 4 haies. Les haies coûtent 1,15 s, soit environ 0,29 s par haie, et l'élève conserve 87,7 % de sa vitesse. Le calculateur traduit ce chiffre en un diagnostic clair :</p>
      <ul>
        <li><strong>ΔT ≤ 1,15 s</strong> : franchissement rasant, la vitesse est très bien conservée.</li>
        <li><strong>ΔT ≤ 1,45 s</strong> : bon franchissement ; l'élève peut engager davantage le buste pour passer plus bas.</li>
        <li><strong>ΔT ≤ 1,85 s</strong> : franchissement « en cloche » ; il faut prendre l'appel plus loin (vers 1,90 m de la haie) et reprendre activement derrière.</li>
        <li><strong>ΔT &gt; 1,85 s</strong> : perte importante, souvent due à un freinage ou à un piétinement devant la haie ; un intervalle plus court permet de retrouver 3 ou 4 appuis réguliers.</li>
      </ul>
      <div class="at-how">
        <div><b>1. Chrono plat</b>Faites courir la distance sans haies (50 ou 60 m).</div>
        <div><b>2. Chrono haies</b>Même distance avec les 4 haies, dans le couloir choisi.</div>
        <div><b>3. Diagnostic</b>Lisez le temps perdu par haie et le conseil de correction.</div>
      </div>
      <h3>Une estimation de la note EPS (facultative)</h3>
      <p>Le bloc « Estimer la note EPS Maroc » reprend le barème officiel de la partie motrice : performance et processus selon le niveau (par exemple 6 + 8 en 1AC, 6 + 6 en tronc commun, 7 + 7 en 2e Bac). La performance dépend du chrono avec haies, le processus combine l'indice de perte et la régularité des appuis entre les haies. Ce résultat reste une estimation : la note finale est fixée par l'enseignant. Pour la note complète, utilisez le <a href="calculateur-note-eps-maroc.html">calculateur de note EPS</a>.</p>

      <h2>Choisir l'intervalle entre les haies selon la taille</h2>
      <p>Un intervalle trop long oblige l'élève à allonger ses foulées ou à ajouter un appui, ce qui change sa jambe d'attaque ; trop court, il piétine. L'objectif en EPS est de courir en <strong>3 appuis réguliers</strong> entre les haies (toujours la même jambe d'attaque). À partir de la taille, l'outil estime la foulée de course et propose l'un des quatre couloirs classiques :</p>
      <ul>
        <li><strong>Couloir 1</strong> : intervalle 6,50 m, haies de 50 à 60 cm ;</li>
        <li><strong>Couloir 2</strong> : intervalle 7,00 m, haies de 60 à 65 cm ;</li>
        <li><strong>Couloir 3</strong> : intervalle 7,50 m, haies de 65 à 76 cm ;</li>
        <li><strong>Couloir 4</strong> : intervalle 8,00 m, haies de 76 à 84 cm.</li>
      </ul>
      <h3>Les zones d'appel et de reprise</h3>
      <p>Un franchissement efficace est rasant : l'élève prend son appel loin de la haie et se reçoit près d'elle, environ <strong>2/3 avant et 1/3 après</strong>. L'outil donne ces deux distances : pour 1,72 m, appel à 1,98 m avant la haie et reprise à 0,98 m après. Tracez un trait de craie à l'appel et posez une latte souple à la reprise : l'élève voit immédiatement s'il « saute » la haie au lieu de la courir. La distance du départ à la première haie est aussi indiquée : 12,30 à 12,80 m (8 appuis) pour les élèves de 1,70 m et plus, 11,50 à 12,00 m sinon.</p>

      <h2>Conseils pour la séance</h2>
      <ul>
        <li>Installez plusieurs couloirs d'intervalles différents : chaque élève choisit celui où il court en 3 appuis.</li>
        <li>Commencez avec des haies basses ou des lattes au sol pour fixer le rythme avant la hauteur.</li>
        <li>Faites chronométrer les élèves entre eux : le calcul du ΔT devient un vrai travail de coéquipier.</li>
        <li>Utilisez des haies qui basculent vers l'avant pour la sécurité.</li>
      </ul>
      <p>Retrouvez la progression complète, les situations d'apprentissage et l'évaluation dans le <a href="aps-course-haies-eps-maroc.html">silo course de haies</a>, et les hauteurs et distances officielles dans le <a href="reglement-course-haies-100m-110m-400m-athletisme-eps.html">règlement de la course de haies</a>.</p>`,
    faq: [
      ['Comment calculer l\'indice de perte aux haies ?', 'Chronométrez l\'élève sur la même distance sans haies puis avec haies. L\'indice de perte est la différence : ΔT = T haies − T plat. Divisé par le nombre de haies, il donne le temps perdu par haie.'],
      ['Quel est un bon indice de perte en EPS ?', 'Sur 4 haies, un ΔT inférieur ou égal à 1,15 s correspond à un franchissement rasant. Jusqu\'à 1,45 s, le franchissement est bon ; au-delà de 1,85 s, la perte est importante.'],
      ['Quel intervalle entre les haies pour un élève ?', 'Il dépend de la taille : 6,50 m, 7,00 m, 7,50 m ou 8,00 m. Le calculateur choisit le couloir qui permet de courir en 3 appuis réguliers.'],
      ['Où placer l\'appel avant la haie ?', 'Environ 2/3 du franchissement se fait avant la haie : pour un élève de 1,72 m, l\'appel se situe vers 1,98 m avant la haie et la reprise vers 0,98 m après.'],
      ['Combien de haies en EPS au Maroc ?', 'Les épreuves scolaires utilisent souvent 4 haies : 50 m haies en 1AC et 2AC, 60 m haies à partir de la 3AC.'],
    ],
    links: [
      ['aps-course-haies-eps-maroc.html', 'Silo course de haies', 'Progression, situations, évaluation'],
      ['reglement-course-haies-100m-110m-400m-athletisme-eps.html', 'Règlement course de haies', 'Hauteurs et distances'],
      ['calculateur-marque-elan-saut-longueur-triple-saut.html', 'Calculateur saut en longueur', 'Marque d\'élan et triple saut'],
      ['calculateur-course-elan-j-fosbury-saut-hauteur.html', 'Calculateur saut en hauteur', 'Course en J et départage'],
      ['chronometre-minuteur-eps.html', 'Chronomètre EPS', 'Pour mesurer T plat et T haies'],
      ['calculateur-note-eps-maroc.html', 'Calculateur de note EPS', 'Barème officiel par niveau'],
    ],
  },
];

// ---------- assemblage ----------
const tpl = read(TPL);
const headEnd = tpl.indexOf('</head>');
const headTpl = tpl.slice(0, headEnd);
const nav = tpl.slice(tpl.indexOf('<!-- PROFEPS_UNIFIED_NAVBAR_START -->'), tpl.indexOf('<!-- PROFEPS_UNIFIED_NAVBAR_END -->') + '<!-- PROFEPS_UNIFIED_NAVBAR_END -->'.length);
const footer = tpl.slice(tpl.indexOf('<footer class="footer" id="profeps-unified-footer">'), tpl.indexOf('</footer>', tpl.indexOf('id="profeps-unified-footer"')) + '</footer>'.length);
const feedback = tpl.slice(tpl.indexOf('<!-- PROFEPS_FEEDBACK_SCRIPT_START -->'), tpl.indexOf('<!-- PROFEPS_FEEDBACK_SCRIPT_END -->') + '<!-- PROFEPS_FEEDBACK_SCRIPT_END -->'.length);
const OLD_URL = 'https://profeps.ma/' + TPL;
const words = (h) => h.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;

for (const p of PAGES) {
  const url = `https://profeps.ma/${p.slug}.html`;
  let head = headTpl.replace(/<style id="profeps-calculator-ui-css">[\s\S]*?<\/style>\n?/, '');
  head = head.split(OLD_URL).join(url);
  head = head.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(p.title)}</title>`);
  head = head.replace(/(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")[^"]*"/g, `$1${esc(p.desc)}"`);
  head = head.replace(/(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*"/g, `$1${esc(p.title)}"`);
  const graph = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebApplication', name: p.h1Fr, url, applicationCategory: 'EducationalApplication', operatingSystem: 'Web', inLanguage: ['fr', 'en'], isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'MAD' }, description: p.desc, publisher: { '@id': 'https://profeps.ma/#organization' } },
    { '@type': 'FAQPage', mainEntity: p.faq.map(([qq, a]) => ({ '@type': 'Question', name: qq, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ] };
  head = head.replace(/<script type="application\/ld\+json">\{"@context":"https:\/\/schema.org","@graph":[^\n]*<\/script>/, () => `<script type="application/ld+json">${JSON.stringify(graph)}</script>`);
  const crumb = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Accueil ProfEPS Maroc', item: 'https://profeps.ma/' },
    { '@type': 'ListItem', position: 2, name: 'Calculateurs & Physiologie Sportive', item: 'https://profeps.ma/hub-outils-sport-performance.html' },
    { '@type': 'ListItem', position: 3, name: p.crumb, item: url },
  ] };
  head = head.replace(/<script type="application\/ld\+json">\{"@context":"https:\/\/schema.org","@type":"BreadcrumbList"[^\n]*<\/script>/, () => `<script type="application/ld+json">${JSON.stringify(crumb)}</script>`);
  head += `  <link rel="stylesheet" href="/assets/outils-athle.css?v=${VER}">\n`;

  const body = `
  <header class="at-hero">
    <div class="at-hero__in">
      <div class="at-hero__top">
        ${t('span', 'Outil gratuit · Athlétisme', 'Free tool · Track &amp; field', 'class="at-kicker"')}
        <div class="at-lang" role="group" aria-label="Langue / Language"><button type="button" data-lang="fr" aria-pressed="true">FR</button><button type="button" data-lang="en" aria-pressed="false">EN</button></div>
      </div>
      ${t('h1', p.h1Fr, p.h1En)}
      ${t('p', p.leadFr, p.leadEn, 'class="at-lead"')}
      <ol class="at-steps">
        <li><b>1</b>${t('span', 'Choisissez l\'onglet', 'Pick a tab')}</li>
        <li><b>2</b>${t('span', 'Réglez 2 valeurs', 'Set 2 values')}</li>
        <li><b>3</b>${t('span', 'Lisez la réponse et imprimez', 'Read the answer and print')}</li>
      </ol>
    </div>
  </header>

  <main id="outil">
    <div class="at-wrap">
      <div class="at-card">${p.card}
      </div>
    </div>

    <article class="at-content">${p.content}

      <h2>Questions fréquentes</h2>
      <div class="at-faq">
${p.faq.map(([qq, a]) => `        <details><summary>${qq}</summary><p>${a}</p></details>`).join('\n')}
      </div>

      <h2>Voir aussi</h2>
      <nav class="at-links" aria-label="Pages liées">
${p.links.map(([href, n, d]) => `        <a href="${href}">${n}<span>${d}</span></a>`).join('\n')}
      </nav>
    </article>
  </main>
`;
  const html = `${head}</head>\n<body class="tpl-tool min-h-screen flex flex-col bg-slate-50">\n${nav.replace(/data-current-file="[^"]*"/, `data-current-file="${p.slug}.html"`)}\n${body}\n  ${footer}\n\n  <script src="/assets/outils-athle.js?v=${VER}" defer></script>\n  ${feedback}\n</body>\n</html>\n`;
  fs.writeFileSync(path.join(PUB, p.slug + '.html'), html);
  console.log(p.slug, '·', words(p.content + p.faq.flat().join(' ')), 'mots de contenu');
}
