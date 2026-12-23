/* daily.js — Günün turu (#gunluk): her gün herkese aynı beş ipucu, beş ayrı ülke.
   Ülke söylenir, bölgesi haritada bulunur. Sorular tarihten türetilir (sunucu yok), sonuç bu tarayıcıda saklanır. */
(function (g) {
  'use strict';
  var U = g.U, UI = g.UI, R = g.Regions, Store = g.Store, SRS = g.SRS, Play = g.Play, h = U.h, N = 5;

  /* ülke başına kullanılacak ipucu türleri (yazılmayan ülkede hepsi) */
  var TYPES = { vietnam: ['phone', 'sign'] };

  function state() { return (Store.data.daily = Store.data.daily || { last: null, days: {} }); }
  function regionsOf(day) { return U.seeded('ulke:' + day, function () { return U.shuffle(R.list.map(function (r) { return r.id; }).sort()).slice(0, N); }); }
  function roundOf(day, i) {
    var rid = regionsOf(day)[i], spec = Play.spec(rid);
    return U.seeded('tur:' + day + ':' + i, function () {
      var types = TYPES[rid] || spec.types.map(function (t) { return t.v; });
      types = types.filter(function (t) { return spec.ids.some(function (id) { return spec.hasClue(t, id); }); });
      var type = U.pick(types), id = U.pick(spec.ids.filter(function (x) { return spec.hasClue(type, x); })), clue = spec.clue(type, id);
      clue.hints = [];
      return { spec: spec, id: id, clue: clue };
    });
  }
  function streak() {
    var days = state().days, n = 0, d = new Date();
    function key(x) { return x.getFullYear() + '-' + ('0' + (x.getMonth() + 1)).slice(-2) + '-' + ('0' + x.getDate()).slice(-2); }
    if (days[key(d)] == null) d.setDate(d.getDate() - 1);
    while (days[key(d)] != null) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function trDate(day) { var a = day.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' }); }

  g.Daily = {
    today: function () {
      var day = U.today(), s = state(), done = !!(s.last && s.last.d === day);
      return { day: day, regions: regionsOf(day), count: N, done: done, score: done ? s.last.score : 0, max: N * 5000 };
    },
    round: roundOf, regionsOf: regionsOf
  };

  function mount(root, app) {
    var day = U.today(), L = app.layout(root, { w: 'photo' }), sheet = L.sheet, st = state(), counted = !(st.last && st.last.d === day);
    var top = h('div', { 'class': 'p-top' }), body = h('div', { 'class': 'p-body' });
    L.panel.appendChild(top); L.panel.appendChild(body);
    var gm = new Play.Game(app, L, top, body, {
      total: N, country: true, diff: function () { return 'mid'; },
      round: function (i) { return roundOf(day, i); },
      onRound: function () {
        if (gm.game().rounds.length) return;
        body.appendChild(h('p', { 'class': 'micro' }, counted ? 'Her gün herkese aynı beş ipucu gelir. Ülkeyi biz söylüyoruz, bölgesini sen buluyorsun. İpucu düğmesi yok.' : 'Bugünkü sonucun kayıtlı; bu oyun sayılmaz.'));
      },
      quitText: 'Şimdi çıkarsan bugünkü turu baştan oynarsın.',
      onQuit: function () { app.go('ana'); },
      onEnd: function (game) {
        if (counted) {
          st.last = { d: day, score: game.score, r: game.rounds.map(function (r) { return { s: r.score, km: Math.round(r.km * 10) / 10, ok: r.ok, x: Math.round(r.pt.x * 10) / 10, y: Math.round(r.pt.y * 10) / 10 }; }) };
          st.days[day] = game.score;
          var ks = Object.keys(st.days).sort(); while (ks.length > 200) delete st.days[ks.shift()];
          Store.flush();
        }
        result(game);
        counted = false;
      }
    });

    /* kayıtlı sonuçtan turları yeniden kur: ipuçları tarihten, iğneler kayıttan gelir */
    function saved() {
      var game = { score: st.last.score, rounds: st.last.r.map(function (x, i) {
        var rd = roundOf(day, i), sp = rd.spec, best = null;
        rd.accept = rd.clue.accept && rd.clue.accept.length ? rd.clue.accept : [rd.id];
        rd.pt = { x: x.x, y: x.y }; rd.guessed = sp.geom.featureAt(x.x, x.y); rd.ok = x.ok; rd.km = x.km; rd.score = x.s;
        rd.accept.forEach(function (id) { var d = sp.geom.distToFeature(x.x, x.y, id); if (!best || d.km < best.d.km) best = { id: id, d: d }; });
        rd.best = best.id; rd.edge = { x: best.d.x, y: best.d.y };
        return rd;
      }) };
      result(game);
    }
    function shareText(game) {
      var url = ''; try { url = location.protocol === 'file:' ? (g.ATLAS_CONFIG || {}).siteUrl + '/#gunluk' : location.origin + location.pathname.replace(/index\.html$/, '') + '#gunluk'; } catch (e) { /* yok say */ }
      return 'Atlas günün turu, ' + trDate(day) + '\n' + U.fmtInt(game.score) + ' / ' + U.fmtInt(N * 5000) + '  ' + game.rounds.map(function (r) { return r.ok ? '🟩' : r.score >= 2500 ? '🟨' : '🟥'; }).join('') + '\n' + url;
    }
    function result(game) {
      var ok = game.rounds.filter(function (r) { return r.ok; }).length, days = streak(), max = N * 5000;
      U.clear(top); U.clear(body); L.size('stat'); U.toPanel(null);
      top.appendChild(h('div', { 'class': 'p-title' }, h('h2', {}, 'Günün turu'), h('div', { 'class': 'p-meta' }, trDate(day))));
      var tot = h('b', {}, U.fmtInt(game.score));
      body.appendChild(h('div', { 'class': 'sum-head' }, UI.ring(game.score / max, 104, 'Puan oranı'),
        h('div', { 'class': 'sum-stats' },
          h('div', {}, tot, h('small', {}, U.fmtInt(max) + ' üzerinden')),
          h('div', {}, h('b', {}, ok + ' / ' + N), h('small', {}, 'tam yerinde')),
          days > 1 ? h('div', {}, h('b', {}, days), h('small', {}, 'gün üst üste')) : null)));
      if (counted) UI.countUp(tot, 0, game.score, 680);
      body.appendChild(UI.sec('Turlar', Play.roundList(game, gm, sheet, { country: true }),
        h('p', { 'class': 'micro' }, 'Haritasını görmek için tura dokun. Yeni tur yarın gelir.')));
      var worst = game.rounds.slice().sort(function (a, b) { return a.score - b.score; })[0];
      if (worst && worst.score < 5000) {
        var wr = R.byId[worst.spec.rid];
        body.appendChild(h('a', { 'class': 'now tone-' + wr.tone, href: '#' + wr.id }, h('i', { 'class': 'rbadge' }, wr.code),
          h('span', { 'class': 'now-t' }, h('b', {}, wr.name + ' çalış'), h('small', {}, 'Bugün en çok puanı burada kaybettin')), UI.icon('chev', 20)));
      }
      L.foot([
        h('button', { type: 'button', 'class': 'btn btn-primary', id: 'day-share', onclick: function () {
          var txt = shareText(game);
          if (navigator.share && app.mode === 'sheet') { navigator.share({ text: txt }).catch(function () { }); return; }
          U.copy(txt).then(function (y) { UI.toast(y ? 'Sonuç kopyalandı' : 'Kopyalanamadı', y ? null : 'bad'); });
        } }, UI.icon('copy', 18), 'Sonucu paylaş'),
        h('a', { 'class': 'btn', href: '#ana' }, 'Ana sayfa')]);
      sheet.snap('half');
      gm.draw(game.rounds[0], false);
    }

    if (counted) gm.start(); else saved();
    return { destroy: function () { gm.destroy(); } };
  }

  g.Views = g.Views || {};
  g.Views.daily = { mount: mount };
})(typeof window !== 'undefined' ? window : globalThis);
