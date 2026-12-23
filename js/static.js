/* static.js — duran .html sayfalarının tek betiği: seçili tema ve iletişim adresi (js/site-config.js'ten). */
(function (g) {
  'use strict';
  try {
    var t = JSON.parse(g.localStorage.getItem('vietatlas.v1') || '{}').set, th = t && t.theme;
    if (th === 'dark' || th === 'light') document.documentElement.setAttribute('data-theme', th);
  } catch (e) { /* kayıt yok ya da kapalı */ }
  var c = g.ATLAS_CONFIG || {}, el = document.querySelectorAll('[data-mail]'), i;
  for (i = 0; i < el.length; i++) if (c.contactEmail) { el[i].href = 'mailto:' + c.contactEmail; el[i].textContent = c.contactEmail; }
  el = document.querySelectorAll('[data-updated]');
  for (i = 0; i < el.length; i++) if (c.lastUpdated) el[i].textContent = c.lastUpdated;
})(window);
