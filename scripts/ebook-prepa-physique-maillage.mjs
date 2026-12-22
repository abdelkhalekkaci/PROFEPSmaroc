// Maillage interne du guide « Préparation physique et prévention des blessures ».
// Idempotent : blocs délimités par des marqueurs, remplacés à chaque exécution.
//  - carte « pro » sur les pages football / futsal (+ article prévention des blessures)
//  - carte dans le catalogue ebooks.html (+ schéma ItemList, sélecteur de commande, footer, compteurs)
//  - accueil : la carte « Pack Examen Pro » du carrousel est remplacée par ce guide
// Le PDF du guide n'est JAMAIS publié sur le site (produit payant, envoyé après paiement).
import fs from 'node:fs';
import path from 'node:path';

const PUB = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..', 'public');
const SLUG = 'ebook-preparation-physique-prevention-blessures';
const HREF = '/' + SLUG + '.html';
const COVER = '/assets/ebooks-catalog/preparation-physique-cover.jpg';
const read = f => fs.readFileSync(path.join(PUB, f), 'utf8').replace(/\r\n/g, '\n');
const write = (f, s) => fs.writeFileSync(path.join(PUB, f), s);
const log = [];

// ---------- 1. Carte pro sur les pages foot / futsal ----------
const CSS = `<style id="ebook-prepa-card-css">
.pp-ebook{display:grid;grid-template-columns:190px minmax(0,1fr);gap:2rem;align-items:center;margin:2rem 0;padding:1.75rem 2rem;border-radius:22px;background:linear-gradient(135deg,#eef2ff 0%,#ffffff 48%,#fff7ed 100%);border:1px solid #c7d2fe;box-shadow:0 16px 40px rgba(15,23,42,.10);text-align:left}
.pp-ebook__cover{display:block;justify-self:center}
.pp-ebook__cover img{display:block;width:170px;height:auto;border-radius:8px 14px 14px 8px;box-shadow:0 2px 0 #cbd5e1,-6px 14px 30px rgba(15,23,42,.30);transform:rotate(-3deg);transition:transform .25s ease}
.pp-ebook:hover .pp-ebook__cover img{transform:rotate(0) scale(1.03)}
.pp-ebook__eyebrow{display:inline-block;padding:.3rem .75rem;border-radius:999px;background:#ea580c;color:#fff;font-size:.72rem;font-weight:800;letter-spacing:.04em;text-transform:uppercase}
.pp-ebook__title{margin:.6rem 0 .45rem;font-size:1.4rem;font-weight:900;color:#0f172a;line-height:1.25}
.pp-ebook__text{margin:0 0 .8rem;color:#334155;line-height:1.6;font-size:.98rem}
.pp-ebook__chips{list-style:none;margin:0 0 1.1rem;padding:0;display:flex;flex-wrap:wrap;gap:.45rem}
.pp-ebook__chips li{margin:0;padding:.3rem .7rem;border-radius:999px;background:#fff;border:1px solid #e2e8f0;font-size:.82rem;font-weight:700;color:#0f172a}
.pp-ebook__chips li::before{content:none}
.pp-ebook__cta{display:flex;flex-wrap:wrap;align-items:center;gap:.9rem}
.pp-ebook__btn{display:inline-flex;align-items:center;gap:.45rem;padding:.85rem 1.5rem;border-radius:12px;background:linear-gradient(135deg,#3347D6,#065E77);color:#fff!important;font-weight:900;font-size:1rem;text-decoration:none!important;box-shadow:0 10px 24px rgba(51,71,214,.28);transition:transform .2s ease,box-shadow .2s ease}
.pp-ebook__btn:hover,.pp-ebook__btn:focus-visible{transform:translateY(-2px);box-shadow:0 14px 30px rgba(51,71,214,.36)}
.pp-ebook__price{font-size:.88rem;color:#475569}
.pp-ebook__price strong{color:#0f172a;font-size:1.05rem}
.pp-ebook-wrap{max-width:1024px;margin:0 auto;padding:0 1rem}
html[data-theme="dark"] .pp-ebook{background:linear-gradient(135deg,#1e293b,#0f172a);border-color:#334155}
html[data-theme="dark"] .pp-ebook__title,html[data-theme="dark"] .pp-ebook__price strong{color:#f1f5f9}
html[data-theme="dark"] .pp-ebook__text,html[data-theme="dark"] .pp-ebook__price{color:#cbd5e1}
html[data-theme="dark"] .pp-ebook__chips li{background:#0f172a;border-color:#334155;color:#e2e8f0}
@media (max-width:760px){.pp-ebook{grid-template-columns:1fr;text-align:center;padding:1.5rem 1.2rem;gap:1.2rem}.pp-ebook__cover img{width:140px}.pp-ebook__chips,.pp-ebook__cta{justify-content:center}}
</style>`;

