// Génère public/ebook-preparation-physique-prevention-blessures.html à partir du gabarit Futsal Performance.
import fs from 'node:fs';
const ROOT = process.argv[2];
const tpl = fs.readFileSync(ROOT + '/public/ebook-futsal-performance.html', 'utf8').replace(/\r\n/g, '\n');

const SLUG = 'ebook-preparation-physique-prevention-blessures';
const URL = 'https://profeps.ma/' + SLUG + '.html';
const A = '/assets/ebook-preparation-physique-previews/';
const PRICE = '75';
const PAGES = 187;
const NAME = 'Préparation physique et prévention des blessures';
const COVER_ABS = 'https://profeps.ma' + A + 'cover-preparation-physique.png';

const TITLE = 'Préparation Physique &amp; Prévention des Blessures (PDF) | ProfEPS';
const DESC = "Ebook PDF de 187 pages : préparation physique et prévention des blessures en football et futsal, de zéro à la maîtrise. 22 modules, 34 situations, 200 quiz, examen corrigé. 75 DH.";
const OG_T = 'Préparation physique et prévention des blessures : de zéro à la maîtrise · 187 pages PDF';
const OG_D = "Formation complète en 5 niveaux pour le football et le futsal : 22 modules, 34 situations schématisées adaptées aux minimes, 200 questions de quiz et un examen final corrigé. 75 DH (≈ 7 € / 11 $ CA) ou Pack Football 170 DH.";

const FAQ = [
  ['Comment je reçois le guide ?', "Vous commandez sur WhatsApp, vous réglez 75 DH (ou 170 DH pour le Pack Football) et le PDF de 187 pages vous est envoyé après paiement. Il n'y a ni abonnement ni compte à créer."],
  ["Faut-il des connaissances en physiologie pour suivre la formation ?", "Non. Le niveau 1 part de zéro : le corps en mouvement, les trois filières énergétiques, la façon dont le corps progresse et les qualités physiques. Chaque notion est expliquée avec des mots simples, une figure légendée et un quiz."],
  ['Les situations sont-elles adaptées aux jeunes joueurs ?', "Oui. Les 34 situations schématisées sont adaptées aux minimes. Chacune donne un dosage en trois niveaux (débutant, confirmé, avancé), une variante pour simplifier et une autre pour complexifier."],
  ['Le guide sert-il aussi pour le futsal ?', "Oui. Le module 05 compare les exigences du football et du futsal, et les tests, les séances et les programmes de prévention s'appliquent aux deux pratiques."],
  ['Quelle différence avec Football Performance et Futsal Performance ?', "Football Performance et Futsal Performance sont des guides du coach centrés sur la technique, la tactique et les séances de jeu. Ce guide est une formation dédiée à la préparation physique et à la prévention des blessures. Les deux se complètent."],
  ['Les quiz et l\'examen sont-ils corrigés ?', "Oui. Les corrigés des 200 questions de quiz sont dans l'annexe 1. L'examen final (40 questions et une étude de cas) est livré avec son corrigé et son barème."],
  ['Je suis professeur d\'EPS, est-ce utile pour moi ?', "Oui. Échauffement, tests de terrain, développement de l'endurance, de la vitesse et de la force chez l'adolescent, prévention et retour au jeu : ces contenus servent directement en EPS, en association sportive et pour préparer les concours."],
  ['Je peux l\'imprimer ?', "Oui. L'annexe 4 propose des modèles vierges à photocopier, et le sommaire est cliquable pour la lecture sur téléphone, tablette ou ordinateur."]
];
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const jsonld = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Book', '@id': URL + '#book', name: NAME + ' — De zéro à la maîtrise',
      author: { '@type': 'Person', '@id': 'https://profeps.ma/a-propos.html#author', name: 'Abdelkhalek ELBOUDANI', jobTitle: "Professeur d'Éducation Physique et Sportive (EPS)", url: 'https://profeps.ma/a-propos.html' },
      publisher: { '@type': 'Organization', name: 'ProfEPS.ma', url: 'https://profeps.ma/' },
      bookFormat: 'https://schema.org/EBook', inLanguage: 'fr', numberOfPages: PAGES, image: COVER_ABS, url: URL,
      about: ['Préparation physique', 'Prévention des blessures', 'Football', 'Futsal'],
      description: "Formation complète en 5 niveaux (187 pages PDF) : 22 modules, 34 situations schématisées adaptées aux minimes, 200 questions de quiz et un examen final corrigé, pour le football et le futsal." },
    { '@type': 'Product', '@id': URL + '#product', name: NAME + ' (187 pages PDF)',
      description: "Guide de formation ProfEPS.ma : de zéro à la maîtrise en préparation physique et prévention des blessures (football et futsal). 22 modules, 34 situations, 200 quiz, examen corrigé.",
      image: COVER_ABS, brand: { '@type': 'Brand', name: 'ProfEPS.ma' }, inLanguage: 'fr', url: URL,
      offers: { '@type': 'Offer', name: 'Édition complète PDF — 187 pages', price: PRICE, priceCurrency: 'MAD', availability: 'https://schema.org/InStock', url: URL + '#telechargement' } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://profeps.ma/' },
      { '@type': 'ListItem', position: 2, name: 'Ebooks', item: 'https://profeps.ma/ebooks.html' },
      { '@type': 'ListItem', position: 3, name: 'Football', item: 'https://profeps.ma/aps-football-eps-maroc.html' },
      { '@type': 'ListItem', position: 4, name: 'Préparation physique et prévention', item: URL } ] },
    { '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }
  ]
};

