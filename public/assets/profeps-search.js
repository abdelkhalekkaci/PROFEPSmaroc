/**
 * ProfEPS.ma — Moteur de recherche instantanée maison (/assets/profeps-search.js)
 * Zéro dépendance externe. Charge /assets/search-index.json à la demande.
 * Gère :
 *  - Combobox instantanée (accueil, /recherche.html)
 *  - Tolérance aux accents (NFD), aux fautes de frappe (Damerau-Levenshtein), requêtes multi-mots & synonymes EPS
 *  - Résultats groupés (APS et cycles, Outils, Ebooks, OP, QCM et CRMEF, Articles)
 *  - Navigation clavier (Flèches Haut/Bas, Entrée, Échap) & ARIA combobox
 *  - Rendu complet de la page /recherche.html avec filtres par catégorie
 */
(function () {
  'use strict';

  if (window.__PROFEPS_SEARCH_LOADED__) return;
  window.__PROFEPS_SEARCH_LOADED__ = true;

  var INDEX_URL = '/assets/search-index.json?v=20261220';
  var GROUP_ORDER = [
    'APS et cycles',
    'Outils',
    'Ebooks',
    'OP',
    'QCM et CRMEF',
    'Articles'
  ];

  var GROUP_SHORT = {
    'APS et cycles': 'APS',
    'Outils': 'Outil',
    'Ebooks': 'Ebook',
    'OP': 'OP',
    'QCM et CRMEF': 'CRMEF',
    'Articles': 'Article'
  };

  var STOP_WORDS = new Set([
    'le', 'la', 'les', 'de', 'du', 'des', 'un', 'une', 'en', 'et', 'ou', 'a', 'au', 'aux',
    'par', 'pour', 'sur', 'dans', 'avec', 'sans', 'mon', 'ma', 'mes', 'ton', 'ta', 'tes',
    'son', 'sa', 'ses', 'qui', 'que', 'quoi', 'est', 'sont', 'd', 'l', 'ce', 'cette', 'ces',
    'comment', 'quel', 'quelle', 'quels', 'quelles', 'faire', 'tous', 'toutes', 'tout'
  ]);

  var SYNONYMS = {
    endurance: ['course', 'duree', 'demi-fond', 'vma', 'aerobie', 'vdot'],
    foot: ['football', 'futsal'],
    hand: ['handball'],
    basket: ['basketball', 'basket-ball'],
    volley: ['volleyball', 'volley-ball'],
    gym: ['gymnastique', 'sol'],
    ping: ['tennis', 'table'],
    bareme: ['note', 'notation', 'grille', 'evaluation', 'bac'],
    evaluer: ['evaluation', 'grille', 'note', 'notation', 'bareme'],
    note: ['notation', 'bareme', 'calculateur', 'grille'],
    op: ['orientations', 'pedagogiques'],
    concours: ['crmef', 'qcm', 'oral', 'msp'],
    kafaa: ['examen', 'professionnel', 'pack', '1360'],
    livre: ['ebook', 'pdf', 'guide', 'collection'],
    manuel: ['ebook', 'pdf', 'guide']
  };

  var HUB_SUGGESTIONS = [
    { label: 'APS & cycles', href: '/hub-aps-sports-eps-maroc.html' },
    { label: 'OP officielles', href: '/orientations-pedagogiques-toutes-matieres.html' },
    { label: 'Concours Taalim', href: '/concours-crmef-hub.html' },
    { label: 'Ebooks PDF', href: '/ebooks.html' },
    { label: 'Outils de calcul', href: '/hub-outils-sport-performance.html' }
  ];

  var indexData = null;
  var indexPromise = null;

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeText(str) {
    if (!str) return '';
    return String(str)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/['’`´]/g, ' ')
      .replace(/[^a-z0-9\u0600-\u06ff\s/-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function tokenize(normStr) {
    if (!normStr) return [];
    var parts = normStr.split(/[\s/-]+/);
    var out = [];
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      if (!p) continue;
      if (p.length >= 2 || /^[0-9]$/.test(p)) {
        out.push(p);
      }
    }
    return out;
  }

  function getSearchTokens(query) {
    var norm = normalizeText(query);
    var raw = tokenize(norm);
    var filtered = [];
    for (var i = 0; i < raw.length; i++) {
      if (!STOP_WORDS.has(raw[i]) || raw.length === 1) {
        filtered.push(raw[i]);
      }
    }
    return {
      norm: norm,
      tokens: filtered.length ? filtered : raw
    };
  }

  function damerauLevenshtein(a, b, maxDist) {
    var la = a.length;
    var lb = b.length;
    if (Math.abs(la - lb) > maxDist) return maxDist + 1;
    if (la === 0) return lb;
    if (lb === 0) return la;

    var prev2 = null;
    var prev = new Array(lb + 1);
    var curr = new Array(lb + 1);
    for (var j = 0; j <= lb; j++) prev[j] = j;

    for (var i = 1; i <= la; i++) {
      curr[0] = i;
      var rowMin = curr[0];
      var ai = a.charCodeAt(i - 1);
      for (var k = 1; k <= lb; k++) {
        var cost = ai === b.charCodeAt(k - 1) ? 0 : 1;
        var val = Math.min(prev[k] + 1, curr[k - 1] + 1, prev[k - 1] + cost);
        if (i > 1 && k > 1 && ai === b.charCodeAt(k - 2) && a.charCodeAt(i - 2) === b.charCodeAt(k - 1)) {
          val = Math.min(val, prev2[k - 2] + 1);
        }
        curr[k] = val;
        if (val < rowMin) rowMin = val;
      }
      if (rowMin > maxDist) return maxDist + 1;
      prev2 = prev;
      prev = curr;
      curr = new Array(lb + 1);
    }
    return prev[lb];
  }

  function groupIconSvg(group) {
    switch (group) {
      case 'APS et cycles':
        return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18"/><path d="M3 12h18"/><path d="M12 3v18"/></svg>';
      case 'Outils':
        return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5"/><path d="M9 2h6"/></svg>';
      case 'Ebooks':
        return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>';
      case 'OP':
        return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>';
      case 'QCM et CRMEF':
        return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>';
      default:
        return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16v16H4z"/><line x1="8" y1="9" x2="16" y2="9"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="12" y2="17"/></svg>';
    }
  }

  function highlightMatches(text, tokens) {
    if (!text) return '';
    if (!tokens || !tokens.length) return escapeHtml(text);

    // Map each character of original string to its normalized position to preserve accents
    var orig = String(text);
    var normChars = [];
    var normToOrig = [];
    for (var i = 0; i < orig.length; i++) {
      var ch = orig[i].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      for (var c = 0; c < ch.length; c++) {
        normChars.push(ch[c]);
        normToOrig.push(i);
      }
    }
    var normStr = normChars.join('');
    var marks = new Array(orig.length);

    for (var t = 0; t < tokens.length; t++) {
      var tok = tokens[t];
      if (!tok || tok.length < 2) continue;
      var pos = 0;
      while ((pos = normStr.indexOf(tok, pos)) !== -1) {
        var end = pos + tok.length;
        for (var m = pos; m < end; m++) {
          marks[normToOrig[m]] = true;
        }
        pos += tok.length;
      }
    }

    var out = '';
    var inMark = false;
    for (var j = 0; j < orig.length; j++) {
      if (marks[j] && !inMark) {
        out += '<mark class="peps-search-mark">';
        inMark = true;
      } else if (!marks[j] && inMark) {
        out += '</mark>';
        inMark = false;
      }
      out += escapeHtml(orig[j]);
    }
    if (inMark) out += '</mark>';
    return out;
  }

  function prepareIndex(raw) {
    var items = (raw && Array.isArray(raw.items)) ? raw.items : [];
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      it._nt = normalizeText(it.t);
      it._nk = normalizeText(it.k);
      it._nh = normalizeText(it.h);
      it._nd = normalizeText(it.d);
      it._nu = normalizeText(it.u);
      it._tt = tokenize(it._nt);
      it._tk = tokenize(it._nk);
      it._th = tokenize(it._nh);
      it._tset = new Set(it._tt);
      it._kset = new Set(it._tk);
      it._hset = new Set(it._th);
    }
    return items;
  }

  function loadIndex() {
    if (indexData) return Promise.resolve(indexData);
    if (indexPromise) return indexPromise;
    indexPromise = fetch(INDEX_URL)
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(function (data) {
        indexData = prepareIndex(data);
        return indexData;
      })
      .catch(function () {
        indexPromise = null;
        return [];
      });
    return indexPromise;
  }

  function fuzzyInWords(tok, words, maxDist) {
    for (var i = 0; i < words.length; i++) {
      var w = words[i];
      if (Math.abs(w.length - tok.length) > maxDist) continue;
      if (damerauLevenshtein(tok, w, maxDist) <= maxDist) return true;
    }
    return false;
  }

  function searchItems(items, query) {
    var parsed = getSearchTokens(query);
    if (!parsed.norm || parsed.norm.length < 2) return { tokens: [], results: [] };

    var phrase = parsed.norm;
    var tokens = parsed.tokens;
    var scored = [];

    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var score = 0;
      var matchedCount = 0;

      // Phrase boosts
      if (phrase.length >= 3) {
        if (it._nt.indexOf(phrase) !== -1) score += 120;
        else if (it._nk.indexOf(phrase) !== -1) score += 65;
        else if (it._nh.indexOf(phrase) !== -1) score += 50;
        else if (it._nd.indexOf(phrase) !== -1) score += 32;
        else if (it._nu.indexOf(phrase) !== -1) score += 18;
      }

      for (var t = 0; t < tokens.length; t++) {
        var tok = tokens[t];
        var tokScore = 0;

        if (it._tset.has(tok)) tokScore = Math.max(tokScore, 36);
        else if (it._nt.indexOf(tok) !== -1) tokScore = Math.max(tokScore, 24);

        if (it._kset.has(tok)) tokScore = Math.max(tokScore, 26);
        else if (it._nk.indexOf(tok) !== -1) tokScore = Math.max(tokScore, 14);

        if (it._hset.has(tok)) tokScore = Math.max(tokScore, 18);
        else if (it._nh.indexOf(tok) !== -1) tokScore = Math.max(tokScore, 10);

        if (it._nd.indexOf(tok) !== -1) tokScore = Math.max(tokScore, 10);
        if (it._nu.indexOf(tok) !== -1) tokScore = Math.max(tokScore, 8);

        // Fuzzy typo tolerance when no exact/substring match
        if (tokScore === 0 && tok.length >= 4) {
          var maxDist = tok.length >= 7 ? 2 : 1;
          if (fuzzyInWords(tok, it._tt, maxDist)) tokScore = 16;
          else if (fuzzyInWords(tok, it._tk, maxDist)) tokScore = 10;
          else if (fuzzyInWords(tok, it._th, maxDist)) tokScore = 8;
        }

        // Domain synonyms (moderate secondary boost)
        if (tokScore === 0 && SYNONYMS[tok]) {
          var syns = SYNONYMS[tok];
          for (var s = 0; s < syns.length; s++) {
            var syn = syns[s];
            if (it._tset.has(syn) || it._nt.indexOf(syn) !== -1) {
              tokScore = 14;
              break;
            }
            if (it._kset.has(syn) || it._hset.has(syn)) {
              tokScore = 9;
              break;
            }
          }
        }

        if (tokScore > 0) {
          matchedCount++;
          score += tokScore;
        }
      }

      if (score <= 0) continue;

      // Require strong coverage for multi-word queries
      if (tokens.length >= 2 && matchedCount === tokens.length) {
        score += 32;
      } else if (tokens.length >= 3 && matchedCount === 1) {
        score *= 0.45;
      }

      // Slight hub priority boost
      if (it.p) score += 8;

      scored.push({ item: it, score: score });
    }

    scored.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return a.item.t.localeCompare(b.item.t, 'fr');
    });

    var out = [];
    for (var j = 0; j < scored.length; j++) {
      out.push(scored[j].item);
    }
    return { tokens: tokens, results: out };
  }

  function groupResults(results, maxPerGroup, maxTotal) {
    var buckets = {};
    for (var i = 0; i < GROUP_ORDER.length; i++) buckets[GROUP_ORDER[i]] = [];

    for (var j = 0; j < results.length; j++) {
      var r = results[j];
      var g = buckets[r.g] ? r.g : 'Articles';
      buckets[g].push(r);
    }

    var groups = [];
    var totalShown = 0;
    for (var k = 0; k < GROUP_ORDER.length; k++) {
      var gName = GROUP_ORDER[k];
      var arr = buckets[gName];
      if (!arr || !arr.length) continue;
      var limit = maxPerGroup || arr.length;
      if (maxTotal) {
        var remaining = maxTotal - totalShown;
        if (remaining <= 0) break;
        limit = Math.min(limit, remaining);
      }
      var slice = arr.slice(0, limit);
      if (slice.length) {
        groups.push({ name: gName, items: slice, totalInGroup: arr.length });
        totalShown += slice.length;
      }
    }
    return { groups: groups, totalShown: totalShown, buckets: buckets };
  }

  function renderEmptyStateHtml(isFullPage) {
    var hubsHtml = '';
    for (var i = 0; i < HUB_SUGGESTIONS.length; i++) {
      var h = HUB_SUGGESTIONS[i];
      hubsHtml += '<a href="' + h.href + '" class="peps-search-hub-link">' + escapeHtml(h.label) + ' →</a>';
    }
    return (
      '<div class="peps-search-empty' + (isFullPage ? ' peps-search-empty--full' : '') + '">' +
        '<p class="peps-search-empty-title">Aucun résultat. Essayez : <strong>VMA</strong>, <strong>handball</strong>, <strong>OP 2009</strong>, <strong>QCM</strong>…</p>' +
        '<div class="peps-search-empty-hubs">' + hubsHtml + '</div>' +
      '</div>'
    );
  }

  function cleanContextUrl(u) {
    if (!u || u === '/') return 'profeps.ma';
    return u.replace(/^\//, '').replace(/\.html$/, '');
  }

  // =========================================================================
  // COMBOBOX BINDING (Homepage + Search Page Input)
  // =========================================================================
  function bindCombobox(form) {
    var input = form.querySelector('input[type="search"], input[name="q"]');
    var dropdown = form.querySelector('.peps-search-dropdown');
    if (!input || !dropdown) return;

    var listboxId = dropdown.id || 'pepsSearchListbox';
    dropdown.id = listboxId;
    input.setAttribute('role', 'combobox');
    input.setAttribute('aria-autocomplete', 'list');
    input.setAttribute('aria-expanded', 'false');
    input.setAttribute('aria-controls', listboxId);

    var debounceTimer = null;
    var activeIndex = -1;
    var optionEls = [];
    var currentQuery = '';

    function closeDropdown() {
      dropdown.hidden = true;
      dropdown.innerHTML = '';
      input.setAttribute('aria-expanded', 'false');
      input.removeAttribute('aria-activedescendant');
      activeIndex = -1;
      optionEls = [];
    }

    function setActive(idx) {
      if (!optionEls.length) {
        activeIndex = -1;
        input.removeAttribute('aria-activedescendant');
        return;
      }
      if (idx < 0) idx = optionEls.length - 1;
      if (idx >= optionEls.length) idx = 0;

      for (var i = 0; i < optionEls.length; i++) {
        optionEls[i].setAttribute('aria-selected', i === idx ? 'true' : 'false');
        optionEls[i].classList.toggle('is-active', i === idx);
      }
      activeIndex = idx;
      input.setAttribute('aria-activedescendant', optionEls[idx].id);
      if (typeof optionEls[idx].scrollIntoView === 'function') {
        optionEls[idx].scrollIntoView({ block: 'nearest' });
      }
    }

    function renderDropdown(query) {
      var q = (query || '').trim();
      currentQuery = q;
      if (q.length < 2) {
        closeDropdown();
        return;
      }

      loadIndex().then(function (items) {
        if ((input.value || '').trim() !== q) return;
        var res = searchItems(items, q);
        if (!res.results.length) {
          dropdown.innerHTML = renderEmptyStateHtml(false);
          dropdown.hidden = false;
          input.setAttribute('aria-expanded', 'true');
          optionEls = [];
          activeIndex = -1;
          return;
        }

        var grouped = groupResults(res.results, 3, 10);
        var html = '<div class="peps-search-scroll" role="listbox" aria-label="Résultats de recherche">';
        var optIdx = 0;

        for (var g = 0; g < grouped.groups.length; g++) {
          var grp = grouped.groups[g];
          html += '<div class="peps-search-group">';
          html += '<div class="peps-search-group-title">' + escapeHtml(grp.name) + '</div>';
          for (var i = 0; i < grp.items.length; i++) {
            var it = grp.items[i];
            var optId = listboxId + '-opt-' + optIdx;
            html +=
              '<a href="' + escapeHtml(it.u) + '" class="peps-search-option" role="option" id="' + optId + '" aria-selected="false">' +
                '<span class="peps-search-opt-icon">' + groupIconSvg(it.g) + '</span>' +
                '<span class="peps-search-opt-body">' +
                  '<span class="peps-search-opt-title">' + highlightMatches(it.t, res.tokens) + '</span>' +
                  '<span class="peps-search-opt-ctx">' + escapeHtml(GROUP_SHORT[it.g] || it.g) + ' · ' + escapeHtml(cleanContextUrl(it.u)) + '</span>' +
                '</span>' +
              '</a>';
            optIdx++;
          }
          html += '</div>';
        }
        html += '</div>';

        var allUrl = '/recherche.html?q=' + encodeURIComponent(q);
        html +=
          '<a href="' + allUrl + '" class="peps-search-view-all">' +
            'Voir tous les résultats (' + res.results.length + ') pour «&nbsp;' + escapeHtml(q) + '&nbsp;» →' +
          '</a>';

        dropdown.innerHTML = html;
        dropdown.hidden = false;
        input.setAttribute('aria-expanded', 'true');
        optionEls = Array.prototype.slice.call(dropdown.querySelectorAll('.peps-search-option'));
        activeIndex = -1;
      });
    }

    input.addEventListener('focus', function () {
      loadIndex();
      var q = (input.value || '').trim();
      if (q.length >= 2 && dropdown.hidden) {
        renderDropdown(q);
      }
    });

    input.addEventListener('input', function () {
      if (debounceTimer) clearTimeout(debounceTimer);
      var val = input.value || '';
      if (val.trim().length < 2) {
        closeDropdown();
        return;
      }
      debounceTimer = setTimeout(function () {
        renderDropdown(val);
      }, 200);
    });

    input.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (!dropdown.hidden) {
          e.preventDefault();
          closeDropdown();
        }
        return;
      }
      if (e.key === 'ArrowDown') {
        if (dropdown.hidden && (input.value || '').trim().length >= 2) {
          renderDropdown(input.value);
          return;
        }
        if (optionEls.length) {
          e.preventDefault();
          setActive(activeIndex + 1);
        }
        return;
      }
      if (e.key === 'ArrowUp') {
        if (optionEls.length) {
          e.preventDefault();
          setActive(activeIndex - 1);
        }
        return;
      }
      if (e.key === 'Enter' && activeIndex >= 0 && optionEls[activeIndex]) {
        e.preventDefault();
        window.location.href = optionEls[activeIndex].getAttribute('href');
      }
    });

    form.addEventListener('submit', function (e) {
      var q = (input.value || '').trim();
      if (activeIndex >= 0 && optionEls[activeIndex]) {
        e.preventDefault();
        window.location.href = optionEls[activeIndex].getAttribute('href');
        return;
      }
      if (!q) {
        e.preventDefault();
        input.focus();
        return;
      }
      if (form.getAttribute('data-peps-search-mode') === 'page') {
        e.preventDefault();
        closeDropdown();
        var nextUrl = '/recherche.html?q=' + encodeURIComponent(q);
        if (window.history && window.history.replaceState) {
          window.history.replaceState({}, '', nextUrl);
        }
        renderFullSearchPage(q, 'Tous');
      }
    });

    document.addEventListener('click', function (e) {
      if (!form.contains(e.target)) {
        closeDropdown();
      }
    });
  }

  // =========================================================================
  // FULL RESULTS PAGE (/recherche.html?q=...)
  // =========================================================================
  function renderFullSearchPage(query, activeGroup) {
    var root = document.getElementById('pepsSearchResultsRoot');
    var summaryEl = document.getElementById('pepsSearchSummary');
    var tabsEl = document.getElementById('pepsSearchTabs');
    var inputEl = document.getElementById('pepsPageSearchInput');
    if (!root) return;

    var q = (query || '').trim();
    if (inputEl && inputEl.value !== q) inputEl.value = q;

    if (q) {
      document.title = 'Recherche : « ' + q + ' » | ProfEPS.ma';
    } else {
      document.title = 'Recherche | ProfEPS.ma';
    }

    if (q.length < 2) {
      if (summaryEl) {
        summaryEl.textContent = 'Tapez au moins 2 caractères pour rechercher parmi les 286 pages du site (APS, outils, ebooks, OP, QCM CRMEF et articles).';
      }
      if (tabsEl) tabsEl.innerHTML = '';
      root.innerHTML = renderEmptyStateHtml(true);
      return;
    }

    root.innerHTML = '<div class="peps-search-loading">Recherche en cours…</div>';

    loadIndex().then(function (items) {
      var res = searchItems(items, q);
      var grouped = groupResults(res.results, 0, 0);

      if (summaryEl) {
        summaryEl.textContent = res.results.length + ' résultat' + (res.results.length > 1 ? 's' : '') + ' pour « ' + q + ' »';
      }

      if (!res.results.length) {
        if (tabsEl) tabsEl.innerHTML = '';
        root.innerHTML = renderEmptyStateHtml(true);
        return;
      }

      var curTab = activeGroup || 'Tous';
      if (curTab !== 'Tous' && (!grouped.buckets[curTab] || !grouped.buckets[curTab].length)) {
        curTab = 'Tous';
      }

      if (tabsEl) {
        var tabHtml =
          '<button type="button" class="peps-search-tab' + (curTab === 'Tous' ? ' is-active' : '') + '" data-group="Tous">' +
            'Tous <span>' + res.results.length + '</span>' +
          '</button>';
        for (var i = 0; i < GROUP_ORDER.length; i++) {
          var gName = GROUP_ORDER[i];
          var cnt = grouped.buckets[gName] ? grouped.buckets[gName].length : 0;
          if (!cnt) continue;
          tabHtml +=
            '<button type="button" class="peps-search-tab' + (curTab === gName ? ' is-active' : '') + '" data-group="' + escapeHtml(gName) + '">' +
              escapeHtml(gName) + ' <span>' + cnt + '</span>' +
            '</button>';
        }
        tabsEl.innerHTML = tabHtml;

        var btns = tabsEl.querySelectorAll('.peps-search-tab');
        for (var b = 0; b < btns.length; b++) {
          btns[b].addEventListener('click', function () {
            renderFullSearchPage(q, this.getAttribute('data-group'));
          });
        }
      }

      var list = curTab === 'Tous' ? res.results : (grouped.buckets[curTab] || []);
      var html = '<div class="peps-search-results-grid">';
      for (var k = 0; k < list.length; k++) {
        var it = list[k];
        html +=
          '<a href="' + escapeHtml(it.u) + '" class="peps-search-result-card">' +
            '<div class="peps-search-result-top">' +
              '<span class="peps-search-result-icon">' + groupIconSvg(it.g) + '</span>' +
              '<span class="peps-search-result-kicker">' + escapeHtml(it.g) + '</span>' +
            '</div>' +
            '<h2 class="peps-search-result-title">' + highlightMatches(it.t, res.tokens) + '</h2>' +
            (it.d ? '<p class="peps-search-result-desc">' + highlightMatches(it.d, res.tokens) + '</p>' : '') +
            '<span class="peps-search-result-url">profeps.ma' + escapeHtml(it.u) + ' →</span>' +
          '</a>';
      }
      html += '</div>';
      root.innerHTML = html;
    });
  }

  function init() {
    var forms = document.querySelectorAll('[data-peps-search-form]');
    for (var i = 0; i < forms.length; i++) {
      bindCombobox(forms[i]);
    }

    if (document.getElementById('pepsSearchResultsRoot')) {
      var params = new URLSearchParams(window.location.search);
      var q = params.get('q') || '';
      renderFullSearchPage(q, 'Tous');
    }
  }

  // Expose lightweight helper for automated tests if needed
  window.ProfEPSSearch = {
    normalizeText: normalizeText,
    searchItems: searchItems,
    prepareIndex: prepareIndex
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
