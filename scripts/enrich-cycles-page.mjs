// Contenu informatif de cycles-eps-maroc.html (structure du cycle, barème, méthode, exemple, FAQ).
// Idempotent : blocs entre CYCLES_INFO_START/END et CYCLES_FAQ_START/END, FAQPage marqué id="cycles-faq-ld".
// Usage : node scripts/enrich-cycles-page.mjs
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const P = path.join(ROOT, 'public', 'cycles-eps-maroc.html');
let h = fs.readFileSync(P, 'utf8');

const TITLE = 'Projet de cycle EPS Maroc : structure, barème et exemples';
const DESC = 'Projet de cycle EPS au Maroc (collège et lycée) : déroulement des séances, barème officiel par niveau, méthode en 6 étapes, exemple et cycles par APS.';

// Barème fourni par l'auteur du site (OP 2009 collège, OP 2007 lycée).
const BAREME = [
  ['1re année collège (1AC)', 6, 8, 3, 3],
  ['2e année collège (2AC)', 6, 7, 4, 3],
  ['3e année collège (3AC)', 6, 6, 5, 3],
  ['Tronc commun (TC)', 6, 6, 5, 3],
  ['1re année du baccalauréat', 6, 7, 4, 3],
  ['2e année du baccalauréat', 7, 7, 3, 3],
];