// ---------- HEAD ----------
let head = tpl.slice(0, tpl.indexOf('  <main>')).replace(/<style id="ebook-prepa-card-css">[\s\S]*?<\/style>\n?/, '');
const rep = (s, a, b) => { if (!s.includes(a)) throw new Error('introuvable: ' + a.slice(0, 80)); return s.split(a).join(b); };
head = head.replace(/<title>[^<]*<\/title>/, '<title>' + TITLE + '</title>');
head = head.replace(/<meta name="description" content="[^"]*" \/>/, '<meta name="description" content="' + DESC + '" />');
head = head.replace(/<meta property="og:title" content="[^"]*" \/>/, '<meta property="og:title" content="' + OG_T + '" />');
head = head.replace(/<meta property="og:description" content="[^"]*" \/>/, '<meta property="og:description" content="' + OG_D + '" />');
head = head.replace(/<meta name="twitter:title" content="[^"]*" \/>/, '<meta name="twitter:title" content="' + OG_T + '" />');
head = head.replace(/<meta name="twitter:description" content="[^"]*" \/>/, '<meta name="twitter:description" content="' + OG_D + '" />');
head = head.replace(/<meta property="og:image" content="[^"]*" \/>/, '<meta property="og:image" content="' + COVER_ABS + '" />');
head = head.replace(/<meta name="twitter:image" content="[^"]*" \/>/, '<meta name="twitter:image" content="' + COVER_ABS + '" />');
head = head.replace(/<meta property="og:url" content="[^"]*" \/>/, '<meta property="og:url" content="' + URL + '" />');
head = head.replace(/<link rel="canonical" href="[^"]*" \/>/, '<link rel="canonical" href="' + URL + '" />');
head = head.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, '<script type="application/ld+json">' + JSON.stringify(jsonld) + '</script>');
head = rep(head, 'data-current-file="ebook-futsal-performance.html"', 'data-current-file="' + SLUG + '.html"');

// ---------- MAIN ----------
const GALLERY = [
  ['p3-sommaire.png', 'Sommaire · p. 3', 'Sommaire cliquable', 'Sommaire cliquable des 5 niveaux et 22 modules du guide Préparation physique et prévention des blessures'],
  ['p15-filieres-energetiques.png', 'Module 02 · p. 15', 'Les trois filières énergétiques', 'Page 15 : la filière aérobie et la figure de la part relative des trois filières selon la durée de l\'effort'],
  ['p21-surcompensation.png', 'Module 03 · p. 21', 'La surcompensation', 'Page 21 : les quatre phases de la surcompensation et l\'enchaînement des séances'],
  ['p40-test-navette-leger.png', 'Module 06 · p. 40', 'Le test navette de Léger', 'Page 40 : à quoi sert un test, règles d\'or d\'une séance de tests et test navette de 20 m'],
  ['p70-end04-couloirs-vma.png', 'END-04 · p. 70', 'Couloirs de VMA (20-20)', 'Situation END-04 : couloirs de VMA, le 20-20 individualisé avec tableau des distances par VMA'],
  ['p80-for04-ballon-medecine.png', 'FOR-04 · p. 80', 'Lancers de ballon de médecine', 'Situation FOR-04 : lancers de ballon de médecine, passe poitrine et lancer arrière, dosage en 3 niveaux'],
  ['p87-vit01-sprints-cote.png', 'VIT-01 · p. 87', 'Sprints courts en côte', 'Situation VIT-01 : sprints courts en côte pour l\'accélération, schéma légendé et dosage'],
  ['p124-prv05-etoile-equilibre.png', 'PRV-05 · p. 124', "L'étoile d'équilibre", "Situation PRV-05 : l'étoile d'équilibre en jeu par équipes pour le contrôle du genou"],
  ['p128-prv09-plongeur-ischio.png', 'PRV-09 · p. 128', 'Le plongeur (ischio-jambiers)', 'Situation PRV-09 : le plongeur, renforcement des ischio-jambiers en position allongée'],
  ['p150-seance-complete.png', 'Module 21 · p. 150', 'Séance complète et routine de prévention', 'Page 150 : séance complète détaillée de 90 minutes et routine de prévention sur 4 semaines']
];

