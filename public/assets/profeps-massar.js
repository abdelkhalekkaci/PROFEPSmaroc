/* ProfEPS — Massar "export notes CC" files (2026-12-25).
 * PEPSMassar.parse(buf)        -> { meta, devoirs, students, sheetPath, prefix } or null if not a Massar notes export
 * PEPSMassar.fill(buf, info, col, notes) -> Uint8Array: the SAME file, only the note cells of one devoir column changed
 *   notes = { <rowNumber>: <number|null> }  (null = leave the cell empty)
 * Works on the raw .xlsx (zip) so Massar protections, hidden IDs, styles and validations stay byte-identical.
 * Needs window.XLSX (SheetJS, which includes CFB for zip); loads /assets/vendor/xlsx-0.20.3.full.min.js if missing. */
(function (root) {
  'use strict';
  var XLSX_SRC = '/assets/vendor/xlsx-0.20.3.full.min.js';
  var xp = null;
  function ensureXlsx() {
    if (root.XLSX && root.XLSX.CFB) return Promise.resolve(root.XLSX);
    if (typeof document === 'undefined') return Promise.reject(new Error('no XLSX'));
    if (!xp) xp = new Promise(function (res, rej) {
      var s = document.createElement('script');
      s.src = XLSX_SRC;
      s.onload = function () { res(root.XLSX); };
      s.onerror = function () { xp = null; rej(new Error('xlsx')); };
      document.head.appendChild(s);
    });
    return xp;
  }
  function u8(buf) { return buf instanceof Uint8Array ? new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength) : new Uint8Array(buf); }
  function dec(bytes) { return new TextDecoder('utf-8').decode(bytes); }
  function enc(str) { return new TextEncoder().encode(str); }
  function clean(v) { return String(v == null ? '' : v).replace(/\s+/g, ' ').trim(); }

  function zipRead(X, data) { return X.CFB.read(u8(data), { type: 'array' }); }
  function entry(cfb, path) {
    var want = path.replace(/^\/+/, '').toLowerCase();
    for (var i = 0; i < cfb.FullPaths.length; i++) {
      var p = cfb.FullPaths[i].replace(/^Root Entry\//i, '').replace(/^\/+/, '').toLowerCase();
      if (p === want && cfb.FileIndex[i].type === 2) return cfb.FileIndex[i];
    }
    return null;
  }
  function sheetPathFor(cfb, sheetName) {
    var wb = entry(cfb, 'xl/workbook.xml'), rels = entry(cfb, 'xl/_rels/workbook.xml.rels');
    if (!wb || !rels) return 'xl/worksheets/sheet1.xml';
    var w = dec(wb.content), r = dec(rels.content);
    var re = /<(?:\w+:)?sheet\b[^>]*>/g, m, rid = null, first = null;
    while ((m = re.exec(w))) {
      var name = (m[0].match(/\bname="([^"]*)"/) || [])[1];
      var id = (m[0].match(/\br:id="([^"]*)"/) || [])[1];
      if (!first) first = id;
      if (name === sheetName) { rid = id; break; }
    }
    rid = rid || first;
    var rel = new RegExp('<(?:\\w+:)?Relationship\\b[^>]*\\bId="' + rid + '"[^>]*>').exec(r);
    var target = rel && (rel[0].match(/\bTarget="([^"]*)"/) || [])[1];
    if (!target) return 'xl/worksheets/sheet1.xml';
    target = target.replace(/^\/?xl\//, '');
    return 'xl/' + target.replace(/^\.\//, '');
  }

  var NIV = [
    [/الثانية\s*(?:سلك\s*)?(?:ل|بال)?باكالوريا|الثانية باك/, '2Bac'], [/الأولى\s*(?:سلك\s*)?(?:ل|بال)?باكالوريا|الأولى باك|الاولى باك/, '1Bac'],
    [/الجذع/, 'TC'], [/الثالثة\s*(?:من\s*)?(?:التعليم\s*)?(?:الثانوي\s*)?(?:ال)?إعدادي|الثالثة إعدادي|الثالثة اعدادي/, '3AC'],
    [/الثانية\s*(?:من\s*)?(?:التعليم\s*)?(?:الثانوي\s*)?(?:ال)?إعدادي|الثانية إعدادي|الثانية اعدادي/, '2AC'],
    [/الأولى\s*(?:من\s*)?(?:التعليم\s*)?(?:الثانوي\s*)?(?:ال)?إعدادي|الأولى إعدادي|الاولى اعدادي/, '1AC'], [/ابتدائي/, 'Primaire'],
  ];
  function niveauOf(s, cls) {
    for (var i = 0; i < NIV.length; i++) if (NIV[i][0].test(s)) return NIV[i][1];
    var c = String(cls || '').toUpperCase();
    if (/^2BAC|^2AB/.test(c)) return '2Bac'; if (/^1BAC|^1AB/.test(c)) return '1Bac'; if (/^TC/.test(c)) return 'TC';
    if (/^3A/.test(c)) return '3AC'; if (/^2A/.test(c)) return '2AC'; if (/^1A/.test(c)) return '1AC';
    return 'Autre';
  }

  /** Read a Massar notes export. Returns null when the file is not one. */
  function parse(buf) {
    return ensureXlsx().then(function (X) {
      var data = u8(buf);
      var wb = X.read(data, { type: 'array' });
      var sheetName = wb.SheetNames.indexOf('NotesCC') >= 0 ? 'NotesCC' : wb.SheetNames[0];
      var ws = wb.Sheets[sheetName];
      var rows = X.utils.sheet_to_json(ws, { header: 1, raw: true, defval: '' });
      var H = -1;
      for (var r = 0; r < Math.min(rows.length, 40); r++) {
        var line = (rows[r] || []).map(clean).join('|');
        if (/رقم\s*التلميذ/.test(line) && /(إسم|اسم)\s*التلميذ/.test(line)) { H = r; break; }
      }
      if (H < 0) return null;
      var hdr = rows[H].map(clean), sub = (rows[H + 1] || []).map(clean);
      var cId = -1, cCode = -1, cName = -1, cBirth = -1, devoirs = [];
      hdr.forEach(function (h, j) {
        if (h === 'ID' && cId < 0) cId = j;
        else if (/رقم\s*التلميذ/.test(h) && cCode < 0) cCode = j;
        else if (/(إسم|اسم)\s*التلميذ/.test(h) && cName < 0) cName = j;
        else if (/الإزدياد|الازدياد/.test(h) && cBirth < 0) cBirth = j;
        else if (/الفرض/.test(h) && /النقطة/.test(sub[j] || '') && !devoirs.some(function (d) { return d.label === h; })) {
          devoirs.push({ n: devoirs.length + 1, label: h, col: X.utils.encode_col(j) });
        }
      });
      if (cCode < 0 || cName < 0 || !devoirs.length) return null;
      var start = H + 2;
      var students = [];
      for (var i = start; i < rows.length; i++) {
        var row = rows[i] || [];
        var code = clean(row[cCode]), name = clean(row[cName]);
        if (!code && !name) { if (students.length) break; else continue; }
        var notes = {};
        devoirs.forEach(function (d) { var v = row[X.utils.decode_col(d.col)]; if (v !== '' && v != null && !isNaN(+v)) notes[d.col] = +v; });
        var birth = cBirth >= 0 ? row[cBirth] : '';
        if (typeof birth === 'number') birth = X.SSF.format('dd-mm-yyyy', birth);
        students.push({ row: i + 1, id: cId >= 0 ? clean(row[cId]) : '', m: code, n: name, b: clean(birth), notes: notes });
      }
      var cell = function (a) { var c = ws[a]; return c ? clean(c.w || c.v) : ''; };
      // header block: label cells followed by their value cell on the same row
      var meta = {};
      var LABELS = [['academie', /أكاديمية/], ['direction', /الإقليمية/], ['etablissement', /^مؤسسة/], ['niveau', /المستوى/], ['classe', /^القسم/],
        ['prof', /الاستاذ|الأستاذ/], ['session', /الدورة/], ['matiere', /^المادة/], ['annee', /السنة الدراسية/]];
      for (var rr = 0; rr < H; rr++) {
        var rw = rows[rr] || [];
        for (var cc = 0; cc < rw.length; cc++) {
          var t = clean(rw[cc]);
          if (!t) continue;
          LABELS.forEach(function (L) {
            if (meta[L[0]] === undefined && L[1].test(t)) {
              for (var k = cc + 1; k < Math.min(rw.length, cc + 6); k++) { var v = clean(rw[k]); if (v) { meta[L[0]] = v; break; } }
            }
          });
        }
      }
      meta.direction = (meta.direction || '').replace(/^إقليم\s*:\s*/, '');
      meta.niveauCode = niveauOf(meta.niveau || '', meta.classe);
      meta.annee = (meta.annee || '').replace('/', '-');
      var cfb = zipRead(X, data);
      return { meta: meta, devoirs: devoirs, students: students, sheet: sheetName, sheetPath: sheetPathFor(cfb, sheetName), cellA1: cell('A1') };
    });
  }


  /* ---- minimal zip rewrite: copy every entry byte for byte (same order, dates, compression), replace one entry (stored) ---- */
  var CRC = null;
  function crc32(b) {
    if (!CRC) { CRC = new Uint32Array(256); for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; CRC[n] = c >>> 0; } }
    var x = 0xFFFFFFFF; for (var i = 0; i < b.length; i++) x = CRC[(x ^ b[i]) & 0xFF] ^ (x >>> 8);
    return (x ^ 0xFFFFFFFF) >>> 0;
  }
  function cp(d, a, b) { var o = new Uint8Array(b - a); o.set(d.subarray(a, b)); return o; }
  function rezip(orig, path, content) {
    var d = u8(orig), dv = new DataView(d.buffer, d.byteOffset, d.byteLength);
    var eocd = -1;
    for (var i = d.length - 22; i >= Math.max(0, d.length - 70000); i--) if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    if (eocd < 0) throw new Error('zip: no end record');
    var count = dv.getUint16(eocd + 10, true), cdOff = dv.getUint32(eocd + 16, true);
    var parts = [], central = [], offset = 0, p = cdOff, found = false;
    for (var e = 0; e < count; e++) {
      if (dv.getUint32(p, true) !== 0x02014b50) throw new Error('zip: bad central entry');
      var flags = dv.getUint16(p + 8, true), csize = dv.getUint32(p + 20, true);
      var nlen = dv.getUint16(p + 28, true), xlen = dv.getUint16(p + 30, true), clen = dv.getUint16(p + 32, true);
      var lho = dv.getUint32(p + 42, true);
      var name = new TextDecoder().decode(d.subarray(p + 46, p + 46 + nlen));
      var cen = cp(d, p, p + 46 + nlen + xlen + clen), cdv = new DataView(cen.buffer);
      var lnlen = dv.getUint16(lho + 26, true), lxlen = dv.getUint16(lho + 28, true);
      var dataStart = lho + 30 + lnlen + lxlen, dataEnd = dataStart + csize, local;
      if (name.toLowerCase() === path.toLowerCase()) {
        found = true;
        var crc = crc32(content);
        var head = cp(d, lho, lho + 30 + lnlen + lxlen), hdv = new DataView(head.buffer);
        hdv.setUint16(6, flags & ~8, true); hdv.setUint16(8, 0, true);
        hdv.setUint32(14, crc, true); hdv.setUint32(18, content.length, true); hdv.setUint32(22, content.length, true);
        local = [head, content];
        cdv.setUint16(8, flags & ~8, true); cdv.setUint16(10, 0, true);
        cdv.setUint32(16, crc, true); cdv.setUint32(20, content.length, true); cdv.setUint32(24, content.length, true);
      } else {
        var end = dataEnd;
        if (flags & 8) end += (dv.getUint32(dataEnd, true) === 0x08074b50 ? 16 : 12);
        local = [d.subarray(lho, end)];
      }
      cdv.setUint32(42, offset, true);
      local.forEach(function (x) { parts.push(x); offset += x.length; });
      central.push(cen);
      p += 46 + nlen + xlen + clen;
    }
    if (!found) throw new Error('zip: entry not found ' + path);
    var cdStart = offset, cdSize = 0;
    central.forEach(function (c) { parts.push(c); cdSize += c.length; });
    var tail = cp(d, eocd, eocd + 22 + dv.getUint16(eocd + 20, true)), tdv = new DataView(tail.buffer);
    tdv.setUint32(12, cdSize, true); tdv.setUint32(16, cdStart, true);
    parts.push(tail);
    var total = parts.reduce(function (a, x) { return a + x.length; }, 0), out = new Uint8Array(total), o = 0;
    parts.forEach(function (x) { out.set(x, o); o += x.length; });
    return out;
  }

  function fmtNum(v) {
    var n = Math.round(Math.max(0, Math.min(20, +v)) * 100) / 100;
    return String(n);
  }
  /** Return the same xlsx with the notes of one devoir column written. Everything else is untouched. */
  function fill(buf, info, col, notes) {
    return ensureXlsx().then(function (X) {
      var cfb = zipRead(X, buf);
      var e = entry(cfb, info.sheetPath || 'xl/worksheets/sheet1.xml');
      if (!e) throw new Error('sheet not found');
      var xml = dec(e.content);
      var changed = 0;
      Object.keys(notes).forEach(function (row) {
        var ref = col + row;
        var re = new RegExp('<((?:\\w+:)?)c\\b([^>]*?)\\br="' + ref + '"([^>]*?)(\\/>|>[\\s\\S]*?<\\/\\1c>)');
        var m = re.exec(xml);
        var v = notes[row];
        if (!m) return; // the template always has the cell; never add cells Massar does not expect
        var p = m[1];
        var attrs = (m[2] + ' ' + m[3]).replace(/\s*\bt="[^"]*"/g, '').replace(/\s+/g, ' ').trim();
        var open = '<' + p + 'c r="' + ref + '"' + (attrs ? ' ' + attrs : '');
        var repl = (v === null || v === undefined || v === '' || isNaN(+v))
          ? open + ' />'
          : open + ' t="n"><' + p + 'v>' + fmtNum(v) + '</' + p + 'v></' + p + 'c>';
        xml = xml.slice(0, m.index) + repl + xml.slice(m.index + m[0].length);
        changed++;
      });
      // keep a BOM if the original had one
      var bom = e.content[0] === 0xEF && e.content[1] === 0xBB && e.content[2] === 0xBF;
      var out = enc(bom && xml.charCodeAt(0) !== 0xFEFF ? '\uFEFF' + xml : xml);
      var res = rezip(buf, info.sheetPath || 'xl/worksheets/sheet1.xml', out);
      return { bytes: res, changed: changed };
    });
  }

  function toB64(bytes) {
    var s = '', b = u8(bytes);
    for (var i = 0; i < b.length; i += 0x8000) s += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000));
    return btoa(s);
  }
  function fromB64(str) {
    var bin = atob(str), out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  function normName(s) {
    return String(s || '').normalize('NFKD').replace(/[\u064B-\u065F\u0670\u0300-\u036f]/g, '')
      .replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').toLowerCase().replace(/[^a-z0-9\u0621-\u064A]+/g, ' ').trim();
  }
  function download(bytes, filename) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([bytes], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }));
    a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  }

  root.PEPSMassar = { ensureXlsx: ensureXlsx, parse: parse, fill: fill, toB64: toB64, fromB64: fromB64, normName: normName, download: download, niveauOf: niveauOf };
})(typeof window !== 'undefined' ? window : globalThis);
