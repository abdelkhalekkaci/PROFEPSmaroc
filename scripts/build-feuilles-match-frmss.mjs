/**
 * build-feuilles-match-frmss.mjs — page "Feuilles de match FRMSS en PDF" (request 2026-12-25).
 * Built from the article template (article-competition-scolaire.html): same head scripts, navbar,
 * hero, article container, author card, footer. Re-runnable: overwrites the page.
 * Assets (made from RESSOURCES/FEUILLE DE MATCH, file names corrected after reading the images:
 * "FEUILLE FOOT.jpg" is the volleyball sheet and "VOLLEY.jpg" the football sheet):
 *   public/pdf/feuilles-match-frmss/feuille-de-match-frmss-<sport>.pdf   (A4, 1 page)
 *   public/assets/feuilles-match-frmss/feuille-de-match-frmss-<sport>.jpg (800 px preview)
 * After running: node scripts/adsense-manual-units.cjs
 *   node scripts/build-feuilles-match-frmss.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUB = path.join(ROOT, 'public');
const SLUG = 'feuilles-de-match-frmss-sport-scolaire-pdf';
const URL = `https://profeps.ma/${SLUG}.html`;
const TEMPLATE = path.join(PUB, 'article-competition-scolaire.html');

const TITLE = 'Feuilles de match FRMSS en PDF : football, basketball, handball, volleyball';
const H1 = 'Feuilles de match FRMSS en PDF : football, basketball, handball et volleyball';
const DESC = 'Téléchargez les 4 feuilles de match du sport scolaire FRMSS en PDF (football, basketball, handball, volleyball) et apprenez à les remplir pas à pas.';
const DATE_ISO = '2026-12-25';

const SPORTS = [
  { id: 'football', fr: 'Football', ar: 'كرة القدم', emoji: '⚽', color: '#16a34a',
    pts: ['18 joueurs par équipe, buts, avertissements, expulsions', '5 changements notés (sortant, entrant, minute)', 'Prolongation et tirs au but prévus'],
    reg: 'reglement-football-lois-jeu-ifab-arbitrage-eps.html', aps: 'aps-football-eps-maroc.html', tm: 'table-de-marque-futsal-football-eps.html' },
  { id: 'basketball', fr: 'Basketball', ar: 'كرة السلة', emoji: '🏀', color: '#ea580c',
    pts: ['Marque courante de 1 à 120 points', 'Fautes personnelles (1 à 5) et fautes d’équipe par quart-temps', 'Temps morts : 2 + 3 + 1 en prolongation'],
    reg: 'reglement-basketball-fiba-gestes-arbitrage-eps.html', aps: 'aps-basketball-eps-maroc.html', tm: 'table-de-marque-basketball-eps.html' },
  { id: 'handball', fr: 'Handball', ar: 'كرة اليد', emoji: '🤾', color: '#2563eb',
    pts: ['Buts, avertissements, 3 exclusions de 2 min, disqualification', 'Temps morts T1, T2, T3 pour chaque équipe', 'Jets de 7 m de départage et rapport des arbitres'],
    reg: 'reglement-handball-ihf-gestes-arbitrage-eps.html', aps: 'aps-handball-eps-maroc.html', tm: 'table-de-marque-handball-eps.html' },
  { id: 'volleyball', fr: 'Volleyball', ar: 'الكرة الطائرة', emoji: '🏐', color: '#7c3aed',
    pts: ['5 sets : rotation I à VI, remplacements, points 1 à 32', 'Colonne libéro (L) dans la liste des joueurs', 'Résultats par set avec la durée'],
    reg: 'reglement-volleyball-fivb-gestes-arbitrage-eps.html', aps: 'aps-volleyball-eps-maroc.html', tm: 'table-de-marque-volleyball-eps.html' },
];
const pdf = (s) => `/pdf/feuilles-match-frmss/feuille-de-match-frmss-${s.id}.pdf`;
const img = (s) => `/assets/feuilles-match-frmss/feuille-de-match-frmss-${s.id}.jpg`;

const FAQ = [
  ['Où télécharger la feuille de match FRMSS en PDF ?', 'Sur cette page : les quatre feuilles de match du sport scolaire (football, basketball, handball et volleyball) sont téléchargeables gratuitement, chacune dans un PDF d’une page au format A4.'],
  ['En quelle langue sont ces feuilles de match ?', 'Elles sont en arabe, comme les documents utilisés dans les rencontres de sport scolaire au Maroc (المنافسة، الفئة، الفريق أ، الفريق ب…). Cette page explique chaque case en français.'],
  ['Que signifient صغار، فتيان et شبان sur la feuille ?', 'Ce sont les catégories d’âge du sport scolaire : minimes (صغار), cadets (فتيان) et juniors (شبان). On coche la catégorie et le genre (ذكور ou إناث) avant le match.'],
  ['Qui remplit la feuille de match en sport scolaire ?', 'Le secrétaire de table (المسجل) remplit la feuille avec l’aide du chronométreur. Les encadrants vérifient la liste de leurs joueurs, puis les arbitres et le délégué signent à la fin du match.'],
  ['Peut-on utiliser ces feuilles en cours d’EPS ?', 'Oui. Elles servent aussi en classe : des élèves dispensés ou en rôle de jeunes officiels tiennent la table de marque, ce qui développe les compétences sociales et méthodologiques prévues par les orientations pédagogiques.'],
];

// ---------------------------------------------------------------------------
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const cards = SPORTS.map((s) => `
              <article class="fm-card" style="--fm-c:${s.color}">
                <a class="fm-thumb" href="${pdf(s)}" download aria-label="Télécharger la feuille de match ${s.fr} en PDF">
                  <img src="${img(s)}" width="800" height="1132" loading="lazy" decoding="async" alt="Feuille de match FRMSS ${s.fr} (${s.ar}) en arabe, format A4">
                </a>
                <div class="fm-body">
                  <h3>${s.emoji} Feuille de match ${s.fr} <span lang="ar" dir="rtl">${s.ar}</span></h3>
                  <ul>${s.pts.map((p) => `<li>${p}</li>`).join('')}</ul>
                  <a class="fm-dl" href="${pdf(s)}" download>📥 Télécharger le PDF ${s.fr}</a>
                  <p class="fm-links"><a href="${s.reg}">Règlement</a> · <a href="${s.tm}">Table de marque</a> · <a href="${s.aps}">Fiche APS</a></p>
                </div>
              </article>`).join('');

const CONTENT = `
        <a href="blog.html" class="back-link">← Retour au blog</a>

        <div class="article-content">
            <p>Un tournoi d’association sportive, un championnat provincial ou une simple rencontre entre deux classes : chaque match de <strong>sport scolaire</strong> doit laisser une trace écrite. C’est le rôle de la <strong>feuille de match</strong> (<span lang="ar" dir="rtl">ورقة المباراة</span>). Elle prouve qui a joué, fixe le score officiel et garde les sanctions et les réserves. Vous trouverez ici les <strong>quatre feuilles de match FRMSS</strong> des sports collectifs, en PDF prêt à imprimer, et un guide pour les remplir sans erreur.</p>

            <div class="info-box">
                <h4>📦 Ce que contient cette page</h4>
                <p><strong>4 PDF gratuits au format A4</strong> : football, basketball, handball et volleyball. Chaque feuille porte l’en-tête « الرياضة المدرسية – الألعاب الجماعية » (sport scolaire, sports collectifs), avec le logo de la Fédération royale marocaine du sport scolaire (FRMSS) et celui du ministère de l’Éducation nationale.</p>
            </div>

            <h2 id="telecharger" data-peps-dl-target="Voir les 4 PDF">Télécharger les 4 feuilles de match FRMSS en PDF</h2>
            <p>Cliquez sur l’aperçu ou sur le bouton pour enregistrer le PDF. Imprimez-le en A4, en <strong>taille réelle</strong> (100 %), pour que les cases restent lisibles.</p>
            <div class="fm-grid">${cards}
            </div>

            <h2 id="en-tete">L’en-tête commun aux quatre feuilles</h2>
            <p>Les quatre feuilles partagent le même bloc d’identification. Remplissez-le <strong>avant l’échauffement</strong>, avec le délégué du match :</p>
            <div class="table-container">
                <table>
                    <thead><tr><th>Case en arabe</th><th>Traduction</th><th>Ce qu’il faut écrire</th></tr></thead>
                    <tbody>
                        <tr><td lang="ar" dir="rtl">المنافسة</td><td>Compétition</td><td>Championnat provincial, régional, tournoi d’ASS…</td></tr>
                        <tr><td lang="ar" dir="rtl">المدينة / الملعب أو القاعة</td><td>Ville / terrain ou salle</td><td>Lieu exact de la rencontre</td></tr>
                        <tr><td lang="ar" dir="rtl">الفئة</td><td>Catégorie</td><td>Minimes (صغار), cadets (فتيان) ou juniors (شبان)</td></tr>
                        <tr><td lang="ar" dir="rtl">الجنس</td><td>Genre</td><td>Garçons (ذكور) ou filles (إناث)</td></tr>
                        <tr><td lang="ar" dir="rtl">رقم المباراة / التاريخ / التوقيت</td><td>N° du match / date / heure</td><td>Numéro donné par l’organisateur et heure de début</td></tr>
                        <tr><td lang="ar" dir="rtl">الموسم الرياضي</td><td>Saison sportive</td><td>Par exemple 2026-2027</td></tr>
                    </tbody>
                </table>
            </div>
            <p>Chaque équipe est notée <strong>Équipe A</strong> (<span lang="ar" dir="rtl">الفريق أ</span>, en vert) ou <strong>Équipe B</strong> (<span lang="ar" dir="rtl">الفريق ب</span>, en rouge), suivie du nom de l’établissement (<span lang="ar" dir="rtl">المؤسسة</span>). En bas, on trouve toujours l’encadrant (<span lang="ar" dir="rtl">المؤطر</span>) et son assistant (<span lang="ar" dir="rtl">المساعد</span>).</p>

            <h2 id="football">Feuille de match football (كرة القدم)</h2>
            <p>La feuille de football ajoute la <strong>phase de la compétition</strong> (<span lang="ar" dir="rtl">المرحلة</span>). Le tableau des résultats prévoit la première et la deuxième mi-temps, la <strong>prolongation</strong>, les <strong>tirs au but</strong> (<span lang="ar" dir="rtl">الضربات الترجيحية</span>) et le score final.</p>
            <ul>
                <li><strong>Liste des joueurs</strong> : 18 lignes par équipe avec le numéro de maillot, le nom complet, le numéro de licence, les buts, l’avertissement (<span lang="ar" dir="rtl">إنذار</span>) et l’expulsion (<span lang="ar" dir="rtl">طرد</span>).</li>
                <li><strong>Changements</strong> : 5 colonnes par équipe, avec le joueur sortant, le joueur entrant et la minute.</li>
                <li><strong>Capitaine</strong> : la feuille rappelle qu’il faut <strong>souligner le nom du capitaine</strong>.</li>
                <li><strong>Équipe d’arbitrage</strong> : arbitre central, deux arbitres assistants, quatrième arbitre et délégué, avec leur établissement, leur direction provinciale, leur numéro de matricule et leur signature.</li>
            </ul>

            <h2 id="basketball">Feuille de match basketball (كرة السلة)</h2>
            <p>La partie gauche est consacrée à la <strong>marque courante</strong> (<span lang="ar" dir="rtl">تسجيل النقط المتراكمة</span>) : trois colonnes numérotées de 1 à 120 où le marqueur barre le total de chaque équipe à chaque panier.</p>
            <ul>
                <li><strong>Fautes d’équipe</strong> : quatre cases par quart-temps, pour savoir quand l’équipe entre en pénalité.</li>
                <li><strong>Temps morts</strong> (<span lang="ar" dir="rtl">الوقت المستقطع</span>) : deux cases en première mi-temps, trois en deuxième et une en prolongation.</li>
                <li><strong>Joueurs</strong> : licence, nom, numéro, case « en jeu » (<span lang="ar" dir="rtl">داخل الملعب</span>) pour les cinq de départ, puis les fautes personnelles de 1 à 5.</li>
                <li><strong>Officiels</strong> : premier et deuxième arbitre, marqueur, chronométreur (<span lang="ar" dir="rtl">الميقاتي</span>) et délégué. Une case est réservée à la signature du capitaine <strong>en cas de réserve</strong>.</li>
            </ul>

            <h2 id="handball">Feuille de match handball (كرة اليد)</h2>
            <p>Le tableau des résultats note chaque mi-temps, les deux périodes de prolongation, les <strong>jets de 7 m de départage</strong> et la couleur des maillots, utile quand deux équipes se ressemblent.</p>
            <ul>
                <li><strong>Joueurs</strong> : numéro, nom, licence, buts, avertissement, trois cases d’<strong>exclusion de 2 minutes</strong> et la disqualification (<span lang="ar" dir="rtl">إقصاء</span>).</li>
                <li><strong>Encadrants</strong> : eux aussi peuvent recevoir un avertissement, une exclusion ou une disqualification, avec une ligne dédiée.</li>
                <li><strong>Temps morts</strong> : T1, T2 et T3 pour chaque équipe, avec la minute.</li>
                <li><strong>Table et arbitres</strong> : deux arbitres de champ, délégué, secrétaire, chronométreur et secouriste (<span lang="ar" dir="rtl">المسعف</span>), puis les <strong>réserves sur la qualification</strong> et le rapport des arbitres.</li>
            </ul>

            <h2 id="volleyball">Feuille de match volleyball (الكرة الطائرة)</h2>
            <p>C’est la plus détaillée : un bloc par set, jusqu’à <strong>5 sets</strong>. Pour chaque équipe et chaque set, on note :</p>
            <ul>
                <li>l’<strong>ordre de service</strong> aux positions I à VI et les joueurs de départ ;</li>
                <li>les <strong>remplacements</strong> et le score au moment du remplacement ;</li>
                <li>les <strong>points</strong>, barrés un par un de 1 à 32 ;</li>
                <li>les <strong>temps morts</strong> avec le score, et l’heure de début et de fin du set.</li>
            </ul>
            <p>La liste des joueurs comporte une colonne <strong>libéro (L)</strong>. Le tableau final indique les points de chaque équipe, la durée de chaque set, le nombre de sets gagnés et le vainqueur. L’équipe d’arbitrage compte deux arbitres, un marqueur, un marqueur assistant, un juge de ligne et le délégué.</p>

            <h2 id="remplir">Comment remplir une feuille de match en sport scolaire</h2>
            <div class="step-card">
                <h4>1. Avant le match</h4>
                <p>Remplissez l’en-tête. Chaque encadrant écrit ses joueurs avec leur <strong>numéro de licence</strong> et vérifie les licences avec le délégué. On souligne le capitaine (football) et on marque le libéro (volleyball).</p>
            </div>
            <div class="step-card">
                <h4>2. Pendant le match</h4>
                <p>Le secrétaire note les buts ou les points en direct, les fautes, les sanctions, les changements et les temps morts. Au basketball et au volleyball, on <strong>barre</strong> les chiffres au lieu de les réécrire : c’est plus rapide et plus facile à vérifier.</p>
            </div>
            <div class="step-card">
                <h4>3. Après le match</h4>
                <p>Reportez les scores dans le tableau des résultats, écrivez le vainqueur, puis notez les réserves et les remarques. Les encadrants, les arbitres et le délégué signent. La feuille signée devient le document officiel de la rencontre.</p>
            </div>

            <div class="warning-box">
                <h4>⚠️ Les erreurs les plus fréquentes</h4>
                <ul>
                    <li>Licences non écrites ou joueurs ajoutés pendant le match.</li>
                    <li>Score final différent de la somme des mi-temps ou des sets.</li>
                    <li>Exclusions ou fautes non reportées, ce qui fausse les suspensions.</li>
                    <li>Feuille non signée : en cas de litige, elle ne permet pas de trancher.</li>
                </ul>
            </div>

            <h2 id="eps">Utiliser la feuille de match en cours d’EPS</h2>
            <p>La feuille de match n’est pas réservée aux championnats. En classe, confiez la table de marque à des élèves : ils apprennent les règles, la rigueur et le respect des décisions. C’est aussi une solution concrète pour les <strong>élèves dispensés</strong>, qui restent actifs dans la séance. Pour préparer ces rôles, appuyez-vous sur nos fiches de <a href="${SPORTS[0].reg}">règlement du football</a>, de <a href="${SPORTS[1].reg}">basketball</a>, de <a href="${SPORTS[2].reg}">handball</a> et de <a href="${SPORTS[3].reg}">volleyball</a>.</p>

            <div class="success-box">
                <h4>✅ Feuilles en français pour l’école et le club</h4>
                <p>Vous préférez une version en français ? Nos modèles simplifiés existent aussi : <a href="feuille-de-match-basketball-pdf.html">feuille de match basketball</a>, <a href="feuille-de-match-handball-pdf.html">handball</a>, <a href="feuille-de-match-volleyball-pdf.html">volleyball</a> et <a href="feuille-de-match-futsal-pdf.html">futsal</a>.</p>
            </div>

            <h2 id="faq">Questions fréquentes</h2>
            <div class="faq-section">${FAQ.map(([q, a]) => `
                <div class="faq-item">
                    <h4>${q}</h4>
                    <p>${a}</p>
                </div>`).join('')}
            </div>

            <div class="read-also">
                <h4>📌 À lire aussi sur le blog EPS Maroc</h4>
                <p>👉 <a href="article-competition-scolaire.html">Organiser une compétition scolaire en EPS au Maroc</a></p>
                <p>👉 <a href="article-association-sportive.html">L’association sportive scolaire au Maroc : cadre et enjeux</a></p>
                <p>👉 <a href="cahier-ass-eps-maroc-pdf.html">Cahier d’A.S.S en PDF : bureau, budget, séances et tournois</a></p>
                <p>👉 <a href="ar-modakira-088x26-riyada-madrasiya-2026-2027.html">المذكرة 088X26 : programmation du sport scolaire 2026-2027</a></p>
            </div>
        </div>
        <div class="share-section">
            <p><strong>Partagez cet article</strong></p>
            <div class="share-buttons">
                <a href="#" class="share-btn facebook">📘 Facebook</a>
                <a href="#" class="share-btn whatsapp">💬 WhatsApp</a>
            </div>
        </div>
    </article>`;

const HERO = `<section class="article-hero">
        <span class="section-badge">📄 Sport scolaire · PDF</span>
        <h1 class="article-title">${H1}</h1>
        <div class="article-meta">
            <span>📅 25 Décembre 2026</span>
            <span>⏱️ 7 min de lecture</span>
            <span>📥 4 PDF gratuits</span>
        </div>
    </section>`;

const CSS = `<style id="fm-frmss-css">
.fm-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:1.1rem;margin:1.5rem 0 2rem}
.fm-card{background:#fff;border:1px solid #e2e8f0;border-top:4px solid var(--fm-c);border-radius:16px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 4px 14px rgba(15,23,42,.05)}
.fm-thumb{display:block;background:#f8fafc;border-bottom:1px solid #e2e8f0}
.fm-thumb img{display:block;width:100%;height:auto;aspect-ratio:800/1132;object-fit:cover;object-position:top}
.fm-body{padding:1rem 1.1rem 1.15rem;display:flex;flex-direction:column;gap:.55rem;flex:1}
.article-content .fm-body h3{margin:0;font-size:1.05rem;line-height:1.35;color:#0f172a}
.fm-body h3 span{display:block;font-size:.95rem;color:#475569;font-weight:700}
.article-content .fm-body ul{margin:0;padding-left:1.1rem}
.article-content .fm-body li{font-size:.9rem;margin:.15rem 0}
.fm-dl{margin-top:auto;display:block;text-align:center;background:linear-gradient(135deg,#3347D6,#065E77);color:#fff!important;font-weight:800;padding:.7rem 1rem;border-radius:10px;text-decoration:none!important}
.fm-dl:hover{filter:brightness(1.08)}
.article-content .fm-links{margin:0;font-size:.82rem;text-align:center;color:#64748b}
html[data-theme=dark] .fm-card{background:#0f172a;border-color:#1e293b}
html[data-theme=dark] .article-content .fm-body h3{color:#f1f5f9}
</style>`;

const ldArticle = {
  '@context': 'https://schema.org', '@type': 'Article', headline: H1, description: DESC, inLanguage: 'fr-MA',
  datePublished: DATE_ISO, dateModified: DATE_ISO, mainEntityOfPage: URL,
  image: SPORTS.map((s) => `https://profeps.ma${img(s)}`),
  author: { '@type': 'Person', name: 'Abdelkhalek ELBOUDANI', url: 'https://profeps.ma/a-propos.html' },
  publisher: { '@type': 'Organization', name: 'ProfEPS Maroc', logo: { '@type': 'ImageObject', url: 'https://profeps.ma/images/prof_eps.png' } },
  hasPart: SPORTS.map((s) => ({ '@type': 'DigitalDocument', name: `Feuille de match ${s.fr} FRMSS (${s.ar})`, encodingFormat: 'application/pdf', inLanguage: 'ar', url: `https://profeps.ma${pdf(s)}`, isAccessibleForFree: true })),
};
const ldFaq = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
const ldCrumb = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
  { '@type': 'ListItem', position: 1, name: 'Accueil ProfEPS Maroc', item: 'https://profeps.ma/' },
  { '@type': 'ListItem', position: 2, name: 'Blog EPS Maroc', item: 'https://profeps.ma/blog.html' },
  { '@type': 'ListItem', position: 3, name: 'Feuilles de match FRMSS en PDF', item: URL },
] };
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`;

// ---------------------------------------------------------------------------
let h = fs.readFileSync(TEMPLATE, 'utf8');
const must = (re, label) => { if (!re.test(h)) throw new Error(`template: ${label} not found`); };
const sub = (re, val, label) => { must(re, label); h = h.replace(re, () => val); };

// template-specific blocks re-added later by their own scripts
h = h.replace(/<!-- PEPS_AD:(intro|mid|end) -->[\s\S]*?<!-- \/PEPS_AD:\1 -->\r?\n?/g, '')
  .replace(/\s*<style id="peps-ad-css">[\s\S]*?<\/style>/, '')
  .replace(/<!-- KATEX_AUTO:[\s\S]*?<!-- \/KATEX_AUTO -->\r?\n?/g, '');

sub(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(DESC)}">`, 'description');
sub(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(TITLE)}">`, 'og:title');
sub(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(DESC)}">`, 'og:description');
sub(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${URL}">`, 'og:url');
sub(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${esc(TITLE)}">`, 'twitter:title');
sub(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${esc(DESC)}">`, 'twitter:description');
sub(/<title>[^<]*<\/title>/, `<title>${esc(TITLE)}</title>`, 'title');
sub(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${URL}">`, 'canonical');
sub(/<link rel="alternate" hreflang="fr-MA" href="[^"]*">/, `<link rel="alternate" hreflang="fr-MA" href="${URL}">`, 'hreflang fr');
sub(/<link rel="alternate" hreflang="x-default" href="[^"]*">/, `<link rel="alternate" hreflang="x-default" href="${URL}">`, 'hreflang x');
sub(/<script type="application\/ld\+json">\{"@context": ?"https:\/\/schema.org", ?"@type": ?"Article"[\s\S]*?<\/script>/, ld(ldArticle), 'ld Article');
sub(/<script type="application\/ld\+json">\{"@context": ?"https:\/\/schema.org", ?"@type": ?"FAQPage"[\s\S]*?<\/script>/, ld(ldFaq), 'ld FAQ');
sub(/<script type="application\/ld\+json">\{"@context": ?"https:\/\/schema.org", ?"@type": ?"BreadcrumbList"[\s\S]*?<\/script>/, ld(ldCrumb), 'ld Breadcrumb');
// any other JSON-LD left from the template (none expected)
const leftovers = (h.match(/application\/ld\+json/g) || []).length;
if (leftovers !== 3) throw new Error(`unexpected JSON-LD count: ${leftovers}`);

sub(/<section class="article-hero">[\s\S]*?<\/section>/, HERO, 'hero');
sub(/(<article class="article-container">)[\s\S]*?<\/article>/, `$1${CONTENT}`.replace('$1', '<article class="article-container">'), 'article body');
h = h.replace(/\s*<section class="peps-deep-enrichment"[\s\S]*?<\/section>/, '');
h = h.replace(/(<aside class="peps-related-mesh"[\s\S]*?<div style="display:grid[^>]*>)[\s\S]*?(<\/div>\s*<\/aside>)/, (m, a, b) => {
  const st = 'display:block;padding:0.75rem 1rem;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;color:#0f172a;font-weight:700;font-size:0.85rem;text-decoration:none;';
  const links = [
    ['table-de-marque-basketball-eps.html', 'Table de marque basketball'],
    ['table-de-marque-handball-eps.html', 'Table de marque handball'],
    ['table-de-marque-volleyball-eps.html', 'Table de marque volleyball'],
    ['hub-aps-sports-eps-maroc.html', 'Les 13 APS en EPS au Maroc'],
  ];
  return a + '\n' + links.map(([u, t]) => `        <a href="${u}" style="${st}">${t}</a>`).join('\n') + '\n    ' + b;
});
h = h.replace(/data-current-file="article-competition-scolaire\.html"/g, `data-current-file="${SLUG}.html"`);
h = h.replace(/<\/head>/i, () => `${CSS}\n</head>`);

fs.writeFileSync(path.join(PUB, `${SLUG}.html`), h);
const text = h.slice(h.indexOf('<div class="article-content">'), h.indexOf('<div class="share-section">')).replace(/<[^>]+>/g, ' ');
console.log(`written ${SLUG}.html — article words: ${text.split(/\s+/).filter(Boolean).length}`);
