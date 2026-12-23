/* build-places.cjs — levhada okunan ilçe, şehir ve kasaba adlarından ile giden arama listesi: js/places-<ülke>.js
     node tools/build-places.cjs <veri klasörü>
   Listeler yalnız aramada kullanılır (js/places.js); soru olmaz, haritada yazmaz. Ülke açılınca iner (js/lazy.js).
   Veri klasörüne şu npm paketlerinin yalnız JSON dosyaları açılır (npm pack; paket kodu çalıştırılmaz):
     memleketim-tr-cities 1.0.0 (MIT)            Türkiye'nin 973 ilçesi; il başına sayıları turkey-neighbourhoods 4.0.3 ile aynı
     @joanjuone/indonesia-regions 0.1.0 (MIT)    Kepmendagri No 300.2.2-2138/2025: 514 kabupaten ve kota
     vietnam-divisions-js 3.0.0 (MIT)            Temmuz 2025'ten önceki 63 ilin ilçeleri
     india-pincode 2.5.9 (MIT)                   165 bin postanelik dizin: ilçe adları (posta kodu tablosu da bununla karşılaştırıldı)
     @geomelon/japan, russia, brazil, mexico, india (CC0, Wikidata)
   Denetim: her ülkede beklenen sayı aşağıda; tutmazsa dosya yazılmaz. */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), DIR = process.argv[2];