const box = 'class="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4"';
const h2 = (n, t) => `<h2 class="text-2xl font-bold text-white flex items-center gap-3"><span class="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-black text-sm">${n}</span><span>${t}</span></h2>`;
const p = (t) => `<p class="text-slate-300 leading-relaxed">${t}</p>`;
const ul = (items, tag = 'ul') => `<${tag} class="text-slate-300 leading-relaxed" style="padding-left:1.3rem;list-style:${tag === 'ul' ? 'disc' : 'decimal'};display:grid;gap:.4rem">${items.map((i) => `<li>${i}</li>`).join('')}</${tag}>`;
const table = (head, rows) => `<div style="overflow-x:auto;border:1px solid rgba(148,163,184,.4);border-radius:12px"><table style="width:100%;border-collapse:collapse;font-size:.9rem"><thead><tr style="background:#0f172a;color:#fff">${head.map((x) => `<th style="padding:.65rem .8rem;text-align:left;border-bottom:1px solid rgba(148,163,184,.4)">${x}</th>`).join('')}</tr></thead><tbody>${rows.map((r, i) => `<tr style="background:${i % 2 ? 'rgba(148,163,184,.14)' : 'transparent'}">${r.map((c) => `<td style="padding:.6rem .8rem;border-bottom:1px solid rgba(148,163,184,.3);vertical-align:top">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const callout = (t) => `<div class="bg-slate-950/60 border border-slate-800/80 rounded-xl p-4 text-slate-300" style="border-left:4px solid #10b981">${t}</div>`;
const a = (href, t) => `<a href="/${href}" style="color:#059669;font-weight:600;text-decoration:underline">${t}</a>`;

const INFO = `<!-- CYCLES_INFO_START -->
    <section ${box} id="definition">
      ${h2('02', 'Qu’est-ce qu’un cycle d’EPS ?')}
      ${p('Un <strong>cycle d’enseignement</strong> est une suite de séances consacrées à une même activité physique, sportive ou artistique (APSA), avec un objectif d’apprentissage précis et une évaluation au début et à la fin. C’est l’unité de base de la programmation en EPS : l’année d’une classe se compose de plusieurs cycles, répartis selon les installations, le climat, le calendrier de l’établissement et les groupes d’activités prévus par les orientations pédagogiques.')}
      ${p('Le <strong>projet de cycle</strong> est le document qui décrit ce cycle avant de l’enseigner : la classe et son niveau de départ, la compétence et les objectifs visés, la situation de référence qui sert à évaluer, la progression séance par séance, les critères de réalisation et de réussite, et la grille de notation. Il relie la programmation annuelle de l’équipe EPS aux fiches de séance que le professeur prépare chaque semaine.')}
      ${table(['Niveau', 'Document', 'Ce qu’il précise'], [
        ['Établissement', a('guide-projet-pedagogique-eps-ass-pdf.html', 'Projet pédagogique EPS'), 'Priorités de l’équipe, programmation des APS sur trois ans'],
        ['Année', a('programmation-annuelle-eps-maroc.html', 'Programmation annuelle'), 'Ordre des cycles par niveau, installations, calendrier'],
        ['Cycle', 'Projet de cycle', 'Objectifs, situation de référence, progression, évaluation'],
        ['Séance', a('modele-fiche-de-seance-eps-pdf.html', 'Fiche de séance'), 'Situations d’apprentissage, consignes, critères, durée'],
      ])}
    </section>

    <section ${box} id="bareme">
      ${h2('03', 'Le barème de notation d’un cycle (sur 20 points)')}
      ${p('La note de fin de cycle se répartit entre trois composantes. La <strong>composante procédurale</strong> (les habiletés motrices) pèse le plus lourd ; elle se divise en deux parties : la <strong>performance</strong> (le produit, souvent individuel : un temps, une distance, un score) et le <strong>processus</strong> (la manière de faire, la qualité de l’action, le jeu collectif). Le processus reçoit la plus grande partie de la note procédurale. La <strong>composante comportementale</strong> évalue l’engagement, le respect des règles, la sécurité et les rôles sociaux (arbitre, juge, observateur). La <strong>composante conceptuelle</strong>, qui évalue les connaissances (règlement, principes d’action, vocabulaire), vaut toujours 3 points.')}
      ${table(['Niveau', 'Performance', 'Processus', 'Comportemental', 'Conceptuel', 'Total'], BAREME.map(([n, pf, pr, co, ce]) => [`<strong>${n}</strong>`, pf, pr, co, ce, pf + pr + co + ce]))}
      ${p('On lit dans ce tableau la logique des orientations pédagogiques : au collège, la part du processus diminue de la 1re à la 3e année (8, puis 7, puis 6 points) pendant que la part comportementale augmente (3, 4, puis 5 points), car l’autonomie et la responsabilité deviennent des objectifs à part entière. Au lycée, la part motrice remonte jusqu’à la 2e année du baccalauréat, où performance et processus comptent autant (7 + 7 points).')}
      ${callout('<strong>Exemple de calcul en 1AC</strong> : un élève obtient 4/6 en performance, 6/8 en processus, 3/3 en comportemental et 2/3 en conceptuel. Sa note de cycle est 4 + 6 + 3 + 2 = <strong>15/20</strong>. Pour les détails par activité et les examens, voir ' + a('evaluation-eps.html', 'l’évaluation en EPS') + ' et ' + a('orientations-pedagogiques-eps-2007-2009.html', 'les orientations pédagogiques 2007 et 2009') + '.')}
    </section>

    <section ${box} id="methode">
      ${h2('04', 'Construire un projet de cycle en 6 étapes')}
      ${ul([
        '<strong>Situer la classe</strong> : niveau, effectif, filles et garçons, élèves dispensés ou à besoins particuliers, installations et matériel disponibles pour l’activité.',
        '<strong>Faire l’évaluation diagnostique</strong> dès la première séance avec la situation de référence : elle révèle ce que les élèves savent déjà faire et ce qui leur manque.',
        '<strong>Fixer l’objectif du cycle</strong> à partir de la compétence du niveau et du diagnostic : une phrase claire, observable, qui dit ce que l’élève saura faire à la fin.',
        '<strong>Bâtir la progression</strong> : des situations d’apprentissage de plus en plus complexes, chacune avec ses consignes, ses ' + a('article-criteres.html', 'critères de réalisation et de réussite') + ' et ses variantes pour différencier.',
        '<strong>Prévoir la régulation</strong> : des moments d’observation et d’évaluation formative en milieu de cycle pour réajuster les groupes et les contenus.',
        '<strong>Préparer l’évaluation sommative</strong> : la même situation de référence qu’au début, notée avec le barème du niveau, pour mesurer les progrès réels.',
      ], 'ol')}
      ${callout('Un bon projet de cycle tient en <strong>deux à quatre pages</strong> : un tableau de progression vaut mieux que de longs paragraphes. Rédigez-le avant le premier cours, puis complétez-le avec les résultats du diagnostic.')}
    </section>

    <section ${box} id="exemple">
      ${h2('05', 'Exemple : déroulement d’un cycle de handball en 1re année collège')}
      ${p('L’exemple ci-dessous illustre une progression type de 12 séances. Il est à adapter à votre classe, à votre terrain et au nombre de séances réellement disponibles.')}
      ${table(['Séances', 'Étape', 'Contenus principaux'], [
        ['1', 'Diagnostic', 'Situation de référence : match à effectif réduit ; observation de la conservation du ballon et de la progression vers la cible'],
        ['2 à 4', 'Conserver et progresser', 'Passes et démarquage, jeu en supériorité numérique, règles essentielles (marcher, zone)'],
        ['5 à 7', 'Attaquer la cible', 'Tir en course, choix entre passer et tirer, montée de balle rapide'],
        ['8', 'Régulation', 'Évaluation formative, observation par les élèves, ajustement des groupes'],
        ['9 à 10', 'Défendre', 'Repli défensif, défense individuelle, récupération du ballon'],
        ['11', 'Consolidation', 'Matchs à thème, rôles d’arbitre et de marqueur'],
        ['12', 'Évaluation bilan', 'Situation de référence notée : performance, processus, comportemental, conceptuel'],
      ])}
      ${p('Les projets complets par activité et par niveau se trouvent dans le répertoire ci-dessous : ' + a('cycle-handball-college-eps-maroc.html', 'cycle handball collège') + ', ' + a('cycle-basketball-college-eps-maroc.html', 'basketball') + ', ' + a('cycle-volleyball-college-eps-maroc.html', 'volleyball') + ', ' + a('cycle-badminton-college-eps-maroc.html', 'badminton') + ' et ' + a('cycle-course-de-duree-eps-college-lycee-pdf.html', 'course de durée') + '.')}
    </section>

    <section ${box} id="erreurs">
      ${h2('06', 'Les erreurs fréquentes dans un projet de cycle')}
      ${ul([
        '<strong>Un objectif trop vague</strong> (« améliorer le jeu collectif ») qu’on ne peut ni observer ni évaluer.',
        '<strong>Une évaluation finale différente du diagnostic</strong> : sans la même situation de référence, on ne mesure pas les progrès.',
        '<strong>Des séances juxtaposées</strong> sans fil conducteur, au lieu d’une progression où chaque séance prépare la suivante.',
        '<strong>Oublier la composante comportementale et conceptuelle</strong> : elles comptent pour 6 à 8 points sur 20 selon le niveau et se préparent pendant tout le cycle.',
        '<strong>Ignorer les conditions réelles</strong> : chaleur, Ramadan, terrain partagé ou matériel insuffisant obligent à prévoir des variantes.',
      ])}
      ${p('Pour structurer chaque séance du cycle, voir ' + a('article-structure-seance.html', 'la structure d’une séance d’EPS') + ' et ' + a('article-echauffement-eps.html', 'l’échauffement') + '.')}
    </section>
<!-- CYCLES_INFO_END -->
`;

const FAQ = [
  ['Combien de séances compte un cycle d’EPS au Maroc ?', 'En général 10 à 12 séances de deux heures : une séance de diagnostic, les séances d’apprentissage et de régulation, puis une ou deux séances d’évaluation bilan. Le nombre réel dépend du calendrier de l’établissement.'],
  ['Comment est notée l’EPS dans un cycle au collège ?', 'Sur 20 points : en 1re année, 6 points de performance, 8 de processus, 3 de comportemental et 3 de conceptuel ; en 2e année 6, 7, 4 et 3 ; en 3e année 6, 6, 5 et 3.'],
  ['Et au lycée ?', 'Tronc commun : 6 points de performance, 6 de processus, 5 de comportemental et 3 de conceptuel. 1re année du baccalauréat : 6, 7, 4 et 3. 2e année du baccalauréat : 7, 7, 3 et 3.'],
  ['Quelle est la différence entre performance et processus ?', 'La performance note le résultat (temps, distance, score, réussite). Le processus note la manière d’agir : qualité technique, choix tactiques, jeu collectif. Le processus pèse plus que la performance, sauf en 2e année du baccalauréat où les deux comptent autant.'],
  ['Qu’est-ce qu’une situation de référence ?', 'C’est une situation proche de l’activité réelle (un match à effectif réduit, un enchaînement, une course chronométrée) proposée au début et à la fin du cycle. Elle sert à la fois au diagnostic et à l’évaluation finale.'],
  ['Quels textes officiels encadrent les cycles d’EPS ?', 'Les orientations pédagogiques de 2009 pour le collège et de 2007 pour le lycée qualifiant. Elles sont téléchargeables en PDF sur la page des orientations pédagogiques EPS de ProfEPS.'],
];
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const FAQHTML = `<!-- CYCLES_FAQ_START -->
    <section ${box} id="faq-cycles">
      <h2 class="text-2xl font-bold text-white">Questions fréquentes sur les cycles d’EPS</h2>
${FAQ.map(([q, r]) => `      <details class="bg-slate-950/60 border border-slate-800/80 rounded-xl p-4"><summary class="font-bold text-white" style="cursor:pointer">${esc(q)}</summary><p class="text-slate-300 leading-relaxed" style="margin-top:.5rem">${esc(r)}</p></details>`).join('\n')}
      <p class="text-xs text-slate-400">Mis à jour le <time datetime="2026-12-22">22 décembre 2026</time> · ProfEPS.ma</p>
    </section>
<!-- CYCLES_FAQ_END -->
`;
const LD = `<script type="application/ld+json" id="cycles-faq-ld">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([q, r]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: r } })) })}</script>`;

// nettoyage (idempotence)
h = h.replace(/<!-- CYCLES_INFO_START -->[\s\S]*?<!-- CYCLES_INFO_END -->\n/, '').replace(/<!-- CYCLES_FAQ_START -->[\s\S]*?<!-- CYCLES_FAQ_END -->\n/, '').replace(/<script type="application\/ld\+json" id="cycles-faq-ld">[\s\S]*?<\/script>\n?/, '');

const once = (k) => { if (h.split(k).length !== 2) throw new Error('ancre absente ou multiple : ' + k.slice(0, 60)); };

// 1. Contenu après la section 01
const k2 = '    <!-- Section 2 : Répertoire des cycles par famille d\'activités -->';
once(k2);
h = h.replace(k2, INFO + '\n' + k2);
// renuméroter le répertoire : 02 -> 07 (seulement la première occurrence après le bloc)
const iRep = h.indexOf(k2);
const num = 'font-black text-sm">02</span>';
const j = h.indexOf(num, iRep);
if (j > 0 && j - iRep < 1200) h = h.slice(0, j) + 'font-black text-sm">07</span>' + h.slice(j + num.length);

// 2. FAQ avant la section « Ressources officielles »
const k3 = '    <!-- Section 3 : Passerelles Piliers & Ressources Clés -->';
once(k3);
h = h.replace(k3, FAQHTML + '\n' + k3);

// 3. FAQPage
h = h.replace('</head>', LD + '\n</head>');

// 4. Correction : OP 2009 = collège, OP 2007 = lycée
h = h.split('OP 2007 pour le collège et OP 2009 pour le secondaire qualifiant').join('OP 2009 pour le collège et OP 2007 pour le secondaire qualifiant');

// 5. Titre, description, dates
const setAttr = (re, v) => { h = h.replace(re, (m, a1) => a1 + v); };
h = h.replace(/<title>[^<]*<\/title>/, `<title>${TITLE}</title>`);
setAttr(/(<meta name="description" content=")[^"]*/, DESC);
setAttr(/(<meta property="og:title" content=")[^"]*/, TITLE);
setAttr(/(<meta property="og:description" content=")[^"]*/, DESC);
setAttr(/(<meta name="twitter:title" content=")[^"]*/, TITLE);
setAttr(/(<meta name="twitter:description" content=")[^"]*/, DESC);
h = h.replace('"dateModified": "2026-02-15"', '"dateModified": "2026-12-22"');

fs.writeFileSync(P, h);
const m = h.match(/<main[\s\S]*<\/main>/)[0];
const w = m.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
console.log(`✔ cycles-eps-maroc.html : ${w} mots · titre ${TITLE.length} car. · description ${DESC.length} car.`);
