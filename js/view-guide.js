/* view-guide.js — Vietnam konu sayfaları (iskelet: js/guide.js). Konu, bölge kaydındaki `tab` değerinden gelir (regions.js):
   regions → Bölgeler · area → Alan kodları · names → İl adları. Metin ve kalıplar js/names.js ile js/data.js'te. */
(function (g) {
  'use strict';
  var U = g.U, D = g.VN_DATA, B = g.Bank, Nm = g.Names, Paint = g.Paint, h = U.h;
  var P = D.provinces;

  function short(id) { return B.shortName(D.pById[id]); }
  function idsWhere(fn) { return P.filter(fn).map(function (p) { return p.id; }); }

  /* ---------- Bölgeler ---------- */
  function regions(root, app) {
    var G = g.Guide.open(root, app, { title: 'Bölgeler', color: 'region', label: 'name', drill: 'bolge',
      lead: 'Tabela yoksa araziye bak. Sekiz bölgenin toprağı, bitkisi ve evleri birbirinden ayrılır.' });
    G.add(G.photos(D.regions.map(function (r, i) {
      return { set: 'vn-' + r.id, plate: r.code, cls: 'q' + i, title: r.tr, text: r.cue, ids: idsWhere(function (p) { return p.region === r.id; }) };
    })));
    G.add(h('p', { 'class': 'micro' }, 'Adın yanındaki sayı bölgenin en yaygın alan kodudur; istisnaları Alan kodları sayfasında.'));
    G.add(G.fold('Bütün iller (63)', G.table({
      rows: P.map(function (p) { return p.id; }),
      search: function (id) { var p = D.pById[id]; return [p.vi, p.cap, '0' + p.area, D.regionById[p.region].tr].join(' '); },
      cols: [
        { t: 'İl', v: short, el: function (id) { return h('b', {}, short(id)); } },
        { t: 'Kod', v: function (id) { return D.pById[id].area; }, el: function (id) { return g.UI.area(D.pById[id].area); } },
        { t: 'Merkez', v: function (id) { var p = D.pById[id]; return B.hasCap(p) ? p.cap : short(id); } },
        { t: 'Bölge', v: function (id) { return D.regionById[D.pById[id].region].short; } }
      ]
    })));
    return G.done();
  }

  /* ---------- Alan kodları ---------- */
  /* numara → { ok | old | mobile | partial | none } */
  function readPhone(str) {
    var d = String(str).replace(/\D/g, ''), i, oc, n;
    if (d.indexOf('84') === 0 && d.length >= 9) d = '0' + d.slice(2);
    if (d.charAt(0) !== '0') d = '0' + d;
    n = d.slice(1);
    if (!n) return { k: 'partial' };
    for (i = 0; i < D.oldCodes.length; i++) {
      oc = D.oldCodes[i];
      if (oc[1] !== '08' && d.indexOf(oc[1]) === 0) return { k: 'old', id: D.areaOwner[oc[2]], code: oc[1], now: '0' + oc[2] };
    }
    if (/^[35789]/.test(n)) return { k: 'mobile' };
    if (n.charAt(0) !== '2') return { k: 'none' };
    if (D.areaOwner[n.slice(0, 3)]) return { k: 'ok', id: D.areaOwner[n.slice(0, 3)] };
    if (D.areaOwner[n.slice(0, 2)]) return { k: 'ok', id: D.areaOwner[n.slice(0, 2)] };
    return n.length < 3 ? { k: 'partial', pre: n } : { k: 'none' };
  }
  function area(root, app) {
    var G = g.Guide.open(root, app, { title: 'Alan kodları', color: 'area', label: 'area', drill: 'alan',
      lead: 'Sabit hat numaraları 02 ile başlar ve başı ili verir. 03, 05, 07, 08 ve 09 cep numarasıdır, yer göstermez.' });
    var tabela = G.phones({ head: 'CỬA HÀNG', color: '#b3392c', rows: [
      { pre: 'ĐT: ', code: '0236', rest: ' 3822 123', note: 'Đà Nẵng' }, { pre: 'ĐT: ', code: '024', rest: ' 3825 1234', note: 'Hà Nội' },
      { rest: '0905 123 456', note: 'cep, yer göstermez', dim: true }] });
    G.add(h('div', { 'class': 'duo' }, tabela, G.lookup({ placeholder: 'Tabeladaki numarayı yaz', hint: 'Örnek: 0236 3822 123 ya da +84 28 3829 1234', run: function (q) {
      if (!/\d/.test(q)) return 'Numaranın başını yaz.';
      var r = readPhone(q), p = r.id && D.pById[r.id];
      if (r.k === 'mobile') return 'Cep telefonu; il hakkında bir şey söylemez. 02 ile başlayan bir numara ara.';
      if (r.k === 'none') return 'Bu başlangıçla bir alan kodu yok.';
      if (r.k === 'partial') {
        var hit = P.filter(function (x) { return r.pre && x.area.indexOf(r.pre) === 0; }).sort(function (a, b) { return a.area < b.area ? -1 : 1; });
        return r.pre && r.pre.length > 1 && hit.length ? hit.map(row) : 'Yazmaya devam et.';
      }
      var out = row(p);
      if (r.k === 'old') { out.plate = r.code; out.text = 'Eski kod; 2017’den beri ' + r.now + '.'; }
      return [out];
    } })));
    function row(p) { return { plate: '0' + p.area, cls: 'q' + Paint.famIdx[p.area.slice(0, 2)], title: B.shortName(p), text: D.regionById[p.region].tr, ids: [p.id] }; }
    G.sec('Gerçek tabelada', G.photos([{ set: 'vn-alan', title: 'Kod kısaysa görüntü eskidir', text: '2017’den önce asılmış tabelalarda 08 ve 063 gibi eski kodlar durur. Karşılıkları sayfanın sonunda.', ids: ['ho-chi-minh', 'lam-dong'] }]));
    G.sec('02’den sonraki hane', G.clues(Nm.AREA.sweep.map(function (x) {
      var ids = idsWhere(function (p) { return Paint.famOfArea(p.area) === x.k; }).sort(function (a, b) { return D.pById[a].area < D.pById[b].area ? -1 : 1; }), one = ids.length === 1;
      return { plate: '0' + x.k + (one ? '' : 'x'), cls: 'q' + Paint.famIdx[x.k], title: x.t, text: x.n, ids: ids, chips: one ? null : ids.map(function (id) { return G.chip(id, '0' + D.pById[id].area); }) };
    })));
    G.sec('Numara büyüdükçe güneye inenler', G.clues(Nm.AREA.ladders.map(function (l) {
      return { plate: '0' + l.codes[0] + '–' + l.codes[l.codes.length - 1], cls: 'q' + Paint.famIdx[l.codes[0].slice(0, 2)], title: '', text: l.ids.map(short).join(', '), ids: l.ids };
    })), h('p', { 'class': 'micro' }, 'Tersine giden tek çift: ' + Nm.AREA.swap.note));
    G.add(G.fold('Eski kodlar (2017 öncesi görüntüler)', G.clues(D.oldCodes.map(function (r) {
      var id = D.areaOwner[r[2]];
      return { plate: r[1], cls: 'qn', title: short(id), text: 'Şimdi 0' + r[2] + '.', ids: [id] };
    }))));
    return G.done();
  }

  /* ---------- İl adları ---------- */
  function names(root, app) {
    var want = app.launch && app.launch.rule;
    app.launch = null;
    var G = g.Guide.open(root, app, { title: 'İl adları', color: 'names', label: 'name', drill: 'ad',
      lead: 'Dükkân tabelalarında ve adres satırlarında il adı yazar. Adın içindeki sözcükler çoğu zaman ülkenin neresinde olduğunu söyler.' });
    G.add(G.lookup({ placeholder: 'Tabelada gördüğün adı yaz', hint: 'İl, şehir ya da kasaba adı. İşaretleri yazman gerekmez.', run: function (q) {
      var hits = B.search(q).filter(function (r) { return r.type !== 'area'; });
      if (!hits.length) return 'Bu adla bir kayıt yok.';
      return hits.slice(0, 6).map(function (r) {
        var inf = Nm.info(r.id), prov = r.type === 'prov';
        return { plate: r.label, cls: Nm.famOf(r.id).cls, title: prov ? D.regionById[D.pById[r.id].region].tr : short(r.id), text: prov ? inf.tell : (r.type === 'cap' ? 'İl merkezi. ' : '') + D.regionById[D.pById[r.id].region].tr + ', alan kodu 0' + D.pById[r.id].area + '.', ids: [r.id] };
      });
    } }));
    G.sec('Yeri söyleyen adlar', G.clues(Nm.PATTERNS.map(function (x) { return { key: x.id, plate: x.p, cls: x.cls, title: x.w, text: x.t, ids: x.ids }; })));
    G.sec('Yanıltanlar', G.clues(Nm.TRAPS.map(function (x) { return { plate: x.p, cls: 'q3', title: '', text: x.t, ids: x.ids }; })));
    G.sec('Yer söylemeyen adlar', h('p', {}, 'Bunlar uğur sözcüklerinden kurulmuş adlardır. Alan koduna ya da yakındaki şehir adına bak.'),
      h('div', { 'class': 'chips' }, Nm.famIds('wish').map(function (id) { return G.chip(id, '0' + D.pById[id].area); })));
    G.sec('Köy ve kasaba adlarında', G.clues(Nm.WORDS.map(function (x) {
      return { plate: x.p, cls: 'q' + B.regIdx[x.r[0]], title: x.w, text: capFirst(x.m) + ' demek.', ids: idsWhere(function (p) { return x.r.indexOf(p.region) >= 0; }) };
    })));
    G.sec('Adı nerede okursun', G.photos([
      { set: 'vn-ad', title: 'Yol levhası', text: '«Địa phận tỉnh» il sınırıdır. Kilometreli levhalarda önce uzaktaki büyük şehir, yanında bulunduğun yerin adı yazar.', ids: ['lao-cai', 'quang-nam', 'thua-thien-hue', 'vinh-long', 'can-tho'] },
      { set: 'vn-km', title: 'Kilometre taşı', text: 'Kırmızı tepede yolun numarası, beyaz gövdede sıradaki yerin adı ve uzaklığı yazar. Kırmızı tepe ulusal yol demektir.', ids: [] }
    ]));
    G.add(G.fold('Tabela sözlüğü', h('dl', { 'class': 'gloss' }, D.gloss.map(function (x) { return h('div', {}, h('dt', { lang: 'vi' }, x[0]), h('dd', {}, x[1])); }))));
    var inst = G.done();
    if (want) {
      var el = U.$('.ck[data-key="' + want + '"]', G.body);
      if (el) { el.click(); requestAnimationFrame(function () { U.toPanel(el, true); }); }
    }
    return inst;
  }
  function capFirst(t) { return t.charAt(0).toLocaleUpperCase('tr') + t.slice(1); }

  var PAGES = { regions: regions, area: area, names: names };
  g.Views = g.Views || {};
  g.Views.guide = { mount: function (root, app) { return (PAGES[app.section.tab] || names)(root, app); }, readPhone: readPhone };
})(typeof window !== 'undefined' ? window : globalThis);
