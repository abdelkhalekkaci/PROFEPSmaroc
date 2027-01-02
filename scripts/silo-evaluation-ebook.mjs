// Les 13 pages silo /aps-*.html :
//  1. la section des grilles (fiche d'observation + grille de l'élève dispensé) est remplacée par deux cartes :
//     grilles d'évaluation → calculateur de notes ; grilles d'observation diagnostique → générateur ;
//  2. l'encart « Calculateur de Note EPS & Grille d'Observation » (LEVIER_SEO_360_NOTE_EPS), devenu redondant, est retiré ;
//  3. l'encart texte de l'ebook est remplacé par une carte avec la couverture et le bouton « Découvrir le PDF » ;
//  4. une feuille de style aligne toutes les sections sur la même largeur que l'en-tête (1220 px).
// Idempotent (marqueurs SILO_EVAL / SILO_EBOOK / SILO_ALIGN_CSS). Usage : node scripts/silo-evaluation-ebook.mjs
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const PUB = path.join(ROOT, 'public');

const EBOOKS = {
  ath: { href: 'ebook-athletisme-performance.html', img: '/assets/ebook-athletisme-previews/cover-athletisme-performance.webp', w: 900, h: 1274, pages: 238, prix: '57 DH', title: 'Athlétisme Performance : courses, sauts et lancers', text: 'Le guide complet pour enseigner et entraîner l’athlétisme, du 1AC à la 2e Bac et en club : situations schématisées, analyses didactiques, cycles et outils de jury.', chips: ['96 situations', '12 ATD', '13 cycles complets', '37 remédiations'] },
  duree: { href: 'ebook-allure-juste.html', img: '/assets/allure-juste/couverture.png', w: 1075, h: 1520, pages: 221, prix: '57 DH', title: 'L’Allure Juste : course en durée et cross', text: 'Enseigner la course en durée et préparer les championnats de cross avec des repères scientifiques : allures, VMA, cycles et plans d’entraînement prêts à l’emploi.', chips: ['70 situations', '3 cycles de 10 séances', '3 plans cross', '9 tests VMA'] },
  basket: { href: 'ebook-basketball-performance.html', img: '/assets/ebook-basketball-previews/cover-basketball-performance-v2.webp', w: 1049, h: 1485, pages: 254, prix: '57 DH', title: 'Basket-ball Performance : guide du coach', text: 'Situations tactico-techniques, règles FIBA 2026 intégrées, préparation physique et remédiations pour le professeur d’EPS et l’entraîneur d’association sportive.', chips: ['138 situations', 'Pick & roll, Horns', '29 fiches PPS', '12 séances types'] },
  hand: { href: 'ebook-handball-performance.html', img: '/assets/ebook-handball-previews/cover-handball-performance.webp', w: 1049, h: 1485, pages: 218, prix: '57 DH', title: 'Handball Performance : guide du coach', text: 'Situations tactico-techniques (dont le gardien de but), règles IHF intégrées, préparation physique et remédiations pour le professeur d’EPS et l’entraîneur.', chips: ['104 situations', '12 fiches gardien', '25 fiches PPS', '10 cycles'] },
  volley: { href: 'ebook-volleyball-performance.html', img: '/assets/ebook-volleyball-previews/cover.jpg', w: 1487, h: 2105, pages: 202, prix: '57 DH', title: 'Volley-ball Performance : guide du coach', text: 'Situations schématisées sur terrain 18×9 m, systèmes de jeu, préparation physique sur 12 semaines et remédiations pour le professeur d’EPS et l’entraîneur.', chips: ['100 situations', 'Systèmes 4-2, 6-2, 5-1', 'PPS 12 semaines', '30 remédiations'] },
  foot: { href: 'ebook-football-performance.html', img: '/assets/ebook-football-previews/cover-football-performance.webp', w: 1487, h: 2105, pages: 222, prix: '57 DH', title: 'Football Performance : guide du coach', text: 'Situations schématisées en 25 parties (4-3-3, pressing, gardien, coups de pied arrêtés), préparation physique et remédiations pour l’EPS, le club et l’association sportive.', chips: ['100 situations', '4-3-3 et pressing', 'PPS 12 semaines', '36 remédiations'] },
  guide: { href: 'ebook.html', img: '/assets/ebook-previews/cover-hd.webp', w: 1487, h: 2105, pages: 650, prix: '98 DH', title: 'Le Grand Guide EPS : +300 situations', text: 'Le manuel bilingue (français et arabe) qui couvre 15 APS, dont la vôtre : situations illustrées, cycles de 12 séances, sécurité et grilles pour des classes de 40 élèves.', chips: ['+300 situations', '15 APS', 'Français et arabe', 'Cycles de 12 séances'] },
};