const MAIN = `  <main>
    <!-- 1. EN-TÊTE -->
    <section class="hb-section hb-section--hero" id="en-tete">
      <div class="hb-container">
        <nav class="hb-breadcrumb" aria-label="Fil d'Ariane">
          <a href="/">Accueil</a><span aria-hidden="true">/</span>
          <a href="/ebooks.html">Ebooks</a><span aria-hidden="true">/</span>
          <a href="/aps-football-eps-maroc.html">Football</a><span aria-hidden="true">/</span>
          <span aria-current="page">Préparation physique et prévention</span>
        </nav>

        <div class="hb-hero-grid">
          <div>
            <span class="hb-new-badge">Nouveau · Guide de formation</span>
            <h1 class="hb-hero-title">Préparation physique et prévention des blessures</h1>
            <p class="hb-hero-subtitle">De zéro à la maîtrise : la formation complète en 5 niveaux pour le football et le futsal</p>
            <p class="hb-hero-lead">Comprendre comment le corps produit l'énergie, tester vos joueurs, développer l'endurance, la force et la vitesse, puis prévenir les blessures les plus fréquentes : ce guide vous fait passer de la théorie au terrain, module après module.</p>

            <ul class="hb-check-list">
              <li><span aria-hidden="true">✅</span><span>22 modules progressifs répartis en 5 niveaux</span></li>
              <li><span aria-hidden="true">✅</span><span>34 situations schématisées, adaptées aux minimes</span></li>
              <li><span aria-hidden="true">✅</span><span>200 questions de quiz et un examen final corrigé</span></li>
              <li><span aria-hidden="true">✅</span><span>Ce que disent les chercheurs et les entraîneurs, sources citées</span></li>
            </ul>

            <div class="hb-price-line">
              <span class="hb-price-main hb-mono">${PRICE} DH</span>
              <span class="hb-price-meta">≈ 7 € / 11 $ CA · PDF de ${PAGES} pages</span>
            </div>

            <div class="hb-cta-row">
              <a href="#telechargement" class="hb-btn-primary">JE VEUX LE GUIDE</a>
              <a href="#galerie-apercus" class="hb-btn-secondary">Voir les 10 aperçus</a>
            </div>

            <p class="hb-pack-hero-line">
              Le complément physique de <a href="/ebook-football-performance.html">Football Performance</a> et de <a href="/ebook-futsal-performance.html">Futsal Performance</a> . Les trois guides sont réunis dans le <a href="#telechargement" data-select-pack="true">Pack Football (170 DH au lieu de 189 DH · −10 %)</a>.
            </p>

            <div class="hb-hero-meta">
              <span>📩 PDF envoyé après paiement</span>
              <span aria-hidden="true">·</span>
              <span>📱 Sommaire cliquable</span>
              <span aria-hidden="true">·</span>
              <span>🖨️ Modèles vierges imprimables</span>
            </div>
          </div>

          <div class="hb-cover-frame">
            <button type="button" class="hb-cover-btn" data-open-lightbox-static="promo-ig" aria-label="Agrandir la couverture du guide Préparation physique et prévention des blessures">
              <img src="${A}mockup-portrait.png" alt="Couverture du guide Préparation physique et prévention des blessures : 22 modules, 34 situations, examen final corrigé" width="1080" height="1352" loading="eager" fetchpriority="high" />
            </button>
            <div class="hb-cover-caption">
              <span class="hb-mono">${PAGES} pages · PDF</span>
              <span>Cliquer pour agrandir</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. LE PROBLÈME -->
    <section class="hb-section hb-section--alt" id="probleme">
      <div class="hb-container">
        <div class="hb-sec-head">
          <p class="hb-sec-kicker">2. Le problème</p>
          <h2 class="hb-sec-title">La préparation physique des jeunes se fait trop souvent « au feeling »</h2>
          <p class="hb-sec-desc">Professeur d'EPS ou éducateur de football et de futsal, vous avez sans doute déjà vécu ces situations :</p>
        </div>

        <div class="hb-problem-grid">
          <div class="hb-problem-card">Vous faites courir tout le groupe à la même allure, alors que les écarts de VMA sont énormes.</div>
          <div class="hb-problem-card">Les séances physiques sont copiées sur celles des adultes et ne conviennent pas à des minimes.</div>
          <div class="hb-problem-card">Les entorses de cheville, les douleurs au genou et les claquages des ischio-jambiers reviennent chaque saison.</div>
          <div class="hb-problem-card">Vous ne savez pas comment doser la charge ni quand placer la séance suivante.</div>
          <div class="hb-problem-card">Les idées reçues circulent : l'acide lactique qui donnerait des courbatures, les étirements qui protégeraient de tout.</div>
          <div class="hb-problem-card">Après une blessure, personne ne sait vraiment quand et comment le joueur doit reprendre.</div>
        </div>

        <p class="hb-problem-outro">Les connaissances existent : les chercheurs et les entraîneurs ont montré ce qui marche. Il manquait un parcours clair, qui part de zéro et qui finit sur le terrain.</p>
      </div>
    </section>

    <!-- 3. LA SOLUTION -->
    <section class="hb-section" id="solution">
      <div class="hb-container">
        <div class="hb-split-grid">
          <div class="hb-prose">
            <p class="hb-sec-kicker">3. La solution</p>
            <h2 class="hb-sec-title">Une formation complète, de la science au terrain</h2>
            <p>Ce guide est construit comme une vraie formation. Vous avancez niveau par niveau : d'abord les bases de la physiologie de l'effort, puis l'évaluation et la planification, le développement de chaque qualité physique, la prévention des blessures et enfin un cas complet, la préparation d'une équipe de minimes de A à Z.</p>
            <p>Chaque cours s'appuie sur des chercheurs et des entraîneurs cités (encadrés « Ce qu'en disent les chercheurs »), avec des figures légendées, des pièges signalés et un quiz pour vérifier que la notion est acquise. Les notions sont ensuite appliquées dans des situations schématisées prêtes à poser sur le terrain.</p>
          </div>

          <button type="button" class="hb-screen-card" data-open-lightbox="1" aria-label="Agrandir la page 15 - Les trois filières énergétiques">
            <img src="${A}p15-filieres-energetiques.png" alt="Extrait du guide : la filière aérobie et la figure des trois filières énergétiques selon la durée de l'effort" width="1075" height="1521" loading="lazy" />
            <span class="hb-screen-cap">
              <span class="hb-mono">Page 15 · Les trois filières</span>
              <span>Agrandir ↗</span>
            </span>
          </button>
        </div>
      </div>
    </section>

    <!-- 4. CE QUE CONTIENT LE GUIDE -->
    <section class="hb-section hb-section--alt" id="contenu">
      <div class="hb-container">
        <div class="hb-sec-head">
          <p class="hb-sec-kicker">4. Ce que contient le guide</p>
          <h2 class="hb-sec-title">5 niveaux, 22 modules : le programme complet</h2>
          <p class="hb-sec-desc">Le sommaire est cliquable : un clic vous envoie au module voulu. Voici le parcours, du premier module jusqu'à l'examen final.</p>
        </div>

        <div class="hb-board-wrap" style="margin-top:0;">
          <button type="button" class="hb-board-btn" data-open-lightbox-static="cours" aria-label="Agrandir la planche Des cours clairs, appuyés sur la science">
            <img src="${A}promo-cours-science.png" alt="Des cours clairs appuyés sur la science : les trois filières, la surcompensation, tester ses joueurs, pourquoi on se blesse" width="1080" height="1352" loading="lazy" />
          </button>
        </div>

        <div class="hb-contents-grid">
          <article class="hb-content-card">
            <h3>🟢 Niveau 1 · Les bases</h3>
            <ul>
              <li>01 · Le corps en mouvement</li>
              <li>02 · L'énergie : les trois filières</li>
              <li>03 · Comment le corps progresse (surcompensation)</li>
              <li>04 · Les qualités physiques</li>
            </ul>
          </article>

          <article class="hb-content-card">
            <h3>🔵 Niveau 2 · Évaluer et planifier</h3>
            <ul>
              <li>05 · Les exigences du football et du futsal</li>
              <li>06 · Tester ses joueurs (test navette de Léger…)</li>
              <li>07 · Les principes d'entraînement</li>
              <li>08 · Planifier la saison</li>
              <li>09 · Quantifier et suivre la charge</li>
            </ul>
          </article>

          <article class="hb-content-card">
            <h3>🟠 Niveau 3 · Développer chaque qualité</h3>
            <ul>
              <li>10 · L'endurance et l'intermittent</li>
              <li>11 · La force</li>
              <li>12 · La vitesse et l'agilité</li>
              <li>13 · Souplesse, mobilité et coordination</li>
            </ul>
          </article>

          <article class="hb-content-card">
            <h3>🔴 Niveau 4 · Prévenir les blessures</h3>
            <ul>
              <li>14 · Pourquoi on se blesse</li>
              <li>15 · Les chiffres des blessures</li>
              <li>16 · Les blessures fréquentes</li>
              <li>17 · Les programmes qui marchent</li>
              <li>18 · Récupération, sommeil et nutrition</li>
              <li>19 · Le jeune sportif</li>
              <li>20 · Premiers gestes et retour au jeu</li>
            </ul>
          </article>

          <article class="hb-content-card">
            <h3>🟣 Niveau 5 · Maîtrise : le cas complet</h3>
            <ul>
              <li>21 · Préparer une équipe de minimes de A à Z : semaine type, séance détaillée de 90 minutes, routine de prévention sur 4 semaines</li>
              <li>22 · Les erreurs classiques de l'entraîneur</li>
            </ul>
          </article>

          <article class="hb-content-card">
            <h3>🎓 Évaluation finale et annexes</h3>
            <ul>
              <li>Examen : 40 questions et une étude de cas, avec corrigé et barème</li>
              <li>Annexe 1 : corrigés des 200 questions de quiz</li>
              <li>Annexes 2 à 4 : glossaire, bibliographie, modèles vierges</li>
            </ul>
          </article>
        </div>

        <div class="hb-board-wrap">
          <button type="button" class="hb-board-btn" data-open-lightbox-static="situations" aria-label="Agrandir la planche Des situations prêtes à l'emploi">
            <img src="${A}promo-situations-pretes.png" alt="Des situations prêtes à l'emploi : couloirs de VMA, lancers de ballon de médecine, sprints courts en côte, étoile d'équilibre" width="1080" height="1352" loading="lazy" />
          </button>
        </div>

        <div class="hb-contents-grid">
          <article class="hb-content-card">
            <h3>🏃 34 situations schématisées</h3>
            <p>Endurance (END), force (FOR), vitesse et agilité (VIT), mobilité (MOB), prévention (PRV) et récupération (REC) : chaque situation porte un code, renvoie au cours correspondant et s'intègre aux séances du niveau 5.</p>
          </article>

          <article class="hb-content-card">
            <h3>📝 200 questions de quiz</h3>
            <p>Un quiz à la fin des modules pour vérifier vos acquis avant de passer à la suite. Tous les corrigés sont regroupés en annexe.</p>
          </article>

          <article class="hb-content-card" style="grid-column: 1 / -1;">
            <h3>🔬 Ce qu'en disent les chercheurs</h3>
            <p>Des encadrés citent les travaux de référence (Brooks, Banister, Léger, Cazorla, Cometti, Haugen, Plisky, Askling, Bahr et Krosshaug, Meeuwisse…) et des encadrés « Attention » démontent les mythes les plus répandus. La bibliographie complète figure en annexe 3.</p>
          </article>
        </div>

        <div class="hb-board-wrap" style="margin-bottom:0;">
          <button type="button" class="hb-board-btn" data-open-lightbox-static="sommaire" aria-label="Agrandir la planche Sommaire cliquable et examen corrigé">
            <img src="${A}promo-sommaire-examen.png" alt="Sommaire cliquable et examen final corrigé : 5 niveaux, 200 questions de quiz, 40 questions d'examen" width="1080" height="1352" loading="lazy" />
          </button>
        </div>
      </div>
    </section>

    <!-- 5. UNE SITUATION, COMMENT ÇA MARCHE ? -->
    <section class="hb-section" id="mode-emploi">
      <div class="hb-container">
        <div class="hb-sec-head">
          <p class="hb-sec-kicker">5. Une situation, comment ça marche ?</p>
          <h2 class="hb-sec-title">Tout est sur une page, prêt pour le terrain</h2>
        </div>

        <div class="hb-split-grid">
          <ul class="hb-anatomy-list">
            <li><strong>Le code et l'objectif :</strong> ce que la situation développe (END-04, PRV-05…).</li>
            <li><strong>L'organisation :</strong> joueurs, matériel, durée et espace.</li>
            <li><strong>Le schéma légendé :</strong> plots, trajets et distances lisibles d'un coup d'œil.</li>
            <li><strong>Le déroulement :</strong> les étapes numérotées, dans l'ordre.</li>
            <li><strong>Les points clés du coach :</strong> les phrases à dire aux joueurs.</li>
            <li><strong>Le dosage en 3 niveaux :</strong> débutant, confirmé et avancé, en séries, répétitions et récupérations.</li>
            <li><strong>Simplifier / complexifier :</strong> pour adapter la situation à votre groupe.</li>
            <li><strong>La référence :</strong> l'auteur ou l'étude qui justifie l'exercice.</li>
          </ul>

          <button type="button" class="hb-screen-card" data-open-lightbox="4" aria-label="Agrandir la situation END-04 - Couloirs de VMA">
            <img src="${A}p70-end04-couloirs-vma.png" alt="Situation END-04 : couloirs de VMA, le 20-20 individualisé, avec schéma, déroulement et tableau des distances" width="1075" height="1521" loading="lazy" />
            <span class="hb-screen-cap">
              <span class="hb-mono">END-04 · Couloirs de VMA</span>
              <span>Agrandir ↗</span>
            </span>
          </button>
        </div>

        <!-- GALERIE INTERACTIVE DES 10 APERÇUS -->
        <div id="galerie-apercus">
          <div class="hb-gallery-head">
            <div>
              <p class="hb-sec-kicker" style="margin-bottom:0.25rem;">Feuilleter le guide</p>
              <h3 class="hb-display" style="font-size:1.45rem;font-weight:800;margin:0;color:var(--hb-ink);">Galerie des 10 aperçus intérieurs</h3>
            </div>
            <span class="hb-mono" style="font-size:0.84rem;color:var(--hb-muted);">Cliquez sur une page pour l'ouvrir en plein écran</span>
          </div>
          <div class="hb-gallery-grid" id="hbGalleryGrid"></div>
        </div>
      </div>
    </section>

    <!-- 6. EN CHIFFRES -->
    <section class="hb-section hb-section--alt" id="chiffres">
      <div class="hb-container">
        <div class="hb-sec-head">
          <p class="hb-sec-kicker">6. En chiffres</p>
          <h2 class="hb-sec-title">Une formation dense, structurée et vérifiable</h2>
        </div>

        <div class="hb-kpi-strip">
          <div class="hb-kpi-item"><div class="hb-kpi-val">${PAGES}</div><div class="hb-kpi-label">pages</div></div>
          <div class="hb-kpi-item"><div class="hb-kpi-val">22</div><div class="hb-kpi-label">modules en 5 niveaux</div></div>
          <div class="hb-kpi-item"><div class="hb-kpi-val">34</div><div class="hb-kpi-label">situations schématisées</div></div>
          <div class="hb-kpi-item"><div class="hb-kpi-val">200</div><div class="hb-kpi-label">questions de quiz</div></div>
          <div class="hb-kpi-item"><div class="hb-kpi-val">40</div><div class="hb-kpi-label">questions d'examen + étude de cas</div></div>
        </div>
      </div>
    </section>

    <!-- 7. POUR QUI ? -->
    <section class="hb-section" id="pour-qui">
      <div class="hb-container">
        <div class="hb-sec-head">
          <p class="hb-sec-kicker">7. Pour qui ?</p>
          <h2 class="hb-sec-title">Ce guide est fait pour vous si vous êtes :</h2>
        </div>

        <div class="hb-audience-grid">
          <div class="hb-audience-item">✅ éducateur ou entraîneur de football et de futsal, surtout chez les jeunes ;</div>
          <div class="hb-audience-item">✅ professeur d'EPS qui veut des bases solides en physiologie et en prévention ;</div>
          <div class="hb-audience-item">✅ coach d'association sportive scolaire ou de section sportive ;</div>
          <div class="hb-audience-item">✅ étudiant en STAPS ou candidat aux concours qui révise avec les quiz ;</div>
          <div class="hb-audience-item" style="grid-column: 1 / -1;">✅ préparateur physique débutant qui veut un parcours clair, sources à l'appui.</div>
        </div>

        <p class="hb-sec-desc" style="max-width:78ch;color:var(--hb-ink);font-weight:500;">Aucun prérequis : le niveau 1 part de zéro. Les situations sont adaptées aux minimes et se règlent en trois niveaux de difficulté.</p>
      </div>
    </section>

    <!-- 8. CE QUE VOUS ALLEZ GAGNER -->
    <section class="hb-section hb-section--alt" id="benefices">
      <div class="hb-container">
        <div class="hb-sec-head">
          <p class="hb-sec-kicker">8. Ce que vous allez gagner</p>
          <h2 class="hb-sec-title">Des joueurs mieux préparés et moins souvent blessés</h2>
        </div>

        <div class="hb-benefits-grid">
          <div class="hb-benefit-card">🧠 <strong>Comprendre avant d'appliquer :</strong> vous savez pourquoi un exercice marche, pas seulement comment.</div>
          <div class="hb-benefit-card">📏 <strong>Individualiser :</strong> tests de terrain et allures calculées à partir de la VMA de chaque joueur.</div>
          <div class="hb-benefit-card">📅 <strong>Planifier la saison :</strong> principes d'entraînement, charge et récupération organisés.</div>
          <div class="hb-benefit-card">🛡️ <strong>Prévenir :</strong> des routines courtes, intégrées à l'échauffement, ciblées sur la cheville, le genou et les ischio-jambiers.</div>
          <div class="hb-benefit-card">🌱 <strong>Respecter le jeune sportif :</strong> croissance, maturation et charge adaptées aux minimes.</div>
          <div class="hb-benefit-card">✅ <strong>Vérifier vos acquis :</strong> 200 questions de quiz et un examen final corrigé.</div>
        </div>
      </div>
    </section>

    <!-- 9. QUESTIONS FRÉQUENTES -->
    <section class="hb-section" id="faq">
      <div class="hb-container">
        <div class="hb-sec-head">
          <p class="hb-sec-kicker">9. Questions fréquentes</p>
          <h2 class="hb-sec-title">Toutes les réponses avant de commander</h2>
        </div>

        <div class="hb-faq-list">
${FAQ.map(([q, a], i) => `          <details class="hb-faq-item"${i === 0 ? ' open' : ''}>
            <summary>${esc(q)}</summary>
            <div class="hb-faq-panel">${esc(a)}</div>
          </details>`).join('\n')}
        </div>
      </div>
    </section>

    <!-- 10. APPEL FINAL & COMMANDE WHATSAPP -->
    <section class="hb-section hb-section--alt" id="telechargement">
      <div class="hb-container">
        <div class="hb-offer-box">
          <div class="hb-final-hero">
            <button type="button" class="hb-final-img-btn" data-open-lightbox-static="promo-fb" aria-label="Agrandir le visuel du guide">
              <img src="${A}mockup-carre.png" alt="Guide Préparation physique et prévention des blessures : 22 modules, 34 situations, examen final corrigé" width="1080" height="1080" loading="lazy" />
            </button>
            <div>
              <p class="hb-sec-kicker">10. Appel final</p>
              <h2 class="hb-sec-title" style="margin-bottom:0.65rem;">Passez de zéro à la maîtrise en préparation physique</h2>
              <p class="hb-sec-desc" style="margin-bottom:1.1rem;">22 modules, 34 situations schématisées, 200 questions de quiz et un examen final corrigé, dans un seul guide de ${PAGES} pages.</p>
              <div style="display:flex;flex-wrap:wrap;align-items:baseline;gap:0.5rem 0.9rem;">
                <span class="hb-mono" id="hbOfferPrice" style="font-size:2.1rem;font-weight:800;color:var(--hb-ink);">${PRICE} DH</span>
                <span id="hbOfferEquiv" style="font-size:0.94rem;font-weight:600;color:var(--hb-muted);">≈ 7 € / 11 $ CA · Paiement unique, sans abonnement · Aucun compte requis</span>
              </div>
              <p style="margin:0.65rem 0 0;font-size:0.9rem;color:var(--hb-muted);">📩 PDF envoyé après paiement</p>
            </div>
          </div>

          <div class="hb-choice-grid" role="group" aria-label="Choisir entre le guide seul et le Pack Football">
            <button type="button" class="hb-choice-card hb-choice-card--single" id="hbChoiceSingle" aria-pressed="true">
              <img src="${A}cover-preparation-physique.png" alt="Couverture Préparation physique et prévention des blessures" class="hb-single-thumb" loading="lazy" />
              <span class="hb-choice-single-copy">
                <span class="hb-mono" style="font-size:0.78rem;color:var(--hb-muted);">Guide de formation · ${PAGES} pages</span>
                <strong class="hb-display" style="font-size:1.2rem;color:var(--hb-ink);">Préparation physique &amp; prévention · ${PRICE} DH</strong>
                <span style="font-size:0.86rem;color:var(--hb-muted);line-height:1.45;">≈ 7 € / 11 $ CA · 22 modules, 34 situations, 200 quiz &amp; examen corrigé.</span>
              </span>
            </button>

            <button type="button" class="hb-choice-card" id="hbChoicePack" aria-pressed="false">
              <span class="hb-choice-badge">19 DH économisés · −10 %</span>
              <strong class="hb-display" style="font-size:1.2rem;color:var(--hb-ink);">Pack Football (3 guides) · 170 DH (au lieu de <s style="opacity:0.65;">189 DH</s>)</strong>
              <span style="font-size:0.86rem;color:var(--hb-muted);line-height:1.45;">≈ 16 € / 24 $ CA · Football Performance + Futsal Performance + <strong>Préparation physique</strong> (625 pages PDF).</span>
              <span class="hb-pack-thumbs" aria-hidden="true">
                <img src="/assets/ebook-football-previews/cover-football-performance.webp" alt="" loading="lazy" />
                <img src="/assets/ebook-futsal-previews/cover-futsal-performance.png" alt="" loading="lazy" />
                <img src="${A}cover-preparation-physique.png" alt="" loading="lazy" />
              </span>
            </button>
          </div>

          <div role="group" aria-label="Sélectionnez votre zone géographique" class="hb-zone-bar">
            <button type="button" class="hb-zone-btn" data-zone="maroc" aria-pressed="true">Maroc</button>
            <button type="button" class="hb-zone-btn" data-zone="europe" aria-pressed="false">France · Belgique · Suisse</button>
            <button type="button" class="hb-zone-btn" data-zone="canada" aria-pressed="false">Canada / Québec</button>
            <button type="button" class="hb-zone-btn" data-zone="afrique" aria-pressed="false">Afrique francophone</button>
          </div>
          <div class="hb-zone-info" id="hbZoneInfo"></div>

          <div class="hb-steps-grid">
            <div class="hb-step-card"><div class="hb-step-num">ÉTAPE 01</div><h3 class="hb-step-title">Contact WhatsApp direct</h3><p class="hb-step-text">Cliquez sur le bouton : votre message prérempli contient le nom exact du guide et son prix.</p></div>
            <div class="hb-step-card"><div class="hb-step-num">ÉTAPE 02</div><h3 class="hb-step-title">Paiement unique</h3><p class="hb-step-text">Paiement unique, sans abonnement · Aucun compte requis. Recevez les modalités selon votre zone.</p></div>
            <div class="hb-step-card"><div class="hb-step-num">ÉTAPE 03</div><h3 class="hb-step-title">PDF envoyé après paiement</h3><p class="hb-step-text">Dès réception du paiement, le PDF complet (${PAGES} pages) vous est envoyé sur WhatsApp.</p></div>
          </div>

          <div class="hb-cta-row" style="margin-bottom:0;">
            <a id="hbWaCta" class="hb-btn-primary" style="min-height:52px;padding:0.9rem 1.85rem;font-size:1.02rem;" href="https://wa.me/212708247714" target="_blank" rel="noopener noreferrer">JE VEUX LE GUIDE · ${PRICE} DH</a>
            <button type="button" class="hb-btn-secondary" id="hbCopyOrderBtn">Copier le message de commande</button>
          </div>
        </div>
      </div>
    </section>

    <!-- 11. VOUS AIMEREZ AUSSI + MAILLAGE INTERNE -->
    <section class="hb-section" id="vous-aimerez-aussi">
      <div class="hb-container">
        <div class="hb-sec-head">
          <p class="hb-sec-kicker">11. Vous aimerez aussi</p>
          <h2 class="hb-sec-title">Pour aller plus loin sur le terrain et en EPS</h2>
        </div>

        <div class="hb-also-grid">
          <a href="/ebook-football-performance.html" class="hb-also-card">
            <img src="/assets/ebook-football-previews/cover-football-performance.webp" alt="Couverture Football Performance" loading="lazy" />
            <div>
              <strong>Football Performance — 57 DH</strong>
              <span style="font-size:0.86rem;color:var(--hb-muted);">222 pages · 100 situations · PPS 12 sem.</span>
            </div>
          </a>
          <a href="/ebook-futsal-performance.html" class="hb-also-card">
            <img src="/assets/ebook-futsal-previews/cover-futsal-performance.png" alt="Couverture Futsal Performance" loading="lazy" />
            <div>
              <strong>Futsal Performance — 57 DH</strong>
              <span style="font-size:0.86rem;color:var(--hb-muted);">216 pages · 100 situations · 43 remédiations</span>
            </div>
          </a>
          <a href="/ebook-allure-juste.html" class="hb-also-card">
            <img src="/assets/allure-juste/couverture.png" alt="Couverture L'Allure Juste" loading="lazy" />
            <div>
              <strong>L'Allure Juste — 57 DH</strong>
              <span style="font-size:0.86rem;color:var(--hb-muted);">221 pages · course de durée et VMA en EPS</span>
            </div>
          </a>
        </div>

        <div style="margin-top:2.75rem;">
          <h3 class="hb-display" style="font-size:1.3rem;font-weight:800;margin:0 0 0.35rem;color:var(--hb-ink);">Outils et articles gratuits ProfEPS</h3>
          <p class="hb-sec-desc" style="font-size:0.93rem;">Utilisez ces ressources gratuites en complément du guide.</p>
          <div class="hb-mesh-grid">
            <a href="/calculateur-vma.html" class="hb-mesh-link"><strong>Calculateur VMA &amp; groupes d'allures</strong><span>Distances et allures individualisées pour vos séances d'intermittent.</span></a>
            <a href="/bande-son-vameval-luc-leger.html" class="hb-mesh-link"><strong>Bande sonore Luc Léger &amp; VAMEVAL</strong><span>Lancez le test navette de 20 m directement sur le terrain.</span></a>
            <a href="/calculateur-charge-rpe-foster-acwr.html" class="hb-mesh-link"><strong>Calculateur de charge RPE (Foster, ACWR)</strong><span>Suivez la charge d'entraînement et repérez les pics à risque.</span></a>
            <a href="/article-prevention-blessures-eps.html" class="hb-mesh-link"><strong>Prévention des blessures en EPS</strong><span>Les repères essentiels pour sécuriser vos séances.</span></a>
            <a href="/article-echauffement-eps.html" class="hb-mesh-link"><strong>Échauffement en EPS</strong><span>Construire un échauffement progressif et adapté à l'activité.</span></a>
            <a href="/aps-football-eps-maroc.html" class="hb-mesh-link"><strong>Football en EPS (collège &amp; lycée)</strong><span>Compétences, situations de référence et évaluation du cycle football.</span></a>
          </div>
        </div>
      </div>
    </section>

`;

