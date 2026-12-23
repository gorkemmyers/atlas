/* scripts-bank.js — Güney Asya soru bankası ve arama (oturum motoru: js/play.js).
   DOM kullanmaz; Node’da test edilir (tools/test-scripts.cjs).
   Öğe anahtarı: as:<tür>:<kimlik>  (reg: yazı kimliği · pair: "a|b" · loc: yer kimliği)
   Yazının ADI hiçbir yerde sorulmaz: yazı görülür, haritada yeri gösterilir ya da benzeriyle karşılaştırılır. */
(function (g) {
  'use strict';
  var U = g.U, D = g.AS_DATA, G = g.AS_GEO;
  var S = D.sById, P = D.pById;

  var QUIZ_SCRIPTS = D.SCRIPTS.filter(function (s) { return !s.noquiz; }).map(function (s) { return s.id; });
  var REG_SCRIPTS = QUIZ_SCRIPTS.filter(function (id) { return D.statesOf(id, true).length > 0; });
  var PAIR_KEYS = Object.keys(D.PAIRS).filter(function (k) {
    var ab = k.split('|');
    return ab.every(function (id) { return !S[id].noquiz; }) && ab.some(function (id) { return D.statesOf(id, true).length > 0; });
  });
  /* haritada parmakla seçilmesi zor yerler: küçük alan ya da dağınık adalar */
  var SCATTERED = { 'andaman-nicobar': 1, 'lakshadweep': 1 };
  var TINY = null;
  function tiny() {
    if (!TINY) { TINY = {}; D.PLACES.forEach(function (p) { if (SCATTERED[p.id] || (G.p[p.id] && G.p[p.id].ar < 4000)) TINY[p.id] = true; }); }
    return TINY;
  }

  var KINDS = { reg: 'Yazıdan yer', pair: 'Benzer yazılar', loc: 'Yer adı' };
  var ALL_KINDS = ['reg', 'pair', 'loc'];
  var CATS = [
    { id: 'yer', label: 'Yazıdan yer', kinds: ['reg'] },
    { id: 'cift', label: 'Benzer yazılar', kinds: ['pair'] },
    { id: 'harita', label: 'Yer adı', kinds: ['loc'] }
  ];
  var PRESETS = [
    { id: 'karisik', title: 'Karma tekrar', sub: 'Hepsinden, unutmaya başladıkların önce', main: true, kinds: ALL_KINDS },
    { id: 'yer', title: 'Yazıdan yer bul', sub: 'Tabeladaki yazıyı gör, haritada yerine dokun', kinds: ['reg'] },
    { id: 'cift', title: 'Benzer yazıları ayır', sub: 'İki tabeladan hangisi sorulan eyaletin?', kinds: ['pair'] },
    { id: 'guney', title: 'Güney dörtlüsü', sub: 'Telugu, Kannada, Malayalam, Tamil', kinds: ['reg', 'pair'], scope: ['south'] },
    { id: 'harita', title: 'Eyalet ve başkent adı', sub: 'Latin harfli tabeladaki adı haritada bul', kinds: ['loc'] }
  ];

  /* ---------------- yardımcılar ---------------- */
  function kindTR(kind) { return kind === 'state' ? 'Eyalet' : kind === 'ut' ? 'Birlik bölgesi' : 'Ülke'; }
  function famOf(sid) { return D.FAMS.filter(function (f) { return f.id === S[sid].fam; })[0]; }
  function mainCls(pid) { return 's' + S[P[pid].main[0]].cls; }
  function uses(pid, sid) { return P[pid].main.indexOf(sid) >= 0; }
  function usesAny(pid, sid) { return P[pid].main.indexOf(sid) >= 0 || P[pid].also.indexOf(sid) >= 0; }
  function nbOf(pid) { return (G.p[pid] && G.p[pid].nb) || []; }
  function names(ids, n) {
    var arr = ids.map(function (i) { return P[i].en; });
    if (n && arr.length > n) return arr.slice(0, n).join(', ') + ' +' + (arr.length - n);
    return arr.join(', ');
  }
  function scriptNames(ids) { return ids.map(function (i) { return S[i].tr; }).join(', '); }
  function inFams(fams, ids) {
    if (!fams || !fams.length) return true;
    return ids.some(function (i) { return fams.indexOf(S[i].fam) >= 0; });
  }
  function specWords(sid) {
    var ws = S[sid].words;
    if (sid === 'asm') ws = ws.filter(function (w) { return /[ৰৱ]/.test(w[0]); });   // Bengali ile karışmasın: ayırt edici harf şart
    return ws;
  }
  function pickWord(sid, avoid) {
    var ws = specWords(sid), pool = ws.filter(function (w) { return w[0] !== avoid; });
    return U.pick(pool.length ? pool : ws);
  }
  function parseKey(key) {
    var m = /^as:([a-z0-9]+):(.+)$/.exec(String(key));
    return m && KINDS[m[1]] ? { kind: m[1], id: m[2] } : null;
  }
  /* scope: yazı ailesi kimlikleri (boşsa hepsi) */
  function itemKeys(kind, scope) {
    var ids;
    switch (kind) {
      case 'reg': ids = REG_SCRIPTS.filter(function (i) { return inFams(scope, [i]); }); break;
      case 'pair': ids = PAIR_KEYS.filter(function (k) { return inFams(scope, k.split('|')); }); break;
      case 'loc': ids = D.PLACES.filter(function (p) { return inFams(scope, [p.main[0]]); }).map(function (p) { return p.id; }); break;
      default: ids = [];
    }
    return ids.map(function (i) { return 'as:' + kind + ':' + i; });
  }
  function allKeys() { return ALL_KINDS.reduce(function (a, k) { return a.concat(itemKeys(k, [])); }, []); }
  /* bir yerin anahtarları: adı, baskın yazısı ve o yazının karışan çiftleri */
  function placeKeys(pid) {
    var m0 = P[pid].main[0];
    return ['as:loc:' + pid].concat(REG_SCRIPTS.indexOf(m0) >= 0 ? ['as:reg:' + m0] : [], PAIR_KEYS.filter(function (k) { return k.split('|').indexOf(m0) >= 0; }).map(function (k) { return 'as:pair:' + k; }));
  }

  /* ---------------- ipuçları ---------------- */
  function regHints(s, acc) {
    var zones = U.uniq(acc.map(function (i) { return P[i].zone; })), inZones = D.PLACES.filter(function (p) { return zones.indexOf(p.zone) >= 0; }).map(function (p) { return p.id; });
    return [{ k: 'Biçim', t: s.gist }, { k: 'Yön', t: zones.map(function (z) { return D.ZONES[z]; }).join(', '), ids: inZones }];
  }
  function locHints(p) {
    var nb = nbOf(p.id), steps = [{ k: 'Yön', t: D.ZONES[p.zone], ids: D.PLACES.filter(function (q) { return q.zone === p.zone; }).map(function (q) { return q.id; }) }];
    if (nb.length) steps.push({ k: 'Komşular', t: names(nb, 7), ids: nb });
    return steps;
  }

  /* ---------------- soru üretimi (biçim: js/play.js başlığı; el/mini öğelerini js/play-as.js ekler) ---------------- */
  function buildPair(pair) {
    var ab = pair.split('|'), cand = ab.filter(function (id) { return D.statesOf(id, true).length > 0; });
    var target = U.pick(cand.length ? cand : ab), other = ab[0] === target ? ab[1] : ab[0];
    var allSt = D.statesOf(target, true), clean = allSt.filter(function (pid) { return !usesAny(pid, other); });
    var place = U.pick(clean.length ? clean : allSt), otherSt = D.statesOf(other, true);
    function opt(sid, label) { return { id: sid, label: label, spec: { sid: sid, text: pickWord(sid)[0] } }; }
    return {
      key: 'as:pair:' + pair, kind: 'pair', mode: 'mc', ask: P[place].en + ' tabelası hangisi?', prompt: { t: 'pair', ab: ab },
      options: U.shuffle([opt(target, P[place].en), opt(other, otherSt.length ? names(otherSt, 2) : 'ikincil yazı')]), correct: target,
      accept: [], focus: [place], show: allSt.length ? allSt : [place], primary: place,
      answer: P[place].en, note: D.pairTell(ab[0], ab[1]), hints: [{ k: 'Bak', t: S[target].tells[0] || S[target].gist }], card: null
    };
  }
  function buildReg(sid) {
    var s = S[sid], acc = D.statesOf(sid, true);
    var near = D.PLACES.filter(function (p) { return p.also.indexOf(sid) >= 0 && p.main.indexOf(sid) < 0; }).map(function (p) { return p.id; });
    return {
      key: 'as:reg:' + sid, kind: 'reg', mode: 'map', plain: true, ask: 'Bu yazı nerede baskın?', prompt: { t: 'spec', sid: sid, text: pickWord(sid)[0] },
      accept: acc, focus: [], show: acc, primary: acc[0], near: near, nearText: 'Orada da görülür ama baskın değildir.',
      answer: names(acc, 5), note: s.gist, hints: regHints(s, acc), card: { k: 'script', id: sid }
    };
  }
  /* Latin harfli tabelada eyalet adı da şehir adı da geçer: ikisinden biri sorulur */
  function buildLoc(pid) {
    var p = P[pid], cs = D.CITIES[pid] || [], city = cs.length && Math.random() < 0.6 ? U.pick(cs) : null;
    return {
      key: 'as:loc:' + pid, kind: 'loc', mode: 'map', plain: true, ask: city ? 'Bu şehir nerede?' : 'Burası nerede?', prompt: { t: 'road', main: city || p.en },
      accept: [pid], focus: [], show: [pid], primary: pid,
      answer: city ? city + ', ' + p.en : p.en, note: 'Tabelalarda ' + scriptNames(p.main) + ' yazısı görülür.', hints: locHints(p), card: { k: 'place', id: pid }
    };
  }
  function build(key) {
    var pk = parseKey(key);
    if (!pk) throw new Error('geçersiz anahtar: ' + key);
    return pk.kind === 'pair' ? buildPair(pk.id) : pk.kind === 'reg' ? buildReg(pk.id) : buildLoc(pk.id);
  }

  /* ---------------- arama ---------------- */
  function search(text) {
    var t = D.norm(text), out = [];
    if (!t) return out;
    function score(fields) {
      var best = 9;
      fields.forEach(function (f) {
        var n = D.norm(f);
        if (!n) return;
        if (n === t) best = Math.min(best, 0);
        else if (n.indexOf(t) === 0) best = Math.min(best, 1);
        else if (n.indexOf(t) > 0) best = Math.min(best, 2);
      });
      return best;
    }
    D.PLACES.forEach(function (p) {
      var nn = D.NATIVE[p.id], sc = score([p.en, p.short, p.cap, p.lang, nn[1], nn[2]].concat(D.ALIAS[p.id] || []));
      if (sc < 9) out.push({ type: 'place', id: p.id, label: p.en, sub: kindTR(p.kind) + ', ' + scriptNames(p.main) + ' yazısı', sc: sc });
    });
    D.SCRIPTS.forEach(function (s) {
      var sc = score([s.tr, s.nat, s.langs, s.lang]);
      if (sc < 9) out.push({ type: 'script', id: s.id, label: s.tr + ' yazısı', sub: s.langs, sc: sc });
    });
    out.sort(function (a, b) { return a.sc - b.sc || (a.type === b.type ? 0 : a.type === 'script' ? -1 : 1); });
    return out.slice(0, 8);
  }

  /* ---------------- harita: dokunma çözümü ----------------
     Küçük ve dağınık yerler (Delhi, Chandigarh, Lakshadweep…) parmakla tutturulamaz:
     dokunma noktasına yeterince yakın küçük yer varsa o seçilir. */
  function resolveTap(map, hit) {
    var tolPx = hit && hit.id ? 9 : 18, tol = tolPx / map.cam.k, best = null, bd = Infinity;
    if (hit && hit.id && tiny()[hit.id]) return hit.id;
    Object.keys(tiny()).forEach(function (id) {
      var rings = map.Geom.ringsOf(id), d;
      if (map.Geom.pip(rings, hit.x, hit.y)) d = 0;
      else d = Math.sqrt(map.Geom.nearestPoint(rings, hit.x, hit.y).d2);
      if (d <= tol && d < bd) { bd = d; best = id; }
    });
    return best || (hit && hit.id) || null;
  }

  g.ASBank = {
    KINDS: KINDS, CATS: CATS, ALL_KINDS: ALL_KINDS, PRESETS: PRESETS, QUIZ_SCRIPTS: QUIZ_SCRIPTS, REG_SCRIPTS: REG_SCRIPTS, PAIR_KEYS: PAIR_KEYS, TINY: TINY,
    itemKeys: itemKeys, allKeys: allKeys, placeKeys: placeKeys, parseKey: parseKey, build: build, search: search, resolveTap: resolveTap,
    kindTR: kindTR, famOf: famOf, mainCls: mainCls, uses: uses, usesAny: usesAny, nbOf: nbOf, names: names, scriptNames: scriptNames, pickWord: pickWord, specWords: specWords
  };
})(typeof window !== 'undefined' ? window : globalThis);
