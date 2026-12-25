/* ProfEPS member space: navbar profile circle, favourites button, QCM score capture (2026-12-25).
 * Light script loaded on every page. Firebase (/assets/profeps-auth.js) is only imported on demand.
 * The navbar shows the signed-in state from a small localStorage hint written by profeps-auth.js. */
(function () {
  'use strict';
  if (window.__pepsAccount) return;
  window.__pepsAccount = true;

  var AUTH_SRC = '/assets/profeps-auth.js?v=2026122501';
  var HINT = 'profeps_user';
  var FAVS = 'profeps_favs';
  var PENDING = 'profeps_qcm_pending';

  function ls(k, v) {
    try {
      if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null');
      if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v));
    } catch (e) { return null; }
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function initials(name, email) {
    var src = (name || '').trim() || (email || '').split('@')[0] || '?';
    var parts = src.replace(/[._-]+/g, ' ').split(/\s+/).filter(Boolean);
    return ((parts[0] || '?')[0] + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase();
  }
  function pagePath() {
    var p = location.pathname.replace(/\/index\.html$/, '/');
    if (p !== '/' && !/\.html$/.test(p)) p += '.html';
    return p;
  }
  function slug() { return pagePath().replace(/^\//, '').replace(/\.html$/, '') || 'accueil'; }

  var authP = null;
  function loadAuth() {
    if (window.PEPSAuth) return Promise.resolve(window.PEPSAuth);
    if (!authP) authP = import(AUTH_SRC).then(function (m) { return m.default || window.PEPSAuth; });
    return authP;
  }
  window.PEPSAccount = { loadAuth: loadAuth };

  function toast(html, ms) {
    var t = document.createElement('div');
    t.className = 'peps-toast';
    t.setAttribute('role', 'status');
    t.innerHTML = html;
    document.body.appendChild(t);
    requestAnimationFrame(function () { t.classList.add('is-on'); });
    setTimeout(function () { t.classList.remove('is-on'); setTimeout(function () { t.remove(); }, 300); }, ms || 4200);
  }

  /* ---------- navbar circle + menu ---------- */
  var ICON_USER = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"></circle><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"></path></svg>';

  function mount() {
    var right = document.querySelector('.peps-nav-right');
    var wrap = document.getElementById('pepsAccount');
    if (!wrap && right) {
      wrap = document.createElement('div');
      wrap.className = 'peps-acct';
      wrap.id = 'pepsAccount';
      wrap.innerHTML = '<button type="button" class="peps-acct-btn" id="pepsAccountBtn" aria-haspopup="true" aria-expanded="false" aria-controls="pepsAccountMenu" aria-label="Mon compte ProfEPS" title="Mon compte">' + ICON_USER + '</button>';
      var theme = right.querySelector('.atlas-theme-toggle');
      if (theme && theme.nextSibling) right.insertBefore(wrap, theme.nextSibling);
      else right.insertBefore(wrap, right.querySelector('.peps-nav-toggle'));
    }
    if (!wrap) return;
    var btn = wrap.querySelector('.peps-acct-btn');
    var menu = document.getElementById('pepsAccountMenu');
    if (!menu) {
      menu = document.createElement('div');
      menu.className = 'peps-acct-menu';
      menu.id = 'pepsAccountMenu';
      menu.setAttribute('role', 'menu');
      menu.hidden = true;
      wrap.appendChild(menu);
    }

    function render() {
      var u = ls(HINT);
      if (u && u.uid) {
        btn.classList.add('is-in');
        btn.innerHTML = u.photo
          ? '<img src="' + esc(u.photo) + '" alt="" referrerpolicy="no-referrer" width="36" height="36">'
          : '<span>' + esc(initials(u.name, u.email)) + '</span>';
        btn.setAttribute('aria-label', 'Mon compte : ' + (u.name || u.email));
        var favOn = isFav(pagePath());
        menu.innerHTML =
          '<div class="peps-acct-head"><span class="peps-acct-av">' + esc(initials(u.name, u.email)) + '</span><div><strong>' + esc(u.name || 'Mon compte') + '</strong><small>' + esc(u.email) + '</small></div></div>' +
          '<a role="menuitem" href="/mon-espace.html">🏠 Mon espace</a>' +
          '<a role="menuitem" href="/mon-espace.html#classes">👥 Mes classes</a>' +
          '<a role="menuitem" href="/mon-espace.html#favoris">⭐ Mes favoris</a>' +
          '<a role="menuitem" href="/mon-espace.html#preparation">🎯 Préparation concours</a>' +
          '<a role="menuitem" href="/mon-espace.html#infos">⚙️ Mes informations</a>' +
          (isContentPage() ? '<button type="button" role="menuitem" class="peps-acct-fav" data-acct="fav">' + (favOn ? '★ Retirer cette page des favoris' : '☆ Ajouter cette page aux favoris') + '</button>' : '') +
          '<button type="button" role="menuitem" class="peps-acct-out" data-acct="out">Déconnexion</button>';
      } else {
        btn.classList.remove('is-in');
        btn.innerHTML = ICON_USER;
        btn.setAttribute('aria-label', 'Mon compte ProfEPS : créer un compte ou se connecter');
        var next = encodeURIComponent(pagePath() + location.hash);
        menu.innerHTML =
          '<div class="peps-acct-intro"><strong>Votre espace ProfEPS</strong><small>Classes, favoris et progression aux QCM, sur tous vos appareils.</small></div>' +
          '<a role="menuitem" class="peps-acct-cta" href="/connexion.html?mode=inscription&amp;next=' + next + '">Créer un compte</a>' +
          '<a role="menuitem" class="peps-acct-login" href="/connexion.html?mode=connexion&amp;next=' + next + '">Connexion</a>';
      }
    }
    function open(v) {
      menu.hidden = !v;
      btn.setAttribute('aria-expanded', v ? 'true' : 'false');
      wrap.classList.toggle('is-open', v);
    }
    btn.addEventListener('click', function (e) { e.stopPropagation(); render(); open(menu.hidden); });
    document.addEventListener('click', function (e) { if (!wrap.contains(e.target)) open(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { open(false); btn.focus(); } });
    menu.addEventListener('click', function (e) {
      var a = e.target.closest('[data-acct]');
      if (!a) return;
      if (a.dataset.acct === 'out') {
        a.disabled = true;
        loadAuth().then(function (api) { return api.signOut(); }).catch(function () { ls(HINT, null); })
          .then(function () { ls(FAVS, null); render(); open(false); toast('Vous êtes déconnecté.'); if (/mon-espace/.test(location.pathname)) location.href = '/'; });
      } else if (a.dataset.acct === 'fav') {
        toggleFav(); open(false);
      }
    });
    window.addEventListener('peps:auth', render);
    window.addEventListener('storage', function (e) { if (e.key === HINT) render(); });
    render();
  }

  /* ---------- favourites ---------- */
  function isContentPage() {
    var p = pagePath();
    return p !== '/' && !/^\/(connexion|mon-espace|404|merci|recherche)\b/.test(p);
  }
  function isFav(u) { var l = ls(FAVS); return Array.isArray(l) && l.indexOf(u) >= 0; }
  function pageTitle() {
    var h = document.querySelector('.article-title, main h1, h1');
    return ((h && h.textContent) || document.title).replace(/\s+/g, ' ').trim();
  }
  function category() {
    var p = slug();
    if (/^qcm-/.test(p)) return 'QCM';
    if (/^(aps-|cycle-|article-.*-eps|reglement-|table-de-marque)/.test(p)) return 'APS';
    if (/pdf|textes|biblio|feuille/.test(p)) return 'Documents';
    if (/calculateur|outil|generateur|bande-son/.test(p)) return 'Outils';
    if (/concours|crmef/.test(p)) return 'Concours';
    if (/^ar-|legislation|statut/.test(p)) return 'Législation';
    return 'Articles';
  }
  function toggleFav() {
    if (!(ls(HINT) || {}).uid) {
      location.href = '/connexion.html?mode=connexion&next=' + encodeURIComponent(pagePath()) + '&fav=1';
      return;
    }
    var u = pagePath();
    loadAuth().then(function (api) {
      return api.ready().then(function () { return api.toggleFavorite({ u: u, t: pageTitle(), c: category() }); });
    }).then(function (on) {
      var l = ls(FAVS) || [];
      l = l.filter(function (x) { return x !== u; });
      if (on) l.unshift(u);
      ls(FAVS, l);
      syncFavButtons();
      toast(on ? '⭐ Page ajoutée à <a href="/mon-espace.html#favoris">vos favoris</a>.' : 'Page retirée de vos favoris.');
    }).catch(function (e) {
      toast(e && e.code === 'auth/not-signed-in' ? 'Session expirée : <a href="/connexion.html">reconnectez-vous</a>.' : 'Impossible d’enregistrer le favori. Réessayez.');
    });
  }
  function syncFavButtons() {
    var on = isFav(pagePath());
    document.querySelectorAll('.peps-fav-btn').forEach(function (b) {
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.innerHTML = on ? '★ Dans mes favoris' : '☆ Ajouter aux favoris';
    });
  }
  function mountFavButton() {
    var meta = document.querySelector('.article-meta');
    if (!meta || meta.querySelector('.peps-fav-btn') || !isContentPage()) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'peps-fav-btn';
    b.addEventListener('click', toggleFav);
    meta.appendChild(b);
    syncFavButtons();
  }
  // Older pages call ProfEPS.createFavoriteButton(slug, title, url): keep it working.
  window.ProfEPS = window.ProfEPS || {};
  if (!window.ProfEPS.createFavoriteButton) {
    window.ProfEPS.createFavoriteButton = function () {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'peps-fav-btn';
      b.addEventListener('click', toggleFav);
      setTimeout(syncFavButtons, 0);
      return b;
    };
  }

  /* ---------- QCM score capture ---------- */
  function qcmModule(s) {
    if (/^qcm-didactique/.test(s)) return 'Didactique';
    if (/^qcm-specialite|^qcm-150/.test(s)) return 'Spécialité';
    if (/sciences-education/.test(s)) return 'Sciences de l’éducation';
    return 'Concours';
  }
  function flushQcm() {
    var pend = ls(PENDING);
    if (!Array.isArray(pend) || !pend.length || !(ls(HINT) || {}).uid) return Promise.resolve(false);
    return loadAuth().then(function (api) {
      return api.ready().then(function (u) {
        if (!u) return false;
        return api.recordQcm(pend).then(function () { ls(PENDING, null); return true; });
      });
    }).catch(function () { return false; });
  }
  window.PEPSAccount.flushQcm = flushQcm;
  function watchQcm() {
    var s = slug();
    if (!/^qcm-/.test(s)) return;
    var ids = ['results-score-display', 'result-score-big', 'examStatusBar'];
    var last = '';
    function check(el) {
      var txt = (el.textContent || '').replace(/\s+/g, ' ');
      if (el.id === 'examStatusBar' && !/termin/i.test(txt)) return;
      var m = (el.id === 'examStatusBar' ? txt.split(/Score/i)[1] || '' : txt).match(/(\d+)\s*\/\s*(\d+)/);
      if (!m) return;
      var ok = +m[1], tot = +m[2];
      if (!tot || ok > tot) return;
      var key = ok + '/' + tot + '@' + Math.floor(Date.now() / 4000);
      if (key === last) return;
      last = key;
      var pend = ls(PENDING) || [];
      pend.push({ slug: s, t: pageTitle().slice(0, 140), m: qcmModule(s), pct: Math.round((ok / tot) * 100), d: new Date().toISOString() });
      ls(PENDING, pend.slice(-50));
      var invite = function () {
        toast('🎯 Suivez votre progression : <a href="/connexion.html?mode=inscription&amp;next=' + encodeURIComponent('/mon-espace.html#preparation') + '">créez un compte gratuit</a> ou <a href="/connexion.html?mode=connexion&amp;next=' + encodeURIComponent('/mon-espace.html#preparation') + '">connectez-vous</a> : ce score y sera ajouté.', 6500);
      };
      if ((ls(HINT) || {}).uid) {
        flushQcm().then(function (done) {
          if (done) toast('🎯 Score enregistré : <a href="/mon-espace.html#preparation">voir ma progression</a>.');
          else invite();
        });
      } else invite();
    }
    ids.forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      new MutationObserver(function () { setTimeout(function () { check(el); }, 60); })
        .observe(el, { childList: true, characterData: true, subtree: true });
    });
  }

  function init() {
    mount();
    mountFavButton();
    watchQcm();
    if ((ls(HINT) || {}).uid && (ls(PENDING) || []).length) flushQcm();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