// ---------- FIN (témoignages, lightbox, footer, scripts) ----------
let tail = tpl.slice(tpl.indexOf('    <!-- TÉMOIGNAGES')).replace(/\n?[ \t]*<!-- EBOOK_PREPA_CARD_START -->[\s\S]*?<!-- EBOOK_PREPA_CARD_END -->/, '');
tail = rep(tail, 'Aperçu Futsal Performance</div>', 'Aperçu du guide Préparation physique</div>');
tail = rep(tail, '<img class="hb-lightbox-img" id="hbLightboxImg" src="/assets/ebook-futsal-previews/screen-01-1c1-cote.png" alt="Aperçu Futsal Performance" />', '<img class="hb-lightbox-img" id="hbLightboxImg" src="' + A + 'p3-sommaire.png" alt="Aperçu du guide Préparation physique et prévention des blessures" />');
tail = rep(tail, 'aria-label="Commander Futsal Performance sur WhatsApp"', 'aria-label="Commander le guide Préparation physique sur WhatsApp"');
tail = tail.replace('<li><a href="/ebook-futsal-performance.html">Futsal Performance (216 p.)</a></li>', '<li><a href="/' + SLUG + '.html">Préparation physique &amp; prévention (187 p.)</a></li><li><a href="/ebook-futsal-performance.html">Futsal Performance (216 p.)</a></li>');
tail = rep(tail, '© 2026 ProfEPS.ma — Futsal Performance — Le guide complet du coach.', '© 2026 ProfEPS.ma — Préparation physique et prévention des blessures — De zéro à la maîtrise.');
tail = rep(tail, 'Manuel numérique PDF (216 pages) — ProfEPS.ma.', 'Guide de formation PDF (187 pages) — ProfEPS.ma.');
tail = tail.replace(/var GALLERY = \[[\s\S]*?\];/, 'var GALLERY = [\n' + GALLERY.map(([f, code, title, alt]) => '      { src: "' + A + f + '", code: ' + JSON.stringify(code) + ', title: ' + JSON.stringify(title) + ', alt: ' + JSON.stringify(alt) + ' }').join(',\n') + '\n    ];');
tail = tail.replace(/var STATIC_IMGS = \{[\s\S]*?\};/, `var STATIC_IMGS = {
      "promo-ig": { src: "${A}mockup-portrait.png", title: "Préparation physique et prévention des blessures — 187 pages" },
      "promo-fb": { src: "${A}cover-preparation-physique.png", title: "Couverture — De zéro à la maîtrise" },
      "cours": { src: "${A}promo-cours-science.png", title: "Des cours clairs, appuyés sur la science" },
      "situations": { src: "${A}promo-situations-pretes.png", title: "Des situations prêtes à l'emploi" },
      "sommaire": { src: "${A}promo-sommaire-examen.png", title: "Sommaire cliquable et examen corrigé" }
    };`);
