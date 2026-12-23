/* view-overview.js — ülke sayfası: solda konular, sağda bölgeleri boyalı canlı harita (kayıttan kurulur, js/regions.js) */
(function (g) {
  'use strict';
  var U = g.U, UI = g.UI, R = g.Regions, h = U.h;

  function mount(root, app) {
    var r = app.region, pr = R.progress(r), zones = r.zones();
    var L = app.layout(root), lbl = 'grp';
    L.panel.setAttribute('id', 'overview');
    L.panel.setAttribute('data-region', r.id);

    var map = new g.MapView(L.stage, {
      geo: r.geo(), geom: r.geom(), theme: r.theme, mesh: { 'in': true, rg: true, mc: true, co: true }, basemapLabels: false, maxK: 18,
      tip: function (id) { return r.uname(id); },
      onClick: function (hit) { if (hit.id) { app.launch = { select: hit.id }; app.go('kesfet'); } }
    });
    L.bind(map);
    map.setFill(r.fill);
    function labels() {
      map.setGroups(lbl === 'grp' ? zones : [], { size: app.mode === 'sheet' ? 13 : 15 });
      map.setLabels(lbl === 'none' ? null : r.ushort, { size: 10.5, fit: 1.6 });
    }
    labels();
    map.cfg.labels({ options: [{ v: 'grp', label: 'Bölgeler' }, { v: 'unit', label: 'Tüm adlar' }, { v: 'none', label: 'Kapalı' }], value: lbl, def: 'grp',
      onChange: function (v) { lbl = v; labels(); } });
    map.cfg.lock('color', r.id === 'guneyasya' ? 'Baskın yazıya göre boyalı.' : 'Bölgelere göre boyalı.');
    map.cfg.legend(function (box) {
      g.Kit.legendRows(box, zones.map(function (z) { return { cls: z.cls, label: z.name || z.t, sub: z.ids.length + ' ' + r.unitLabel, ids: z.ids }; }), map, { maxK: r.maxFit });
    });

    /* konu satırı: solda ülkenin levhasında görülen örnek (numara, yazı, fotoğraf), sağda ne öğretildiği */
    function lead(x) {
      if (x.photo && !x.sample) {
        var im = h('img', { 'class': 'ov-ph', src: g.Kit.photoSrc(x.photo, 330), alt: '', loading: 'lazy', decoding: 'async' });
        var box = h('span', { 'class': 'ov-s ov-s-ph' }, im);
        im.addEventListener('error', function () { U.clear(box); box.className = 'ov-s'; box.appendChild(UI.icon('camera', 24)); });
        return box;
      }
      return h('span', { 'class': 'ov-s' + (String(x.sample || '').length > 6 ? ' ov-s-sm' : '') + (r.id === 'guneyasya' ? ' ov-s-as' : '') }, x.sample || UI.icon(x.icon, 24));
    }
    function row(x) {
      return h('a', { 'class': 'ov-row', href: '#' + R.hash(r.id, x.id), 'data-id': x.id }, lead(x),
        h('span', { 'class': 'ov-tx' }, h('b', {}, x.label), h('small', {}, x.desc)), UI.icon('chev', 18));
    }
    var learn = r.sections.filter(function (x) { return (x.group === 'discover' || x.group === 'learn') && !x.hidden; });

    L.panel.appendChild(h('div', { 'class': 'p-top' },
      h('div', { 'class': 'ov-top' }, h('h1', {}, r.name))));
    var body = h('div', { 'class': 'p-body' });
    L.panel.appendChild(body);
    body.appendChild(h('div', { 'class': 'sec' },
      h('p', { 'class': 'lead' }, r.blurb),
      pr.seen ? h('div', { 'class': 'ov-prog' },
        h('span', { 'class': 'bar' }, h('i', { style: { width: Math.max(2, Math.round(pr.mean * 100)) + '%' } })),
        h('span', {}, U.fmtInt(pr.total) + ' sorudan ' + U.fmtInt(pr.seen) + ' tanesini gördün')) : null));
    body.appendChild(h('nav', { 'class': 'ov-list', 'aria-label': r.name + ' konuları' }, learn.map(row)));
    if (r.kunye && r.kunye.length) {
      var longOnes = r.kunye.filter(function (f) { return f[1].length > 20; }).length;
      body.appendChild(UI.sec('Ülkeyi tanımak için', h('dl', { 'class': 'kunye' + (r.kunye.length - longOnes === 3 ? ' k3' : '') }, r.kunye.slice().sort(function (a, b) { return (a[1].length > 20) - (b[1].length > 20); }).map(function (f) {
        return h('div', { 'class': f[1].length > 20 ? 'wide' : null }, h('dt', {}, f[0]), h('dd', {}, f[1]));
      }))));
    }
    if (r.note && r.note.text) body.appendChild(h('aside', { 'class': 'ov-note', role: 'note' }, h('b', {}, r.note.title), h('p', {}, r.note.text)));
    var ad = g.Ads && g.Ads.slot('overviewEnd');
    if (ad) body.appendChild(ad);

    L.foot([
      h('a', { 'class': 'btn btn-primary', href: '#' + R.hash(r.id, 'pratik') }, UI.icon('target', 18), 'Pratik yap'),
      h('a', { 'class': 'btn', href: '#' + R.hash(r.id, 'simulasyon') }, UI.icon('pin', 18), 'Simülasyon')
    ]);
    L.sheet.snap('half', { instant: true });
    map.fitAll(false);
    return { destroy: function () { map.destroy(); } };
  }

  g.Views = g.Views || {};
  g.Views.overview = { mount: mount };
})(typeof window !== 'undefined' ? window : globalThis);
