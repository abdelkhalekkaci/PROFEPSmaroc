// Maillage des 3 outils athlétisme : middleware (slugs), sitemap, hub outils, accueil. Idempotent.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUB = path.join(ROOT, 'public');
const rd = (p) => fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n');

const TOOLS = [
  { slug: 'calculateur-marque-elan-saut-longueur-triple-saut', ico: '📏', tag: 'Saut en longueur', title: 'Marque d\'élan & triple saut', desc: 'Taille + foulées → distance de la marque, en mètres et en pieds. Marques des 3 bonds.' },
  { slug: 'calculateur-course-elan-j-fosbury-saut-hauteur', ico: '↪️', tag: 'Saut en hauteur', title: 'Course en J & départage', desc: 'Pied d\'appel + taille → marque de départ, virage, appel. Départage des ex aequo.' },
  { slug: 'calculateur-haies-indice-perte-intervalle', ico: '⏱️', tag: 'Course de haies', title: 'Temps perdu & intervalle', desc: '2 chronos → temps perdu par haie et conseil. Taille → couloir et zones d\'appel.' },
];

// 1. middleware : slugs valides
{
  const fp = path.join(ROOT, 'functions/_middleware.js');
  let s = rd(fp);
  const anchor = "  'calculateur-asr-reserve-vitesse',\n";
  if (!s.includes(anchor)) throw new Error('ancre middleware');
  for (const t of [...TOOLS].reverse()) if (!s.includes(`'${t.slug}'`)) s = s.replace(anchor, anchor + `  '${t.slug}',\n`);
  fs.writeFileSync(fp, s);
}

// 2. sitemap
{
  const fp = path.join(PUB, 'sitemap.xml');
  let s = rd(fp);
  const add = TOOLS.filter((t) => !s.includes(`/${t.slug}.html<`)).map((t) => `  <url>\n    <loc>https://profeps.ma/${t.slug}.html</loc>\n    <lastmod>2026-12-22</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.9</priority>\n  </url>\n`).join('');
  if (add) s = s.replace('</urlset>', add + '</urlset>');
  fs.writeFileSync(fp, s);
}

// 3. bloc commun (hub + accueil)
const CSS = `<style id="athle-tools-strip-css">
.ats{position:relative;overflow:hidden;border-radius:22px;background:linear-gradient(135deg,#2434A8 0%,#3347D6 45%,#065E77 100%);color:#fff;padding:1.6rem 1.5rem 1.5rem}
.ats::after{content:"";position:absolute;left:0;right:0;top:0;height:5px;background:linear-gradient(90deg,#FFB300,#f97316)}
.ats__head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:.6rem;margin-bottom:1rem}
.ats__tag{display:inline-block;font-size:.72rem;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#111827;background:#FFB300;border-radius:999px;padding:.28rem .7rem}
.ats__title{margin:.55rem 0 0!important;font-size:clamp(1.2rem,2.4vw,1.6rem)!important;font-weight:900!important;color:#fff!important;line-height:1.2!important}
.ats__sub{margin:.3rem 0 0;color:#e0e7ff;font-size:.95rem}
.ats__grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.8rem}
.ats__card{display:flex;flex-direction:column;gap:.35rem;background:#fff;border-radius:16px;padding:1rem 1.05rem;text-decoration:none!important;color:#0f172a!important;box-shadow:0 14px 30px -18px rgba(15,23,42,.6);transition:transform .15s ease}
.ats__card:hover{transform:translateY(-3px)}
.ats__card small{font-size:.72rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#065E77}
.ats__card strong{font-size:1.05rem;font-weight:900;color:#2434A8}
.ats__card span{font-size:.86rem;color:#475569;line-height:1.45}
.ats__card em{margin-top:auto;padding-top:.4rem;font-style:normal;font-weight:800;font-size:.86rem;color:#c2410c}
@media (max-width:820px){.ats__grid{grid-template-columns:1fr}}
</style>`;
const block = (H) => `<div class="ats">
          <div class="ats__head">
            <div>
              <span class="ats__tag">Nouveau · Athlétisme</span>
              <${H} class="ats__title">3 outils d'athlétisme simples pour le terrain</${H}>
              <p class="ats__sub">Deux réglages, une réponse claire, un schéma à imprimer. En français et en anglais.</p>
            </div>
          </div>
          <div class="ats__grid">
${TOOLS.map((t) => `            <a class="ats__card" href="/${t.slug}.html"><small>${t.ico} ${t.tag}</small><strong>${t.title}</strong><span>${t.desc}</span><em>Ouvrir l'outil →</em></a>`).join('\n')}
          </div>
        </div>`;

function inject(file, M, html, anchor, where) {
  const fp = path.join(PUB, file);
  let s = rd(fp);
  s = s.replace(new RegExp(`\\n[ \\t]*<!-- ${M}_START -->[\\s\\S]*?<!-- ${M}_END -->`), '');
  s = s.replace(/<style id="athle-tools-strip-css">[\s\S]*?<\/style>\n?/, '');
  const h = s.indexOf('</head>');
  s = s.slice(0, h) + CSS + '\n' + s.slice(h);
  const i = s.indexOf(anchor);
  if (i < 0) throw new Error('ancre absente dans ' + file);
  const pos = where === 'before' ? s.lastIndexOf('\n', i) : i + anchor.length;
  s = s.slice(0, pos) + `\n    <!-- ${M}_START -->\n    ${html}\n    <!-- ${M}_END -->` + s.slice(pos);
  fs.writeFileSync(fp, s);
  console.log(file, 'OK');
}

inject('hub-outils-sport-performance.html', 'HUB_ATHLE_TOOLS', `<section aria-label="Outils d'athlétisme">\n        ${block('h2')}\n    </section>`, '<!-- ═══ LES 2 CALCULATEURS VEDETTES EN EPS', 'before');
inject('index.html', 'HOME_ATHLE_TOOLS', `<div style="margin-top:1.4rem">\n        ${block('h3')}\n    </div>`, 'data-dot-idx="3" aria-label="Outil 4"></button>\n        </div>', 'after');
