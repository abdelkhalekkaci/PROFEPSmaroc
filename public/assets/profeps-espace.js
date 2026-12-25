/* ProfEPS member space pages: connexion.html (sign in / sign up) and mon-espace.html (dashboard). 2026-12-25 */
(function () {
  'use strict';
  var page = document.body.getAttribute('data-peps-page');
  if (!page) return;

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function api() {
    if (window.__PEPS_MOCK__) return Promise.resolve(window.__PEPS_MOCK__);
    if (window.PEPSAccount) return window.PEPSAccount.loadAuth();
    return import('/assets/profeps-auth.js?v=2026122501').then(function (m) { return m.default || window.PEPSAuth; });
  }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* blocked */ } }
  function fmtDate(iso) {
    if (!iso) return '';
    try { return new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return ''; }
  }
  function safeNext(def) {
    var n = new URLSearchParams(location.search).get('next') || '';
    return /^\/(?!\/)[^\s]*$/.test(n) && !/^\/connexion/.test(n) ? n : def;
  }
  var ERR = {
    'auth/invalid-email': 'Adresse e-mail invalide.',
    'auth/missing-email': 'Indiquez votre adresse e-mail.',
    'auth/missing-password': 'Indiquez votre mot de passe.',
    'auth/invalid-credential': 'E-mail ou mot de passe incorrect.',
    'auth/wrong-password': 'E-mail ou mot de passe incorrect.',
    'auth/user-not-found': 'Aucun compte avec cet e-mail. Créez un compte.',
    'auth/email-already-in-use': 'Un compte existe déjà avec cet e-mail. Connectez-vous.',
    'auth/weak-password': 'Mot de passe trop faible : 8 caractères minimum.',
    'auth/too-many-requests': 'Trop de tentatives. Patientez quelques minutes puis réessayez.',
    'auth/network-request-failed': 'Connexion internet indisponible. Réessayez.',
    'auth/popup-closed-by-user': 'Fenêtre Google fermée avant la fin de la connexion.',
    'auth/cancelled-popup-request': 'Connexion Google annulée.',
    'auth/operation-not-allowed': 'Ce mode de connexion n’est pas encore activé. Réessayez plus tard.',
    'auth/unauthorized-domain': 'Connexion impossible depuis ce domaine pour le moment.',
    'auth/requires-recent-login': 'Par sécurité, déconnectez-vous puis reconnectez-vous avant cette action.',
    'permission-denied': 'Accès refusé à vos données. Reconnectez-vous puis réessayez.',
  };
  function errMsg(e) {
    var c = (e && e.code) || '';
    return ERR[c] || ERR[c.replace(/^firestore\//, '')] || 'Une erreur est survenue. Réessayez.';
  }

  /* =====================================================================
   * connexion.html
   * ===================================================================== */
  function initConnexion() {
    var root = $('#pepsAuth');
    var msg = $('#pepsAuthMsg');
    var next = safeNext('/mon-espace.html');
    function say(t, ok) { msg.textContent = t || ''; msg.className = 'esp-msg' + (t ? (ok ? ' is-ok' : ' is-err') : ''); }
    function mode(m) {
      $$('[data-auth-tab]').forEach(function (b) {
        var on = b.getAttribute('data-auth-tab') === m;
        b.classList.toggle('is-on', on); b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      $$('[data-auth-pane]').forEach(function (p) { p.hidden = p.getAttribute('data-auth-pane') !== m; });
      $('#pepsAuthTitle').textContent = m === 'inscription' ? 'Créer votre compte ProfEPS' : m === 'reset' ? 'Mot de passe oublié' : 'Connexion à votre espace';
      say('');
    }
    var q = new URLSearchParams(location.search);
    mode(q.get('mode') === 'inscription' || location.hash === '#inscription' ? 'inscription' : 'connexion');
    if (q.get('fav')) say('Connectez-vous pour ajouter cette page à vos favoris.', true);
    root.addEventListener('click', function (e) {
      var t = e.target.closest('[data-auth-tab],[data-auth-go]');
      if (t) { e.preventDefault(); mode(t.getAttribute('data-auth-tab') || t.getAttribute('data-auth-go')); }
      var eye = e.target.closest('.esp-eye');
      if (eye) {
        var inp = eye.parentNode.querySelector('input');
        inp.type = inp.type === 'password' ? 'text' : 'password';
        eye.setAttribute('aria-pressed', inp.type === 'text' ? 'true' : 'false');
      }
    });
    function busy(form, v) { $$('button, input', form).forEach(function (x) { x.disabled = v; }); }
    function done() { location.href = next; }

    api().then(function (a) { return a.ready(); }).then(function (u) { if (u) done(); }).catch(function () {});

    $('#formConnexion').addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target;
      busy(f, true); say('Connexion…', true);
      api().then(function (a) { return a.signIn({ email: f.email.value.trim(), password: f.password.value }); })
        .then(done).catch(function (er) { busy(f, false); say(errMsg(er)); });
    });
    $('#formInscription').addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target;
      if (f.password.value.length < 8) return say(ERR['auth/weak-password']);
      if (f.password.value !== f.password2.value) return say('Les deux mots de passe ne sont pas identiques.');
      if (!f.cgu.checked) return say('Acceptez les conditions d’utilisation pour continuer.');
      busy(f, true); say('Création du compte…', true);
      api().then(function (a) {
        return a.signUp({ name: f.name.value.trim(), email: f.email.value.trim(), password: f.password.value })
          .then(function () { return f.statut.value ? a.save({ profile: { statut: f.statut.value } }) : null; });
      }).then(function () {
        say('Compte créé. Un e-mail de confirmation vous a été envoyé.', true);
        setTimeout(function () { location.href = next === '/mon-espace.html' ? '/mon-espace.html#infos' : next; }, 900);
      }).catch(function (er) { busy(f, false); say(errMsg(er)); });
    });
    $('#formReset').addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target;
      busy(f, true);
      api().then(function (a) { return a.resetPassword(f.email.value.trim()); })
        .then(function () { busy(f, false); say('Si un compte existe pour cet e-mail, un lien de réinitialisation vient d’être envoyé.', true); })
        .catch(function (er) { busy(f, false); say(errMsg(er)); });
    });
    $$('.esp-google').forEach(function (b) {
      b.addEventListener('click', function () {
        say('Ouverture de Google…', true);
        api().then(function (a) { return a.signInGoogle(); })
          .then(function (u) { if (u) done(); }).catch(function (er) { say(errMsg(er)); });
      });
    });
  }

  /* =====================================================================
   * mon-espace.html
   * ===================================================================== */
  var NIVEAUX = ['1AC', '2AC', '3AC', 'TC', '1Bac', '2Bac', 'Primaire', 'Autre'];
  var MAX_STUDENTS = 80;
  var QCM_CATALOG = [
    ['qcm-didactique-eps-maroc', 'QCM didactique EPS', 'Didactique'],
    ['qcm-specialite-eps-maroc', 'QCM spécialité EPS', 'Spécialité'],
    ['qcm-150-questions-crmef-eps', 'Examen blanc 150 questions EPS', 'Spécialité'],
    ['qcm-sciences-education-crmef', 'QCM sciences de l’éducation', 'Sciences de l’éducation'],
    ['qcm-concours-crmef', 'QCM concours CRMEF', 'Concours'],
  ];
  var state = { data: null, classes: [], cur: null, user: null };

  function initEspace() {
    var gate = $('#espGate'), app = $('#espApp');
    api().then(function (a) { return a.ready().then(function (u) { return [a, u]; }); }).then(function (r) {
      var a = r[0], u = r[1];
      if (!u) { gate.hidden = false; app.hidden = true; return; }
      state.user = u;
      return Promise.all([a.getData(), a.listClasses()]).then(function (res) {
        state.data = res[0] || {};
        state.classes = res[1] || [];
        lsSet('profeps_favs', (state.data.favorites || []).map(function (f) { return f.u; }));
        gate.hidden = true; app.hidden = false;
        renderAll();
        route();
        if (window.PEPSAccount && window.PEPSAccount.flushQcm) {
          window.PEPSAccount.flushQcm().then(function (did) {
            if (did) a.getData().then(function (d) { state.data = d; renderPrep(); renderStats(); });
          });
        }
      });
    }).catch(function (e) {
      gate.hidden = false; app.hidden = true;
      $('#espGateMsg').textContent = errMsg(e);
    });
    window.addEventListener('hashchange', route);
    bindEspace();
  }

  function route() {
    var h = (location.hash || '#accueil').slice(1);
    if (!$('[data-esp-pane="' + h + '"]')) h = 'accueil';
    $$('[data-esp-pane]').forEach(function (p) { p.hidden = p.getAttribute('data-esp-pane') !== h; });
    $$('.esp-tabs a').forEach(function (a) {
      var on = a.getAttribute('href') === '#' + h;
      a.classList.toggle('is-on', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    if (h !== 'classes') closeClass();
  }

  function renderAll() { renderHello(); renderStats(); renderClasses(); renderFavs(); renderPrep(); renderInfos(); }

  function prof() { return (state.data && state.data.profile) || {}; }
  function renderHello() {
    var n = prof().displayName || state.user.displayName || (state.user.email || '').split('@')[0];
    $('#espHello').textContent = 'Bonjour ' + n;
    var bits = [prof().statut, prof().matiere, prof().etablissement, prof().ville].filter(Boolean);
    $('#espHelloSub').textContent = bits.length ? bits.join(' · ') : 'Complétez vos informations pour personnaliser votre espace.';
    var warn = $('#espVerify');
    warn.hidden = !!(state.user.emailVerified || (state.user.providerData || []).some(function (p) { return p.providerId === 'google.com'; }));
  }

  function prepLevel() {
    var q = (state.data && state.data.qcm) || {};
    var keys = Object.keys(q);
    if (!keys.length) return { pct: 0, n: 0, label: 'Pas encore commencé', cls: 'lv0' };
    var sum = keys.reduce(function (s, k) { return s + (q[k].best || 0); }, 0);
    var pct = Math.round(sum / keys.length);
    var label = pct >= 85 ? 'Prêt pour le concours' : pct >= 70 ? 'Niveau solide' : pct >= 50 ? 'En progression' : 'À consolider';
    return { pct: pct, n: keys.length, label: label, cls: pct >= 85 ? 'lv4' : pct >= 70 ? 'lv3' : pct >= 50 ? 'lv2' : 'lv1' };
  }
  function renderStats() {
    var nEl = state.classes.reduce(function (s, c) { return s + ((c.students || []).length); }, 0);
    var lv = prepLevel();
    $('#statClasses').textContent = state.classes.length;
    $('#statEleves').textContent = nEl;
    $('#statFavs').textContent = ((state.data && state.data.favorites) || []).length;
    $('#statPrep').textContent = lv.n ? lv.pct + ' %' : '—';
    $('#statPrepLabel').textContent = lv.label;
    var d = prof().dateConcours;
    var cd = $('#espCountdown');
    if (d) {
      var days = Math.ceil((new Date(d + 'T08:00:00') - new Date()) / 86400000);
      cd.hidden = days < 0;
      cd.innerHTML = '⏳ <strong>J-' + days + '</strong> avant votre concours' + (prof().concoursCible ? ' (' + esc(prof().concoursCible) + ')' : '') + ' : ' + esc(fmtDate(d + 'T08:00:00'));
    } else cd.hidden = true;
    var recent = ((state.data && state.data.favorites) || []).slice(0, 4);
    $('#espRecentFavs').innerHTML = recent.length
      ? recent.map(function (f) { return '<li><a href="' + esc(f.u) + '">' + esc(f.t) + '</a></li>'; }).join('')
      : '<li class="esp-empty">Aucun favori pour l’instant. Sur un article, cliquez sur « ☆ Ajouter aux favoris ».</li>';
  }

  /* ---------- classes ---------- */
  function renderClasses() {
    var box = $('#espClassList');
    if (!state.classes.length) {
      box.innerHTML = '<div class="esp-emptybox"><strong>Aucune classe pour l’instant.</strong><p>Créez votre première classe, puis importez la liste des élèves depuis un fichier Excel Massar ou CSV.</p></div>';
      return;
    }
    box.innerHTML = state.classes.map(function (c) {
      var st = c.students || [];
      var g = st.filter(function (s) { return s.s === 'G'; }).length, fi = st.filter(function (s) { return s.s === 'F'; }).length;
      return '<article class="esp-class"><div class="esp-class-top"><span><span class="esp-badge">' + esc(c.niveau || '—') + '</span>' + (c.massar ? ' <span class="esp-badge esp-badge--massar" title="Fichier Massar lié">Massar</span>' : '') + '</span><span class="esp-muted">' + esc(c.annee || '') + '</span></div>' +
        '<h3>' + esc(c.name) + '</h3><p class="esp-muted">' + esc(c.etablissement || '') + '</p>' +
        '<p class="esp-class-n"><strong>' + st.length + '</strong> élève' + (st.length > 1 ? 's' : '') + (g || fi ? ' · ' + g + ' G / ' + fi + ' F' : '') + '</p>' +
        '<div class="esp-row"><button type="button" class="esp-btn" data-class-open="' + esc(c.id) + '">Ouvrir la liste</button>' +
        '<button type="button" class="esp-btn esp-btn--ghost" data-class-del="' + esc(c.id) + '" aria-label="Supprimer la classe ' + esc(c.name) + '">Supprimer</button></div></article>';
    }).join('');
  }
  function openClass(id) {
    var c = state.classes.find(function (x) { return x.id === id; });
    if (!c) return;
    state.cur = JSON.parse(JSON.stringify(c));
    state.cur.students = state.cur.students || [];
    $('#espClassList').hidden = true;
    $('#espClassNew').hidden = true;
    $('#espMassarImport').hidden = true;
    $('#espClassEdit').hidden = false;
    var f = $('#formClassMeta');
    f.name.value = c.name || ''; f.niveau.value = c.niveau || ''; f.annee.value = c.annee || ''; f.etablissement.value = c.etablissement || '';
    renderMassarInfo();
    renderStudents();
    $('#espClassEdit').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function closeClass() {
    state.cur = null;
    var e = $('#espClassEdit'); if (e) e.hidden = true;
    var l = $('#espClassList'); if (l) l.hidden = false;
    var n = $('#espClassNew'); if (n) n.hidden = false;
    var mi = $('#espMassarImport'); if (mi) mi.hidden = false;
  }
  function renderMassarInfo() {
    var box = $('#espMassarInfo'), mz = state.cur && state.cur.massar;
    if (!box) return;
    if (!mz) { box.hidden = true; box.innerHTML = ''; return; }
    box.hidden = false;
    box.innerHTML = '<div><strong>📑 Fichier Massar lié</strong> : ' + esc(mz.fname || 'export Massar') + (mz.session ? ' · <span lang="ar" dir="rtl">' + esc(mz.session) + '</span>' : '') +
      ' · ' + ((mz.devoirs || []).length) + ' devoir(s)<br><span class="esp-muted">Pour remplir les notes : <a href="/calculateur-note-eps-maroc.html">calculateur de note</a> › « Mes classes enregistrées » › Grille complétée › Export Massar.</span></div>' +
      '<button type="button" class="esp-btn esp-btn--ghost" data-massar-dl>⬇ Fichier Massar d’origine</button>';
  }
  /** Massar notes export -> class body (students + kept original file). */
  function massarToClass(info, bytes, fname) {
    var b64 = window.PEPSMassar.toB64(bytes);
    var body = {
      name: (info.meta.classe || fname.replace(/\.[^.]+$/, '')).slice(0, 80),
      niveau: info.meta.niveauCode || 'Autre',
      annee: (info.meta.annee || '').slice(0, 12),
      etablissement: (info.meta.etablissement || prof().etablissement || '').slice(0, 120),
      students: info.students.slice(0, MAX_STUDENTS).map(function (s) { return { m: s.m.slice(0, 20), n: s.n.slice(0, 80), p: '', s: '', r: s.row, id: String(s.id || '').slice(0, 20) }; }),
    };
    if (b64.length < 800000) {
      body.massar = { file: b64, fname: fname.slice(0, 120), sheetPath: info.sheetPath, devoirs: info.devoirs, session: (info.meta.session || '').slice(0, 40), matiere: (info.meta.matiere || '').slice(0, 60), niveau: (info.meta.niveau || '').slice(0, 120), importedAtIso: new Date().toISOString() };
    }
    return body;
  }
  function importMassarFiles(files) {
    var msg = $('#espMassarMsg');
    var say = function (t, ok) { msg.textContent = t; msg.className = 'esp-msg' + (ok ? ' is-ok' : ' is-err'); };
    files = Array.prototype.slice.call(files || []);
    if (!files.length) return;
    say('Lecture de ' + files.length + ' fichier(s)…', true);
    var created = 0, updated = 0, failed = [];
    var chain = Promise.resolve();
    files.forEach(function (file) {
      chain = chain.then(function () {
        if (file.size > 5 * 1024 * 1024) { failed.push(file.name); return; }
        return file.arrayBuffer().then(function (buf) {
          var bytes = new Uint8Array(buf);
          var isX = /\.xlsx$/i.test(file.name);
          return (isX ? window.PEPSMassar.parse(bytes) : Promise.resolve(null)).then(function (info) {
            var body;
            if (info) body = massarToClass(info, bytes, file.name);
            else {
              return (/\.(csv|txt)$/i.test(file.name) ? file.text().then(parseCsv) : loadXlsx().then(function (X) {
                var wb = X.read(bytes, { type: 'array' });
                return X.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, raw: false, defval: '' });
              })).then(function (rows) {
                var list = rowsToStudents(rows);
                if (!list.length) { failed.push(file.name); return; }
                return saveImported({ name: file.name.replace(/\.[^.]+$/, '').slice(0, 80), niveau: 'Autre', annee: defaultYear(), etablissement: prof().etablissement || '', students: list.slice(0, MAX_STUDENTS) });
              });
            }
            return saveImported(body);
          });
        }).catch(function () { failed.push(file.name); });
      });
    });
    function saveImported(body) {
      var same = state.classes.find(function (c) { return c.name === body.name && (c.annee || '') === (body.annee || ''); });
      if (same) {
        var sexByCode = {};
        (same.students || []).forEach(function (s) { if (s.m && s.s) sexByCode[s.m] = s.s; });
        body.students.forEach(function (s) { if (!s.s && sexByCode[s.m]) s.s = sexByCode[s.m]; });
      } else if (state.classes.length >= 30) { failed.push(body.name + ' (30 classes maximum)'); return; }
      return api().then(function (a) { return a.saveClass(same ? same.id : null, body); }).then(function (id) {
        var rec = Object.assign({}, same || {}, body, { id: id, updatedAtIso: new Date().toISOString() });
        if (same) { state.classes[state.classes.indexOf(same)] = rec; updated++; } else { state.classes.unshift(rec); created++; }
      });
    }
    chain.then(function () {
      renderClasses(); renderStats();
      var t = (created ? created + ' classe(s) créée(s)' : '') + (created && updated ? ', ' : '') + (updated ? updated + ' mise(s) à jour' : '');
      if (failed.length) t += (t ? '. ' : '') + 'Non importé(s) : ' + failed.join(', ');
      say(t || 'Aucune classe importée.', !failed.length && (created || updated));
    }).catch(function (er) { say(errMsg(er)); });
  }
  function renderStudents() {
    var st = state.cur.students;
    $('#espStudentCount').textContent = st.length + ' / ' + MAX_STUDENTS + ' élèves';
    $('#espStudents').innerHTML = st.length ? st.map(function (s, i) {
      return '<tr><td>' + (i + 1) + '</td>' +
        '<td><input aria-label="Code Massar" data-i="' + i + '" data-k="m" value="' + esc(s.m) + '" maxlength="20"></td>' +
        '<td><input aria-label="Nom" data-i="' + i + '" data-k="n" value="' + esc(s.n) + '" maxlength="80"></td>' +
        '<td><input aria-label="Prénom" data-i="' + i + '" data-k="p" value="' + esc(s.p) + '" maxlength="60"></td>' +
        '<td><select aria-label="Sexe" data-i="' + i + '" data-k="s"><option value=""></option><option value="G"' + (s.s === 'G' ? ' selected' : '') + '>G</option><option value="F"' + (s.s === 'F' ? ' selected' : '') + '>F</option></select></td>' +
        '<td><button type="button" class="esp-x" data-stu-del="' + i + '" aria-label="Retirer l’élève">✕</button></td></tr>';
    }).join('') : '<tr><td colspan="6" class="esp-empty">Liste vide : importez un fichier ou ajoutez des élèves un par un.</td></tr>';
  }
  function setClassMsg(t, ok) { var m = $('#espClassMsg'); m.textContent = t || ''; m.className = 'esp-msg' + (t ? (ok ? ' is-ok' : ' is-err') : ''); }

  function norm(s) { return String(s == null ? '' : s).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function sexOf(v) {
    var x = norm(v);
    if (/^(g|m|h|garcon|masculin|homme|male|ذكر)/.test(x) || x === '1') return 'G';
    if (/^(f|fille|feminin|femme|female|انثى|أنثى)/.test(x) || x === '2') return 'F';
    return '';
  }
  /** Turn rows (arrays of cells) into students. Finds the header row (Massar exports start with school info). */
  function rowsToStudents(rows) {
    var hi = -1, col = {};
    for (var r = 0; r < Math.min(rows.length, 25); r++) {
      var c = {};
      (rows[r] || []).forEach(function (cell, j) {
        var h = norm(cell);
        if (!h) return;
        if (c.full == null && /nom (et|&) prenom|nom complet|الاسم الكامل/.test(h)) c.full = j;
        else if (c.m == null && /massar|code|رقم/.test(h)) c.m = j;
        else if (c.p == null && /prenom|الاسم|الإسم/.test(h)) c.p = j;
        else if (c.n == null && (/^nom\b|nom de famille|^nom$|النسب/.test(h))) c.n = j;
        else if (c.s == null && /sexe|genre|النوع|الجنس/.test(h)) c.s = j;
      });
      if ((c.n != null && c.p != null) || c.full != null) { hi = r; col = c; break; }
    }
    var out = [];
    var data = hi >= 0 ? rows.slice(hi + 1) : rows;
    if (hi < 0) col = { n: 0, p: 1 };
    data.forEach(function (row) {
      if (!row) return;
      var get = function (j) { return j == null ? '' : String(row[j] == null ? '' : row[j]).trim(); };
      var n = get(col.n), p = get(col.p);
      if (col.full != null && !n && !p) {
        var parts = get(col.full).split(/\s+/);
        n = parts.shift() || ''; p = parts.join(' ');
      }
      if (!n && !p) return;
      if (/^(nom|prenom|total|effectif)/i.test(norm(n))) return;
      out.push({ m: get(col.m).slice(0, 20), n: n.slice(0, 60), p: p.slice(0, 60), s: sexOf(get(col.s)) });
    });
    return out;
  }
  function parseCsv(text) {
    var sep = (text.split('\n')[0].match(/;/g) || []).length >= (text.split('\n')[0].match(/,/g) || []).length ? ';' : ',';
    if (/\t/.test(text.split('\n')[0])) sep = '\t';
    return text.split(/\r?\n/).map(function (l) {
      var out = [], cur = '', q = false;
      for (var i = 0; i < l.length; i++) {
        var ch = l[i];
        if (ch === '"') { if (q && l[i + 1] === '"') { cur += '"'; i++; } else q = !q; }
        else if (ch === sep && !q) { out.push(cur); cur = ''; } else cur += ch;
      }
      out.push(cur);
      return out;
    });
  }
  var xlsxP = null;
  function loadXlsx() {
    if (window.XLSX) return Promise.resolve(window.XLSX);
    if (!xlsxP) xlsxP = new Promise(function (res, rej) {
      var s = document.createElement('script');
      s.src = '/assets/vendor/xlsx-0.20.3.full.min.js';
      s.onload = function () { res(window.XLSX); };
      s.onerror = function () { xlsxP = null; rej(new Error('xlsx')); };
      document.head.appendChild(s);
    });
    return xlsxP;
  }
  function importFile(file) {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) return setClassMsg('Fichier trop lourd (5 Mo maximum).');
    setClassMsg('Lecture du fichier…', true);
    if (/\.xlsx$/i.test(file.name) && window.PEPSMassar) {
      file.arrayBuffer().then(function (buf) {
        var bytes = new Uint8Array(buf);
        return window.PEPSMassar.parse(bytes).then(function (info) {
          if (!info) return importGeneric(file);
          var body = massarToClass(info, bytes, file.name);
          var sexByCode = {};
          state.cur.students.forEach(function (s) { if (s.m && s.s) sexByCode[s.m] = s.s; });
          body.students.forEach(function (s) { if (sexByCode[s.m]) s.s = sexByCode[s.m]; });
          state.cur.students = body.students;
          if (body.massar) { state.cur.massar = body.massar; state.cur.massarNew = true; }
          renderMassarInfo(); renderStudents();
          setClassMsg('Fichier Massar reconnu : ' + body.students.length + ' élèves. Indiquez le sexe (G/F) si besoin, puis enregistrez.', true);
        });
      }).catch(function () { setClassMsg('Impossible de lire ce fichier.'); });
      return;
    }
    importGeneric(file);
  }
  function importGeneric(file) {
    var isCsv = /\.(csv|txt)$/i.test(file.name);
    var p = isCsv
      ? file.text().then(parseCsv)
      : Promise.all([loadXlsx(), file.arrayBuffer()]).then(function (r) {
        var wb = r[0].read(r[1], { type: 'array' });
        var ws = wb.Sheets[wb.SheetNames[0]];
        return r[0].utils.sheet_to_json(ws, { header: 1, raw: false, defval: '' });
      });
    p.then(function (rows) {
      var list = rowsToStudents(rows);
      if (!list.length) return setClassMsg('Aucun élève trouvé. Vérifiez que le fichier contient les colonnes Nom et Prénom.');
      var replace = state.cur.students.length && confirm('Remplacer la liste actuelle (' + state.cur.students.length + ' élèves) ?\nOK = remplacer · Annuler = ajouter à la suite');
      var base = replace ? [] : state.cur.students;
      var merged = base.concat(list).slice(0, MAX_STUDENTS);
      state.cur.students = merged;
      renderStudents();
      setClassMsg(list.length + ' élève(s) importé(s)' + (base.length + list.length > MAX_STUDENTS ? ' (limité à ' + MAX_STUDENTS + ')' : '') + '. Pensez à enregistrer.', true);
    }).catch(function () { setClassMsg('Impossible de lire ce fichier. Essayez un export Excel (.xlsx, .xls) ou CSV.'); });
  }
  function exportCsv() {
    var c = state.cur;
    var lines = [['N°', 'Code Massar', 'Nom', 'Prénom', 'Sexe']].concat(c.students.map(function (s, i) { return [i + 1, s.m, s.n, s.p, s.s]; }));
    var csv = '\ufeff' + lines.map(function (l) { return l.map(function (v) { v = String(v == null ? '' : v); return /[;"\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(';'); }).join('\r\n');
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    a.download = 'classe-' + norm(c.name).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.csv';
    document.body.appendChild(a); a.click(); a.remove();
  }

  /* ---------- favourites ---------- */
  function renderFavs() {
    var list = (state.data && state.data.favorites) || [];
    var q = norm(($('#favSearch') || {}).value || '');
    var shown = list.filter(function (f) { return !q || norm(f.t + ' ' + f.c).indexOf(q) >= 0; });
    var box = $('#espFavList');
    if (!list.length) {
      box.innerHTML = '<div class="esp-emptybox"><strong>Aucun favori enregistré.</strong><p>Sur chaque article, outil ou document, cliquez sur « ☆ Ajouter aux favoris » ou ouvrez le menu de votre profil (cercle en haut à droite) et choisissez « Ajouter cette page aux favoris ».</p></div>';
      return;
    }
    var groups = {};
    shown.forEach(function (f) { (groups[f.c || 'Articles'] = groups[f.c || 'Articles'] || []).push(f); });
    box.innerHTML = Object.keys(groups).sort().map(function (g) {
      return '<h3 class="esp-h3">' + esc(g) + ' <span class="esp-muted">(' + groups[g].length + ')</span></h3><ul class="esp-favs">' +
        groups[g].map(function (f) {
          return '<li><a href="' + esc(f.u) + '">' + esc(f.t) + '</a><span class="esp-muted">' + esc(fmtDate(f.d)) + '</span><button type="button" class="esp-x" data-fav-del="' + esc(f.u) + '" aria-label="Retirer des favoris">✕</button></li>';
        }).join('') + '</ul>';
    }).join('') || '<p class="esp-empty">Aucun favori ne correspond à « ' + esc(q) + ' ».</p>';
  }

  /* ---------- exam preparation ---------- */
  function renderPrep() {
    var q = (state.data && state.data.qcm) || {};
    var lv = prepLevel();
    var g = $('#prepGauge');
    g.style.setProperty('--p', lv.pct);
    g.className = 'esp-gauge ' + lv.cls;
    $('#prepPct').textContent = lv.n ? lv.pct + ' %' : '0 %';
    $('#prepLabel').textContent = lv.label;
    $('#prepCount').textContent = lv.n ? lv.n + ' QCM travaillé' + (lv.n > 1 ? 's' : '') : 'Faites un premier QCM pour mesurer votre niveau.';
    var mods = {};
    Object.keys(q).forEach(function (k) { var m = q[k].m || 'Concours'; (mods[m] = mods[m] || []).push(q[k].best || 0); });
    var ORDER = ['Didactique', 'Spécialité', 'Sciences de l’éducation', 'Concours'];
    $('#prepModules').innerHTML = ORDER.map(function (m) {
      var arr = mods[m] || [];
      var v = arr.length ? Math.round(arr.reduce(function (a, b) { return a + b; }, 0) / arr.length) : 0;
      return '<div class="esp-bar"><div class="esp-bar-top"><span>' + esc(m) + '</span><strong>' + (arr.length ? v + ' %' : '—') + '</strong></div><div class="esp-bar-track"><span style="width:' + v + '%"></span></div></div>';
    }).join('');
    var keys = Object.keys(q).sort(function (a, b) { return String(q[b].d).localeCompare(String(q[a].d)); });
    $('#prepTable').innerHTML = keys.length ? keys.map(function (k) {
      var r = q[k];
      return '<tr><td><a href="/' + esc(k) + '.html">' + esc(r.t || k) + '</a><small class="esp-muted">' + esc(r.m || '') + '</small></td><td>' + (r.n || 1) + '</td><td><strong>' + (r.best || 0) + ' %</strong></td><td>' + (r.last || 0) + ' %</td><td>' + esc(fmtDate(r.d)) + '</td></tr>';
    }).join('') : '<tr><td colspan="5" class="esp-empty">Aucun résultat enregistré. Vos scores s’ajoutent ici automatiquement à la fin de chaque QCM.</td></tr>';
    var weak = keys.filter(function (k) { return (q[k].best || 0) < 70; }).slice(0, 3);
    var todo = QCM_CATALOG.filter(function (c) { return !q[c[0]]; }).slice(0, 4);
    $('#prepNext').innerHTML =
      weak.map(function (k) { return '<li>🔁 Refaire <a href="/' + esc(k) + '.html">' + esc(q[k].t || k) + '</a> (meilleur score ' + (q[k].best || 0) + ' %)</li>'; }).join('') +
      todo.map(function (c) { return '<li>🆕 Commencer <a href="/' + c[0] + '.html">' + esc(c[1]) + '</a> (' + esc(c[2]) + ')</li>'; }).join('') ||
      '<li>🏆 Tous vos QCM dépassent 70 %. Passez l’<a href="/qcm-150-questions-crmef-eps.html">examen blanc de 150 questions</a> en conditions réelles.</li>';
  }

  /* ---------- profile ---------- */
  function renderInfos() {
    var f = $('#formInfos'), p = prof();
    ['displayName', 'statut', 'cycle', 'matiere', 'etablissement', 'ville', 'region', 'experience', 'concoursCible', 'dateConcours'].forEach(function (k) {
      if (f[k]) f[k].value = p[k] || (k === 'displayName' ? (state.user.displayName || '') : '');
    });
    f.email.value = state.user.email || '';
    var prov = (state.user.providerData || []).map(function (x) { return x.providerId === 'google.com' ? 'Google' : 'e-mail et mot de passe'; });
    $('#espProvider').textContent = 'Connexion par ' + (prov.join(', ') || 'e-mail') + ' · compte créé le ' + fmtDate(state.data.createdAtIso);
  }
  function setInfoMsg(id, t, ok) { var m = $(id); m.textContent = t || ''; m.className = 'esp-msg' + (t ? (ok ? ' is-ok' : ' is-err') : ''); }

  function bindEspace() {
    document.addEventListener('click', function (e) {
      var t;
      if ((t = e.target.closest('[data-class-open]'))) openClass(t.getAttribute('data-class-open'));
      else if ((t = e.target.closest('[data-class-del]'))) {
        var id = t.getAttribute('data-class-del');
        var c = state.classes.find(function (x) { return x.id === id; });
        if (!c || !confirm('Supprimer définitivement la classe « ' + c.name + ' » et sa liste d’élèves ?')) return;
        api().then(function (a) { return a.deleteClass(id); }).then(function () {
          state.classes = state.classes.filter(function (x) { return x.id !== id; });
          renderClasses(); renderStats();
        }).catch(function (er) { alert(errMsg(er)); });
      } else if ((t = e.target.closest('[data-stu-del]'))) {
        state.cur.students.splice(+t.getAttribute('data-stu-del'), 1); renderStudents();
      } else if ((t = e.target.closest('[data-fav-del]'))) {
        var u = t.getAttribute('data-fav-del');
        api().then(function (a) {
          var list = (state.data.favorites || []).filter(function (f) { return f.u !== u; });
          return a.save({ favorites: list }).then(function () { state.data.favorites = list; });
        }).then(function () {
          lsSet('profeps_favs', state.data.favorites.map(function (f) { return f.u; }));
          renderFavs(); renderStats();
        }).catch(function (er) { alert(errMsg(er)); });
      }
    });
    $('#espStudents').addEventListener('input', function (e) {
      var el = e.target, i = el.getAttribute('data-i');
      if (i == null || !state.cur) return;
      state.cur.students[+i][el.getAttribute('data-k')] = el.value;
    });
    $('#espStudents').addEventListener('change', function (e) {
      var el = e.target, i = el.getAttribute('data-i');
      if (i == null || !state.cur) return;
      state.cur.students[+i][el.getAttribute('data-k')] = el.value;
    });
    $('#espClassNew').addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target;
      var data = { name: f.name.value.trim().slice(0, 80), niveau: f.niveau.value, annee: f.annee.value.trim().slice(0, 12), etablissement: (f.etablissement.value.trim() || prof().etablissement || '').slice(0, 120), students: [] };
      if (!data.name) return;
      if (state.classes.length >= 30) return alert('30 classes maximum par compte.');
      f.querySelector('button').disabled = true;
      api().then(function (a) { return a.saveClass(null, data); }).then(function (id) {
        data.id = id; data.updatedAtIso = new Date().toISOString();
        state.classes.unshift(data);
        f.reset(); f.annee.value = defaultYear();
        renderClasses(); renderStats(); openClass(id);
      }).catch(function (er) { alert(errMsg(er)); }).then(function () { f.querySelector('button').disabled = false; });
    });
    $('#btnAddStudent').addEventListener('click', function () {
      if (state.cur.students.length >= MAX_STUDENTS) return setClassMsg(MAX_STUDENTS + ' élèves maximum par classe.');
      state.cur.students.push({ m: '', n: '', p: '', s: '' });
      renderStudents();
      var ins = $$('#espStudents input[data-k="n"]'); if (ins.length) ins[ins.length - 1].focus();
    });
    $('#fileImport').addEventListener('change', function (e) { importFile(e.target.files[0]); e.target.value = ''; });
    $('#fileMassarMulti').addEventListener('change', function (e) { importMassarFiles(e.target.files); e.target.value = ''; });
    $('#espMassarInfo').addEventListener('click', function (e) {
      if (!e.target.closest('[data-massar-dl]') || !state.cur || !state.cur.massar) return;
      window.PEPSMassar.download(window.PEPSMassar.fromB64(state.cur.massar.file), state.cur.massar.fname || 'export_massar.xlsx');
    });
    $('#btnExportCsv').addEventListener('click', exportCsv);
    $('#btnCloseClass').addEventListener('click', function () { closeClass(); renderClasses(); });
    $('#btnSaveClass').addEventListener('click', function () {
      var f = $('#formClassMeta'), c = state.cur;
      c.name = f.name.value.trim().slice(0, 80) || c.name; c.niveau = f.niveau.value; c.annee = f.annee.value.trim().slice(0, 12); c.etablissement = f.etablissement.value.trim().slice(0, 120);
      c.students = c.students.filter(function (s) { return (s.n || s.p || s.m); }).map(function (s) {
        var o = { m: String(s.m || '').trim().slice(0, 20), n: String(s.n || '').trim().slice(0, 80), p: String(s.p || '').trim().slice(0, 60), s: s.s === 'G' || s.s === 'F' ? s.s : '' };
        if (s.r) o.r = +s.r;
        if (s.id) o.id = String(s.id).slice(0, 20);
        return o;
      }).slice(0, MAX_STUDENTS);
      var body = { name: c.name, niveau: c.niveau, annee: c.annee, etablissement: c.etablissement, students: c.students };
      if (c.massarNew && c.massar) { body.massar = c.massar; c.massarNew = false; }
      setClassMsg('Enregistrement…', true);
      api().then(function (a) { return a.saveClass(c.id, body); }).then(function () {
        var i = state.classes.findIndex(function (x) { return x.id === c.id; });
        var saved = Object.assign({}, state.classes[i], body, { updatedAtIso: new Date().toISOString() });
        state.classes[i] = saved;
        renderStudents(); renderStats();
        setClassMsg('✔ Classe enregistrée (' + c.students.length + ' élèves).', true);
      }).catch(function (er) { setClassMsg(errMsg(er)); });
    });
    $('#favSearch').addEventListener('input', renderFavs);
    $('#formInfos').addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target, p = {};
      ['displayName', 'statut', 'cycle', 'matiere', 'etablissement', 'ville', 'region', 'experience', 'concoursCible', 'dateConcours'].forEach(function (k) {
        p[k] = String(f[k].value || '').trim().slice(0, k === 'etablissement' ? 120 : 80);
      });
      p.email = state.user.email || '';
      setInfoMsg('#espInfoMsg', 'Enregistrement…', true);
      api().then(function (a) { return a.save({ profile: p }); }).then(function () {
        state.data.profile = p;
        renderHello(); renderStats();
        setInfoMsg('#espInfoMsg', '✔ Informations enregistrées.', true);
      }).catch(function (er) { setInfoMsg('#espInfoMsg', errMsg(er)); });
    });
    $('#btnResendVerify').addEventListener('click', function (e) {
      e.target.disabled = true;
      api().then(function (a) { return a.resendVerification(); }).then(function () { e.target.textContent = 'E-mail envoyé ✔'; })
        .catch(function (er) { e.target.disabled = false; alert(errMsg(er)); });
    });
    $('#btnPwd').addEventListener('click', function () {
      api().then(function (a) { return a.resetPassword(state.user.email); })
        .then(function () { setInfoMsg('#espAccMsg', 'Un lien pour changer votre mot de passe a été envoyé à ' + state.user.email + '.', true); })
        .catch(function (er) { setInfoMsg('#espAccMsg', errMsg(er)); });
    });
    $('#btnExport').addEventListener('click', function () {
      api().then(function (a) { return a.exportAll(); }).then(function (d) {
        var a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([JSON.stringify(d, null, 2)], { type: 'application/json' }));
        a.download = 'mes-donnees-profeps.json';
        document.body.appendChild(a); a.click(); a.remove();
      }).catch(function (er) { setInfoMsg('#espAccMsg', errMsg(er)); });
    });
    $('#btnDelete').addEventListener('click', function () {
      var v = prompt('Cette action supprime définitivement votre compte, vos classes, vos favoris et vos résultats.\nTapez SUPPRIMER pour confirmer.');
      if (v !== 'SUPPRIMER') return;
      api().then(function (a) { return a.deleteAccount(); }).then(function () {
        try { localStorage.removeItem('profeps_favs'); localStorage.removeItem('profeps_qcm_pending'); } catch (e) { /* ignore */ }
        alert('Votre compte a été supprimé.');
        location.href = '/';
      }).catch(function (er) { setInfoMsg('#espAccMsg', errMsg(er)); });
    });
    $('#btnLogout').addEventListener('click', function () {
      api().then(function (a) { return a.signOut(); }).then(function () {
        try { localStorage.removeItem('profeps_favs'); } catch (e) { /* ignore */ }
        location.href = '/';
      });
    });
    var fy = $('#espClassNew'); if (fy) fy.annee.value = defaultYear();
  }
  function defaultYear() {
    var d = new Date(), y = d.getFullYear();
    return d.getMonth() >= 7 ? y + '-' + (y + 1) : (y - 1) + '-' + y;
  }

  function start() {
    if (page === 'connexion') initConnexion();
    else if (page === 'espace') initEspace();
  }
  // profeps-account.js (also deferred) comes later in the page: wait until every deferred script has run.
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
  window.__pepsEspaceTest = { rowsToStudents: rowsToStudents, parseCsv: parseCsv };
})();
