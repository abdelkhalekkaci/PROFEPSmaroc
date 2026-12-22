// Remplace les anciens calculateurs (trop chargés) des silos longueur / hauteur / haies
// par une carte de mise en avant vers les nouveaux outils dédiés. Idempotent.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PUB = path.join(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), 'public');

const TOOLS = {
  longueur: { href: 'calculateur-marque-elan-saut-longueur-triple-saut.html', ico: '📏', name: 'Saut en longueur & triple saut' },
  hauteur: { href: 'calculateur-course-elan-j-fosbury-saut-hauteur.html', ico: '↪️', name: 'Saut en hauteur Fosbury' },
  haies: { href: 'calculateur-haies-indice-perte-intervalle.html', ico: '⏱️', name: 'Course de haies' },
};

const SILOS = [
  {
    file: 'aps-saut-longueur-triple-saut-eps-maroc.html', id: 'volet-calculateur-sauts', cls: 'volet-panel', tool: 'longueur',
    guard: ['window.updateSautsCalculator = function() {', 'calcTaille'],
    title: 'Marque d\'élan et marques du triple saut en 2 clics',
    pitch: 'La taille de l\'élève et le nombre de foulées suffisent : l\'outil vous dit où poser la marque de départ, en mètres et en pieds, et trace les marques des 3 bonds du triple saut sur un schéma imprimable.',
    demo: ['Élève de 1,70 m · 12 foulées', '22,64 m', 'soit environ 84 pieds depuis la planche'],
    feats: [['📏', 'Marque d\'élan', 'en mètres et en pieds'], ['🦘', 'Triple saut', 'marques 35 / 30 / 35 %'], ['🖨️', 'Fiche', 'tableau pour toute la classe']],
    ctas: [['#marque-elan', 'Calculer la marque d\'élan'], ['#triple-saut', 'Marques du triple saut']],
  },
  {
    file: 'aps-saut-hauteur-fosbury-eps-maroc.html', id: 'volet-calculateur-hauteur', cls: 'volet-panel', tool: 'hauteur',
    guard: ['window.updateHauteurCalculator = function() {', 'hjPiedAppel'],
    title: 'Course d\'élan en J et départage des ex aequo, sans calcul',
    pitch: 'Choisissez le pied d\'appel et la taille : l\'outil place la marque de départ, le début du virage et le point d\'appel sur un schéma vu de dessus. Il départage aussi deux élèves à égalité selon la règle officielle.',
    demo: ['Appel pied gauche · 1,70 m', 'Départ à droite', '3,65 m du poteau · 10,88 m de recul'],
    feats: [['↪️', 'Course en J', 'marque, virage, appel'], ['⚖️', 'Départage', 'O, XO, XXO et échecs'], ['🖨️', 'Fiche', 'schéma imprimable']],
    ctas: [['#course-en-j', 'Tracer la course en J'], ['#departage', 'Départager deux ex aequo']],
  },
  {
    file: 'aps-course-haies-eps-maroc.html', id: 'volet-calculateur-haies', cls: 'silo-section', tool: 'haies',
    guard: ['window.computeHaiesCalculator = function() {', 'calcHGrade'],
    title: 'Temps perdu aux haies et intervalle idéal, en 2 chronos',
    pitch: 'Entrez le chrono sur le plat et le chrono avec haies : l\'outil vous dit combien de temps l\'élève perd et quoi corriger. La taille suffit ensuite pour choisir le couloir d\'intervalle et tracer les zones d\'appel et de reprise.',
    demo: ['8,20 s sur le plat · 9,35 s avec haies', '+1,15 s', 'soit 0,29 s perdue par haie'],
    feats: [['⏱️', 'Temps perdu', 'diagnostic clair'], ['📐', 'Intervalle', 'couloir 6,50 à 8,00 m'], ['🎓', 'Note EPS', 'estimation facultative']],
    ctas: [['#temps-perdu', 'Mesurer le temps perdu'], ['#intervalle', 'Trouver l\'intervalle']],
  },
];

