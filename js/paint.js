/* paint.js — Vietnam: harita renkleri (bölge · il adı kalıbı · alan kodu), lejantları ve etiket metinleri */
(function (g) {
  'use strict';
  var D = g.VN_DATA, B = g.Bank, Nm = g.Names, P = D.provinces;

  var famIdx = {};
  D.families.forEach(function (f, i) { famIdx[f.k] = i; });
  function famOfArea(a) { return a.slice(0, 2); }

  /* il → renk sınıfı */
  function cls(mode, id) {
    var o = D.pById[id], f;
    if (!o) return '';
    if (mode === 'names') { f = Nm.famOf(id); return f ? f.cls : 'qn'; }
    return 'q' + (mode === 'area' ? famIdx[famOfArea(o.area)] : B.regIdx[o.region]);
  }

  /* lejant: [{cls, label, sub, ids}] */
  function legend(mode) {
    function idsOf(fn) { return P.filter(fn).map(function (o) { return o.id; }); }
    if (mode === 'names') {
      return Nm.FAMS.map(function (f) {
        return { cls: f.cls, label: f.label, sub: f.sub, fam: f.id, ids: idsOf(function (o) { var ff = Nm.famOf(o.id); return !!ff && ff.id === f.id; }) };
      }).filter(function (x) { return x.ids.length; });
    }
    if (mode === 'area') {
      return D.families.map(function (f, i) {
        return { cls: 'q' + i, label: f.k + (f.k === '24' || f.k === '28' ? '' : 'x'), sub: f.tr.split(' (')[0].split(' + ')[0], ids: idsOf(function (o) { return famOfArea(o.area) === f.k; }) };
      });
    }
    return D.regions.map(function (r) { return { cls: 'q' + B.regIdx[r.id], label: r.short, sub: r.vi, ids: idsOf(function (o) { return o.region === r.id; }) }; });
  }

  /* harita etiketi: il adı ya da alan kodu */
  function labelFn(mode) {
    return function (id) { var o = D.pById[id]; return !o ? null : mode === 'area' ? B.A0(o.area) : B.shortName(o); };
  }

  g.Paint = { cls: cls, legend: legend, labelFn: labelFn, famOfArea: famOfArea, famIdx: famIdx };
})(typeof window !== 'undefined' ? window : globalThis);
