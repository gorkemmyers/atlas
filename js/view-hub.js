/* view-hub.js — Ana sayfa: dünya haritası (Pasifik ortada), bugünkü iş, ülke levhaları, yedek */
(function (g) {
  'use strict';
  var U = g.U, UI = g.UI, Store = g.Store, SRS = g.SRS, R = g.Regions, h = U.h;

  /* km taşlarının yeri [boylam, enlem, adı solda mı]. Yeni ülke eklerken buraya bir satır, css'e .pl-<ülke> boyutu, tools/build-relief.py ile görseller. */
  var PIN = {
    turkiye: [35, 38], russia: [97, 60], guneyasya: [79, 21], vietnam: [108, 13.5], indonesia: [115, -4],
    guneykore: [127, 35.5, 1], japan: [139.5, 37], mexico: [-102, 22], brazil: [-52, -13, 1]
  };
  function badge(r) { return h('i', { 'class': 'rbadge tone-' + r.tone }, r.code); }
  function img(cls, name, eager) {
    return h('img', { 'class': cls, src: U.asset('assets/relief/' + name + '.webp'), alt: '', decoding: 'async', loading: eager ? 'eager' : 'lazy', draggable: 'false' });
  }
  function pct(v) { return v.toFixed(2) + '%'; }
  function pin(r, inset) {
    var at = PIN[r.id];
    if (!at) return null;
    var lon = at[0] < -20 ? at[0] + 360 : at[0], lat = at[1], am = lon > 200;
    var el = h('a', { 'class': 'wh-pin' + (am ? ' is-am' : '') + (at[2] ? ' is-l' : ''), href: '#' + r.id, 'aria-label': r.name + ': ' + r.line }, badge(r), h('span', {}, r.name));
    el.style.setProperty('--x1', pct((lon - 14) / 316 * 100)); el.style.setProperty('--y1', pct((78 - lat) / 128 * 100));
    el.style.setProperty('--x2', pct(inset ? (lon - 238) / 92 * 100 : (lon - 22) / 128 * 100)); el.style.setProperty('--y2', pct(inset ? (42 - lat) / 80 * 100 : (76 - lat) / 92 * 100));
    return el;
  }

  function mount(root, app) {
    var page = h('div', { 'class': 'page', id: 'hub' });
    root.appendChild(page);

    function hero() {
      var am = R.list.filter(function (r) { var p = PIN[r.id]; return p && p[0] < -20; });
      return h('section', { 'class': 'wh', 'aria-label': 'Dünya haritası' },
        h('div', { 'class': 'wh-stage' }, img('wh-img', 'world', true), R.list.map(function (r) { return pin(r); }),
          am.length ? h('div', { 'class': 'wh-inset' }, img('wh-img', 'world', true), am.map(function (r) { return pin(r, true); })) : null),
        h('div', { 'class': 'wh-copy' },
          h('h1', {}, 'Ülkeyi bildin, sıra bölgesinde'),
          h('p', { 'class': 'lead' }, 'Tabela, yol numarası, alan kodu ve bitki örtüsünden bölge bulmayı çalış. GeoGuessr için, Türkçe ve ücretsiz.'),
          dayBtn()));
    }
    function dayBtn() {
      var t = g.Daily.today();
      return h('div', { 'class': 'wh-day' },
        h('a', { 'class': 'btn btn-primary btn-lg', href: '#gunluk', id: 'hub-daily' }, UI.icon('pin', 20), t.done ? 'Bugünkü sonucun' : 'Günün turunu oyna'),
        h('span', {}, t.done ? h('b', {}, U.fmtInt(t.score)) : null, t.done ? ' / ' + U.fmtInt(t.max) + ' puan' : 'Beş ülkeden beş ipucu, herkese aynı'));
    }

    /* kaldığın yer + bugünkü sayılar (ilk gelende boş) */
    function nowRow() {
      var st = Store.data.stats, last = R.last(), out = [];
      if (last) {
        out.push(h('a', { 'class': 'now', id: 'hub-cont', href: '#' + last.canon }, badge(last.region),
          h('span', { 'class': 'now-t' }, h('b', {}, last.region.short + ', ' + last.section.label), h('small', {}, 'Kaldığın yer')), UI.icon('chev', 20)));
      }
      if (st.answered) {
        out.push(h('div', { 'class': 'now now-kpis' },
          h('div', {}, h('b', {}, SRS.today()), h('small', {}, 'bugünkü soru')),
          h('div', {}, h('b', {}, SRS.streak()), h('small', {}, 'gün üst üste')),
          h('div', {}, h('b', {}, U.fmtPct(st.correct / st.answered)), h('small', {}, 'doğru oranı'))));
      }
      return out.length ? h('section', { 'class': 'hub-now', 'aria-label': 'Kaldığın yer' }, out) : null;
    }

    function plate(r) {
      var pr = R.progress(r);
      return h('a', { 'class': 'pl pl-' + r.id + ' tone-' + r.tone, href: '#' + r.id, 'data-id': r.id },
        img('pl-img', r.id + '-p'),
        pr.seen ? h('span', { 'class': 'pl-pct', title: 'Ustalık' }, '%' + Math.round(pr.mean * 100)) : null,
        h('span', { 'class': 'pl-t' }, h('b', {}, r.name), h('small', {}, r.line)),
        r.sample ? h('i', { 'class': 'pl-s', 'aria-hidden': 'true' }, r.sample) : null);
    }

    function render() {
      U.clear(page);
      page.appendChild(hero());
      var inn = h('div', { 'class': 'page-in hub-in' });
      page.appendChild(inn);
      var nr = nowRow(); if (nr) inn.appendChild(nr);
      inn.appendChild(h('section', { 'class': 'sec', style: 'gap:16px', 'aria-label': 'Ülkeler' },
        h('div', { 'class': 'hub-h' }, h('h2', {}, 'Nereyi çalışacaksın?')),
        h('div', { 'class': 'plates', id: 'hub-groups' }, R.order().map(plate))));

      if (!Store.persistent) {
        inn.appendChild(h('div', { 'class': 'tipcard tipcard-warn' }, h('div', {},
          h('b', {}, 'Depolama kapalı. '), 'İlerlemen bu sekme kapanınca silinir; aşağıdan yedek alabilirsin.')));
      }
      var hubAd = g.Ads && g.Ads.slot('hubMid');
      if (hubAd) inn.appendChild(hubAd);

      /* okuma rehberleri (statik sayfalar) */
      var slugs = g.ATLAS_CONFIG && g.ATLAS_CONFIG.guideSlugs, isWeb = false;
      try { isWeb = g.location && g.location.protocol !== 'file:'; } catch (e) { isWeb = false; }
      if (slugs && isWeb) {
        inn.appendChild(h('nav', { 'class': 'hub-guides', 'aria-label': 'Okuma rehberleri' },
          h('b', {}, 'Yazılı rehberler'), R.order().map(function (r) { return slugs[r.id] ? h('a', { href: slugs[r.id] }, r.name) : null; })));
      }

      inn.appendChild(h('details', { 'class': 'fold hub-backup', id: 'hub-backup' },
        h('summary', {}, 'İlerlemeni taşı ya da sıfırla'),
        h('div', { 'class': 'fold-body' },
          h('p', { 'class': 'micro' }, 'İlerlemen yalnızca bu tarayıcıda durur. Başka cihaza geçerken metni kopyala, orada yapıştır.'),
          h('div', { 'class': 'row row-wrap' },
            h('button', { type: 'button', 'class': 'btn btn-sm', id: 'pg-export', onclick: function () {
              U.copy(Store.exportText()).then(function (ok) { UI.toast(ok ? 'Yedek panoya kopyalandı' : 'Kopyalanamadı; metni elle seç', ok ? null : 'bad'); });
            } }, UI.icon('copy', 16), 'Yedeği kopyala'),
            h('button', { type: 'button', 'class': 'btn btn-sm', id: 'pg-import', onclick: importFlow }, 'Yedeği yapıştır'),
            h('button', { type: 'button', 'class': 'btn btn-sm btn-danger-o', id: 'pg-reset', onclick: resetFlow }, 'Sıfırla')))));
      inn.appendChild(UI.siteFooter());
    }

    function importFlow() {
      var ta = h('textarea', { 'class': 'input', id: 'pg-import-text', rows: 6, placeholder: 'Yedek metnini buraya yapıştır', spellcheck: 'false', 'aria-label': 'Yedek metni' });
      UI.modal({ title: 'Yedeği geri yükle', body: h('div', {}, ta), actions: [{ label: 'Vazgeç', value: null }, { label: 'İçe aktar', primary: true, get: function () { return ta.value; } }] })
        .then(function (txt) {
          if (txt == null || !String(txt).trim()) return;
          var r = Store.importText(txt);
          if (r.ok) { UI.toast('Yedek yüklendi'); render(); } else UI.toast(r.error, 'bad');
        });
    }
    function resetFlow() {
      UI.modal({ title: 'İlerleme sıfırlansın mı?', body: h('p', {}, 'Bütün ülkelerdeki ilerlemen ve simülasyon rekorların silinir. Geri alınamaz.'),
        actions: [{ label: 'Vazgeç', value: false }, { label: 'Sıfırla', primary: true, danger: true, value: true }] })
        .then(function (v) { if (v) { Store.reset(); render(); UI.toast('İlerleme sıfırlandı'); } });
    }

    render();
    return { destroy: function () { } };
  }

  g.Views = g.Views || {};
  g.Views.hub = { mount: mount };
})(typeof window !== 'undefined' ? window : globalThis);
