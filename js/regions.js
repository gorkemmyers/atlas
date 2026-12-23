/* regions.js — bölge kayıt defteri.
   Yeni bölge eklemek: verisini ve ekranlarını yaz, sonra aşağıdaki LIST'e BİR kayıt ekle.
   Ülke seçici, ana sayfa, ülke sayfası ve sekmeler bu kayıttan kurulur.

   Kayıt alanları
     id        kısa ASCII kimlik, tire içermez (adres: #<id> ya da #<id>-<alan>)
     name      tam ad · short: üst çubuktaki kısa ad · code: iki harfli kısaltma (kilometre taşı rozeti)
     area      ülke seçicideki grup başlığı (AREAS içinden)
     tone      renk kimliği: blue · green · red · amber · violet · teal · indigo · rose · olive (css: --tone-*)
     line      ana sayfadaki tek satır: hangi ipuçlarıyla çalışılıyor · blurb: ülke sayfasındaki iki cümle
     sample    ana sayfa levhasındaki örnek (tabelada görülen kod ya da yazı)
     kunye     ülkeyi tanımaya yarayan dört bilgi: [[ad, değer], …] · factsTitle: kutunun başlığı · note: { title, text }
     sections  bölümler; ilki her zaman 'genel'. { id, label, icon, view, group, desc, photo: kutudaki fotoğraf, sample: köşedeki levha }
                 tab     konu ekranında hangi konu · drill: “Bu konuyu alıştır” düğmesinin açtığı Pratik ön ayarı
                 hidden  şeritte görünmez, adresi çalışır
     geo/geom  harita verisi · theme: MapView teması · fill(id): birimin renk sınıfı · uname/ushort(id): ad
     zones()   haritadaki büyük bölgeler: [{ t: haritadaki ad, name: tam ad, cls, ids, font? }]
     keys()    ülkenin tüm tekrar öğesi anahtarları (ilerleme için) */
