/* view-map.js — Harita bölümü (#<ülke>-kesfet), bütün ülkelerde ortak: arama, bölge listesi, birim kartı.
   Ülkeye özgü olan her şey oyun kartından gelir (js/play.js › spec):
     spec.map.colors [{ v, label, fill(id), rows() → [{ cls, label, sub, ids }] }]   spec.map.labels [{ v, label, title?, fn, size?, cls?(id) }]
     spec.groups()   [{ key, label, el? (yazı örneği), sub, cue: bölgede ne görülür, cls, ids, card(o) }]    spec.search(q) → [{ id | group, label, sub }]
     spec.full(id, o) → kart · o: { onSelect(id), onGroup(key) } */
(function (g) {
  'use strict';
  var U = g.U, UI = g.UI, Store = g.Store, Play = g.Play, h = U.h;

  /* renk / etiket ayarını haritaya uygular ve ortak "Harita ayarları" penceresini doldurur (Harita ve konu sayfaları)
     st: { color, label } · o: { save: true → seçim hatırlansın } */
  function mapCfg(map, spec, st, o) {
    var C = spec.map.colors, B = spec.map.labels;
    function pick(list, v) { return list.filter(function (x) { return x.v === v; })[0] || list[0]; }
    st.color = pick(C, st.color).v; st.label = pick(B, st.label).v;
    var dc = st.color, dl = st.label;
    function paint() {
      var c = pick(C, st.color);
      map.setMesh(Object.assign({ 'in': true, co: true }, spec.mesh || {}, { rg: c.v === C[0].v }));
      map.setFill(c.fill);
      var b = pick(B, st.label);
      map.setLabels(b.fn || null, { size: b.size || spec.labelSize || 10.5, fit: 1.6, cls: b.cls });
    }
    map.cfg.labels({ options: B.map(function (x) { return { v: x.v, label: x.label, title: x.title }; }), value: st.label, def: dl, onChange: function (v) { st.label = v; if (o && o.save) Store.save(); paint(); } });
    if (C.length > 1) map.cfg.colors({ options: C.map(function (x) { return { v: x.v, label: x.label }; }), value: st.color, def: dc, onChange: function (v) { st.color = v; if (o && o.save) Store.save(); paint(); map.cfg.refresh(); } });
    else map.cfg.lock('color', C[0].note || 'Bölgelere göre boyalı.');
    map.cfg.legend(function (box) { g.Kit.legendRows(box, pick(C, st.color).rows(), map, { maxK: spec.maxFit }); });
    paint();
    return paint;
  }
  g.MapCfg = mapCfg;

  function mount(root, app) {
    var spec = Play.spec(app.region.id), L = app.layout(root, { w: 'unit' }), sheet = L.sheet, st = Play.prefs(spec.rid, 'ex', {}), sel = null, grp = null, groups = spec.groups();
    var map = new g.MapView(L.stage, {
      geo: spec.geo, geom: spec.geom, theme: spec.theme, maxK: spec.maxK, basemapLabels: false, mesh: Object.assign({ 'in': true, co: true }, spec.mesh || {}),
      tip: spec.tapInfo,
      onClick: function (hit) { var id = spec.tap ? spec.tap(map, hit) : hit.id; if (id) select(id, false); else if (sel || grp) clear(); }
    });
    L.bind(map);
    mapCfg(map, spec, st, { save: true });

    var input = h('input', { type: 'search', id: 'ex-search', 'class': 'input', placeholder: spec.searchHint, autocomplete: 'off', spellcheck: 'false', 'aria-label': spec.searchHint, 'aria-controls': 'ex-results', role: 'combobox', 'aria-expanded': 'false' });
    var results = h('ul', { id: 'ex-results', 'class': 'results', role: 'listbox', hidden: true }), body = h('div', { 'class': 'p-body' });
    L.panel.appendChild(h('div', { 'class': 'p-top' }, app.topics(), h('div', { 'class': 'search' }, UI.icon('search', 18), input, results)));
    L.panel.appendChild(body);

    function paintSel() {
      map.clearHighlight();
      if (grp) map.highlight(grp.ids, 'hl-ctx');
      if (sel) map.highlight([sel], 'hl-sel');
      map.setLocatorTarget(sel);
    }
    function back(text) { return h('button', { type: 'button', 'class': 'back', onclick: clear }, UI.icon('back', 17), text); }
    function render() {
      var ask = sel ? h('button', { type: 'button', 'class': 'btn btn-primary', id: 'ex-drill', onclick: function () { app.launch = { filterUnit: sel }; app.go('pratik'); } }, UI.icon('target', 18), 'Buradan soru sor') : null;
      U.clear(body);
      if (sel) {
        body.appendChild(back('Bütün bölgeler'));
        body.appendChild(h('div', { 'class': 'detail' }, spec.full(sel, { onSelect: function (id) { select(id, true); }, onGroup: function (k) { selectGroup(k); } })));
        if (app.mode !== 'wide') body.appendChild(ask);
      } else if (grp) {
        body.appendChild(back('Bütün bölgeler'));
        body.appendChild(h('div', { 'class': 'detail' }, grp.card({ onSelect: function (id) { select(id, true); }, onGroup: function (k) { selectGroup(k); } })));
      } else {
        body.appendChild(h('div', { 'class': 'rgs' }, groups.map(function (x) {
          var b = h('button', { type: 'button', 'class': 'rg', onclick: function () { selectGroup(x.key); } }, h('i', { 'class': 'sw ' + x.cls }),
            h('span', { 'class': 'rg-t' }, h('b', {}, x.el ? [x.el(), ' '] : null, x.label), x.cue ? h('small', {}, x.cue) : null), h('span', { 'class': 'rg-n' }, x.n || ''));
          b.addEventListener('mouseenter', function () { map.clearHighlight('hl-ctx'); map.highlight(x.ids, 'hl-ctx'); });
          b.addEventListener('mouseleave', function () { map.clearHighlight('hl-ctx'); });
          return b;
        })));
      }
      L.foot(sel && app.mode === 'wide' ? [ask] : []);
    }
    function select(id, fit) {
      L.size('unit');                                    // kart gizliyse açılır
      sel = id; grp = null; paintSel(); render();
      sheet.ensure('half'); U.toPanel(null);
      if (fit) map.fitTo([id], { pad: 130, maxK: map.fitK * (spec.zoom || 4) });
    }
    function selectGroup(k) {
      var x = groups.filter(function (q) { return q.key === k; })[0];
      if (!x) return;
      grp = x; sel = null; paintSel(); render();
      sheet.ensure('half'); U.toPanel(null);
      if (x.ids.length) map.fitTo(x.ids, { pad: 40, maxK: spec.maxFit || 8 });
    }
    function clear() { sel = null; grp = null; paintSel(); render(); U.toPanel(null); map.fitAll(true); }

    /* ---- arama ---- */
    var hits = [], active = -1;
    function closeResults() { results.hidden = true; input.setAttribute('aria-expanded', 'false'); active = -1; }
    function renderResults() {
      U.clear(results);
      if (!input.value.trim()) { closeResults(); return; }
      if (!hits.length) results.appendChild(h('li', { 'class': 'res-empty' }, 'Sonuç yok'));
      hits.forEach(function (r, i) {
        results.appendChild(h('li', { role: 'option', 'class': 'res' + (i === active ? ' on' : ''), 'aria-selected': i === active ? 'true' : 'false', onmousedown: function (e) { e.preventDefault(); pick(r); } },
          h('b', { lang: U.langOf(r.label) }, r.label), h('span', {}, r.sub)));
      });
      results.hidden = false; input.setAttribute('aria-expanded', 'true');
    }
    function pick(r) { closeResults(); input.value = ''; input.blur(); sheet.snap('half'); if (r.group) selectGroup(r.group); else select(r.id, true); }
    input.addEventListener('input', function () { hits = spec.search(input.value).slice(0, 10); active = -1; renderResults(); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (hits.length) { active = (active + (e.key === 'ArrowDown' ? 1 : -1) + hits.length) % hits.length; renderResults(); } }
      else if (e.key === 'Enter') { if (hits.length) { e.preventDefault(); pick(hits[Math.max(0, active)]); } }
      else if (e.key === 'Escape') { closeResults(); input.blur(); }
    });
    input.addEventListener('blur', function () { setTimeout(closeResults, 120); });
    input.addEventListener('focus', function () { sheet.snap('full'); });

    render();
    var go = app.launch; app.launch = null;
    sheet.snap('half', { instant: true });
    map.fitAll(false);
    if (go && go.select && spec.geo.p[go.select]) select(go.select, true);
    else if (go && go.group) selectGroup(go.group);
    return { destroy: function () { map.destroy(); } };
  }

  g.Views = g.Views || {};
  g.Views.map = { mount: mount };
})(typeof window !== 'undefined' ? window : globalThis);
