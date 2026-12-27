/* Outils athlétisme ProfEPS : longueur / triple saut, hauteur (course en J + départage), haies.
   Formules reprises des calculateurs des pages APS (mêmes résultats). */
(function () {
  'use strict';
  var LANG = 'fr';
  try { LANG = localStorage.getItem('profeps_tool_lang') || (navigator.language || 'fr').slice(0, 2); } catch (e) {}
  if (LANG !== 'en') LANG = 'fr';
  var T = function (fr, en) { return LANG === 'en' ? en : fr; };
  var $ = function (id) { return document.getElementById(id); };
  var fmt = function (x, d) { var s = (+x).toFixed(d == null ? 2 : d); return LANG === 'en' ? s : s.replace('.', ','); };
  var num = function (id) { var el = $(id); return el ? parseFloat(el.value) : NaN; };
  var chip = function (name) { var c = document.querySelector('.at-chips[data-name="' + name + '"]'); return c ? c.getAttribute('data-value') : null; };
  var renderers = [];
  var renderAll = function () { renderers.forEach(function (fn) { try { fn(); } catch (e) { if (window.console) console.error(e); } }); };

  // ---------- langue ----------
  function applyLang() {
    document.documentElement.lang = LANG;
    document.querySelectorAll('[data-en]').forEach(function (el) {
      if (!el.hasAttribute('data-fr')) el.setAttribute('data-fr', el.innerHTML);
      el.innerHTML = LANG === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-fr');
    });
    document.querySelectorAll('.at-lang button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-lang') === LANG ? 'true' : 'false'); });
    renderAll();
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.at-lang button');
    if (!b) return;
    LANG = b.getAttribute('data-lang');
    try { localStorage.setItem('profeps_tool_lang', LANG); } catch (err) {}
    applyLang();
  });

  // ---------- onglets, steppers, chips ----------
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target : null;
    if (!t) return;
    var tab = t.closest('.at-tab');
    if (tab) {
      var card = tab.closest('.at-card');
      card.querySelectorAll('.at-tab').forEach(function (x) { x.setAttribute('aria-selected', x === tab ? 'true' : 'false'); });
      card.querySelectorAll('.at-panel').forEach(function (p) { p.classList.toggle('is-active', p.id === tab.getAttribute('data-panel')); });
      try { history.replaceState(null, '', '#' + tab.getAttribute('data-panel')); } catch (err) {}
      return;
    }
    var sb = t.closest('.at-stepper button');
    if (sb) {
      var st = sb.closest('.at-stepper'), inp = $(st.getAttribute('data-target'));
      var step = parseFloat(st.getAttribute('data-step') || inp.step || 1);
      var v = Math.min(parseFloat(inp.max), Math.max(parseFloat(inp.min), parseFloat(inp.value) + step * parseFloat(sb.getAttribute('data-d'))));
      inp.value = +v.toFixed(3);
      renderAll();
      return;
    }
    var ch = t.closest('.at-chip');
    if (ch && ch.parentNode.classList.contains('at-chips')) {
      var box = ch.parentNode;
      box.setAttribute('data-value', ch.getAttribute('data-v'));
      box.querySelectorAll('.at-chip').forEach(function (x) { x.setAttribute('aria-pressed', x === ch ? 'true' : 'false'); });
      renderAll();
      return;
    }
    var act = t.closest('[data-at-action]');
    if (act) {
      var a = act.getAttribute('data-at-action');
      if (a === 'print') window.print();
      if (a === 'copy') {
        var panel = act.closest('.at-panel'), ans = panel && panel.querySelector('.at-answer');
        var txt = ans ? ans.innerText.replace(/\n+/g, ' — ') + ' (ProfEPS.ma)' : '';
        if (navigator.clipboard) navigator.clipboard.writeText(txt + ' ' + location.href.split('#')[0]).then(function () {
          var old = act.innerHTML; act.innerHTML = T('✔ Copié', '✔ Copied'); setTimeout(function () { act.innerHTML = old; }, 1800);
        });
      }
      if (a === 'share' && navigator.share) navigator.share({ title: document.title, url: location.href.split('#')[0] });
    }
  });
  document.addEventListener('input', function (e) { if (e.target.closest && e.target.closest('.at-card')) renderAll(); });
  document.addEventListener('change', function (e) { if (e.target.closest && e.target.closest('.at-card')) renderAll(); });
  var setOut = function (id, html) { var o = $(id); if (o) o.innerHTML = html; };
  var svgText = function (x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + Math.round((o.size || 12) * 1.45) + '" font-weight="' + (o.w || 700) + '" fill="' + (o.fill || '#0f172a') + '" text-anchor="' + (o.anchor || 'middle') + '">' + s + '</text>'; };

  // =====================================================================
  // 1. SAUT EN LONGUEUR / TRIPLE SAUT
  // =====================================================================
  if ($('elTaille')) {
    renderers.push(function () {
      var taille = num('elTaille'), n = parseInt(chip('elFoulees') || '14', 10);
      var amp = taille / 100 * 1.11, dist = n * amp, shoe = taille / 100 * 0.158, pieds = Math.round(dist / shoe);
      setOut('elTailleOut', taille + '<small>cm</small>');
      setOut('elBig', fmt(dist, 2) + ' m');
      setOut('elTxt', T('Placez la marque de départ à <strong>' + fmt(dist, 2) + ' m de la planche</strong>, soit environ <strong>' + pieds + ' pieds</strong> (chaussures posées bout à bout). Départ pied d\'appel sur la marque.',
        'Put the starting mark <strong>' + fmt(dist, 2) + ' m from the take-off board</strong>, about <strong>' + pieds + ' foot-lengths</strong> (shoes heel to toe). Start with the take-off foot on the mark.'));
      setOut('elMini', '<div><b>' + n + '</b><span>' + T('foulées', 'strides') + '</span></div><div><b>' + fmt(amp, 2) + ' m</b><span>' + T('foulée moyenne', 'average stride') + '</span></div><div><b>≈ ' + pieds + '</b><span>' + T('pieds', 'foot-lengths') + '</span></div>');
      // schéma de la piste d'élan
      var x0 = 40, x1 = 650, s = '';
      s += '<rect x="20" y="48" width="680" height="44" rx="6" fill="#c2410c" opacity=".88"/>';
      s += '<rect x="700" y="40" width="80" height="60" rx="6" fill="#fde68a"/>' + svgText(740, 75, T('Sable', 'Sand'), { fill: '#92400e' });
      s += '<rect x="' + (x1) + '" y="48" width="10" height="44" fill="#fff"/>' + svgText(x1 + 5, 116, T('Planche', 'Board'), { size: 11 });
      for (var i = 1; i < n; i++) { var x = x0 + (x1 - x0) * i / n; s += '<circle cx="' + x.toFixed(1) + '" cy="' + (i % 2 ? 62 : 78) + '" r="3.5" fill="#fff" opacity=".9"/>'; }
      s += '<line x1="' + x0 + '" y1="30" x2="' + x0 + '" y2="104" stroke="#FFB300" stroke-width="4"/>' + svgText(x0 + 6, 24, T('Marque de départ', 'Start mark'), { anchor: 'start', fill: '#2434A8' });
      s += '<line x1="' + x0 + '" y1="132" x2="' + x1 + '" y2="132" stroke="#2434A8" stroke-width="2" marker-end="url(#arr)" marker-start="url(#arr)"/>';
      s += svgText((x0 + x1) / 2, 152, fmt(dist, 2) + ' m · ' + n + ' ' + T('foulées', 'strides'), { fill: '#2434A8', size: 13, w: 800 });
      setOut('elSvg', '<defs><marker id="arr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="#2434A8"/></marker></defs>' + s);
      // tableau détaillé
      var rows = '';
      [8, 10, 12, 14, 16, 18].forEach(function (k) { var d = k * amp; rows += '<tr' + (k === n ? ' class="is-on"' : '') + '><td>' + k + ' ' + T('foulées', 'strides') + '</td><td>' + fmt(d, 2) + ' m</td><td>≈ ' + Math.round(d / shoe) + '</td></tr>'; });
      setOut('elTable', '<table><thead><tr><th>' + T('Élan', 'Run-up') + '</th><th>' + T('Distance à la planche', 'Distance to board') + '</th><th>' + T('Pieds', 'Foot-lengths') + '</th></tr></thead><tbody>' + rows + '</tbody></table>');
    });
  }
  if ($('tsTotal')) {
    renderers.push(function () {
      var tot = num('tsTotal'), pl = parseFloat(chip('tsPlanche') || '9');
      var h = tot * 0.35, st = tot * 0.30, j = tot * 0.35, m1 = h, m2 = h + st, sable = tot - pl;
      var rec = tot < 8.2 ? T('5 m ou 7 m', '5 m or 7 m') : (tot < 10.2 ? T('7 m ou 9 m', '7 m or 9 m') : (tot < 11.8 ? '9 m' : '11 m'));
      setOut('tsTotalOut', fmt(tot, 2) + '<small>m</small>');
      var warn = sable < 0.5;
      var ans = $('tsAnswer'); if (ans) ans.classList.toggle('at-answer--warn', warn);
      setOut('tsBig', fmt(h, 2) + ' · ' + fmt(st, 2) + ' · ' + fmt(j, 2) + ' m');
      setOut('tsTxt', (warn ? T('<strong>Planche trop loin :</strong> l\'élève n\'atteindra pas le sable. Planche conseillée : <strong>' + rec + '</strong>. ', '<strong>Board too far:</strong> the athlete will not reach the sand. Suggested board: <strong>' + rec + '</strong>. ') : '') +
        T('Tracez la <strong>marque 1 à ' + fmt(m1, 2) + ' m</strong> (fin du cloche-pied) et la <strong>marque 2 à ' + fmt(m2, 2) + ' m</strong> (fin de la foulée) de la planche. Le saut finit ' + (sable >= 0 ? fmt(sable, 2) + ' m dans le sable.' : 'avant le sable.'),
          'Draw <strong>mark 1 at ' + fmt(m1, 2) + ' m</strong> (end of the hop) and <strong>mark 2 at ' + fmt(m2, 2) + ' m</strong> (end of the step) from the board. The jump lands ' + (sable >= 0 ? fmt(sable, 2) + ' m into the sand.' : 'before the sand.')));
      setOut('tsMini', '<div><b>' + fmt(h, 2) + ' m</b><span>' + T('Cloche-pied 35 %', 'Hop 35%') + '</span></div><div><b>' + fmt(st, 2) + ' m</b><span>' + T('Foulée 30 %', 'Step 30%') + '</span></div><div><b>' + fmt(j, 2) + ' m</b><span>' + T('Saut 35 %', 'Jump 35%') + '</span></div>');
      var maxD = Math.max(tot, pl) + 1, X = function (m) { return 50 + m / maxD * 710; }, s = '';
      s += '<rect x="20" y="96" width="' + (X(pl) - 20) + '" height="18" fill="#c2410c" opacity=".85"/>';
      s += '<rect x="' + X(pl) + '" y="90" width="' + (780 - X(pl)) + '" height="30" rx="5" fill="#fde68a"/>';
      s += '<rect x="' + (X(0) - 4) + '" y="92" width="8" height="26" fill="#fff" stroke="#0f172a"/>' + svgText(X(0), 140, T('Planche', 'Board'), { size: 11 });
      s += svgText((X(pl) + 780) / 2, 140, T('Sable', 'Sand') + ' (' + fmt(pl, 0) + ' m)', { size: 11, fill: '#92400e' });
      var arc = function (a, b, c, lbl, col) { var xa = X(a), xb = X(b); return '<path d="M' + xa + ',96 Q' + ((xa + xb) / 2) + ',' + (96 - Math.min(58, Math.max(26, (xb - xa) * 0.42))) + ' ' + xb + ',96" fill="none" stroke="' + col + '" stroke-width="3" stroke-dasharray="6 4"/>' + svgText((xa + xb) / 2, 96 - Math.min(58, Math.max(26, (xb - xa) * 0.42)) - 6, lbl, { fill: col, size: 12, w: 800 }); };
      s += arc(0, m1, 0, T('Cloche-pied', 'Hop'), '#065E77') + arc(m1, m2, 0, T('Foulée', 'Step'), '#3347D6') + arc(m2, tot, 0, T('Saut', 'Jump'), '#c2410c');
      [[m1, '1'], [m2, '2']].forEach(function (p) { s += '<line x1="' + X(p[0]) + '" y1="88" x2="' + X(p[0]) + '" y2="122" stroke="#FFB300" stroke-width="4"/>' + svgText(X(p[0]), 160, T('Marque ', 'Mark ') + p[1] + ' · ' + fmt(p[0], 2) + ' m', { size: 11, fill: '#2434A8', w: 800 }); });
      setOut('tsSvg', s);
      var rows = '';
      [7, 8, 9, 10, 11, 12, 13].forEach(function (d) { rows += '<tr' + (Math.abs(d - tot) < 0.5 ? ' class="is-on"' : '') + '><td>' + fmt(d, 2) + ' m</td><td>' + fmt(d * 0.35, 2) + ' m</td><td>' + fmt(d * 0.65, 2) + ' m</td><td>' + (d < 8.2 ? '5 / 7 m' : d < 10.2 ? '7 / 9 m' : d < 11.8 ? '9 m' : '11 m') + '</td></tr>'; });
      setOut('tsTable', '<table><thead><tr><th>' + T('Triple saut', 'Triple jump') + '</th><th>' + T('Marque 1', 'Mark 1') + '</th><th>' + T('Marque 2', 'Mark 2') + '</th><th>' + T('Planche', 'Board') + '</th></tr></thead><tbody>' + rows + '</tbody></table>');
    });
  }

  // =====================================================================
  // 2. SAUT EN HAUTEUR : course en J + départage des ex aequo
  // =====================================================================
  if ($('hjTaille')) {
    renderers.push(function () {
      var taille = num('hjTaille'), pied = chip('hjPied') || 'G', tm = taille / 100;
      var lat = tm * 2.15, rec = tm * 6.40, vir = tm * 2.95, appel = Math.round(taille * 0.48);
      var cote = pied === 'G' ? T('à droite', 'on the right') : T('à gauche', 'on the left');
      setOut('hjTailleOut', taille + '<small>cm</small>');
      setOut('hjBig', T('Départ ', 'Start ') + cote);
      setOut('hjTxt', T('Appel pied ' + (pied === 'G' ? 'gauche' : 'droit') + ' : l\'élève part <strong>' + cote + ' du tapis</strong>. Marque de départ à <strong>' + fmt(lat, 2) + ' m sur le côté du poteau</strong> et <strong>' + fmt(rec, 2) + ' m en arrière</strong> de la barre. Le virage commence à ' + fmt(vir, 2) + ' m de la barre ; appel à environ ' + appel + ' cm devant la barre.',
        (pied === 'G' ? 'Left' : 'Right') + '-foot take-off: the athlete starts <strong>' + cote + ' of the mat</strong>. Start mark <strong>' + fmt(lat, 2) + ' m out from the near standard</strong> and <strong>' + fmt(rec, 2) + ' m back</strong> from the bar. The curve starts ' + fmt(vir, 2) + ' m from the bar; take-off about ' + appel + ' cm in front of the bar.'));
      setOut('hjMini', '<div><b>' + fmt(lat, 2) + ' m</b><span>' + T('écart au poteau', 'out from standard') + '</span></div><div><b>' + fmt(rec, 2) + ' m</b><span>' + T('recul', 'back from bar') + '</span></div><div><b>' + appel + ' cm</b><span>' + T('appel devant la barre', 'take-off point') + '</span></div>');
      var sc = 24, W = 800, barY = 74, stdL = 330, stdR = 470, s = '';
      var mir = function (x) { return pied === 'G' ? x : W - x; };
      var sx = stdR + lat * sc, sy = barY + rec * sc, cy = barY + vir * sc, tx = stdR - 0.8 * sc, ty = barY + appel / 100 * sc;
      s += '<rect x="' + (stdL - 10) + '" y="12" width="' + (stdR - stdL + 20) + '" height="' + (barY - 14) + '" rx="8" fill="#93c5fd"/>' + svgText(W / 2, 42, T('Tapis', 'Mat'), { fill: '#1e3a8a' });
      s += '<line x1="' + stdL + '" y1="' + barY + '" x2="' + stdR + '" y2="' + barY + '" stroke="#ea580c" stroke-width="5"/>';
      s += '<circle cx="' + stdL + '" cy="' + barY + '" r="6" fill="#0f172a"/><circle cx="' + stdR + '" cy="' + barY + '" r="6" fill="#0f172a"/>';
      s += '<path d="M' + mir(sx) + ',' + sy + ' L' + mir(sx) + ',' + cy + ' Q' + mir(sx) + ',' + ty + ' ' + mir(tx) + ',' + ty + '" fill="none" stroke="#3347D6" stroke-width="4" stroke-dasharray="8 6"/>';
      s += '<line x1="' + mir(stdR) + '" y1="' + barY + '" x2="' + mir(sx) + '" y2="' + barY + '" stroke="#94a3b8" stroke-dasharray="4 4"/>' + svgText((mir(stdR) + mir(sx)) / 2, barY - 8, fmt(lat, 2) + ' m', { size: 11, fill: '#475569' });
      s += '<line x1="' + mir(sx + 40) + '" y1="' + barY + '" x2="' + mir(sx + 40) + '" y2="' + sy + '" stroke="#94a3b8" stroke-dasharray="4 4"/>' + svgText(mir(sx + 48), (barY + sy) / 2, fmt(rec, 2) + ' m', { size: 11, fill: '#475569', anchor: pied === 'G' ? 'start' : 'end' });
      s += '<circle cx="' + mir(sx) + '" cy="' + sy + '" r="8" fill="#FFB300" stroke="#0f172a"/>' + svgText(mir(sx), sy + 24, T('Départ', 'Start'), { fill: '#2434A8', w: 800 });
      s += '<circle cx="' + mir(sx) + '" cy="' + cy + '" r="6" fill="#fff" stroke="#3347D6" stroke-width="3"/>' + svgText(mir(sx) + (pied === 'G' ? -10 : 10), cy + 4, T('Début du virage', 'Curve starts'), { anchor: pied === 'G' ? 'end' : 'start', size: 11 });
      s += '<circle cx="' + mir(tx) + '" cy="' + ty + '" r="7" fill="#065E77"/>' + svgText(mir(tx), ty + 22, T('Appel', 'Take-off'), { fill: '#065E77', w: 800, size: 11 });
      setOut('hjSvg', s);
    });
  }
  if (document.querySelector('.at-chips[data-name="tieA"]')) {
    renderers.push(function () {
      var aL = parseInt(chip('tieA') || '2', 10), bL = parseInt(chip('tieB') || '1', 10), aP = parseInt(chip('tieAx') || '0', 10), bP = parseInt(chip('tieBx') || '1', 10);
      var code = function (n) { return ['O', 'XO', 'XXO'][n - 1]; };
      var aT = aL - 1 + aP, bT = bL - 1 + bP, win, why;
      if (aL !== bL) {
        win = aL < bL ? 'A' : 'B';
        why = T('Règle 1 : à la dernière barre franchie, ' + win + ' a réussi en <strong>' + code(Math.min(aL, bL)) + '</strong> contre <strong>' + code(Math.max(aL, bL)) + '</strong>. Les échecs précédents ne comptent pas encore.',
          'Rule 1: at the last height cleared, ' + win + ' cleared in <strong>' + code(Math.min(aL, bL)) + '</strong> against <strong>' + code(Math.max(aL, bL)) + '</strong>. Earlier failures do not count yet.');
      } else if (aT !== bT) {
        win = aT < bT ? 'A' : 'B';
        why = T('Égalité à la dernière barre (' + code(aL) + '). Règle 2 : moins d\'échecs sur tout le concours : A = <strong>' + aT + '</strong>, B = <strong>' + bT + '</strong>.',
          'Tie at the last height (' + code(aL) + '). Rule 2: fewest failures in the whole competition: A = <strong>' + aT + '</strong>, B = <strong>' + bT + '</strong>.');
      } else {
        win = null;
        why = T('Égalité parfaite (' + code(aL) + ', ' + aT + ' échec(s) chacun). Ex aequo, sauf pour la 1re place : barrage (un essai par hauteur) ou titre partagé si les deux athlètes l\'acceptent.',
          'Perfect tie (' + code(aL) + ', ' + aT + ' failure(s) each). Tied, except for 1st place: jump-off (one attempt per height) or shared title if both athletes agree.');
      }
      setOut('tieBig', win ? T('Athlète ' + win + ' devant', 'Athlete ' + win + ' ranks ahead') : T('Ex aequo', 'Tie'));
      setOut('tieTxt', why);
    });
  }

  // =====================================================================
  // 3. HAIES : indice de perte + intervalle et zones
  // =====================================================================
  if ($('hdPlat')) {
    renderers.push(function () {
      var tp = num('hdPlat'), th = num('hdHaies'), n = 4;
      if (th < tp + 0.2) th = tp + 0.2;
      var d = th - tp, per = d / n, cons = tp / th * 100;
      setOut('hdPlatOut', fmt(tp, 2) + '<small>s</small>'); setOut('hdHaiesOut', fmt(th, 2) + '<small>s</small>');
      var lvl = d <= 1.15 ? 0 : d <= 1.45 ? 1 : d <= 1.85 ? 2 : 3;
      var msg = [
        T('🟢 Franchissement rasant : la vitesse est très bien conservée.', '🟢 Low, fast clearance: speed is very well kept.'),
        T('🔵 Bon franchissement : engagez davantage le buste pour passer plus bas.', '🔵 Good clearance: lean the trunk more to clear lower.'),
        T('🟠 Franchissement en cloche : appel plus loin (vers 1,90 m de la haie) et reprise active derrière.', '🟠 Clearance too high: take off further (about 1.90 m from the hurdle) and land actively.'),
        T('🔴 Grosse perte (freinage ou piétinement) : choisissez un intervalle plus court pour garder 3 ou 4 appuis réguliers.', '🔴 Big loss (braking or stuttering): use a shorter spacing to keep 3 or 4 regular strides.')][lvl];
      var ans = $('hdAnswer'); if (ans) ans.classList.toggle('at-answer--warn', lvl >= 2);
      setOut('hdBig', '+' + fmt(d, 2) + ' s');
      setOut('hdTxt', T('Les haies coûtent <strong>' + fmt(d, 2) + ' s</strong> à l\'élève, soit <strong>' + fmt(per, 2) + ' s par haie</strong>. ', 'The hurdles cost the athlete <strong>' + fmt(d, 2) + ' s</strong>, i.e. <strong>' + fmt(per, 2) + ' s per hurdle</strong>. ') + msg);
      setOut('hdMini', '<div><b>' + fmt(per, 2) + ' s</b><span>' + T('par haie', 'per hurdle') + '</span></div><div><b>' + fmt(cons, 1) + ' %</b><span>' + T('vitesse conservée', 'speed kept') + '</span></div><div><b>' + n + '</b><span>' + T('haies', 'hurdles') + '</span></div>');
      // barre visuelle plat / haies
      var max = th * 1.05, Wd = function (t) { return 20 + t / max * 720; }, s = '';
      s += svgText(20, 26, T('Sur le plat', 'Flat'), { anchor: 'start', size: 12 }) + '<rect x="20" y="34" width="' + (Wd(tp) - 20) + '" height="26" rx="6" fill="#065E77"/>' + svgText(Wd(tp) + 8, 52, fmt(tp, 2) + ' s', { anchor: 'start', w: 800 });
      s += svgText(20, 92, T('Avec les haies', 'With hurdles'), { anchor: 'start', size: 12 }) + '<rect x="20" y="100" width="' + (Wd(tp) - 20) + '" height="26" rx="6" fill="#3347D6"/><rect x="' + Wd(tp) + '" y="100" width="' + (Wd(th) - Wd(tp)) + '" height="26" fill="#f97316"/>' + svgText(Wd(th) + 8, 118, fmt(th, 2) + ' s', { anchor: 'start', w: 800 });
      s += svgText((Wd(tp) + Wd(th)) / 2, 148, '+' + fmt(d, 2) + ' s', { fill: '#c2410c', w: 900, size: 13 });
      setOut('hdSvg', s);
      // note EPS Maroc (optionnelle)
      var g = ($('hdNiv') || {}).value || '2BAC', sex = ($('hdSexe') || {}).value || 'G', r = ($('hdRythme') || {}).value || '3';
      var best = { '1AC': { G: 8.60, F: 9.70 }, '2AC': { G: 8.30, F: 9.40 }, '3AC': { G: 9.70, F: 11.10 }, 'TC': { G: 9.50, F: 10.90 }, '1BAC': { G: 9.25, F: 10.65 }, '2BAC': { G: 9.00, F: 10.40 } }[g][sex];
      var B = { '1AC': [6, 8], '2AC': [6, 7], '3AC': [6, 6], 'TC': [6, 6], '1BAC': [7, 6], '2BAC': [7, 7] }[g]; // 1re Bac athlé : performance 7 + processus 6
      var pr = Math.max(0.25, 1 - Math.max(0, th - best) / 2.8), np = Math.min(B[0], Math.round(B[0] * pr * 2) / 2);
      var dr = d <= 1.10 ? 1 : d <= 1.35 ? 0.85 : d <= 1.65 ? 0.68 : d <= 2.00 ? 0.5 : 0.32, rf = (r === '3' || r === '4') ? 1 : (r === '5' ? 0.8 : 0.45);
      var nt = Math.min(B[1], Math.round(B[1] * (dr * 0.65 + rf * 0.35) * 2) / 2);
      setOut('hdNote', '<strong>' + fmt(np + nt, 1) + ' / ' + (B[0] + B[1]) + '</strong> · ' + T('performance', 'performance') + ' ' + fmt(np, 1) + ' / ' + B[0] + ' + ' + T('processus', 'technique') + ' ' + fmt(nt, 1) + ' / ' + B[1]);
    });
  }
  if ($('ivTaille')) {
    renderers.push(function () {
      var taille = num('ivTaille');
      var stride = taille * 0.0114, ap = taille * 0.0115, re = taille * 0.0057, fr = ap + re;
      var i3 = fr + 3 * stride * 0.82, i4 = fr + 4 * stride * 0.76;
      var c = i3 < 6.75 ? [1, 6.5, '50–60'] : i3 < 7.25 ? [2, 7, '60–65'] : i3 < 7.75 ? [3, 7.5, '65–76'] : [4, 8, '76–84'];
      var h1 = taille >= 170 ? T('12,30 à 12,80 m (8 appuis)', '12.30–12.80 m (8 strides)') : T('11,50 à 12,00 m (7 ou 8 appuis)', '11.50–12.00 m (7 or 8 strides)');
      setOut('ivTailleOut', taille + '<small>cm</small>');
      setOut('ivBig', T('Couloir ', 'Lane ') + c[0] + ' · ' + fmt(c[1], 2) + ' m');
      setOut('ivTxt', T('Placez les haies à <strong>' + fmt(c[1], 2) + ' m</strong> les unes des autres (hauteur ' + c[2] + ' cm) pour courir en <strong>3 appuis</strong>. Tracez l\'appel à <strong>' + fmt(ap, 2) + ' m avant la haie</strong> et la reprise à <strong>' + fmt(re, 2) + ' m après</strong>. Départ → 1re haie : ' + h1 + '.',
        'Set the hurdles <strong>' + fmt(c[1], 2) + ' m</strong> apart (height ' + c[2] + ' cm) to run with <strong>3 strides</strong>. Mark take-off <strong>' + fmt(ap, 2) + ' m before the hurdle</strong> and landing <strong>' + fmt(re, 2) + ' m after</strong>. Start → 1st hurdle: ' + h1 + '.'));
      setOut('ivMini', '<div><b>' + fmt(i3, 2) + ' m</b><span>' + T('intervalle 3 appuis', '3-stride spacing') + '</span></div><div><b>' + fmt(i4, 2) + ' m</b><span>' + T('intervalle 4 appuis', '4-stride spacing') + '</span></div><div><b>' + fmt(fr, 2) + ' m</b><span>' + T('franchissement', 'clearance length') + '</span></div>');
      var sc = 64, x1 = 205, x2 = x1 + c[1] * sc, gy = 130, s = '';
      s += '<line x1="10" y1="' + gy + '" x2="790" y2="' + gy + '" stroke="#94a3b8" stroke-width="2"/>';
      var hurdle = function (x) { return '<line x1="' + x + '" y1="' + gy + '" x2="' + x + '" y2="' + (gy - 46) + '" stroke="#0f172a" stroke-width="4"/><rect x="' + (x - 6) + '" y="' + (gy - 52) + '" width="12" height="8" fill="#ea580c"/>'; };
      s += hurdle(x1) + hurdle(Math.min(x2, 780));
      var xa = x1 - ap * sc, xr = x1 + re * sc;
      s += '<path d="M' + xa + ',' + gy + ' Q' + x1 + ',' + (gy - 120) + ' ' + xr + ',' + gy + '" fill="none" stroke="#3347D6" stroke-width="3" stroke-dasharray="7 5"/>';
      s += '<line x1="' + xa + '" y1="' + (gy - 8) + '" x2="' + xa + '" y2="' + (gy + 8) + '" stroke="#FFB300" stroke-width="5"/>' + svgText(xa, gy + 26, T('Appel', 'Take-off') + ' ' + fmt(ap, 2) + ' m', { size: 11, fill: '#2434A8', w: 800 });
      s += '<line x1="' + xr + '" y1="' + (gy - 8) + '" x2="' + xr + '" y2="' + (gy + 8) + '" stroke="#FFB300" stroke-width="5"/>' + svgText(xr, gy + 44, T('Reprise', 'Landing') + ' ' + fmt(re, 2) + ' m', { size: 11, fill: '#065E77', w: 800 });
      var xb = Math.min(x2, 780) - ap * sc;
      for (var k = 1; k <= 3; k++) { var xs = xr + (xb - xr) * k / 4; s += '<circle cx="' + xs + '" cy="' + gy + '" r="5" fill="#065E77"/>' + svgText(xs, gy - 10, k, { size: 11, fill: '#065E77' }); }
      s += '<line x1="' + x1 + '" y1="22" x2="' + Math.min(x2, 780) + '" y2="22" stroke="#2434A8" stroke-width="2"/>' + svgText((x1 + Math.min(x2, 780)) / 2, 16, T('Intervalle ', 'Spacing ') + fmt(c[1], 2) + ' m · 3 ' + T('appuis', 'strides'), { fill: '#2434A8', w: 800, size: 12 });
      setOut('ivSvg', s);
    });
  }

  // onglet demandé dans l'URL
  var h = (location.hash || '').slice(1);
  if (h) { var tb = document.querySelector('.at-tab[data-panel="' + h + '"]'); if (tb) tb.click(); }
  applyLang();
})();