const PAGES = [
  ['aps-badminton-tennis-table-eps-maroc.html', 'badminton', 'du badminton et du tennis de table', 'guide'],
  ['aps-basketball-eps-maroc.html', 'basketball', 'du basket-ball', 'basket'],
  ['aps-course-duree-demi-fond-eps-maroc.html', 'course-duree', 'de la course de durée', 'duree'],
  ['aps-course-haies-eps-maroc.html', 'haies', 'de la course de haies', 'ath'],
  ['aps-course-vitesse-relais-eps-maroc.html', 'vitesse', 'de la course de vitesse et du relais', 'ath'],
  ['aps-football-eps-maroc.html', 'football', 'du football', 'foot'],
  ['aps-gymnastique-sol-eps-maroc.html', 'gymnastique', 'de la gymnastique au sol', 'guide'],
  ['aps-handball-eps-maroc.html', 'handball', 'du handball', 'hand'],
  ['aps-lancer-poids-eps-maroc.html', 'lancer-poids', 'du lancer de poids', 'ath'],
  ['aps-rugby-scolaire-tag-eps-maroc.html', 'rugby', 'du rugby', 'guide'],
  ['aps-saut-hauteur-fosbury-eps-maroc.html', 'saut-hauteur', 'du saut en hauteur', 'ath'],
  ['aps-saut-longueur-triple-saut-eps-maroc.html', 'saut-longueur', 'du saut en longueur et du triple saut', 'ath'],
  ['aps-volleyball-eps-maroc.html', 'volleyball', 'du volley-ball', 'volley'],
];

