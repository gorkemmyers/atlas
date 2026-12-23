/* play-as.js — Güney Asya oyun kartı (js/play.js'in kullandığı spec): yazılı tabela görselleri, simülasyon ipuçları.
   Yazının adı sorulmaz; yazı görülür, haritada yeri bulunur ya da benzeriyle karşılaştırılır. */
(function (g) {
  'use strict';
  var U = g.U, D = g.AS_DATA, B = g.ASBank, A = g.AlfabeUI, Play = g.Play, h = U.h, S = D.sById, P = D.pById;
  /* biçime göre sıra (GROUPS), haritada baskın olduğu yeri olmayanlar çıkarılmış */
  var ORDER = D.GROUPS.reduce(function (a, x) { return a.concat(x.ids); }, []).filter(function (sid) { return D.statesOf(sid, true).length; });

  function opt(o) {
    var n = Array.from(o.spec.text).length;
    return h('span', { 'class': 'opt-spec' }, A.sp(o.spec.sid, o.spec.text, 'opt-spec-t' + (n >= 12 ? ' spec-xl' : n >= 9 ? ' spec-l' : '')));
  }

  Play.register('guneyasya', function () {
    var G = g.AS_GEO, geom = g.ASGeom || (g.ASGeom = g.Geom.make(G));

    function build(key) {
      var q = B.build(key), pr = q.prompt;
      if (pr.t === 'spec') { q.el = function () { return A.signEl(pr.sid, pr.text); }; q.mini = function () { return A.sp(pr.sid, pr.text); }; }
      else if (pr.t === 'photo') { q.el = function () { return Play.sign.photo(pr.set, 'Soru fotoğrafı'); }; q.mini = function () { return A.sp(pr.sid, S[pr.sid].nat); }; }
      else if (pr.t === 'pin') { q.el = function () { return Play.sign.code(pr.main, 'PIN'); }; q.mini = function () { return pr.main; }; }
      else if (pr.t === 'road') { q.el = function () { return Play.sign.road(pr.main); }; q.mini = function () { return pr.main; }; }
      else {
        q.el = null;
        q.mini = function () { return h('span', {}, A.sp(pr.ab[0], S[pr.ab[0]].nat), ' / ', A.sp(pr.ab[1], S[pr.ab[1]].nat)); };
        q.options.forEach(function (o) { o.el = function () { return opt(o); }; });
      }
      return q;
    }
    function sameScript(sid) { return D.statesOf(sid, true); }

    return {
      rid: 'guneyasya', place: 'Güney Asya', unit: 'yer', geo: G, geom: geom, theme: 'as', maxK: 14, maxFit: 8, kmScale: 420, mesh: { mc: true },
      ids: D.PLACES.map(function (p) { return p.id; }),
      name: function (id) { return P[id].en; }, short: function (id) { return P[id].short; }, fill: B.mainCls,
      tapInfo: function (id) { return P[id].en; }, tap: B.resolveTap,
      scopeLabel: 'Yazı ailesi',
      scopes: D.FAMS.map(function (f) { return { v: f.id, label: f.label, ids: D.PLACES.filter(function (p) { return S[p.main[0]].fam === f.id; }).map(function (p) { return p.id; }) }; }),
      presets: B.PRESETS, cats: B.CATS, keys: B.itemKeys, build: build, unitKeys: B.placeKeys,
      store: function () { return g.Store.data.simAs; },
      card: function (x, o) {
        var co = { compact: true, onPlace: o && o.onSelect, onScript: function (sid) { g.VNApp.launch = { script: sid }; g.VNApp.go('alfabe', 'guneyasya'); } };
        if (typeof x === 'string') return A.placeCard(x, co);
        return !x.card ? null : x.card.k === 'script' ? A.scriptCard(x.card.id, co) : A.placeCard(x.card.id, co);
      },
      /* Harita bölümü ve konu sayfaları (js/view-map.js, js/guide.js) */
      labelSize: 10.5, searchHint: 'Eyalet, şehir ya da dil ara', groupsLead: 'bir yazı',
      stripInfo: function (id) { return P[id].main.map(function (i) { return S[i].tr; }).join(', '); },
      map: {
        colors: [{ v: 'script', label: 'Yazı', note: 'Baskın yazıya göre boyalı.', fill: B.mainCls, rows: function () {
          return ORDER.map(function (sid) { return { cls: 's' + S[sid].cls, label: S[sid].yer, sub: S[sid].tr, ids: D.statesOf(sid, true) }; });
        } }],
        labels: [{ v: 'name', label: 'Ad', fn: function (id) { return P[id].short; } },
          { v: 'script', label: 'Yazı', title: 'Yazının kendisi', size: 15, fn: function (id) { var m = P[id].main[0]; return m === 'latn' ? 'Abc' : S[m].nat; }, cls: function (id) { return 'sp-' + P[id].main[0]; } },
          { v: 'none', label: 'Kapalı', fn: null }]
      },
      groups: function () {
        return ORDER.map(function (sid) {
          var ids = D.statesOf(sid, true);
          return { key: sid, label: S[sid].yer, el: function () { return A.sp(sid, sid === 'latn' ? 'Abc' : A.sample(sid)[0]); }, cue: S[sid].gist, cls: 's' + S[sid].cls, ids: ids,
            card: function (o) { return A.scriptCard(sid, { onPlace: o.onSelect, onScript: o.onGroup }); } };
        });
      },
      search: function (q) { return B.search(q).map(function (r) { return r.type === 'script' ? { group: r.id, label: S[r.id].yer, sub: r.label } : { id: r.id, label: r.label, sub: r.sub }; }); },
      full: function (id, o) { return A.placeCard(id, { onPlace: o.onSelect, onScript: o.onGroup }); },

      types: [{ v: 'script', label: 'Yerel yazılı tabela' }, { v: 'road', label: 'Yol tabelası' }, { v: 'photo', label: 'Fotoğraf' }, { v: 'pin', label: 'Posta kodu' }],
      hasClue: function (type, id) { return type === 'road' || B.unitHas(type === 'photo' ? 'foto' : type === 'pin' ? 'pin' : 'reg', id); },
      clue: function (type, id) {
        var p = P[id], m0 = p.main[0], w;
        if (type === 'photo' || type === 'pin') {
          var fk = B.placeKeys(id).filter(function (k) { return k.indexOf('as:foto:') === 0; }), x = build(type === 'pin' ? 'as:pin:' + id : U.pick(fk));
          return { key: x.key, ask: x.ask, el: x.el(), accept: x.accept, title: x.answer, meaning: x.note, hints: x.hints };
        }
        if (type === 'script') {
          w = B.pickWord(m0);
          var q = B.build('as:reg:' + m0);
          return { key: 'as:reg:' + m0, ask: 'Bu tabela nerede?', el: A.signEl(m0, w[0]), accept: sameScript(m0), title: B.names(sameScript(m0), 5), meaning: q.note, hints: q.hints };
        }
        /* iki satır: eyaletin bir şehri + komşu yerin bir şehri; üstte eyaletin kendi yazısıyla adı */
        var cities = D.CITIES[id] || [p.en], nbs = B.nbOf(id).filter(function (x) { return D.CITIES[x]; }), nb = nbs.length ? U.pick(nbs) : null, nat = D.NATIVE[id];
        function km(a, b) { var u = G.p[a].lp, v = G.p[b].lp; return Math.max(40, Math.round(geom.hav(geom.toLL(u[0], u[1]), geom.toLL(v[0], v[1])) * 1.2 / 10) * 10); }
        var city = U.pick(cities);
        return {
          key: 'as:loc:' + id, ask: 'Bu yol tabelası nerede?', accept: [id], hints: B.build('as:loc:' + id).hints, meaning: city + ', ' + p.en + ' içinde.',
          el: h('div', { 'class': 'road-sign road-green' },
            m0 === 'latn' ? null : h('div', { 'class': 'rs-row' }, A.sp(m0, nat[1], 'rs-name')),
            h('div', { 'class': 'rs-row' }, h('span', { 'class': 'rs-name' }, city), h('span', { 'class': 'rs-km' }, (12 + U.rand(60)) + ' km')),
            nb ? h('div', { 'class': 'rs-row' }, h('span', { 'class': 'rs-name' }, U.pick(D.CITIES[nb])), h('span', { 'class': 'rs-km' }, km(id, nb) + ' km')) : null)
        };
      }
    };
  });
})(typeof window !== 'undefined' ? window : globalThis);
