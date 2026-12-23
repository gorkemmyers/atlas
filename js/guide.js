/* guide.js — konu sayfası iskeleti ve parçaları (bütün ülkelerde ortak).
   Sayfa düzeni hep aynı: başlık → bir iki cümle → arama kutusu → gerçek fotoğraflar → "ne görürsen nerede" satırları → ayrıntı.
   Satıra dokununca yeri haritada yanar. Ülke içerikleri: js/view-guide.js (Vietnam), js/view-alfabe.js (Güney Asya), js/country-engine.js (paketler).

   var G = Guide.open(root, app, { title, lead, color, label, drill, wide })
     G.clues([{ plate | sign: öğe | art: js/plates.js, cls, title, text, ids, chips, sign, route, more() }])   G.steps([{ t, b, ids }])   G.figure(küme, başlık)
     G.photos([{ set, plate | sign: öğe, cls, title, text, ids, key, more() }])   fotoğraf kartları: üstte galeri, altında levha örneği ve metin
                                       (tek kart ya da yazılı levha örneği varsa geniş satır: solda fotoğraf, sağda açıklama)
     G.gallery([{ title, text, ids, items: [{ photo, label, sub, ids }] }])   gruplu küçük levha fotoğrafları; dokununca büyür ve yeri haritada yanar
                                       (fotoğrafı olmayan birim yazılı levhayla durur)
     G.lookup({ placeholder, hint, pads, run(q) → [{ plate, title, text, ids, route, set }] | mesaj })   G.fold(başlık, öğe)   G.table({ cols, rows, search })
     G.body'ye eklenir: G.add(öğe…)   G.sec(başlık, öğe…) */
