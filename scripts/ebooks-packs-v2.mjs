// Packs ProfEPS v2 (idempotent) :
//  - Pack EPS : + Préparation physique (75 DH) → 14 PDF, 651 DH au lieu de 766 DH (115 DH économisés · −15 %)
//  - nouveau Pack Football : Football Performance + Futsal Performance + Préparation physique
//    = 189 DH → 170 DH (19 DH économisés · −10 %)
//  - ebooks.html : en-tête HTML aux couleurs du site (chiffres à jour), images des packs refaites
//    (assets/ebooks-catalog/pack-*-v2.jpg, hero-fan-v2.png), carte et commande Pack Football, schéma, FAQ.
import fs from 'node:fs';
import path from 'node:path';

const PUB = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..', 'public');
const read = f => fs.readFileSync(path.join(PUB, f), 'utf8').replace(/\r\n/g, '\n');
const write = (f, s) => fs.writeFileSync(path.join(PUB, f), s);
const PREPA = '/ebook-preparation-physique-prevention-blessures.html';
const log = [];

// ---------- 1. Pack EPS : nouveaux chiffres partout ----------
const EPS_FILES = ['collection-tout-pour-enseigner-eps.html', 'ebook-allure-juste.html', 'ebook-futsal-performance.html', 'ebook.html', 'ebooks.html', 'pack-examen-professionnel-2026.html'];
for (const f of EPS_FILES) {
  let h = read(f);
  const before = h;
  h = h.replace(/\b585 DH/g, '651 DH').replace(/585%20DH/g, '651%20DH').replace(/"585"/g, '"651"').replace(/'585 DH'/g, "'651 DH'")
    .replace(/\b691 DH/g, '766 DH').replace(/691%20DH/g, '766%20DH')
    .replace(/106 DH économisés/g, '115 DH économisés').replace(/−106 DH/g, '−115 DH')
    .replace(/\b13 PDF/g, '14 PDF').replace(/13%20PDF/g, '14%20PDF')
    .replace(/≈ 56 € \/ 84 \$ CA/g, '≈ 62 € / 94 $ CA')
    .replace(/\(2 800 pages\)/g, '(2 987 pages)')
    // contenu du pack
    .replace(/Allure Juste(?: \(57 DH\))? \+ 6 (?:guides )?Performance(?: dont Futsal)?(?: \(342 DH\))?/g, (m, off, str) => str.startsWith(' + Préparation', off + m.length) ? m : m + (m.includes('342') ? ' + Préparation physique (75 DH)' : ' + Préparation physique'))
    .replace(/(L(?:\\'|')Allure Juste \+ 6 Performance)(?! \+ Préparation)/g, '$1 + Préparation physique')
    .replace(/(L%27Allure%20Juste%20%2B%206%20guides%20Performance%20dont%20Futsal)(?!%20%2B%20Pr)/g, '$1%20%2B%20Pr%C3%A9paration%20physique');
  if (h !== before) { write(f, h); log.push('Pack EPS : ' + f); }
}

