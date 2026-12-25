/**
 * account-navbar-inject.mjs — wires the member space into every page (request 2026-12-25). Idempotent.
 *  1. Profile circle right after the dark-mode button in .peps-nav-right (static, so no layout shift).
 *  2. <script src="/assets/profeps-account.js" defer> before </body>.
 *  3. Removes the old inline "Add favorite button" script that called the missing ProfEPS.createFavoriteButton
 *     (console error on 38 pages); profeps-account.js now adds the favourites button to .article-meta.
 *  4. site.css cache tag -> SITE_CSS_V.
 *  5. Middleware slugs (connexion, mon-espace) and the AdSense no-ads list.
 *   node scripts/account-navbar-inject.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUB = path.join(ROOT, 'public');
const ACCOUNT_V = '2026122501';
const SITE_CSS_V = '2026122501';

const BTN = '<div class="peps-acct" id="pepsAccount"><!-- PEPS_ACCOUNT_BTN --><button type="button" class="peps-acct-btn" id="pepsAccountBtn" aria-haspopup="true" aria-expanded="false" aria-controls="pepsAccountMenu" aria-label="Mon compte ProfEPS" title="Mon compte"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"></circle><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"></path></svg></button></div>';
const SCRIPT = `<script src="/assets/profeps-account.js?v=${ACCOUNT_V}" defer></script><!-- PEPS_ACCOUNT_JS -->`;

const stats = { btn: 0, js: 0, fav: 0, css: 0, files: 0 };
for (const f of fs.readdirSync(PUB).filter((x) => x.endsWith('.html'))) {
  const file = path.join(PUB, f);
  const src = fs.readFileSync(file, 'utf8');
  let h = src;

  // 1. profile circle
  if (!h.includes('PEPS_ACCOUNT_BTN')) {
    const i = h.indexOf('id="atlasThemeToggle"');
    const nav = h.lastIndexOf('<div class="peps-nav-right">', i);
    if (i > 0 && nav > 0 && i - nav < 400) {
      const end = h.indexOf('</button>', i);
      if (end > 0) {
        h = h.slice(0, end + 9) + '\n        ' + BTN + h.slice(end + 9);
        stats.btn++;
      }
    }
  }
  // 2. account script (only pages with the site navbar)
  if (h.includes('PEPS_ACCOUNT_BTN')) {
    if (!h.includes('PEPS_ACCOUNT_JS')) {
      const b = h.lastIndexOf('</body>');
      if (b > 0) { h = h.slice(0, b) + '  ' + SCRIPT + '\n' + h.slice(b); stats.js++; }
    } else {
      h = h.replace(/profeps-account\.js\?v=\d+/, `profeps-account.js?v=${ACCOUNT_V}`);
    }
  }
  // 3. broken favourite block
  const before = h.length;
  h = h.replace(/[ \t]*(?:<!-- Supabase SDK -->\s*)?<script>\s*\/\/ Add favorite button to article hero[\s\S]*?<\/script>\r?\n?/g, '');
  if (h.length !== before) stats.fav++;
  // 4. site.css cache tag
  const h2 = h.replace(/\/assets\/site\.css\?v=\d+/g, `/assets/site.css?v=${SITE_CSS_V}`);
  if (h2 !== h) { stats.css++; h = h2; }

  if (h !== src) { fs.writeFileSync(file, h); stats.files++; }
}

// 5a. middleware slugs
const mwFile = path.join(ROOT, 'functions/_middleware.js');
let mw = fs.readFileSync(mwFile, 'utf8');
if (!mw.includes("'mon-espace'")) {
  const anchor = "  'feuilles-de-match-frmss-sport-scolaire-pdf',";
  if (!mw.includes(anchor)) throw new Error('middleware anchor missing');
  mw = mw.replace(anchor, () => `${anchor}\n  'connexion',\n  'mon-espace',`);
  fs.writeFileSync(mwFile, mw);
  console.log('middleware: +connexion, +mon-espace');
}
// 5b. no-ads list
const naFile = path.join(ROOT, 'scripts/adsense-no-ads-pages.cjs');
let na = fs.readFileSync(naFile, 'utf8');
if (!na.includes("'connexion.html'")) {
  na = na.replace(/('calculateur-note-eps-maroc\.html',)/, (m) => `${m}\n  'connexion.html',\n  'mon-espace.html',`);
  if (!na.includes("'connexion.html'")) throw new Error('no-ads anchor missing');
  fs.writeFileSync(naFile, na);
  console.log('no-ads list: +connexion.html, +mon-espace.html');
}
console.log(stats);
