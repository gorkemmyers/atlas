/* places.js — levhada okunan ilçe, şehir ya da kasaba adından ile. Yalnız arama içindir: soru olmaz, haritada yazmaz.
   Listeler (js/places-<ülke>.js, üreten tools/build-places.cjs) ülke açılınca iner; js/lazy.js.
     Places.find('TR_PLACES', 'etimesgut', 8) → [{ name: 'Etimesgut', lat: '', id: '06' }]
   Yazım farkı aramayı bozmaz: harf işaretleri atılır, Türkçe ve İngilizce Latin yazılışı bir tutulur (Çeboksarı = Cheboksary, Hiroşima = Hiroshima). */
(function (g) {
  'use strict';
  var U = g.U, index = {};
  function key(t) {
    return U.fold(t).replace(/shch/g, 'sc').replace(/zh/g, 'j').replace(/kh/g, 'h').replace(/([cs])h/g, '$1').replace(/y/g, 'i').replace(/['’`.-]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function build(name) {
    var src = g[name], list = [];
    if (!src) return null;
    Object.keys(src).forEach(function (id) {
      src[id].split(',').forEach(function (x) {
        var p = x.split('=');
        list.push({ name: p[0], lat: p[1] || '', id: id, a: key(p[0]), b: p[1] ? key(p[1]) : '' });
      });
    });
    return list;
  }
  /* levhada adın yanında yazan tür sözcükleri: Kab. Banyumas, H. Krông Pắc, г. Сызрань, Etimesgut Belediyesi, 고성군 */
  var KIND = /^(kabupaten|kab|kota|kecamatan|kec|huien|h|thi xa|tx|thanh pho|tp|г|город) | (belediiesi|belediie|ilcesi)$/g;
  function score(t, q) { return !t ? 0 : t === q ? 4 : t.indexOf(q) === 0 ? 3 : t.indexOf(' ' + q) > 0 ? 2 : q.length > 3 && t.indexOf(q) > 0 ? 1 : 0; }
  g.Places = {
    find: function (name, text, max) {
      var q = key(text), list = q && !/^[\d ()+]*$/.test(q) ? index[name] || (index[name] = build(name)) : null;
      if (!list || q.length < 2 && q.charCodeAt(0) < 0x3000) return [];
      var hit = rank(list, q);
      if (!hit.length) { var q2 = key(String(text).normalize('NFC').replace(/(..)[시군구]$/, '$1')).replace(KIND, '').trim(); if (q2 && q2 !== q) hit = rank(list, q2); }
      return hit.slice(0, max || 8).map(function (y) { return { name: y.x.name, lat: y.x.lat, id: y.x.id, exact: y.s === 4 }; });
    }
  };
  function rank(list, q) {
    return list.map(function (x) { return { x: x, s: Math.max(score(x.a, q), score(x.b, q)) }; }).filter(function (y) { return y.s; })
      .sort(function (a, b) { return b.s - a.s || a.x.name.length - b.x.name.length; });
  }
})(typeof window !== 'undefined' ? window : globalThis);