const CSS = `<!-- SILO_ALIGN_CSS_START -->
<style id="silo-align-css">
/* Une seule largeur pour l'en-tête, les volets et les encarts (1220 px) */
.silo-hero-inner{max-width:1220px!important;margin-left:auto!important;margin-right:auto!important}
main.silo-main{max-width:calc(1220px + 3rem)!important;margin-left:auto!important;margin-right:auto!important;padding-left:1.5rem!important;padding-right:1.5rem!important;box-sizing:border-box}
main.silo-main>section[style*="max-width"],main.silo-main>div[style*="max-width"],main.silo-main>aside[style*="max-width"],main.silo-main>section>div[style*="max-width:1180px"]{max-width:none!important;margin-left:0!important;margin-right:0!important;padding-left:0!important;padding-right:0!important}
main.silo-main~section[style*="max-width"],#peps-eeat-author-card{max-width:1220px!important;width:calc(100% - 3rem)!important;margin-left:auto!important;margin-right:auto!important;box-sizing:border-box}
main.silo-main~section[style*="max-width"]{padding-left:0!important;padding-right:0!important}
/* Cartes évaluation */
.silo-eval__head h2{margin:0 0 .4rem;font-size:1.45rem;font-weight:900;color:#0f172a}
.silo-eval__head p{margin:0 0 1.1rem;color:#475569;line-height:1.6;max-width:820px}
.silo-eval__grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1.1rem}
.silo-eval__card{position:relative;display:flex;flex-direction:column;gap:.55rem;padding:1.6rem 1.6rem 1.4rem;border-radius:20px;color:#fff;text-decoration:none;overflow:hidden;box-shadow:0 14px 34px rgba(15,23,42,.16);transition:transform .2s ease,box-shadow .2s ease}
.silo-eval__card:hover,.silo-eval__card:focus-visible{transform:translateY(-3px);box-shadow:0 20px 44px rgba(15,23,42,.24)}
.silo-eval__card::after{content:"";position:absolute;right:-60px;top:-60px;width:200px;height:200px;border-radius:50%;background:rgba(255,255,255,.09)}
.silo-eval__card--note{background:linear-gradient(135deg,#0f172a 0%,#1e3a8a 55%,#2563eb 100%)}
.silo-eval__card--diag{background:linear-gradient(135deg,#064e3b 0%,#065E77 55%,#0d9488 100%)}
.silo-eval__top{display:flex;align-items:center;justify-content:space-between;gap:.75rem}
.silo-eval__badge{display:inline-block;padding:.3rem .7rem;border-radius:999px;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.28);font-size:.72rem;font-weight:800;letter-spacing:.04em;text-transform:uppercase}
.silo-eval__icon{display:grid;place-items:center;width:52px;height:52px;border-radius:14px;background:rgba(255,255,255,.14);font-size:1.6rem}
.silo-eval__title{font-size:1.25rem;font-weight:900;line-height:1.3;margin-top:.2rem}
.silo-eval__text{color:rgba(255,255,255,.86);font-size:.93rem;line-height:1.55}
.silo-eval__list{list-style:none;margin:.2rem 0 .4rem;padding:0;display:grid;gap:.35rem}
.silo-eval__list li{position:relative;padding-left:1.5rem;font-size:.9rem;color:rgba(255,255,255,.92)}
.silo-eval__list li::before{content:"✓";position:absolute;left:0;top:0;width:1.1rem;height:1.1rem;border-radius:50%;background:rgba(255,255,255,.2);font-size:.7rem;font-weight:900;display:grid;place-items:center}
.silo-eval__btn{margin-top:auto;align-self:flex-start;display:inline-flex;align-items:center;gap:.4rem;padding:.75rem 1.2rem;border-radius:12px;background:#fff;color:#0f172a;font-weight:800;font-size:.92rem}
.silo-eval__card--diag .silo-eval__btn{color:#065E77}
/* Carte ebook */
.silo-ebook{display:grid;grid-template-columns:200px minmax(0,1fr);gap:2rem;align-items:center;margin:0 0 2.25rem;padding:1.75rem 2rem;border-radius:22px;background:linear-gradient(135deg,#fff7ed 0%,#ffffff 45%,#f1f5f9 100%);border:1px solid #fed7aa;box-shadow:0 16px 40px rgba(15,23,42,.10)}
.silo-ebook:last-child{margin-bottom:0}
.silo-ebook__cover{display:block;justify-self:center}
.silo-ebook__cover img{display:block;width:180px;height:auto;border-radius:8px 14px 14px 8px;box-shadow:0 2px 0 #cbd5e1,-6px 14px 30px rgba(15,23,42,.30);transform:rotate(-3deg);transition:transform .25s ease}
.silo-ebook:hover .silo-ebook__cover img{transform:rotate(0) scale(1.03)}
.silo-ebook__eyebrow{display:inline-block;padding:.3rem .75rem;border-radius:999px;background:#C81E2B;color:#fff;font-size:.72rem;font-weight:800;letter-spacing:.04em;text-transform:uppercase}
.silo-ebook__title{margin:.6rem 0 .45rem;font-size:1.45rem;font-weight:900;color:#0f172a;line-height:1.25}
.silo-ebook__text{margin:0 0 .8rem;color:#334155;line-height:1.6}
.silo-ebook__chips{list-style:none;margin:0 0 1.1rem;padding:0;display:flex;flex-wrap:wrap;gap:.45rem}
.silo-ebook__chips li{padding:.3rem .7rem;border-radius:999px;background:#fff;border:1px solid #e2e8f0;font-size:.82rem;font-weight:700;color:#0f172a}
.silo-ebook__cta{display:flex;flex-wrap:wrap;align-items:center;gap:.9rem}
.silo-ebook__btn{display:inline-flex;align-items:center;gap:.45rem;padding:.85rem 1.5rem;border-radius:12px;background:linear-gradient(135deg,#C81E2B,#f97316);color:#fff!important;font-weight:900;font-size:1rem;text-decoration:none;box-shadow:0 10px 24px rgba(200,30,43,.30);transition:transform .2s ease,box-shadow .2s ease}
.silo-ebook__btn:hover,.silo-ebook__btn:focus-visible{transform:translateY(-2px);box-shadow:0 14px 30px rgba(200,30,43,.38)}
.silo-ebook__price{font-size:.88rem;color:#475569}
.silo-ebook__price strong{color:#0f172a;font-size:1.05rem}
html[data-theme="dark"] .silo-eval__head h2,html[data-theme="dark"] .silo-ebook__title{color:#f1f5f9}
html[data-theme="dark"] .silo-eval__head p,html[data-theme="dark"] .silo-ebook__text,html[data-theme="dark"] .silo-ebook__price{color:#cbd5e1}
html[data-theme="dark"] .silo-ebook{background:linear-gradient(135deg,#1e293b,#0f172a);border-color:#334155}
html[data-theme="dark"] .silo-ebook__chips li{background:#0f172a;border-color:#334155;color:#e2e8f0}
html[data-theme="dark"] .silo-ebook__price strong{color:#f1f5f9}
@media (max-width:760px){
  .silo-eval__grid{grid-template-columns:1fr}
  .silo-ebook{grid-template-columns:1fr;text-align:center;padding:1.5rem 1.2rem;gap:1.2rem}
  .silo-ebook__cover img{width:150px}
  .silo-ebook__chips,.silo-ebook__cta{justify-content:center}
}
</style>
<!-- SILO_ALIGN_CSS_END -->
`;

