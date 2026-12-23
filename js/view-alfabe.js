/* view-alfabe.js — Güney Asya: yazılı tabela parçaları, yazı ve yer kartları, konu sayfaları (iskelet: js/guide.js).
   scripts → Alfabeler · pairs → Karışanlar · places → Eyaletler. Yazı adları bilgi olarak durur, hiçbir yerde sorulmaz. */
(function (g) {
  'use strict';
  var U = g.U, UI = g.UI, D = g.AS_DATA, B = g.ASBank, h = U.h, S = D.sById, P = D.pById;
  var ZONES = ['north', 'central', 'west', 'east', 'ne', 'south', 'hima', 'islands', 'nbr'];
  /* satırlarda gösterilen örnek sözcük (Assam: ayırt edici harfi taşıyan) */
  function sample(sid) { return sid === 'asm' ? S.asm.words[1] : S[sid].words[0]; }

  /* ---------- parçalar ---------- */
  function sp(sid, text, cls) {
    var s = S[sid];
    return h('span', { 'class': 'sp sp-' + sid + (cls ? ' ' + cls : ''), lang: s.lang, dir: s.rtl ? 'rtl' : null }, text);
  }
  function lenCls(text, pre) { var n = Array.from(text).length; return n >= 12 ? ' ' + pre + '-xl' : n >= 9 ? ' ' + pre + '-l' : ''; }
  function signEl(sid, text, sub, cls) {
    return h('div', { 'class': 'asign' + lenCls(text, 'asign') + (cls ? ' ' + cls : '') }, sp(sid, text, 'asign-t'), sub ? h('small', { 'class': 'asign-s' }, sub) : null);
  }
  function swatch(sid) { return h('i', { 'class': 'sw s' + S[sid].cls }); }
  function chipEl(kids, onclick, cls) {
    return onclick ? h('button', { type: 'button', 'class': 'chip' + (cls ? ' ' + cls : ''), onclick: onclick }, kids) : h('span', { 'class': 'chip chip-static' + (cls ? ' ' + cls : '') }, kids);
  }
  function placeChip(pid, onclick, cls) { return chipEl([swatch(P[pid].main[0]), P[pid].en], onclick && function () { onclick(pid); }, cls); }
  function sec(title, node) { return h('div', { 'class': 'chips-sec' }, title ? h('h4', {}, title) : null, node); }
  function photos(sid) {
    var k = 'as-' + sid;
    return g.Kit.setKeys(k).length ? g.Kit.carousel(k, { compact: true, label: S[sid].yer + ' tabelaları' }) : null;
  }
  function tells(sid) { return h('ul', { 'class': 'tells' }, S[sid].tells.map(function (t) { return h('li', {}, t); })); }
  /* benzeyen yazılar: örnek + fark */
  function confs(sid, n, onScript) {
    var list = S[sid].conf.filter(function (c) { return D.pairTell(sid, c); }).slice(0, n || 3);
    return list.length ? h('div', { 'class': 'confs' }, list.map(function (c) {
      return h('div', { 'class': 'conf' }, chipEl([sp(c, sample(c)[0], 'conf-sp')], onScript && function () { onScript(c); }), h('p', {}, h('b', {}, S[c].yer.split(', ')[0] + ': '), D.pairTell(sid, c)));
    })) : null;
  }

  /* ---------- kartlar ---------- */
  /* o: { compact, onPlace(pid), onScript(sid) } */
  function scriptCard(sid, o) {
    o = o || {};
    var s = S[sid], main = D.statesOf(sid, true), also = D.statesOf(sid, false).filter(function (i) { return main.indexOf(i) < 0; });
    return h('article', { 'class': 'pcard', 'data-script': sid },
      h('header', { 'class': 'pc-head' }, h('div', { 'class': 'pc-title' }, h('h3', {}, s.yer), h('div', { 'class': 'pc-sub' }, s.tr + ' yazısı. ' + s.langs))),
      h('div', { 'class': 'asigns' }, s.words.slice(0, o.compact ? 2 : 3).map(function (w) { return signEl(sid, w[0], w[2]); })),
      h('p', { 'class': 'cue-strong' }, s.gist),
      o.compact ? null : tells(sid),
      o.compact ? null : photos(sid),
      o.compact ? null : (function (c) { return c ? sec('Karıştırma', c) : null; })(confs(sid, 3, o.onScript)),
      main.length ? sec('Baskın olduğu yerler', h('div', { 'class': 'chips' }, main.map(function (i) { return placeChip(i, o.onPlace); }))) : null,
      !o.compact && also.length ? sec('Ayrıca görülür', h('div', { 'class': 'chips' }, also.map(function (i) { return placeChip(i, o.onPlace, 'chip-also'); }))) : null);
  }
  function placeCard(pid, o) {
    o = o || {};
    var p = P[pid], nat = D.NATIVE[pid], m0 = p.main[0], nb = B.nbOf(pid);
    var diff = nb.filter(function (i) { return P[i].main[0] !== m0; });
    return h('article', { 'class': 'pcard', 'data-place': pid },
      h('header', { 'class': 'pc-head' }, h('div', { 'class': 'pc-title' }, h('h3', {}, p.en), h('div', { 'class': 'pc-sub' }, B.kindTR(p.kind) + ', merkezi ' + p.cap))),
      h('div', { 'class': 'asigns' }, signEl(nat[0], nat[1], m0 === 'latn' ? null : nat[2])),
      h('p', { 'class': 'cue' }, p.note),
      h('dl', { 'class': 'facts' }, UI.fact('Dil', p.lang),
        UI.fact('Yazı', p.main.map(function (i) { return S[i].tr; }).join(', ')),
        p.also.length ? UI.fact('Ayrıca', p.also.map(function (i) { return S[i].tr; }).join(', ')) : null),
      o.compact ? null : (function (c) { return c ? sec('Yazıyı karıştırma', c) : null; })(confs(m0, 2, o.onScript)),
      o.compact || !diff.length ? null : sec('Sınırı geçince yazı değişir', h('div', { 'class': 'chips' }, diff.map(function (i) { return placeChip(i, o.onPlace); }))));
  }

  /* ---------- konu sayfaları ---------- */
  function scripts(root, app) {
    var want = app.launch && app.launch.script;
    app.launch = null;
    var G = g.Guide.open(root, app, { title: 'Alfabeler', color: 'script', label: 'script', drill: 'yer',
      lead: 'Adlarını ezberlemen gerekmez. Yazının biçimini tanı, haritada nereye denk geldiğini öğren.' });
    function goScript(sid) { var el = U.$('.vcard[data-key="' + sid + '"]', G.body); if (el) { if (!el.classList.contains('on')) el.click(); U.toPanel(el); } }
    D.GROUPS.forEach(function (gr) {
      G.sec(gr.t, G.photos(gr.ids.map(function (sid) {
        var s = S[sid], main = D.statesOf(sid, true), ids = main.length ? main : D.statesOf(sid, false);
        return { key: sid, set: 'as-' + sid, sign: signEl(sid, sample(sid)[0]), title: s.yer, text: s.gist, ids: ids, more: function () {
          return [tells(sid), confs(sid, 3, goScript), h('p', { 'class': 'micro' }, s.tr + ' yazısı. ' + s.langs + '.')];
        } };
      })));
    });
    if (g.Kit.setKeys('in-yon').length) G.sec('Yol levhasında', G.figure('in-yon', 'Hindistan yön levhaları'));
    var inst = G.done();
    if (want) goScript(want);
    return inst;
  }

  function pairs(root, app) {
    app.launch = null;
    var G = g.Guide.open(root, app, { title: 'Karışanlar', color: 'script', label: 'script', drill: 'cift',
      lead: 'Birbirine benzeyen yazılar yan yana. Önce farkı gör, sonra haritada hangisinin nerede olduğuna bak.' });
    G.sec('Benzeyen yazılar', h('div', { 'class': 'pairs' }, D.FEATURED.map(function (k) {
      var ab = k.split('|'), ids = ab.map(function (x) { return D.statesOf(x, true); });
      return G.bind(h('div', { 'class': 'pair', tabindex: 0 },
        h('div', { 'class': 'pair-s' }, ab.map(function (x) { return h('div', {}, signEl(x, sample(x)[0]), g.Kit.carousel('as-' + x, { compact: true, plain: true, label: S[x].yer }), h('b', {}, S[x].yer)); })),
        h('p', {}, D.PAIRS[k])), U.uniq(ids[0].concat(ids[1])));
    })));
    G.sec('Aynı yazı, başka yer', G.clues(D.TWINS.map(function (t) { return { sign: signEl(t[0], t[1]), title: t[2], text: t[3], ids: t[4] }; })));
    G.sec('Levhadaki satırlar', G.photos([{ set: 'in-delhi', title: 'Dört yazı bir arada: Delhi', text: 'Sokak levhasında yukarıdan aşağıya Hintçe, İngilizce, Pencapça ve Urduca. En altta posta kodu, 110 ile başlar.', ids: ['delhi'] }]), h('div', { 'class': 'notes' }, D.LINES.map(function (t) { return G.bind(h('div', { 'class': 'note-i' }, h('b', {}, t.t), h('p', {}, t.b)), t.ids); })));
    return G.done();
  }

  function places(root, app) {
    app.launch = null;
    var G = g.Guide.open(root, app, { title: 'Eyaletler', color: 'script', label: 'name', drill: 'harita',
      lead: 'Önce yazıya bak. Yazı birden çok eyalette aynıysa posta kodunun ilk iki hanesi ayırır.' });
    function row(p) { var n = D.NATIVE[p.id]; return { sign: signEl(n[0], n[1]), title: p.en, text: p.note, ids: [p.id] }; }
    G.add(G.lookup({ placeholder: 'Eyalet, şehir, dil ya da posta kodu', hint: 'Örnek: Hyderabad, Marathi, 560038', run: function (q) {
      if (/^[\d\s-]+$/.test(q)) { var pin = D.pinOf(q); return pin.length ? pin.map(function (i) { return row(P[i]); }) : 'Bu hanelerle başlayan posta kodu yok.'; }
      var hits = B.search(q), ids = U.uniq(hits.filter(function (r) { return r.type === 'place'; }).map(function (r) { return r.id; })
        .concat(hits.filter(function (r) { return r.type === 'script'; }).reduce(function (a, r) { return a.concat(D.statesOf(r.id, true)); }, [])));
      return ids.length ? ids.map(function (i) { return row(P[i]); }) : 'Bu adla bir yer yok.';
    } }));
    G.sec('Posta kodu', h('p', {}, 'Dükkân, banka ve postane tabelalarında altı haneli sayı, bazen önünde PIN yazar. Hintçe yazan eyaletleri yazı ayıramaz, bu kod ayırır. Altı hane yalnızca Hindistan’dadır: Bangladeş dört, Pakistan, Nepal ve Sri Lanka beş hane kullanır.'),
      G.photos([{ set: 'in-pin', title: 'Postane tabelası', text: 'Kırmızı tabelanın en altındaki altı haneye bak.', ids: ['uttar-pradesh', 'tamil-nadu', 'kerala'] }]),
      G.clues(D.PIN_ROWS.map(function (r) { return { plate: r[0], cls: 'ck-code', title: r[1], text: r[2], ids: D.pinOf(r[0]).filter(function (i) { return r[0] !== '7' || D.pinOf('79').indexOf(i) < 0; }) }; })));
    ZONES.forEach(function (z) {
      G.sec(z === 'nbr' ? 'Komşu ülkeler' : D.ZONES[z], G.clues(D.PLACES.filter(function (p) { return p.zone === z; }).map(row)));
    });
    return G.done();
  }

  var PAGES = { scripts: scripts, pairs: pairs, places: places };
  g.Views = g.Views || {};
  g.Views.guideAs = { mount: function (root, app) { return (PAGES[app.section.tab] || scripts)(root, app); } };
  g.AlfabeUI = { scriptCard: scriptCard, placeCard: placeCard, sp: sp, signEl: signEl, swatch: swatch, placeChip: placeChip, sample: sample };
})(typeof window !== 'undefined' ? window : globalThis);
