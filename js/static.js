/* static.js — duran .html sayfalarının tek betiği: iletişim adresi ve güncelleme tarihi (js/site-config.js'ten). */
(function (g) {
  'use strict';
  var c = g.ATLAS_CONFIG || {}, el = document.querySelectorAll('[data-mail]'), i;
  for (i = 0; i < el.length; i++) if (c.contactEmail) { el[i].href = 'mailto:' + c.contactEmail; el[i].textContent = c.contactEmail; }
  el = document.querySelectorAll('[data-updated]');
  for (i = 0; i < el.length; i++) if (c.lastUpdated) el[i].textContent = c.lastUpdated;
})(window);
