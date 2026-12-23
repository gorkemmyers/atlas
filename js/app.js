/* app.js — kabuk: tek üst çubuk (marka, ülke seçici, ülkenin sekmeleri, arama), yönlendirme.
   Adresler: #ana · #gunluk (günün turu) · #<ülke> (ülke sayfası) · #<ülke>-<alan> (ör. #vietnam-pratik). Ülkeler regions.js'te. */
(function (g) {
  'use strict';
  var U = g.U, UI = g.UI, Store = g.Store, R = g.Regions, h = U.h;

  var app = {
    launch: null,      // bir ekrandan ötekine hazır ayar taşır; açılan ekran okuyup siler
    current: null,     // açık çalışma alanının kimliği ('pratik', 'alfabe'…) · ana sayfada 'ana'
    region: null,      // açık bölge kaydı (ana sayfada null)
    section: null,
    inst: null,
    sheet: null,
    mode: 'wide',      // 'sheet' (telefon dikey) · 'rail' (telefon yan) · 'wide' (geniş ekran)
    /* her ekran: harita sahnesi + onun üstünde bilgi kartı. Telefonda kart alttan açılan panel olur (js/sheet.js).
       o.w = kartın eni (css › [data-w]): home (Genel) · read (konu) · list, unit (Harita) · menu · photo, sign, mc (soru) · stat */
    layout: function (root, o) {
      var stage = h('section', { 'class': 'stage', 'aria-label': 'Harita' });
      var panel = h('aside', { 'class': 'panel' });
      var lay = h('div', { 'class': 'layout', 'data-w': (o && o.w) || 'stat' }, stage, panel);
      root.appendChild(lay);
      var sheet = new g.Sheet(lay, panel), foot = null, bar = null;
      app.sheet = sheet;
      /* geniş ekran: kartı gizle, haritanın tamamını gör */
      var tg = h('button', { type: 'button', 'class': 'side-tg', onclick: function () { side(lay.classList.contains('is-closed')); } }, UI.icon('chev', 18));
      function side(open) {
        lay.classList.toggle('is-closed', !open);
        tg.setAttribute('aria-expanded', open ? 'true' : 'false');
        tg.title = open ? 'Kartı gizle, haritanın tamamını gör' : 'Kartı aç'; tg.setAttribute('aria-label', tg.title);
        sheet.side(true);
      }
      side(true);
      panel.appendChild(tg);
      return {
        lay: lay, stage: stage, panel: panel, sheet: sheet,
        bind: function (map) { sheet.bind(map); },
        /* kartın eni değişir, harita kalan yere yeniden sığar */
        size: function (w) {
          if (lay.classList.contains('is-closed')) side(true);
          if (lay.getAttribute('data-w') === w) return;
          lay.setAttribute('data-w', w); sheet.side();
        },
        /* geniş ekran: haritanın altındaki şerit ("Tahmin et", cevap, "Sonraki soru"). Soru haritada cevaplanır, göz oradadır.
           Telefonda kullanılmaz, aynı içerik panele girer. */
        bar: function (node) {
          if (bar) lay.removeChild(bar);
          bar = node ? h('div', { 'class': 'map-bar' }, node) : null;
          if (bar) lay.appendChild(bar);
          sheet.bar = bar; sheet.side(true);
        },
        /* sabit alt şerit: İpucu, Sonraki gibi her an erişilecek eylemler · boş verilirse gizlenir */
        foot: function (nodes) {
          if (!foot) { foot = h('div', { 'class': 'p-foot', hidden: true }); panel.appendChild(foot); }
          U.clear(foot);
          var list = (nodes || []).filter(Boolean);
          list.forEach(function (n) { foot.appendChild(n); });
          foot.hidden = !list.length;
          panel.classList.toggle('has-foot', list.length > 0);
          sheet.watch();
          return foot;
        }
      };
    },
    /* açık bölgedeki çalışma alanının adresi (bölge verilirse onunki): href: app.href('pratik') */
    href: function (sid, rid) {
      rid = rid || (app.region && app.region.id);
      return '#' + (rid ? R.hash(rid, sid) : 'ana');
    },
    /* açık ülkenin Öğren şeridi (Harita + konular): ana sekmeler 5'te kalır, konular burada gezilir */
    topics: function () {
      var r = app.region;
      if (!r) return null;
      var list = r.sections.filter(function (s) { return !s.hidden && (s.group === 'discover' || s.group === 'learn'); });
      if (list.length < 2) return null;
      var curId = app.section ? app.section.id : null;
      var nav = h('nav', { 'class': 'topic-bar', 'aria-label': r.name + ' konuları' }, list.map(function (sx) {
        var on = sx.id === curId;
        return h('a', {
          'class': 'tb-btn' + (on ? ' on' : ''),
          href: '#' + R.hash(r.id, sx.id),
          'data-id': sx.id,
          'aria-current': on ? 'page' : null
        }, sx.label);
      }));
      watchStrip(nav);
      return nav;
    },
    /* go('pratik') açık bölgede alan açar · go('pratik', 'vietnam') bölgeyi de verir · go('ana') ana sayfa */
    go: function (id, rid) {
      var hsh;
      if (id === 'ana') hsh = 'ana';
      else if (rid) hsh = R.hash(rid, id);
      else if (app.region && R.section(app.region, id)) hsh = R.hash(app.region.id, id);
      else { var p = R.parse(id); hsh = p ? p.canon : 'ana'; }
      if (location.hash.slice(1) === hsh) route(); else location.hash = '#' + hsh;
    }
  };

  /* ---- ekran kipi: telefon dikey / telefon yan / geniş ---- */
  var mqSmall = null, mqRail = null;
  function computeMode() {
    if (mqRail && mqRail.matches) return 'rail';
    if (mqSmall && mqSmall.matches) return 'sheet';
    return 'wide';
  }
  function applyMode() {
    var m = computeMode();
    if (m === app.mode && document.documentElement.getAttribute('data-mode')) return;
    app.mode = m;
    document.documentElement.setAttribute('data-mode', m);
    try { g.dispatchEvent(new Event('vnmode')); } catch (e) { /* eski tarayıcı */ }
  }
  function initMode() {
    try {
      mqSmall = g.matchMedia('(max-width: 860px)');
      mqRail = g.matchMedia('(max-height: 500px) and (min-width: 561px)');
      [mqSmall, mqRail].forEach(function (m) {
        if (m.addEventListener) m.addEventListener('change', applyMode); else if (m.addListener) m.addListener(applyMode);
      });
    } catch (e) { /* matchMedia yok: geniş kip */ }
    app.mode = '';
    applyMode();
  }

  var appEl, brandEl, viewEl, switchBtn, tabsEl, pickEl = null, mounted = null, builtFor = undefined;

  /* ---- ülke seçici ---- */
  function badge(r) { return h('i', { 'class': 'rbadge tone-' + r.tone }, r.code); }
  function regionHaystack(r) {
    return U.fold([r.name, r.short, r.code, r.area, r.line, r.blurb]
      .concat((r.sections || []).map(function (s) { return s.label + ' ' + (s.desc || ''); })).join(' '));
  }
  function buildSwitch() {
    switchBtn = h('button', {
      type: 'button', 'class': 'rswitch', id: 'region-pick', 'aria-haspopup': 'dialog',
      onclick: function () { openPicker(); }
    });
    return h('nav', { 'class': 'regions', 'aria-label': 'Ülke seçimi' }, switchBtn);
  }
  function paintSwitch(region) {
    U.clear(switchBtn);
    switchBtn.className = 'rswitch' + (region ? ' on tone-' + region.tone : '');
    switchBtn.appendChild(region ? badge(region) : UI.icon('globe', 22));
    switchBtn.appendChild(h('span', { 'class': 'rswitch-txt' }, region ? region.short : 'Ülke seç'));
    switchBtn.setAttribute('aria-label', region ? region.name + ', başka ülke seç' : 'Ülke seç');
    switchBtn.appendChild(UI.icon('chevd', 16));
  }
  /* kaydırılabilir şerit: kırpılan kenarda solma + etkin sekmeyi görünür tut (UI.seg ile aynı mantık) */
  function watchStrip(el) {
    function fade() {
      var max = el.scrollWidth - el.clientWidth, x = el.scrollLeft, l = x > 4, r = x < max - 4;
      el.setAttribute('data-fade', max <= 1 ? '' : (l && r ? 'lr' : l ? 'l' : r ? 'r' : ''));
    }
    el.addEventListener('scroll', fade, { passive: true });
    if (g.ResizeObserver) new g.ResizeObserver(function () { fade(); revealOn(el); }).observe(el);
    else g.requestAnimationFrame(function () { fade(); revealOn(el); });
  }
  function revealOn(el) {
    var on = el.querySelector('.tab.on, .tb-btn.on');
    if (!on || el.scrollWidth <= el.clientWidth + 1) return;
    var er = el.getBoundingClientRect(), br = on.getBoundingClientRect();
    if (!er.width) return;
    var pad = 30, dl = br.left - pad - er.left, dr = br.right + pad - er.right, dx = dl < 0 ? dl : (dr > 0 ? dr : 0);
    if (!dx) return;
    var to = Math.max(0, el.scrollLeft + dx);
    if (el.scrollTo) el.scrollTo({ left: to, behavior: U.reducedMotion() ? 'auto' : 'smooth' }); else el.scrollLeft = to;
  }

  /* ---- aramalı bölge seçici penceresi ---- */
  function closePicker() {
    if (!pickEl) return;
    document.removeEventListener('keydown', pickKey, true);
    if (pickEl.parentNode) pickEl.parentNode.removeChild(pickEl);
    pickEl = null;
    if (switchBtn && switchBtn.offsetParent) { try { switchBtn.focus({ preventScroll: true }); } catch (e) { /* yok say */ } }
  }
  function pickKey(e) { if (e.key === 'Escape') { e.stopPropagation(); closePicker(); } }
  function openPicker(opts) {
    opts = opts || {};
    closePicker();
    var cur = app.region ? app.region.id : 'ana', firstHref = null;
    var searchIn = h('input', {
      type: 'search', id: 'pk-search', 'class': 'input', placeholder: 'Ülke ya da konu ara',
      autocomplete: 'off', spellcheck: 'false', 'aria-label': 'Ülke ya da konu ara'
    });
    var listEl = h('div', { 'class': 'pk-list', id: 'pk-list' });
    function row(href, id, lead, name, sub, extra) {
      return h('a', { 'class': 'pk-row' + (id === cur ? ' on' : ''), href: href, 'aria-current': id === cur ? 'page' : null, onclick: closePicker },
        lead, h('span', { 'class': 'pk-t' }, h('b', {}, name), sub ? h('small', {}, sub) : null),
        extra ? h('span', { 'class': 'pk-meta' }, extra) : null);
    }
    function renderList() {
      U.clear(listEl);
      var q = U.fold(searchIn.value.trim());
      firstHref = null;
      if (!q) listEl.appendChild(row('#ana', 'ana', h('i', { 'class': 'rbadge rbadge-home' }, UI.icon('home', 16)), 'Ana sayfa', 'Dünya haritası ve günün turu'));
      R.groups().forEach(function (gr) {
        var hits = gr.regions.filter(function (r) { return !q || regionHaystack(r).indexOf(q) >= 0; });
        if (!hits.length) return;
        listEl.appendChild(h('div', { 'class': 'pk-sec' }, gr.area));
        hits.forEach(function (r) {
          var pr = R.progress(r);
          if (!firstHref) firstHref = '#' + r.id;
          listEl.appendChild(row('#' + r.id, r.id, badge(r), r.name, r.line, pr.seen ? '%' + Math.round(pr.mean * 100) : null));
        });
      });
      if (q && !firstHref) listEl.appendChild(h('p', { 'class': 'micro pk-empty' }, 'Bu aramayla eşleşen ülke yok.'));
    }
    searchIn.addEventListener('input', renderList);
    searchIn.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && firstHref) { e.preventDefault(); var to = firstHref; closePicker(); location.hash = to; }
    });
    renderList();
    var card = h('div', { 'class': 'picker', id: 'picker-modal', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Ülke seç' },
      h('div', { 'class': 'pk-head' }, h('h3', {}, 'Ülkeler'),
        h('button', { type: 'button', 'class': 'icon-btn', 'aria-label': 'Kapat', onclick: closePicker }, UI.icon('x', 18))),
      h('div', { 'class': 'search' }, UI.icon('search', 18), searchIn), listEl);
    pickEl = h('div', { 'class': 'modal-back picker-back', onmousedown: function (e) { if (e.target === pickEl) closePicker(); } }, card);
    document.body.appendChild(pickEl);
    document.addEventListener('keydown', pickKey, true);
    if (opts.focusSearch || app.mode === 'wide') searchIn.focus();
    else { var on = U.$('.pk-row.on', card) || U.$('.pk-row', card); if (on) on.focus(); }
  }

  /* ---- bölgenin çalışma alanları (en fazla 5 ana sekme: Genel · Öğren · Pratik · Simülasyon · İlerleme) ---- */
  var lastLearnByRegion = {};
  function learnSections(region) {
    return region ? region.sections.filter(function (s) { return !s.hidden && (s.group === 'discover' || s.group === 'learn'); }) : [];
  }
  function learnTarget(region) {
    var list = learnSections(region);
    if (!list.length) return null;
    var saved = lastLearnByRegion[region.id];
    if (saved && list.some(function (s) { return s.id === saved; })) return saved;
    return list[0].id;
  }
  function primaryTabs(region) {
    var out = [];
    var genel = R.section(region, 'genel');
    if (genel) out.push({ id: 'genel', label: 'Genel', icon: 'home', href: '#' + R.hash(region.id, 'genel'), group: 'overview' });
    var lt = learnTarget(region);
    if (lt) out.push({ id: 'ogren', label: 'Öğren', icon: 'book', href: '#' + R.hash(region.id, lt), group: 'learn' });
    ['pratik', 'simulasyon', 'ilerleme'].forEach(function (sid) {
      var sx = R.section(region, sid);
      if (sx && !sx.hidden) out.push({ id: sx.id, label: sx.label, icon: sx.icon, href: '#' + R.hash(region.id, sx.id), group: 'train' });
    });
    return out;
  }
  function buildSections(region) {
    builtFor = region ? region.id : null;
    U.clear(tabsEl);
    if (!region) return;
    var vis = primaryTabs(region);
    tabsEl.style.setProperty('--n', vis.length);
    tabsEl.setAttribute('aria-label', region.name + ' bölümleri');
    vis.forEach(function (sx) {
      tabsEl.appendChild(h('a', { 'class': 'tab', href: sx.href, 'data-id': sx.id, 'data-group': sx.group || '' }, UI.icon(sx.icon, 22), h('span', {}, sx.label)));
    });
  }
  /* etkin alan alt çubukta hangi ana sekmeyi yakar: discover/learn → 'ogren', diğerleri kendi kimliği */
  function homeTab(region, sec, from) {
    if (!sec) return null;
    var eff = sec;
    if (sec.hidden) {
      var f = from && R.section(region, from);
      eff = (f && !f.hidden) ? f : (R.section(region, sec.parent || 'genel') || sec);
    }
    if (eff.group === 'discover' || eff.group === 'learn') return 'ogren';
    return eff.id;
  }
  function paintNav(region, sec, from) {
    if (brandEl) {
      brandEl.classList.toggle('on', !region);
      if (!region) brandEl.setAttribute('aria-current', 'page'); else brandEl.removeAttribute('aria-current');
    }
    if (region && sec && (sec.group === 'discover' || sec.group === 'learn')) {
      lastLearnByRegion[region.id] = sec.id;
    }
    paintSwitch(region);
    if (builtFor !== (region ? region.id : null)) buildSections(region);
    if (region) {
      var lt = learnTarget(region);
      var ob = U.$('.tab[data-id="ogren"]', tabsEl);
      if (ob && lt) ob.setAttribute('href', '#' + R.hash(region.id, lt));
    }
    var act = region ? homeTab(region, sec, from) : null;
    U.$$('.tab', tabsEl).forEach(function (b) {
      var on = !!act && b.getAttribute('data-id') === act;
      b.classList.toggle('on', on);
      if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    tabsEl.classList.toggle('is-empty', !region);
    appEl.classList.toggle('no-subnav', !region);
    revealOn(tabsEl);
  }

  /* “Kaldığın yer” için son açılan ekranı hatırla */
  function remember(region, sec) {
    if (!region) return;
    var rec = Array.isArray(Store.data.set.recent) ? Store.data.set.recent.filter(function (x) { return x !== region.id; }) : [];
    rec.unshift(region.id);
    if (rec.length > 8) rec.length = 8;
    Store.data.set.recent = rec;
    if (sec && sec.id !== 'genel') Store.data.set.last = { r: region.id, s: sec.id };
    Store.save();
  }

  var STATIC_VIEWS = {
    gunluk: { view: 'daily', title: 'Günün turu | Atlas' }
  };
  g.PAGES_ORDER.forEach(function (id) { STATIC_VIEWS[id] = { view: 'page:' + id, title: g.PAGES[id].title + ' | Atlas' }; });

  /* adresin gerektirdiği harita verisi (js/lazy.js) */
  function needs(region, raw) { return region ? [region.id] : raw === 'gunluk' ? g.Daily.today().regions : []; }
  function warm(e) {      // bağlantının üstüne gelince ya da dokununca indirme başlar
    var a = e.target.closest && e.target.closest('a[href^="#"]'), p, ids;
    if (!a) return;
    p = R.parse(a.getAttribute('href').slice(1)); ids = needs(p && p.region, a.getAttribute('href').slice(1));
    if (ids.length && !g.Lazy.ready(ids)) g.Lazy.load(ids).catch(function () { /* sayfa açılınca yeniden denenir */ });
  }

  function message(title, text, label, fn) {
    U.clear(viewEl);
    viewEl.appendChild(h('div', { 'class': 'view-wait view-msg' }, UI.empty(title, text, [h('button', { type: 'button', 'class': 'btn btn-primary', onclick: function () { fn(); } }, label)])));
  }

  var turn = 0;
  function route() {
    var raw = location.hash.replace(/^#/, '');
    var staticRec = STATIC_VIEWS[raw] || null;
    var p = staticRec ? null : R.parse(raw), hub = !p || p.hub;
    var region = hub ? null : p.region, sec = hub ? null : p.section;
    /* eski adresleri (#rehber) yeni adrese çevir: geri tuşu bozulmaz, hashchange tetiklenmez */
    if (!hub && p.canon !== raw) { try { history.replaceState(null, '', '#' + p.canon); } catch (e) { /* kısıtlı çerçeve */ } }
    closePicker(); g.Kit.closeLightbox();      // telefonda geri tuşu: büyütülmüş fotoğraf yeni sayfanın üstünde kalmasın
    if (mounted) { try { mounted.destroy(); } catch (e) { /* yok say */ } mounted = null; }
    if (app.sheet) { app.sheet.destroy(); app.sheet = null; }
    U.clear(viewEl);
    viewEl.scrollTop = 0;
    app.region = region; app.section = sec; app.current = sec ? sec.id : (staticRec ? raw : 'ana');
    var vname = staticRec ? staticRec.view : (sec ? sec.view : 'hub');
    /* konu sayfasındaki “Alıştır” gibi bağlantılar from: konu kimliği taşır; ekran açılınca hazır ayar silinir, o yüzden şimdi okunur */
    paintNav(region, sec, app.launch && app.launch.from);
    document.body.setAttribute('data-view', vname);
    if (region) {
      document.body.setAttribute('data-region', region.id);
      document.body.setAttribute('data-tone', region.tone);
    } else {
      document.body.removeAttribute('data-region');
      document.body.removeAttribute('data-tone');
    }
    document.title = region ? (sec.id === 'genel' ? region.name : region.short + ', ' + sec.label) + ' | Atlas' : (staticRec ? staticRec.title : 'Atlas | GeoGuessr bölge tahmini');
    remember(region, sec);
    app.inst = null;
    var ids = needs(region, raw), me = ++turn;
    function show() {
      U.clear(viewEl);
      try {
        mounted = g.Views[vname].mount(viewEl, app);
      } catch (e) {
        console.error(e);
        message('Bu sayfa açılamadı', 'Sayfayı yenile; düzelmezse iletişim sayfasından haber ver. (' + String(e && e.message || e) + ')', 'Yeniden yükle', function () { location.reload(); });
      }
      app.inst = mounted;
    }
    if (g.Lazy.ready(ids)) return show();
    viewEl.appendChild(h('div', { 'class': 'view-wait', role: 'status' }, h('span', {}, 'Harita yükleniyor')));
    g.Lazy.load(ids).then(function () { if (me === turn) show(); }, function () {
      if (me === turn) message('Harita inemedi', 'İnternet bağlantını kontrol edip yeniden dene.', 'Yeniden dene', route);
    });
  }

  /* marka işareti: kilometre taşı (A harfi Overpass 800'den çizim) */
  var MARK_A = 'M8.34 28 12.86 16.4H15.13L19.66 28H17.07L16.18 25.67H11.8L10.93 28ZM12.6 23.48H15.38L14.33 20.77Q14.28 20.64 14.21 20.48Q14.14 20.32 14.09 20.15Q14.03 19.99 13.99 19.86Q13.95 19.99 13.89 20.15Q13.83 20.32 13.76 20.48Q13.7 20.64 13.65 20.77Z';
  function brandMark() {
    return U.s('svg', { 'class': 'mark', viewBox: '0 0 28 32', 'aria-hidden': 'true' },
      U.s('path', { 'class': 'mk-body', d: 'M1 14A13 13 0 0 1 27 14V29a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2Z' }),
      U.s('path', { 'class': 'mk-cap', d: 'M1 14A13 13 0 0 1 27 14Z' }),
      U.s('path', { 'class': 'mk-line', d: 'M1 14A13 13 0 0 1 27 14V29a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2Z' }),
      U.s('path', { 'class': 'mk-a', d: MARK_A }));
  }

  function boot() {
    initMode();
    appEl = document.getElementById('app');
    U.clear(appEl);
    brandEl = h('a', { 'class': 'brand', id: 'brand-home', href: '#ana', 'aria-label': 'Atlas, ana sayfa' }, brandMark(),
      h('span', { 'class': 'brand-t' }, h('b', {}, 'Atlas')));
    appEl.appendChild(brandEl);
    appEl.appendChild(buildSwitch());
    tabsEl = h('nav', { 'class': 'tabs is-empty', 'aria-label': 'Bölümler' });
    watchStrip(tabsEl);
    appEl.appendChild(tabsEl);
    var findBtn = h('button', { type: 'button', 'class': 'icon-btn', id: 'btn-region-search', 'aria-label': 'Ülke ara', title: 'Ülke ara', onclick: function () { openPicker({ focusSearch: true }); } }, UI.icon('search', 20));
    appEl.appendChild(h('div', { 'class': 'tools' }, findBtn));
    viewEl = h('main', { 'class': 'view', id: 'view', tabindex: '-1' });
    appEl.appendChild(viewEl);

    document.addEventListener('keydown', function (e) {
      if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault(); openPicker({ focusSearch: true }); return;
      }
      if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !pickEl) {
        var tag = document.activeElement ? document.activeElement.tagName : '';
        if (tag !== 'INPUT' && tag !== 'TEXTAREA') { e.preventDefault(); openPicker({ focusSearch: true }); }
      }
    });

    g.addEventListener('hashchange', route);
    ['pointerover', 'touchstart', 'focusin'].forEach(function (t) { document.addEventListener(t, warm, { passive: true }); });
    window.addEventListener('beforeunload', function () { Store.flush(); });
    document.addEventListener('visibilitychange', function () { if (document.hidden) Store.flush(); });
    route();
    if (g.Ads && g.Ads.boot) g.Ads.boot();
  }

  g.VNApp = app;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})(window);