function evalSection(aps, du) {
  return `<!-- SILO_EVAL_START -->
        <section id="volet-grilles" class="volet-panel silo-eval" aria-label="Grilles d’évaluation et d’observation ${du}">
          <div class="silo-eval__head">
            <h2>📊 Évaluer vos élèves : les grilles ${du}</h2>
            <p>Les grilles ${du} sont dans deux outils gratuits, à jour des orientations pédagogiques : le calculateur pour l’évaluation sommative sur 20, le générateur pour l’observation diagnostique en début de cycle.</p>
          </div>
          <div class="silo-eval__grid">
            <a class="silo-eval__card silo-eval__card--note" href="/calculateur-note-eps-maroc.html?aps=${aps}">
              <span class="silo-eval__top"><span class="silo-eval__badge">Évaluation sommative · /20</span><span class="silo-eval__icon" aria-hidden="true">📊</span></span>
              <strong class="silo-eval__title">Grilles d’évaluation ${du}</strong>
              <span class="silo-eval__text">La grille de classe de chaque niveau, du 1AC à la 2e Bac, au barème officiel.</span>
              <ul class="silo-eval__list"><li>Performance, processus, comportemental et conceptuel</li><li>Calcul automatique de la note sur 20</li><li>Grille de classe en PDF ou Word</li></ul>
              <span class="silo-eval__btn">Ouvrir le calculateur de notes →</span>
            </a>
            <a class="silo-eval__card silo-eval__card--diag" href="/generateur.html?tab=grille&amp;grille=observation&amp;aps=${aps}">
              <span class="silo-eval__top"><span class="silo-eval__badge">Évaluation diagnostique</span><span class="silo-eval__icon" aria-hidden="true">🔍</span></span>
              <strong class="silo-eval__title">Grilles d’observation diagnostique</strong>
              <span class="silo-eval__text">La fiche d’observation du début de cycle, pour situer chaque élève avant les apprentissages.</span>
              <ul class="silo-eval__list"><li>Critères observables propres à l’APS</li><li>Adaptée au niveau, du 1AC à la 2e Bac</li><li>Prête à imprimer en PDF ou Word</li></ul>
              <span class="silo-eval__btn">Ouvrir le générateur de grilles →</span>
            </a>
          </div>
        </section>
<!-- SILO_EVAL_END -->`;
}

function ebookCard(e) {
  return `<!-- SILO_EBOOK_START -->
    <section class="silo-ebook" aria-label="Ebook ${e.title}">
      <a class="silo-ebook__cover" href="/${e.href}" tabindex="-1" aria-hidden="true"><img src="${e.img}" alt="" width="${e.w}" height="${e.h}" loading="lazy" decoding="async"></a>
      <div class="silo-ebook__body">
        <span class="silo-ebook__eyebrow">Ebook PDF · ${e.pages} pages A4</span>
        <h2 class="silo-ebook__title">${e.title}</h2>
        <p class="silo-ebook__text">${e.text}</p>
        <ul class="silo-ebook__chips">${e.chips.map((c) => `<li>${c.replace(/&(?!amp;)/g, '&amp;')}</li>`).join('')}</ul>
        <div class="silo-ebook__cta"><a class="silo-ebook__btn" href="/${e.href}">Découvrir le PDF →</a><span class="silo-ebook__price"><strong>${e.prix}</strong> · PDF téléchargeable</span></div>
      </div>
    </section>
<!-- SILO_EBOOK_END -->`;
}

