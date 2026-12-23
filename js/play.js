/* play.js — ORTAK OYUN EKRANLARI (tek çatı).
   Pratik (drill), Simülasyon (sim) ve İlerleme (progress) bütün ülkelerde bu dosyadan çalışır.
   Ülke yalnızca bir "oyun kartı" (spec) verir: Play.register(ülke kimliği, spec üreten işlev).
     Vietnam: js/play-vn.js · Güney Asya: js/play-as.js · paketler: js/country-engine.js (packSpec)

   spec alanları
     rid, unit ('il'), geo, geom, theme, maxK, maxFit, kmScale, mesh        harita
     ids, name(id), short(id), fill(id), tapInfo(id), tap(map, hit)         birimler (tap: isteğe bağlı dokunma çözümü)
     scopes [{v, label, cls, ids}], scopeLabel                              kapsam süzgeci
     presets [{id, title, sub, kinds, main?, scope?, count?, photo?}]       Pratik'in hazır listeleri (ilki "Karma")
     cats [{id, label, kinds}]                                              soru grupları (özet ve İlerleme)
     keys(kind, scope) → [anahtar]   build(anahtar) → soru   unitKeys(id)   sorular (SRS anahtarları değişmez)
     types [{v, label}], hasClue(type, id), clue(type, id) → ipucu          Simülasyon
     card(id | soru) → öğe   store() → { games, best, history }

   soru: { key, kind, mode: 'map' | 'mc', ask, el(), mini(), accept: [id], focus: [id], options: [{id, label, sub, cls, el()}],
           correct, answer, note, show: [id], primary, hints: [{k, t, ids}], plain (bölge renkleri cevabı verir), near, nearText }
   ipucu: { key, el, accept: [id], title (çok yerli cevabın adı), meaning (cevaba eklenen bilgi), hints } */