tail = rep(tail, 'var BOOK_NAME = "Futsal Performance";', 'var BOOK_NAME = "Préparation physique et prévention des blessures";');
tail = rep(tail, 'var BOOK_PAGES = 216;', 'var BOOK_PAGES = ' + PAGES + ';');
// zones : guide seul (75 DH) ou Pack Football (170 DH)
const W = '<span class=\\"hb-mono\\">+212 708 247 714</span>';
const ZONES_JS = `var ZONES = {
      maroc: {
        single: { price: "75 DH", equiv: "≈ 7 € / 11 $ CA · Paiement unique, sans abonnement · Aucun compte requis", info: "<strong>Maroc :</strong> Écrivez sur WhatsApp au ${W}, effectuez le règlement de <strong>75 DH</strong> : PDF envoyé après paiement (" + BOOK_PAGES + " pages)." },
        pack: { price: "170 DH", equiv: "≈ 16 € / 24 $ CA · Pack Football 3 guides (au lieu de 189 DH · −19 DH · −10 %)", info: "<strong>Maroc :</strong> Écrivez sur WhatsApp au ${W}, effectuez le règlement de <strong>170 DH</strong> : Football Performance, Futsal Performance et Préparation physique (625 pages) sont envoyés après paiement." }
      },
      europe: {
        single: { price: "75 DH (≈ 7 €)", equiv: "France · Belgique · Suisse · Paiement unique, sans abonnement", info: "<strong>Europe :</strong> Écrivez sur WhatsApp au ${W} pour régler simplement (≈ 7 €). PDF envoyé après paiement (" + BOOK_PAGES + " pages)." },
        pack: { price: "170 DH (≈ 16 €)", equiv: "France · Belgique · Suisse · Pack Football (3 guides)", info: "<strong>Europe :</strong> Écrivez sur WhatsApp au ${W} pour commander le Pack Football (≈ 16 €)." }
      },
      canada: {
        single: { price: "75 DH (≈ 11 $ CA)", equiv: "Canada / Québec · Paiement unique, sans abonnement", info: "<strong>Canada / Québec :</strong> Écrivez sur WhatsApp au ${W} (≈ 11 $ CA). PDF envoyé après paiement (" + BOOK_PAGES + " pages)." },
        pack: { price: "170 DH (≈ 24 $ CA)", equiv: "Canada / Québec · Pack Football (3 guides)", info: "<strong>Canada / Québec :</strong> Écrivez sur WhatsApp au ${W} pour le Pack Football (≈ 24 $ CA)." }
      },
      afrique: {
        single: { price: "75 DH", equiv: "Afrique francophone · Paiement unique, sans abonnement", info: "<strong>Afrique francophone :</strong> Écrivez sur WhatsApp au ${W} pour choisir la solution de transfert la plus simple depuis votre pays." },
        pack: { price: "170 DH", equiv: "Afrique francophone · Pack Football (3 guides)", info: "<strong>Afrique francophone :</strong> Écrivez sur WhatsApp au ${W} pour commander le Pack Football (170 DH)." }
      }
    };`;
