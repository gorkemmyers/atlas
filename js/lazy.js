/* lazy.js — sınırlar ve yol çizgileri büyük dosyalardır; ülke açılınca iner (ilk açılış üçte bire iner).
   Diğer dosyalar VN_GEO, BR_GEO … değişkenlerini yüklenirken yakalar; bu yüzden önce boş bir kap konur, veri gelince aynı kap doldurulur.
     Lazy.ready([ülke…]) → hepsi hazır mı     Lazy.load([ülke…]) → Promise     Lazy.files() → bütün dosyalar (araçlar için)
   names: levhada okunan ilçe ve şehir adları (js/places.js); harita açıldıktan sonra arkadan iner.
   Dosyalar önceden yüklenmişse (tek dosyalık sürüm, testler) hiçbir şey indirilmez. */
(function (g) {
  'use strict';
  var SETS = {
    vietnam: { v: 'VN_GEO', files: ['geo.js'], names: 'places-vietnam.js' },
    guneyasya: { v: 'AS_GEO', files: ['geo-asia.js'], names: 'places-guneyasya.js' },
    russia: { v: 'RU_GEO', files: ['geo-russia.js', 'routes-russia.js'], names: 'places-russia.js' },
    turkiye: { v: 'TR_GEO', files: ['geo-turkiye.js', 'routes-turkiye.js'], names: 'places-turkiye.js' },
    japan: { v: 'JP_GEO', files: ['geo-japan.js'], names: 'places-japan.js' },
    indonesia: { v: 'ID_GEO', files: ['geo-indonesia.js'], names: 'places-indonesia.js' },
    brazil: { v: 'BR_GEO', files: ['geo-brazil.js'], names: 'places-brazil.js' },
    mexico: { v: 'MX_GEO', files: ['geo-mexico.js'], names: 'places-mexico.js' },
    guneykore: { v: 'KR_GEO', files: ['geo-guneykore.js'], names: 'places-guneykore.js' }
  }, WORLD = 'world-geo.js';
  var me = g.document && g.document.currentScript, ver = me && me.src && me.src.indexOf('?') > 0 ? me.src.slice(me.src.indexOf('?')) : '';
  var got = {}, wait = {};      // got[ülke] hazır · wait[dosya] süren indirme

  Object.keys(SETS).forEach(function (id) {
    var v = SETS[id].v;
    if (g[v]) got[id] = true; else g[v] = { p: {} };
  });

  function script(file) {
    if (!wait[file]) {
      wait[file] = new Promise(function (ok, no) {
        var s = g.document.createElement('script');
        s.src = 'js/' + file + ver;
        s.onload = function () { ok(); };
        s.onerror = function () { wait[file] = null; s.remove(); no(new Error(file)); };
        g.document.head.appendChild(s);
      });
    }
    return wait[file];
  }
  function one(id) {
    var S = SETS[id], box = g[S.v];
    if (got[id] && g.WORLD_GEO) return Promise.resolve();
    return Promise.all((got[id] ? [] : S.files).concat(g.WORLD_GEO ? [] : WORLD).map(script)).then(function () {
      if (got[id]) return;
      var real = g[S.v];
      if (real !== box && real.K) { Object.keys(real).forEach(function (k) { box[k] = real[k]; }); g[S.v] = box; }
      got[id] = true;
      if (S.names) script(S.names).catch(function () {});      // yer adları yalnız aramada gerekir: harita onu beklemez
    });
  }

  g.Lazy = {
    ready: function (ids) { return !ids.length || !!g.WORLD_GEO && ids.every(function (id) { return got[id]; }); },
    load: function (ids) { return Promise.all(ids.map(one)); },
    files: function () { return Object.keys(SETS).reduce(function (a, id) { return a.concat(SETS[id].files, SETS[id].names || []); }, [WORLD]); }
  };
})(typeof window !== 'undefined' ? window : globalThis);