// Fin de l'élément ouvert à l'index i (même balise, imbrication comprise)
function closeOf(h, i, tag) {
  const re = new RegExp(`<${tag}\\b|</${tag}>`, 'g');
  re.lastIndex = i;
  let depth = 0, m;
  while ((m = re.exec(h))) {
    depth += m[0].startsWith('</') ? -1 : 1;
    if (depth === 0) return m.index + m[0].length;
  }
  throw new Error('balise non fermée');
}

for (const [file, aps, du, eb] of PAGES) {
  const P = path.join(PUB, file);
  let h = fs.readFileSync(P, 'utf8').replace(/\r\n/g, '\n');
  const log = [];

  // 1. Section des grilles → cartes évaluation
  if (h.includes('<!-- SILO_EVAL_START -->')) {
    h = h.replace(/<!-- SILO_EVAL_START -->[\s\S]*?<!-- SILO_EVAL_END -->/, () => evalSection(aps, du));
  } else {
    const i = h.indexOf('<section id="volet-grilles"');
    if (i < 0) throw new Error(file + ' : volet-grilles absent');
    const j = closeOf(h, i, 'section');
    h = h.slice(0, i) + evalSection(aps, du) + h.slice(j);
    log.push('grilles remplacées');
  }

  // 2. Encart calculateur redondant
  const k = h.indexOf('<!-- LEVIER_SEO_360_NOTE_EPS -->');
  if (k >= 0) {
    const s = h.indexOf('<section', k);
    if (s - k > 40) throw new Error(file + ' : encart LEVIER inattendu');
    const e = closeOf(h, s, 'section');
    if (!/Calculateur de Note EPS/.test(h.slice(s, e))) throw new Error(file + ' : encart LEVIER sans calculateur');
    h = h.slice(0, h.lastIndexOf('\n', k) + 1) + h.slice(e).replace(/^\n/, '');
    log.push('encart calculateur retiré');
  }

  // 3. Carte ebook
  const card = ebookCard(EBOOKS[eb]);
  if (h.includes('<!-- SILO_EBOOK_START -->')) {
    h = h.replace(/<!-- SILO_EBOOK_START -->[\s\S]*?<!-- SILO_EBOOK_END -->/, () => card);
  } else if (/<!-- PROFEPS_EBOOK_[A-Z]+_PROMO_START -->/.test(h)) {
    h = h.replace(/<!-- PROFEPS_EBOOK_([A-Z]+)_PROMO_START -->[\s\S]*?<!-- PROFEPS_EBOOK_\1_PROMO_END -->/, () => card);
    log.push('encart ebook → carte');
  } else {
    const m = h.indexOf('</main>');
    h = h.slice(0, m) + '    ' + card + '\n' + h.slice(m);
    log.push('carte ebook ajoutée');
  }

  // 4. Alignement
  // remplacé sur place (l'ordre des feuilles reste stable quand silo-nav.mjs tourne aussi)
  if (h.includes('<!-- SILO_ALIGN_CSS_START -->')) h = h.replace(/<!-- SILO_ALIGN_CSS_START -->[\s\S]*?<!-- SILO_ALIGN_CSS_END -->\n/, () => CSS);
  else h = h.replace('</head>', CSS + '</head>');

  fs.writeFileSync(P, h);
  console.log('✔', file, log.join(', ') || '(à jour)');
}

// Le générateur ouvre la grille d'observation avec ?tab=grille&grille=observation
const G = path.join(PUB, 'generateur.html');
let g = fs.readFileSync(G, 'utf8').replace(/\r\n/g, '\n');
const OLD = "if (tg) tg.value = 'evaluation';";
const NEW = "if (tg) tg.value = ((params.get('grille') || '').toLowerCase() === 'observation') ? 'observation' : 'evaluation';";
if (g.includes(OLD)) { g = g.replace(OLD, NEW); fs.writeFileSync(G, g); console.log('✔ generateur.html : paramètre grille=observation'); }
else if (!g.includes(NEW)) throw new Error('generateur.html : ancre absente');