if (!DIR) { console.error('veri klasörünü ver'); process.exit(1); }
const w = require('./lib-dom.cjs').load(ROOT, { skip: /places-/ });
const find = (re) => { const hit = []; (function walk(d, n) { fs.readdirSync(d, { withFileTypes: true }).forEach(x => { const p = path.join(d, x.name); if (x.isDirectory() && n < 6) walk(p, n + 1); else if (re.test(p)) hit.push(p); }); })(DIR, 0); if (!hit.length) throw new Error('bulunamadı: ' + re); return hit[0]; };
const json = re => JSON.parse(fs.readFileSync(find(re), 'utf8'));
const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const macron = s => s.replace(/[ōŌ]/g, m => m === 'ō' ? 'o' : 'O').replace(/[ūŪ]/g, m => m === 'ū' ? 'u' : 'U');
const units = id => id === 'guneyasya' ? w.AS_DATA.PLACES.map(p => ({ id: p.id, name: p.en })) : id === 'vietnam' ? w.VN_DATA.provinces.map(p => ({ id: p.id, name: p.vi })) : w.CountryPacks[id].units;
const out = {};
const clean = n => n.replace(/\s*\(.*$/, '').replace(/[,=|"\\]/g, ' ').replace(/\s+/g, ' ').trim();
function put(c, unit, local, latin) { if (!unit) throw new Error(c + ': birimi yok: ' + local); const name = clean(local) + (latin ? '=' + clean(latin) : ''), o = out[c] = out[c] || {}, l = o[unit] = o[unit] || []; if (name && !l.includes(name)) l.push(name); }
const key = n => plain(n).replace(/^tp\. /, '').replace(/\s*[–-]\s*/g, '-');
const byName = id => { const m = {}; units(id).forEach(u => { m[key(u.name)] = u.id; }); return n => m[key(n)]; };

/* Türkiye: "Merkez" tabelada ilçe adı olarak yazmaz */
json(/memleketim[^]*districts\.json$/).forEach(d => { if (d.name !== 'Merkez') put('turkiye', d.plate, d.name); });

/* Endonezya: 38 il haritadaki 33 ile iner; Kabupaten ve Kota öneki atılır */
{ const r = json(/indonesia-regions[^]*regions\.json$/), P = {}, to = { 'Papua Selatan': 'papua', 'Papua Tengah': 'papua', 'Papua Pegunungan': 'papua', 'Papua Barat Daya': 'papua-barat', 'Kalimantan Utara': 'kalimantan-timur' }, ids = units('indonesia').map(u => u.id);
  r.provinces.forEach(p => { const s = plain(p.name).replace(/^(dki|di|daerah istimewa|daerah khusus ibukota|daerah khusus|kepulauan(?= bangka)) /, '').replace(/ /g, '-'); P[p.code] = to[p.name] || ids.find(i => i === s || i === s + '-raya') || null; if (!P[p.code]) throw new Error('il: ' + p.name + ' ' + s); });
  r.regencies.forEach(x => put('indonesia', P[String(x.provinceCode || x.province || x.code.split('.')[0]).slice(0, 2)], x.name.replace(/^(Kabupaten|Kota)( Administrasi)? /, ''))); }

/* Vietnam: eski 63 ilin ilçe, şehir ve kasabaları */
{ const s = fs.readFileSync(find(/vietnam-YO7DIJ3A\.mjs$/), 'utf8'), un = t => JSON.parse('"' + t.replace(/\\x([0-9A-Fa-f]{2})/g, '\\u00$1') + '"'), strip = n => n.replace(/^(Tỉnh|Thành phố|Thị xã|Huyện|Quận)\s+(?!\d)/, ''), id = byName('vietnam'), P = {};
  for (const m of s.matchAll(/\{idProvince:"(\d+)",name:"([^"]*)"\}/g)) { const n = strip(un(m[2])); P[m[1]] = id(n); if (!P[m[1]]) throw new Error('vn ' + n); }
  for (const m of s.matchAll(/\{idProvince:"(\d+)",idDistrict:"(\d+)",name:"([^"]*)"\}/g)) put('vietnam', P[m[1]], strip(un(m[3]))); }

/* Wikidata kaynaklı listeler */
const wd = (c, fn) => { const d = json(new RegExp('geomelon_' + c + '[^]*package/data\\.json$')), R = {}; d.regions.forEach(r => { R[r.id] = r.name; }); d.cities.forEach(x => fn(x, R[x.regionId], new Set(x.settlementTypes || []), x.translations || {})); };

/* Japonya: 市 区 町 村. Levhada Latin adı uzun ünlü işareti olmadan yazar. Kuzey Bölgeleri'nin altı köyü alınmaz */
{ const T = ['city of Japan', 'core city of Japan', 'special city of Japan', 'city designated by government ordinance', 'prefectural capital of Japan', 'special ward of Japan', 'town of Japan', 'village of Japan'], id = byName('japan'), no = new Set(['色丹村', '留夜別村', '留別村', '紗那村', '蘂取村']);
  wd('japan', (x, r, t, tr) => { const ja = tr.ja || ''; if (!/[市区町村]$/.test(ja) || no.has(ja) || !T.some(k => t.has(k))) return; put('japan', id(macron(r || '').replace(' Prefecture', '')), ja, macron(tr.en || x.name).replace(/[- ](City|Town|Village|shi|machi|cho|mura|son|ku)$/i, '')); }); }

/* Rusya: şehirler. Levhada Kiril, altında çoğu zaman Latin. Haritada olmayan bölgeler alınmaz. Latin yazılış tek kurala göre burada üretilir */
const RL = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'shch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya' };
const latin = ru => ru.split(/([\s-]+)/).map(p => { const s = p.toLowerCase().replace(/(ий|ый)$/, 'ы').replace(/^е|(?<=[аеёиоуыэюяьъ])е/g, 'йе').split('').map(c => c in RL ? RL[c] : c).join(''); return p[0] && p[0] !== p[0].toLowerCase() ? s[0].toUpperCase() + s.slice(1) : s; }).join('');
{ const M = { Moscow: 'mow', 'Moscow Oblast': 'mos', Belgorod: 'bel', Bryansk: 'bry', Vladimir: 'vla', Voronezh: 'vor', Ivanovo: 'iva', Kaluga: 'klu', Kostroma: 'kos', Kursk: 'krs', Lipetsk: 'lip', Oryol: 'orl', Ryazan: 'rya', Smolensk: 'smo', Tambov: 'tam', Tver: 'tve', Tula: 'tul', Yaroslavl: 'yar', 'Saint Petersburg': 'spe', Leningrad: 'len', Arkhangelsk: 'ark', Vologda: 'vlg', Kaliningrad: 'kgd', Karelia: 'kr', 'Komi Republic': 'ko', Murmansk: 'mur', Novgorod: 'ngr', Pskov: 'psk', Adygea: 'ad', Astrakhan: 'ast', Volgograd: 'vgg', Kalmykia: 'kl', 'Krasnodar Krai': 'kda', Rostov: 'ros', Dagestan: 'da', Ingushetia: 'in', 'Kabardino-Balkaria': 'kb', 'Karachay-Cherkessia': 'kc', 'North Ossetia–Alania': 'se', 'Stavropol Krai': 'sta', Chechnya: 'ce', Bashkortostan: 'ba', Kirov: 'kir', 'Mari El': 'me', Mordovia: 'mo', 'Nizhny Novgorod': 'niz', Orenburg: 'ore', Penza: 'pnz', 'Perm Krai': 'per', Samara: 'sam', Saratov: 'sar', Tatarstan: 'ta', Udmurtia: 'ud', Ulyanovsk: 'uly', Chuvashia: 'cu', Kurgan: 'kgn', Sverdlovsk: 'sve', Tyumen: 'tyu', 'Khanty-Mansi Autonomous District': 'khm', Chelyabinsk: 'che', 'Yamalo-Nenets Autonomous District': 'yan', 'Altai Republic': 'al', 'Altai Krai': 'alt', Irkutsk: 'irk', Kemerovo: 'kem', 'Krasnoyarsk Krai': 'kya', Novosibirsk: 'nvs', Omsk: 'oms', Tomsk: 'tom', Tuva: 'ty', Khakassia: 'kk', Amur: 'amu', Buryatia: 'bu', 'Jewish Autonomous Oblast': 'yev', 'Zabaykalsky Krai': 'zab', 'Kamchatka Krai': 'kam', Magadan: 'mag', 'Primorsky Krai': 'pri', Sakha: 'sa', Sakhalin: 'sak', 'Khabarovsk Krai': 'kha', 'Chukotka Autonomous District': 'chu' }, fix = { 'Нарьян-Мар': 'nen', 'Канаш': 'cu', 'Москва': 'mow', 'Санкт-Петербург': 'spe' };
  wd('russia', (x, r, t, tr) => { if (!['city or town', 'big city', 'city/town in Russia', 'city'].some(k => t.has(k)) || !tr.ru) return; const u = fix[tr.ru] || M[r] || M[String(r).replace(' Oblast', '')]; if (u) put('russia', 'ru-' + u, tr.ru, latin(tr.ru)); }); }

/* Wikidata'da türü eksik kalan şehirler */
Object.entries({ kgd: 'Советск', kk: 'Абакан Абаза Саяногорск Сорск Черногорск', se: 'Алагир Ардон Беслан Владикавказ Дигора Моздок', pnz: 'Белинский Городище Заречный Каменка Кузнецк Нижний_Ломов Никольск Пенза Сердобск Спасск Сурск',
  per: 'Александровск Березники Верещагино Горнозаводск Гремячинск Губаха Добрянка Кизел Красновишерск Краснокамск Кудымкар Кунгур Лысьва Нытва Оса Оханск Очёр Пермь Соликамск Усолье Чайковский Чердынь Чёрмоз Чернушка Чусовой', ore: 'Абдулино Бугуруслан Бузулук Гай Кувандык Медногорск Новотроицк Оренбург Орск Соль-Илецк Сорочинск Ясный' })
  .forEach(([u, l]) => l.split(' ').forEach(n => put('russia', 'ru-' + u, n.replace('_', ' '), latin(n.replace('_', ' ')))));

/* Brezilya: 5570 belediyenin hepsi */
{ const id = byName('brazil'); wd('brazil', (x, r, t, tr) => { if (t.has('municipality of Brazil')) put('brazil', r === 'Federal District' ? 'df' : id(r), tr.pt || x.name); }); }

/* Meksika: nüfusu 5000 ve üstü yerleşimler */
{ const id = byName('mexico'), A = { 'Mexico City': 'Ciudad de México', 'State of Mexico': 'Estado de México' }; wd('mexico', (x, r, t, tr) => { const n = tr.es || x.name; if (t.has('locality of Mexico') && (x.population || 0) >= 5000 && r && r !== 'Texas' && !/[\[\d]|^(Fraccionamiento|Unidad|Colonia|Ejido|Hacienda|Ex[- ]?hacienda|Conjunto|Residencial|Barrio) /i.test(n)) put('mexico', id(A[r] || r), n); }); }

/* Hindistan: postane dizinindeki ilçeler, bir de nüfusu 50.000'i geçen şehirler */
{ const A = { 'andaman and nicobar islands': 'andaman-nicobar', 'the dadra and nagar haveli and daman and diu': 'dnhdd', 'dadra and nagar haveli and daman and diu': 'dnhdd', 'national capital territory of delhi': 'delhi', 'jammu and kashmir': 'jammu-kashmir' }, ids = units('guneyasya').map(u => u.id), id = s => { const k = plain(s), i = A[k] || k.replace(/ /g, '-'); if (!ids.includes(i)) throw new Error('hindistan: ' + s); return i; };
  const title = s => s.toLowerCase().replace(/(^|[\s.-])([a-z])/g, (m, a, b) => a + b.toUpperCase()).replace(/ And /g, ' and ');
  const pin = JSON.parse(require('zlib').gunzipSync(fs.readFileSync(find(/pincodes\.json\.gz$/)))), n = {};
  pin.forEach(x => { if (x.s && x.s !== 'NA' && x.i && x.i !== 'NA') { const k = x.s + '|' + x.i; n[k] = (n[k] || 0) + 1; } });
  Object.keys(n).forEach(k => { const [s, d] = k.split('|'), other = Object.keys(n).filter(q => q.endsWith('|' + d) && q !== k).reduce((a, q) => a + n[q], 0); if (n[k] > 8 || n[k] > other) put('guneyasya', id(s), title(d)); });
  wd('india', (x, r, t) => { if (r && (x.population || 0) >= 50000 && !t.has('village in India') && /^[A-Za-z .'-]+$/.test(x.name.replace(/\s*\(.*$/, ''))) put('guneyasya', id(r), x.name.replace(/ (Grama Panchayat|metropolitan area|municipality|municipal corporation|town)$/i, '')); }); }

const WANT = { guneyasya: [1000, 1400], turkiye: [915, 930], indonesia: [480, 514], vietnam: [640, 710], japan: [1735, 1760], russia: [1095, 1125], brazil: [5500, 5571], mexico: [1900, 2100] };
const SRC = { guneyasya: 'Hindistan: postane dizinindeki ilçeler (npm india-pincode) ve Wikidata (CC0) şehirleri', turkiye: 'Türkiye’nin 973 ilçesi (Merkez ilçeler hariç)', indonesia: 'Kepmendagri 300.2.2-2138/2025: kabupaten ve kota adları', vietnam: 'Temmuz 2025 öncesi ilçe, şehir ve kasabalar', japan: 'Wikidata (CC0): şehir, ilçe, kasaba ve köyler', russia: 'Wikidata (CC0): şehirler', brazil: 'Wikidata (CC0): belediyeler', mexico: 'Wikidata (CC0): nüfusu 5000’i geçen yerleşimler' };
const VAR = { guneyasya: 'AS', turkiye: 'TR', indonesia: 'ID', vietnam: 'VN', japan: 'JP', russia: 'RU', brazil: 'BR', mexico: 'MX' };
let bad = 0;
Object.keys(WANT).forEach(c => {
  const o = out[c] || {}, n = Object.values(o).reduce((a, l) => a + l.length, 0), ids = units(c).map(u => u.id), miss = ids.filter(i => !o[i]);
  console.log(c.padEnd(10), String(n).padStart(5), 'ad', miss.length ? 'boş birim: ' + miss.join(' ') : '');
  if (n < WANT[c][0] || n > WANT[c][1] || Object.keys(o).some(k => !ids.includes(k))) { bad++; console.log('  BEKLENEN', WANT[c].join('–'), Object.keys(o).filter(k => !ids.includes(k)).join(' ')); return; }
  const loc = c === 'japan' ? 'ja' : c === 'russia' ? 'ru' : 'tr';
  fs.writeFileSync(path.join(ROOT, 'js/places-' + c + '.js'), `/* ${SRC[c]}. Üreten: tools/build-places.cjs; elle düzeltme. Biçim: birim → 'ad,ad' ya da 'yerel=Latin' */\nwindow.${VAR[c]}_PLACES={${ids.filter(i => o[i]).map(i => JSON.stringify(i) + ':' + JSON.stringify(o[i].sort((a, b) => a.localeCompare(b, loc)).join(','))).join(',\n')}};\n`);
});
process.exit(bad ? 1 : 0);
