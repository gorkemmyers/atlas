/* hints.js — Vietnam ipuçları: her soru için bir ile üç adım, cevabı söylemeden yaklaştırır.
   Bir adım: { k: etiket, t: metin, ids?: haritada vurgulanacak iller } */
(function (g) {
  'use strict';
  var D = g.VN_DATA, G = g.VN_GEO, Nm = g.Names, P = D.provinces, pBy = D.pById;
  function short(o) { return o.vi.replace(/^TP\.\s*/, ''); }
  function ids(fn) { return P.filter(fn).map(function (p) { return p.id; }); }
  function inRegion(rid) { return ids(function (p) { return p.region === rid; }); }

  function regionStep(p) { return { k: 'Bölge', t: D.regionById[p.region].tr, ids: inRegion(p.region) }; }
  function nbStep(p) {
    var nb = G.p[p.id].nb;
    return { k: 'Komşular', t: nb.slice(0, 6).map(function (x) { return short(pBy[x]); }).join(', '), ids: nb.slice() };
  }
  /* 02x ailesi: ilk iki hane */
  function codeStep(p) {
    var k = p.area.slice(0, 2), s = Nm.AREA.sweep.filter(function (x) { return x.k === k; })[0];
    return { k: '0' + k + (p.area.length > 2 ? 'x' : ''), t: s.t + '. ' + s.n + '.', ids: ids(function (x) { return x.area.slice(0, 2) === k; }) };
  }
  /* aynı ailede numarası en yakın iki il */
  function nearStep(p) {
    var v = +p.area, near = P.filter(function (x) { return x.id !== p.id && x.area.length === 3 && x.area.slice(0, 2) === p.area.slice(0, 2); })
      .sort(function (a, b) { return Math.abs(a.area - v) - Math.abs(b.area - v); }).slice(0, 2).sort(function (a, b) { return a.area - b.area; });
    return near.length ? { k: 'Yakın kodlar', t: near.map(function (x) { return '0' + x.area + ' ' + short(x); }).join(', '), ids: near.map(function (x) { return x.id; }) } : null;
  }
  function placeStep(name) {
    var w = D.norm(String(name).split(/[\s–-]+/)[0]), c = Nm.PLACE_CUES.filter(function (x) { return x.re.test(w); })[0];
    if (!c) return null;
    var rs = c.regions || (c.half === 'N' ? Nm.NORTH : Nm.SOUTH);
    return { k: 'Ad', t: c.t, ids: ids(function (p) { return rs.indexOf(p.region) >= 0; }) };
  }

  function forQuestion(q) {
    var ix = q.key.indexOf(':'), kind = q.key.slice(0, ix), rest = q.key.slice(ix + 1), m = /^(.+)#(\d+)$/.exec(rest), p = pBy[m ? m[1] : rest], out = [];
    switch (kind) {
      case 'a2p': out = p.area.length === 3 ? [codeStep(p), nearStep(p), nbStep(p)] : [{ k: 'Kod', t: 'İki haneli kod yalnızca ülkenin en büyük iki şehrinde var.' }, regionStep(p)]; break;
      case 'loc': out = [{ k: 'Ad', t: Nm.info(p.id).tell }, regionStep(p), nbStep(p)]; break;
      case 'cap': out = [regionStep(p), nbStep(p)]; break;
      case 'plc': out = [placeStep(p.places[+m[2]]), regionStep(p), nbStep(p)]; break;
      case 'nm2m': {
        var f = Nm.famOf(p.id), mates = Nm.famIds(f.id).filter(function (x) { return x !== p.id; });
        out = f.id === 'wish' || f.id === 'trap' || f.id === 'solo' || !mates.length ? [nbStep(p)] : [{ k: 'Aynı kalıp', t: mates.slice(0, 4).map(function (x) { return short(pBy[x]); }).join(', '), ids: mates }];
        break;
      }
      case 'syl': { var it = Nm.sylqById[rest]; out = [{ k: 'Örnek il', t: short(pBy[it.ids[0]]), ids: [it.ids[0]] }]; break; }
      case 'regloc': { var rs = inRegion(rest); out = [{ k: 'Örnek il', t: short(pBy[rs[0]]), ids: [rs[0]] }]; break; }
    }
    /* cevap adımların metninde geçmesin */
    var hide = kind === 'a2p' || kind === 'cap' || kind === 'plc' ? Nm.variantsOf(p) : null;
    return out.filter(Boolean).map(function (s) { return hide ? { k: s.k, t: Nm.maskText(s.t, hide), ids: s.ids } : s; });
  }

  g.Hints = { forQuestion: forQuestion };
})(typeof window !== 'undefined' ? window : globalThis);