tail = tail.replace(/var ZONES = \{[\s\S]*?\n    \};/, () => ZONES_JS);
tail = tail.replace(/if \(currentOffer === "pack"\) return [^\n]*/, () => 'if (currentOffer === "pack") return "Bonjour ProfEPS.ma, je souhaite commander le Pack Football (Football Performance, Futsal Performance et Préparation physique · 625 pages) au prix de 170 DH (zone : " + currentZone + ").";');
tail = tail.replace('au prix de 57 DH (zone', 'au prix de ' + PRICE + ' DH (zone');
tail = rep(tail, '(currentOffer === "pack" ? "Pack Performance (6 guides) · " : "PDF WhatsApp · ")', '(currentOffer === "pack" ? "Pack Football (3 guides) · " : "PDF WhatsApp · ")');
tail = rep(tail, 'PDF WhatsApp · 57 DH', 'PDF WhatsApp · ' + PRICE + ' DH');

let out = head + MAIN + tail;
out = out.replace('single: {', 'single: {'); // no-op
if (/futsal-performance\.html#|Futsal Performance \(216 pages PDF\)/.test(out.slice(0, out.indexOf('<main>')))) throw new Error('résidu futsal dans head');
fs.writeFileSync(ROOT + '/public/' + SLUG + '.html', out);
console.log('ok', out.length);
