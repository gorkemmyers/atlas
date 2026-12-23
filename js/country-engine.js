/* country-engine.js — ülke paketlerinin (js/packs/*.js) motoru: paketi denetler ve düzenler, konu sayfalarını kurar (cGuide),
   Harita / Pratik / Simülasyon / İlerleme ekranlarına (js/view-map.js, js/play.js) paketin oyun kartını (packSpec) verir. */
(function (g) {
  'use strict';
  var U = g.U, UI = g.UI, SRS = g.SRS, Store = g.Store, Paint = g.Paint, Geom = g.Geom;
  var h = U.h;

  var Packs = g.CountryPacks = g.CountryPacks || {};

  function normStr(str) {
    return String(str || '')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase().trim();
  }

  function placeHits(pack, q, n) { return g.Places ? g.Places.find(pack.geoVar.replace('_GEO', '_PLACES'), q, n).filter(function (x) { return pack.uById[x.id]; }) : []; }

  function packGeom(pack) {
    if (!pack._geom) {
      var geo = g[pack.geoVar];
      pack._geom = Geom.make(geo);
    }
    return pack._geom;
  }

  function simStoreFor(packId) {
    var sb = Store.data.simBy = Store.data.simBy || {};
    sb[packId] = sb[packId] || { games: 0, best: 0, history: [] };
    return sb[packId];
  }

  function allUnitsOf(pack, regId) {
    return pack.units.filter(function (u) { return u.reg === regId; }).map(function (u) { return u.id; });
  }

  function colorClass(val, fallbackIdx) {
    if (typeof val === 'string' && val) return val;
    if (typeof val === 'number' && !isNaN(val)) return 'q' + (val % 12);
    return 'q' + ((fallbackIdx || 0) % 12);
  }

  function makeFillFn(pack, mode) {
    var UMap = pack.uById, RMap = pack.regById;
    var gm0 = (pack.colorModes || []).filter(function (m) { return m.id === mode && m.fillMap; })[0];
    if (gm0) return function (id) { return gm0.fillMap[id] || 'qn'; };
    if (mode === 'code') {
      return function (id) {
        var u = UMap[id];
        return u ? colorClass(u.codeCls, RMap[u.reg] ? RMap[u.reg].color : 0) : 'qn';
      };
    }
    return function (id) {
      var u = UMap[id], r = u && RMap[u.reg];
      return r ? 'q' + (r.color % 12) : 'qn';
    };
  }

  function labelOptions(pack) {
    var o = [{ v: 'short', label: 'Ad' }];
    if (hasLocal(pack)) o.push({ v: 'local', label: pack.localLabel });
    if (hasCodes(pack)) o.push({ v: 'code', label: pack.codeLabel.length > 10 ? 'Kod' : pack.codeLabel, title: pack.codeLabel });
    o.push({ v: 'none', label: 'Kapalı' });
    return o;
  }
  function makeLabelFn(pack, mode) {
    var UMap = pack.uById;
    if (mode === 'none') return null;
    if (mode === 'code') {
      return function (id) {
        var u = UMap[id];
        return u && u.codes && u.codes[0] ? u.codes[0] : (u ? u.short : '');
      };
    }
    if (mode === 'name') return function (id) { var u = UMap[id]; return u ? u.name : ''; };
    if (mode === 'local') return function (id) { var u = UMap[id]; return u ? (u.local || u.short) : ''; };
    return function (id) { var u = UMap[id]; return u ? u.short : ''; };
  }

  /* ============================================================================
   * PAKET ŞEMASI v2 — her ülke paketi veridir (js/packs/<ülke>.js). Motor veri UYDURMAZ:
   * olmayan alan olmayan kalır (ekranda gösterilmez). Şema ve kurallar: KURALLAR.md
   * ============================================================================ */
  /* tamamı büyük harf kısaltmalar küçültülmez */
  function capFirst(t) { return t.charAt(0).toLocaleUpperCase('tr') + t.slice(1); }
  function lcl(t) { return t === t.toUpperCase() ? t : t.toLowerCase(); }
  function hasCodes(pack) {
    return pack.units.some(function (u) { return u.codes && u.codes.length; });
  }
  /* yerel yazı (kanji, hangul…): paket localLabel verirse ve her birimde local varsa harita etiketi olur */
  function hasLocal(pack) {
    return !!pack.localLabel && pack.units.every(function (u) { return !!u.local; });
  }
  function unitsSharingCode(pack, u) {
    if (!u.codes || !u.codes.length) return [];
    return pack.units.filter(function (x) {
      return x.id !== u.id && x.codes && x.codes.some(function (c) { return u.codes.indexOf(c) >= 0; });
    });
  }

  /* birim kartı: yalnızca pakette gerçekten var olan bilgi gösterilir. o: { compact, onSelect(id) } */
  /* o birimin fotoğrafları tek galeride (az yerde görülenler önce); açıklama görünen fotoğrafa göre değişir */
  function unitPhotos(pack, u) {
    var vis = [], shots = [], tx = h('p', { 'class': 'cue' });
    (pack.topics || []).forEach(function (t) {
      ((t.gallery && t.gallery.items) || []).forEach(function (x) { if (x.photo && x.ids[0] === u.id) vis.push({ set: x.set, title: x.label, sub: '', n: 0 }); });
      (t.visuals || []).forEach(function (v) { if (v.ids.indexOf(u.id) >= 0) vis.push({ set: v.set, title: v.title === u.name ? '' : v.title, sub: v.sub || '', n: v.ids.length }); });
    });
    vis.sort(function (a, b) { return a.n - b.n; }).forEach(function (v) { g.Kit.setKeys(v.set).forEach(function (k) { shots.push({ k: k, v: v }); }); });
    if (!shots.length) return null;
    function say(n) { var v = shots[n].v; U.clear(tx); if (v.title) tx.appendChild(h('b', {}, v.title + (v.sub ? '. ' : ''))); tx.appendChild(document.createTextNode(v.sub)); tx.hidden = !tx.textContent; }
    say(0);
    return h('div', { 'class': 'uf-vis' }, g.Kit.carousel(shots.map(function (q) { return q.k; }), { compact: true, plain: true, loop: true, label: u.name, onChange: say }), tx);
  }
  /* konu konu levhada okunanlar (yol numarası, belediye adı, yerel yazı); kartta zaten yazan alan kodu yinelenmez */
  function unitFinds(pack, u) {
    return (pack.topics || []).map(function (t) {
      var ents = ((t.decoder && t.decoder.entries) || []).filter(function (e) {
        if (e.extra || e.ids.indexOf(u.id) < 0) return false;
        var say = e.short || (e.ids.length === 1 ? e.sub : e.label) || '';
        return !(e.ids.length === 1 && (e.main === u.local || say === u.name));
      });
      if (!ents.length) return null;
      return h('div', { 'class': 'chips-sec' }, h('h4', {}, t.navLabel),
        h('ul', { 'class': 'uf-list' }, ents.slice(0, 8).map(function (e) { return h('li', {}, e.art ? h('span', { 'class': 'uf-art' }, g.Plates.el(e.art)) : h('b', { lang: U.langOf(e.main) }, e.main), h('span', {}, e.short || (e.ids.length === 1 ? e.sub : e.label) || '')); })),
        ents.length > 8 ? h('p', { 'class': 'micro' }, 've ' + (ents.length - 8) + ' tane daha; ' + t.navLabel + ' sayfasında.') : null);
    }).filter(Boolean);
  }
  function unitCardEl(pack, u, o) {
    o = o || {};
    var r = pack.regById[u.reg], nbs = (g[pack.geoVar].p[u.id].nb || []).filter(function (x) { return pack.uById[x]; }), same = unitsSharingCode(pack, u);
    return h('article', { 'class': 'pcard' },
      h('header', { 'class': 'pc-head' }, h('div', { 'class': 'pc-title' }, h('h3', {}, u.name), u.local && u.local !== u.name ? h('div', { 'class': 'pc-local', lang: U.langOf(u.local) }, u.local) : null),
        h('span', { 'class': 'rchip' }, h('i', { 'class': 'sw q' + (r.color % 12) }), r.lbl)),
      h('dl', { 'class': 'facts' },
        u.codes.length ? UI.fact(pack.codeLabel, h('span', { 'class': 'td-codes' }, u.codes.slice(0, 4).map(function (c) { return UI.code(c, pack.codeLabel); }))) : null,
        u.cap && u.cap !== u.name ? UI.fact('Merkez', u.cap) : null),
      u.cue ? h('p', { 'class': 'cue' }, u.cue) : null,
      u.trap ? h('p', { 'class': 'cue' }, h('b', {}, 'Karıştırma: '), u.trap) : null,
      same.length ? h('p', { 'class': 'cue' }, 'Bu kodu ' + same.slice(0, 6).map(function (x) { return x.name; }).join(', ') + ' ile paylaşır.') : null,
      o.compact ? null : unitPhotos(pack, u),
      o.compact ? null : unitFinds(pack, u),
      !o.compact && nbs.length && o.onSelect ? h('div', { 'class': 'chips-sec' }, h('h4', {}, 'Komşuları'), h('div', { 'class': 'chips' }, nbs.map(function (n) {
        return UI.navChip(pack.uById[n].name, function () { o.onSelect(n); }, pack.uById[n].codes[0] || '');
      }))) : null);
  }

  var PACK_PROBLEMS = [];
  function problem(pack, msg) { PACK_PROBLEMS.push(pack.id + ': ' + msg); if (g.console) g.console.error('[paket ' + pack.id + '] ' + msg); }

  function normalizeIncomingPack(pack) {
    if (!pack) return pack;
    var origId = String(pack.id || '');
    pack.id = origId.replace(/-/g, '');
    pack.geoVar = pack.geoVar || pack.geoName;
    var codeStr = pack.code || pack.id.slice(0, 2).toUpperCase();
    pack.srsPrefix = pack.srsPrefix || String(codeStr).toLowerCase();
    pack.themeId = pack.themeId || ('th-' + pack.id);
    pack.unitLabel = pack.unitLabel || 'bölge';
    pack.unitLabelCap = pack.unitLabelCap || (pack.unitLabel.charAt(0).toUpperCase() + pack.unitLabel.slice(1));
    pack.codeLabel = pack.codeLabel || 'Kod';
    pack.simKmScale = pack.simKmScale || 520;
    pack.maxFitZoom = pack.maxFitZoom || 7;
    pack.labelSize = pack.labelSize || 9.2;
    if (!pack.themeCfg) problem(pack, 'themeCfg yok');
    if (!g[pack.geoVar]) problem(pack, 'geometri yok: ' + pack.geoVar);

    /* kuşaklar (haritada renk grubu) */
    pack.regions = (pack.regions || []).map(function (r, idx) {
      return { id: r.id, tr: r.tr, lbl: r.lbl || r.tr.replace(/\s*\(.*\)$/, ''), key: r.key || '', cue: r.cue || '', color: r.color != null ? r.color : idx % 12 };
    });
    var regMap = Object.create(null);
    pack.regions.forEach(function (r) { regMap[r.id] = r; });

    /* birimler: yalnızca verilen alanlar */
    var seenId = Object.create(null);
    pack.units = (pack.units || []).map(function (u) {
      var o = {
        id: u.id, name: u.name, short: u.short || (u.name.length <= 9 ? u.name : u.name.slice(0, 8) + '.'),
        local: u.local || '', cap: u.cap || '', reg: u.reg,
        codes: Array.isArray(u.codes) ? u.codes.filter(function (c) { return c !== '' && c != null; }).map(String) : [],
        cue: u.cue || '', trap: u.trap || '', set: u.set || '', extra: u.extra || ''
      };
      if (seenId[o.id]) problem(pack, 'yinelenen birim kimliği: ' + o.id);
      seenId[o.id] = 1;
      if (!regMap[o.reg]) problem(pack, 'birimin kuşağı yok: ' + o.id + ' → ' + o.reg);
      if (g[pack.geoVar] && g[pack.geoVar].K && !g[pack.geoVar].p[o.id]) problem(pack, 'birim haritada yok: ' + o.id);
      return o;
    });

    /* kod başına renk: pack.codePrefix = n (kodun ilk n karakteri aynıysa aynı renk) */
    if (pack.codePrefix) {
      var order = [];
      pack.units.forEach(function (u) {
        var p = u.codes[0] ? u.codes[0].slice(0, pack.codePrefix) : '';
        u.codeKey = p;
        if (p && order.indexOf(p) < 0) order.push(p);
      });
      pack.units.forEach(function (u) { u.codeCls = u.codeKey ? 'q' + (order.indexOf(u.codeKey) % 12) : 'qn'; });
      pack.codeGroups = order;
    }

    /* konular */
    pack.topics = (pack.topics || []).map(function (t) {
      t.key = t.key || t.id;
      t.navLabel = t.navLabel || t.title;
      t.mapMode = t.mapMode || 'reg';
      t.labelMode = t.labelMode || (t.codeTopic ? 'code' : 'short');
      t.drillPreset = t.drillPreset || 'mix';
      if (t.bandsFromRegions) {
        t.bands = pack.regions.map(function (r) {
          return { cls: 'q' + (r.color % 12), key: r.key || r.tr.slice(0, 6), title: r.tr, sub: r.cue, ids: allUnitsOf(pack, r.id) };
        });
      }
      /* fotoğraf kartları: yalnız fotoğrafı gerçekten tanımlı olanlar kalır (boş kart gösterilmez) */
      t.visuals = (t.visuals || []).filter(function (v) {
        var okSet = !!(v.set && g.Kit && g.Kit.setKeys(v.set).length);
        if (!okSet) (g.PACK_PENDING = g.PACK_PENDING || []).push(pack.id + ':' + (v.set || v.id));
        return okSet;
      });
      t.visuals.forEach(function (v) {
        v.ids = (v.ids || []).filter(function (id) { return !!seenId[id]; });
      });
      /* levha galerisi: { note, set: 'jp-il-', noquiz: [birim…] } → bantların altında her birimin 'jp-il-<birim>' fotoğrafı.
         Fotoğrafı olmayan birim yazılı levhayla görünür; noquiz: aynı karede iki ilin adı okunan fotoğraflar soru olmaz. */
      if (t.gallery) {
        t.gallery.items = pack.units.map(function (u) {
          var ks = g.Kit ? g.Kit.setKeys(t.gallery.set + u.id) : [];
          return { photo: ks[0] || null, set: ks.length ? t.gallery.set + u.id : null, label: String(u.local || u.short).replace(/[県府都]$/, ''), sign: u.local || u.short, sub: u.short, ids: [u.id], quiz: (t.gallery.noquiz || []).indexOf(u.id) < 0 };
        });
        (t.decoder && t.decoder.entries || []).forEach(function (e) { if (!e.set && e.ids && e.ids.length === 1 && g.Kit && g.Kit.setKeys(t.gallery.set + e.ids[0]).length && pack.units.some(function (u) { return u.id === e.ids[0] && u.local === e.key; })) e.set = t.gallery.set + e.ids[0]; });
      }
      [t.bands, t.rules, t.flows].concat((t.lists || []).map(function (l) { return l.rows; })).forEach(function (arr) {
        (arr || []).forEach(function (it) {
          if (it.ids) it.ids = it.ids.filter(function (id) { return !!seenId[id]; });
        });
      });
      return t;
    });
    if (!pack.topics.length) problem(pack, 'konu yok');

    /* konu başına çözücü (decoder): { title, placeholder, hint, entries:[{key,label,sub,keys,ids}] } ya da true (birim arama) */
    pack.facts = [];
    pack.topics.forEach(function (t) {
      if (t.decoder && typeof t.decoder === 'object' && t.decoder.entries) {
        var dd = t.decoder;
        /* more: { birim: 'yazı Latin, yazı Latin…' } → yalnızca aramada çıkan ek yer adları (iki birimde de geçen ad tek kayıtta birleşir) */
        if (dd.more) {
          var seen = {};
          Object.keys(dd.more).forEach(function (id) {
            var un = pack.units.filter(function (u) { return u.id === id; })[0];
            if (!un) { problem(pack, 'more: birim yok → ' + id); return; }
            dd.more[id].split(', ').forEach(function (x) {
              var i = x.indexOf(' '), loc = i < 0 ? x : x.slice(0, i), lat = i < 0 ? '' : x.slice(i + 1), old = seen[x], num = /^\d+$/.test(loc);   // '238 Tehuacán' → alan kodu
              if (old) { old.ids.push(id); old.label += ', ' + un.name; if (!num) old.sub = (lat || loc) + ' adında iki yer var: ' + old.label + '.'; return; }
              dd.entries.push(seen[x] = { key: loc, main: num ? '(' + loc + ')' : loc, label: un.name, sub: num ? lat + '.' : (lat || loc) + ', ' + un.name + ' ilinde.', keys: lat ? [lat] : [], ids: [id], quiz: false, extra: true });
            });
          });
        }
        dd.entries.forEach(function (e) {
          e.ids = (e.ids || []).filter(function (id) { return !!seenId[id]; });
          e.main = e.main || e.key;
          if (!e.ids.length) problem(pack, 'çözücü girdisi birimsiz: ' + t.key + '/' + e.key);
          if (e.quiz !== false && e.ids.length && t.practice !== 'visual') {
            pack.facts.push({ id: t.key + ':' + e.key, key: e.key, sign: e.sign || '', topic: t.key, main: e.main, art: e.art || '', ids: e.ids, title: e.label, note: e.sub || '' });
          }
        });
        /* yazılan numaradan koda gelen rakamlar: parantez varsa içi, yoksa ülke ve şehirler arası öneki atılmış numara (phone: { cc, len }) */
        var ph = pack.phone || {}, zero = dd.entries.some(function (e) { return /^\(?0/.test(e.key); });
        function phoneDigits(raw) {
          var par = /\((\d{2,5})/.exec(raw), n = raw.replace(/\D/g, '');
          if (par) return par[1];
          if (raw.charAt(0) === '+' && ph.cc && n.indexOf(ph.cc) === 0) return (zero && n.charAt(ph.cc.length) !== '0' ? '0' : '') + n.slice(ph.cc.length);
          return ph.len && n.length > ph.len ? n.slice(-ph.len) : n;
        }
        dd.resolve = function (q) {
          var raw = String(q || '').toLowerCase().trim().replace(/\s+/g, ' '), nq = normStr(q);
          if (!raw) return [];
          function find(x, nx) {
            var hit = [];
            dd.entries.forEach(function (e) {
              var f = [e.key, e.main, e.sign].concat(e.keys || []).filter(Boolean).map(function (v) { return String(v).toLowerCase(); }), s = 0;
              if (f.indexOf(x) >= 0) s = 4;
              else if (f.some(function (v) { return v.indexOf(x) === 0; })) s = 3;
              else if (nx.length > 1 && f.concat(e.label, e.sub || '').some(function (v) { return normStr(v).indexOf(nx) >= 0; })) s = f.some(function (v) { return normStr(v).indexOf(nx) === 0; }) ? 2 : 1;
              if (s) hit.push({ e: e, s: s });
            });
            return hit.sort(function (a, b) { return b.s - a.s; }).map(function (y) { return y.e; });
          }
          var res = find(raw, nq), m = /^([a-zçğıöşü]{1,5})[\s-]*\d+/.exec(raw), d = /\d[\d\s()-]*/.exec(raw);
          if (!res.length && m) res = find(m[1], m[1]);                                                        // SP-310 → SP
          if (!res.length && d) {                                                                              // (19) 98765 → 19 · +7 343 … → 343
            var n = phoneDigits(raw);
            for (var i = Math.min(4, n.length); i > 1 && !res.length; i--) res = dd.entries.filter(function (e) { return [e.key].concat(e.keys || []).some(function (k) { return String(k).replace(/\D/g, '') === n.slice(0, i); }); });
          }
          if (!res.length) { var dg = raw.replace(/\D/g, ''); res = dd.entries.filter(function (e) { return /^\d+x+$/.test(e.key) && dg.length === e.key.length && dg.indexOf(e.key.replace(/x+$/, '')) === 0; }); }     // 1022 → 10xx
          var rows = res.map(function (e) { return { code: e.main || e.key, label: e.label, sub: e.sub || '', ids: e.ids, route: e.route || e.key, set: e.set }; });
          /* konunun kendi kayıtlarının ardından levhada okunabilecek ilçe ve şehir adları (js/places.js); kayıt varsa yalnız tam eşleşen ad */
          return rows.concat(placeHits(pack, q, 6).filter(function (x) { return (!rows.length || x.exact) && !rows.some(function (r) { return r.ids.indexOf(x.id) >= 0 && U.fold([r.code, r.label, r.sub].join(' ')).indexOf(U.fold(x.lat || x.name)) >= 0; }); }).map(function (x) {
            var u = pack.uById[x.id], one = u.codes.length === 1;      // kodu birden çok olan ilde şehrin kodu belli değildir, yazılmaz
            return { code: x.name, label: u.name, sub: [x.lat, one ? pack.codeLabel + ' ' + u.codes[0] : ''].filter(Boolean).map(function (t) { return t + '.'; }).join(' '), ids: [x.id] };
          }));
        };
      }
    });

    /* renk kipleri */
    if (!pack.colorModes) {
      pack.colorModes = [{ id: 'reg', label: 'Bölge' }];
      if (pack.codePrefix) pack.colorModes.push({ id: 'code', label: pack.codeModeLabel || 'Kod başı' });
    }
    /* konuya özel renk kipi: {id,label,groups:[{label,sub,ids,main?}]} → her grup bir renk (main: birincil boyama) */
    pack.colorModes.forEach(function (m) {
      if (!m.groups) return;
      m.fillMap = {}; m.legend = [];
      m.groups.forEach(function (gr, i) {
        var cls = gr.cls || ('q' + (i % 12));
        (gr.main || gr.ids || []).forEach(function (id) { if (!m.fillMap[id]) m.fillMap[id] = cls; });
        (gr.ids || []).forEach(function (id) { if (!seenId[id]) problem(pack, 'renk kipi ' + m.id + ': birim yok → ' + id); });
        m.legend.push({ cls: cls, label: gr.label, sub: gr.sub || '', ids: (gr.ids || []).slice() });
      });
    });
    if (!pack.legendFor) {
      pack.legendFor = function (mode, pk) {
        var gm1 = (pk.colorModes || []).filter(function (m) { return m.id === mode && m.legend; })[0];
        if (gm1) return gm1.legend;
        if (mode === 'code' && pk.codeGroups) {
          return pk.codeGroups.map(function (cg, i) {
            return { cls: 'q' + (i % 12), label: cg + (cg.length < 3 ? '…' : ''), sub: '', ids: pk.units.filter(function (u) { return u.codeKey === cg; }).map(function (u) { return u.id; }) };
          });
        }
        return pk.regions.map(function (r) {
          return { cls: 'q' + (r.color % 12), label: r.tr, sub: r.cue, ids: allUnitsOf(pk, r.id) };
        });
      };
    }

    /* bölge kaydı (ana sayfa kartı, genel bakış) */
    var tones = ['blue', 'green', 'red', 'amber', 'violet', 'teal', 'indigo'];
    var toneHash = 0;
    for (var ci = 0; ci < pack.id.length; ci++) toneHash = (toneHash * 31 + pack.id.charCodeAt(ci)) & 0x7fffffff;
    var raliasList = [codeStr, pack.id.toUpperCase(), pack.name.toUpperCase()];
    if (origId && origId !== pack.id) raliasList.push(origId);
    pack.regionMeta = {
      code: codeStr, area: pack.area || 'Asya', tone: pack.tone || tones[toneHash % tones.length], ralias: raliasList,
      line: pack.line || (pack.units.length + ' ' + pack.unitLabel),
      blurb: pack.blurb || '',
      note: pack.note || null
    };
    return pack;
  }

  function registerPack(pack) {
    normalizeIncomingPack(pack);
    pack.uById = Object.create(null);
    pack.regById = Object.create(null);
    (pack.regions || []).forEach(function (r) { pack.regById[r.id] = r; });
    (pack.units || []).forEach(function (u) { pack.uById[u.id] = u; });
    pack.norm = normStr;
    pack.geom = function () { return packGeom(pack); };
    if (g.Play) g.Play.register(pack.id, function () { return packSpec(pack); });
    if (g.MapView && g.MapView.addTheme && pack.themeCfg) {
      g.MapView.addTheme(pack.themeId, pack.themeCfg);
    }
    Packs[pack.id] = pack;
    if (g.Regions && g.Regions.addCountry && pack.regionMeta) {
      var m = pack.regionMeta;
      var secs = [
        { id: 'kesfet', label: 'Harita', icon: 'map', view: 'map', group: 'discover', desc: 'Bir ' + pack.unitLabel + ' seç ya da levhada okuduğun ' + (pack.placeWord === 'ilçe' ? 'ilçeyi' : 'şehri') + ' ara.' }
      ];
      (pack.topics || []).forEach(function (t) {
        secs.push({ id: t.key, label: t.navLabel || t.title, icon: t.icon || 'layers', view: 'cGuide', tab: t.key, drill: t.key, group: 'learn', desc: t.desc || t.lead,
          sample: t.sample || '', photo: t.photo || firstPhoto(t) });
      });
      secs.push(
        { id: 'pratik', label: 'Pratik', icon: 'target', view: 'drill', group: 'train', desc: '' },
        { id: 'simulasyon', label: 'Simülasyon', icon: 'pin', view: 'sim', group: 'train', desc: '' },
        { id: 'ilerleme', label: 'İlerleme', icon: 'chart', view: 'progress', group: 'train', desc: '' }
      );
      g.Regions.addCountry({
        id: pack.id, name: pack.name, short: pack.name, code: m.code, area: m.area, tone: m.tone,
        line: m.line, blurb: m.blurb, note: m.note, sections: secs, ralias: m.ralias,
        sample: pack.sample || '', kunye: pack.kunye || [], unitCount: pack.units.length, unitLabel: pack.unitLabel, theme: pack.themeId, maxFit: pack.maxFitZoom,
        keys: function () { return g.Play.allKeys(pack.id); },
        geo: function () { return g[pack.geoVar]; }, geom: function () { return pack.geom(); },
        uname: function (id) { return pack.uById[id].name; }, ushort: function (id) { return pack.uById[id].short; },
        fill: function (id) { var u = pack.uById[id], rr = u && pack.regById[u.reg]; return rr ? 'q' + rr.color : 'qn'; },
        zones: function () { return pack.regions.map(function (rr) { return { t: rr.lbl, name: rr.tr, cls: 'q' + rr.color, cue: rr.cue, ids: pack.units.filter(function (u) { return u.reg === rr.id; }).map(function (u) { return u.id; }) }; }); }
      });
    }
    return pack;
  }

  /* konunun ilk gerçek fotoğrafı (ülke sayfasındaki küçük resim) */
  function firstPhoto(t) {
    var v = ((t.gallery && t.gallery.items) || []).concat(t.visuals || []), i;
    for (i = 0; i < v.length; i++) {
      var ks = g.Kit && v[i].set ? g.Kit.setKeys(v[i].set) : [];
      if (ks.length) return ks[0];
    }
    return '';
  }

  function activePack(app) {
    return Packs[app.region.id];
  }

  /* ============================================================================
   * KONU SAYFASI (cGuide) — sıra her konuda aynı: arama → satırlar → fotoğraflar → nasıl bakılır → ayrıntı → tüm liste
   * ============================================================================ */
  function mountGuide(root, app) {
    var pack = activePack(app), gm = pack.geom(), key = app.section.tab || app.section.id;
    var topic = pack.topics.filter(function (t) { return t.key === key; })[0] || pack.topics[0], map;
    var G = g.Guide.open(root, app, { title: topic.title, lead: topic.lead, color: topic.mapMode, label: topic.labelMode, drill: topic.key, base: topic.base || (topic.key === 'yerel' ? 'doga' : '') });
    map = G.map;

    /* yol çizgileri: topic.routesVar = pencere değişkeni; r[anahtar] = [[lon0,lat0,dlon,dlat,…], …] (1/u derece, ilk iki sayı mutlak, sonrası fark) */
    var RT = topic.routesVar && g[topic.routesVar] && g[topic.routesVar].r ? g[topic.routesVar] : null, cache = {}, mode = 'all', held = null, over = null;
    function paths(k) {
      if (!RT || !RT.r[k]) return null;
      if (!cache[k]) {
        var u = RT.u || 1000;
        cache[k] = RT.r[k].map(function (a) {
          var lon = a[0], lat = a[1], q = gm.toXY(lon / u, lat / u), out = [[q.x, q.y]];
          for (var i = 2; i + 1 < a.length; i += 2) { lon += a[i]; lat += a[i + 1]; q = gm.toXY(lon / u, lat / u); out.push([q.x, q.y]); }
          return out;
        });
      }
      return cache[k];
    }
    function drawRoutes() {
      if (!RT) return;
      map.clearRoutes();
      if (mode === 'off') return;
      var cur = over || held;
      if (mode === 'all') Object.keys(RT.r).forEach(function (k) { if (k !== cur) map.addRoute(paths(k), 'rt-all'); });
      if (cur && paths(cur)) map.addRoute(paths(cur), 'rt-sel', routeName(cur));
    }
    function routeName(k) { return String(k).replace(/^([DOE])(\d)/, '$1 $2').replace(/^O (\d)/, 'O-$1'); }
    if (RT) {
      G.onPin = function (x, hover) { if (hover) over = x && x.route ? x.route : null; else { over = null; held = x && x.route ? x.route : null; } drawRoutes(); };
      G.boxOf = function (x) {
        var bb = null;
        (x.route && paths(x.route) || []).forEach(function (ph) { ph.forEach(function (q) { bb = bb ? [Math.min(bb[0], q[0]), Math.min(bb[1], q[1]), Math.max(bb[2], q[0]), Math.max(bb[3], q[1])] : [q[0], q[1], q[0], q[1]]; }); });
        return bb;
      };
      map.cfg.routes({ title: 'Yol çizgileri', options: [{ v: 'all', label: 'Tümü' }, { v: 'sel', label: 'Seçili' }, { v: 'off', label: 'Kapalı' }], value: mode, def: 'all', onChange: function (v) { mode = v; drawRoutes(); } });
      drawRoutes();
    }

    var dec = topic.decoder;
    /* önce gerçek fotoğraf: görüntüleyici olan sayfada (4 ve üstü kart) arama onun altında, ötekilerde en üstte tabela örneğiyle yan yana */
    var search = dec && dec.resolve && dec.search !== false ? G.lookup({ placeholder: dec.placeholder, hint: dec.hint, pads: dec.pads, run: function (q) {
      var hits = dec.resolve(q);
      return hits.length ? hits.map(function (x) { return { plate: x.code, title: x.label, text: x.sub, ids: x.ids, route: RT && RT.r[x.route] ? x.route : null, set: x.set }; }) : (dec.noHit || 'Bununla başlayan bir kayıt yok.');
    } }) : null, big = topic.visuals.length > 3;
    if (!big) G.add(topic.phones && search ? h('div', { 'class': 'duo' }, G.phones(topic.phones), search) : topic.phones ? G.phones(topic.phones) : search);
    /* satır: { key: levhadaki yazı, cls: harita rengi, title, sub, ids, chips } · plate: 'road' mavi, 'green' yeşil, 'white' beyaz levha */
    /* satırın rengi haritadakiyle aynı: verilmemişse kodun başından ya da ilk biriminden gelir */
    function autoCls(b) {
      var u = b.ids && pack.uById[b.ids[0]], gi = topic.mapMode === 'code' && pack.codeGroups ? pack.codeGroups.indexOf(String(b.key).slice(0, pack.codePrefix)) : -1;
      return gi >= 0 ? 'q' + (gi % 12) : u ? (topic.mapMode === 'code' ? u.codeCls : 'q' + pack.regById[u.reg].color) : 'qn';
    }
    function rows(list, plate, cols) {
      var box = G.clues(list.map(function (b) {
        var pl = b.plate || plate;
        return { art: b.art, plate: RT ? routeName(b.key) : b.key, cls: pl ? 'ck-' + pl : b.cls || autoCls(b), title: b.title, text: b.sub, ids: b.ids, route: RT && RT.r[b.route || b.key] ? b.route || b.key : null,
          chips: b.chips ? b.ids.map(function (id) { var u = pack.uById[id]; return u.local ? G.chip(id, u.short, u.local) : G.chip(id, u.codes[0]); }) : null };
      }));
      if (cols === 2) box.classList.add('cks-2');
      return box;
    }
    /* önce gerçek fotoğraf, sonra kural ve liste */
    if (topic.visuals.length) {
      var grid = G.photos(topic.visuals.map(function (v) { return { set: v.set, plate: v.plate, cls: v.plate ? 'ck-' + (v.plateCls || 'white') : '', title: v.title, text: v.sub, ids: v.ids, at: v.at }; }));
      if (topic.visualsTitle === '' || big) G.add(grid); else G.sec(topic.visualsTitle || 'Gerçek görüntüde', grid);
    }
    if (big) G.add(search);
    if (topic.gallery) {
      G.sec(topic.bandsTitle, topic.gallery.note ? h('p', {}, topic.gallery.note) : null, G.gallery(topic.bands.map(function (b) {
        return { title: b.title, text: b.sub, ids: b.ids, items: topic.gallery.items.filter(function (x) { return b.ids.indexOf(x.ids[0]) >= 0; }) };
      })));
    } else if (topic.bands && topic.bands.length) G.sec(topic.bandsTitle, rows(topic.bands, topic.plate), topic.bandsNote ? h('p', { 'class': 'micro' }, topic.bandsNote) : null);
    (topic.lists || []).forEach(function (l) { G.sec(l.title, l.note ? h('p', {}, l.note) : null, rows(l.rows, l.plate, l.cols)); });
    if (RT && topic.routesNote) G.add(h('p', { 'class': 'micro' }, topic.routesNote));
    if (topic.flows && topic.flows.length) G.sec(topic.flowsTitle || 'Nasıl bakılır', G.steps(topic.flows.map(function (f) { return { t: f.title, b: f.body, ids: f.ids }; })));
    if (topic.rules && topic.rules.length) {
      G.sec(topic.rulesTitle || 'Dikkat et', h('div', { 'class': 'notes' }, topic.rules.map(function (r) {
        return G.bind(h('div', { 'class': 'note-i' }, h('b', {}, r.title), h('p', {}, r.body),
          r.traps && r.traps.length ? h('ul', { 'class': 'traps' }, r.traps.map(function (t) { return h('li', {}, h('b', {}, t[0] + ': '), t[1]); })) : null), r.ids);
      })));
    }
    var cols = [{ t: pack.unitLabelCap, v: function (id) { return pack.uById[id].name; }, el: function (id) { var u = pack.uById[id]; return [h('b', {}, u.name), u.local && u.local !== u.name ? h('span', { 'class': 'td-sub', lang: U.langOf(u.local) }, ' ' + u.local) : null]; } }];
    if (hasCodes(pack)) cols.push({ t: pack.codeLabel, v: function (id) { return pack.uById[id].codes[0] || ''; }, el: function (id) { return h('span', { 'class': 'td-codes' }, pack.uById[id].codes.slice(0, 4).map(function (c) { return UI.code(c, pack.codeLabel); })); } });
    cols.push({ t: 'Merkez', v: function (id) { return pack.uById[id].cap; } }, { t: 'Bölge', v: function (id) { return pack.regById[pack.uById[id].reg].lbl; } });
    G.add(G.fold('Bütün liste (' + pack.units.length + ' ' + pack.unitLabel + ')', G.table({ cols: cols, rows: pack.units.map(function (u) { return u.id; }), search: function (id) { var u = pack.uById[id]; return [u.name, u.short, u.local, u.codes.join(' '), u.cap].join(' '); } })));
    return G.done();
  }

  /* fotoğraf sorusu: fotoğrafı ve yeri olan, quiz:false denmemiş her kart */
  function visualQuizable(v) { return !!(v.set && v.ids && v.ids.length && v.quiz !== false && g.Kit.setKeys(v.set).length); }

  /* ============================================================================
   * 3. OYUN KARTI — Pratik, Simülasyon ve İlerleme js/play.js'te ortak; paket yalnızca bu spec'i verir.
   * Soru yalnızca ekranda görülen şeyden gelir (fotoğraf, numara, yazı, levha) ve haritada cevaplanır.
   * ============================================================================ */
  var ASK = { yollar: 'Bu yol nerede?', harfler: 'Bu harf nerede görülür?', elektrik: 'Bu direk levhası nerede görülür?', belediye: 'Bu levha nerede?' };

  function packSpec(pack) {
    var geo = g[pack.geoVar], pre = pack.srsPrefix + ':', Play = g.Play, sign = Play.sign;
    var kinds = {}, idsOf = {}, cats = [], fById = {}, vById = {}, tByKey = {}, codeEnt = {};
    function add(kind, key, ids) { (kinds[kind] = kinds[kind] || []).push(key); idsOf[key] = ids; }

    (pack.facts || []).forEach(function (f) { fById[f.id] = f; });
    pack.topics.forEach(function (t) {
      var ks = [];
      tByKey[t.key] = t;
      if (t.drillPreset === 'code' && hasCodes(pack)) {
        pack.units.forEach(function (u) { if (u.codes.length) add('code', pre + 'code:' + u.id, [u.id]); });
        ks.push('code');
        ((t.decoder && t.decoder.entries) || []).forEach(function (e) { [e.key].concat(e.keys || []).forEach(function (k) { codeEnt[k] = e; }); });
      } else if (t.practice !== 'visual') {
        pack.facts.forEach(function (f) { if (f.topic === t.key) add('f:' + t.key, pre + 'fact:' + f.id, f.ids); });
        if (kinds['f:' + t.key]) ks.push('f:' + t.key);
      }
      ((t.gallery && t.gallery.items) || []).map(function (x) { return { id: 'g-' + x.ids[0], set: x.set, ids: x.ids, quiz: x.quiz, title: pack.uById[x.ids[0]].name, sub: '' }; }).concat(t.visuals || []).filter(visualQuizable).forEach(function (v) { vById[v.id] = Object.assign({ topicKey: t.key }, v); add('v:' + t.key, pre + 'vis:' + v.id, v.ids); });
      if (kinds['v:' + t.key]) ks.push('v:' + t.key);
      if (ks.length) cats.push({ id: t.key, label: t.navLabel, kinds: ks, sub: t.desc || '' });
    });
    if (!cats.length) {
      pack.units.forEach(function (u) { add('loc', pre + 'loc:' + u.id, [u.id]); });
      cats.push({ id: 'loc', label: 'Yer adı', kinds: ['loc'], sub: 'Adı haritada bul' });
    }
    var allKinds = cats.reduce(function (a, c) { return a.concat(c.kinds); }, []);
    var presets = (cats.length > 1 ? [{ id: 'mix', title: 'Karma tekrar', sub: 'Hepsinden, unutmaya başladıkların önce', main: true, kinds: allKinds }] : [])
      .concat(cats.map(function (c) { return { id: c.id, title: c.label, sub: c.sub, kinds: c.kinds, main: cats.length === 1 }; }));
    var scopes = pack.regions.map(function (r) { return { v: r.id, label: r.lbl, cls: 'q' + r.color, ids: allUnitsOf(pack, r.id) }; });
    var regSet = {}; scopes.forEach(function (x) { regSet[x.v] = x.ids; });

    function regsOf(ids) { return U.uniq(ids.map(function (id) { return pack.uById[id].reg; })); }
    function regHint(ids) {
      var rs = regsOf(ids).slice(0, 4);
      return { k: 'Bölge', t: rs.map(function (r) { return pack.regById[r].tr; }).join(', '), ids: rs.reduce(function (a, r) { return a.concat(regSet[r]); }, []) };
    }
    function nbHint(id) {
      var nb = (geo.p[id].nb || []).filter(function (x) { return pack.uById[x]; });
      return nb.length ? { k: 'Komşular', t: nb.slice(0, 6).map(function (x) { return pack.uById[x].name; }).join(', '), ids: nb } : null;
    }
    function namesOf(ids) { return ids.length > 5 ? ids.slice(0, 4).map(function (x) { return pack.uById[x].name; }).join(', ') + ' ve ' + (ids.length - 4) + ' ' + pack.unitLabel + ' daha' : ids.map(function (x) { return pack.uById[x].name; }).join(', '); }

    /* kodun kaydı: tam karşılığı ya da başındaki en uzun önek (0172 → 017) */
    function codeEntry(c) { for (var n = c.length; n > 1; n--) if (codeEnt[c.slice(0, n)]) return codeEnt[c.slice(0, n)]; return null; }
    function build(key) {
      var m = /^(code|fact|vis|loc):(.+)$/.exec(key.slice(pre.length)), type = m[1], id = m[2], u, q;
      if (type === 'code') {
        u = pack.uById[id];
        var c = U.pick(u.codes), acc = pack.units.filter(function (x) { return x.codes.indexOf(c) >= 0; }).map(function (x) { return x.id; });
        var ce = codeEntry(c), city = ce && ce.key !== c && new RegExp(c + ' ([^,(.]+)').exec(ce.sub || ''), where = namesOf(acc);
        city = city && where.indexOf(city[1].trim()) < 0 ? ' ' + city[1].trim() : '';
        q = { kind: 'code', ask: 'Bu numara nereden?', el: function () { return pack.phone ? sign.shop(pack.phone, c) : sign.code(c, 'Tel'); }, mini: function () { return UI.code(c); },
          accept: acc, answer: c + city + ', ' + where, place: (city ? city.trim() + ', ' : '') + where, extra: !!city, note: ce ? ce.sub : '', hints: [regHint(acc), nbHint(id)], primary: id, card: { k: 'unit', id: id } };
      } else if (type === 'fact') {
        var f = fById[id], t = tByKey[f.topic], road = f.topic === 'yollar', txt = road ? (f.sign || String(f.main).replace(/x{2,}/, '…').replace(/\s*[«·].*$/, '')) : f.main, long = String(txt).length > 12;
        q = { kind: 'f:' + f.topic, ask: t.ask || ASK[f.topic] || 'Burası nerede?', el: function () { return f.art ? sign.art(f.art) : long ? sign.text(txt) : road ? sign.code(txt) : f.topic === 'harfler' ? sign.code(txt) : sign.road(txt); }, mini: function () { return txt; },
          accept: f.ids.slice(), title: road || !long ? txt : '', answer: f.title && f.ids.length === 1 && !road ? pack.uById[f.ids[0]].name : namesOf(f.ids), note: f.note || '', hints: [regHint(f.ids), f.ids.length === 1 ? nbHint(f.ids[0]) : null], primary: f.ids[0], card: f.ids.length === 1 && !f.note ? { k: 'unit', id: f.ids[0] } : null };
      } else if (type === 'vis') {
        var v = vById[id];
        q = { kind: 'v:' + v.topicKey, ask: v.ids.length > 1 ? 'Burası nerede olabilir?' : 'Burası nerede?', el: function () { return sign.photo(v.set, 'Soru fotoğrafı'); }, mini: function () { return v.title; },
          accept: v.ids.slice(), title: v.title, extra: true, answer: namesOf(v.ids), note: (v.title === namesOf(v.ids) ? '' : v.title + '. ') + (v.sub || ''), hints: [v.hint ? { k: 'Bak', t: v.hint } : null, regHint(v.ids)], primary: v.ids[0], card: { k: 'photo', set: v.set, title: v.title } };
      } else {
        u = pack.uById[id];
        q = { kind: 'loc', ask: 'Burası nerede?', el: function () { return sign.road(u.local || u.name); }, mini: function () { return u.name; }, accept: [id], answer: u.name, note: u.cue || '', hints: [regHint([id]), nbHint(id)], primary: id, card: { k: 'unit', id: id } };
      }
      q.key = key; q.mode = 'map'; q.focus = []; q.show = q.accept; q.hints = q.hints.filter(Boolean);
      return q;
    }
    function keys(kind, scope) {
      var ks = kinds[kind] || [];
      if (!scope || !scope.length) return ks.slice();
      return ks.filter(function (k) { return regsOf(idsOf[k]).some(function (r) { return scope.indexOf(r) >= 0; }); });
    }
    var types = [];
    cats.forEach(function (c) { c.kinds.forEach(function (k) { if (k.indexOf('v:') === 0) { if (!types.some(function (t) { return t.v === 'photo'; })) types.push({ v: 'photo', label: 'Fotoğraf' }); } else types.push({ v: k, label: c.label }); }); });
    var photoKeys = allKinds.filter(function (k) { return k.indexOf('v:') === 0; }).reduce(function (a, k) { return a.concat(kinds[k]); }, []);
    function typeKeys(type, id) { return (type === 'photo' ? photoKeys : kinds[type] || []).filter(function (k) { return idsOf[k].indexOf(id) >= 0; }); }

    return {
      rid: pack.id, place: pack.name, unit: pack.unitLabel, geo: geo, geom: pack.geom(), theme: pack.themeId, maxK: 18, maxFit: pack.maxFitZoom, zoom: pack.id === 'russia' ? 7 : 4, kmScale: pack.simKmScale,
      ids: pack.units.map(function (u) { return u.id; }),
      name: function (id) { return pack.uById[id].name; }, short: function (id) { return pack.uById[id].short; }, fill: makeFillFn(pack, 'reg'),
      tapInfo: function (id) { var u = pack.uById[id]; return u.name + (u.codes.length && u.codes.length < 3 ? ', ' + u.codes.join(', ') : ''); },
      scopeLabel: 'Bölge', scopes: scopes, presets: presets, cats: cats, keys: keys, build: build,
      unitKeys: function (id) { return Object.keys(idsOf).filter(function (k) { return idsOf[k].indexOf(id) >= 0; }); },
      store: function () { return simStoreFor(pack.id); },
      card: function (x, o) {
        if (typeof x === 'string') return unitCardEl(pack, pack.uById[x], { compact: true, onSelect: o.onSelect });
        if (!x.card) return null;
        if (x.card.k === 'photo') return g.Kit.carousel(x.card.set, { compact: true, label: x.card.title });
        return unitCardEl(pack, pack.uById[x.card.id], { compact: true });
      },
      /* Harita bölümü ve konu sayfaları (js/view-map.js, js/guide.js) */
      labelSize: pack.labelSize, searchHint: capFirst(pack.unitLabel) + (hasCodes(pack) ? ', ' : ' ya da ') + (pack.placeWord || 'merkez') + (hasCodes(pack) ? ' ya da ' + lcl(pack.codeLabel) : '') + ' ara', groupsLead: 'bir bölge',
      stripInfo: function (id) { var u = pack.uById[id]; return (u.codes.length ? u.codes.slice(0, 3).join(', ') + ', ' : '') + pack.regById[u.reg].lbl; },
      map: {
        colors: pack.colorModes.map(function (m) { return { v: m.id, label: m.label, fill: makeFillFn(pack, m.id), rows: function () { return pack.legendFor(m.id, pack).map(function (r) { return { cls: r.cls, label: r.label, sub: r.sub || (r.ids || []).length + ' ' + pack.unitLabel, ids: r.ids }; }); } }; }),
        labels: labelOptions(pack).map(function (o) { return { v: o.v, label: o.label, title: o.title, fn: makeLabelFn(pack, o.v) }; })
      },
      groups: function () {
        return pack.regions.map(function (r) {
          var ids = regSet[r.id];
          return { key: r.id, label: r.lbl, cue: r.cue, n: ids.length + ' ' + pack.unitLabel, cls: 'q' + r.color, ids: ids, card: function (o) {
            return h('article', { 'class': 'pcard' }, h('header', { 'class': 'pc-head' }, h('div', { 'class': 'pc-title' }, h('h3', {}, r.tr))),
              r.cue ? h('p', { 'class': 'cue' }, r.cue) : null,
              h('div', { 'class': 'chips-sec' }, h('h4', {}, ids.length + ' ' + pack.unitLabel), h('div', { 'class': 'chips' }, ids.map(function (id) { var u = pack.uById[id]; return UI.navChip(u.name, function () { o.onSelect(id); }, u.codes[0] || ''); }))));
          } };
        });
      },
      search: function (q) {
        var nq = normStr(q), raw = String(q).trim();
        if (!nq && !raw) return [];
        var hits = pack.units.map(function (u) {
          var n = normStr(u.name), hit = n.indexOf(nq) === 0 ? 3 : u.codes.indexOf(raw.replace(/\s/g, '')) >= 0 ? 4 : [u.name, u.short, u.local, u.cap, u.codes.join(' ')].some(function (x) { return x && (normStr(x).indexOf(nq) >= 0 && nq || String(x).indexOf(raw) >= 0); }) ? 1 : 0;
          return { id: u.id, label: u.name, sub: (u.codes.length ? u.codes.slice(0, 3).join(', ') + ', ' : '') + pack.regById[u.reg].lbl, s: hit };
        }).filter(function (x) { return x.s; }).sort(function (a, b) { return b.s - a.s; });
        return hits.concat(placeHits(pack, q, 10).filter(function (x) { return !hits.some(function (y) { return y.id === x.id; }); }).map(function (x) { return { id: x.id, label: x.name + (x.lat ? ' ' + x.lat : ''), sub: pack.uById[x.id].name }; }));
      },
      full: function (id, o) { return unitCardEl(pack, pack.uById[id], { onSelect: o.onSelect }); },
      types: types,
      hasClue: function (type, id) { return typeKeys(type, id).length > 0; },
      clue: function (type, id) {
        var q = build(U.pick(typeKeys(type, id)));
        var many = q.accept.length > 4;
        return { key: q.key, ask: q.ask, el: q.el(), accept: q.accept, title: many ? (q.title ? q.title + ', ' : '') + q.accept.length + ' ' + pack.unitLabel : '',
          meaning: q.note || (many || q.extra ? q.answer : ''), hints: q.hints };
      }
    };
  }

  g.Views = g.Views || {};
  g.Views.cGuide = { mount: mountGuide };

  g.CountryEngine = { register: registerPack, packs: Packs };
  g.registerCountryPack = registerPack;
})(typeof window !== 'undefined' ? window : globalThis);
