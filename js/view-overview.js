/* view-overview.js — ülkenin açılış sayfası (Genel): doğal renkli harita, üstünde ülke adı ve konu kutuları (kayıttan kurulur, js/regions.js) */
(function (g) {
  'use strict';
  var U = g.U, UI = g.UI, R = g.Regions, h = U.h;

  /* konu kutusunun resmi: Harita → ülkenin kabartması · fotoğraf · fotoğraf yoksa dükkân tabelası */
  function picture(r, x, o) {
    if (x.id === 'kesfet') return h('span', { 'class': 'pg-im tl-map', 'aria-hidden': 'true' }, h('img', { src: U.asset('assets/relief/' + r.id + '-p.webp'), alt: '', decoding: 'async', draggable: 'false' }));
    if (x.photo && g.Kit.photo(x.photo)) return g.Kit.thumb(x.photo, o);
    var pack = g.CountryEngine && g.CountryEngine.packs[r.id], t = pack && pack.topics.filter(function (q) { return q.key === x.id; })[0];
    if (t && t.phones) return h('span', { 'class': 'pg-im tl-shop', 'aria-hidden': 'true' }, g.Play.sign.phones(Object.assign({}, t.phones, { rows: t.phones.rows.slice(0, 2) })));
    return h('span', { 'class': 'pg-im tl-none', 'aria-hidden': 'true' }, UI.icon(x.icon, 30));
  }
  g.TopicPicture = picture;

  function mount(root, app) {
    var r = app.region, pr = R.progress(r), zones = r.zones();
    var L = app.layout(root, { w: 'home' }), lbl = 'grp';
    L.panel.setAttribute('id', 'overview');
    L.panel.setAttribute('data-region', r.id);

    var map = new g.MapView(L.stage, {
      geo: r.geo(), geom: r.geom(), theme: r.theme, mesh: { 'in': false, rg: true, mc: true, co: true }, basemapLabels: false, maxK: 18, base: 'doga', padding: 24,
      tip: function (id) { return r.uname(id); },
      onClick: function (hit) { if (hit.id) { app.launch = { select: hit.id }; app.go('kesfet'); } }
    });
    L.bind(map);
    map.setFill(r.fill);
    function labels() {
      map.setGroups(lbl === 'grp' ? zones : [], { size: app.mode === 'sheet' ? 13 : 16 });
      map.setLabels(lbl === 'none' ? null : r.ushort, { size: 10.5, fit: 1.6 });
    }
    labels();
    map.cfg.labels({ options: [{ v: 'grp', label: 'Bölgeler' }, { v: 'unit', label: 'Tüm adlar' }, { v: 'none', label: 'Kapalı' }], value: lbl, def: 'grp',
      onChange: function (v) { lbl = v; labels(); } });
    map.cfg.lock('color', 'Zemin «Renkli» seçilirse bölgeler boyanır.');
    map.cfg.legend(function (box) {
      g.Kit.legendRows(box, zones.map(function (z) { return { cls: z.cls, label: z.name || z.t, sub: z.ids.length + ' ' + r.unitLabel, ids: z.ids }; }), map, { maxK: r.maxFit });
    });

    function tile(x) {
      return h('a', { 'class': 'tile', href: '#' + R.hash(r.id, x.id), 'data-id': x.id },
        h('span', { 'class': 'tl-p' }, picture(r, x, { ratio: 1.75, w: 250 }), x.sample && x.photo ? h('i', { 'class': 'tl-s' + (r.id === 'guneyasya' ? ' tl-s-as' : ''), 'aria-hidden': 'true' }, x.sample) : null),
        h('span', { 'class': 'tl-t' }, h('b', {}, x.label), h('small', {}, x.desc)));
    }
    var learn = r.sections.filter(function (x) { return (x.group === 'discover' || x.group === 'learn') && !x.hidden; });
    var note = r.note && r.note.text ? h('aside', { 'class': 'ov-note', role: 'note' }, h('b', {}, r.note.title), h('p', {}, r.note.text)) : null, inTile = note && learn.length === 4;     // beş kutuda ülke bilgisi iki kutu enindedir, not oraya sığar
    var facts = r.kunye && r.kunye.length ? h('div', { 'class': 'tile tile-f' }, h('h2', {}, r.factsTitle || 'Ülkeyi tanımak için'),
      h('dl', { 'class': 'kunye' }, r.kunye.map(function (f) { return h('div', {}, h('dt', {}, f[0]), h('dd', {}, f[1])); })), inTile ? note : null) : null;

    var top = h('div', { 'class': 'p-top ov-top' }, h('h1', {}, r.name)), body = h('div', { 'class': 'p-body' });
    var lead = h('p', { 'class': 'lead' }, r.blurb);
    var prog = pr.seen ? h('div', { 'class': 'ov-prog' },
      h('span', { 'class': 'bar' }, h('i', { style: { width: Math.max(2, Math.round(pr.mean * 100)) + '%' } })),
      h('span', {}, U.fmtInt(pr.total) + ' sorudan ' + U.fmtInt(pr.seen) + ' tanesini gördün')) : null;
    var acts = [
      h('a', { 'class': 'btn btn-primary', href: '#' + R.hash(r.id, 'pratik') }, UI.icon('target', 18), 'Pratik yap'),
      h('a', { 'class': 'btn', href: '#' + R.hash(r.id, 'simulasyon') }, UI.icon('pin', 18), 'Simülasyon')
    ];
    L.panel.appendChild(top); L.panel.appendChild(body);
    var intro = h('div', { 'class': 'sec ov-intro' });
    body.appendChild(intro);
    body.appendChild(h('nav', { 'class': 'tiles tiles-' + (learn.length + (facts ? 1 : 0)), 'aria-label': r.name + ' konuları' }, learn.map(tile), facts));
    if (note && !inTile) body.appendChild(note);
    var ad = g.Ads && g.Ads.slot('overviewEnd');
    if (ad) body.appendChild(ad);

    /* geniş ekranda tanıtım ve düğmeler başlığın altında; telefonda düğmeler altta sabit durur */
    function place() {
      var wide = app.mode === 'wide', to = wide ? top : intro;
      to.appendChild(lead); if (prog) to.appendChild(prog);
      if (wide) { L.foot([]); top.appendChild(h('div', { 'class': 'row ov-acts' }, acts)); } else { var o = U.$('.ov-acts', top); L.foot(acts); if (o) o.remove(); }
      intro.hidden = wide;
    }
    place();
    g.addEventListener('vnmode', place);
    L.sheet.snap('half', { instant: true });
    map.fitAll(false);
    return { destroy: function () { g.removeEventListener('vnmode', place); map.destroy(); } };
  }

  g.Views = g.Views || {};
  g.Views.overview = { mount: mount };
})(typeof window !== 'undefined' ? window : globalThis);
