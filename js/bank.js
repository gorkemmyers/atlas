/* bank.js — Vietnam soru bankası ve arama (oturum motoru: js/play.js) */
(function (g) {
  'use strict';
  const D = g.VN_DATA, G = g.VN_GEO, U = g.U, Nm = g.Names, norm = D.norm;
  const P = D.provinces;
  const regIdx = {};
  D.regions.forEach((r, i) => { regIdx[r.id] = i; });

  /* ---------- küçük yardımcılar ---------- */
  const shortName = p => p.vi.replace(/^TP\.\s*/, '');
  const typeTR = t => (t === 'city' ? 'Merkezî yönetimli şehir' : 'İl');
  const A0 = a => '0' + a;
  const pBy = id => D.pById[id];
  const hasCap = p => norm(p.cap) !== norm(p.vi) && !/şehri/i.test(p.cap);

  /* ---------- metin eşleme ---------- */
  function nameSet(o) {
    if (o._ns) return o._ns;
    const set = new Set();
    const add = s => { if (s) { const n = norm(s); if (n) set.add(n); } };
    add(o.vi); add(o.ascii); add(o.en); (o.alias || []).forEach(add); add(shortName(o));
    Object.defineProperty(o, '_ns', { value: set, enumerable: false });
    return set;
  }
  function capSet(p) {
    const set = new Set();
    const add = s => { const n = norm(s); if (n) set.add(n); };
    add(p.cap);
    p.cap.split(/\s*[–-]\s*/).forEach(add);
    return set;
  }
  function areaDigits(input) {
    let d = String(input).replace(/\D+/g, '');
    if (d.indexOf('84') === 0 && d.length > 3) d = d.slice(2);
    return d.replace(/^0+/, '');
  }

  /* ---------- soru türleri ----------
     Ölçüt: GeoGuessr'da ekranda görünen şey sorulur, cevap haritada gösterilir. İl → kod, il → merkez, komşu sayma gibi
     oyunda işe yaramayan ters yön soruları yok (KURALLAR.md §15). Eski anahtarların kayıtları silinmez, yalnızca sorulmaz. */
  const KINDS = {
    a2p: 'Alan kodu', loc: 'İl adı', cap: 'Şehir adı', plc: 'Yer adı', syl: 'Ad kalıbı', nm2m: 'Ad kalıbı', regloc: 'Manzara'
  };
  const MACRO_SW = { N: 4, C: 2, S: 6 };            // paint.js MACRO_Q ile aynı renk dizini
  const CATS = [
    { id: 'alan',  label: 'Alan kodu',      kinds: ['a2p'] },
    { id: 'il',    label: 'İl adı',         kinds: ['loc'] },
    { id: 'yer',   label: 'Yol tabelası',   kinds: ['cap', 'plc'] },
    { id: 'ad',    label: 'Ad kalıbı',      kinds: ['syl', 'nm2m'] },
    { id: 'bolge', label: 'Manzara',        kinds: ['regloc'] }
  ];
  const ALL_KINDS = CATS.reduce((a, c) => a.concat(c.kinds), []);
  const PRESETS = [
    { id: 'karma', title: 'Karma tekrar',        sub: 'Hepsinden, unutmaya başladıkların önce', main: true, photo: 'vn-alan-2', photo: 'vn-ad-3', photo: 'vn-ad-2', photo: 'vn-nw-2', kinds: ALL_KINDS },
    { id: 'alan',  title: 'Telefon numarası',    sub: 'Tabeladaki 02xx kodundan ili bul',       kinds: ['a2p'] },
    { id: 'tur',   title: 'İl adı',              sub: 'Adres satırındaki ili haritada bul',     kinds: ['loc'] },
    { id: 'yer',   title: 'Yol tabelası',        sub: 'Şehir ve kasaba adından ili bul',        kinds: ['cap', 'plc'] },
    { id: 'ad',    title: 'Ad kalıbı',           sub: 'Bình, Quảng, Hà: ad hangi yöne işaret eder', photo: 'vn-ad-1', kinds: ['syl', 'nm2m'] },
    { id: 'bolge', title: 'Manzara',             sub: 'Fotoğraftaki araziden bölgeyi bul',      kinds: ['regloc'] }
  ];
  /* tabelada geçmeyecek Türkçe açıklamalı adlar ve birden çok ilde bulunan adlar sorulmaz */
  const NOT_SIGN = /(Gölü|Mağarası|Barajı|Kapısı|Kalesi|Pagodası|Geçidi|Tapınağı|Mahalle|Şehri)$/;
  const plcCount = {};
  P.forEach(p => p.places.forEach(x => { plcCount[x] = (plcCount[x] || 0) + 1; }));
  const signable = x => !NOT_SIGN.test(x) && plcCount[x] === 1 && x !== 'Châu Thành';
  /* bölge tarifi: yalnızca görüntüde seçilebilenler (yer adı ve kod geçmez); fotoğraf sorusunun cevabında ve ipucunda okunur */
  const SCENE = {
    ne: 'Karstik kayalıklar, çay tepeleri, dağların arasında köyler',
    nw: 'Ülkenin en yüksek dağları, basamaklı pirinç tarlaları, derin vadiler',
    rrd: 'Dümdüz pirinç tarlaları, dar ve yüksek evler, nehir setleri',
    ncc: 'Dar kıyı şeridi, kum tepeleri, yol boyu uzayan köyler, batıda dağlar',
    scc: 'Uzun plajlar, balıkçı tekneleri, tuğla Cham kuleleri, kurak kıyı ve tuz tarlaları',
    ch: 'Kırmızı toprak, kahve ve karabiber bahçeleri, çam ormanı, dalgalı platolar',
    se: 'Kauçuk ve kaju plantasyonları, sanayi siteleri, geniş ve yoğun yollar',
    md: 'Kanallar ve köprüler, hindistan cevizi palmiyeleri, su kenarına dizilmiş evler'
  };

  /* ---------- öğe anahtarları ---------- */
  function itemKeys(kind, scope) {
    const inP = p => !scope || !scope.length || scope.indexOf(p.region) >= 0;
    const ps = P.filter(inP);
    switch (kind) {
      case 'loc': case 'a2p': case 'nm2m': return ps.map(p => kind + ':' + p.id);
      case 'cap': return ps.filter(hasCap).map(p => 'cap:' + p.id);
      case 'plc': {
        const out = [];
        ps.forEach(p => p.places.forEach((x, i) => { if (signable(x) && norm(x) !== norm(p.cap)) out.push('plc:' + p.id + '#' + i); }));
        return out;
      }
      case 'syl': return scope && scope.length ? [] : Nm.SYLQ.map(x => 'syl:' + x.id);
      case 'regloc': return D.regions.filter(r => !scope || !scope.length || scope.indexOf(r.id) >= 0).map(r => 'regloc:' + r.id);
    }
    return [];
  }
  /* bir ile ait bütün anahtarlar (ilerleme haritası) */
  function provKeys(id) {
    const p = pBy(id), out = ['a2p:' + id, 'loc:' + id];
    if (hasCap(p)) out.push('cap:' + id);
    p.places.forEach((x, i) => { if (signable(x) && norm(x) !== norm(p.cap)) out.push('plc:' + id + '#' + i); });
    return out;
  }
  function ring(id) {
    const n1 = G.p[id].nb.slice(), s1 = new Set(n1), n2 = [];
    n1.forEach(x => G.p[x].nb.forEach(y => { if (y !== id && !s1.has(y) && n2.indexOf(y) < 0) n2.push(y); }));
    return { n1, n2, s1, s2: new Set(n2) };
  }

  /* ---------- soru üretimi (biçim: js/play.js başlığı; el/mini öğelerini js/play-vn.js ekler) ---------- */
  function build(key) {
    const ix = key.indexOf(':'), kind = key.slice(0, ix), rest = key.slice(ix + 1);
    const q = { key, kind, mode: 'map', ask: '', prompt: null, accept: [], focus: [], options: null, correct: null, answer: '', note: '', show: [], primary: null, plain: false };
    const one = p => { q.accept = [p.id]; q.show = [p.id]; q.primary = p.id; q.answer = shortName(p); };
    switch (kind) {
      case 'a2p': {
        const p = pBy(rest), fam = D.families.filter(f => f.k === p.area.slice(0, 2))[0];
        q.ask = 'Bu dükkân hangi ilde?'; one(p);
        q.prompt = { t: 'phone', area: A0(p.area) };
        q.answer = A0(p.area) + ', ' + shortName(p);
        q.note = p.area.length === 2 ? 'İki haneli kod yalnızca iki şehirde var: Hà Nội 024, TP.HCM 028.' : A0(fam.k) + 'x ile başlayan kodlar: ' + fam.tr.split(' (')[0] + '.';
        break;
      }
      case 'loc': {
        const p = pBy(rest);
        q.ask = 'Bu il nerede?'; one(p);
        q.prompt = { t: 'road', main: (p.type === 'city' ? 'TP. ' : 'Tỉnh ') + shortName(p) };
        q.note = Nm.info(p.id).tell;
        break;
      }
      case 'cap': {
        const p = pBy(rest);
        q.ask = 'Bu şehir hangi ilde?'; one(p);
        q.prompt = { t: 'road', main: p.cap };
        q.answer = p.cap + ', ' + shortName(p);
        q.note = shortName(p) + ' ilinin merkezi.';
        break;
      }
      case 'plc': {
        const m = /^(.+)#(\d+)$/.exec(rest), p = pBy(m[1]), place = p.places[+m[2]];
        q.ask = 'Burası hangi ilde?'; one(p);
        q.prompt = { t: 'road', main: place };
        q.answer = place + ', ' + shortName(p);
        break;
      }
      case 'regloc': {
        const r = D.regionById[rest];
        q.ask = 'Bu manzara hangi bölgede?'; q.plain = true;
        q.accept = P.filter(x => x.region === r.id).map(x => x.id); q.show = q.accept;
        q.prompt = { t: 'photo', set: 'vn-' + r.id, main: r.short };
        q.answer = r.tr; q.note = SCENE[r.id] + '.'; q.card = { k: 'region', id: r.id };
        break;
      }
      case 'nm2m': {
        const p = pBy(rest), mac = D.macroById[p.macro];
        q.mode = 'mc'; q.plain = true;
        q.ask = 'Yalnızca adına bakarak: ülkenin neresi?';
        q.prompt = { t: 'road', main: shortName(p) };
        q.options = D.macros.map(x => ({ id: x.id, label: x.tr, cls: 'q' + MACRO_SW[x.id] }));
        q.correct = mac.id; q.answer = shortName(p) + ', ' + mac.tr.toLowerCase();
        q.show = [p.id]; q.primary = p.id; q.note = Nm.info(p.id).tell; q.card = { k: 'name', id: p.id };
        break;
      }
      case 'syl': {
        const it = Nm.sylqById[rest];
        q.mode = 'mc'; q.plain = true;
        q.ask = 'Bu ad kalıbı nereyi gösterir?';
        q.prompt = { t: 'road', main: it.p, sub: it.ex };
        if (it.ans.t === 'h') {
          q.options = [{ id: 'N', label: 'Kuzey yarı', cls: 'q4' }, { id: 'S', label: 'Güney yarı', cls: 'q6' }];
        } else if (it.ans.t === 'm') {
          q.options = D.macros.map(x => ({ id: x.id, label: x.tr, cls: 'q' + MACRO_SW[x.id] }));
        } else {
          const r = D.regionById[it.ans.id];
          q.options = U.shuffle([r].concat(U.sample(D.regions.filter(x => x.id !== r.id), 3))).map(x => ({ id: x.id, label: x.short, cls: 'q' + regIdx[x.id] }));
        }
        q.correct = it.ans.id;
        q.answer = it.p + ', ' + q.options.filter(o => o.id === q.correct)[0].label;
        q.show = it.ids.slice(); q.primary = it.ids[0]; q.note = it.why;
        break;
      }
    }
    return q;
  }

  /* ---------- arama (Keşfet) ---------- */
  function search(query) {
    const raw = String(query || '').trim();
    const qn = norm(raw);
    if (!qn) return [];
    const digits = raw.replace(/[\s()+.\-]/g, '');
    const isNum = /^\d+$/.test(digits);
    const res = [];
    const score = (n) => (n === qn ? 3 : n.indexOf(qn) === 0 ? 2 : n.indexOf(qn) > 0 ? 1 : 0);
    if (isNum) {
      const a = areaDigits(digits);
      if (a) P.forEach(p => { if (p.area === a || (a.length >= 2 && p.area.indexOf(a) === 0 && digits.charAt(0) === '0')) res.push({ type: 'area', id: p.id, label: shortName(p), sub: 'Alan kodu ' + A0(p.area), s: p.area === a ? 4 : 1.5 }); });
    }
    P.forEach(p => {
      const sc = Math.max.apply(null, Array.from(nameSet(p)).map(score));
      if (sc > 0) res.push({ type: 'prov', id: p.id, label: shortName(p), sub: typeTR(p.type) + ', ' + D.regionById[p.region].short, s: sc + 1 });
      if (hasCap(p)) {
        const sc2 = Math.max.apply(null, Array.from(capSet(p)).map(score));
        if (sc2 > 0) res.push({ type: 'cap', id: p.id, label: p.cap, sub: shortName(p) + ' merkezi', s: sc2 + 0.4 });
      }
      p.places.forEach(pl => { const s2 = score(norm(pl)); if (s2 > 0) res.push({ type: 'place', id: p.id, label: pl, sub: shortName(p), s: s2 }); });
    });
    if (g.Places && !isNum) g.Places.find('VN_PLACES', raw, 10).forEach(x => res.push({ type: 'place', id: x.id, label: x.name, sub: shortName(D.pById[x.id]), s: x.exact ? 3 : 1.2 }));
    res.sort((a, b) => b.s - a.s);
    const seen = new Set(), out = [];
    res.forEach(r => { const k = (r.type === 'cap' ? 'place' : r.type) + r.id + norm(r.label); if (!seen.has(k)) { seen.add(k); out.push(r); } });
    return out.slice(0, 10);
  }

  g.Bank = {
    KINDS, CATS, ALL_KINDS, PRESETS, SCENE, itemKeys, provKeys, build, search,
    shortName, typeTR, A0, hasCap, regIdx, areaDigits, ring
  };
})(typeof window !== 'undefined' ? window : globalThis);
