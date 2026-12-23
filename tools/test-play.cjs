/* test-play.cjs — bütün ülkelerin soruları, ipuçları, kartları, araması, simülasyonu, günün turu ve oturum mantığı.
   Kullanım: node tools/test-play.cjs [ülke] */
const { load, text } = require('./lib-dom.cjs');
const w = load(), Play = w.Play, only = process.argv[2];
let n = 0; const none = {}, bad = [], fail = m => { bad.push(m); };
const BROKEN = /undefined|NaN|\[object|null,|, null/, STYLE = /→|\s·\s|\s—\s/;
const check = (tag, s, plain) => { s = String(s == null ? '' : s); if (BROKEN.test(s)) fail(tag + ' bozuk metin: ' + s.slice(0, 120)); if (!plain && STYLE.test(s)) fail(tag + ' üslup (ok, orta nokta, uzun çizgi): ' + s.slice(0, 120)); return s; };

w.Regions.list.forEach(r => {
  if (only && r.id !== only) return;
  const s = Play.spec(r.id), G = s.geo.p, ids = new Set(s.ids), valid = a => a && a.length && a.every(i => ids.has(i)), t0 = n;
  s.ids.forEach(i => { if (!G[i]) fail(r.id + ' haritada yok: ' + i); if (!s.name(i) || !s.short(i)) fail(r.id + ' adsız: ' + i); check(r.id + ' dokunma bilgisi ' + i, s.tapInfo(i)); });
  if (new Set(s.ids.map(s.name)).size !== s.ids.length) fail(r.id + ' yinelenen ad');

  /* ---- sorular ---- */
  const all = Play.allKeys(r.id), kinds = s.cats.reduce((a, c) => a.concat(c.kinds), []);
  if (!all.length) fail(r.id + ' soru yok');
  if (new Set(all).size !== all.length) fail(r.id + ' yinelenen soru anahtarı');
  s.presets.forEach(p => { check(r.id + ' liste', p.title + ' ' + p.sub); (p.kinds || []).forEach(k => { if (!s.keys(k, []).length) fail(r.id + ' boş tür: ' + p.id + '/' + k); }); });
  s.scopes.forEach(sc => { if (!kinds.some(k => s.keys(k, [sc.v]).length)) fail(r.id + ' kapsamda soru yok: ' + sc.label); });
  all.forEach(key => { for (let rep = 0; rep < 5; rep++) {
    let q; const tag = r.id + ' ' + key; n++;
    try { q = s.build(key); } catch (e) { fail(tag + ' EXC ' + e.message); return; }
    if (q.key !== key || !q.ask || !q.answer) fail(tag + ' eksik alan');
    check(tag + ' soru', q.ask); check(tag + ' cevap', q.answer); check(tag + ' not', q.note);
    if (q.el) { const e = q.el(), tx = check(tag + ' görsel', text(e), true); if (!tx && !e.querySelector('img') && !e.querySelector('svg')) fail(tag + ' boş görsel'); }
    if (q.mini) check(tag + ' kısa', text(q.mini()), true);
    if (q.mode === 'map') { if (!valid(q.accept)) fail(tag + ' cevap yeri geçersiz: ' + q.accept); }
    else if (q.mode === 'mc') {
      const o = q.options.map(x => String(x.id));
      if (o.length < 2 || new Set(o).size !== o.length) fail(tag + ' şıklar: ' + o);
      if (o.filter(x => x === String(q.correct)).length !== 1) fail(tag + ' doğru şık yok');
      if (new Set(q.options.map(x => x.label || text(x.el()))).size !== o.length) fail(tag + ' aynı yazılı iki şık');
    } else fail(tag + ' kip: ' + q.mode);
    if (q.show && q.show.length && !valid(q.show)) fail(tag + ' gösterilecek yer geçersiz');
    if (q.focus && q.focus.length && !valid(q.focus)) fail(tag + ' odak geçersiz');
    if (!q.hints || !q.hints.length) fail(tag + ' ipucu yok');
    (q.hints || []).forEach((x, i) => { if (!x || !x.t) { fail(tag + ' boş ipucu ' + i); return; } check(tag + ' ipucu ' + i, (x.k || '') + ' ' + x.t); if (x.ids && x.ids.length && !valid(x.ids)) fail(tag + ' ipucu yeri geçersiz');
      if (q.mode === 'map' && q.accept.length === 1) { const nm = s.name(q.accept[0]); if (nm.length > 4 && !/\s/.test(nm) && new RegExp('(^|[^\\p{L}])' + nm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^\\p{L}])', 'u').test(x.t) && x.k !== 'Bölge' && x.k !== 'Komşular') fail(tag + ' ipucu cevabı söylüyor: ' + x.t); } });
    try { const c = s.card(q, { onSelect() {} }); if (c) check(tag + ' kart', text(c), true); } catch (e) { fail(tag + ' kart EXC ' + e.message); }
  } });

  /* ---- yer kartları, arama, gruplar ---- */
  s.ids.forEach(i => {
    try { check(r.id + ' tam kart ' + i, text(s.full(i, { onSelect() {} })), true); } catch (e) { fail(r.id + ' tam kart EXC ' + i + ' ' + e.message); }
    if (s.stripInfo) check(r.id + ' şerit ' + i, s.stripInfo(i));
    const hit = s.search(s.name(i)); if (!hit.length || !hit.slice(0, 4).some(x => x.id === i || (x.ids || []).includes(i))) fail(r.id + ' arama bulamadı: ' + s.name(i));
    if (!s.unitKeys(i).length) (none[r.id] = none[r.id] || []).push(s.name(i));      // ipucu bilinmeyen yer: uydurmaktansa boş (KURALLAR.md §8)
  });
  if (s.search('zzqqx').length) fail(r.id + ' anlamsız aramada sonuç');
  s.groups().forEach(g => { if (!valid(g.ids)) fail(r.id + ' grup: ' + g.label); check(r.id + ' grup kartı', text(g.card({ onSelect() {} })), true); });
  s.map.colors.forEach(m => { s.ids.forEach(i => { if (!/^[qsa]\w+$/.test(String(m.fill(i)))) fail(r.id + ' boya ' + m.v + ' ' + i + ': ' + m.fill(i)); }); m.rows().forEach(x => check(r.id + ' açıklama ' + m.v, x.label + ' ' + (x.sub || ''))); });

  /* ---- simülasyon ---- */
  s.types.forEach(t => { const can = s.ids.filter(i => s.hasClue(t.v, i)); if (!can.length) fail(r.id + ' ipucu türü boş: ' + t.v);
    can.forEach(i => { n++; let c; try { c = s.clue(t.v, i); } catch (e) { fail(r.id + ' clue EXC ' + t.v + ' ' + i + ' ' + e.message); return; } const acc = c.accept && c.accept.length ? c.accept : [i]; if (!valid(acc) || !acc.includes(i)) fail(r.id + ' clue yeri ' + t.v + ' ' + i); check(r.id + ' clue', c.meaning); check(r.id + ' clue görsel', text(c.el), true); }); });
  console.log(r.id.padEnd(10), String(s.ids.length).padStart(3), s.unit.padEnd(7), String(all.length).padStart(4), 'soru  ', s.presets.length, 'liste  ', s.types.map(t => t.label).join(', '));
});

if (!only) {
  /* ---- numaradan ve addan arama ---- */
  const A = (rid, q, id) => { const h = Play.spec(rid).search(q); if (!h.slice(0, 3).some(x => x.id === id || (x.ids || []).includes(id))) fail('arama ' + rid + ' "' + q + '" → ' + id); };
  [['vietnam', 'hoi an', 'quang-nam'], ['vietnam', '0236', 'da-nang'], ['vietnam', 'nha trang', 'khanh-hoa'], ['vietnam', 'saigon', 'ho-chi-minh'], ['vietnam', 'lao cai', 'lao-cai'], ['turkiye', '232', '35'], ['turkiye', 'izmir', '35'], ['japan', '神奈川', 'kanagawa'], ['japan', '0985', 'miyazaki'],
   ['guneyasya', 'hyderabad', 'telangana'], ['guneyasya', 'kolkata', 'west-bengal'], ['guneyasya', 'ladak', 'ladakh'], ['indonesia', '0274', 'yogyakarta'], ['russia', 'tataristan', 'ru-ta'], ['brazil', '85', 'ce'], ['mexico', '999', 'yuc'], ['guneykore', '부산', '26']].forEach(x => { if (Play.spec(x[0]).ids.includes(x[2])) A(...x); else fail('test kimliği yok: ' + x); });
  /* çözücüler: tabeladaki yazılış biçimleri */
  const R = (pid, topic, q, id) => { const t = w.CountryPacks[pid].topics.find(t => t.key === topic), h = t.decoder.resolve(q); if (!h.length || !h[0].ids.includes(id)) fail('çözücü ' + pid + '/' + topic + ' "' + q + '" → ' + id + ' (' + (h[0] && h[0].label) + ')'); };
  [['japan', 'alan', '0172-12-3456', 'aomori'], ['japan', 'alan', '0138-12-3456', 'hokkaido'], ['japan', 'alan', 'Kobe', 'hyogo'], ['indonesia', 'alan', '(0274) 123 456', 'yogyakarta'], ['indonesia', 'alan', 'Malang', 'jawa-timur'],
   ['turkiye', 'alan', '0 462 321 45 67', '61'], ['turkiye', 'alan', '0(232) 123', '35'], ['turkiye', 'yollar', 'D.400', '07'], ['turkiye', 'yollar', 'o4', '34'], ['turkiye', 'belediye', 'koski', '42'], ['brazil', 'yollar', 'SP-310', 'sp'], ['brazil', 'ddd', '(85) 3222-1234', 'ce'], ['brazil', 'ddd', '19 98765-4321', 'sp'], ['mexico', 'lada', '(999) 925 1234', 'yuc'], ['mexico', 'lada', '01 (55) 1234 5678', 'dif'], ['guneykore', 'alan', '064-123-4567', '49'], ['guneykore', 'alan', '+82 64 123 4567', '49'], ['japan', 'alan', '+81 172 12 3456', 'aomori'], ['turkiye', 'alan', '+90 232 123 45 67', '35'], ['russia', 'yollar', 'M4', 'ru-ros']].forEach(x => R(...x));
  const V = w.Views.guide.readPhone; [['0236 3822 123', 'da-nang'], ['(0236)', 'da-nang'], ['+84 28 3829 1234', 'ho-chi-minh'], ['024.3825', 'ha-noi']].forEach(x => { if (V(x[0]).id !== x[1]) fail('numara okuma ' + x[0] + ' → ' + JSON.stringify(V(x[0]))); });
  if (V('0905 123 456').k !== 'mobile') fail('0905 cep sayılmalı');

  /* ---- levhada okunan ilçe ve şehir adları (js/places.js), haritadaki arama kutusu ---- */
  [['turkiye', 'etimesgut', '06'], ['turkiye', 'Amasra Belediyesi', '74'], ['japan', '浜松', 'shizuoka'], ['japan', 'Kurashiki', 'okayama'], ['russia', 'Сызрань', 'ru-sam'], ['russia', 'Bratsk', 'ru-irk'], ['indonesia', 'Kab. Banyumas', 'jawa-tengah'],
   ['brazil', 'uberlandia', 'mg'], ['mexico', 'Tulum', 'roo'], ['guneykore', '수원시', '41'], ['guneykore', 'Gimhae', '48'], ['vietnam', 'Krông Pắc', 'dak-lak'], ['guneyasya', 'Nizamabad', 'telangana']].forEach(x => {
    n++; const r = Play.spec(x[0]).search(x[1]); if (!r.length || r[0].id !== x[2]) fail('yer adı araması ' + x[0] + ' ' + x[1] + ' → ' + JSON.stringify(r[0]));
  });
  w.Regions.list.forEach(r => { const v = w[{ vietnam: 'VN', guneyasya: 'AS', turkiye: 'TR', japan: 'JP', russia: 'RU', indonesia: 'ID', brazil: 'BR', mexico: 'MX', guneykore: 'KR' }[r.id] + '_PLACES'], ids = new Set(Play.spec(r.id).groups().reduce((a, g) => a.concat(g.ids), [])); if (!v) return fail('yer adı listesi yok: ' + r.id); Object.keys(v).forEach(k => { if (!ids.has(k)) fail('yer adları ' + r.id + ' birim yok: ' + k); }); });
  [['248001', 'uttarakhand'], ['403', 'goa'], ['812', 'bihar'], ['829', 'jharkhand'], ['794001', 'meghalaya'], ['560', 'karnataka']].forEach(x => { n++; const r = w.AS_DATA.pinOf(x[0]); if (r.length !== 1 || r[0] !== x[1]) fail('posta kodu ' + x[0] + ' → ' + r); });

  /* ---- oturum ---- */
  const run = (rid, cfg, ans, max) => { const S = new Play.Session(Play.spec(rid), cfg); let c = 0, q; while ((q = S.next())) { if (++c > (max || 400)) break; S.record(q, ans(q, c), { hints: 0 }); if (S.done) break; } return { S, c }; };
  let x = run('turkiye', { kinds: ['code'], scope: [], count: 20 }, (q, i) => (i % 3 ? 'ok' : 'bad')); if (x.c !== 20 || !x.S.done) fail('20 soruluk oturum: ' + x.c);
  x = run('japan', { keys: ['jp:code:aomori', 'jp:code:akita', 'jp:code:iwate'], count: 0 }, (q, i) => (i === 1 ? 'bad' : 'ok')); if (!x.S.done || x.c !== 3) fail('sabit liste her soruyu bir kez sormalı: ' + x.c);
  x = run('guneyasya', { kinds: ['reg'], scope: [], count: 0 }, () => 'ok', 60); if (x.S.done || x.c < 60) fail('sınırsız oturum erken bitti: ' + x.c);
  if (!new Play.Session(Play.spec('vietnam'), { kinds: ['yok'], scope: [], count: 5 }).empty) fail('boş tür empty olmalı');

  /* ---- günün turu: her gün 5 ayrı ülke, aynı gün aynı soru ---- */
  const used = {};
  for (let d = 0; d < 120; d++) {
    const day = new Date(Date.UTC(2026, 11, 23 + d)).toISOString().slice(0, 10), rs = w.Daily.regionsOf(day);
    if (rs.length !== 5 || new Set(rs).size !== 5) fail('günün turu ülkeleri ' + day + ': ' + rs);
    for (let i = 0; i < 5; i++) { n++; const a = w.Daily.round(day, i), b = w.Daily.round(day, i); used[a.spec.rid] = (used[a.spec.rid] || 0) + 1; if (a.clue.key !== b.clue.key || text(a.clue.el) !== text(b.clue.el)) fail('günün turu kararsız ' + day + '/' + i); if (a.clue.accept && a.clue.accept.length && !a.clue.accept.includes(a.id)) fail('günün turu yeri ' + day + '/' + i); }
  }
  if (Object.keys(used).length !== w.Regions.list.length) fail('günün turunda çıkmayan ülke var: ' + JSON.stringify(used));
}
Object.keys(none).forEach(k => console.log('not: ' + k + ' içinde hiç sorulmayan ' + none[k].length + ' yer: ' + none[k].join(', ')));
const uniq = [...new Set(bad)];
console.log(n + ' soru ve ipucu denendi, ' + (uniq.length ? uniq.length + ' SORUN' : 'sorun yok ✔'));
uniq.slice(0, 60).forEach(m => console.log('  ✗', m));
process.exit(uniq.length ? 1 : 0);