const card = (title, text) => `<section class="pp-ebook" aria-label="Ebook Préparation physique et prévention des blessures">
      <a class="pp-ebook__cover" href="${HREF}" tabindex="-1" aria-hidden="true"><img src="${COVER}" alt="" width="420" height="594" loading="lazy" decoding="async"></a>
      <div class="pp-ebook__body">
        <span class="pp-ebook__eyebrow">Nouveau · Ebook PDF · 187 pages</span>
        <h2 class="pp-ebook__title">${title}</h2>
        <p class="pp-ebook__text">${text}</p>
        <ul class="pp-ebook__chips"><li>22 modules en 5 niveaux</li><li>34 situations schématisées</li><li>200 questions de quiz</li><li>Examen final corrigé</li></ul>
        <div class="pp-ebook__cta"><a class="pp-ebook__btn" href="${HREF}">Découvrir le PDF →</a><span class="pp-ebook__price"><strong>75 DH</strong> · ou <a href="/ebooks.html#packs" style="color:inherit;font-weight:700;">Pack Football 170 DH</a></span></div>
      </div>
    </section>`;

const T_FOOT = 'Préparation physique et prévention des blessures en football';
const T_FUTSAL = 'Préparation physique et prévention des blessures en futsal';
const X_FOOT = "De zéro à la maîtrise : endurance, force, vitesse, tests de terrain et programmes de prévention (cheville, genou, ischio-jambiers) pour vos joueurs de football, avec des situations adaptées aux minimes.";
const X_FUTSAL = "Efforts courts et répétés, changements de direction, prévention des entorses et des blessures musculaires : une formation en 5 niveaux pour préparer vos joueurs de futsal, situations adaptées aux minimes.";

const PAGES = [
  // [fichier, mode, titre, texte]
  ['aps-football-eps-maroc.html', 'after-silo-ebook', T_FOOT, X_FOOT],
  ['ebook-football-performance.html', 'before-feedback', 'Le complément physique de Football Performance', "Les situations de jeu d'un côté, la préparation physique et la prévention des blessures de l'autre : une formation en 5 niveaux, des bases de la physiologie jusqu'à la préparation complète d'une équipe de minimes."],
  ['ebook-futsal-performance.html', 'before-feedback', 'Le complément physique de Futsal Performance', "Endurance intermittente, force, vitesse et prévention des blessures : une formation en 5 niveaux pour le football et le futsal, des bases de la physiologie jusqu'à la préparation complète d'une équipe de minimes."],
  ['article-football-eps.html', 'before-footer', T_FOOT, X_FOOT],
  ['reglement-football-lois-jeu-ifab-arbitrage-eps.html', 'before-footer', T_FOOT, X_FOOT],
  ['reglement-futsal-fifa-arbitrage-eps.html', 'before-footer', T_FUTSAL, X_FUTSAL],
  ['table-de-marque-futsal-football-eps.html', 'before-footer', 'Préparation physique et prévention des blessures : football et futsal', X_FUTSAL],
  ['feuille-de-match-futsal-pdf.html', 'before-footer', T_FUTSAL, X_FUTSAL],
  ['article-prevention-blessures-eps.html', 'before-footer', 'Aller plus loin : la prévention des blessures de zéro à la maîtrise', "Pourquoi on se blesse, les blessures fréquentes, les programmes qui marchent, la récupération et le retour au jeu : une formation complète en 5 niveaux pour le football et le futsal, sources citées."]
];