const CSS = `<style id="athle-tool-promo-css">
.atp{position:relative;overflow:hidden;border-radius:22px;background:linear-gradient(135deg,#2434A8 0%,#3347D6 45%,#065E77 100%);color:#fff;padding:1.8rem 1.6rem;box-shadow:0 22px 50px -24px rgba(36,52,168,.55)}
.atp::after{content:"";position:absolute;left:0;right:0;top:0;height:5px;background:linear-gradient(90deg,#FFB300,#f97316)}
.atp__grid{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,.9fr);gap:1.6rem;align-items:center}
.atp__tag{display:inline-block;font-size:.74rem;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#111827;background:#FFB300;border-radius:999px;padding:.3rem .75rem}
.atp h2{margin:.7rem 0 .55rem!important;font-size:clamp(1.35rem,2.6vw,1.9rem)!important;line-height:1.2!important;font-weight:900!important;color:#fff!important;border:0!important;padding:0!important;background:none!important}
.atp h2::before,.atp h2::after{content:none!important}
.atp p{margin:0;color:#e0e7ff;line-height:1.6;font-size:1rem}
.atp__feats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.55rem;margin:1.1rem 0 1.2rem}
.atp__feats div{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.22);border-radius:14px;padding:.65rem .7rem;font-size:.82rem;color:#e0e7ff;line-height:1.35}
.atp__feats b{display:block;color:#fff;font-size:.92rem}
.atp__ctas{display:flex;flex-wrap:wrap;gap:.6rem}
.atp__ctas a{display:inline-flex;align-items:center;gap:.4rem;border-radius:12px;padding:.75rem 1.1rem;font-weight:800;font-size:.92rem;text-decoration:none!important;background:#fff;color:#2434A8!important}
.atp__ctas a:first-child{background:#FFB300;color:#111827!important}
.atp__demo{background:#fff;border-radius:18px;padding:1.1rem 1.2rem;color:#0f172a;box-shadow:0 18px 40px -20px rgba(15,23,42,.6)}
.atp__demo small{display:block;font-size:.72rem;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#065E77}
.atp__demo em{display:block;font-style:normal;color:#475569;font-size:.86rem;margin:.35rem 0 .1rem}
.atp__demo strong{display:block;font-size:2.1rem;font-weight:900;color:#2434A8;line-height:1.1}
.atp__demo span{display:block;color:#334155;font-size:.88rem;margin-top:.2rem}
.atp__demo a{display:block;margin-top:.9rem;text-align:center;border-radius:10px;padding:.6rem;background:#eef2ff;color:#2434A8!important;font-weight:800;text-decoration:none!important;font-size:.88rem}
.atp__more{margin-top:1.1rem;padding-top:1rem;border-top:1px solid rgba(255,255,255,.2);display:flex;flex-wrap:wrap;gap:.5rem;align-items:center;font-size:.85rem;color:#c7d2fe}
.atp__more a{color:#fff!important;font-weight:700;text-decoration:none!important;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.25);border-radius:999px;padding:.3rem .75rem}
@media (max-width:820px){.atp__grid{grid-template-columns:1fr}.atp__feats{grid-template-columns:1fr}}
</style>`;

function findSection(s, id) {
  const i = s.indexOf(`<section id="${id}"`);
  if (i < 0) throw new Error('section absente : ' + id);
  const re = /<section\b|<\/section>/g; re.lastIndex = i; let d = 0, m;
  while ((m = re.exec(s))) { if (m[0] === '</section>') { if (--d === 0) return [i, m.index + 10]; } else d++; }
  throw new Error('section non fermée : ' + id);
}

for (const S of SILOS) {
  const fp = path.join(PUB, S.file);
  let s = fs.readFileSync(fp, 'utf8').replace(/\r\n/g, '\n');
  const T = TOOLS[S.tool];
  const others = Object.entries(TOOLS).filter(([k]) => k !== S.tool).map(([, o]) => `<a href="/${o.href}">${o.ico} ${o.name}</a>`).join('');
  const section = `<section id="${S.id}" class="${S.cls}" aria-label="Outil gratuit : ${T.name}">
            <!-- ATHLE_TOOL_PROMO_START -->
            <div class="atp">
              <div class="atp__grid">
                <div>
                  <span class="atp__tag">Nouveau · Outil gratuit</span>
                  <h2>${S.title}</h2>
                  <p>${S.pitch}</p>
                  <div class="atp__feats">${S.feats.map(([i, b, d]) => `<div>${i} <b>${b}</b>${d}</div>`).join('')}</div>
                  <div class="atp__ctas">${S.ctas.map(([h, l]) => `<a href="/${T.href}${h}">${l} →</a>`).join('')}</div>
                </div>
                <div class="atp__demo" aria-hidden="true">
                  <small>Exemple de réponse</small>
                  <em>${S.demo[0]}</em>
                  <strong>${S.demo[1]}</strong>
                  <span>${S.demo[2]}</span>
                  <a href="/${T.href}" tabindex="-1">Ouvrir l'outil · FR / EN</a>
                </div>
              </div>
              <div class="atp__more">Autres outils d'athlétisme : ${others}</div>
            </div>
            <!-- ATHLE_TOOL_PROMO_END -->
        </section>`;
  const [a, b] = findSection(s, S.id);
  s = s.slice(0, a) + section + s.slice(b);
  // CSS (au premier </head>)
  s = s.replace(/<style id="athle-tool-promo-css">[\s\S]*?<\/style>\n?/, '');
  const h = s.indexOf('</head>');
  s = s.slice(0, h) + CSS + '\n' + s.slice(h);
  // garde-fou : l'ancienne fonction ne doit plus planter sans ses champs
  const [sig, el] = S.guard;
  const guardLine = `\n            if (!document.getElementById("${el}")) return;`;
  if (!s.includes(sig)) throw new Error('fonction absente : ' + sig);
  if (!s.includes(sig + guardLine)) s = s.replace(sig, sig + guardLine);
  fs.writeFileSync(fp, s);
  console.log(S.file, 'OK');
}
