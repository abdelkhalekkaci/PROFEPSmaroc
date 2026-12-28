/* Search of the concours hub (all papers, index loaded on first use) and filter of the exam pages (rows already in the page). */
(function () {
  var norm = function (s) {
    return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u0655]/g, '').replace(/[\u0622\u0623\u0625]/g, '\u0627');
  };
  var words = function (v) { return norm(v).split(/\s+/).filter(Boolean); };
  var all = function (t, w) { return w.every(function (x) { return t.indexOf(x) > -1; }); };

  var q = document.getElementById('cx-q');
  if (q) {
    var box = document.getElementById('cx-found'), load;
    var index = function () {
      return load || (load = fetch('/assets/concours-index.json?v=' + q.dataset.v).then(function (r) {
        if (!r.ok) throw new Error(r.status);
        return r.json();
      }).then(function (l) { l.forEach(function (d) { d.k = norm([d.t, d.s, d.k].join(' ')); }); return l; }));
    };
    var say = function (t) { var p = document.createElement('p'); p.textContent = t; box.appendChild(p); };
    var show = function () {
      var v = q.value, w = words(v);
      if (!w.length) { box.hidden = true; return; }
      index().then(function (l) {
        if (q.value !== v) return;
        var hit = l.filter(function (d) { return all(d.k, w); });
        box.textContent = '';
        say(hit.length ? hit.length + (hit.length > 1 ? ' résultats' : ' résultat') : 'Aucun résultat. Essayez une matière ou une année.');
        hit.forEach(function (d) {
          var a = document.createElement('a'), s = document.createElement('small');
          a.href = d.u; a.textContent = d.t; s.textContent = d.s; s.lang = 'fr'; s.dir = 'ltr';
          if (d.ar) { a.lang = 'ar'; a.dir = 'rtl'; }
          a.appendChild(s); box.appendChild(a);
        });
        box.hidden = false; box.scrollTop = 0;
      }).catch(function () { load = null; box.textContent = ''; say('La recherche ne répond pas. Choisissez un examen ci-dessous.'); box.hidden = false; });
    };
    q.addEventListener('focus', function () { index().catch(function () { load = null; }); if (q.value) show(); });
    q.addEventListener('input', show);
    document.querySelectorAll('[data-q]').forEach(function (b) { b.addEventListener('click', function () { q.value = b.dataset.q; q.focus(); show(); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') box.hidden = true; });
    document.addEventListener('click', function (e) { if (!e.target.closest('.cx-search,[data-q]')) box.hidden = true; });
  }

  var f = document.getElementById('cx-filter');
  if (f) {
    var st = document.getElementById('cx-status'), groups = [].slice.call(document.querySelectorAll('.cx-group')), was = null;
    var rows = [].map.call(document.querySelectorAll('.cx-list li'), function (el) {
      return { el: el, t: norm(el.dataset.k + ' ' + el.textContent + ' ' + el.closest('details').querySelector('summary').firstChild.textContent) };
    });
    f.addEventListener('input', function () {
      var w = words(f.value), n = 0;
      if (w.length && !was) was = groups.map(function (g) { return g.open; });
      rows.forEach(function (r) { r.el.hidden = !all(r.t, w); if (!r.el.hidden) n++; });
      groups.forEach(function (g, i) {
        var any = !!g.querySelector('li:not([hidden])');
        g.hidden = !any;
        if (w.length) g.open = any; else if (was) g.open = was[i];
      });
      if (!w.length) was = null;
      st.textContent = !w.length ? '' : n ? n + (n > 1 ? ' sujets trouvés' : ' sujet trouvé') : 'Aucun sujet trouvé. Essayez une autre matière ou une année.';
    });
  }

  var openHash = function () { var g = location.hash && document.getElementById(location.hash.slice(1)); if (g && g.tagName === 'DETAILS') g.open = true; };
  window.addEventListener('hashchange', openHash); openHash();
})();