(function (g) {
  'use strict';
  var U = g.U, UI = g.UI, Play = g.Play, h = U.h;

  function open(root, app, o) {
    var spec = Play.spec(app.region.id), L = app.layout(root, { wide: true }), sheet = L.sheet, sticky = [], onEl = null;
    var map = new g.MapView(L.stage, {
      geo: spec.geo, geom: spec.geom, theme: spec.theme, maxK: spec.maxK, basemapLabels: false, mesh: Object.assign({ 'in': true, co: true }, spec.mesh || {}),
      tip: spec.tapInfo,
      onClick: function (hit) { showUnit(spec.tap ? spec.tap(map, hit) : hit.id); }
    });
    L.bind(map);
    var st = { color: o.color, label: o.label };
    var repaint = g.MapCfg(map, spec, st);

    var strip = h('div', { 'class': 'strip', hidden: true }), body = h('div', { 'class': 'p-body guide' });
    var head = h('div', { 'class': 'g-title' }, h('h2', {}, o.title));
    L.panel.appendChild(h('div', { 'class': 'p-top' }, app.topics(), head, strip));
    L.panel.appendChild(body);
    if (o.lead) body.appendChild(h('p', { 'class': 'lead' }, o.lead));
    /* alıştırma düğmesi: geniş ekranda altta, telefonda başlığın yanında (panelin tamamı içeriğe kalsın) */
    var drill = o.drill ? h('a', { 'class': 'btn btn-primary', id: 'topic-drill', 'aria-label': 'Bu konuyu alıştır', href: app.href('pratik'), onclick: function () { app.launch = { preset: o.drill, from: app.section.id }; } }, UI.icon('target', 18), h('span', { 'class': 'dr-l' }, 'Bu konuyu alıştır'), h('span', { 'class': 'dr-s' }, 'Alıştır')) : null;
    function placeDrill() { if (!drill) return; if (sheet.enabled) { L.foot([]); head.appendChild(drill); } else L.foot([drill]); }
    sheet.read = true;
    placeDrill();
    g.addEventListener('vnmode', placeDrill);

    /* ---- harita bağları ---- */
    /* seçilen yere yaklaşırken çevresi de görünsün: küçük birim ekranı tek renk doldurmaz */
    function near() { return Math.min(spec.maxFit || 8, map.fitK * 5); }
    function ctx(ids) { map.clearHighlight('hl-ctx'); if (ids && ids.length) map.highlight(ids, 'hl-ctx'); }
    function showMap() { if (sheet.enabled && sheet.state !== 'half') sheet.snap('half'); }
    function pin(el, ids, x) {
      var same = el && el === onEl;
      if (onEl) { onEl.classList.remove('on'); fill(onEl, null); }
      if (same && x && x.more) { onEl = null; sticky = []; ctx([]); map.fitAll(true); return; }   // açık ayrıntıya ikinci dokunuş kapatır
      onEl = el; if (el) { el.classList.add('on'); if (x && x.more) fill(el, x.more()); }
      sticky = (ids || []).slice(); ctx(sticky);
      showMap();
      /* telefonda panel yarıya iner: dokunulan kart görünür kalsın */
      if (el && (sheet.enabled || el.classList.contains('pg-i'))) requestAnimationFrame(function () { U.toPanel(el); });
      if (G.onPin) G.onPin(x || null, false);
      var bb = x && G.boxOf ? G.boxOf(x) : null;
      if (bb || sticky.length) map.fitTo(bb || sticky, { pad: 44, maxK: near() });
    }
    /* satırın ayrıntı kutusu (x.more): yalnızca seçiliyken dolu */
    function fill(el, kids) {
      var box = el.querySelector ? el.querySelector('.ck-more') : null;
      if (!box) return;
      U.clear(box); box.hidden = !kids;
      if (kids) kids.forEach(function (k) { if (k) box.appendChild(k); });
      if (el.hasAttribute('aria-expanded')) el.setAttribute('aria-expanded', kids ? 'true' : 'false');
    }
    /* satır/kart: üstüne gelince yanar, dokununca sabitlenir */
    function bind(el, ids, x) {
      if (!ids || !ids.length) return el;
      el.addEventListener('mouseenter', function () { ctx(ids); if (G.onPin && x) G.onPin(x, true); });
      el.addEventListener('mouseleave', function () { ctx(sticky); if (G.onPin && x) G.onPin(null, true); });
      el.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a, input, .chip, .pc, .ck-more')) return; pin(el, ids, x); });
      return el;
    }
    function showUnit(id) {
      map.clearHighlight('hl-sel');
      U.clear(strip); strip.hidden = !id;
      if (id) {
        map.highlight([id], 'hl-sel');
        strip.appendChild(h('div', { 'class': 'strip-main' }, h('b', {}, spec.name(id)), h('span', {}, spec.stripInfo ? spec.stripInfo(id) : '')));
        strip.appendChild(h('a', { 'class': 'strip-link', href: app.href('kesfet'), onclick: function () { app.launch = { select: id }; } }, 'Kartını aç', UI.icon('chev', 16)));
      }
      map.setLocatorTarget(id || null);
      sheet.reflow();
    }
    function chip(id, sub, local) {
      return h('button', { type: 'button', 'class': 'chip' + (local ? ' chip-local' : ''), onclick: function () { showUnit(id); showMap(); map.fitTo([id], { pad: 56, maxK: map.fitK * (spec.zoom || 4) * 1.4 }); } }, local ? h('span', { lang: U.langOf(local) }, local) : spec.short(id), sub ? h('small', {}, sub) : null);
    }

    /* ---- parçalar ---- */
    function clue(x) {
      var plate = x.art ? h('span', { 'class': 'ck-p ck-art' }, g.Plates.el(x.art)) : x.sign ? h('span', { 'class': 'ck-p ck-sign' }, x.sign) : h('span', { 'class': 'ck-p ' + (x.cls || '') + (typeof x.plate === 'string' && x.plate.length > 8 ? ' ck-long' : ''), lang: U.langOf(x.plate) }, x.plate);
      var el = h('div', { 'class': 'ck' + (x.more ? ' ck-x' : ''), tabindex: x.ids && x.ids.length ? 0 : null, role: x.ids && x.ids.length ? 'button' : null, 'data-key': x.key || null, 'aria-expanded': x.more ? 'false' : null },
        plate, h('div', { 'class': 'ck-t' }, x.title ? h('b', {}, x.title) : null, x.text ? h('span', {}, x.text) : null),
        x.chips ? h('div', { 'class': 'chips' }, x.chips) : null, x.more ? h('div', { 'class': 'ck-more', hidden: true }) : null);
      el.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target === el) { e.preventDefault(); el.click(); } });
      return bind(el, x.ids, x);
    }
    /* fotoğraf kartı: galeri + (isteğe bağlı) levha örneği, başlık, metin; x.more varsa karta dokununca ayrıntı açılır */
    function photoCard(x) {
      var plate = x.sign ? h('span', { 'class': 'ck-p ck-sign' }, x.sign) : x.plate ? h('span', { 'class': 'ck-p ' + (x.cls || '') + (String(x.plate).length > 8 ? ' ck-long' : ''), lang: U.langOf(x.plate) }, x.plate) : null;
      var txt = h('div', { 'class': 'ck-t' }, h('h4', {}, x.title), x.text ? h('p', { 'class': 'cue' }, x.text) : null);
      var el = h('section', { 'class': 'vcard' + (plate ? ' vcard-p' : '') + (x.sign ? ' vcard-s' : '') + (x.more ? ' ck-x' : ''), 'data-key': x.key || null, tabindex: x.more ? 0 : null, 'aria-expanded': x.more ? 'false' : null },
        g.Kit.carousel(x.set, { label: x.title, plain: true }), plate ? h('div', { 'class': 'vc-h' }, plate, txt) : txt, x.more ? h('div', { 'class': 'ck-more', hidden: true }) : null);
      if (x.more) el.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target === el) { e.preventDefault(); el.click(); } });
      return bind(el, x.ids, x.more ? x : null);
    }
    /* küçük levha fotoğrafı: dokununca satır boyu büyür, künyesi altında görünür, yeri haritada yanar */
    function tile(x) {
      var y = x.photo ? Object.assign({ more: function () { return [g.Kit.carousel([x.photo], { compact: true, label: x.sub || x.label })]; } }, x) : x;
      var el = h('div', { 'class': 'pg-i', role: 'button', tabindex: 0, 'aria-expanded': x.photo ? 'false' : null }, x.photo ? g.Kit.thumb(x.photo) : h('span', { 'class': 'pg-im pg-sign', lang: U.langOf(x.label), 'aria-hidden': 'true' }, x.sign || x.label),
        h('b', { lang: U.langOf(x.label) }, x.label), x.sub ? h('span', {}, x.sub) : null, x.photo ? h('div', { 'class': 'ck-more', hidden: true }) : null);
      el.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target === el) { e.preventDefault(); el.click(); } });
      return bind(el, x.ids, y);
    }
    var G = {
      app: app, spec: spec, map: map, sheet: sheet, body: body, L: L, repaint: repaint, bind: bind, chip: chip, clue: clue, pin: pin, showUnit: showUnit,
      onPin: null, boxOf: null,
      add: function () { for (var i = 0; i < arguments.length; i++) if (arguments[i]) body.appendChild(arguments[i]); return G; },
      sec: function (title) { var s = UI.sec.apply(null, arguments); body.appendChild(s); return s; },
      clues: function (list) { return h('div', { 'class': 'cks' }, list.map(clue)); },
      steps: function (list) {
        return h('ol', { 'class': 'flow' }, list.map(function (x, i) {
          return bind(h('li', { 'class': 'flow-i' }, h('span', { 'class': 'flow-n' }, i + 1), h('div', { 'class': 'flow-b' }, h('b', {}, x.t), x.b ? h('p', {}, x.b) : null, x.el || null)), x.ids);
        }));
      },
      photos: function (list) { return h('div', { 'class': list.length === 1 || list[0].sign ? 'vrows' : 'vgrid' }, list.map(photoCard)); },
      gallery: function (groups) {
        var keys = [];
        return h('div', { 'class': 'pgal-w' }, groups.map(function (gr) {
          gr.items.forEach(function (x) { if (x.photo) keys.push(x.photo); });
          return h('div', { 'class': 'pgal-g' }, gr.title ? bind(h('div', { 'class': 'note-i pgal-h', tabindex: 0 }, h('b', {}, gr.title), gr.text ? h('p', {}, gr.text) : null), gr.ids) : null, h('div', { 'class': 'pgal' }, gr.items.map(tile)));
        }), g.Kit.creditAll(keys));
      },
      figure: function (set, label) { return h('div', { 'class': 'gfig' }, g.Kit.carousel(set, { label: label })); },
      phones: function (o) { return Play.sign.phones(o); },
      fold: function (title, node) { return h('details', { 'class': 'fold' }, h('summary', {}, title), h('div', { 'class': 'fold-body' }, node)); },
      lookup: function (q) {
        var out = h('div', { 'class': 'lk-out', 'aria-live': 'polite' }), inp = h('input', { type: 'text', 'class': 'input', id: 'lookup', placeholder: q.placeholder, 'aria-label': q.placeholder, autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false' });
        function run() {
          var v = inp.value.trim(), r;
          U.clear(out); paintPads();
          if (!v) { if (q.hint) out.appendChild(h('p', { 'class': 'micro lk-hint' }, q.hint)); if (sticky.length) { sticky = []; ctx([]); map.fitAll(true); } if (G.onPin) G.onPin(null, false); return; }
          r = q.run(v);
          if (typeof r === 'string') { out.appendChild(h('p', { 'class': 'micro' }, r)); return; }
          out.appendChild(h('div', { 'class': 'cks' }, r.slice(0, 8).map(function (x) {
            var el = clue(x);
            return x.set && g.Kit.setKeys(x.set).length ? h('div', { 'class': 'lk-item' }, el, G.figure(x.set, x.title)) : el;
          })));
          var ids = U.uniq(r.slice(0, 8).reduce(function (a, x) { return a.concat(x.ids || []); }, []));
          sticky = ids; ctx(ids);
          if (G.onPin) G.onPin(r.length === 1 ? r[0] : null, false);
          var bb = r.length === 1 && G.boxOf ? G.boxOf(r[0]) : null;
          if (bb || ids.length) map.fitTo(bb || ids, { pad: 48, maxK: near() });
        }
        /* q.pads: klavyede olmayan harfler için tuşlar */
        var pads = q.pads ? h('div', { 'class': 'pads', role: 'group', 'aria-label': 'Harf tuşları' }, q.pads.map(function (c) {
          return h('button', { type: 'button', 'class': 'pad', onclick: function () { inp.value = inp.value === c ? '' : c; run(); } }, c);
        })) : null;
        function paintPads() { if (pads) U.$$('.pad', pads).forEach(function (b) { b.classList.toggle('on', b.textContent === inp.value.trim()); }); }
        inp.addEventListener('input', function () { run(); });
        run();
        return h('div', { 'class': 'lookup' }, pads, h('div', { 'class': 'search' }, UI.icon('search', 18), inp), out);
      },
      /* cols: [{ t, v(x) → sıralanacak değer, el?(x) }] · rows: birim kimlikleri · search(x) → aranacak metin */
      table: function (q) {
        var key = 0, dir = 1, inp = h('input', { type: 'search', 'class': 'input', placeholder: 'Listede ara', 'aria-label': 'Listede ara', autocomplete: 'off', spellcheck: 'false' }), wrap = h('div', { 'class': 'tablewrap' });
        function draw() {
          var f = U.fold(inp.value.trim()), c = q.cols[key];
          var rows = q.rows.filter(function (x) { return !f || U.fold(q.search(x)).indexOf(f) >= 0; }).sort(function (a, b) { var x = c.v(a), y = c.v(b); return dir * (typeof x === 'number' ? x - y : String(x).localeCompare(String(y), 'tr')); });
          U.clear(wrap);
          if (!rows.length) { wrap.appendChild(h('p', { 'class': 'micro' }, 'Sonuç yok.')); return; }
          wrap.appendChild(h('table', { 'class': 'tbl' }, h('thead', {}, h('tr', {}, q.cols.map(function (cc, i) {
            return h('th', { 'aria-sort': i === key ? (dir > 0 ? 'ascending' : 'descending') : null }, h('button', { type: 'button', 'class': 'th-sort', onclick: function () { if (key === i) dir = -dir; else { key = i; dir = 1; } draw(); } }, cc.t));
          }))), h('tbody', {}, rows.map(function (x) {
            var tr = h('tr', { tabindex: 0 }, q.cols.map(function (cc) { return h('td', {}, cc.el ? cc.el(x) : cc.v(x)); }));
            tr.addEventListener('mouseenter', function () { ctx([x]); }); tr.addEventListener('mouseleave', function () { ctx(sticky); });
            function go() { showUnit(x); showMap(); map.fitTo([x], { pad: 56, maxK: map.fitK * (spec.zoom || 4) * 1.4 }); }
            tr.addEventListener('click', go); tr.addEventListener('keydown', function (e) { if (e.key === 'Enter') go(); });
            return tr;
          }))));
        }
        inp.addEventListener('input', draw); draw();
        return h('div', { 'class': 'stack' }, inp, wrap);
      },
      done: function () { sheet.snap('half', { instant: true }); map.fitAll(false); return { destroy: function () { g.removeEventListener('vnmode', placeDrill); map.destroy(); } }; }
    };
    return G;
  }

  g.Guide = { open: open };
})(typeof window !== 'undefined' ? window : globalThis);
