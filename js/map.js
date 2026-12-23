/* map.js — SVG harita motoru: kaydır/yakınlaştır, boyama, etiket, vurgu, iğne; üstünde fotoğraf iğneleri ve bilgi balonu (HTML) */
(function (g) {
  'use strict';
  var U = g.U, UI = g.UI;
  var h = U.h, s = U.s;
  /* Zemin (hepsi yerel dosya, Natural Earth kamu malı; ağdan karo çağrılmaz):
       'renk'  bölge renkleri nötr kabartmanın üstünde · 'doga' bitki örtüsü + dağlar · 'sade' düz vektör
     Kabartma görselleri assets/relief/<ülke>-{c,r,n}.webp; pencereleri js/relief-index.js (tools/build-relief.py üretir).
     Geniş ekranda harita sayfanın tamamını kaplar ve solunda bilgi kartı durur: kartın çevresinde görünen uzak yerler <ülke>-u.webp. */
  /* aynı ülkede bölüm değişince harita yeniden kurulur; kesinti görünmesin diye inmiş görseller ve son kamera saklanır */
  var SHOTS = [], LAST = null;
  function keepShot(src, img) { SHOTS = SHOTS.filter(function (x) { return x.src !== src; }); SHOTS.push({ src: src, img: img }); if (SHOTS.length > 6) SHOTS.shift(); }
  function takeShot(src) { var s = SHOTS.filter(function (x) { return x.src === src && !x.img.parentNode; })[0]; return s ? s.img : null; }

  function reliefOf(G) {
    var L = g.ATLAS_RELIEF || {}, id;
    for (id in L) if (g[L[id].geo] === G) return Object.assign({ id: id }, L[id]);
    return null;
  }

  /* Haritaya özgü temalar: ızgara aralığı, arka plan etiketleri ([boylam, enlem, metin, sınıf]), dünya etiketi hariç tutma */
  var THEMES = {
    vn: {
      aria: 'Vietnam haritası. Yakınlaştırmak için + ve - tuşları, kaydırmak için ok tuşları.', fit: 'Tüm Vietnam’ı göster',
      grid: { lat: [6, 26, 2], lon: [96, 116, 2], txt: [8, 24, 2], refLon: 102, refLat: 16 },
      excludeWorld: ['Vietnam', 'China', 'Laos', 'Cambodia'],
      bg: [
        [103.55, 23.5, 'ÇİN', 'c'], [102.55, 19.4, 'LAOS', 'c'], [105.15, 12.8, 'KAMBOÇYA', 'c'],
        [110.9, 15.4, 'Doğu Denizi', 's bg-e'], [108.3, 20.15, 'Tonkin Körfezi', 's'], [102.5, 9.1, 'Tayland Körfezi', 's']
      ]
    },
    as: {
      aria: 'Güney Asya haritası. Yakınlaştırmak için + ve - tuşları, kaydırmak için ok tuşları.', fit: 'Tüm bölgeyi göster',
      grid: { lat: [4, 40, 4], lon: [60, 104, 4], txt: [8, 36, 4], refLon: 82, refLat: 22 },
      excludeWorld: ['India', 'Pakistan', 'Bangladesh', 'Nepal', 'Bhutan', 'Sri Lanka', 'China', 'Afghanistan', 'Thailand'],
      bg: [
        [86.5, 32.6, 'TİBET (ÇİN)', 'c'], [66.4, 33.6, 'AFGANİSTAN', 'c'], [99.6, 24.9, 'ÇİN', 'c'], [99.6, 18.4, 'TAYLAND', 'c'],
        [68.4, 15.2, 'Umman Denizi', 's'], [87.6, 14.6, 'Bengal Körfezi', 's'], [80.6, 3.6, 'Hint Okyanusu', 's']
      ]
    }
  };

  /* atama: her satıra ayrı bir sütun, toplam bedel en küçük (Macar yöntemi). a[satır][sütun], satır ≤ sütun */
  function assign(a) {
    var n = a.length, m = a[0].length, u = [], v = [], p = [], way = [], i, j, out = [];
    for (i = 0; i <= n; i++) u[i] = 0;
    for (j = 0; j <= m; j++) { v[j] = 0; p[j] = 0; way[j] = 0; }
    for (i = 1; i <= n; i++) {
      var j0 = 0, minv = [], used = [];
      p[0] = i;
      for (j = 0; j <= m; j++) { minv[j] = Infinity; used[j] = false; }
      do {
        var i0 = p[j0], d = Infinity, j1 = 0;
        used[j0] = true;
        for (j = 1; j <= m; j++) if (!used[j]) {
          var c = a[i0 - 1][j - 1] - u[i0] - v[j];
          if (c < minv[j]) { minv[j] = c; way[j] = j0; }
          if (minv[j] < d) { d = minv[j]; j1 = j; }
        }
        for (j = 0; j <= m; j++) if (used[j]) { u[p[j]] += d; v[j] -= d; } else minv[j] -= d;
        j0 = j1;
      } while (p[j0] !== 0);
      do { j1 = way[j0]; p[j0] = p[j1]; j0 = j1; } while (j0);
    }
    for (j = 1; j <= m; j++) if (p[j]) out[p[j] - 1] = j - 1;
    return out;
  }

  function MapView(host, opts) {
    var o = this.o = Object.assign({
      geo: null, geom: null, theme: 'vn',
      mesh: { 'in': true, rg: false, mc: false, co: true },
      controls: true, locator: true, scale: true, basemap: true, basemapLabels: true,
      base: '',                                      // yalnızca bu haritanın zemini ('doga'); boşsa kullanıcının seçimi
      tip: null, onClick: null, onHover: null,
      maxK: 36, padding: 16
    }, opts || {});
    this.host = host;
    this.G = o.geo || g.VN_GEO;
    this.Geom = o.geom || (this.G === g.VN_GEO ? g.Geom : g.Geom.make(this.G));
    this.T = o.themeCfg || THEMES[o.theme] || THEMES.vn;
    this.BB = this.G.bbox;                           // [x0, y0, x1, y1] (harita birimi): kaydırma sınırı, mini harita
    this.FIT = this.G.fit || this.BB;                // varsayılan kadraj (yoksa tüm harita)
    this.K = this.G.K;
    this.W = 300; this.H = 300;
    this.cam = { cx: (this.BB[0] + this.BB[2]) / 2, cy: (this.BB[1] + this.BB[3]) / 2, k: 0.4 };
    this.fitK = 0.4;
    this.touched = false;
    this.ins = { t: 0, r: 0, b: 0, l: 0 };          // üstte kalan panelin kapattığı kenar boşlukları (px)
    this.nodes = {};
    this.fillFn = null;
    this.ptrs = new Map();
    this.drag = null; this.pinch = null; this.hoverId = null;
    this.labelFn = null; this.labels = []; this.labelOpt = { size: 10.5, fit: 1.6 };
    this.groups = [];
    this.pins = [];
    this.photos = []; this.pop = null;
    this.meshEls = {};
    this._raf = 0;
    this.rel = reliefOf(this.G);
    var sb = g.Store && g.Store.data && g.Store.data.set && g.Store.data.set.basemap;
    this.basemap = this.rel ? (sb === 'sade' ? sb : o.base || (sb === 'doga' ? sb : 'renk')) : 'sade';
    this.cfg = null;
    if (o.controls && g.Kit) g.Kit.cfg(this);   // her haritada aynı "Harita ayarları" (js/kit.js)
    this._build();
    this._bind();
    this._measure(true);
    /* bir önceki bölümden aynı ülkeyle gelindiyse harita oradan yeni yerine kayar */
    if (LAST && LAST.G === this.G && Date.now() - LAST.t < 1200 && Math.abs(LAST.W - this.W) < 2 && Math.abs(LAST.H - this.H) < 2) {
      var self = this;
      this._from = LAST.cam;
      setTimeout(function () { self._from = null; }, 60);
    }
    LAST = null;
  }

  MapView.prototype = {
    /* ---------------- kurulum ---------------- */
    _build: function () {
      var host = this.host, self = this;
      var Geom = this.Geom, G = this.G, BB = this.BB, T = this.T;
      host.classList.add('map', 'map-' + this.o.theme);
      if (this.o.basemapLabels === false) host.classList.add('map-nolbl');
      host.setAttribute('tabindex', '0');
      host.setAttribute('role', 'application');
      host.setAttribute('aria-label', T.aria);
      this.relEl = h('div', { 'class': 'map-relief', 'aria-hidden': 'true' });
      host.appendChild(this.relEl);
      this.relImgs = [];
      var svg = this.svg = s('svg', { 'class': 'map-svg', preserveAspectRatio: 'xMidYMid meet', 'aria-hidden': 'true' });
      svg.style.setProperty('--fs', this.labelOpt.size);
      svg.style.setProperty('--u', 1);

      /* silik dünya kara + sınır katmanı (çevrimdışı ve sade atlas görünümü için) */
      this.gWorld = s('g', { 'class': 'g-world' });
      this._ensureWorld();
      svg.appendChild(this.gWorld);

      /* deniz ve komşu ülke adları */
      var gg = this.gGrid = s('g', { 'class': 'g-grid' });
      this.bgs = T.bg.map(function (b) {
        var q = Geom.toXY(b[0], b[1]), sea = b[3].charAt(0) === 's', el = s('text', { 'class': 'bg-lbl bg-' + b[3], x: q.x.toFixed(1), y: q.y.toFixed(1) }, b[2]);
        gg.appendChild(el);
        return { el: el, x: q.x, y: q.y, w: b[2].length * (sea ? 6.6 : 8), h: sea ? 17 : 13, on: true };
      });
      svg.appendChild(gg);

      this.gLand = s('g', { 'class': 'g-lands' });
      this.gMesh = s('g', { 'class': 'g-mesh' });
      this.gHL = s('g', { 'class': 'g-hl' });
      this.gRt = s('g', { 'class': 'g-rt' });      /* yol çizgileri: vurgunun üstünde, etiketlerin altında */
      this.gLbl = s('g', { 'class': 'g-lbl' });
      this.gGrp = s('g', { 'class': 'g-grp' });    /* bölge adları (uzaktan bakışta) */
      this.gOv = s('g', { 'class': 'g-ov' });
      svg.appendChild(this.gLand); svg.appendChild(this.gMesh); svg.appendChild(this.gHL); svg.appendChild(this.gRt);
      svg.appendChild(this.gLbl); svg.appendChild(this.gGrp); svg.appendChild(this.gOv);
      host.appendChild(svg);

      this._ensureLand();
      this.setMesh(this.o.mesh);
      this._ensureRelief();

      /* kontroller */
      this.tipEl = h('div', { 'class': 'map-tip', hidden: true, 'data-ui': '1' });
      host.appendChild(this.tipEl);
      this.hintEl = h('div', { 'class': 'map-hint', hidden: true, 'data-ui': '1' });
      host.appendChild(this.hintEl);
      this.ovLn = h('div', { 'class': 'mp-lns' }); this.ovBt = h('div', { 'class': 'mp-bts' });
      this.ovIn = h('div', { 'class': 'map-ov-in' }, this.ovLn, this.ovBt);
      host.appendChild(h('div', { 'class': 'map-ov' }, this.ovIn));
      if (this.o.controls) {
        this.ctrl = h('div', { 'class': 'map-ctrl', 'data-ui': '1' },
          this._btn('plus', 'Yakınlaştır', function () { self.zoomBy(1.6); }, true),
          this._btn('minus', 'Uzaklaştır', function () { self.zoomBy(1 / 1.6); }, true),
          this._btn('fit', T.fit, function () { self.fitAll(true); }));
        if (this.cfg) g.Kit.cfgMount(this);
        host.appendChild(this.ctrl);
      }
      if (this.o.scale) {
        this.scaleEl = h('div', { 'class': 'map-scale', 'data-ui': '1' }, h('i'), h('span'));
        host.appendChild(this.scaleEl);
      }
      if (this.o.locator) {
        var bw = BB[2] - BB[0], bh = BB[3] - BB[1];
        this.locSvg = s('svg', { viewBox: (BB[0] - 20) + ' ' + (BB[1] - 20) + ' ' + (bw + 40) + ' ' + (bh + 40), 'aria-hidden': 'true' },
          s('path', { 'class': 'loc-co', d: G.m.co }));
        this.locRect = s('rect', { 'class': 'loc-vp' });
        this.locDot = s('circle', { 'class': 'loc-dot', r: 22, cx: -500, cy: -500 });
        this.locSvg.appendChild(this.locRect); this.locSvg.appendChild(this.locDot);
        this.locEl = h('div', { 'class': 'map-loc', hidden: true, 'data-ui': '1', 'aria-hidden': 'true' }, this.locSvg);
        host.appendChild(this.locEl);
      }
    },
    /* z: yakınlaştırma düğmesi (telefonda gizli: iki parmak ve çift dokunma var) */
    _btn: function (icon, label, fn, z) {
      var b = h('button', { type: 'button', 'class': 'map-btn', title: label, 'aria-label': label, 'data-z': z ? '1' : null, onclick: fn }, UI.icon(icon, 18));
      return b;
    },

    _ensureWorld: function () {
      var WG = g.WORLD_GEO;
      if (!WG || !this.gWorld) return;
      var Geom = this.Geom, ex = new Set(this.T.excludeWorld || []), wrap360 = !!this.T.wrap360;
      function decPath(arr, closed) {
        var out = [], i, q, ix, iy, p, shift;
        for (i = 0; i < arr.length; i++) {
          q = arr[i];
          if (!q || q.length < 4) continue;
          var pass, passes = (wrap360 && q[0] / 100 < -120) ? 2 : 1;
          for (pass = 0; pass < passes; pass++) {
            shift = pass === 1 ? 360 : 0;
            ix = q[0]; iy = q[1];
            p = Geom.toXY(ix / 100 + shift, iy / 100);
            out.push('M', p.x.toFixed(1), ' ', p.y.toFixed(1));
            for (var j = 2; j + 1 < q.length; j += 2) {
              ix += q[j]; iy += q[j + 1];
              p = Geom.toXY(ix / 100 + shift, iy / 100);
              out.push('L', p.x.toFixed(1), ' ', p.y.toFixed(1));
            }
            if (closed) out.push('Z');
          }
        }
        return out.join('');
      }
      if (WG.l && WG.l.length) this.gWorld.appendChild(s('path', { 'class': 'world-land', 'fill-rule': 'evenodd', d: decPath(WG.l, true) }));
      if (WG.b && WG.b.length) this.gWorld.appendChild(s('path', { 'class': 'world-border', d: decPath(WG.b, false) }));
      if (WG.c && WG.c.length && this.o.basemapLabels !== false) {
        var lg = s('g', { 'class': 'g-world-lbl' });
        WG.c.forEach(function (c) {
          if (ex.has(c[3])) return;
          var q = Geom.toXY(c[0], c[1]);
          lg.appendChild(s('text', { 'class': 'world-lbl', x: q.x.toFixed(1), y: q.y.toFixed(1) }, c[2]));
        });
        this.gWorld.appendChild(lg);
      }
    },
    /* ---------------- zemin (kabartma) ---------------- */
    setBasemap: function (v) {
      this.basemap = this.rel ? v : 'sade';
      if (g.Store && g.Store.data && g.Store.data.set) { g.Store.data.set.basemap = v; g.Store.save(); }
      this._ensureRelief();
    },
    _ensureRelief: function () {
      var R = this.rel, b = this.basemap, host = this.host;
      host.setAttribute('data-base', b);
      U.clear(this.relEl); this.relImgs = [];
      host.classList.remove('has-relief');
      if (!R || b === 'sade') return;
      if (this.ins.l > 0 && R.u) this._relImg('u', R.u);
      this._relImg('c', R.c);
      this._relImg(b === 'doga' ? 'n' : 'r', R.n);
    },
    _relImg: function (kind, win) {
      var self = this, host = this.host, src = U.asset('assets/relief/' + this.rel.id + '-' + kind + '.webp'), old = takeShot(src);
      var img = old || h('img', { alt: '', decoding: 'async', draggable: 'false' }), rec = { el: img, win: win, w: 0, h: 0, far: kind === 'u' };
      img.className = 'rl rl-' + kind + (old ? ' ok rl-old' : '');
      function ready() {
        if (self._disposed || self.relImgs.indexOf(rec) < 0) return;
        rec.w = img.naturalWidth; rec.h = img.naturalHeight; rec.ok = true;
        img.style.width = rec.w + 'px'; img.style.height = rec.h + 'px';
        img.classList.add('ok');
        if (self.relImgs.every(function (x) { return x.ok || x.far; })) host.classList.add('has-relief');
        self._relief();
      }
      this.relImgs.push(rec);
      this.relEl.insertBefore(img, rec.far ? this.relEl.firstChild : null);     // uzak çevre en altta
      if (old) { img.decoding = 'sync'; ready(); return; }
      img.addEventListener('load', function () { keepShot(src, img); ready(); });
      img.src = src;
    },
    _relief: function () {
      var c = this.cam, W = this.W, H = this.H;
      /* çok yakında görsel bulanıklaşır: düz renge yumuşak geçiş (--deep 0 → 1) */
      var deep = U.clamp((c.k / this.fitK - 5) / 9, 0, 1);
      if (deep !== this._deep) { this._deep = deep; this.host.style.setProperty('--deep', deep.toFixed(2)); }
      this.relImgs.forEach(function (r) {
        if (!r.ok) return;
        var w = r.win, sx = c.k * (w[2] - w[0]) / r.w, sy = c.k * (w[3] - w[1]) / r.h;
        r.el.style.transform = 'translate3d(' + ((w[0] - c.cx) * c.k + W / 2).toFixed(2) + 'px,' + ((w[1] - c.cy) * c.k + H / 2).toFixed(2) + 'px,0) scale(' + sx.toFixed(6) + ',' + sy.toFixed(6) + ')';
      });
    },

    _ensureLand: function () {
      var tbl = this.Geom.table(), nodes = this.nodes, grp = s('g', { 'class': 'g-land' });
      Object.keys(tbl).forEach(function (id) {
        var n = s('path', { 'class': 'f', d: tbl[id].d, 'data-id': id });
        grp.appendChild(n); nodes[id] = n;
      });
      this.gLand.appendChild(grp);
    },

    /* ---------------- boya, ağ ---------------- */
    setFill: function (fn) { this.fillFn = fn; this.paint(); },
    paint: function () {
      var nodes = this.nodes, fn = this.fillFn;
      Object.keys(nodes).forEach(function (id) {
        var c = fn ? fn(id) : '';
        nodes[id].setAttribute('class', c ? 'f ' + c : 'f');
      });
    },
    setMesh: function (m) {
      var self = this, GM = this.G.m;
      this.o.mesh = Object.assign({}, this.o.mesh, m || {});
      ['in', 'rg', 'mc', 'co'].forEach(function (k) {
        var on = !!self.o.mesh[k] && !!GM[k];
        if (on && !self.meshEls[k]) {
          self.meshEls[k] = s('path', { 'class': 'mesh m-' + k, d: GM[k] });
          /* sıra: ince → kalın */
          self.gMesh.appendChild(self.meshEls[k]);
          ['in', 'rg', 'mc', 'co'].forEach(function (kk) { if (self.meshEls[kk]) self.gMesh.appendChild(self.meshEls[kk]); });
        }
        if (self.meshEls[k]) self.meshEls[k].style.display = on ? '' : 'none';
      });
    },

    /* ---------------- kamera ----------------
       Alttan açılan panel haritanın bir kısmını kapatır: görünür alan = host − insets.
       Odaklama ve sığdırma hep görünür alanın ortasına yapılır. */
    _vis: function () {
      var n = this.ins, x0 = n.l, y0 = n.t, x1 = Math.max(x0 + 60, this.W - n.r), y1 = Math.max(y0 + 60, this.H - n.b);
      return { x0: x0, y0: y0, x1: x1, y1: y1, w: x1 - x0, h: y1 - y0, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 };
    },
    _fitMetrics: function () {
      var v = this._vis(), BB = this.FIT, bw = BB[2] - BB[0], bh = BB[3] - BB[1], pad = this.o.padding;
      this.fitK = Math.min((v.w - 2 * pad) / bw, (v.h - 2 * pad) / bh);
    },
    setPadding: function (px) { this.o.padding = px; this._fitMetrics(); },
    /* harita noktası (mx,my) görünür alanın ortasına gelsin: kamera merkezi */
    _centerFor: function (mx, my, k) {
      var v = this._vis();
      return { cx: mx - (v.cx - this.W / 2) / k, cy: my - (v.cy - this.H / 2) / k };
    },
    setInsets: function (i, refit, anim) {
      var n = this.ins, l0 = n.l;
      n.t = Math.max(0, i.t || 0); n.r = Math.max(0, i.r || 0); n.b = Math.max(0, i.b || 0); n.l = Math.max(0, i.l || 0);
      this.host.style.setProperty('--ins-l', n.l + 'px');
      if (n.l > 0 && this.rel && this.rel.u && this.basemap !== 'sade' && !this.relImgs.some(function (x) { return x.far; })) this._relImg('u', this.rel.u);
      this._fitMetrics();
      if (refit && !this.touched) this.fitAll(!!anim); else this._apply(false);
      if (l0 !== n.l) { this._photoLayout(); this._bgVis(); }
    },
    _clampK: function (k) {
      var lo = this.fitK * 0.6, R = this.rel, v;
      if (R) { v = this._vis(); lo = Math.max(lo, Math.min(this.fitK, Math.max(v.w / (R.c[2] - R.c[0]), v.h / (R.c[3] - R.c[1])))); }
      return Math.min(this.o.maxK, Math.max(lo, k));
    },
    _set: function (cx, cy, k) {
      k = this._clampK(k);
      var v = this._vis(), ox = (v.cx - this.W / 2) / k, oy = (v.cy - this.H / 2) / k, BB = this.BB;
      var padX = Math.max(420, (BB[2] - BB[0]) * 0.48), padY = Math.max(420, (BB[3] - BB[1]) * 0.48);
      var x0 = BB[0] - padX, x1 = BB[2] + padX, y0 = BB[1] - padY, y1 = BB[3] + padY, R = this.rel;
      if (R) {
        var hw = v.w / k / 2, hh = v.h / k / 2, mx = (R.c[0] + R.c[2]) / 2, my = (R.c[1] + R.c[3]) / 2;
        x0 = Math.max(x0, R.c[0] + hw); x1 = Math.min(x1, R.c[2] - hw); if (x0 > x1) x0 = x1 = hw * 2 > R.c[2] - R.c[0] ? mx : (BB[0] + BB[2]) / 2;
        y0 = Math.max(y0, R.c[1] + hh); y1 = Math.min(y1, R.c[3] - hh); if (y0 > y1) y0 = y1 = hh * 2 > R.c[3] - R.c[1] ? (BB[1] + BB[3]) / 2 : my;
      }
      cx = U.clamp(cx + ox, x0, x1) - ox;
      cy = U.clamp(cy + oy, y0, y1) - oy;
      var kch = k !== this.cam.k;
      this.cam.cx = cx; this.cam.cy = cy; this.cam.k = k;
      this._apply(kch);
    },
    _apply: function (kChanged) {
      var c = this.cam, w = this.W / c.k, hh = this.H / c.k;
      this.svg.setAttribute('viewBox', (c.cx - w / 2).toFixed(2) + ' ' + (c.cy - hh / 2).toFixed(2) + ' ' + w.toFixed(2) + ' ' + hh.toFixed(2));
      if (kChanged) {
        this.svg.style.setProperty('--u', (1 / c.k).toFixed(5));
        this._photoLayout(); this._groupVis(); this._labels(true); this._pinXf();
      } else this._ovMove();
      this._scale(); this._locator(); this._relief();
    },
    /* deniz ve komşu adları: birbirine, ülkenin karasına ya da adlarına binen, yer açılana (yakınlaşana) kadar gizlenir */
    _bgVis: function (zooming) {
      if (zooming && this._bgK && Math.abs(this.cam.k / this._bgK - 1) < 0.05) return;
      this._bgK = this.cam.k;
      var k = this.cam.k, G = this.Geom, placed = (this._lblBox || []).concat(this._grpBox || [], this._photoBox || []), edge = this.ins.l > 0 ? this.cam.cx * k - this.W / 2 + this.ins.l + 6 : -Infinity;
      (this.bgs || []).forEach(function (q) {
        var sx = q.x * k, sy = q.y * k, box = [sx - q.w / 2 - 6, sy - q.h / 2, sx + q.w / 2 + 6, sy + q.h / 2], show = box[0] > edge, i, b;
        for (i = 0; show && i < placed.length; i++) { b = placed[i]; if (box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1]) show = false; }
        for (i = 0; show && i < 21; i++) if (G.featureAt((sx + q.w * ((i % 7) / 6 - 0.5)) / k, (sy + q.h * 0.42 * (Math.floor(i / 7) - 1)) / k)) show = false;
        if (show) placed.push(box);
        if (show !== q.on) { q.on = show; q.el.style.display = show ? '' : 'none'; }
      });
    },
    _measure: function (initial) {
      var r = this.host.getBoundingClientRect();
      var W = Math.max(60, r.width), H = Math.max(60, r.height);
      if (!initial && Math.abs(W - this.W) < 0.5 && Math.abs(H - this.H) < 0.5) return;
      this.W = W; this.H = H;
      this._fitMetrics();
      if (!this.touched || initial) {
        var BB = this.FIT, c = this._centerFor((BB[0] + BB[2]) / 2, (BB[1] + BB[3]) / 2, this.fitK);
        this.cam.cx = c.cx; this.cam.cy = c.cy; this.cam.k = this.fitK;
      } else this.cam.k = this._clampK(this.cam.k);
      this._apply(true);
    },
    _cancelAnim: function () { if (this._raf) { cancelAnimationFrame(this._raf); this._raf = 0; } },
    animateTo: function (cx, cy, k, ms) {
      var self = this;
      this._cancelAnim();
      if (ms == null) ms = 450;
      if (!ms || U.reducedMotion()) { this._set(cx, cy, k); return; }
      var c0 = { cx: this.cam.cx, cy: this.cam.cy, k: this.cam.k }, t0 = performance.now();
      var lk0 = Math.log(c0.k), lk1 = Math.log(this._clampK(k));
      function step(now) {
        var t = Math.min(1, (now - t0) / ms), e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        self._set(U.lerp(c0.cx, cx, e), U.lerp(c0.cy, cy, e), Math.exp(U.lerp(lk0, lk1, e)));
        self._raf = t < 1 ? requestAnimationFrame(step) : 0;
        if (t === 1) self._bgVis();
      }
      this._raf = requestAnimationFrame(step);
    },
    fitAll: function (anim) {
      this.touched = false;
      if (this._from) { this._cancelAnim(); this.cam = Object.assign({}, this._from); this._apply(true); anim = true; }
      var BB = this.FIT, c = this._centerFor((BB[0] + BB[2]) / 2, (BB[1] + BB[3]) / 2, this.fitK);
      this.animateTo(c.cx, c.cy, this.fitK, anim ? 450 : 0);
    },
    /* hedef: id dizisi veya [x0,y0,x1,y1] */
    fitTo: function (t, o) {
      o = o || {};
      var bb = (t && typeof t[0] === 'number') ? t : this.Geom.bboxOf(t || []);
      if (!bb) return;
      var pad = o.pad == null ? 40 : o.pad, v = this._vis();
      var bw = Math.max(8, bb[2] - bb[0]), bh = Math.max(8, bb[3] - bb[1]);
      var k = Math.min((v.w - 2 * (o.padX || pad)) / bw, (v.h - 2 * pad) / bh);
      k = U.clamp(k, this.fitK, o.maxK || 14);
      this.touched = true;
      var c = this._centerFor((bb[0] + bb[2]) / 2, (bb[1] + bb[3]) / 2, k);
      this.animateTo(c.cx, c.cy, k, o.anim === false ? 0 : 480);
    },
    /* küçük çokgenleri bağlamıyla göster: en az minPx kadar büyüt */
    focusOn: function (ids, o) {
      o = o || {};
      var bb = this.Geom.bboxOf(ids);
      if (!bb) return;
      var big = Math.max(bb[2] - bb[0], bb[3] - bb[1]) * this.fitK;
      if (big >= (o.minPx || 90)) { this.fitAll(o.anim !== false); return; }
      var ctx = o.ctx || 2.6, cx = (bb[0] + bb[2]) / 2, cy = (bb[1] + bb[3]) / 2;
      var half = Math.max(bb[2] - bb[0], bb[3] - bb[1]) * ctx / 2;
      this.fitTo([cx - half, cy - half, cx + half, cy + half], { pad: 4, anim: o.anim });
    },
    zoomAt: function (f, sx, sy) {
      this._cancelAnim(); this.touched = true;
      var k = this._clampK(this.cam.k * f), a = this._toMap(sx, sy);
      this._set(a.x - (sx - this.W / 2) / k, a.y - (sy - this.H / 2) / k, k);
    },
    zoomBy: function (f) {
      var k = this._clampK(this.cam.k * f), v = this._vis(), a = this._toMap(v.cx, v.cy);
      this.touched = true;
      this.animateTo(a.x - (v.cx - this.W / 2) / k, a.y - (v.cy - this.H / 2) / k, k, 220);
    },
    _toMap: function (sx, sy) { return { x: this.cam.cx + (sx - this.W / 2) / this.cam.k, y: this.cam.cy + (sy - this.H / 2) / this.cam.k }; },
    clientToMap: function (cx, cy) { var r = this.host.getBoundingClientRect(); return this._toMap(cx - r.left, cy - r.top); },

    /* ---------------- etiketler ---------------- */
    setLabels: function (fn, o) {
      this.labelFn = fn;
      this.labelOpt = Object.assign({ size: 10.5, fit: 1.6 }, o || {});
      this.svg.style.setProperty('--fs', this.labelOpt.size);
      this._buildLabels(); this._labels();
    },
    _buildLabels: function () {
      var self = this;
      U.clear(this.gLbl); this.labels = [];
      if (!this.labelFn) return;
      var tbl = this.Geom.table();
      Object.keys(tbl).forEach(function (id) {
        var txt = self.labelFn(id);
        if (!txt) return;
        var c = self.labelOpt.cls && self.labelOpt.cls(id), f = tbl[id], el = s('text', { 'class': 'lbl' + (c ? ' ' + c : ''), x: f.lp[0], y: f.lp[1], 'data-for': id, lang: U.langOf(txt) }, txt);
        el.style.display = 'none';
        self.gLbl.appendChild(el);
        self.labels.push({ id: id, el: el, x: f.lp[0], y: f.lp[1], r: f.lp[2], ar: f.ar, w: txt.length * 0.6, on: false, force: false });
      });
      this.labels.sort(function (a, b) { return b.ar - a.ar; });
    },
    /* belirli id’lerin etiketini koşulsuz göster (cevap açıklandığında) */
    forceLabels: function (ids) {
      var set = new Set(ids || []);
      this.labels.forEach(function (L) { L.force = set.has(L.id); });
      this._labels();
    },
    _labels: function (zooming) {
      if (!this.labels.length) { this._lblBox = []; this._bgVis(zooming); return; }
      var k = this.cam.k, fs = this.labelOpt.size, fit = this.labelOpt.fit, hgt = fs * 1.2, placed = [], i, L, b, show, w, sx, sy, box, j;
      /* önce zorunlular */
      for (i = 0; i < this.labels.length; i++) {
        L = this.labels[i];
        if (L.force !== L.up) { L.up = L.force; if (!L.force) L.el.setAttribute('y', L.y); }
        if (!L.force) continue;
        /* zorunlu etiket küçük birimin üstünü kapatmasın: sığmıyorsa birimin tepesine çıkar */
        b = this.Geom.table()[L.id].bb;
        L.yy = L.r * k < 11 ? b[1] - 11 / k : L.y + (this.labelOpt.dy || 0) / k;     // dy: işaretin (hedef noktası) üstüne
        L.el.setAttribute('y', L.yy);
        w = L.w * fs; sx = L.x * k; sy = L.yy * k;
        placed.push([sx - w / 2 - 2, sy - hgt / 2, sx + w / 2 + 2, sy + hgt / 2]);
      }
      for (i = 0; i < this.labels.length; i++) {
        L = this.labels[i];
        show = L.force;
        if (!show && !this._far) {
          w = L.w * fs;
          show = (w / 2) <= L.r * k * fit + 3;
          if (show) {
            sx = L.x * k; sy = L.y * k;
            box = [sx - w / 2 - 2, sy - hgt / 2, sx + w / 2 + 2, sy + hgt / 2];
            for (j = 0; j < placed.length; j++) {
              b = placed[j];
              if (box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1]) { show = false; break; }
            }
            if (show) placed.push(box);
          }
        }
        if (show !== L.on) { L.on = show; L.el.style.display = show ? '' : 'none'; }
      }
      this._lblBox = placed;
      this._bgVis(zooming);
    },

    /* birim kümesinin ağırlık merkezine en yakın birimin kaydı (lp: iç noktası) */
    midOf: function (ids) {
      var tbl = this.Geom.table(), A = 0, x = 0, y = 0, best = null, bd = Infinity;
      ids.forEach(function (id) { var f = tbl[id]; if (f) { A += f.ar; x += f.lp[0] * f.ar; y += f.lp[1] * f.ar; } });
      if (!A) return null;
      x /= A; y /= A;
      ids.forEach(function (id) {
        var f = tbl[id], d; if (!f) return;
        d = Math.hypot(f.lp[0] - x, f.lp[1] - y) - f.lp[2] * 0.6;
        if (d < bd) { bd = d; best = f; }
      });
      return best;
    },
    /* bölge adları: her gruba tek etiket, bölgenin ağırlık merkezine en yakın birimin iç noktasına.
       groups: [{ t: ad, ids: [birim…], font: yazı örneği sınıfı (sp-…) }] · o: { size, until: kaç kat yakınlaşınca birim adlarına geçilsin } */
    setGroups: function (groups, o) {
      var self = this, tbl = this.Geom.table();
      o = o || {};
      U.clear(this.gGrp); this.groups = [];
      this.grpUntil = o.until || 2.1;
      var fs = this.grpFs = o.size || 14;
      this.svg.style.setProperty('--gfs', fs);
      (groups || []).forEach(function (gr) {
        var best = self.midOf(gr.ids), A = 0;
        if (!best) return;
        gr.ids.forEach(function (id) { if (tbl[id]) A += tbl[id].ar; });
        var words = String(gr.t).split(' '), lines = [gr.t];
        if (gr.t.length > 12 && words.length > 1) {
          var cut = 1, bw = Infinity;
          for (var i = 1; i < words.length; i++) { var m = Math.max(words.slice(0, i).join(' ').length, words.slice(i).join(' ').length); if (m < bw) { bw = m; cut = i; } }
          lines = [words.slice(0, cut).join(' '), words.slice(cut).join(' ')];
        }
        var el = s('text', { 'class': 'glb' + (gr.font ? ' ' + gr.font : ''), x: best.lp[0], y: best.lp[1] }, lines.map(function (t, i) {
          return s('tspan', { x: best.lp[0], dy: lines.length > 1 ? (i ? '1.12em' : '-.56em') : '0' }, t);
        }));
        self.gGrp.appendChild(el);
        self.groups.push({ el: el, x: best.lp[0], y: best.lp[1], ar: A, w: Math.max.apply(null, lines.map(function (t) { return t.length; })) * fs * 0.56, h: lines.length * fs * 1.15, on: true });
      });
      this.groups.sort(function (a, b) { return b.ar - a.ar; });
      this._groupVis(); this._labels();
    },
    _groupVis: function () {
      if (!this.groups.length) { this._far = false; this._grpBox = []; return; }
      var k = this.cam.k, far = k < this.fitK * this.grpUntil, placed = [];
      this._far = far;
      this.groups.forEach(function (q) {
        var sx = q.x * k, sy = q.y * k, box = [sx - q.w / 2 - 3, sy - q.h / 2, sx + q.w / 2 + 3, sy + q.h / 2], show = far;
        for (var i = 0; show && i < placed.length; i++) { var b = placed[i]; if (box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1]) show = false; }
        if (show) placed.push(box);
        if (show !== q.on) { q.on = show; q.el.style.display = show ? '' : 'none'; }
      });
      this._grpBox = placed;
    },

    /* ---------------- vurgu, iğne, çizgi ---------------- */
    highlight: function (ids, cls) {
      var self = this, tbl = this.Geom.table();
      (ids || []).forEach(function (id) {
        if (!tbl[id]) return;
        self.gHL.appendChild(s('path', { 'class': 'hl ' + cls, d: tbl[id].d }));
      });
    },
    clearHighlight: function (cls) {
      U.$$(cls ? '.hl.' + cls : '.hl', this.gHL).forEach(function (n) { n.parentNode.removeChild(n); });
    },
    addPin: function (x, y, cls) {
      var el = s('g', { 'class': 'pin ' + (cls || '') },
        s('path', { d: 'M0 0C-3.5-8-11-13.5-11-21a11 11 0 1 1 22 0C11-13.5 3.5-8 0 0z' }),
        s('circle', { cx: 0, cy: -21, r: 4 }));
      var P = { el: el, x: x, y: y, cls: cls || '' };
      this.pins.push(P);
      this.gOv.appendChild(el);
      this._pinXf();
      return P;
    },
    addMarker: function (x, y, cls) {
      var el = s('g', { 'class': 'mk ' + (cls || '') }, s('circle', { r: 8 }), s('circle', { r: 2.6, 'class': 'mk-dot' }));
      var P = { el: el, x: x, y: y, cls: cls || '', marker: true };
      this.pins.push(P);
      this.gOv.appendChild(el);
      this._pinXf();
      return P;
    },
    addLine: function (a, b, cls) {
      var el = s('line', { 'class': 'ln ' + (cls || ''), x1: a.x, y1: a.y, x2: b.x, y2: b.y });
      this.gOv.insertBefore(el, this.gOv.firstChild);
      return el;
    },
    /* ---------------- yol çizgileri ----------------
       paths: [[[x,y],…],…] harita birimi (Geom.toXY çıktısı), cls: 'rt-sel' (seçili, kalın) | 'rt-all' (ince, bağlam),
       label: yol numarası (yalnız seçiliye): çizginin ortasında küçük etiket, yakınlaşmadan bağımsız boyutta. */
    addRoute: function (paths, cls, label) {
      var d = paths.map(function (p) { return 'M' + p.map(function (q) { return q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join('L'); }).join('');
      var el = s('g', { 'class': 'rt ' + (cls || '') }, s('path', { 'class': 'rt-halo', d: d }), s('path', { 'class': 'rt-line', d: d }));
      this.gRt.appendChild(el);
      if (label) {
        /* en uzun parçanın yarı uzunluğundaki nokta */
        var best = paths[0], bl = -1;
        paths.forEach(function (p) { var L = 0; for (var i = 1; i < p.length; i++) L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); if (L > bl) { bl = L; best = p; } });
        var half = bl / 2, acc = 0, mx = best[0][0], my = best[0][1];
        for (var i = 1; i < best.length; i++) {
          var seg = Math.hypot(best[i][0] - best[i - 1][0], best[i][1] - best[i - 1][1]);
          if (acc + seg >= half) { var t = seg ? (half - acc) / seg : 0; mx = best[i - 1][0] + t * (best[i][0] - best[i - 1][0]); my = best[i - 1][1] + t * (best[i][1] - best[i - 1][1]); break; }
          acc += seg;
        }
        var w = Math.max(30, String(label).length * 7.6 + 14);
        var pill = s('g', { 'class': 'rt-pill ' + (cls || '') },
          s('rect', { x: -w / 2, y: -9, width: w, height: 18, rx: 9 }),
          s('text', { x: 0, y: 0 }, String(label)));
        this.gRt.appendChild(pill);
        this.pins.push({ el: pill, x: mx, y: my, cls: 'rt-pin ' + (cls || '') });
        this._pinXf();
      }
      return el;
    },
    clearRoutes: function (cls) {
      var match = function (n) { return !cls || (n.getAttribute('class') || '').split(' ').indexOf(cls) >= 0; };
      Array.prototype.slice.call(this.gRt.childNodes).forEach(function (n) { if (match(n)) n.parentNode.removeChild(n); });
      this.pins = this.pins.filter(function (P) { return !(P.cls.indexOf('rt-pin') === 0 && (!cls || P.cls.split(' ').indexOf(cls) >= 0)); });
    },
    _pinXf: function () {
      var u = 1 / this.cam.k;
      this.pins.forEach(function (P) {
        P.el.setAttribute('transform', 'translate(' + P.x.toFixed(2) + ' ' + P.y.toFixed(2) + ') scale(' + u.toFixed(5) + ')');
      });
    },
    clearOverlays: function (cls) {
      var keep = [];
      this.pins.forEach(function (P) {
        if (!cls || P.cls.split(' ').indexOf(cls) >= 0) { if (P.el.parentNode) P.el.parentNode.removeChild(P.el); } else keep.push(P);
      });
      this.pins = keep;
      U.$$(cls ? '.ln.' + cls : '.ln', this.gOv).forEach(function (n) { n.parentNode.removeChild(n); });
    },

    /* ---------------- haritanın üstündeki fotoğraflar ve bilgi balonu ----------------
       Fotoğraf iğnesi: küçük resim, ince çizgiyle ülkedeki yerine bağlı. Ülkenin tamamı görünürken resimler karayı kapatmayacak
       biçimde çevresine dizilir (_photoSpots); yakınlaştıkça yerlerinin üstüne çekilir.
       list: [{ key, photo: anahtar, title, x, y (harita birimi) }] · onPick(key) */
    setPhotos: function (list, onPick) {
      var self = this;
      U.clear(this.ovLn); U.clear(this.ovBt);
      this.photos = (list || []).map(function (x) {
        var ln = h('i', { 'class': 'mp-ln' }), dot = h('i', { 'class': 'mp-dot' });
        var bt = h('button', { type: 'button', 'class': 'mp', 'data-pin': '1', 'data-key': x.key, title: x.title, 'aria-label': x.title, onclick: function () { onPick(x.key); } }, g.Kit.thumb(x.photo));
        self.ovLn.appendChild(ln); self.ovLn.appendChild(dot); self.ovBt.appendChild(bt);
        return { key: x.key, x: x.x, y: x.y, bt: bt, ln: ln, dot: dot, on: false };
      });
      this._spots = '';
      this._photoLayout(); this._bgVis();
    },
    photoOn: function (key) {
      this.photos.forEach(function (p) {
        p.on = p.key === key;
        [p.bt, p.dot, p.ln].forEach(function (e) { e.classList.toggle('on', p.on); });
      });
    },
    /* ülkenin tamamı görünürken her resme bir yer: boş bir ızgaraya, toplam çizgi en kısa olacak biçimde (çizgiler kesişmez) */
    _photoSpots: function () {
      var P = this.photos, n = P.length, v = this._vis(), k = this.fitK, F = this.FIT, G = this.Geom, small = v.w < 440 || v.h < 400;
      var key = [n, Math.round(v.x0), Math.round(v.y0), Math.round(v.w), Math.round(v.h)].join();
      if (key === this._spots) return;
      this._spots = key;
      var hw = this._phw = small ? (n > 12 ? 18 : 21) : Math.round((n > 14 ? 28 : n > 9 ? 31 : 35) * U.clamp(Math.sqrt(v.w * v.h) / 720, 1, 1.4)), hh = this._phh = Math.round(hw * .75) + 1, gx = hw * 2 + (small ? 4 : 8), gy = hh * 2 + (small ? 4 : 8), m = small ? 5 : 12;
      var nx = Math.floor((v.w - 2 * m) / gx), ny = Math.floor((v.h - 2 * m) / gy), ox = v.cx - nx * gx / 2, oy = v.cy - ny * gy / 2;
      var tx = v.cx - (F[0] + F[2]) / 2 * k, ty = v.cy - (F[1] + F[3]) / 2 * k, cells = [], i, j, q, land, hid, tbl = G.table(), mids = Object.keys(tbl).map(function (id) { return [tbl[id].lp[0] * k + tx, tbl[id].lp[1] * k + ty]; });
      for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) {
        var cx = ox + (i + .5) * gx, cy = oy + (j + .5) * gy;
        if (cx + hw > this.W - 66 && cy - hh < (this.ins.b > 0 ? 122 : 186)) continue;                         // harita düğmeleri
        if (!this.ins.b && (cx - hw < v.x0 + 100 && cy + hh > v.y1 - 46 || v.x0 > 0 && cx - hw < v.x0 + 32 && Math.abs(cy - this.H / 2) < 34 + hh)) continue;   // ölçek, kart kulpu
        for (land = 0, q = 0; q < 15; q++) if (G.featureAt((cx + (q % 5 - 2) * hw * .48 - tx) / k, (cy + (Math.floor(q / 5) - 1) * hh * .85 - ty) / k)) land++;
        for (hid = 0, q = 0; q < mids.length && hid < 3; q++) if (Math.abs(mids[q][0] - cx) < hw + 3 && Math.abs(mids[q][1] - cy) < hh + 3) hid++;     // birimin ortası (adı) kapanmasın
        cells.push({ x: cx, y: cy, cost: land / 15 * (small ? 200 : 460) + hid * (small ? 70 : 150) });
      }
      if (cells.length < n) { P.forEach(function (p) { p.ox = 0; p.oy = -hh - 10; }); return; }
      var at = assign(P.map(function (p) {
        var ax = p.x * k + tx, ay = p.y * k + ty;
        return cells.map(function (c) { var dx = Math.abs(c.x - ax), dy = Math.abs(c.y - ay); return Math.hypot(dx, dy) + c.cost + (dx < hw + 4 && dy < hh + 4 ? 70 : 0); });
      }));
      P.forEach(function (p, i) { var c = cells[at[i]]; p.ox = c.x - (p.x * k + tx); p.oy = c.y - (p.y * k + ty); });
    },
    _photoLayout: function () {
      if (this.pop) this._popXf();
      this._ovMove();
      var P = this.photos, k = this.cam.k, n = P.length, it, i, j, a, b, moved;
      this._photoBox = [];
      if (!n) return;
      this._photoSpots();
      var hw = this._phw, hh = this._phh, t = U.clamp((k / this.fitK - 1.04) / 1.1, 0, 1), e = t * t * (3 - 2 * t);
      P.forEach(function (p) { p.ax = p.x * k; p.ay = p.y * k; p.px = p.ax + p.ox * (1 - e); p.py = p.ay + p.oy * (1 - e) + (-hh - 11) * e; });
      if (e > 0) for (it = 0; it < 60; it++) {
        moved = false;
        for (i = 0; i < n; i++) for (j = i + 1; j < n; j++) {
          a = P[i]; b = P[j];
          var dx = b.px - a.px || (i % 2 ? 1 : -1), dy = b.py - a.py || 1, ox = hw * 2 + 5 - Math.abs(dx), oy = hh * 2 + 5 - Math.abs(dy);
          if (ox <= 0 || oy <= 0) continue;
          moved = true;
          if (ox < oy) { ox *= dx < 0 ? -.5 : .5; a.px -= ox; b.px += ox; } else { oy *= dy < 0 ? -.5 : .5; a.py -= oy; b.py += oy; }
        }
        if (!moved) break;
      }
      this._photoBox = P.map(function (p) { return [p.px - hw, p.py - hh, p.px + hw, p.py + hh]; });
      P.forEach(function (p) {
        var dx = p.px - p.ax, dy = p.py - p.ay;
        p.bt.style.width = hw * 2 + 'px'; p.bt.style.height = hh * 2 + 'px';
        p.bt.style.transform = 'translate(' + (p.px - hw).toFixed(1) + 'px,' + (p.py - hh).toFixed(1) + 'px)';
        p.dot.style.transform = 'translate(' + p.ax.toFixed(1) + 'px,' + p.ay.toFixed(1) + 'px)';
        p.ln.style.width = Math.hypot(dx, dy).toFixed(1) + 'px';
        p.ln.style.transform = 'translate(' + p.ax.toFixed(1) + 'px,' + p.ay.toFixed(1) + 'px) rotate(' + Math.atan2(dy, dx).toFixed(4) + 'rad)';
      });
    },
    _ovMove: function () {
      if (!this.ovIn || (!this.photos.length && !this.pop)) return;
      var c = this.cam;
      this.ovIn.style.transform = 'translate(' + (this.W / 2 - c.cx * c.k).toFixed(1) + 'px,' + (this.H / 2 - c.cy * c.k).toFixed(1) + 'px)';
    },
    /* bilgi balonu: haritada seçilen birimin üstünde kısa kart */
    showPop: function (x, y, node) {
      this.hidePop();
      this.pop = { x: x, y: y, el: h('div', { 'class': 'map-pop', 'data-ui': '1', role: 'status' }, node) };
      this.ovIn.appendChild(this.pop.el);
      this._popXf(); this._ovMove();
    },
    hidePop: function () { if (this.pop) { if (this.pop.el.parentNode) this.pop.el.parentNode.removeChild(this.pop.el); this.pop = null; } },
    _popXf: function () {
      var p = this.pop, k = this.cam.k, v = this._vis(), w = p.el.offsetWidth, hh = p.el.offsetHeight, ox = this.W / 2 - this.cam.cx * k, oy = this.H / 2 - this.cam.cy * k;
      var sx = p.x * k + ox, sy = p.y * k + oy, below = sy - hh - 18 < v.y0 + 8 && (v.y1 - sy > sy - v.y0);
      var left = U.clamp(sx - w / 2, v.x0 + 10, Math.max(v.x0 + 10, v.x1 - w - 10));
      p.el.classList.toggle('is-below', below);
      p.el.style.setProperty('--px', U.clamp(sx - left, 16, w - 16).toFixed(1) + 'px');
      p.el.style.transform = 'translate(' + (left - ox).toFixed(1) + 'px,' + (U.clamp(below ? sy + 16 : sy - hh - 16, v.y0 + 8, Math.max(v.y0 + 8, v.y1 - hh - 8)) - oy).toFixed(1) + 'px)';
    },

    /* ---------------- küçük arayüz parçaları ---------------- */
    setHint: function (text) {
      if (!text) { this.hintEl.hidden = true; return; }
      this.hintEl.textContent = text; this.hintEl.hidden = false;
    },
    setLocatorTarget: function (id) {
      if (!this.locDot) return;
      if (!id) { this.locDot.setAttribute('cx', -500); this.locDot.setAttribute('cy', -500); return; }
      var f = this.Geom.table()[id];
      if (!f) return;
      this.locDot.setAttribute('cx', f.c ? f.c[0] : f.lp[0]); this.locDot.setAttribute('cy', f.c ? f.c[1] : f.lp[1]);
    },
    _locator: function () {
      if (!this.locEl) return;
      var show = this.cam.k > this.fitK * 1.7;
      this.locEl.hidden = !show;
      if (!show) return;
      var v = this._vis(), m = this._toMap(v.cx, v.cy), w = v.w / this.cam.k, hh = v.h / this.cam.k;
      this.locRect.setAttribute('x', (m.x - w / 2).toFixed(1)); this.locRect.setAttribute('y', (m.y - hh / 2).toFixed(1));
      this.locRect.setAttribute('width', w.toFixed(1)); this.locRect.setAttribute('height', hh.toFixed(1));
    },
    _scale: function () {
      if (!this.scaleEl) return;
      var lat = this.Geom.toLL(0, this.cam.cy).lat;
      var pxPerKm = this.cam.k * this.K / (111.32 * Math.cos(lat * Math.PI / 180));
      var opts = [5, 10, 20, 25, 50, 100, 200, 250, 500], km = 500, i;
      for (i = 0; i < opts.length; i++) if (opts[i] * pxPerKm >= 48) { km = opts[i]; break; }
      this.scaleEl.firstChild.style.width = Math.round(km * pxPerKm) + 'px';
      this.scaleEl.lastChild.textContent = km + ' km';
    },

    /* ---------------- olaylar ---------------- */
    _bind: function () {
      var self = this, el = this.host;
      this._on = [];
      function on(t, type, fn, opt) { t.addEventListener(type, fn, opt); self._on.push([t, type, fn, opt]); }
      on(el, 'pointerdown', function (e) { self._down(e); });
      on(el, 'pointermove', function (e) { self._move(e); });
      on(el, 'pointerup', function (e) { self._up(e, false); });
      on(el, 'pointercancel', function (e) { self._up(e, true); });
      on(el, 'pointerleave', function (e) { if (e.pointerType === 'mouse') self._hover(null, e); });
      on(el, 'wheel', function (e) { self._wheel(e); }, { passive: false });
      on(el, 'dblclick', function (e) {
        if (e.target.closest('[data-ui]')) return;
        var r = el.getBoundingClientRect(), sx = e.clientX - r.left, sy = e.clientY - r.top;
        var k = self._clampK(self.cam.k * 2), a = self._toMap(sx, sy);
        self.touched = true;
        self.animateTo(a.x - (sx - self.W / 2) / k, a.y - (sy - self.H / 2) / k, k, 260);
      });
      on(el, 'keydown', function (e) { self._key(e); });
      if (g.ResizeObserver) {
        this.ro = new ResizeObserver(function () { self._measure(false); });
        this.ro.observe(el);
      } else on(g, 'resize', function () { self._measure(false); });
    },
    _down: function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (e.target.closest && e.target.closest('[data-ui], [data-pin]')) return;
      this.ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      this._cancelAnim();
      if (this.ptrs.size === 1) {
        var t = e.target.closest ? e.target.closest('[data-id]') : null;
        this.drag = { id: e.pointerId, x0: e.clientX, y0: e.clientY, cx: this.cam.cx, cy: this.cam.cy, moved: false, hit: t ? t.getAttribute('data-id') : null };
      } else if (this.ptrs.size === 2) {
        var v = Array.from(this.ptrs.values()), r = this.host.getBoundingClientRect();
        var mx = (v[0].x + v[1].x) / 2 - r.left, my = (v[0].y + v[1].y) / 2 - r.top;
        this.pinch = { d0: Math.max(10, Math.hypot(v[0].x - v[1].x, v[0].y - v[1].y)), k0: this.cam.k, a: this._toMap(mx, my) };
        if (this.drag) this.drag.moved = true;
      }
    },
    _move: function (e) {
      var p = this.ptrs.get(e.pointerId);
      if (!p) { if (e.pointerType === 'mouse') this._hoverEvent(e); return; }
      p.x = e.clientX; p.y = e.clientY;
      if (this.ptrs.size === 1 && this.drag) {
        var dx = e.clientX - this.drag.x0, dy = e.clientY - this.drag.y0;
        if (!this.drag.moved && Math.hypot(dx, dy) > 5) {
          this.drag.moved = true;
          this.host.classList.add('is-drag');
          try { this.host.setPointerCapture(e.pointerId); } catch (_) { /* yok say */ }
        }
        if (this.drag.moved) {
          this.touched = true;
          this._hover(null, e);
          this._set(this.drag.cx - dx / this.cam.k, this.drag.cy - dy / this.cam.k, this.cam.k);
        }
      } else if (this.ptrs.size === 2 && this.pinch) {
        var v = Array.from(this.ptrs.values()), r = this.host.getBoundingClientRect();
        var mx = (v[0].x + v[1].x) / 2 - r.left, my = (v[0].y + v[1].y) / 2 - r.top;
        var k = this._clampK(this.pinch.k0 * Math.hypot(v[0].x - v[1].x, v[0].y - v[1].y) / this.pinch.d0);
        this.touched = true;
        this._set(this.pinch.a.x - (mx - this.W / 2) / k, this.pinch.a.y - (my - this.H / 2) / k, k);
      }
    },
    _up: function (e, cancelled) {
      if (!this.ptrs.delete(e.pointerId)) return;
      if (this.drag && this.drag.id === e.pointerId) {
        var d = this.drag; this.drag = null;
        this.host.classList.remove('is-drag');
        try { this.host.releasePointerCapture(e.pointerId); } catch (_) { /* yok say */ }
        if (!d.moved && !cancelled) this._click(d.hit, e); else if (d.moved && this.ins.l > 0) this._bgVis();
      }
      if (this.ptrs.size < 2) this.pinch = null;
      if (this.ptrs.size === 1) {
        var en = Array.from(this.ptrs.entries())[0];
        this.drag = { id: en[0], x0: en[1].x, y0: en[1].y, cx: this.cam.cx, cy: this.cam.cy, moved: true, hit: null };
      }
    },
    _click: function (id, e) {
      var pt = this.clientToMap(e.clientX, e.clientY);
      this.tipEl.hidden = true;
      if (this.o.onClick) this.o.onClick({ id: id, x: pt.x, y: pt.y, ev: e });
    },
    _wheel: function (e) {
      if (e.target.closest && e.target.closest('[data-ui]')) return;
      e.preventDefault();
      var r = this.host.getBoundingClientRect();
      var dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1);
      this.zoomAt(Math.exp(-dy * (e.ctrlKey ? 0.01 : 0.0022)), e.clientX - r.left, e.clientY - r.top);
    },
    _hoverEvent: function (e) {
      var t = e.target.closest ? e.target.closest('[data-id]') : null;
      this._hover(t ? t.getAttribute('data-id') : null, e);
    },
    _hover: function (id, e) {
      var changed = id !== this.hoverId;
      this.hoverId = id;
      if (changed && this.o.onHover) this.o.onHover(id);
      var txt = (id && this.o.tip) ? this.o.tip(id) : null;
      if (!txt || !e) { this.tipEl.hidden = true; return; }
      var r = this.host.getBoundingClientRect();
      if (this.tipEl.textContent !== txt) this.tipEl.textContent = txt;
      this.tipEl.hidden = false;
      var tw = this.tipEl.offsetWidth, th = this.tipEl.offsetHeight;
      var x = e.clientX - r.left + 14, y = e.clientY - r.top + 16;
      if (x + tw > this.W - 6) x = e.clientX - r.left - tw - 12;
      if (y + th > this.H - 6) y = e.clientY - r.top - th - 12;
      this.tipEl.style.transform = 'translate(' + Math.max(4, x) + 'px,' + Math.max(4, y) + 'px)';
    },
    _key: function (e) {
      if (e.target !== this.host) return;
      var step = 0.18, c = this.cam, w = this.W / c.k, hh = this.H / c.k, handled = true;
      this._cancelAnim();
      switch (e.key) {
        case '+': case '=': this.zoomBy(1.5); break;
        case '-': case '_': this.zoomBy(1 / 1.5); break;
        case '0': this.fitAll(true); break;
        case 'ArrowLeft': this.touched = true; this._set(c.cx - w * step, c.cy, c.k); break;
        case 'ArrowRight': this.touched = true; this._set(c.cx + w * step, c.cy, c.k); break;
        case 'ArrowUp': this.touched = true; this._set(c.cx, c.cy - hh * step, c.k); break;
        case 'ArrowDown': this.touched = true; this._set(c.cx, c.cy + hh * step, c.k); break;
        default: handled = false;
      }
      if (handled) e.preventDefault();
    },
    destroy: function () {
      this._disposed = true;
      LAST = { G: this.G, cam: Object.assign({}, this.cam), W: this.W, H: this.H, t: Date.now() };
      if (this.cfg) this.cfg.destroy();
      this._cancelAnim();
      if (this.ro) this.ro.disconnect();
      this._on.forEach(function (a) { a[0].removeEventListener(a[1], a[2], a[3]); });
      this._on = [];
      U.clear(this.relEl); U.clear(this.host);      // görseller serbest kalsın: sonraki harita yeniden kullanır
      this.host.classList.remove('map', 'is-drag', 'has-relief', 'map-nolbl', 'map-' + this.o.theme);
    }
  };

  MapView.addTheme = function (id, cfg) { THEMES[id] = cfg; };
  g.MapView = MapView;
})(typeof window !== 'undefined' ? window : globalThis);
