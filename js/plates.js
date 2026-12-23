/* plates.js — Japon elektrik direği levhaları: her şirketin levha biçimi, direğin üstünde küçük bir çizim olarak.
   Kart satırında (Guide) ve soruda (Play) aynı çizim görünür. Şematiktir: biçim, yazı yönü, yaslanma ve renk belgelenmiştir
   (topluluk rehberleri + Vikipedi 電柱番号札); sayı ve adlar örnektir, logolar bilerek ayrıntısızdır. */
(function (g) {
  'use strict';
  var U = g.U, s = U.s;
  var INK = '#1d2b30', MUT = '#8d999c', JP = '"Hiragino Sans", "Yu Gothic", "Noto Sans JP", "Noto Sans CJK JP", "Meiryo", sans-serif';

  function R(x, y, w, h, fill, rx, o) { return s('rect', Object.assign({ x: x, y: y, width: w, height: h, rx: rx || 0, fill: fill }, o || {})); }
  function T(x, y, t, size, o) {
    o = o || {};
    return s('text', { x: x, y: y, 'font-size': size, 'font-weight': o.w || 700, 'text-anchor': o.a || 'middle', fill: o.c || INK, 'font-family': o.jp ? JP : null, 'fill-opacity': o.o || null }, t);
  }
  function line(x1, y1, x2, y2, c, w) { return s('line', { x1: x1, y1: y1, x2: x2, y2: y2, stroke: c || MUT, 'stroke-width': w || 1 }); }
  /* direk + üstündeki levha (gölge, ince kenar) */
  function scene(label, w, hh, kids) {
    return s('svg', { 'class': 'jpp', viewBox: '0 0 ' + w + ' ' + hh, role: 'img', 'aria-label': label },
      R(w / 2 - 25, 0, 50, hh, '#b9c1c1'), R(w / 2 - 25, 0, 13, hh, '#cdd4d3'), R(w / 2 + 14, 0, 11, hh, '#a3adad'), kids);
  }
  function plate(x, y, w, h, fill, rx) { return [R(x + 1, y + 2, w, h, '#000', rx == null ? 3 : rx, { 'fill-opacity': .18 }), R(x, y, w, h, fill || '#fff', rx == null ? 3 : rx, { stroke: '#7f8b8d', 'stroke-width': .8 })]; }

  var P = {
    'jp-hkd': function () { return scene('Dikey levhada alt alta sayılar', 120, 104, [plate(34, 6, 52, 92), T(60, 21, '21', 12), T(60, 34, '05', 12), T(60, 47, '33', 12), line(40, 52, 80, 52), T(60, 73, '47', 23, { w: 800 }), T(60, 93, '12', 23, { w: 800 })]); },
    'jp-toh': function () { return scene('Yatay levhada logo, kanji ve büyük sayı', 120, 104, [plate(6, 22, 108, 60, '#eceeed'), s('circle', { cx: 19, cy: 35, r: 7, fill: 'none', stroke: MUT, 'stroke-width': 1.4 }), T(30, 40, '大町線', 13, { a: 'start', jp: 1 }), T(60, 75, '12', 32, { w: 800 })]); },
    'jp-tep': function () { return scene('Dikey levhada yatay kanji', 120, 104, [plate(33, 8, 54, 88), T(60, 46, '中央', 21, { jp: 1 }), line(39, 55, 81, 55), T(60, 79, '3-12', 17)]); },
    'jp-chu': function () { return scene('Köşeleri yuvarlak levha', 120, 104, [plate(33, 5, 54, 94, '#f4d59a', 24), s('circle', { cx: 60, cy: 25, r: 7, fill: 'none', stroke: '#9b7f45', 'stroke-width': 1.4 }), T(60, 62, '45', 28, { w: 800 }), T(60, 82, 'A-8', 13)]); },
    'jp-hrk': function () { return scene('Yatay levhada sol üstte dört haneli sayı', 120, 104, [plate(5, 27, 110, 50), T(13, 41, '4321', 13, { a: 'start', w: 800 }), s('circle', { cx: 101, cy: 40, r: 7.5, fill: 'none', stroke: MUT, 'stroke-width': 1.3 }), s('path', { d: 'M102.500 34l-4.500 7h3.400l-1.800 5 5-7h-3.400z', fill: INK }), T(60, 70, 'I 2500', 24, { w: 800 })]); },
    'jp-kan': function () { return scene('Dikey levhada alt alta katakana', 120, 104, [plate(37, 4, 46, 96), T(60, 26, 'ミ', 21, { jp: 1 }), T(60, 49, 'ナ', 21, { jp: 1 }), T(60, 72, 'ト', 21, { jp: 1 }), line(43, 79, 77, 79), T(60, 94, '8', 14)]); },
    'jp-chg': function () { return scene('Yatay levhada sağa yaslı katakana', 120, 104, [plate(5, 12, 110, 36), T(109, 38, 'ニシマチ', 18, { a: 'end', jp: 1 }), plate(5, 56, 110, 38), T(60, 68, 'EnerGia', 9, { c: MUT, w: 600 }), T(12, 87, '西町 12', 16, { a: 'start', jp: 1 })]); },
    'jp-shk': function () { return scene('Yatay levhada sola yaslı katakana', 120, 104, [plate(5, 22, 110, 60), s('path', { d: 'M13 29h12v12h-12zM19 29v12M13 35h12', fill: 'none', stroke: MUT, 'stroke-width': 1.3 }), T(13, 63, 'ニシマチ', 19, { a: 'start', jp: 1 }), T(13, 76, '四国電力', 8, { a: 'start', jp: 1, c: MUT, w: 500 })]); },
    'jp-kyu': function () { return scene('Tek katakana harfi ve sayı', 120, 104, [plate(33, 5, 54, 94), T(60, 45, 'カ', 36, { jp: 1, w: 800 }), T(60, 84, '113', 26, { w: 800 })]); },
    'jp-oki': function () { return scene('Yatay çizgilerle bölünmüş levha', 120, 104, [plate(18, 6, 84, 92), ['12', '07', '48', '9'].map(function (n, i) { var y = 6 + i * 23; return [i ? line(18, y, 102, y, INK, 1) : null, T(25, y + 16, 'No.', 10, { a: 'start', w: 600 }), T(96, y + 18, n, 17, { a: 'end', w: 800 })]; })]); }
  };
  g.Plates = { has: function (id) { return !!P[id]; }, el: function (id) { return P[id] ? P[id]() : null; } };
})(typeof window !== 'undefined' ? window : globalThis);
