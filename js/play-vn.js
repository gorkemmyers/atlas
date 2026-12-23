/* play-vn.js — Vietnam oyun kartı (js/play.js'in kullandığı spec): soru görselleri, simülasyon ipuçları */
(function (g) {
  'use strict';
  var U = g.U, UI = g.UI, D = g.VN_DATA, B = g.Bank, Paint = g.Paint, Play = g.Play, h = U.h;

  /* tabela örneği için uydurma işletme adları (Play.sign.shop) */
  var SHOPS = ['Tạp hóa Minh Châu', 'Quán cơm Hương Quê', 'Sửa xe Thành Công', 'Nhà nghỉ Hoàng Anh', 'Cà phê Phúc Lộc', 'Tiệm thuốc Kim Ngân', 'Bánh mì Ngọc Lan', 'Điện máy Thanh Tâm', 'Vật liệu Tuấn Kiệt', 'Nhà hàng Bảo Anh'];

  function shopSign(area) { return Play.sign.shop({ lang: 'vi', tag: 'ĐT:', names: SHOPS, fmt: { 3: '# 1ddd dddd', 4: '# 1dd dddd' } }, area); }
  function roadSign(rows) {
    return h('div', { 'class': 'road-sign' }, rows.map(function (r) {
      return h('div', { 'class': 'rs-row' }, h('span', { 'class': 'rs-name' }, r[0]), h('span', { 'class': 'rs-km' }, r[1] + ' km'));
    }));
  }
  /* iki ilin arası: kuş uçuşu uzaklık × 1,2 (levhadaki sayı inandırıcı olsun) */
  function kmBetween(a, b) {
    var G = g.VN_GEO.p, x = g.Geom.toLL(G[a].lp[0], G[a].lp[1]), y = g.Geom.toLL(G[b].lp[0], G[b].lp[1]);
    return Math.max(25, Math.round(g.Geom.hav(x, y) * 1.2 / 5) * 5);
  }
  function cityOf(p) { return B.hasCap(p) ? p.cap : B.shortName(p); }

  Play.register('vietnam', function () {
    var ids = D.provinces.map(function (p) { return p.id; }), G = g.VN_GEO;

    function promptEl(pr) {
      if (pr.t === 'phone') return shopSign(pr.area);
      if (pr.t === 'photo') return Play.sign.photo(pr.set, 'Soru fotoğrafı');
      return h('div', { 'class': 'pr' }, Play.sign.road(pr.main), pr.sub ? h('div', { 'class': 'pr-sub' }, pr.sub) : null);
    }
    function build(key) {
      var q = B.build(key), pr = q.prompt;
      q.el = function () { return promptEl(pr); };
      q.mini = function () { return pr.t === 'phone' ? h('span', { 'class': 'area' }, pr.area) : pr.main; };
      q.hints = g.Hints.forQuestion(q);
      return q;
    }

    return {
      rid: 'vietnam', place: 'Vietnam', unit: 'il', geo: G, geom: g.Geom, theme: 'vn', maxK: 36, maxFit: 8, kmScale: 250,
      ids: ids,
      name: function (id) { return D.pById[id].vi; },
      short: function (id) { return B.shortName(D.pById[id]); },
      fill: function (id) { return 'q' + B.regIdx[D.pById[id].region]; },
      tapInfo: function (id) { var p = D.pById[id]; return B.shortName(p) + ', ' + B.A0(p.area); },
      scopeLabel: 'Bölge',
      scopes: D.regions.map(function (r, i) { return { v: r.id, label: r.short, cls: 'q' + i, ids: D.provinces.filter(function (p) { return p.region === r.id; }).map(function (p) { return p.id; }) }; }),
      presets: B.PRESETS, cats: B.CATS,
      keys: B.itemKeys, build: build, unitKeys: B.provKeys,
      store: function () { return g.Store.data.sim; },
      card: function (x, o) {
        if (typeof x === 'string') return UI.provCard(x, { compact: true, onSelect: o.onSelect });
        if (x.card && x.card.k === 'region') return UI.regionCard(x.card.id, { onSelect: o.onSelect });
        if (x.kind === 'syl') return null;
        return UI.provCard(x.primary, { compact: true, onSelect: o.onSelect });
      },

      /* Harita bölümü ve konu sayfaları (js/view-map.js, js/guide.js) */
      labelSize: 10.5, searchHint: 'İl, şehir ya da alan kodu ara', groupsLead: 'bir bölge',
      stripInfo: function (id) { var p = D.pById[id]; return B.A0(p.area) + ', ' + D.regionById[p.region].tr; },
      map: {
        colors: [['region', 'Bölge'], ['names', 'İl adı kalıbı'], ['area', 'Alan kodu']].map(function (m) {
          return { v: m[0], label: m[1], fill: function (id) { return Paint.cls(m[0], id); }, rows: function () { return Paint.legend(m[0]); } };
        }),
        labels: [{ v: 'name', label: 'Ad', fn: Paint.labelFn('name') }, { v: 'area', label: 'Kod', title: 'Alan kodu', fn: Paint.labelFn('area') }, { v: 'none', label: 'Kapalı', fn: null }]
      },
      groups: function () {
        return D.regions.map(function (r, i) {
          var ids = D.provinces.filter(function (p) { return p.region === r.id; }).map(function (p) { return p.id; });
          return { key: r.id, label: r.tr, cue: r.cue, n: ids.length + ' il', cls: 'q' + i, ids: ids, card: function (o) { return UI.regionCard(r.id, o); } };
        });
      },
      search: function (q) { return B.search(q).map(function (r) { return { id: r.id, label: r.label, sub: r.sub }; }); },
      full: function (id, o) { return UI.provCard(id, o); },

      types: [{ v: 'phone', label: 'Telefon numarası' }, { v: 'sign', label: 'Yol tabelası' }, { v: 'addr', label: 'Adres' }, { v: 'photo', label: 'Fotoğraf' }],
      hasClue: function () { return true; },
      clue: function (type, id) {
        var p = D.pById[id];
        if (type === 'photo') {
          var r = D.regionById[p.region], q = B.build('regloc:' + r.id);
          return { key: q.key, ask: 'Burası nerede olabilir?', el: promptEl(q.prompt), accept: q.accept, title: r.tr, meaning: q.note, hints: g.Hints.forQuestion({ key: q.key }) };
        }
        if (type === 'phone') return { key: 'a2p:' + id, ask: 'Bu dükkân nerede?', el: shopSign(B.A0(p.area)), meaning: '', hints: g.Hints.forQuestion({ key: 'a2p:' + id }) };
        if (type === 'addr') return { key: 'loc:' + id, ask: 'Bu il nerede?', el: Play.sign.road((p.type === 'city' ? 'TP. ' : 'Tỉnh ') + B.shortName(p)), meaning: '', hints: g.Hints.forQuestion({ key: 'loc:' + id }) };
        /* yol tabelası: hedef ilin merkezi ya da tanınan bir yeri + komşu bir ilin şehri */
        var keys = B.provKeys(id).filter(function (k) { return /^(plc|cap):/.test(k); }), key = keys.length ? U.pick(keys) : 'loc:' + id;
        var m = /^plc:.+#(\d+)$/.exec(key), place = m ? p.places[+m[1]] : cityOf(p), nb = D.pById[U.pick(G.p[id].nb)];
        return { key: key, ask: 'Bu yol tabelası nerede?', el: roadSign([[place, 3 + U.rand(30)], [cityOf(nb), kmBetween(id, nb.id)]]), meaning: place + ', ' + B.shortName(p) + ' ilinde.', hints: g.Hints.forQuestion({ key: key }) };
      }
    };
  });
})(typeof window !== 'undefined' ? window : globalThis);