const M0 = '<!-- EBOOK_PREPA_CARD_START -->', M1 = '<!-- EBOOK_PREPA_CARD_END -->';
const stripBlock = h => h.replace(new RegExp('\\n?[ \\t]*' + M0 + '[\\s\\S]*?' + M1 + '\\n?', 'g'), '\n');
const putCss = h => {
  if (h.includes('<style id="ebook-prepa-card-css">')) return h.replace(/<style id="ebook-prepa-card-css">[\s\S]*?<\/style>/, CSS);
  const i = h.indexOf('</head>');
  return h.slice(0, i) + CSS + '\n' + h.slice(i);
};
const insertBefore = (h, needle, block) => { const i = h.indexOf(needle); if (i < 0) throw new Error('ancre introuvable: ' + needle); return h.slice(0, i) + block + '\n' + h.slice(i); };

for (const [f, mode, title, text] of PAGES) {
  let h = stripBlock(read(f));
  const c = card(title, text);
  if (mode === 'after-silo-ebook') {
    const a = '<!-- SILO_EBOOK_END -->';
    const i = h.indexOf(a); if (i < 0) throw new Error(f + ' : SILO_EBOOK_END absent');
    h = h.slice(0, i + a.length) + '\n    ' + M0 + '\n    ' + c + '\n' + M1 + h.slice(i + a.length);
  } else if (mode === 'before-feedback') {
    h = insertBefore(h, '    <section class="atlas-section peps-feedback-section"', '    ' + M0 + '\n    <section class="hb-section"><div class="hb-container">\n    ' + c + '\n    </div></section>\n    ' + M1);
  } else {
    const n = h.includes('<footer class="footer" id="profeps-unified-footer"') ? '<footer class="footer" id="profeps-unified-footer"' : '<footer';
    let i = h.indexOf(n); while (i > 0 && h[i - 1] === ' ') i--;
    h = h.slice(0, i) + M0 + '\n<div class="pp-ebook-wrap">\n    ' + c + '\n</div>\n' + M1 + '\n' + h.slice(i);
  }
  write(f, putCss(h));
  log.push('carte: ' + f);
}

// ---------- 2. Accueil : Pack Examen Pro → ce guide ----------
{
  const f = 'index.html';
  let h = read(f);
  const HOME_CARD = `<article class="peps-eb-card peps-carousel-item">
            <div class="peps-eb-media">
              <div class="peps-eb-cover">
                <img src="${COVER}" alt="Guide Préparation physique et prévention des blessures — 187 pages" width="184" height="244" loading="lazy" />
              </div>
            </div>
            <div class="peps-eb-body">
              <span class="peps-eb-kicker">Nouveau · Guide de formation · 187 pages</span>
              <h3 class="peps-eb-title">Préparation physique et prévention des blessures</h3>
              <p class="peps-eb-desc">De zéro à la maîtrise : 22 modules, 34 situations, quiz et examen corrigé (foot et futsal).</p>
              <div class="peps-eb-price"><strong>75 DH</strong></div>
              <a href="${HREF}" class="peps-eb-btn">Découvrir</a>
            </div>
          </article>`;
  const re = /<article class="peps-eb-card peps-carousel-item">(?:(?!<\/article>)[\s\S])*?(?:pack-examen-pro-covers\.png|ebooks-catalog\/preparation-physique-cover\.jpg)[\s\S]*?<\/article>/;
  if (!re.test(h)) throw new Error('index : carte cible introuvable');
  h = h.replace(re, HOME_CARD);
  h = h.replace('Voir les 14 ebooks →', 'Voir les 15 ebooks →');
  write(f, h);
  log.push('accueil: carte remplacée');
}