(function (g) {
  'use strict';
  var U = g.U, SRS = g.SRS, s = U.s, h = U.h;

  /* ana sayfada bu sırayla gruplanır */
  var AREAS = ['Avrupa ve Avrasya', 'Asya', 'Kuzey Amerika', 'Güney Amerika', 'Afrika', 'Okyanusya'];

  var GENEL = { id: 'genel', label: 'Genel', icon: 'home', view: 'overview', group: 'overview' };

  var LIST = [
    {
      id: 'vietnam', name: 'Vietnam', short: 'Vietnam', code: 'VN', area: 'Asya', tone: 'blue',
      line: 'Alan kodu, il adı, bölge',
      blurb: 'Dükkân tabelalarının çoğunda telefon numarası yazar; numaranın başı ili verir. Adres satırındaki il adı da kuzeyi güneyden ayırır.',
      sample: '0236', unitCount: 63, unitLabel: 'il', theme: 'vn',
      kunye: [['Trafik', 'Sağdan akar'], ['Yazı', 'Latin: ă, đ, ơ, ư'], ['İnternet adresi', '.vn'], ['Telefon', '+84']],
      note: { title: 'Neden 63 il, 34 değil?', text: 'Vietnam 1 Temmuz 2025’te 63 ili 34’e indirdi. Street View görüntüleri, tabelalar ve alan kodları eskiye ait olduğu için burada eski 63 il var.' },
      sections: [
        GENEL,
        { id: 'kesfet', label: 'Harita', icon: 'map', view: 'map', group: 'discover', desc: 'Bir il seç ya da levhada okuduğun ilçeyi ara.' },
        { id: 'bolgeler', label: 'Bölgeler', icon: 'layers', view: 'guide', tab: 'regions', drill: 'bolge', group: 'learn', photo: 'vn-nw-2', desc: 'Sekiz bölgenin arazisi, bitkisi ve evleri, fotoğraflarla.' },
        { id: 'alankodlari', label: 'Alan kodları', icon: 'phone', view: 'guide', tab: 'area', drill: 'alan', group: 'learn', sample: '0263', photo: 'vn-alan-2', desc: 'Numaranın başından il; 02’den sonraki hane bölgeyi verir.' },
        { id: 'iladlari', label: 'İl adları', icon: 'tag', view: 'guide', tab: 'names', drill: 'ad', group: 'learn', sample: 'Lào Cai', photo: 'vn-ad-1', desc: 'Bình, Quảng, Hà ile başlayan adlar nerede toplanır.' },
        { id: 'pratik', label: 'Pratik', icon: 'target', view: 'drill', group: 'train', desc: '' },
        { id: 'simulasyon', label: 'Simülasyon', icon: 'pin', view: 'sim', group: 'train', desc: '' },
        { id: 'ilerleme', label: 'İlerleme', icon: 'chart', view: 'progress', group: 'train', desc: '' }
      ],
      keys: function () { return g.Play.allKeys('vietnam'); }, geo: function () { return g.VN_GEO; }, geom: function () { return g.Geom; },
      uname: function (id) { return g.VN_DATA.pById[id].vi; }, ushort: function (id) { return g.Bank.shortName(g.VN_DATA.pById[id]); },
      fill: function (id) { var p = g.VN_DATA.pById[id]; return p ? 'q' + g.Bank.regIdx[p.region] : 'qn'; },
      zones: function () { return g.VN_DATA.regions.map(function (x, i) { return { t: x.short || x.tr, name: x.tr, cls: 'q' + i, cue: x.cue, ids: g.VN_DATA.provinces.filter(function (p) { return p.region === x.id; }).map(function (p) { return p.id; }) }; }); }
    },
    {
      id: 'guneyasya', name: 'Güney Asya', short: 'Güney Asya', code: 'GA', area: 'Asya', tone: 'green',
      line: 'Tabeladaki yazı ve posta kodu',
      blurb: 'Tabeladaki yazının biçimi eyaleti büyük ölçüde verir. Hindistan’da posta kodunun başı da yeri daraltır. Pakistan, Bangladeş, Nepal, Butan, Sri Lanka ve Myanmar da haritada.',
      sample: 'தமிழ்', unitCount: 42, unitLabel: 'yer', theme: 'as',
      factsTitle: 'Bölgeyi tanımak için',
      kunye: [['Trafik', 'Soldan akar; Myanmar sağdan'], ['Yazı', '17 ayrı yazı'], ['İnternet adresi', '.in .pk .bd .np .bt .lk .mm'], ['Telefon', '+91 Hindistan']],
      sections: [
        GENEL,
        { id: 'kesfet', label: 'Harita', icon: 'map', view: 'map', group: 'discover', desc: 'Bir eyalet seç ya da levhada okuduğun şehri ara.' },
        { id: 'alfabe', label: 'Alfabeler', icon: 'langs', view: 'guideAs', tab: 'scripts', drill: 'yer', group: 'learn', sample: 'ಕ த ক', photo: 'as-taml-1', desc: '17 yazı nasıl ayırt edilir, nerede kullanılır.' },
        { id: 'tabelalar', label: 'Karışanlar', icon: 'book', view: 'guideAs', tab: 'pairs', drill: 'cift', group: 'learn', sample: 'తెలుగు ಕನ್ನಡ', photo: 'as-telu-2', desc: 'Birbirine benzeyen yazılar ve aralarındaki fark.' },
        { id: 'bolgeler', label: 'Eyaletler', icon: 'layers', view: 'guideAs', tab: 'places', drill: 'harita', group: 'learn', photo: 'in-delhi-1', desc: 'Eyalet eyalet yazılar ve posta kodunun ilk haneleri.' },
        { id: 'pratik', label: 'Pratik', icon: 'target', view: 'drill', group: 'train', desc: '' },
        { id: 'simulasyon', label: 'Simülasyon', icon: 'pin', view: 'sim', group: 'train', desc: '' },
        { id: 'ilerleme', label: 'İlerleme', icon: 'chart', view: 'progress', group: 'train', desc: '' }
      ],
      keys: function () { return g.Play.allKeys('guneyasya'); }, geo: function () { return g.AS_GEO; }, geom: function () { return g.ASGeom || (g.ASGeom = g.Geom.make(g.AS_GEO)); },
      uname: function (id) { return g.AS_DATA.pById[id].en; }, ushort: function (id) { return g.AS_DATA.pById[id].short; },
      fill: function (id) { return g.AS_DATA.pById[id] ? g.ASBank.mainCls(id) : 'qn'; },
      /* haritada yazının adı değil kendisi görünür */
      zones: function () { var A = g.AS_DATA; return A.SCRIPTS.map(function (x) { return { t: x.nat, name: x.tr, font: 'sp-' + x.id, cls: 's' + x.cls, ids: A.PLACES.filter(function (p) { return p.main[0] === x.id; }).map(function (p) { return p.id; }) }; }).filter(function (z) { return z.ids.length; }); }
    }
  ];

  var byId = {};
  LIST.forEach(function (r) { byId[r.id] = r; });

  /* eski adresler: bölge eklenmeden önceki (#kesfet) ve konulara bölünmeden önceki (#vietnam-rehber) */
  var ALIAS = {
    kesfet: 'vietnam-kesfet', rehber: 'vietnam-iladlari', pratik: 'vietnam-pratik',
    simulasyon: 'vietnam-simulasyon', ilerleme: 'vietnam-ilerleme', alfabe: 'guneyasya-alfabe',
    'vietnam-rehber': 'vietnam-iladlari',
    'guneyasya-yazilar': 'guneyasya-alfabe',
    'guneyasya-alistirma': 'guneyasya-pratik',
    'guneyasya-harita': 'guneyasya-kesfet',
    'guneyasya-eyaletler': 'guneyasya-bolgeler'
  };
  /* adı değişen bölgeler: #hindistan-alfabe → #guneyasya-alfabe */
  var RALIAS = { hindistan: 'guneyasya' };

  function hash(rid, sid) { return !sid || sid === 'genel' ? rid : rid + '-' + sid; }
  /* alt çubukta görünen alanlar (gizli olanlar hariç) */
  function tabs(r) { return r.sections.filter(function (x) { return !x.hidden; }); }
  function section(r, sid) {
    for (var i = 0; i < r.sections.length; i++) if (r.sections[i].id === sid) return r.sections[i];
    return null;
  }
  /* adres → { region, section, canon } · ana sayfa → { hub: true } · tanınmayan → null */
  function parse(raw) {
    var id = String(raw == null ? '' : raw).replace(/^#/, '');
    if (!id || id === 'ana') return { hub: true, canon: 'ana' };
    if (ALIAS[id]) id = ALIAS[id];
    var rid, sid;
    if (byId[id] || RALIAS[id]) {
      rid = id; sid = 'genel';
    } else {
      var li = id.lastIndexOf('-'), pfx = li > 0 ? id.slice(0, li) : '';
      if (pfx && (byId[pfx] || RALIAS[pfx])) {
        rid = pfx; sid = id.slice(li + 1);
      } else {
        var i = id.indexOf('-');
        rid = i < 0 ? id : id.slice(0, i);
        sid = i < 0 ? 'genel' : id.slice(i + 1);
      }
    }
    if (RALIAS[rid]) rid = RALIAS[rid];
    var r = byId[rid];
    /* kaldırılmış ya da yanlış yazılmış bölüm: ülkenin kendi sayfası */
    var sec = r ? section(r, sid) || GENEL : null;
    return r ? { region: r, section: sec, canon: hash(r.id, sec.id) } : null;
  }

  /* ana sayfa grupları: AREAS sırasıyla, listede olup AREAS'ta olmayanlar sona */
  function groups() {
    var out = [], seen = {};
    AREAS.concat(LIST.map(function (r) { return r.area; })).forEach(function (a) {
      if (seen[a]) return; seen[a] = 1;
      var rs = LIST.filter(function (r) { return r.area === a; });
      if (rs.length) out.push({ area: a, regions: rs });
    });
    return out;
  }

  function progress(r) {
    var keys = r.keys(), mastered = 0;
    keys.forEach(function (k) { if (SRS.box(k) >= 4) mastered++; });
    return { total: keys.length, seen: SRS.seenCount(keys), mastered: mastered, mean: SRS.mean(keys) };
  }

  /* ana sayfadaki levha sırası (mozaik bu sıraya göre dizilir); yeni ülke sona eklenir */
  var ORDER = ['russia', 'vietnam', 'turkiye', 'mexico', 'guneyasya', 'brazil', 'japan', 'indonesia', 'guneykore'];
  function order() {
    return LIST.slice().sort(function (a, b) { var i = ORDER.indexOf(a.id), j = ORDER.indexOf(b.id); return (i < 0 ? 99 : i) - (j < 0 ? 99 : j); });
  }

  /* son çalışılan yer (Genel hariç) */
  function last() {
    var L = g.Store && g.Store.data.set.last;
    var p = L && typeof L === 'object' ? parse(hash(L.r, L.s)) : null;
    return p && !p.hub ? p : null;
  }

  g.Regions = {
    list: LIST, byId: byId, areas: AREAS, alias: ALIAS, hash: hash, section: section, tabs: tabs, parse: parse, groups: groups, progress: progress, last: last, order: order,
    genelSection: GENEL,
    addCountry: function (spec) {
      if (!spec || byId[spec.id]) return;
      if (AREAS.indexOf(spec.area) < 0) AREAS.push(spec.area);
      if (spec.sections && spec.sections[0] && spec.sections[0].id !== 'genel') spec.sections.unshift(GENEL);
      LIST.push(spec);
      byId[spec.id] = spec;
      if (spec.ralias) spec.ralias.forEach(function (a) { RALIAS[a] = spec.id; });
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
