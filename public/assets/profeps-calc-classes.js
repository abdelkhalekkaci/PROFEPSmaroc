/* ProfEPS — note calculator: saved classes + official Massar export (2026-12-25).
 * Loaded after the calculator's main script on calculateur-note-eps-maroc.html.
 *  - "Classe" menu: the class shown, the other classes graded in this browser (kept with their notes) and, for signed-in
 *    users, the classes saved in Mon espace. Changing class never loses the notes of the one shown.
 *  - Importing a Massar "export notes CC" file keeps the original file (local) so the export can rewrite it.
 *  - "Export Massar": asks which devoir (Devoir 1, 2, 3…) and returns the SAME Massar file with only that note column filled.
 * Uses the calculator's globals: classStudents, currentClassName, currentNiveau, currentAps, hasImportedExcelNames,
 * normalizeStudentObj, getBaremeConfig, getStudentScores, saveStateToStorage, renderClassGridTable, switchCalcMode,
 * showToast, onConfigChange, closeCompletedExportModal, runCompletedExport, handleExcelFileSelect, MAX_CLASS_STUDENTS. */
(function () {
  'use strict';
  if (typeof normalizeStudentObj !== 'function' || typeof getStudentScores !== 'function') return;
  var LINK = 'profeps_calc_massar';
  var M = function () { return window.PEPSMassar; };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function getLink() { try { return JSON.parse(localStorage.getItem(LINK) || 'null'); } catch (e) { return null; } }
  function setLink(v) {
    try { if (v) localStorage.setItem(LINK, JSON.stringify(v)); else localStorage.removeItem(LINK); }
    catch (e) { showToast('Fichier Massar trop lourd pour être gardé dans ce navigateur : il vous sera redemandé à l’export.'); }
  }
  function signedIn() { try { return !!(JSON.parse(localStorage.getItem('profeps_user') || 'null') || {}).uid; } catch (e) { return false; } }
  var NIV_CALC = { '1AC': '1AC', '2AC': '2AC', '3AC': '3AC', TC: 'TC', '1Bac': '1AB', '2Bac': '2AB' };

  /* keep the Massar code (ref) on each pupil */
  var origNormalize = normalizeStudentObj;
  window.normalizeStudentObj = function (st, cfg) {
    var o = origNormalize(st, cfg);
    if (st && st.ref) o.ref = String(st.ref).slice(0, 20);
    return o;
  };

  /* ---------- other classes of this browser, kept with their notes ---------- */
  var OTHERS = 'profeps_calc_classes', saved = [], savedState = '';
  function getOthers() { try { var a = JSON.parse(localStorage.getItem(OTHERS) || '[]'); return Array.isArray(a) ? a.filter(function (c) { return c && c.name && Array.isArray(c.students); }) : []; } catch (e) { return []; } }
  function same(a, b) { return String(a).trim().toLowerCase() === String(b).trim().toLowerCase(); }
  function isBlank() {
    var s = classStudents[0];
    return !classStudents.length || (classStudents.length === 1 && !hasImportedExcelNames && currentClassName === 'Classe 1' && s.nom === 'Élève' && !s.rawPerf && !s.perfScore);
  }
  /** Keeps the class shown in the list; `without` = index of the class about to be shown. False if the browser storage is full. */
  function keepCurrent(without) {
    var list = getOthers();
    if (without != null) list.splice(without, 1);
    if (!isBlank()) list.push({ name: currentClassName, niveau: currentNiveau, aps: currentAps, imported: hasImportedExcelNames, students: classStudents, link: getLink() });
    try { localStorage.setItem(OTHERS, JSON.stringify(list)); return true; }
    catch (e) { showToast('Mémoire du navigateur pleine : la classe affichée n’a pas été remplacée. Exportez-la, puis réinitialisez-la.'); return false; }
  }
  function freeName(name) {
    var base = String(name || 'Classe 1').trim().slice(0, 54) || 'Classe 1', out = base, n = 2, list = getOthers();
    while (list.some(function (c) { return same(c.name, out); })) out = base + ' (' + n++ + ')';
    return out;
  }
  /** Before another list replaces the grid: returns the name to use, or null if nothing may be replaced. */
  function prepareReplace(name) {
    if (same(name, currentClassName)) return currentClassName;
    if (!keepCurrent()) return null;
    setLink(null);
    return freeName(name);
  }
  function showOther(i) {
    var c = getOthers()[i];
    if (!c || !keepCurrent(i)) return;
    classStudents = [];
    document.getElementById('selNiveau').value = c.niveau;
    document.getElementById('selAps').value = c.aps;
    onConfigChange();
    var cfg = getBaremeConfig(currentNiveau, currentAps);
    currentClassName = c.name;
    hasImportedExcelNames = !!c.imported;
    classStudents = c.students.map(function (s) { return normalizeStudentObj(s, cfg); });
    setLink(c.link || null);
    onConfigChange();
    showToast('Classe « ' + c.name + ' » affichée.');
  }

  function fillGrid(name, students, niveau) {
    var title = prepareReplace(name || 'Classe 1');
    if (title === null) return null;
    if (niveau && NIV_CALC[niveau]) {
      var sel = document.getElementById('selNiveau');
      if (sel && sel.value !== NIV_CALC[niveau]) { sel.value = NIV_CALC[niveau]; try { onConfigChange(); } catch (e) { /* keep going */ } }
    }
    var cfg = getBaremeConfig(currentNiveau, currentAps);
    currentClassName = title;
    classStudents = students.slice(0, MAX_CLASS_STUDENTS).map(function (s) {
      return normalizeStudentObj({ nom: s.nom, sexe: s.sexe === 'F' || s.sexe === 'G' ? s.sexe : inferGenderFromName(s.nom), status: 'OK', rawPerf: '', perfScore: 0, ref: s.ref || '' }, cfg);
    });
    hasImportedExcelNames = true;
    saveStateToStorage();
    switchCalcMode('classe');
    if (typeof renderClassGridTable === 'function') renderClassGridTable();
    return Math.min(students.length, MAX_CLASS_STUDENTS);
  }

  /* ---------- modal helper (reuses the calculator's modal styles) ---------- */
  function modal(id, title, sub, bodyHtml) {
    var m = document.getElementById(id);
    if (!m) {
      m = document.createElement('div');
      m.className = 'excel-modal-backdrop';
      m.id = id;
      m.setAttribute('role', 'dialog');
      m.setAttribute('aria-modal', 'true');
      document.body.appendChild(m);
      m.addEventListener('click', function (e) { if (e.target === m || e.target.closest('[data-cc-close]')) m.classList.remove('open'); });
    }
    m.innerHTML = '<div class="excel-modal-dialog" style="max-width:560px;"><div style="display:flex;justify-content:space-between;align-items:flex-start;gap:.75rem;">' +
      '<div><h3 style="margin:0;font-size:1.05rem;font-weight:800;color:#1E3A8A;">' + esc(title) + '</h3>' + (sub ? '<p style="margin:.2rem 0 0;font-size:.8rem;color:var(--ink-muted);">' + sub + '</p>' : '') + '</div>' +
      '<button type="button" class="c-btn subtle" data-cc-close>Fermer</button></div><div class="pcc-body" style="margin-top:.9rem;">' + bodyHtml + '</div></div>';
    m.classList.add('open');
    return m;
  }

  /* ---------- 1. "Classe" menu ---------- */
  function openLogin() {
    modal('pccClasses', 'Mes classes enregistrées', '', '<p style="font-size:.9rem">Connectez-vous pour retrouver les classes enregistrées dans votre espace.</p><p style="display:flex;gap:.5rem;flex-wrap:wrap"><a class="c-btn primary" href="/connexion.html?mode=connexion&amp;next=%2Fcalculateur-note-eps-maroc.html">Connexion</a><a class="c-btn" href="/connexion.html?mode=inscription&amp;next=%2Fcalculateur-note-eps-maroc.html">Créer un compte</a></p>');
  }
  function loadSaved() {
    if (!signedIn() || !window.PEPSAccount) return;
    savedState = 'load'; refresh();
    window.PEPSAccount.loadAuth().then(function (api) {
      return api.ready().then(function (u) { if (!u) throw new Error('signed out'); return api.listClasses(); });
    }).then(function (list) { saved = list; savedState = 'ok'; refresh(); })
      .catch(function () { savedState = 'err'; refresh(); });
  }
  function pickSaved(c) {
    var studs = (c.students || []).map(function (s) { return { nom: [s.n, s.p].filter(Boolean).join(' ').trim() || 'Élève', sexe: s.s, ref: s.m }; });
    if (!studs.length) { showToast('La classe « ' + c.name + ' » n’a pas encore d’élèves. Ajoutez-les dans Mon espace.'); return; }
    var nb = fillGrid(c.name, studs, c.niveau);
    if (nb === null) return;
    if (c.massar && c.massar.file) {
      setLink({ fname: c.massar.fname, b64: c.massar.file, sheetPath: c.massar.sheetPath, devoirs: c.massar.devoirs, session: c.massar.session,
        className: c.name, classId: c.id, rows: (c.students || []).map(function (s) { return { r: s.r, m: s.m, n: [s.n, s.p].filter(Boolean).join(' ') }; }) });
    } else setLink(null);
    showToast(nb + ' élève(s) de « ' + c.name + ' » chargés' + (studs.length > nb ? ' (limité à ' + MAX_CLASS_STUDENTS + ')' : '') + '.');
  }
  function askName(title, value, onOk) {
    var m = modal('pccNom', title, '', '<form class="cfg-group"><label for="pccNomInp">Nom de la classe</label><input id="pccNomInp" class="cfg-input" maxlength="54" required placeholder="Ex : TCLSHF-1" value="' + esc(value) + '"><button type="submit" class="c-btn primary" style="margin-top:.8rem">Enregistrer</button></form>');
    var inp = m.querySelector('input');
    m.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault();
      var v = inp.value.trim();
      if (!v) return;
      if (getOthers().some(function (c) { return same(c.name, v); })) { showToast('Une autre classe porte déjà ce nom.'); return; }
      m.classList.remove('open');
      onOk(v);
    });
    inp.focus(); inp.select();
  }
  function newClass(name) {
    if (same(name, currentClassName)) { showToast('Cette classe est déjà affichée.'); return; }
    if (prepareReplace(name) === null) return;
    currentClassName = name;
    hasImportedExcelNames = false;
    classStudents = [normalizeStudentObj({ nom: 'Élève', sexe: 'G', status: 'OK', rawPerf: '', perfScore: 0 }, getBaremeConfig(currentNiveau, currentAps))];
    saveStateToStorage();
    renderClassGridTable();
  }
  function nb(n) { return n + ' élève' + (n > 1 ? 's' : ''); }
  function group(label, html) { return html ? '<optgroup label="' + label + '">' + html + '</optgroup>' : ''; }
  var lastHtml = '';
  function refresh() {
    var sel = document.getElementById('selClasse');
    if (!sel) return;
    var others = getOthers();
    var known = function (c) { return same(c.name, currentClassName) || others.some(function (o) { return same(o.name, c.name); }); };
    var html = '<option value="cur">' + esc(currentClassName) + ' (' + nb(classStudents.length) + ')</option>' +
      group('Déjà ouvertes, avec leurs notes', others.map(function (c, i) { return '<option value="o' + i + '">' + esc(c.name) + ' (' + nb(c.students.length) + ')</option>'; }).join('')) +
      group('Mon espace', savedState === 'load' ? '<option disabled>Chargement…</option>' : saved.map(function (c, i) {
        return known(c) ? '' : '<option value="s' + i + '">' + esc(c.name) + ' (' + nb((c.students || []).length) + ')</option>';
      }).join('')) +
      group('Autres choix', '<option value="new">Nouvelle classe</option>' +
        (signedIn() && savedState !== 'err' ? '<option value="manage">Gérer mes classes dans Mon espace</option>' : '<option value="login">Se connecter pour voir mes classes</option>'));
    if (html !== lastHtml) { sel.innerHTML = html; lastHtml = html; }
    sel.value = 'cur';
  }
  function onPick() {
    var v = this.value, i = +v.slice(1);
    this.value = 'cur';
    if (v === 'new') askName('Nouvelle classe', '', newClass);
    else if (v === 'login') openLogin();
    else if (v === 'manage') location.href = '/mon-espace.html#classes';
    else if (v[0] === 'o') showOther(i);
    else if (v[0] === 's') pickSaved(saved[i]);
  }

  /* ---------- 2. Massar file at import ---------- */
  var origHandle = window.handleExcelFileSelect;
  window.handleExcelFileSelect = function (event) {
    var file = event && event.target && event.target.files && event.target.files[0];
    if (!file || !/\.xlsx$/i.test(file.name) || !M()) return origHandle(event);
    file.arrayBuffer().then(function (buf) {
      return M().parse(buf).then(function (info) {
        if (!info) return origHandle(event);
        var studs = info.students.map(function (s) { return { nom: s.n, ref: s.m }; });
        var nb = fillGrid(info.meta.classe || file.name.replace(/\.xlsx$/i, ''), studs, info.meta.niveauCode);
        event.target.value = '';
        if (nb === null) return;
        setLink({ fname: file.name, b64: M().toB64(new Uint8Array(buf)), sheetPath: info.sheetPath, devoirs: info.devoirs, session: info.meta.session || '',
          className: currentClassName, rows: info.students.map(function (s) { return { r: s.row, m: s.m, n: s.n }; }) });
        var inconnus = studs.slice(0, nb).filter(function (s) { return !detectGenderFromName(s.nom); }).length;
        showToast('Fichier Massar reconnu : ' + nb + ' élèves importés, sexe rempli selon le prénom.' + (inconnus ? ' ' + inconnus + ' prénom(s) non reconnu(s), mis en G : vérifiez-les.' : ''));
      });
    }).catch(function () { origHandle(event); });
  };

  /* ---------- 3. Massar export with devoir choice ---------- */
  var origRun = window.runCompletedExport;
  window.runCompletedExport = function (type) {
    if (type !== 'massar' || !M()) return origRun(type);
    try { closeCompletedExportModal(); } catch (e) { /* ignore */ }
    openMassarExport(getLink());
  };

  function openMassarExport(link, info) {
    var hasFile = !!(link && link.b64);
    var devoirs = (info && info.devoirs) || (link && link.devoirs) || [];
    var fileBlock = hasFile
      ? '<div style="padding:.65rem .8rem;border-radius:10px;background:#ECFDF5;border:1px solid #A7F3D0;font-size:.86rem">✔ Fichier Massar : <b>' + esc(link.fname) + '</b>' + (link.session ? ' · ' + esc(link.session) : '') + '<br><button type="button" class="c-btn subtle" data-cc-file style="margin-top:.4rem;padding:.3rem .6rem;font-size:.78rem">Utiliser un autre fichier Massar</button></div>'
      : '<div style="padding:.65rem .8rem;border-radius:10px;background:#FFF8E1;border:1px solid #FFE08A;font-size:.86rem">Choisissez le fichier exporté de Massar pour cette classe (export_notesCC_….xlsx). Le même fichier vous sera rendu, avec les notes remplies.<br><button type="button" class="c-btn primary" data-cc-file style="margin-top:.5rem">📂 Choisir le fichier Massar</button></div>';
    var devBlock = devoirs.length
      ? '<p style="margin:1rem 0 .45rem;font-weight:800;font-size:.92rem">Quel devoir voulez-vous remplir ?</p><div style="display:grid;gap:.45rem">' + devoirs.map(function (d) {
        return '<label style="display:flex;gap:.6rem;align-items:center;padding:.6rem .75rem;border:1.5px solid #CBD5E1;border-radius:10px;cursor:pointer"><input type="radio" name="pccDevoir" value="' + esc(d.col) + '"> <span><b>Devoir ' + d.n + '</b> <span lang="ar" dir="rtl">' + esc(d.label) + '</span></span></label>';
      }).join('') + '</div>'
      : '';
    var m = modal('pccMassar', 'Export Massar (.xlsx)', 'Le fichier Massar d’origine est rempli avec les notes /20 de la grille, dans la colonne du devoir choisi.',
      fileBlock + devBlock +
      '<p style="margin:.8rem 0 0;font-size:.78rem;color:var(--ink-muted)">Chaque élève est retrouvé par son code Massar, sinon par son nom. Les autres colonnes et les autres devoirs ne sont pas modifiés.</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.5rem;margin-top:1rem"><button type="button" class="c-btn primary" data-cc-go' + (devoirs.length ? '' : ' disabled') + '>⬇ Télécharger le fichier Massar rempli</button>' +
      '<button type="button" class="c-btn subtle" data-cc-old>Ancien format (tableau récapitulatif)</button></div>' +
      '<input type="file" accept=".xlsx" data-cc-input style="display:none">');
    var input = m.querySelector('[data-cc-input]');
    m.querySelector('[data-cc-file]').addEventListener('click', function () { input.click(); });
    input.addEventListener('change', function () {
      var f = input.files[0];
      if (!f) return;
      f.arrayBuffer().then(function (buf) {
        return M().parse(buf).then(function (inf) {
          if (!inf) { showToast('Ce fichier n’est pas un export de notes Massar (export_notesCC_….xlsx).'); return; }
          var l = { fname: f.name, b64: M().toB64(new Uint8Array(buf)), sheetPath: inf.sheetPath, devoirs: inf.devoirs, session: inf.meta.session || '',
            className: currentClassName, rows: inf.students.map(function (s) { return { r: s.row, m: s.m, n: s.n }; }) };
          setLink(l);
          openMassarExport(l, inf);
        });
      }).catch(function () { showToast('Lecture du fichier impossible.'); });
    });
    m.querySelector('[data-cc-old]').addEventListener('click', function () { m.classList.remove('open'); origRun('massar'); });
    var go = m.querySelector('[data-cc-go]');
    go.addEventListener('click', function () {
      var pick = m.querySelector('input[name="pccDevoir"]:checked');
      if (!hasFile) { showToast('Choisissez d’abord le fichier Massar.'); return; }
      if (!pick) { showToast('Choisissez le numéro du devoir à remplir.'); return; }
      go.disabled = true;
      doExport(link, pick.value).then(function (res) {
        m.classList.remove('open');
        var d = devoirs.find(function (x) { return x.col === pick.value; });
        var msg = res.written + ' note(s) écrite(s) dans le Devoir ' + (d ? d.n : '') + '.';
        if (res.missing.length) msg += ' Non trouvés dans le fichier : ' + res.missing.slice(0, 4).join(', ') + (res.missing.length > 4 ? '…' : '') + '.';
        showToast(msg);
        if (res.missing.length) setTimeout(function () { alert('Élèves de la grille absents du fichier Massar (' + res.missing.length + ') :\n\n' + res.missing.join('\n') + '\n\nVérifiez l’orthographe des noms ou réimportez la liste depuis Massar.'); }, 300);
      }).catch(function () { go.disabled = false; showToast('Export impossible : fichier Massar illisible.'); });
    });
  }

  function doExport(link, col) {
    var cfg = getBaremeConfig(currentNiveau, currentAps);
    var byCode = {}, byName = {};
    (link.rows || []).forEach(function (r) { if (r.m) byCode[String(r.m).toUpperCase()] = r.r; byName[M().normName(r.n)] = r.r; });
    var notes = {}, missing = [], written = 0;
    classStudents.forEach(function (st) {
      var row = (st.ref && byCode[String(st.ref).toUpperCase()]) || byName[M().normName(st.nom)];
      if (!row) { if (st.nom && st.nom !== 'Élève') missing.push(st.nom); return; }
      var sc = getStudentScores(st, cfg);
      var v = (st.status === 'OK' && sc.total != null) ? Math.round(sc.total * 100) / 100 : null;
      notes[row] = v;
      if (v != null) written++;
    });
    var bytes = M().fromB64(link.b64);
    return M().fill(bytes, { sheetPath: link.sheetPath }, col, notes).then(function (res) {
      M().download(res.bytes, link.fname || 'export_notesCC.xlsx');
      return { written: written, missing: missing };
    });
  }

  /* ---------- UI ---------- */
  function mountUi() {
    var sel = document.getElementById('selClasse');
    if (sel) {
      sel.addEventListener('change', onPick);
      document.getElementById('btnRenameClasse').addEventListener('click', function () { askName('Renommer la classe', currentClassName, onClassNameChange); });
      refresh();
      loadSaved();
    }
    var mb = document.querySelector('#exportCompletedModal [onclick="runCompletedExport(\'massar\')"] small');
    if (mb) mb.textContent = 'Votre fichier Massar d’origine, rempli dans la colonne du devoir choisi';
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountUi); else mountUi();
  window.PEPSCalcClasses = { refresh: refresh, prepareReplace: prepareReplace, openMassarExport: function () { openMassarExport(getLink()); } };
})();