(function (g) {
  'use strict';
  var U = g.U, UI = g.UI, Store = g.Store, SRS = g.SRS, h = U.h;
  var Play = g.Play = {}, makers = {}, cache = {};

  Play.register = function (rid, make) { makers[rid] = make; };
  Play.has = function (rid) { return !!makers[rid]; };
  Play.spec = function (rid) { return cache[rid] || (makers[rid] ? (cache[rid] = makers[rid]()) : null); };

  /* ülkenin sorulan bütün anahtarları (ana sayfa ve ülke sayfasındaki yüzde) */
  Play.allKeys = function (rid) {
    var s = Play.spec(rid);
    return s ? s.cats.reduce(function (a, c) { return a.concat(c.kinds.reduce(function (b, k) { return b.concat(s.keys(k, [])); }, [])); }, []) : [];
  };

  function prefs(rid, key, def) {
    var all = Store.data.set.prefs = Store.data.set.prefs || {}, p = all[rid] = all[rid] || {};
    p[key] = Object.assign({}, def, p[key] || {});
    return p[key];
  }
  Play.prefs = prefs;

  /* ---------------- ortak soru görselleri (gerçek levha biçimleri) ---------------- */
  Play.sign = {
    /* yol levhası: yer adı ya da yol numarası */
    road: function (text) { return h('div', { 'class': 'roadsign', lang: U.langOf(text) }, text); },
    /* büyük kod levhası */
    code: function (text, tag) { return h('div', { 'class': 'signboard' }, tag ? h('span', { 'class': 'sb-tag' }, tag) : null, h('span', { 'class': 'sb-num' + (String(text).length > 6 ? ' sb-long' : ''), lang: U.langOf(text) }, text)); },
    text: function (text, sub) { return h('div', { 'class': 'pr' }, h('div', { 'class': 'pr-main' + (String(text).length > 24 ? ' pr-main-sm' : '') }, text), sub ? h('div', { 'class': 'pr-sub' }, sub) : null); },
    /* dükkân tabelası: adı uydurma, numaranın başı gerçek alan kodu; gerisi rastgele ve 1 ile başlar (hiçbir ülkede abone numarası 1 ile başlamaz).
       o: { names, lang, tag, fmt: biçim | { kod uzunluğu: biçim } } · biçimde # kod, d rastgele rakam */
    shop: function (o, code) {
      var f = typeof o.fmt === 'string' ? o.fmt : o.fmt[code.length], i = f.indexOf('#'), nm = U.pick(o.names);
      function fill(t) { return t.replace(/d/g, function () { return U.rand(10); }); }
      return h('div', { 'class': 'shop-sign shop-' + (1 + U.rand(5)) }, h('div', { 'class': 'shop-name', lang: o.lang }, nm.toLocaleUpperCase(o.lang)),
        h('div', { 'class': 'shop-phone' }, (o.tag ? o.tag + ' ' : '') + f.slice(0, i), h('b', { 'class': 'tc' }, code), fill(f.slice(i + 1))));
    },
    /* dükkân tabelasındaki telefon numaraları: { head, color, rows: [{ pre, code, rest, note, dim }] } — kod vurgulu, sağda ne söylediği */
    phones: function (o) {
      return h('div', { 'class': 'psign' }, h('div', { 'class': 'psign-h', lang: U.langOf(o.head), style: o.color ? { background: o.color, color: o.ink || '#fff' } : null }, o.head),
        o.rows.map(function (r) { return h('div', { 'class': 'psign-r' + (r.dim ? ' is-dim' : '') }, h('span', { 'class': 'psign-n' }, r.pre || '', r.code ? h('b', {}, r.code) : null, r.rest), h('span', { 'class': 'psign-w' }, r.note)); }));
    },
    /* çizilmiş levha (js/plates.js) */
    art: function (id) { return h('div', { 'class': 'pr-art' }, g.Plates.el(id)); },
    /* soru fotoğrafı: kartın tamamı kadar geniş; boyu ekrana göre (css › .prompt-vis) */
    photo: function (set, label) { return h('div', { 'class': 'prompt-vis' }, g.Kit.carousel(set, { quiz: true, compact: true, label: label || 'Fotoğraf' })); }
  };

  /* ================================================================================================
   * OTURUM: türlere ağırlıklı seçim + yanlışların 3–5 soru sonra geri gelmesi (DOM yok; tools/test-play.cjs)
   * cfg: { kinds, scope, count (0 = sonsuz), weak, keys (sabit liste) }
   * ================================================================================================ */
  function Session(spec, cfg) {
    var pools = this.pools = {}, n = 0;
    this.spec = spec; this.cfg = cfg;
    this.fixed = cfg.keys && cfg.keys.length ? U.uniq(cfg.keys) : null;
    if (!this.fixed) {
      (cfg.kinds || []).forEach(function (k) {
        var ks = spec.keys(k, cfg.scope || []);
        if (cfg.weak) ks = ks.filter(function (x) { var r = SRS.rec(x); return r && r.b <= 2; });
        if (ks.length) { pools[k] = ks; n += ks.length; }
      });
    }
    this.kinds = Object.keys(pools);
    this.empty = !this.fixed && !this.kinds.length;
    /* küçük havuzda aynı soru üst üste binmesin: en çok havuzun bir buçuk katı */
    this.total = this.fixed ? this.fixed.length : (cfg.count > 0 ? Math.min(cfg.count, Math.max(5, Math.ceil(n * 1.5))) : 0);
    this.span = Math.max(0, Math.min(8, n - 1));
    this.idx = 0; this.log = []; this.retry = []; this.recent = [];
    this.run = 0; this.bestRun = 0; this.t0 = Date.now(); this.cur = null;
  }
  Session.prototype = {
    get done() { return this.total > 0 && this.idx >= this.total; },
    get correct() { return this.log.filter(function (l) { return l.res === 'ok'; }).length; },
    get hinted() { return this.log.filter(function (l) { return l.res === 'ok' && l.hints > 0; }).length; },
    get clean() { return this.log.filter(function (l) { return l.res === 'ok' && !l.hints; }).length; },
    next: function () {
      if (this.done || this.empty) return null;
      var key = null, retry = false, self = this;
      if (this.fixed) key = this.fixed[this.idx];
      else {
        for (var i = 0; i < this.retry.length; i++) {
          if (this.retry[i].at <= this.idx && this.retry[i].key !== this.recent[this.recent.length - 1]) { key = this.retry.splice(i, 1)[0].key; retry = true; break; }
        }
        if (!key) key = SRS.pick(this.pools[U.weighted(this.kinds, function (k) { return Math.sqrt(self.pools[k].length); })], new Set(this.recent));
      }
      this.recent.push(key);
      if (this.recent.length > this.span) this.recent.shift();
      var q = this.spec.build(key);
      q.key = key; q.retry = retry; q.t0 = Date.now();
      return (this.cur = q);
    },
    record: function (q, res, o) {
      o = o || {};
      var ok = res === 'ok', hinted = ok && o.hints > 0;
      SRS.answer(q.key, ok, hinted);
      if (ok && !hinted) { this.run++; this.bestRun = Math.max(this.bestRun, this.run); }
      else {
        if (!ok) this.run = 0;
        if (!this.fixed) this.retry.push({ key: q.key, at: this.idx + (hinted ? 5 : 4) + U.rand(3) });
      }
      this.log.push({ key: q.key, kind: q.kind, res: res, hints: o.hints || 0, q: q, ids: q.show || [] });
      this.idx++;
    }
  };
  Play.Session = Session;

  /* ================================================================================================
   * ORTAK PARÇALAR
   * ================================================================================================ */
  function makeMap(spec, L, o) {
    var map = new g.MapView(L.stage, Object.assign({
      geo: spec.geo, geom: spec.geom, theme: spec.theme, maxK: spec.maxK || 18, basemapLabels: false,
      mesh: Object.assign({ 'in': true, co: true }, spec.mesh || {})
    }, o));
    L.bind(map);
    return map;
  }
  function head(L) {
    var top = h('div', { 'class': 'p-top' }), body = h('div', { 'class': 'p-body' });
    L.panel.appendChild(top); L.panel.appendChild(body);
    return { top: top, body: body };
  }
  function title(text, meta) { return h('div', { 'class': 'p-title' }, h('h2', {}, text), meta ? h('div', { 'class': 'p-meta' }, meta) : null); }
  function field(label, ctl, note) { return h('div', { 'class': 'field' }, h('h4', {}, label), ctl, note || null); }
  function btn(cls, id, icon, label, fn) { return h('button', { type: 'button', 'class': 'btn' + (cls ? ' ' + cls : ''), id: id, onclick: fn }, icon ? UI.icon(icon, 18) : null, label); }
  function qhead(onBack, frac, text, score) {
    return h('div', { 'class': 'qhead' },
      h('button', { type: 'button', 'class': 'icon-btn', id: 'q-exit', 'aria-label': 'Çık', title: 'Çık', onclick: onBack }, UI.icon('back', 20)),
      h('div', { 'class': 'qprog' }, h('div', { 'class': 'bar' }, h('i', { style: { width: Math.round(frac * 100) + '%' } })), h('span', {}, text)),
      score);
  }
  function scopeChips(spec, value, onChange) {
    return UI.multi(spec.scopes.map(function (s) { return { v: s.v, label: s.label, cls: s.cls }; }), value, onChange, { label: spec.scopeLabel });
  }
  function scopeOf(spec, id) { for (var i = 0; i < spec.scopes.length; i++) if (spec.scopes[i].ids.indexOf(id) >= 0) return spec.scopes[i].v; return null; }
  function typing() { var t = document.activeElement ? document.activeElement.tagName : ''; return t === 'INPUT' || t === 'TEXTAREA'; }

  /* cevaba yaklaşırken komşular ve arazi görünür kalsın: tüm ülke kadrajının en çok şu kadar katı */
  function near(map, spec) { return map.fitK * (spec.zoom || 4); }

  /* adımlı ipucu: haritada bağlamı gösterir, cevabı vermez */
  function hinter(steps, map, sheet, asking, body, spec) {
    if (!steps || !steps.length) return null;
    var hb = UI.hintBox(steps, { onStep: function (st, i, replay) {
      if (!asking()) return;
      if (!replay) sheet.snap('fit', { max: 0.6 });
      if (st.ids && st.ids.length) { map().clearHighlight('hl-ctx'); map().highlight(st.ids, 'hl-ctx'); map().fitTo(st.ids, { pad: 52, maxK: near(map(), spec()) }); }
      if (!replay) setTimeout(function () { if (asking()) hb.reveal(body); }, 340);
    } });
    return hb;
  }

  /* ================================================================================================
   * PRATİK
   * ================================================================================================ */
  function drill(root, app) {
    var spec = Play.spec(app.region.id), L = app.layout(root, { w: 'menu' }), sheet = L.sheet, P = head(L), top = P.top, body = P.body;
    var st = prefs(spec.rid, 'pr', { count: 20, colors: true, scope: [] });
    st.scope = (st.scope || []).filter(function (v) { return spec.scopes.some(function (s) { return s.v === v; }); });
    if ([10, 20, 50, 0].indexOf(+st.count) < 0) st.count = 20;
    var sess = null, cfg = null, q = null, phase = 'setup', hb = null, optBtns = [], chips = null, el = {};

    var map = makeMap(spec, L, {
      tip: function (id) { return phase === 'setup' || phase === 'summary' ? spec.name(id) : null; },
      onClick: onTap
    });
    map.cfg.lock('labels', 'Soru sırasında adlar kapalıdır.');
    map.cfg.colors({
      options: [{ v: 'on', label: 'Bölge renkleri' }, { v: 'off', label: 'Renksiz' }], value: st.colors ? 'on' : 'off', def: 'on',
      onChange: function (v) { st.colors = v === 'on'; Store.save(); if (phase === 'asking' || phase === 'setup') paint(); }
    });

    function inScope(id) { return !st.scope.length || st.scope.indexOf(scopeOf(spec, id)) >= 0; }
    function paint() {
      var tinted = phase === 'setup' || (st.colors && !(q && q.plain));
      map.setMesh(Object.assign({ 'in': true, co: true }, spec.mesh || {}, { rg: tinted }));
      map.setFill(function (id) { return phase === 'setup' && !inScope(id) ? 'qd' : tinted ? spec.fill(id) : 'qn'; });
    }
    function clearMap() { map.clearHighlight(); map.clearOverlays(); map.setHint(null); map.setLocatorTarget(null); map.setLabels(null); }

    /* ---------- başlangıç: konu kutuları + ayarlar ---------- */
    function setup(quiet) {
      phase = 'setup'; q = null; sess = null; hb = null; el = {};
      U.clear(top); U.clear(body); L.foot(null); L.bar(null); L.size('menu'); U.toPanel(null);
      clearMap(); map.setGroups([]); paint(); map.fitAll(false);
      if (!quiet) sheet.snap('full', { instant: sheet.first });
      var today = SRS.today(), days = SRS.streak();
      top.appendChild(title('Pratik', today ? 'Bugün ' + today + ' soru' + (days > 1 ? ', ' + days + ' gündür üst üste' : '') : null));

      var weakN = spec.cats.reduce(function (n, c) { return n + c.kinds.reduce(function (m, k) { return m + spec.keys(k, []).filter(function (x) { var r = SRS.rec(x); return r && r.b <= 2 && r.n > r.ok; }).length; }, 0); }, 0);
      var list = spec.presets.slice();
      if (weakN) list.splice(list[0].main ? 1 : 0, 0, { id: 'zayif', title: 'Yanlışların', sub: weakN + ' soru: bilemediklerin ve henüz oturmayanlar', weak: true });
      body.appendChild(h('div', { 'class': 'presets' }, list.map(function (p) {
        /* konunun ülke sayfasındaki resmi: aynı konu her yerde aynı resimle tanınır */
        var sec = p.photo ? p : app.region.sections.filter(function (x) { return x.drill === p.id; })[0];
        return h('button', { type: 'button', 'class': 'preset' + (p.main ? ' preset-main' : p.weak ? ' preset-weak' : ''), 'data-preset': p.id, onclick: function () { startPreset(p); } },
          sec && !p.main ? h('span', { 'class': 'pr-pic' }, g.TopicPicture(app.region, sec, { ratio: 1.45, w: 160 })) : null,
          h('span', { 'class': 'pt' }, h('b', {}, p.title), h('small', {}, p.sub)));
      })));

      chips = scopeChips(spec, st.scope, function (v) { st.scope = v; Store.save(); paint(); });
      body.appendChild(h('div', { 'class': 'duo', id: 'pr-settings' },
        field(spec.scopeLabel, chips, h('p', { 'class': 'micro' }, 'Haritada dokunarak da seçebilirsin. Seçmezsen hepsinden sorulur.')),
        field('Soru sayısı', UI.seg([{ v: '10', label: '10' }, { v: '20', label: '20' }, { v: '50', label: '50' }, { v: '0', label: 'Sınırsız' }], String(st.count), function (v) { st.count = +v; Store.save(); }, { label: 'Soru sayısı' }),
          h('p', { 'class': 'micro' }, 'Yanlış bildiğin soru birkaç soru sonra yeniden gelir; doğru bildiklerin giderek seyrekleşir.'))));
    }

    /* ---------- oturum ---------- */
    function startPreset(p) {
      var all = spec.cats.reduce(function (a, c) { return a.concat(c.kinds); }, []);
      start({ kinds: p.weak || !p.kinds ? all : p.kinds, weak: !!p.weak, scope: p.scope || st.scope.slice(), count: st.count, preset: p });
    }
    function start(c) {
      cfg = c; sess = new Session(spec, c);
      if (sess.empty) { UI.toast(c.weak ? 'Henüz yanlışın yok.' : 'Bu bölgelerde soru yok; başka bölge seç.', 'bad'); if (phase !== 'setup') setup(); return; }
      next();
    }
    function next() { q = sess.next(); if (q) ask(); else finishAll(); }

    /* Soru haritada cevaplanıyorsa geniş ekranda cevap haritanın altındaki şeritte açılır, sorunun kendisi kartta kalır;
       telefonda ve şıklı sorularda cevap panelin içindedir. */
    function onMap() { return q.mode === 'map' && app.mode === 'wide'; }
    /* harita sorusu telefonda panelin sabit başındadır: panel inikken de görünür */
    function promptTo() { if (q.mode === 'map' && app.mode === 'sheet') top.appendChild(el.prompt); else body.insertBefore(el.prompt, body.firstChild); }

    function ask() {
      phase = 'asking'; optBtns = []; el = {};
      var isMap = q.mode === 'map', total = sess.total;
      U.clear(top); U.clear(body); U.toPanel(null);
      top.appendChild(qhead(exit, total ? sess.idx / total : 0.06, total ? (sess.idx + 1) + ' / ' + total : (sess.idx + 1) + '. soru',
        h('div', { 'class': 'qscore', title: 'Art arda doğru' }, 'Seri ', h('b', {}, sess.run))));
      el.prompt = h('div', { 'class': 'qprompt' + (isMap ? ' pr-sm' : ''), 'aria-live': 'polite' },
        h('div', { 'class': 'qtitle' }, q.ask, q.retry ? h('span', { 'class': 'pill pill-retry' }, 'tekrar') : null), q.el ? q.el() : null);
      promptTo();

      hb = hinter(q.hints, function () { return map; }, sheet, function () { return phase === 'asking'; }, body, function () { return spec; });
      if (!isMap) {
        body.appendChild(h('div', { 'class': 'answer' }, h('div', { 'class': 'opts' + (q.options.length === 2 ? ' opts-pair' : q.options.length === 3 && q.options.every(function (o) { return !o.el && o.label.length < 9; }) ? ' opts-3' : '') }, q.options.map(function (o, i) {
          var b = h('button', { type: 'button', 'class': 'opt' + (o.el ? ' opt-spec-b' : ''), 'data-id': o.id, onclick: function () { done(String(o.id) === String(q.correct) ? 'ok' : 'bad', { chosen: o }); } },
            h('kbd', {}, i + 1), o.cls ? h('i', { 'class': 'sw ' + o.cls }) : null, o.el ? o.el() : h('span', { 'class': 'opt-l' }, o.label, o.sub ? h('small', {}, o.sub) : null));
          optBtns.push(b); return b;
        }))));
      }
      if (hb) body.appendChild(hb.box);
      L.foot([hb ? hb.bar : null, h('button', { type: 'button', 'class': 'btn btn-ghost', id: 'q-skip', onclick: function () { done('skip', {}); } }, 'Bilmiyorum')]);
      L.size(!isMap ? 'mc' : U.$('.prompt-vis', el.prompt) ? 'photo' : 'sign');
      L.bar(null);

      /* önce panel boyu (haritanın görünür alanı buna göre), sonra harita */
      sheet.snap(isMap ? 'peek' : 'fit', { max: q.focus && q.focus.length ? 0.62 : 1 });
      clearMap(); paint();
      if (q.focus && q.focus.length) { map.highlight(q.focus, 'hl-q'); map.setLocatorTarget(q.focus[0]); map.focusOn(q.focus, { minPx: 60, ctx: 3.2 }); }
      else map.fitAll(true);
      if (isMap) map.setHint('Haritada yerine dokun');
    }

    function onTap(hit) {
      var id = spec.tap ? spec.tap(map, hit) : hit.id;
      if (phase === 'setup') {
        var s = id && scopeOf(spec, id);
        if (!s) return;
        var i = st.scope.indexOf(s);
        if (i >= 0) st.scope.splice(i, 1); else st.scope.push(s);
        Store.save(); chips.setAll(st.scope); paint();
        return;
      }
      if (phase !== 'asking' || !q || q.mode !== 'map') return;
      if (!id) { UI.toast('Haritadaki bir ' + spec.unit + ' üzerine dokun.'); return; }
      done(q.accept.indexOf(id) >= 0 ? 'ok' : 'bad', { tapped: id });
    }

    /* ---------- cevap ---------- */
    function done(res, x) {
      if (phase !== 'asking') return;
      phase = 'revealed';
      var hints = hb ? hb.count : 0;
      if (hb) hb.lock();
      sess.record(q, res, { hints: hints });
      optBtns.forEach(function (b, i) {
        var o = q.options[i];
        b.disabled = true;
        if (String(o.id) === String(q.correct)) b.classList.add('ok'); else if (x.chosen === o) b.classList.add('bad');
        if (o.el && o.label) b.appendChild(h('small', { 'class': 'opt-name' }, o.label));
      });
      var show = q.show && q.show.length ? q.show : q.accept, fit = show.slice(), lbl = show.length <= 7 ? show.slice() : [q.primary || show[0]];
      map.clearHighlight(); map.clearOverlays(); map.setHint(null);
      map.setMesh(Object.assign({ 'in': true, co: true }, spec.mesh || {}, { rg: false }));
      map.setFill(function () { return 'qn'; });
      map.highlight(show, 'hl-ok');
      if (x.tapped && res === 'bad') { map.highlight([x.tapped], 'hl-bad'); fit.push(x.tapped); lbl.push(x.tapped); }
      map.setLabels(function (id) { return lbl.indexOf(id) >= 0 ? spec.short(id) : null; }, { size: 12, fit: 1.6 });
      map.forceLabels(lbl);
      map.setLocatorTarget(show[0]);

      var given = x.tapped ? spec.tapInfo(x.tapped) : x.chosen ? x.chosen.label : null;
      el.box = h('div', { 'class': 'fb-box' },
        h('div', { 'class': 'fb-title' }, res === 'skip' ? null : UI.icon(res === 'ok' ? 'check' : 'x', 20), res === 'ok' ? 'Doğru' : res === 'skip' ? 'Cevap' : 'Yanlış'),
        h('p', { 'class': 'fb-ans' }, h('b', {}, q.answer)),
        res === 'bad' && given ? h('p', { 'class': 'fb-given' }, 'Senin cevabın: ' + given) : null,
        x.tapped && q.near && q.near.indexOf(x.tapped) >= 0 ? h('p', { 'class': 'fb-given' }, q.nearText) : null,
        q.note ? h('p', { 'class': 'fb-note' }, q.note) : null,
        res === 'ok' && hints > 0 ? h('p', { 'class': 'micro' }, 'İpucuyla bildin; soru birazdan ipucusuz yine gelecek.') : null);
      el.res = res;
      el.card = spec.card(q, { onSelect: openMap });
      el.next = btn('btn-primary', 'q-next', null, sess.done ? 'Sonucu gör' : 'Sonraki soru', next);
      el.next.appendChild(UI.icon('arrow', 18));
      reveal();
      map.fitTo(fit, { pad: 56, maxK: near(map, spec) });
      el.next.focus({ preventScroll: true });
    }
    /* cevabın yerleşimi (ekran biçimi değişirse yeniden kurulur) */
    function reveal() {
      var wide = onMap(), shop = q.mode === 'map' ? U.$('.shop-sign', el.prompt) : null, photo = el.card && el.card.classList.contains('pc');
      if (el.fb && el.fb.parentNode) el.fb.parentNode.removeChild(el.fb);
      if (el.prompt.parentNode && q.mode === 'map') el.prompt.parentNode.removeChild(el.prompt);
      if (shop) shop.classList.add('is-done');                      // numarada kod işaretlenir, cevabın yanında kalır
      if (wide) {
        /* sorunun kendisi kartta kalır: fotoğrafta işaretler ve açıklama açılır, levhanın altına yer bilgisi gelir */
        el.fb = h('div', { 'class': 'feedback' }, photo ? h('div', { 'class': 'qprompt' }, h('div', { 'class': 'qtitle' }, q.title || q.ask), h('div', { 'class': 'prompt-vis' }, el.card))
          : [el.prompt, el.card ? h('div', { 'class': 'compact' }, el.card) : null]);
        body.insertBefore(el.fb, body.firstChild);
        L.foot([]);
        L.bar(h('div', { 'class': 'mb-card fb-' + el.res }, el.box, el.next));
        U.toPanel(null);
        return;
      }
      el.fb = h('div', { 'class': 'feedback fb-' + el.res }, shop, el.box, el.card ? h('div', { 'class': 'compact' }, el.card) : null);
      body.appendChild(el.fb);
      L.bar(null); L.foot([el.next]);
      sheet.snap('fit', { max: 0.62 });
      U.toPanel(el.fb, true);
    }
    function openMap(id) { app.launch = { select: id }; app.go('kesfet'); }
    /* ekran biçimi değişti (pencere küçüldü, telefon döndü): soru ve cevap yeni düzene taşınır */
    function onMode() {
      if (phase === 'asking') { promptTo(); sheet.reflow(); }
      else if (phase === 'revealed') reveal();
    }
    g.addEventListener('vnmode', onMode);

    /* ---------- özet ---------- */
    function exit() {
      if (!sess || !sess.log.length) { setup(); return; }
      UI.modal({ title: 'Pratik bitsin mi?', body: h('p', {}, sess.log.length + ' soru cevapladın, ilerlemen kayıtlı.'),
        actions: [{ label: 'Devam et', value: false }, { label: 'Bitir', primary: true, value: true }] }).then(function (v) { if (v) finishAll(); });
    }
    function finishAll() {
      phase = 'summary';
      var log = sess.log, n = log.length, secs = (Date.now() - sess.t0) / 1000, clean = sess.clean, cats = {}, res = {}, seen = {};
      if (n) {
        var ss = Store.data.sessions = Store.data.sessions || [];
        ss.push({ t: Date.now(), n: n, ok: clean, h: sess.hinted, secs: Math.round(secs), src: spec.rid });
        if (ss.length > 60) ss.shift();
        Store.data.stats.bestRun = Math.max(Store.data.stats.bestRun || 0, sess.bestRun);
        Store.flush();
      }
      U.clear(top); U.clear(body); U.toPanel(null); L.bar(null); L.size('stat'); clearMap();
      log.forEach(function (l) { l.ids.forEach(function (id) { res[id] = res[id] === 'bad' || l.res !== 'ok' ? 'bad' : 'ok'; }); });
      map.setMesh(Object.assign({ 'in': true, co: true }, spec.mesh || {}, { rg: false }));
      map.setFill(function (id) { return res[id] ? 's' + res[id] : 'qn'; });
      spec.cats.forEach(function (c) {
        var ls = log.filter(function (l) { return c.kinds.indexOf(l.kind) >= 0; });
        if (ls.length) cats[c.label] = [ls.filter(function (l) { return l.res === 'ok' && !l.hints; }).length, ls.length];
      });
      var missed = log.filter(function (l) { if (l.res === 'ok' && !l.hints) return false; if (seen[l.key]) return false; seen[l.key] = 1; return true; });

      top.appendChild(title('Sonuç'));
      body.appendChild(h('div', { 'class': 'sum-head' }, UI.ring(n ? clean / n : 0, 104, 'Doğruluk'),
        h('div', { 'class': 'sum-stats' },
          h('div', {}, h('b', {}, clean + ' / ' + n), h('small', {}, 'doğru')),
          sess.hinted ? h('div', {}, h('b', {}, sess.hinted), h('small', {}, 'ipucuyla')) : null,
          h('div', {}, h('b', {}, sess.bestRun), h('small', {}, 'en uzun seri')),
          h('div', {}, h('b', {}, U.fmtTime(secs)), h('small', {}, 'süre')))));
      if (Object.keys(cats).length > 1) {
        body.appendChild(UI.sec('Konulara göre', h('div', { 'class': 'bars' }, Object.keys(cats).map(function (k) {
          var c = cats[k];
          return h('div', { 'class': 'barrow' }, h('span', {}, k), h('div', { 'class': 'bar' }, h('i', { style: { width: Math.round(c[0] / c[1] * 100) + '%' } })), h('b', {}, c[0] + ' / ' + c[1]));
        }))));
      }
      if (missed.length) {
        body.appendChild(UI.sec('Bilemediklerin', h('ul', { 'class': 'missed' }, missed.map(function (l) {
          return h('li', {}, h('span', { 'class': 'm-q' }, l.q.mini ? l.q.mini() : l.q.ask), h('b', {}, l.q.place || l.q.answer));
        }))));
      } else if (n) body.appendChild(h('p', { 'class': 'lead' }, 'Hepsini bildin. Bu sorular bundan sonra daha seyrek gelecek.'));
      var again = missed.length ? btn('btn-primary', 'sum-retry', 'refresh', 'Yanlışları tekrarla', function () { start({ keys: missed.map(function (l) { return l.key; }), preset: cfg.preset }); }) : null;
      L.foot([again, btn(again ? '' : 'btn-primary', 'sum-new', null, again ? 'Yeni pratik' : 'Yeniden başla', function () { if (again || !cfg.preset) setup(); else startPreset(cfg.preset); })]);
      sheet.snap('half');
      map.fitAll(true);
    }

    function onKey(e) {
      if (e.ctrlKey || e.metaKey || e.altKey || typing()) return;
      if (phase === 'asking' && hb && /^h$/i.test(e.key)) { e.preventDefault(); hb.press(); }
      else if (phase === 'asking' && q.mode === 'mc' && /^[1-9]$/.test(e.key) && optBtns[+e.key - 1]) { e.preventDefault(); optBtns[+e.key - 1].click(); }
      else if (phase === 'revealed' && (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight')) {
        var nb = document.getElementById('q-next');
        if (nb && document.activeElement !== nb && !(document.activeElement && document.activeElement.tagName === 'A')) { e.preventDefault(); nb.click(); }
      }
    }
    document.addEventListener('keydown', onKey);

    /* başka ekrandan gelen istek: { preset } | { keys } | { filterUnit } */
    var go = app.launch; app.launch = null;
    var pre = go && go.preset && (go.preset === 'zayif' ? { id: 'zayif', weak: true } : spec.presets.filter(function (p) { return p.id === go.preset; })[0]);
    if (go && go.filterUnit) go = { keys: U.shuffle(spec.unitKeys(go.filterUnit)).slice(0, 12) };
    if (pre) { setup(true); startPreset(pre); }
    else if (go && go.keys && go.keys.length) { setup(true); start({ keys: go.keys }); }
    else setup();
    return { destroy: function () { document.removeEventListener('keydown', onKey); g.removeEventListener('vnmode', onMode); map.destroy(); } };
  }

  /* ================================================================================================
   * OYUN TURU (Simülasyon ve Günün turu): ipucu → iğne → puan
   * o: { total, diff(), round(i) → { spec, id, clue }, onQuit(), onEnd(oyun), country (ülke adını göster) }
   * ================================================================================================ */
  function scoreOf(km, inside, scale) { return inside ? 5000 : Math.round(4500 * Math.exp(-km / (scale || 400))); }
  Play.scoreOf = scoreOf;

  /* cevabın adı: tek yer, birkaç yer ya da çok yerli bir ipucu */
  function ansText(r) {
    var a = r.accept, sp = r.spec;
    return a.length > 4 ? r.clue.title || a.length + ' ' + sp.unit : a.length > 1 ? a.map(sp.name).join(', ') : sp.name(r.best);
  }

  function Game(app, L, top, body, o) {
    var self = this, sheet = L.sheet, game = null, rd = null, phase = 'idle', map = null, mapSpec = null, hb = null, el = {};
    this.phase = function () { return phase; };
    this.map = function (spec) {
      if (map && mapSpec === spec) return map;
      if (map) map.destroy();
      mapSpec = spec;
      map = makeMap(spec, L, { maxK: Math.min(16, spec.maxK || 16), tip: function () { return null; }, onClick: onTap });
      map.cfg.lock('labels', 'Zorluk ayarına göre açılır.');
      map.cfg.lock('color', 'Zorluk ayarına göre açılır.');
      return map;
    };
    this.wipe = function () { if (map) { map.clearHighlight(); map.clearOverlays(); map.setHint(null); map.setLocatorTarget(null); map.setLabels(null); map.setGroups([]); } };
    /* zorluk: kolay = renk + ad · orta = sınırlar · zor = yalnız kıyı */
    this.look = function (d) {
      var s = mapSpec, tinted = d === 'easy';
      map.setMesh(Object.assign({ co: true }, spec0(s), { 'in': d !== 'hard', rg: tinted, mc: d !== 'hard' && !!(s.mesh && s.mesh.mc) }));
      map.setFill(function (id) { return tinted ? s.fill(id) : 'qn'; });
      map.setLabels(tinted ? s.short : null, { size: 10.5, fit: 1.7 });
    };
    function spec0(s) { return s.mesh || {}; }

    this.start = function () { game = { rounds: [], score: 0, t0: Date.now() }; nextRound(); };
    this.game = function () { return game; };
    this.stop = function () { phase = 'idle'; L.bar(null); };
    function wide() { return app.mode === 'wide'; }

    function nextRound() {
      if (game.rounds.length >= o.total) { phase = 'final'; L.bar(null); L.size('stat'); o.onEnd(game); return; }
      rd = o.round(game.rounds.length, game);
      rd.accept = rd.clue.accept && rd.clue.accept.length ? rd.clue.accept : [rd.id];
      phase = 'guessing'; rd.pt = null; el = {};
      var spec = rd.spec;
      U.clear(top); U.clear(body); U.toPanel(null);
      top.appendChild(qhead(quit, game.rounds.length / o.total, 'Tur ' + (game.rounds.length + 1) + ' / ' + o.total, h('div', { 'class': 'qscore sim-score' }, h('b', {}, U.fmtInt(game.score)), ' puan')));
      if (o.country) top.appendChild(h('div', { 'class': 'rd-co' }, h('i', { 'class': 'rbadge tone-' + g.Regions.byId[spec.rid].tone }, g.Regions.byId[spec.rid].code), h('b', {}, g.Regions.byId[spec.rid].name)));
      el.clue = h('div', { 'class': 'clue', role: 'group', 'aria-label': 'İpucu' }, h('div', { 'class': 'qtitle' }, rd.clue.ask || 'Burası nerede?'), rd.clue.el);
      hb = hinter(rd.clue.hints, function () { return map; }, sheet, function () { return phase === 'guessing'; }, body, function () { return spec; });
      el.tip = h('p', { 'class': 'micro', id: 'sim-hint' }, 'Haritaya dokunup iğneyi bırak. Yerini değiştirmek için yeniden dokun.');
      if (!wide()) body.appendChild(el.tip);
      if (hb) body.appendChild(hb.box);
      el.go = btn('btn-primary', 'sim-guess', 'pin', 'Tahmin et', submit);
      el.go.disabled = true;
      place();
      L.size(U.$('.prompt-vis', el.clue) ? 'photo' : 'sign');
      sheet.snap('peek');
      self.map(spec); self.wipe(); self.look(o.diff());
      map.fitAll(!!game.rounds.length && !o.country);
      map.setHint('İğneyi bırakmak için dokun');
      if (o.onRound) o.onRound(rd);
    }
    /* geniş ekranda ipucu kartta, "Tahmin et" haritanın altında durur; telefonda ikisi de panelde */
    function place() {
      var w = wide();
      if (app.mode === 'sheet') top.appendChild(el.clue); else body.insertBefore(el.clue, body.firstChild);
      L.foot([hb ? hb.bar : null, w ? null : el.go]);
      L.bar(w ? el.go : null);
    }

    function onTap(hit) {
      if (phase !== 'guessing') return;
      rd.pt = { x: hit.x, y: hit.y };
      map.clearOverlays('guess');
      map.addPin(hit.x, hit.y, 'guess');
      map.setHint(null);
      el.go.disabled = false; el.go.focus({ preventScroll: true });
    }

    /* sonucu haritaya çiz (oyunda ve sonuç listesinden geri bakarken) */
    this.draw = function (r, anim) {
      var spec = r.spec, G = spec.geo.p;
      self.map(spec); self.wipe();
      map.setMesh(Object.assign({ co: true }, spec.mesh || {}, { 'in': true, rg: false }));
      map.setFill(function () { return 'qn'; });
      map.highlight(r.accept, 'hl-ok');
      var show = r.accept.slice(0, 7);
      if (r.guessed && r.accept.indexOf(r.guessed) < 0) { map.highlight([r.guessed], 'hl-bad'); show.push(r.guessed); }
      map.setLabels(function (id) { return show.indexOf(id) >= 0 ? spec.short(id) : null; }, { size: 12, fit: 1.6, dy: -17 });
      map.forceLabels(show);
      map.addMarker(G[r.best].lp[0], G[r.best].lp[1], 'target');
      map.addPin(r.pt.x, r.pt.y, 'guess');
      if (!r.ok) map.addLine(r.pt, r.edge, 'ln-miss');
      map.setLocatorTarget(r.best);
      var bb = spec.geom.bboxOf(r.accept.length > 4 ? [r.best] : r.accept);
      map.fitTo([Math.min(bb[0], r.pt.x), Math.min(bb[1], r.pt.y), Math.max(bb[2], r.pt.x), Math.max(bb[3], r.pt.y)], { pad: 64, padX: 78, maxK: near(map, spec), anim: anim });
    };

    function submit() {
      if (phase !== 'guessing' || !rd.pt) return;
      phase = 'revealed';
      var spec = rd.spec, best = null, prev = game.score;
      rd.guessed = spec.tap ? spec.tap(map, { id: spec.geom.featureAt(rd.pt.x, rd.pt.y), x: rd.pt.x, y: rd.pt.y }) : spec.geom.featureAt(rd.pt.x, rd.pt.y);
      rd.accept.forEach(function (id) {
        var d = spec.geom.distToFeature(rd.pt.x, rd.pt.y, id);
        if (id === rd.guessed) d = { km: 0, inside: true, x: rd.pt.x, y: rd.pt.y };
        if (!best || d.km < best.d.km) best = { id: id, d: d };
      });
      rd.best = best.id; rd.ok = best.d.inside; rd.km = rd.ok ? 0 : best.d.km; rd.edge = { x: best.d.x, y: best.d.y };
      rd.score = scoreOf(rd.km, rd.ok, spec.kmScale);
      rd.hints = hb ? hb.count : 0;
      if (hb) hb.lock();
      game.score += rd.score; game.rounds.push(rd);
      if (rd.clue.key) SRS.answer(rd.clue.key, rd.ok, rd.ok && rd.hints > 0);

      el.pts = h('div', { 'class': 'sim-pts' }, '+' + U.fmtInt(rd.score));
      el.box = h('div', { 'class': 'fb-box' },
        h('div', { 'class': 'sim-res' }, el.pts, h('div', { 'class': 'sim-km' }, rd.ok ? 'Tam yerinde' : U.fmtKm(rd.km) + ' uzakta')),
        h('p', { 'class': 'fb-ans' }, h('b', {}, ansText(rd))),
        rd.guessed && !rd.ok ? h('p', { 'class': 'fb-given' }, 'İğnen: ' + spec.tapInfo(rd.guessed)) : null,
        rd.clue.meaning ? h('p', { 'class': 'fb-note' }, rd.clue.meaning) : null);
      el.card = rd.accept.length === 1 ? spec.card(rd.best, { onSelect: function (id) { app.launch = { select: id }; app.go('kesfet', spec.rid); } }) : null;
      el.next = btn('btn-primary', 'sim-next', null, game.rounds.length >= o.total ? 'Sonucu gör' : 'Sonraki tur', nextRound);
      el.next.appendChild(UI.icon('arrow', 18));
      reveal();
      UI.countUp(el.pts, 0, rd.score, 650, function (v) { return '+' + U.fmtInt(v); });
      var sc = U.$('.sim-score b', top); if (sc) UI.countUp(sc, prev, game.score, 650);
      self.draw(rd);                               // kart ve şerit yerleştikten sonra: görünür alana sığdırılır
      el.next.focus({ preventScroll: true });
    }
    /* sonucun yerleşimi: geniş ekranda haritanın altında, telefonda panelde */
    function reveal() {
      var w = wide(), shop = U.$('.shop-sign', el.clue), cls = 'fb-' + (rd.ok ? 'ok' : 'bad');
      if (el.fb && el.fb.parentNode) el.fb.parentNode.removeChild(el.fb);
      if (el.clue.parentNode) el.clue.parentNode.removeChild(el.clue);
      if (shop) shop.classList.add('is-done');
      el.tip.hidden = true;
      el.fb = h('div', { 'class': 'feedback' + (w ? '' : ' ' + cls), id: 'sim-fb' }, w ? el.clue : [shop, el.box], el.card ? h('div', { 'class': 'compact' }, el.card) : null);
      body.insertBefore(el.fb, body.firstChild);
      L.foot(w ? [] : [el.next]);
      L.bar(w ? h('div', { 'class': 'mb-card ' + cls }, el.box, el.next) : null);
      if (w) U.toPanel(null); else { sheet.snap('fit', { max: 0.62 }); U.toPanel(el.fb, true); }
    }
    function onMode() { if (phase === 'guessing') { place(); sheet.reflow(); } else if (phase === 'revealed') reveal(); }
    g.addEventListener('vnmode', onMode);

    function quit() {
      if (!game.rounds.length) { phase = 'idle'; o.onQuit(null); return; }
      UI.modal({ title: 'Oyundan çıkılsın mı?', body: h('p', {}, o.quitText || 'Şu ana kadar ' + U.fmtInt(game.score) + ' puan topladın.'),
        actions: [{ label: 'Devam et', value: false }, { label: 'Çık', primary: true, value: true }] }).then(function (v) { if (v) { phase = 'idle'; L.bar(null); L.size('stat'); o.onQuit(game); } });
    }
    function onKey(e) {
      if (e.ctrlKey || e.metaKey || e.altKey || typing()) return;
      if (phase === 'guessing' && hb && /^h$/i.test(e.key)) { e.preventDefault(); hb.press(); return; }
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var tag = document.activeElement ? document.activeElement.tagName : '';
      if (tag === 'BUTTON' || tag === 'A') return;
      if (phase === 'guessing' && rd.pt) { e.preventDefault(); submit(); } else if (phase === 'revealed') { e.preventDefault(); nextRound(); }
    }
    document.addEventListener('keydown', onKey);
    this.destroy = function () { document.removeEventListener('keydown', onKey); g.removeEventListener('vnmode', onMode); if (map) map.destroy(); map = null; };
  }
  Play.Game = Game;

  /* tur listesi (oyun sonu): satıra dokununca o turun haritası açılır */
  function roundList(game, gm, sheet, o) {
    var rows = game.rounds.map(function (r, i) {
      var reg = g.Regions.byId[r.spec.rid];
      var b = h('button', { type: 'button', 'class': 'rd-row' + (r.ok ? ' ok' : ''), onclick: function () {
        rows.forEach(function (x) { x.classList.toggle('on', x === b); });
        if (sheet.enabled) sheet.snap('half'); gm.draw(r);
      } }, o && o.country ? h('i', { 'class': 'rbadge tone-' + reg.tone }, reg.code) : h('i', { 'class': 'rd-n' }, i + 1),
        h('span', { 'class': 'pt' }, h('b', {}, ansText(r)),
          h('small', {}, r.ok ? 'tam yerinde' : U.fmtKm(r.km) + ' uzakta')),
        h('span', { 'class': 'rpts' }, U.fmtInt(r.score)));
      return b;
    });
    return h('div', { 'class': 'rd-list' }, rows);
  }
  Play.roundList = roundList;

  /* ================================================================================================
   * SİMÜLASYON
   * ================================================================================================ */
  var DIFF = {
    easy: 'Sınırlar, bölge renkleri ve adlar açık.', mid: 'Yalnızca sınırlar görünür.', hard: 'Sınırlar da kapalı, yalnızca kıyı çizgisi kalır.'
  };
  function sim(root, app) {
    var spec = Play.spec(app.region.id), L = app.layout(root, { w: 'menu' }), sheet = L.sheet, P = head(L), top = P.top, body = P.body, store = spec.store();
    var st = prefs(spec.rid, 'sim', { rounds: 5, diff: 'mid', types: [], scope: [] }), used = {};
    st.types = (st.types || []).filter(function (t) { return spec.types.some(function (x) { return x.v === t; }); });
    if (!st.types.length) st.types = spec.types.map(function (t) { return t.v; });
    st.scope = (st.scope || []).filter(function (v) { return spec.scopes.some(function (s) { return s.v === v; }); });
    if (!DIFF[st.diff]) st.diff = 'mid';

    function pickRound() {
      var inScope = function (id) { return !st.scope.length || st.scope.indexOf(scopeOf(spec, id)) >= 0; };
      var order = U.shuffle(st.types), pool = [], type = null, i;
      for (i = 0; i < order.length && !pool.length; i++) { type = order[i]; pool = spec.ids.filter(function (id) { return !used[id] && inScope(id) && spec.hasClue(type, id); }); }
      if (!pool.length) { used = {}; type = order[0]; pool = spec.ids.filter(function (id) { return inScope(id) && spec.hasClue(type, id); }); }
      if (!pool.length) pool = spec.ids.filter(function (id) { return spec.hasClue(type, id); });
      var id = U.weighted(pool, function (x) { return 1 + 2.5 * (1 - SRS.mean(spec.unitKeys(x))); });
      var clue = spec.clue(type, id);
      (clue.accept || [id]).forEach(function (x) { used[x] = 1; });
      return { spec: spec, id: id, clue: clue };
    }
    var gm = new Game(app, L, top, body, { get total() { return st.rounds; }, diff: function () { return st.diff; }, round: pickRound, onQuit: function (game) { if (game) final(game); else setup(); }, onEnd: final });
    gm.map(spec);

    function setup() {
      gm.stop();
      U.clear(top); U.clear(body); L.size('menu'); U.toPanel(null);
      gm.wipe();
      top.appendChild(title('Simülasyon', store.best ? 'En iyi puanın ' + U.fmtInt(store.best) : null));
      body.appendChild(h('p', { 'class': 'lead' }, 'Bir ipucu görürsün, yerini haritada tahmin edersin. Doğru ' + spec.unit + ' 5.000 puan; uzaklaştıkça puan düşer.'));
      var note = h('p', { 'class': 'micro' }, DIFF[st.diff]);
      body.appendChild(h('div', { 'class': 'duo' },
        field('Zorluk', UI.seg([{ v: 'easy', label: 'Kolay' }, { v: 'mid', label: 'Orta' }, { v: 'hard', label: 'Zor' }], st.diff, function (v) { st.diff = v; Store.save(); note.textContent = DIFF[v]; gm.look(v); }, { label: 'Zorluk' }), note),
        field('Tur sayısı', UI.seg([{ v: '5', label: '5 tur' }, { v: '10', label: '10 tur' }], String(st.rounds), function (v) { st.rounds = +v; Store.save(); }, { label: 'Tur sayısı' })),
        spec.types.length > 1 ? field('İpucu türü', UI.multi(spec.types, st.types, function (v) { st.types = v; Store.save(); }, { min: 1, label: 'İpucu türü' })) : null,
        field(spec.scopeLabel, scopeChips(spec, st.scope, function (v) { st.scope = v; Store.save(); }), h('p', { 'class': 'micro' }, 'Seçmezsen hepsinden gelir.'))));
      var hist = (store.history || []).slice(-4).reverse();
      if (hist.length) {
        body.appendChild(UI.sec('Son oyunların', h('ul', { 'class': 'plain-list hist' }, hist.map(function (x) {
          return h('li', {}, h('b', {}, U.fmtInt(x.score)), h('span', {}, x.ok + ' / ' + x.rounds + ' doğru'), h('span', {}, new Date(x.t).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' })));
        }))));
      }
      L.foot([btn('btn-primary btn-block', 'sim-start', 'pin', 'Başla', play)]);
      sheet.snap('full', { instant: sheet.first });
      gm.look(st.diff);
      gm.map(spec).fitAll(false);
    }
    function play() { used = {}; gm.start(); }

    function final(game) {
      var n = game.rounds.length, ok = game.rounds.filter(function (r) { return r.ok; }).length, max = n * 5000, isBest = game.score > store.best;
      var kms = game.rounds.reduce(function (a, r) { return a + r.km; }, 0) / Math.max(1, n);
      store.games++; store.best = Math.max(store.best, game.score);
      store.history.push({ t: Date.now(), score: game.score, rounds: n, ok: ok });
      if (store.history.length > 30) store.history.shift();
      Store.flush();
      U.clear(top); U.clear(body); U.toPanel(null);
      var tot = h('b', {}, U.fmtInt(game.score));
      top.appendChild(title('Sonuç', isBest && store.games > 1 ? 'Yeni en iyi puanın' : null));
      body.appendChild(h('div', { 'class': 'sum-head' }, UI.ring(max ? game.score / max : 0, 104, 'Puan oranı'),
        h('div', { 'class': 'sum-stats' },
          h('div', {}, tot, h('small', {}, U.fmtInt(max) + ' üzerinden')),
          h('div', {}, h('b', {}, ok + ' / ' + n), h('small', {}, 'doğru ' + spec.unit)),
          h('div', {}, h('b', {}, U.fmtKm(kms)), h('small', {}, 'ortalama uzaklık')))));
      UI.countUp(tot, 0, game.score, 680);
      body.appendChild(UI.sec('Turlar', roundList(game, gm, sheet)));
      L.foot([btn('btn-primary', 'sim-again', 'refresh', 'Yeniden oyna', play), btn('', null, null, 'Ayarlar', setup)]);
      sheet.snap('half');
      showAll(game);
    }
    function showAll(game) {
      var map = gm.map(spec);
      gm.wipe();
      map.setMesh(Object.assign({ co: true }, spec.mesh || {}, { 'in': true, rg: false }));
      map.setFill(function () { return 'qn'; });
      game.rounds.forEach(function (r) {
        map.highlight(r.accept, r.ok ? 'hl-ok' : 'hl-bad');
        var lp = spec.geo.p[r.best].lp;
        map.addMarker(lp[0], lp[1], r.ok ? 'target' : 'target miss');
      });
      map.fitAll(true);
    }
    setup();
    return { destroy: function () { gm.destroy(); } };
  }

  /* ================================================================================================
   * İLERLEME
   * ================================================================================================ */
  var LEVELS = [
    { cls: 'm0', label: 'Sorulmadı' }, { cls: 'm1', label: 'Zayıf' }, { cls: 'm2', label: 'Gelişiyor' }, { cls: 'm3', label: 'İyi' }, { cls: 'm4', label: 'Çok iyi' }, { cls: 'm5', label: 'Oturdu' }
  ];
  function levelCls(m) { return m <= 0 ? 'm0' : 'm' + U.clamp(Math.ceil(m * 5), 1, 5); }

  function progress(root, app) {
    var spec = Play.spec(app.region.id), L = app.layout(root), sheet = L.sheet, P = head(L), top = P.top, body = P.body, store = spec.store(), sel = null, lbl = 'name';
    function lvl(id) { return SRS.mean(spec.unitKeys(id)); }
    var map = makeMap(spec, L, {
      tip: function (id) { return spec.name(id) + ', %' + Math.round(lvl(id) * 100); },
      onClick: function (hit) { sel = (spec.tap ? spec.tap(map, hit) : hit.id) || null; map.clearHighlight('hl-sel'); if (sel) map.highlight([sel], 'hl-sel'); paintSel(); if (sel) { L.size('stat'); sheet.ensure('half'); U.toPanel(selBox); } }
    });
    map.setFill(function (id) { return levelCls(lvl(id)); });
    function labels() { map.setLabels(lbl === 'name' ? spec.short : null, { size: 10.5, fit: 1.6 }); }
    labels();
    map.cfg.labels({ options: [{ v: 'name', label: 'Adlar' }, { v: 'none', label: 'Kapalı' }], value: lbl, def: 'name', onChange: function (v) { lbl = v; labels(); } });
    map.cfg.lock('color', 'Ne kadar oturduğunu gösterir.');
    map.cfg.legend(levels);
    function levels(box) { LEVELS.forEach(function (l) { box.appendChild(h('div', { 'class': 'lg-row lg-static' }, h('i', { 'class': 'sw ' + l.cls }), h('span', {}, l.label))); }); return box; }

    var rows = spec.cats.map(function (c) { var ks = c.kinds.reduce(function (a, k) { return a.concat(spec.keys(k, [])); }, []); return { label: c.label, keys: ks, seen: SRS.seenCount(ks), m: SRS.mean(ks) }; });
    var all = rows.reduce(function (a, r) { return a.concat(r.keys); }, []), seen = SRS.seenCount(all), stats = Store.data.stats;
    var selBox = h('div', { 'class': 'sel-box' });
    top.appendChild(title('İlerleme', seen ? U.fmtInt(all.length) + ' sorudan ' + U.fmtInt(seen) + ' tanesini gördün' : null));

    if (!Store.persistent) body.appendChild(h('div', { 'class': 'tipcard tipcard-warn' }, h('div', {}, h('b', {}, 'Depolama kapalı. '), 'Bu tarayıcı kayıt tutmuyor; sekme kapanınca ilerlemen silinir.')));
    if (!seen && !store.games) {
      body.appendChild(UI.empty('Henüz soru çözmedin', 'Pratik yaptıkça harita boyanır: zayıf kaldığın yerler kırmızı, oturanlar yeşil olur.'));
      L.foot([btn('btn-primary btn-block', 'pg-start', 'target', 'Pratiğe başla', function () { app.go('pratik'); })]);
    } else {
      body.appendChild(h('div', { 'class': 'sum-head' }, UI.ring(SRS.mean(all), 104, 'Ne kadar oturdu'),
        h('div', { 'class': 'sum-stats' },
          h('div', {}, h('b', {}, SRS.today()), h('small', {}, 'bugünkü soru')),
          h('div', {}, h('b', {}, SRS.streak()), h('small', {}, 'gün üst üste')),
          stats.answered ? h('div', {}, h('b', {}, U.fmtPct(stats.correct / stats.answered)), h('small', {}, 'doğru oranı')) : null,
          store.best ? h('div', {}, h('b', {}, U.fmtInt(store.best)), h('small', {}, 'simülasyon rekoru')) : null)));
      body.appendChild(selBox); paintSel();
      body.appendChild(UI.sec('Konulara göre', h('div', { 'class': 'bars' }, rows.map(function (r) {
        return h('div', { 'class': 'barrow' }, h('span', {}, r.label), h('div', { 'class': 'bar' }, h('i', { style: { width: Math.round(r.m * 100) + '%' } })), h('b', {}, r.seen + ' / ' + r.keys.length));
      }))));
      var weak = all.filter(function (k) { var r = SRS.rec(k); return r && r.b <= 1 && r.n > r.ok; }).sort(function (a, b) { return SRS.rec(a).b - SRS.rec(b).b || SRS.rec(b).t - SRS.rec(a).t; });
      if (weak.length) {
        body.appendChild(UI.sec('En çok karıştırdıkların', h('ul', { 'class': 'missed' }, weak.slice(0, 8).map(function (k) {
          var q = spec.build(k);
          return h('li', {}, h('span', { 'class': 'm-q' }, q.mini ? q.mini() : q.ask), h('b', {}, q.place || q.answer));
        }))));
      }
      body.appendChild(UI.sec('Renkler', h('div', { 'class': 'legend-row legend' }, LEVELS.map(function (l) { return h('span', { 'class': 'lg-row lg-static' }, h('i', { 'class': 'sw ' + l.cls }), h('span', {}, l.label)); }))));
      L.foot([btn('btn-primary btn-block', 'pg-weak', 'target', weak.length ? 'Yanlışlarını çalış' : 'Pratiğe devam et', function () { if (weak.length) app.launch = { preset: 'zayif' }; app.go('pratik'); })]);
    }
    function paintSel() {
      U.clear(selBox);
      if (!sel) { selBox.appendChild(h('p', { 'class': 'micro' }, 'Haritada bir ' + spec.unit + ' seç, ne kadar çalıştığını gör.')); return; }
      var ks = spec.unitKeys(sel), m = Math.round(lvl(sel) * 100);
      selBox.appendChild(h('div', { 'class': 'sel-head' }, h('b', {}, spec.name(sel)), h('span', { 'class': 'pill' }, '%' + m)));
      selBox.appendChild(h('p', { 'class': 'micro' }, ks.length + ' sorudan ' + SRS.seenCount(ks) + ' tanesini gördün.'));
      selBox.appendChild(h('div', { 'class': 'row row-wrap' },
        h('button', { type: 'button', 'class': 'btn btn-sm', onclick: function () { app.launch = { filterUnit: sel }; app.go('pratik'); } }, 'Buradan soru sor'),
        h('button', { type: 'button', 'class': 'btn btn-sm btn-ghost', onclick: function () { app.launch = { select: sel }; app.go('kesfet'); } }, 'Haritada aç')));
    }
    sheet.snap('half', { instant: true });
    map.fitAll(false);
    return { destroy: function () { map.destroy(); } };
  }

  g.Views = g.Views || {};
  g.Views.drill = { mount: drill };
  g.Views.sim = { mount: sim };
  g.Views.progress = { mount: progress };
})(typeof window !== 'undefined' ? window : globalThis);
