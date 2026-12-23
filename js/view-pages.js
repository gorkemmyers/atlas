/* view-pages.js — Hakkımızda, Gizlilik, Kullanım koşulları, İletişim, Kaynaklar (#hakkimizda …). Metin: js/pages-data.js, fotoğraf listesi: js/photos.js.
   Aynı metinlerin duran .html sayfalarını tools/build-pages.cjs üretir. */
(function (g) {
  'use strict';
  var U = g.U, UI = g.UI, Kit = g.Kit, h = U.h;
  function mailTo() { return (g.ATLAS_CONFIG || {}).contactEmail || ''; }

  /* pages-data.js kısaltmaları → gerçek bağlantı */
  function fill(root) {
    U.$$('[data-page]', root).forEach(function (a) { a.setAttribute('href', '#' + a.getAttribute('data-page')); });
    U.$$('[data-mail]', root).forEach(function (a) { var m = mailTo(); a.setAttribute('href', 'mailto:' + m); if (!a.textContent) a.textContent = m; });
    return root;
  }

  /* ülke ülke fotoğraf tablosu */
  function photoList() {
    var P = g.PHOTOS || {}, groups = {}, total = 0, NAMES = {};
    g.Regions.list.forEach(function (r) { NAMES[{ russia: 'ru', turkiye: 'tr', japan: 'jp', indonesia: 'id', brazil: 'br', mexico: 'mx', guneykore: 'kr', vietnam: 'vn', guneyasya: 'in' }[r.id]] = r.name; });
    NAMES.as = NAMES.in;
    Object.keys(P).forEach(function (k) { var p = P[k], nm = NAMES[k.split('-')[0]]; if (p.v === 'bekliyor' || !nm) return; (groups[nm] = groups[nm] || []).push([k, p]); total++; });
    return h('section', { 'class': 'legal-sec' }, h('h2', {}, 'Fotoğraflar'),
      h('p', {}, total + ' fotoğrafın hepsi Wikimedia Commons’tan, serbest lisansla. Yazarlarına teşekkürler.'),
      Object.keys(groups).sort(function (a, b) { return a.localeCompare(b, 'tr'); }).map(function (nm) {
        return h('details', { 'class': 'fold src-fold' }, h('summary', {}, nm, h('small', { 'class': 'fold-val' }, groups[nm].length + ' fotoğraf')),
          h('div', { 'class': 'fold-body src-body' }, h('table', { 'class': 'src-tbl' }, h('thead', {}, h('tr', {}, ['Dosya', 'Yazar', 'Lisans'].map(function (t) { return h('th', {}, t); }))),
            h('tbody', {}, groups[nm].map(function (x) {
              var p = x[1], u = Kit.licenseUrl(p.lic);
              return h('tr', {}, h('td', {}, h('a', { href: Kit.photoPage(x[0]), target: '_blank', rel: 'noopener noreferrer' }, p.f)), h('td', {}, p.by), h('td', {}, u ? h('a', { href: u, target: '_blank', rel: 'noopener noreferrer' }, p.lic) : p.lic, p.crop ? ' (kırpıldı)' : ''));
            })))));
      }));
  }

  function mount(id) {
    return function (root) {
      var pg = g.PAGES[id], inn = h('div', { 'class': 'page-in legal-in' });
      root.appendChild(h('div', { 'class': 'page', id: 'page-' + id }, inn));
      inn.appendChild(h('header', { 'class': 'legal-head' }, h('h1', { 'class': 'src-h' }, pg.title), h('p', { 'class': 'lead' }, pg.lead)));
      pg.sections.forEach(function (s) { inn.appendChild(fill(h('section', { 'class': 'legal-sec' }, h('h2', {}, s.h), h('div', { 'class': 'legal-b', html: s.html })))); });
      if (pg.photos) inn.appendChild(photoList());
      if (id === 'iletisim') {
        U.$('.mail-line', inn).appendChild(h('button', { type: 'button', 'class': 'btn btn-sm', id: 'mail-copy', onclick: function () {
          U.copy(mailTo()).then(function (ok) { UI.toast(ok ? 'Adres kopyalandı' : 'Kopyalanamadı; elle seç', ok ? null : 'bad'); });
        } }, UI.icon('copy', 16), 'Kopyala'));
      }
      inn.appendChild(h('p', { 'class': 'micro' }, 'Son güncelleme: ' + ((g.ATLAS_CONFIG || {}).lastUpdated || '')));
      inn.appendChild(UI.siteFooter());
      return { destroy: function () { } };
    };
  }

  g.Views = g.Views || {};
  g.PAGES_ORDER.forEach(function (id) { g.Views['page:' + id] = { mount: mount(id) }; });
})(typeof window !== 'undefined' ? window : globalThis);
