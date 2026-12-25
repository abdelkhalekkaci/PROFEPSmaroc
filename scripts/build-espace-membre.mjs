/**
 * build-espace-membre.mjs — member space pages (request 2026-12-25): connexion.html and mon-espace.html.
 * Built from the article template (same head scripts, navbar and footer), without ads, noindex.
 * Page logic: public/assets/profeps-espace.js + .css. Navbar circle: public/assets/profeps-account.js
 * (wired on every page by scripts/account-navbar-inject.mjs). Firebase: public/assets/profeps-auth.js.
 * Re-runnable: overwrites both pages. Run account-navbar-inject.mjs afterwards.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUB = path.join(ROOT, 'public');
const TEMPLATE = path.join(PUB, 'article-competition-scolaire.html');
const V = '2026122502';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const GOOGLE_SVG = '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2c-2 1.5-4.5 2.4-7.2 2.4-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';

const STATUTS = ['Enseignant(e) titulaire', 'Enseignant(e) cadre AREF', 'Stagiaire CRMEF', 'Candidat(e) au concours', 'Étudiant(e) (STAPS, ENS, licence)', 'Inspecteur / formateur', 'Autre'];
const opt = (arr, ph) => `<option value="">${ph}</option>` + arr.map((x) => `<option>${esc(x)}</option>`).join('');

const MAIN_CONNEXION = `
<main id="main-content" class="esp-main">
  <div class="esp-wrap">
    <div class="esp-auth" id="pepsAuth">
      <section class="esp-auth-side" aria-labelledby="espSideTitle">
        <h1 id="espSideTitle">Votre espace ProfEPS gratuit</h1>
        <p>Un compte pour retrouver votre travail sur tous vos appareils : téléphone, ordinateur de l’établissement ou tablette.</p>
        <ul>
          <li><span aria-hidden="true">👥</span><div><b>Mes classes</b><small>Importez vos listes Massar (Excel ou CSV) et gardez vos classes de l’année.</small></div></li>
          <li><span aria-hidden="true">⭐</span><div><b>Mes favoris</b><small>Articles, outils, PDF et textes officiels enregistrés en un clic.</small></div></li>
          <li><span aria-hidden="true">🎯</span><div><b>Préparation au concours</b><small>Vos scores aux QCM et votre niveau, module par module.</small></div></li>
          <li><span aria-hidden="true">⚙️</span><div><b>Mes informations</b><small>Statut, établissement, concours visé : votre espace s’adapte à vous.</small></div></li>
        </ul>
      </section>

      <section class="esp-card" aria-labelledby="pepsAuthTitle">
        <div class="esp-tabs2" role="tablist" aria-label="Connexion ou inscription">
          <button type="button" role="tab" data-auth-tab="connexion" aria-selected="true">Connexion</button>
          <button type="button" role="tab" data-auth-tab="inscription" aria-selected="false">Créer un compte</button>
        </div>
        <h2 class="esp-auth-title" id="pepsAuthTitle">Connexion à votre espace</h2>

        <div data-auth-pane="connexion">
          <button type="button" class="esp-google">${GOOGLE_SVG}Continuer avec Google</button>
          <div class="esp-or">ou avec votre e-mail</div>
          <form id="formConnexion" novalidate>
            <label class="esp-field"><span>Adresse e-mail</span><input type="email" name="email" autocomplete="email" required inputmode="email"></label>
            <label class="esp-field"><span>Mot de passe</span><span class="esp-pwd"><input type="password" name="password" autocomplete="current-password" required><button type="button" class="esp-eye" aria-label="Afficher le mot de passe" aria-pressed="false">👁</button></span></label>
            <p style="margin:-.3rem 0 1rem;text-align:right"><button type="button" class="esp-link" data-auth-go="reset">Mot de passe oublié ?</button></p>
            <button type="submit" class="esp-btn esp-full">Se connecter</button>
          </form>
        </div>

        <div data-auth-pane="inscription" hidden>
          <button type="button" class="esp-google">${GOOGLE_SVG}S’inscrire avec Google</button>
          <div class="esp-or">ou avec votre e-mail</div>
          <form id="formInscription" novalidate>
            <label class="esp-field"><span>Nom complet</span><input type="text" name="name" autocomplete="name" maxlength="80" required></label>
            <label class="esp-field"><span>Adresse e-mail</span><input type="email" name="email" autocomplete="email" required inputmode="email"></label>
            <label class="esp-field"><span>Vous êtes</span><select name="statut">${opt(STATUTS, 'Choisir…')}</select></label>
            <div class="esp-grid2">
              <label class="esp-field"><span>Mot de passe</span><span class="esp-pwd"><input type="password" name="password" autocomplete="new-password" minlength="8" required><button type="button" class="esp-eye" aria-label="Afficher le mot de passe" aria-pressed="false">👁</button></span></label>
              <label class="esp-field"><span>Confirmer</span><input type="password" name="password2" autocomplete="new-password" minlength="8" required></label>
            </div>
            <label class="esp-check"><input type="checkbox" name="cgu"><span>J’accepte les <a href="/cgu.html" target="_blank" rel="noopener">conditions d’utilisation</a> et la <a href="/politique-confidentialite.html" target="_blank" rel="noopener">politique de confidentialité</a>.</span></label>
            <button type="submit" class="esp-btn esp-full">Créer mon compte</button>
          </form>
        </div>

        <div data-auth-pane="reset" hidden>
          <p class="esp-muted" style="margin-top:0">Indiquez l’e-mail de votre compte : vous recevrez un lien pour choisir un nouveau mot de passe.</p>
          <form id="formReset" novalidate>
            <label class="esp-field"><span>Adresse e-mail</span><input type="email" name="email" autocomplete="email" required inputmode="email"></label>
            <button type="submit" class="esp-btn esp-full">Envoyer le lien</button>
          </form>
          <p style="margin:1rem 0 0;text-align:center"><button type="button" class="esp-link" data-auth-go="connexion">← Retour à la connexion</button></p>
        </div>

        <p class="esp-msg" id="pepsAuthMsg" role="alert" aria-live="polite"></p>
        <p class="esp-note">🔒 Mot de passe chiffré et géré par Google Firebase : ProfEPS ne le voit jamais. Vos classes et résultats ne sont visibles que par vous. Tout le site reste accessible sans compte.</p>
      </section>
    </div>
  </div>
</main>`;

const NIV = ['1AC', '2AC', '3AC', 'TC', '1Bac', '2Bac', 'Primaire', 'Autre'];
const REGIONS = ['Tanger-Tétouan-Al Hoceïma', 'Oriental', 'Fès-Meknès', 'Rabat-Salé-Kénitra', 'Béni Mellal-Khénifra', 'Casablanca-Settat', 'Marrakech-Safi', 'Drâa-Tafilalet', 'Souss-Massa', 'Guelmim-Oued Noun', 'Laâyoune-Sakia El Hamra', 'Dakhla-Oued Ed-Dahab'];
const CYCLES = ['Primaire', 'Collège', 'Lycée', 'Collège et lycée', 'Supérieur / formation'];
const MATIERES = ['EPS', 'Arabe', 'Français', 'Anglais', 'Mathématiques', 'Physique-chimie', 'SVT', 'Histoire-géographie', 'Éducation islamique', 'Philosophie', 'Informatique', 'Économie et gestion', 'Primaire (polyvalent)', 'Autre'];
const CONCOURS = ['CRMEF EPS (Taalim)', 'CRMEF autre spécialité', 'Examen professionnel (grade)', 'Concours de l’inspection', 'Agrégation', 'Administration éducative', 'Aucun pour l’instant'];
const EXP = ['Pas encore en poste', 'Moins de 2 ans', '2 à 5 ans', '6 à 10 ans', '11 à 20 ans', 'Plus de 20 ans'];

const MAIN_ESPACE = `
<main id="main-content" class="esp-main">
  <div class="esp-wrap">
    <div class="esp-loading" id="espLoading">Chargement de votre espace…</div>

    <section class="esp-gate esp-card" id="espGate" hidden>
      <h1>Mon espace ProfEPS</h1>
      <p class="esp-muted">Connectez-vous pour retrouver vos classes, vos favoris, votre progression aux QCM et vos informations.</p>
      <p class="esp-msg is-err" id="espGateMsg"></p>
      <div class="esp-row">
        <a class="esp-btn" href="/connexion.html?mode=connexion&amp;next=%2Fmon-espace.html">Connexion</a>
        <a class="esp-btn esp-btn--ghost" href="/connexion.html?mode=inscription&amp;next=%2Fmon-espace.html">Créer un compte</a>
      </div>
    </section>

    <div id="espApp" hidden>
      <div class="esp-hero">
        <div><h1 id="espHello">Bonjour</h1><p id="espHelloSub"></p></div>
        <button type="button" class="esp-btn esp-btn--ghost" id="btnLogout">Déconnexion</button>
      </div>
      <div class="esp-alert" id="espVerify" hidden><span>📧 Confirmez votre adresse e-mail grâce au lien reçu (pensez aux spams).</span><button type="button" class="esp-btn esp-btn--ghost" id="btnResendVerify" style="min-height:36px;padding:.35rem .8rem">Renvoyer l’e-mail</button></div>
      <p class="esp-countdown" id="espCountdown" hidden></p>

      <nav class="esp-tabs" aria-label="Sections de mon espace">
        <a href="#accueil">🏠 Accueil</a>
        <a href="#classes">👥 Mes classes</a>
        <a href="#favoris">⭐ Mes favoris</a>
        <a href="#preparation">🎯 Préparation concours</a>
        <a href="#infos">⚙️ Mes informations</a>
      </nav>

      <section data-esp-pane="accueil" aria-label="Accueil">
        <div class="esp-stats">
          <a class="esp-stat" href="#classes"><span>Classes</span><strong id="statClasses">0</strong><small>cette année</small></a>
          <a class="esp-stat" href="#classes"><span>Élèves</span><strong id="statEleves">0</strong><small>dans vos listes</small></a>
          <a class="esp-stat" href="#favoris"><span>Favoris</span><strong id="statFavs">0</strong><small>pages enregistrées</small></a>
          <a class="esp-stat" href="#preparation"><span>Niveau concours</span><strong id="statPrep">—</strong><small id="statPrepLabel">Pas encore commencé</small></a>
        </div>
        <div class="esp-two">
          <div class="esp-card">
            <h2 class="esp-h2">Derniers favoris</h2>
            <ul class="esp-list" id="espRecentFavs"></ul>
          </div>
          <div class="esp-card">
            <h2 class="esp-h2">Accès rapides</h2>
            <div class="esp-quick">
              <a href="/generateur.html">🧩 Générateur de fiches</a>
              <a href="/calculateur-note-eps-maroc.html">🧮 Calculateur de note EPS</a>
              <a href="/calculateur-vma.html">🏃 Calculateur VMA</a>
              <a href="/tables-de-marque-eps.html">📋 Tables de marque</a>
              <a href="/qcm-didactique-eps-maroc.html">🎯 QCM didactique EPS</a>
              <a href="/textes-officiels-eps-sport-scolaire-maroc.html">📚 Textes officiels (PDF)</a>
            </div>
          </div>
        </div>
      </section>

      <section data-esp-pane="classes" hidden aria-labelledby="espClassesTitle">
        <h2 class="esp-h2" id="espClassesTitle">Mes classes</h2>
        <p class="esp-muted" style="margin:0 0 1rem">Importez vos classes depuis Massar ou créez-les à la main. Vos listes restent privées : vous seul y avez accès. Dans le <a href="/calculateur-note-eps-maroc.html">calculateur de note</a>, choisissez « Mes classes enregistrées » pour noter une classe, puis exportez les notes dans votre fichier Massar.</p>
        <div class="esp-card esp-massar-imp" id="espMassarImport">
          <div>
            <strong>📥 Importer mes classes depuis Massar</strong>
            <p class="esp-muted" style="margin:.25rem 0 0">Dans Massar, exportez le fichier de notes de chaque classe (export_notesCC_….xlsx), puis choisissez un ou plusieurs fichiers : une classe est créée par fichier, et le fichier est gardé pour l’export des notes vers Massar.</p>
          </div>
          <span class="esp-btn esp-file">📥 Importer Excel Massar<input type="file" id="fileMassarMulti" multiple accept=".xlsx,.xls,.csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel,text/csv" aria-label="Importer mes classes depuis des fichiers Massar"></span>
          <p class="esp-msg" id="espMassarMsg" role="status" style="grid-column:1/-1;margin:0"></p>
        </div>
        <p class="esp-muted" style="margin:0 0 .5rem;font-weight:700">Ou créez une classe à la main :</p>
        <form class="esp-card esp-newclass" id="espClassNew" autocomplete="off">
          <label class="esp-field"><span>Nom de la classe</span><input name="name" placeholder="Ex. : TC Sciences 3" maxlength="80" required></label>
          <label class="esp-field"><span>Niveau</span><select name="niveau">${NIV.map((n) => `<option>${n}</option>`).join('')}</select></label>
          <label class="esp-field"><span>Année</span><input name="annee" maxlength="12" placeholder="2026-2027"></label>
          <label class="esp-field"><span>Établissement</span><input name="etablissement" maxlength="120" placeholder="Votre établissement"></label>
          <button type="submit" class="esp-btn">+ Créer</button>
        </form>
        <div class="esp-classes" id="espClassList"></div>

        <div class="esp-card" id="espClassEdit" hidden>
          <div class="esp-row" style="justify-content:space-between">
            <h3 class="esp-h3" style="margin:0">Liste de la classe</h3>
            <button type="button" class="esp-btn esp-btn--ghost" id="btnCloseClass">← Toutes mes classes</button>
          </div>
          <div class="esp-massar-info" id="espMassarInfo" hidden></div>
          <form id="formClassMeta" class="esp-meta" onsubmit="return false">
            <label class="esp-field"><span>Nom</span><input name="name" maxlength="80"></label>
            <label class="esp-field"><span>Niveau</span><select name="niveau">${NIV.map((n) => `<option>${n}</option>`).join('')}</select></label>
            <label class="esp-field"><span>Année</span><input name="annee" maxlength="12"></label>
            <label class="esp-field"><span>Établissement</span><input name="etablissement" maxlength="120"></label>
          </form>
          <div class="esp-row">
            <span class="esp-btn esp-btn--ghost esp-file">📥 Importer Excel / CSV<input type="file" id="fileImport" accept=".xlsx,.xls,.csv,.txt,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,text/csv" aria-label="Importer une liste d’élèves"></span>
            <button type="button" class="esp-btn esp-btn--ghost" id="btnAddStudent">+ Ajouter un élève</button>
            <button type="button" class="esp-btn esp-btn--ghost" id="btnExportCsv">⬇ Exporter CSV</button>
            <span class="esp-muted" id="espStudentCount"></span>
          </div>
          <div class="esp-tablewrap">
            <table class="esp-table">
              <thead><tr><th>N°</th><th>Code Massar</th><th>Nom</th><th>Prénom</th><th>Sexe</th><th><span class="sr-only">Retirer</span></th></tr></thead>
              <tbody id="espStudents"></tbody>
            </table>
          </div>
          <div class="esp-row" style="margin-top:14px">
            <button type="button" class="esp-btn" id="btnSaveClass">💾 Enregistrer la classe</button>
            <p class="esp-msg" id="espClassMsg" role="status" style="margin:0"></p>
          </div>
        </div>
      </section>

      <section data-esp-pane="favoris" hidden aria-labelledby="espFavTitle">
        <h2 class="esp-h2" id="espFavTitle">Mes favoris</h2>
        <label class="esp-field esp-search"><span class="sr-only">Rechercher dans mes favoris</span><input type="search" id="favSearch" placeholder="🔎 Rechercher dans mes favoris"></label>
        <div id="espFavList"></div>
      </section>

      <section data-esp-pane="preparation" hidden aria-labelledby="espPrepTitle">
        <h2 class="esp-h2" id="espPrepTitle">Préparation au concours</h2>
        <p class="esp-muted" style="margin:0 0 1rem">Votre niveau est la moyenne de vos meilleurs scores aux QCM du site. Chaque QCM terminé en étant connecté s’ajoute ici automatiquement.</p>
        <div class="esp-prep">
          <div class="esp-card esp-prep-side">
            <div class="esp-gauge" id="prepGauge"><div><div><strong id="prepPct">0 %</strong><span id="prepLabel">Pas encore commencé</span></div></div></div>
            <p id="prepCount"></p>
          </div>
          <div class="esp-card">
            <h3 class="esp-h3" style="margin-top:0">Par module</h3>
            <div id="prepModules"></div>
            <h3 class="esp-h3">Prochaines étapes</h3>
            <ul class="esp-list" id="prepNext"></ul>
          </div>
        </div>
        <div class="esp-tablewrap" style="margin-top:16px">
          <table class="esp-table">
            <thead><tr><th>QCM</th><th>Essais</th><th>Meilleur</th><th>Dernier</th><th>Date</th></tr></thead>
            <tbody id="prepTable"></tbody>
          </table>
        </div>
      </section>

      <section data-esp-pane="infos" hidden aria-labelledby="espInfoTitle">
        <h2 class="esp-h2" id="espInfoTitle">Mes informations</h2>
        <form class="esp-card" id="formInfos" autocomplete="on">
          <div class="esp-grid2">
            <label class="esp-field"><span>Nom complet</span><input name="displayName" autocomplete="name" maxlength="80"></label>
            <label class="esp-field"><span>E-mail du compte</span><input name="email" readonly></label>
            <label class="esp-field"><span>Statut</span><select name="statut">${opt(STATUTS, 'Choisir…')}</select></label>
            <label class="esp-field"><span>Matière</span><select name="matiere">${opt(MATIERES, 'Choisir…')}</select></label>
            <label class="esp-field"><span>Cycle</span><select name="cycle">${opt(CYCLES, 'Choisir…')}</select></label>
            <label class="esp-field"><span>Expérience</span><select name="experience">${opt(EXP, 'Choisir…')}</select></label>
            <label class="esp-field"><span>Établissement</span><input name="etablissement" maxlength="120" autocomplete="organization"></label>
            <label class="esp-field"><span>Ville</span><input name="ville" maxlength="80" autocomplete="address-level2"></label>
            <label class="esp-field"><span>Région (AREF)</span><select name="region">${opt(REGIONS, 'Choisir…')}</select></label>
            <label class="esp-field"><span>Concours visé</span><select name="concoursCible">${opt(CONCOURS, 'Choisir…')}</select></label>
            <label class="esp-field"><span>Date du concours (si connue)</span><input type="date" name="dateConcours"></label>
          </div>
          <div class="esp-row"><button type="submit" class="esp-btn">Enregistrer</button><p class="esp-msg" id="espInfoMsg" role="status" style="margin:0"></p></div>
        </form>
        <div class="esp-card esp-danger" style="margin-top:16px">
          <h3 class="esp-h3" style="margin-top:0">Compte et données</h3>
          <p class="esp-muted" id="espProvider"></p>
          <div class="esp-row">
            <button type="button" class="esp-btn esp-btn--ghost" id="btnPwd">Changer mon mot de passe</button>
            <button type="button" class="esp-btn esp-btn--ghost" id="btnExport">⬇ Télécharger mes données</button>
            <button type="button" class="esp-btn esp-btn--danger" id="btnDelete">Supprimer mon compte</button>
          </div>
          <p class="esp-msg" id="espAccMsg" role="status"></p>
          <p class="esp-note">Vos données sont stockées chez Google Firebase et ne sont jamais partagées ni revendues. Vous pouvez les télécharger ou les supprimer à tout moment (loi 09-08). Voir la <a href="/politique-confidentialite.html">politique de confidentialité</a>.</p>
        </div>
      </section>
    </div>
  </div>
</main>
<script>document.getElementById('espLoading').remove();</script>`;

const PAGES = [
  { slug: 'connexion', page: 'connexion', title: 'Connexion ou créer un compte | ProfEPS Maroc',
    desc: 'Connectez-vous ou créez votre compte ProfEPS gratuit : vos classes, vos favoris et votre progression aux QCM du concours, sur tous vos appareils.', main: MAIN_CONNEXION },
  { slug: 'mon-espace', page: 'espace', title: 'Mon espace ProfEPS : classes, favoris et préparation',
    desc: 'Votre espace ProfEPS : listes de classes, favoris, niveau de préparation au concours et informations personnelles.', main: MAIN_ESPACE },
];

const tpl = fs.readFileSync(TEMPLATE, 'utf8');
const must = (cond, label) => { if (!cond) throw new Error(`template changed: ${label}`); };

for (const p of PAGES) {
  const url = `https://profeps.ma/${p.slug}.html`;
  let head = tpl.slice(0, tpl.indexOf('</head>'));
  let body = tpl.slice(tpl.indexOf('</head>'));
  must(head.length > 1000 && body.includes('<main id="main-content">'), 'head/main');

  head = head
    .replace(/<meta name="description" content="[^"]*">/, () => `<meta name="description" content="${esc(p.desc)}">\n    <meta name="robots" content="noindex, follow">`)
    .replace(/(<meta (?:property|name)="(?:og|twitter):title" content=")[^"]*"/g, (m, a) => `${a}${esc(p.title)}"`)
    .replace(/(<meta (?:property|name)="(?:og|twitter):description" content=")[^"]*"/g, (m, a) => `${a}${esc(p.desc)}"`)
    .replace(/<meta property="og:type" content="article">/, '<meta property="og:type" content="website">')
    .replace(/https:\/\/profeps\.ma\/article-competition-scolaire\.html/g, url)
    .replace(/<title>[^<]*<\/title>/, () => `<title>${esc(p.title)}</title>`)
    .replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '')
    .replace(/\s*<!-- Google AdSense -->\s*<script async src="https:\/\/pagead2\.googlesyndication\.com[^>]*>\s*<\/script>/, '')
    .replace(/\s*<style id="peps-ad-css">[\s\S]*?<\/style>/, '')
    .replace(/<!-- KATEX_AUTO:[\s\S]*?<!-- \/KATEX_AUTO -->\r?\n?/g, '');
  must(!/adsbygoogle\.js/.test(head), 'adsense removed');
  head += `  <link rel="stylesheet" href="/assets/profeps-espace.css?v=${V}">\n`;

  const navEnd = body.indexOf('<main id="main-content">');
  const footStart = body.indexOf('<footer class="footer" id="profeps-unified-footer">');
  must(navEnd > 0 && footStart > navEnd, 'main/footer');
  // article-hero removed: the template's title block must not show on the member pages
  let top = body.slice(0, navEnd).replace(/\s*<section class="article-hero">[\s\S]*?<\/section>/, '').replace(/<body class="([^"]*)"/, (m, c) => `<body class="${c.trim()} tpl-espace" data-peps-page="${p.page}"`);
  let foot = body.slice(footStart)
    .replace(/\s*<!-- Supabase SDK -->\s*<script>\s*\/\/ Add favorite button[\s\S]*?<\/script>/, '')
    .replace(/<\/body>/, () => `  <script src="/assets/profeps-massar.js?v=${V}" defer></script>\n  <script src="/assets/profeps-espace.js?v=${V}" defer></script>\n</body>`);
  top = top.replace(/data-current-file="article-competition-scolaire\.html"/g, `data-current-file="${p.slug}.html"`);
  foot = foot.replace(/data-current-file="article-competition-scolaire\.html"/g, `data-current-file="${p.slug}.html"`);
  const html = head + top + p.main.trim() + '\n' + foot;
  must(!/PEPS_AD:/.test(html), 'no ad blocks');
  fs.writeFileSync(path.join(PUB, `${p.slug}.html`), html);
  console.log(`written ${p.slug}.html (${(html.length / 1024).toFixed(0)} KB)`);
}