// ---------- 2. ebooks.html ----------
{
  const f = 'ebooks.html';
  let h = read(f);

  // 2a. CSS
  const CSS = `<style id="eb-v2-css">
.eb-hero2{position:relative;overflow:hidden;background:linear-gradient(135deg,#2434A8 0%,#3347D6 45%,#065E77 100%);color:#fff;padding:3.25rem 0 3rem}
.eb-hero2::before{content:"";position:absolute;right:-12%;top:-30%;width:70%;height:160%;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.16),rgba(255,255,255,0) 62%);pointer-events:none}
.eb-hero2::after{content:"";position:absolute;left:0;right:0;top:0;height:6px;background:linear-gradient(90deg,#FFB300,#f97316)}
.eb-hero2__grid{position:relative;display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:2rem;align-items:center}
.eb-hero2__kicker{margin:0 0 .8rem;font-size:.8rem;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:#FFD166}
.eb-hero2__title{margin:0 0 1rem;font-size:clamp(2rem,4.2vw,3.35rem);line-height:1.06;font-weight:900;letter-spacing:-.02em;color:#fff}
.eb-hero2__title span{color:#FFB300}
.eb-hero2__lead{margin:0 0 1.4rem;max-width:60ch;font-size:1.06rem;line-height:1.6;color:#e0e7ff}
.eb-hero2__stats{display:flex;flex-wrap:wrap;gap:.6rem;margin:0 0 1.5rem;padding:0;list-style:none}
.eb-hero2__stats li{margin:0;padding:.65rem .95rem;border-radius:14px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.22);min-width:7.2rem}
.eb-hero2__stats li::before{content:none}
.eb-hero2__stats strong{display:block;font-size:1.6rem;font-weight:900;line-height:1.1;color:#fff}
.eb-hero2__stats span{font-size:.72rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#c7d2fe}
.eb-hero2__cta{display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.9rem}
.eb-hero2__btn{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:.8rem 1.4rem;border-radius:12px;background:#FFB300;color:#111827!important;font-weight:900;text-decoration:none!important;box-shadow:0 12px 28px rgba(0,0,0,.22);transition:transform .2s ease}
.eb-hero2__btn:hover{transform:translateY(-2px)}
.eb-hero2__btn--ghost{background:transparent;color:#fff!important;border:2px solid rgba(255,255,255,.75);box-shadow:none}
.eb-hero2__note{margin:0;font-size:.86rem;color:#c7d2fe}
.eb-hero2__art{position:relative;text-align:center}
.eb-hero2__art img{display:block;width:100%;max-width:680px;height:auto;margin:0 auto;filter:drop-shadow(0 26px 36px rgba(4,10,40,.45))}
.eb-hero2__tag{display:inline-flex;gap:.4rem;align-items:center;margin-top:.4rem;padding:.55rem 1rem;border-radius:999px;background:#fff;color:#2434A8!important;font-weight:800;font-size:.9rem;text-decoration:none!important;box-shadow:0 10px 24px rgba(0,0,0,.2)}
.eb-hero2__tag b{background:#ea580c;color:#fff;border-radius:999px;padding:.1rem .5rem;font-size:.72rem;letter-spacing:.05em;text-transform:uppercase}
@media (max-width:600px){.eb-hero2__stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:900px){.eb-hero2{padding:2.25rem 0}.eb-hero2__grid{grid-template-columns:1fr}.eb-hero2__art{order:-1}.eb-hero2__art img{max-width:460px}}
.eb-packs-grid{grid-template-columns:repeat(4,minmax(0,1fr))}
@media (max-width:1240px){.eb-packs-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:680px){.eb-packs-grid{grid-template-columns:1fr}}
.eb-pack-art{padding:0;background:#2434A8;border-bottom:0}
.eb-pack-art img{object-fit:cover}
.eb-order-packs-grid{grid-template-columns:repeat(4,minmax(0,1fr))}
@media (max-width:980px){.eb-order-packs-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:560px){.eb-order-packs-grid{grid-template-columns:1fr}}
</style>`;
  if (h.includes('<style id="eb-v2-css">')) h = h.replace(/<style id="eb-v2-css">[\s\S]*?<\/style>/, CSS);
  else { const i = h.indexOf('</head>'); h = h.slice(0, i) + CSS + '\n' + h.slice(i); }

  // 2b. en-tête HTML
  const HERO = `<!-- EB_HERO_V2_START -->
    <header class="eb-hero2" id="eb-hero">
      <div class="eb-wrap eb-hero2__grid">
        <div>
          <p class="eb-hero2__kicker">Bibliothèque ProfEPS · 16 ebooks PDF</p>
          <h1 class="eb-hero2__title">Enseignez et entraînez avec des séances <span>prêtes à l'emploi</span></h1>
          <p class="eb-hero2__lead">Le Grand Guide EPS, la Collection, les guides Performance, la Préparation physique, L'Allure Juste et l'Examen Pro : choisissez un ebook ou économisez avec l'un des 4 packs.</p>
          <ul class="eb-hero2__stats">
            <li><strong>16</strong><span>PDF</span></li>
            <li><strong>3 480</strong><span>pages</span></li>
            <li><strong>+1 000</strong><span>situations</span></li>
            <li><strong>1 360</strong><span>QCM corrigés</span></li>
          </ul>
          <div class="eb-hero2__cta">
            <a href="#packs" class="eb-hero2__btn">Voir les 4 packs · jusqu'à −19 %</a>
            <a href="#catalogue" class="eb-hero2__btn eb-hero2__btn--ghost">Choisir mon ebook</a>
          </div>
          <p class="eb-hero2__note">Paiement unique · Aucun compte requis · PDF envoyé après paiement</p>
        </div>
        <div class="eb-hero2__art">
          <img src="/assets/ebooks-catalog/hero-fan-v2.png" alt="Les ebooks ProfEPS : Le Grand Guide EPS, la Collection, L'Allure Juste, les guides Performance et Préparation physique" width="780" height="460" loading="eager" fetchpriority="high" />
          <a class="eb-hero2__tag" href="${PREPA}"><b>Nouveau</b> Préparation physique &amp; prévention · 75 DH</a>
        </div>
      </div>
    </header>
    <!-- EB_HERO_V2_END -->`;
  if (h.includes('<!-- EB_HERO_V2_START -->')) h = h.replace(/<!-- EB_HERO_V2_START -->[\s\S]*?<!-- EB_HERO_V2_END -->/, HERO);
  else {
    const re = /<header class="eb-hero-banner-wrap">[\s\S]*?<\/header>/;
    if (!re.test(h)) throw new Error('ebooks : en-tête introuvable');
    h = h.replace(re, HERO);
  }
  h = h.replace(/<meta property="og:image" content="[^"]*" \/>/, '<meta property="og:image" content="https://profeps.ma/assets/ebooks-catalog/og-ebooks-v2.jpg" />')
       .replace(/<meta name="twitter:image" content="[^"]*" \/>/, '<meta name="twitter:image" content="https://profeps.ma/assets/ebooks-catalog/og-ebooks-v2.jpg" />');

  // 2c. images des packs
  h = h.replace(/\/assets\/ebooks-catalog\/pack-examen-pro-covers\.png" alt="[^"]*" width="\d+" height="\d+"/, '/assets/ebooks-catalog/pack-examen-pro-v2.jpg" alt="Pack Examen Pro : Guide de l\'examen professionnel (24 leçons) et 1360 QCM corrigés" width="1280" height="800"')
       .replace(/\/assets\/ebooks-catalog\/pack-performance-covers\.png" alt="[^"]*" width="\d+" height="\d+"/, '/assets/ebooks-catalog/pack-performance-v2.jpg" alt="Pack Performance : les 6 guides Athlétisme, Handball, Basket-ball, Football, Volley-ball et Futsal" width="1280" height="800"')
       .replace(/\/assets\/ebooks-catalog\/pack-eps-covers\.png" alt="[^"]*" width="\d+" height="\d+"/, '/assets/ebooks-catalog/pack-eps-v2.jpg" alt="Pack EPS : 14 PDF pour enseigner et entraîner" width="1280" height="800"');

  // 2d. carte Pack Football (après Pack Performance)
  const WA_FOOT = 'https://wa.me/212708247714?text=' + encodeURIComponent('Bonjour ProfEPS.ma, je souhaite commander le Pack Football (Football Performance + Futsal Performance + Préparation physique) au prix de 170 DH.');
  const FOOT_CARD = `<!-- PACK_FOOT_START -->
          <article class="eb-pack-card">
            <div class="eb-pack-art">
              <img src="/assets/ebooks-catalog/pack-football-v2.jpg" alt="Pack Football : Football Performance, Futsal Performance et Préparation physique" width="1280" height="800" loading="lazy" />
            </div>
            <div class="eb-pack-body">
              <span class="eb-pack-badge" style="background:#1d4ed8;">Nouveau · Pack · 3 guides</span>
              <h3 class="eb-pack-title">Pack Football</h3>
              <ul class="eb-pack-list">
                <li>Football Performance (57 DH) + Futsal Performance (57 DH)</li>
                <li><a href="${PREPA}" class="eb-link-muted">Préparation physique &amp; prévention des blessures</a> (75 DH)</li>
                <li>625 pages · 234 situations, préparation et prévention</li>
              </ul>
              <div class="eb-pack-pricing">
                <div class="eb-pack-price-row">
                  <span class="eb-pack-price-now">170 DH</span>
                  <span class="eb-pack-price-old">189 DH</span>
                </div>
                <span class="eb-pack-save">19 DH économisés · −10 %</span>
                <span class="eb-pack-equiv">≈ 16 € / 24 $ CA</span>
                <a href="${WA_FOOT}" target="_blank" rel="noopener noreferrer" class="eb-cta-primary eb-cta-primary--pack" style="width:100%;margin-top:0.9rem;">Commander sur WhatsApp · 170 DH</a>
                <p class="eb-pack-note">PDF envoyé après paiement</p>
              </div>
            </div>
          </article>
          <!-- PACK_FOOT_END -->`;
  h = h.replace(/<!-- PACK_FOOT_START -->[\s\S]*?<!-- PACK_FOOT_END -->\n\n[ \t]*/, '');
  {
    const a = h.indexOf('<!-- Pack 3 : Pack EPS');
    if (a < 0) throw new Error('ebooks : Pack 3 introuvable');
    h = h.slice(0, a) + FOOT_CARD.replace('<!-- PACK_FOOT_START -->', '<!-- PACK_FOOT_START -->') + '\n\n          ' + h.slice(a);
  }

  // 2e. carte de commande Pack Football
  const FOOT_CHOICE = `<!-- PACK_FOOT_CHOICE_START -->
            <div class="eb-choice-card">
              <span class="eb-pack-badge" style="background:#1d4ed8;">3 guides football</span>
              <strong style="font-family:'Plus Jakarta Sans',sans-serif;font-size:1.08rem;">Pack Football · 170 DH</strong>
              <span class="eb-choice-sub"><s>189 DH</s> · 19 DH économisés · −10 % · ≈ 16 € / 24 $ CA</span>
              <a href="${WA_FOOT}" target="_blank" rel="noopener noreferrer" class="eb-cta-primary eb-cta-primary--pack" style="margin-top:0.5rem;">WhatsApp · 170 DH</a>
            </div>
            <!-- PACK_FOOT_CHOICE_END -->`;
  h = h.replace(/\n?[ \t]*<!-- PACK_FOOT_CHOICE_START -->[\s\S]*?<!-- PACK_FOOT_CHOICE_END -->/, '');
  {
    const a = h.indexOf('<div class="eb-choice-card eb-choice-card--featured">');
    if (a < 0) throw new Error('ebooks : carte commande Pack EPS introuvable');
    h = h.slice(0, a) + FOOT_CHOICE + '\n            ' + h.slice(a);
  }
  h = h.replace('<span class="eb-pack-badge eb-pack-badge--gold">Meilleure valeur · 13 PDF</span>', '<span class="eb-pack-badge eb-pack-badge--gold">Meilleure valeur · 14 PDF</span>');

  // 2f. schéma ItemList : Pack Football
  if (!h.includes('"name": "Pack Football')) {
    const anchor = '\n          ]\n        }\n      },\n      {\n        "@type": "BreadcrumbList"';
    if (!h.includes(anchor)) throw new Error('ebooks : fin ItemList introuvable');
    h = h.replace(anchor, `,
            {
              "@type": "ListItem",
              "position": 16,
              "item": {
                "@type": "Product",
                "name": "Pack Football (Football Performance + Futsal Performance + Préparation physique)",
                "url": "https://profeps.ma/ebooks.html#packs",
                "description": "3 PDF (625 pages) : Football Performance (57 DH), Futsal Performance (57 DH) et Préparation physique et prévention des blessures (75 DH). 170 DH au lieu de 189 DH (19 DH économisés, −10 %).",
                "offers": { "@type": "Offer", "price": "170", "priceCurrency": "MAD", "availability": "https://schema.org/InStock", "url": "https://profeps.ma/ebooks.html#packs" }
              }
            }` + anchor);
  }
  h = h.replace(/"numberOfItems": \d+,/, '"numberOfItems": 16,');

  // 2g. FAQ, titres, compteurs, footer
  h = h.replace(/Les 3 Packs ProfEPS/g, 'Les 4 Packs ProfEPS').replace(/les 3 packs/g, 'les 4 packs').replace(/Quels sont les 3 packs/g, 'Quels sont les 4 packs');
  const FOOT_FAQ_TXT = 'Le Pack Football (Football Performance, Futsal Performance et Préparation physique, 625 pages) est à 170 DH au lieu de 189 DH (19 DH économisés, −10 %). ';
  if (!h.includes(FOOT_FAQ_TXT)) h = h.replace('Le Pack EPS (14 PDF, tout sauf l\'Examen Pro)', FOOT_FAQ_TXT + 'Le Pack EPS (14 PDF, tout sauf l\'Examen Pro)');
  const FOOT_FAQ_HTML = '<strong>Pack Football</strong> (Football Performance + Futsal Performance + Préparation physique, 625 p.) : <strong>170 DH</strong> au lieu de 189 DH (19 DH économisés · −10 %).<br />\n              ';
  if (!h.includes('<strong>Pack Football</strong> (Football')) h = h.replace('<strong>Pack EPS</strong> (14 PDF', FOOT_FAQ_HTML + '<strong>Pack EPS</strong> (14 PDF');
  h = h.replace('57 DH chacun · environ 220 pages · 100 situations', '57 DH le guide · 75 DH la Préparation physique · environ 200 pages');
  h = h.replace('Guides Performance (6)</button>', 'Guides Performance (7)</button>');
  h = h.replace(/\+970 situations/g, '+1 000 situations');
  const FL = '<li><a href="/ebooks.html#packs">Pack Football (3 PDF · 170 DH)</a></li>';
  if (!h.includes(FL)) h = h.replace('<li><a href="/ebooks.html#packs">Pack Performance (6 PDF · 277 DH)</a></li>', '<li><a href="/ebooks.html#packs">Pack Performance (6 PDF · 277 DH)</a></li>\n            ' + FL);
  write(f, h);
  log.push('ebooks.html : en-tête, images, Pack Football, schéma, FAQ');
}

// validation JSON-LD
for (const f of EPS_FILES) {
  const h = read(f);
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(m[1]);
}
console.log(log.join('\n'));