// ---------- 3. Catalogue ebooks.html ----------
{
  const f = 'ebooks.html';
  let h = read(f);
  // 3a. carte catalogue (après Futsal Performance)
  h = h.replace(new RegExp('\\n\\n[ \\t]*' + M0 + '[\\s\\S]*?' + M1), '');
  const CAT = `            ${M0}
            <article class="eb-v-card" data-category="performance">
              <div class="eb-v-cover">
                <img src="${COVER}" alt="Couverture Préparation physique et prévention des blessures (187 pages, 34 situations)" width="350" height="495" loading="lazy" />
              </div>
              <span class="eb-badge-rec" style="background:#1d4ed8;">Nouveau</span>
              <p class="eb-meta-line">187 pages · 22 modules · 34 situations</p>
              <h3 class="eb-card-title">Préparation physique &amp; prévention des blessures</h3>
              <p class="eb-card-desc">De zéro à la maîtrise (foot et futsal) : 5 niveaux, 200 quiz et examen final corrigé.</p>
              <div class="eb-card-foot">
                <div class="eb-price">75 DH <small>≈ 7 € / 11 $ CA</small></div>
                <a href="${HREF}" class="eb-cta-primary" style="background:#1d4ed8;">Découvrir →</a>
              </div>
            </article>
            ${M1}`;
  const ftA = h.indexOf('href="/ebook-futsal-performance.html" class="eb-cta-primary eb-cta-primary--ft"');
  if (ftA < 0) throw new Error('ebooks : carte futsal absente');
  const ftEnd = h.indexOf('</article>', ftA) + '</article>'.length;
  h = h.slice(0, ftEnd) + '\n\n' + CAT + h.slice(ftEnd);

  // 3b. schéma ItemList
  h = h.replace(/,\n            \{\n              "@type": "ListItem",\n              "position": 15,\n              "item": \{\n                "@type": "Book",\n                "name": "Préparation physique et prévention des blessures"[\s\S]*?\n              \}\n            \}(?=\n          \])/, '');
  if (!h.includes('"url": "https://profeps.ma' + HREF + '"')) {
    const anchor = '"url": "https://profeps.ma/ebooks.html#packs" }\n              }\n            }\n          ]';
    if (!h.includes(anchor)) throw new Error('ebooks : fin ItemList introuvable');
    const item = `"url": "https://profeps.ma/ebooks.html#packs" }
              }
            },
            {
              "@type": "ListItem",
              "position": 15,
              "item": {
                "@type": "Book",
                "name": "Préparation physique et prévention des blessures",
                "url": "https://profeps.ma${HREF}",
                "bookFormat": "https://schema.org/EBook",
                "numberOfPages": 187,
                "inLanguage": "fr",
                "author": { "@id": "https://profeps.ma/a-propos.html#author" },
                "description": "Guide de formation de zéro à la maîtrise (football et futsal) : 22 modules en 5 niveaux, 34 situations schématisées, 200 questions de quiz et examen final corrigé.",
                "offers": { "@type": "Offer", "price": "75", "priceCurrency": "MAD", "availability": "https://schema.org/InStock", "url": "https://profeps.ma${HREF}" }
              }
            }
          ]`;
    h = h.replace(anchor, item);
    h = h.replace('"numberOfItems": 13,', '"numberOfItems": 15,');
  }
  // 3c. sélecteur de commande
  const OPT = '<option value="Préparation physique et prévention des blessures (187 p.)|75 DH">Préparation physique &amp; prévention (187 p.) — 75 DH (≈ 7 € / 11 $ CA)</option>';
  h = h.replace(/\n[ ]*<option value="Préparation physique et prévention des blessures \(187 p\.\)\|57 DH">[^\n]*<\/option>/, '');
  if (!h.includes(OPT)) h = h.replace(/(<option value="Futsal Performance \(216 p\.\)\|57 DH">[^\n]*<\/option>)/, '$1\n                ' + OPT);
  // 3d. footer
  const FL = `<li><a href="${HREF}">Préparation physique &amp; prévention (75 DH)</a></li>`;
  h = h.split(`<li><a href="${HREF}">Préparation physique &amp; prévention (57 DH)</a></li>`).join(FL);
  if (!h.includes(FL)) h = h.replace('<li><a href="/ebook-futsal-performance.html">Futsal Performance (57 DH)</a></li>', '<li><a href="/ebook-futsal-performance.html">Futsal Performance (57 DH)</a></li>\n            ' + FL);
  // 3e. compteurs (15 → 16 PDF, 3 293 → 3 480 pages)
  h = h.split('15 PDF').join('16 PDF').split('3 293 pages').join('3 480 pages');
  write(f, h);
  log.push('catalogue: carte + schéma + commande + footer');
}

// validation JSON-LD
for (const f of ['ebooks.html', 'index.html', SLUG + '.html']) {
  const h = read(f);
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(m[1]);
}
console.log(log.join('\n'));
