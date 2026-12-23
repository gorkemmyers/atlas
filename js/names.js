/* names.js — Vietnam: il adı kalıpları ve alan kodu düzeni (yalnızca veri + küçük sorgu yardımcıları).
   Her iddia tools/verify-names.cjs ile gerçek veriye (bölge, merkez noktası, kodlar) karşı denetlenir. */
(function (g) {
  'use strict';
  var D = g.VN_DATA, P = D.provinces, norm = D.norm;

  /* Kuzey yarı = Kuzeydoğu, Kuzeybatı, Kızıl Nehir, Kuzey Orta Kıyı · Güney yarı = geri kalan dört bölge */
  var NORTH = ['ne', 'nw', 'rrd', 'ncc'], SOUTH = ['scc', 'ch', 'se', 'md'];
  function half(regionId) { return NORTH.indexOf(regionId) >= 0 ? 'N' : 'S'; }

  /* ---------- 13 ad ailesi (her il tam olarak birinde; haritada "İl adı kalıbı" renkleri) ---------- */
  var FAMS = [
    { id: 'binhN', cls: 'q4',  label: '…Bình', sub: 'Kuzey yarı', rule: 'binh' },
    { id: 'binhS', cls: 'q6',  label: 'Bình…', sub: 'Güney yarı', rule: 'binh' },
    { id: 'quang', cls: 'q2',  label: 'Quảng dizisi', sub: 'Orta kıyı', rule: 'quang' },
    { id: 'ha',    cls: 'q1',  label: 'Hà…', sub: 'Kuzey', rule: 'ha' },
    { id: 'bac',   cls: 'q11', label: 'Bắc…', sub: 'Kuzey', rule: 'bac' },
    { id: 'trio',  cls: 'q7',  label: 'Thanh, Nghệ, Tĩnh', sub: 'Kuzey Orta Kıyı', rule: 'trio' },
    { id: 'hl',    cls: 'q5',  label: 'Đắk, Kon, Gia', sub: 'Orta Yaylalar', rule: 'hl' },
    { id: 'loc',   cls: 'q0',  label: 'Yerel adlar', sub: 'Mekong Deltası', rule: 'loc' },
    { id: 'giang', cls: 'q8',  label: 'An, Kiên, Tiền, Hậu Giang', sub: 'Mekong Deltası', rule: 'giang' },
    { id: 'word',  cls: 'q9',  label: 'Sơn, Hải, Tây, Biên, Cao', sub: 'Anlamı yer gösterir', rule: 'word' },
    { id: 'solo',  cls: 'q10', label: 'Tek tek', sub: 'Her biri ayrı ipucu', rule: 'word' },
    { id: 'trap',  cls: 'q3',  label: 'Yanıltanlar', sub: 'Başka yeri düşündürür', rule: 'trap' },
    { id: 'wish',  cls: 'qn',  label: 'Nötr adlar', sub: 'Yer söylemez', rule: 'wish' }
  ];
  var famById = {};
  FAMS.forEach(function (f) { famById[f.id] = f; });

  var WISH = 'Adı yer hakkında bir şey söylemez; alan koduna bak.';

  /* ---------- 63 il: [id, aile, güç (0 yer söylemez … 3 kesine yakın), [[hece, anlam]…], anlam, ipucu, kökeni tartışmalı mı] ---------- */
  var ROWS = [
    // Kuzeydoğu
    ['ha-giang', 'ha', 3, [['Hà', 'nehir'], ['Giang', 'nehir']], '“Nehir–ırmak” (河江)', 'Hà ile başlayan dört il de kuzeyde. Burası ülkenin en kuzey ucu.', 0],
    ['cao-bang', 'word', 1, [['Cao', 'yüksek'], ['Bằng', 'düz']], '“Yüksek düzlük” (高平)', 'Cao “yüksek” demek: kuzeydeki platolar, Çin sınırı.', 0],
    ['bac-kan', 'bac', 3, [['Bắc', 'kuzey'], ['Kạn', 'yerel (Tày) sözcük']], '“Bắc” = kuzey; “Kạn” Tày kökenli sayılır', 'Bắc “kuzey” demek; Bắc ile başlayan üç il de kuzeyde.', 1],
    ['tuyen-quang', 'wish', 0, [['Tuyên', 'ilan etmek'], ['Quang', 'ışık']], '“Işığı ilan eden” (宣光)', WISH, 0],
    ['lang-son', 'word', 2, [['Lạng', 'dürüst'], ['Sơn', 'dağ']], '“Dürüst dağ” (諒山)', 'Sơn “dağ” demek: kuzeyin dağları, Çin sınırı.', 0],
    ['thai-nguyen', 'wish', 0, [['Thái', 'büyük'], ['Nguyên', 'ova']], '“Büyük ova” (太原)', WISH, 0],
    ['phu-tho', 'wish', 0, [['Phú', 'zengin'], ['Thọ', 'uzun ömür']], '“Zenginlik ve uzun ömür” (富壽)', WISH, 0],
    ['bac-giang', 'bac', 3, [['Bắc', 'kuzey'], ['Giang', 'nehir']], '“Kuzey nehri” (北江)', 'Bắc “kuzey” demek; Bắc ile başlayan üç il de kuzeyde.', 0],
    ['quang-ninh', 'trap', 0, [['Quảng', 'geniş'], ['Ninh', 'huzur']], '“Geniş huzur” (廣寧)', 'Yanıltır: Quảng ile başlar ama orta kıyıda değil, en kuzeydoğuda (Hạ Long).', 0],
    // Kuzeybatı
    ['lai-chau', 'solo', 1, [['Lai', 'Thái “Mường Lay”'], ['Châu', 'eyalet']], 'Thái “Mường Lay” adından; Châu = eyalet', 'Thái dilinden gelen yerel bir ad: kuzeybatının dağları.', 1],
    ['dien-bien', 'word', 1, [['Điện', 'sağlamlaştırmak'], ['Biên', 'sınır']], '“Sınırı sağlamlaştıran” (奠邊)', 'Biên “sınır” demek: Laos sınırı, kuzeybatı.', 0],
    ['son-la', 'word', 2, [['Sơn', 'dağ'], ['La', 'köken tartışmalı']], '“Dağ” + La (山羅)', 'Sơn “dağ” demek: kuzeybatının dağları, Laos sınırı.', 1],
    ['hoa-binh', 'binhN', 3, [['Hòa', 'uyum'], ['Bình', 'barış']], '“Uyum ve barış” (和平)', 'Bình adın sonunda: kuzey yarı.', 0],
    ['lao-cai', 'trap', 0, [['Lào', '← Lão: eski'], ['Cai', '← Nhai: sokak']], '老街 “Lão Nhai” = eski sokak', 'Yanıltır: Laos’la ilgisi yok, Çin sınırında (Sa Pa).', 0],
    ['yen-bai', 'wish', 0, [['Yên', 'huzur'], ['Bái', 'bolluk']], '“Huzur ve bolluk” (安沛)', WISH, 0],
    // Kızıl Nehir Deltası
    ['ha-noi', 'ha', 3, [['Hà', 'nehir'], ['Nội', 'iç']], '“Nehirlerin içi” (河內)', 'Hà ile başlayan dört il de kuzeyde.', 0],
    ['hai-phong', 'word', 2, [['Hải', 'deniz'], ['Phòng', 'savunma']], '“Deniz savunması” (海防)', 'Hải “deniz” demek: Kızıl Nehir Deltası’nın kıyısı.', 0],
    ['vinh-phuc', 'wish', 1, [['Vĩnh', 'ebedî'], ['Phúc', 'bereket']], '“Ebedî bereket” (永福)', 'Phúc kuzeydeki yazım; güneyde aynı sözcük Phước olur.', 0],
    ['bac-ninh', 'bac', 3, [['Bắc', 'kuzey'], ['Ninh', 'huzur']], '“Kuzey huzuru” (北寧)', 'Bắc “kuzey” demek; Bắc ile başlayan üç il de kuzeyde.', 0],
    ['hai-duong', 'word', 2, [['Hải', 'deniz'], ['Dương', 'güneş']], '“Deniz” + “güneş” (海陽)', 'Hải “deniz” demek: deltanın denize yakın doğusu.', 0],
    ['hung-yen', 'wish', 0, [['Hưng', 'gelişmek'], ['Yên', 'huzur']], '“Gelişen huzur” (興安)', WISH, 0],
    ['thai-binh', 'binhN', 3, [['Thái', 'büyük'], ['Bình', 'barış']], '“Büyük barış” (太平)', 'Bình adın sonunda: kuzey yarı.', 0],
    ['ha-nam', 'ha', 3, [['Hà', 'nehir'], ['Nam', 'güney']], '“Nehrin güneyi” (河南)', 'Hà ile başlar, kuzeydedir. Nam “güney” ama Kızıl Nehir’in güneyi.', 0],
    ['nam-dinh', 'trap', 0, [['Nam', 'güney'], ['Định', 'sabit']], '“Güneyde sabitlenen” (南定)', 'Yanıltır: Nam “güney” demek ama il kuzeydeki deltada.', 0],
    ['ninh-binh', 'binhN', 3, [['Ninh', 'huzur'], ['Bình', 'barış']], '“Huzur ve barış” (寧平)', 'Bình adın sonunda: kuzey yarı.', 0],
    // Kuzey Orta Kıyı
    ['thanh-hoa', 'trio', 2, [['Thanh', 'berrak'], ['Hóa', 'dönüşüm']], '“Berrak dönüşüm” (清化)', 'Thanh Hóa, Nghệ An, Hà Tĩnh üçlüsünün en kuzeydeki ili.', 0],
    ['nghe-an', 'trio', 2, [['Nghệ', 'düzen'], ['An', 'huzur']], '“Düzen ve huzur” (乂安)', 'Thanh Hóa, Nghệ An, Hà Tĩnh üçlüsünün ortadaki ili.', 0],
    ['ha-tinh', 'trio', 3, [['Hà', 'nehir'], ['Tĩnh', 'sakin']], '“Sakin nehir” (河靜)', 'Thanh Hóa, Nghệ An, Hà Tĩnh üçlüsünün en güneydeki ili.', 0],
    ['quang-binh', 'quang', 3, [['Quảng', 'geniş'], ['Bình', 'barış']], '“Geniş barış” (廣平)', 'Quảng dizisinin en kuzeydeki ili: orta kıyı.', 0],
    ['quang-tri', 'quang', 3, [['Quảng', 'geniş'], ['Trị', 'yönetmek']], '“Geniş yönetim” (廣治)', 'Quảng dizisinin ikincisi, Quảng Bình’in güneyinde.', 0],
    ['thua-thien-hue', 'quang', 2, [['Thừa Thiên', 'göğün buyruğunu almak'], ['Huế', 'eski kent adı']], '“Göğün buyruğunu alan” (承天)', 'Quảng Trị’nin güneyinde, orta kıyıda.', 0],
    // Güney Orta Kıyı
    ['da-nang', 'quang', 2, [['Đà Nẵng', 'Cham kökenli ad']], 'Cham kökenli ad (“geniş nehir ağzı” denir)', 'Quảng Nam’ın kuzeyinde, Hải Vân Geçidi’nin hemen güneyinde.', 1],
    ['quang-nam', 'quang', 3, [['Quảng', 'geniş'], ['Nam', 'güney']], '“Geniş güney” (廣南)', 'Quảng dizisinde. Nam “güney” ama ülkenin güneyi değil, orta kıyı.', 0],
    ['quang-ngai', 'quang', 3, [['Quảng', 'geniş'], ['Ngãi', 'adalet']], '“Geniş adalet” (廣義)', 'Quảng dizisinin en güneydeki ili.', 0],
    ['binh-dinh', 'binhS', 3, [['Bình', 'barış'], ['Định', 'sabit']], '“Barışa kavuşan” (平定)', 'Bình adın başında: güney yarı.', 0],
    ['phu-yen', 'wish', 0, [['Phú', 'zengin'], ['Yên', 'huzur']], '“Zengin huzur” (富安)', WISH, 0],
    ['khanh-hoa', 'wish', 0, [['Khánh', 'kutlama'], ['Hòa', 'uyum']], '“Kutlanan uyum” (慶和)', WISH, 0],
    ['ninh-thuan', 'solo', 2, [['Ninh', 'huzur'], ['Thuận', 'uyum']], '“Huzur ve uyum” (寧順)', 'Thuận ile biten iki il de ülkenin en kurak kıyısında.', 0],
    ['binh-thuan', 'binhS', 3, [['Bình', 'barış'], ['Thuận', 'uyum']], '“Barış ve uyum” (平順)', 'Bình başta: güney yarı. Thuận: kurak güney kıyı.', 0],
    // Orta Yaylalar
    ['kon-tum', 'hl', 3, [['Kon', 'köy'], ['Tum', 'gölet']], 'Bahnar dili: “gölet köyü” denir', 'Kon yayla dillerinde “köy” demek: Orta Yaylalar.', 1],
    ['gia-lai', 'hl', 3, [['Gia Lai', '← Jrai (Jarai halkı)']], 'Jarai halkının adından (“Jrai”)', 'Adı Jarai halkından gelir: Orta Yaylalar.', 0],
    ['dak-lak', 'hl', 3, [['Đắk', 'su'], ['Lắk', 'göl']], '“Lắk Gölü” (Đắk = su)', 'Đắk yayla dillerinde “su” demek: Orta Yaylalar.', 0],
    ['dak-nong', 'hl', 3, [['Đắk', 'su'], ['Nông', '← M’nông halkı']], '“M’nông suyu”', 'Đắk yayla dillerinde “su” demek: Orta Yaylalar.', 0],
    ['lam-dong', 'hl', 2, [['Lâm', 'orman'], ['Đồng', 'ova (köken tartışmalı)']], '“Orman” + Đồng; kökeni tartışmalı', 'Lâm “orman” demek: Yaylalar’ın çam ormanları (Đà Lạt).', 1],
    // Güneydoğu
    ['binh-phuoc', 'binhS', 3, [['Bình', 'barış'], ['Phước', 'bereket (Güney okunuşu)']], '“Barış ve bereket” (平福)', 'Bình başta: güney yarı. Phước de güneydeki yazım.', 0],
    ['tay-ninh', 'word', 2, [['Tây', 'batı'], ['Ninh', 'huzur']], '“Batı huzuru” (西寧)', 'Tây “batı” demek: Saygon’un batısı, Kamboçya sınırı.', 0],
    ['binh-duong', 'binhS', 3, [['Bình', 'barış'], ['Dương', 'güneş']], '“Barış ve güneş” (平陽)', 'Bình adın başında: güney yarı.', 0],
    ['dong-nai', 'solo', 1, [['Đồng', 'ova'], ['Nai', 'köken tartışmalı']], '“Đồng” = ova; Nai’nin kökeni tartışmalı', 'Đồng “ova” demek: güney ovası, Saygon’un doğusu.', 1],
    ['ba-ria-vung-tau', 'solo', 1, [['Bà Rịa', 'yerel ad'], ['Vũng', 'koy'], ['Tàu', 'gemi']], '“Gemi koyu” (Vũng Tàu) + Bà Rịa', 'Vũng “koy”, Tàu “gemi” demek: güney kıyısı.', 1],
    ['ho-chi-minh', 'solo', 2, [['Hồ Chí Minh', 'kişi adı (eski ad: Sài Gòn)']], 'Kişi adı (1976’dan beri); eski ad Sài Gòn', 'Eski adı Sài Gòn; güneyin en büyük şehri.', 0],
    // Mekong Deltası
    ['long-an', 'wish', 0, [['Long', 'gelişme'], ['An', 'huzur']], '“Gelişme ve huzur” (隆安)', WISH, 0],
    ['tien-giang', 'giang', 3, [['Tiền', 'ön'], ['Giang', 'nehir']], '“Ön nehir” (前江): Mekong’un Tiền kolu', 'Tiền ve Hậu Giang, adını Mekong’un iki kolundan alır.', 0],
    ['ben-tre', 'loc', 3, [['Bến', 'iskele'], ['Tre', 'bambu']], '“Bambu iskelesi” denir (köken tartışmalı)', 'Yerel bir ad; bu türden altı il de Mekong Deltası’nda.', 1],
    ['tra-vinh', 'loc', 3, [['Trà Vinh', 'Khmer “Preah Trapeang”']], 'Khmer kökenli yerel ad', 'Khmer kökenli ad; bu türden altı il de Mekong Deltası’nda.', 0],
    ['vinh-long', 'wish', 0, [['Vĩnh', 'ebedî'], ['Long', 'gelişme']], '“Ebedî gelişme” (永隆)', WISH, 0],
    ['dong-thap', 'solo', 1, [['Đồng', 'ova'], ['Tháp', 'kule']], '“Kuleler ovası” (Đồng Tháp Mười)', 'Đồng “ova” demek: Mekong’un sazlık ovası.', 0],
    ['an-giang', 'giang', 2, [['An', 'huzur'], ['Giang', 'nehir']], '“Huzurlu nehir” (安江)', 'Önünde An, Kiên, Tiền ya da Hậu olan Giang’lar Mekong’dadır.', 0],
    ['kien-giang', 'giang', 2, [['Kiên', 'sağlam'], ['Giang', 'nehir']], '“Sağlam nehir” (堅江)', 'Önünde An, Kiên, Tiền ya da Hậu olan Giang’lar Mekong’dadır.', 0],
    ['can-tho', 'loc', 3, [['Cần Thơ', 'yerel ad']], 'Yerel ad; kökeni tartışmalı', 'Yerel bir ad; bu türden altı il de Mekong Deltası’nda.', 1],
    ['hau-giang', 'giang', 3, [['Hậu', 'arka'], ['Giang', 'nehir']], '“Arka nehir” (後江): Mekong’un Hậu kolu', 'Tiền ve Hậu Giang, adını Mekong’un iki kolundan alır.', 0],
    ['soc-trang', 'loc', 3, [['Sóc Trăng', 'Khmer “Srok Khleang”']], 'Khmer kökenli yerel ad', 'Khmer kökenli ad; bu türden altı il de Mekong Deltası’nda.', 0],
    ['bac-lieu', 'loc', 3, [['Bạc Liêu', 'yerel ad']], 'Teochew/Khmer kökenli yerel ad (tartışmalı)', 'Buradaki Bạc, kuzey demek olan Bắc değil. Yerel ad: Mekong Deltası.', 1],
    ['ca-mau', 'loc', 3, [['Cà Mau', 'Khmer “kara su”']], 'Khmer “kara su” (Tuk Khmau) kaynaklı denir', 'Khmer kökenli ad; ülkenin en güney ucu.', 0]
  ];
  var INFO = {};
  ROWS.forEach(function (r) {
    INFO[r[0]] = { id: r[0], fam: r[1], s: r[2], syl: r[3], mean: r[4], tell: r[5], dis: !!r[6] };
  });

  function info(pid) { return INFO[pid] || null; }
  function famOf(pid) { var i = INFO[pid]; return i ? famById[i.fam] : null; }
  function famIds(fid) { return P.filter(function (p) { return INFO[p.id] && INFO[p.id].fam === fid; }).map(function (p) { return p.id; }); }

  /* ---------- kalıplar (İl adları sayfası): p = levhada görülen kalıp, w = nerede, t = tek satır açıklama ---------- */
  var PATTERNS = [
    { id: 'binh', cls: 'q4', p: '…Bình', w: 'Kuzey yarı', t: 'Bình adın sonundaysa. Thái Bình, Ninh Bình, Hòa Bình, Quảng Bình.', ids: ['thai-binh', 'ninh-binh', 'hoa-binh', 'quang-binh'] },
    { id: 'binh', cls: 'q6', p: 'Bình…', w: 'Güney yarı', t: 'Bình adın başındaysa. Bình Định, Bình Thuận, Bình Dương, Bình Phước.', ids: ['binh-dinh', 'binh-thuan', 'binh-duong', 'binh-phuoc'] },
    { id: 'quang', cls: 'q2', p: 'Quảng…', w: 'Orta kıyı', t: 'Kuzeyden güneye Quảng Bình, Quảng Trị, Quảng Nam, Quảng Ngãi. Huế ve Đà Nẵng aralarında kalır.', ids: ['quang-binh', 'quang-tri', 'thua-thien-hue', 'da-nang', 'quang-nam', 'quang-ngai'] },
    { id: 'ha', cls: 'q1', p: 'Hà…', w: 'Kuzey', t: 'Hà “nehir” demek. Hà Giang, Hà Nội, Hà Nam, Hà Tĩnh.', ids: ['ha-noi', 'ha-giang', 'ha-nam', 'ha-tinh'] },
    { id: 'bac', cls: 'q11', p: 'Bắc…', w: 'Kuzey', t: 'Bắc “kuzey” demek. Bắc Kạn, Bắc Giang, Bắc Ninh.', ids: ['bac-giang', 'bac-ninh', 'bac-kan'] },
    { id: 'trio', cls: 'q7', p: 'Thanh, Nghệ, Tĩnh', w: 'Kuzey Orta Kıyı', t: 'Thanh Hóa, Nghệ An, Hà Tĩnh yan yana, kuzeyden güneye bu sırayla.', ids: ['thanh-hoa', 'nghe-an', 'ha-tinh'] },
    { id: 'hl', cls: 'q5', p: 'Đắk, Kon, Gia', w: 'Orta Yaylalar', t: 'Yayla halklarının dilinden adlar: Đắk Lắk, Đắk Nông, Kon Tum, Gia Lai. Lâm Đồng da burada.', ids: ['dak-lak', 'dak-nong', 'kon-tum', 'gia-lai', 'lam-dong'] },
    { id: 'loc', cls: 'q0', p: 'Cà Mau, Cần Thơ', w: 'Mekong Deltası', t: 'Çince kökenli olmayan yerel ve Khmer adları: Cà Mau, Cần Thơ, Sóc Trăng, Trà Vinh, Bạc Liêu, Bến Tre.', ids: ['ca-mau', 'soc-trang', 'tra-vinh', 'bac-lieu', 'ben-tre', 'can-tho'] },
    { id: 'giang', cls: 'q8', p: '…Giang', w: 'Öndeki sözcüğe bak', t: 'Giang da “nehir” demek. An, Kiên, Tiền ve Hậu Giang Mekong’da; Hà ve Bắc Giang kuzeyde.', ids: ['an-giang', 'kien-giang', 'tien-giang', 'hau-giang', 'ha-giang', 'bac-giang'] },
    { id: 'thuan', cls: 'q10', p: '…Thuận', w: 'Kurak güney kıyı', t: 'Ninh Thuận ve Bình Thuận yan yana: kum tepeleri, Cham kuleleri, rüzgâr türbinleri.', ids: ['ninh-thuan', 'binh-thuan'] },
    { id: 'word', cls: 'q9', p: 'Sơn', w: 'Kuzeyin dağları', t: 'Sơn “dağ” demek. Lạng Sơn, Sơn La.', ids: ['lang-son', 'son-la'] },
    { id: 'word', cls: 'q9', p: 'Hải…', w: 'Delta kıyısı, kuzey', t: 'Hải “deniz” demek. Hải Phòng, Hải Dương.', ids: ['hai-phong', 'hai-duong'] },
    { id: 'phuc', cls: 'q4', p: 'Phúc, Phước', w: 'Phúc kuzey, Phước güney', t: 'Aynı sözcüğün iki yazımı: Vĩnh Phúc kuzeyde, Bình Phước güneyde.', ids: ['vinh-phuc', 'binh-phuoc'] }
  ];
  /* adı yanlış yeri düşündürenler */
  var TRAPS = [
    { p: 'Quảng Ninh', t: 'Quảng ile başlar ama orta kıyıda değil, en kuzeydoğuda (Hạ Long).', ids: ['quang-ninh'] },
    { p: 'Nam Định, Hà Nam', t: 'Nam “güney” demek; ikisi de kuzeydeki deltada.', ids: ['nam-dinh', 'ha-nam'] },
    { p: 'Lào Cai', t: 'Laos’la ilgisi yok, Çin sınırında (Sa Pa).', ids: ['lao-cai'] },
    { p: 'Bạc Liêu', t: 'Bạc, kuzey demek olan Bắc değil; işareti farklı. Mekong’un ucunda.', ids: ['bac-lieu'] }
  ];
  /* ilçe, köy ve kasaba adlarında geçen sözcükler */
  var WORDS = [
    { p: 'Buôn, Plei, Kon', m: 'köy', w: 'Orta Yaylalar', r: ['ch'] },
    { p: 'Chư, Krông, Ea, Ia', m: 'dağ, nehir, su', w: 'Orta Yaylalar', r: ['ch'] },
    { p: 'Mường, Bản, Pù', m: 'vadi, köy, dağ', w: 'Kuzeyin dağları', r: ['ne', 'nw', 'ncc'] },
    { p: 'Pác, Na', m: 'ağız, tarla', w: 'Kuzeydoğu', r: ['ne'] },
    { p: 'Vàm, Rạch, Xẻo', m: 'nehir ağzı, kanal', w: 'Mekong Deltası', r: ['md'] },
    { p: 'Phan', m: 'Cham kökenli ad', w: 'Güney Orta Kıyı', r: ['scc'] }
  ];

  /* ---------- yer adı önekleri (Pratik ipuçları ve Rehber) ---------- */
  var PLACE_CUES = [
    { re: /^(buon|plei|pleiku|chu|krong|ea|ia|dak|kon)$/, regions: ['ch'], t: 'Buôn, Plei, Chư, Krông, Ea, Đắk ve Kon yayla dillerinden sözcüklerdir: Orta Yaylalar.' },
    { re: /^(muong|ban|pu)$/, half: 'N', t: 'Mường, Bản ve Pù dağ halklarının sözcükleridir: kuzeyin dağlık kesimi.' },
    { re: /^(pac|na)$/, regions: ['ne'], t: 'Pác ve Na, Tày ve Nùng dillerinden: kuzeydoğunun sınır dağları.' },
    { re: /^(vam|rach|xeo|soc)$/, regions: ['md'], t: 'Vàm, Rạch, Xẻo ve Sóc kanal ve nehir sözcükleridir: Mekong Deltası.' },
    { re: /^phan$/, regions: ['scc'], t: 'Phan ile başlayanlar Cham kökenlidir: Güney Orta Kıyı.' },
    { re: /^thu$/, regions: ['se'], t: 'Thủ ile başlayanlar çoğunlukla Saygon çevresindedir.' },
    { re: /^long$/, half: 'S', t: 'Long ile başlayanlar çoğunlukla güneydedir.' }
  ];

  /* ---------- Quiz maddeleri: "hece / önek → nerede?" ---------- */
  /* ans.t: 'h' = Kuzey/Güney yarı · 'm' = Kuzey/Orta/Güney · 'r' = 8 bölgeden biri */
  var SYLQ = [
    { id: 'binh-end', p: '…Bình', ex: 'Bình sonda: Thái Bình, Ninh Bình, Hòa Bình', ans: { t: 'h', id: 'N' }, why: 'Bình adın sonundaysa il kuzey yarıdadır: Thái Bình, Ninh Bình, Hòa Bình, Quảng Bình.', ids: ['thai-binh', 'ninh-binh', 'hoa-binh', 'quang-binh'] },
    { id: 'binh-start', p: 'Bình…', ex: 'Bình başta: Bình Định, Bình Thuận, Bình Dương', ans: { t: 'h', id: 'S' }, why: 'Bình adın başındaysa il güney yarıdadır: Bình Định, Bình Thuận, Bình Dương, Bình Phước.', ids: ['binh-dinh', 'binh-thuan', 'binh-duong', 'binh-phuoc'] },
    { id: 'quang', p: 'Quảng…', ex: 'Quảng Bình, Quảng Trị, Quảng Nam, Quảng Ngãi', ans: { t: 'm', id: 'C' }, why: 'Quảng ile başlayan iller orta kıyıda sıralanır. Tek istisna Quảng Ninh, en kuzeydoğuda.', ids: ['quang-binh', 'quang-tri', 'quang-nam', 'quang-ngai'] },
    { id: 'ha-bac', p: 'Hà…, Bắc…', ex: 'Hà Nội, Hà Giang, Bắc Ninh, Bắc Giang', ans: { t: 'h', id: 'N' }, why: 'Hà (nehir) ya da Bắc (kuzey) ile başlayan yedi ilin hepsi kuzey yarıda.', ids: ['ha-noi', 'ha-giang', 'ha-nam', 'ha-tinh', 'bac-giang', 'bac-ninh', 'bac-kan'] },
    { id: 'nam-trap', p: 'Hà Nam, Nam Định', ex: 'Nam “güney” demek, burada yanıltır', ans: { t: 'h', id: 'N' }, why: 'Bu iki il güneyde değil, Kızıl Nehir Deltası’nda. Adları o günkü başkentin güneyinde oldukları için böyle.', ids: ['ha-nam', 'nam-dinh'] },
    { id: 'tnt', p: 'Thanh Hóa, Nghệ An, Hà Tĩnh', ex: '', ans: { t: 'r', id: 'ncc' }, why: 'Üçü yan yana, Kuzey Orta Kıyı’da; kuzeyden güneye bu sırayla gelir.', ids: ['thanh-hoa', 'nghe-an', 'ha-tinh'] },
    { id: 'dak', p: 'Đắk…, Kon…, Gia…', ex: 'Đắk Lắk, Kon Tum, Gia Lai', ans: { t: 'r', id: 'ch' }, why: 'Đắk (su), Kon (köy) ve Gia (Jarai) yayla halklarının sözcükleri; Orta Yaylalar’ı gösterir.', ids: ['dak-lak', 'dak-nong', 'kon-tum', 'gia-lai'] },
    { id: 'buon', p: 'Buôn, Plei, Chư, Krông, Ea', ex: 'Buôn Ma Thuột, Pleiku, Krông Nô', ans: { t: 'r', id: 'ch' }, why: 'Yer adlarında geçen yayla sözcükleri; Orta Yaylalar’ı gösterir.', ids: ['dak-lak', 'gia-lai', 'dak-nong'] },
    { id: 'loc', p: 'Cà Mau, Sóc Trăng, Trà Vinh, Bạc Liêu', ex: 'Bến Tre ve Cần Thơ da aynı türden', ans: { t: 'r', id: 'md' }, why: 'Çince kökenli olmayan bu yerel ve Khmer adlarının altısı da Mekong Deltası’nda.', ids: ['ca-mau', 'soc-trang', 'tra-vinh', 'bac-lieu', 'ben-tre', 'can-tho'] },
    { id: 'vam', p: 'Vàm, Rạch, Xẻo, Sóc', ex: 'Vàm Cỏ, Rạch Giá, Xẻo Quít, Sóc Trăng', ans: { t: 'r', id: 'md' }, why: 'Kanal ve nehir ağzı sözcükleri Mekong Deltası’na özgüdür.', ids: ['long-an', 'kien-giang', 'dong-thap', 'soc-trang'] },
    { id: 'tien-hau', p: 'Tiền Giang, Hậu Giang', ex: 'Tiền ön, Hậu arka demek', ans: { t: 'r', id: 'md' }, why: 'Mekong’un ön ve arka kolu; ikisi de deltanın ortasında.', ids: ['tien-giang', 'hau-giang'] },
    { id: 'muong', p: 'Mường, Bản, Pù', ex: 'Mường Phăng, Bản Giốc, Pù Luông', ans: { t: 'h', id: 'N' }, why: 'Tai dilli dağ halklarının sözcükleri; kuzeyin dağlık kesimini gösterir.', ids: ['dien-bien', 'cao-bang', 'thanh-hoa'] },
    { id: 'thuan', p: '…Thuận', ex: 'Ninh Thuận, Bình Thuận', ans: { t: 'r', id: 'scc' }, why: 'İkisi yan yana, ülkenin en kurak kıyısında: Güney Orta Kıyı.', ids: ['ninh-thuan', 'binh-thuan'] },
    { id: 'phan', p: 'Phan…', ex: 'Phan Rang, Phan Thiết', ans: { t: 'r', id: 'scc' }, why: 'Cham kökenli adlar; Ninh Thuận ve Bình Thuận kıyısını gösterir.', ids: ['ninh-thuan', 'binh-thuan'] },
    { id: 'son', p: 'Sơn', ex: 'Lạng Sơn, Sơn La', ans: { t: 'h', id: 'N' }, why: 'Sơn “dağ” demek. İl adında geçen ikisi de kuzeyin dağlarında.', ids: ['lang-son', 'son-la'] },
    { id: 'hai', p: 'Hải…', ex: 'Hải Phòng, Hải Dương', ans: { t: 'r', id: 'rrd' }, why: 'Hải “deniz” demek. İkisi de Kızıl Nehir Deltası’nın denize yakın doğusunda.', ids: ['hai-phong', 'hai-duong'] },
    { id: 'tay', p: 'Tây Ninh', ex: 'Tây “batı” demek', ans: { t: 'r', id: 'se' }, why: 'Saygon’un batısında, Kamboçya sınırında: Güneydoğu bölgesi.', ids: ['tay-ninh'] },
    { id: 'phuoc', p: 'Phước', ex: 'Bình Phước, Phước Long', ans: { t: 'h', id: 'S' }, why: 'Aynı sözcük kuzeyde Phúc, güneyde Phước yazılır.', ids: ['binh-phuoc'] },
    { id: 'phuc', p: 'Phúc', ex: 'Vĩnh Phúc, Phúc Yên', ans: { t: 'h', id: 'N' }, why: 'Aynı sözcük kuzeyde Phúc, güneyde Phước yazılır.', ids: ['vinh-phuc'] }
  ];
  var sylqById = {};
  SYLQ.forEach(function (x) { sylqById[x.id] = x; });

  /* ---------- ALAN KODU mantığı ---------- */
  var AREA = {
    /* ilk iki hane (02 x ·): kuzeyden güneye */
    sweep: [
      { k: '20', d: '0', t: 'Kuzeydoğu', n: 'Çin sınırı, Hạ Long' },
      { k: '21', d: '1', t: 'Kuzeybatı', n: 'Dağlar ve Laos sınırı; Hà Giang, Phú Thọ ve Vĩnh Phúc de 021x kullanır' },
      { k: '22', d: '2', t: 'Kızıl Nehir Deltası', n: 'Hà Nội’nin doğusu ve güneyi' },
      { k: '23', d: '3', t: 'Kuzey Orta Kıyı', n: 'Thanh Hóa’dan Đà Nẵng ve Quảng Nam’a' },
      { k: '24', d: '4', t: 'Hà Nội', n: 'Tek şehrin kodu' },
      { k: '25', d: '5', t: 'Güney Orta Kıyı', n: 'Đồng Nai (0251) ile Vũng Tàu (0254) da burada' },
      { k: '26', d: '6', t: 'Orta Yaylalar', n: 'Beş yayla ili' },
      { k: '27', d: '7', t: 'Saygon çevresi', n: 'Güneydoğu ve deltanın kuzeyi; sırası yok' },
      { k: '28', d: '8', t: 'TP. Hồ Chí Minh', n: 'Tek şehrin kodu (Saygon)' },
      { k: '29', d: '9', t: 'Mekong Deltası', n: 'Deltanın güneyi, Cà Mau’ya kadar' }
    ],
    /* son hane büyüdükçe güneye inen diziler (verify-names.cjs merkez noktalarıyla denetler) */
    ladders: [
      { id: 'qbh', codes: ['232', '233', '234'], ids: ['quang-binh', 'quang-tri', 'thua-thien-hue'] },
      { id: 'tnt', codes: ['237', '238', '239'], ids: ['thanh-hoa', 'nghe-an', 'ha-tinh'] },
      { id: 'sc', codes: ['255', '256', '257', '258', '259'], ids: ['quang-ngai', 'binh-dinh', 'phu-yen', 'khanh-hoa', 'ninh-thuan'] }
    ],
    swap: { codes: ['235', '236'], ids: ['quang-nam', 'da-nang'], note: '0235 Quảng Nam, 0236 Đà Nẵng: Đà Nẵng daha kuzeyde olduğu hâlde numarası büyük.' }
  };

  /* ---------- küçük yardımcılar ---------- */
  /* Metindeki verilen adların geçtiği yerleri (aksan/harf büyüklüğü fark etmez, sözcük sınırıyla) ??? yap */
  function maskText(text, variants) {
    var src = String(text), vs = (variants || []).map(function (v) { return norm(v); }).filter(function (v) { return v.length >= 2; });
    if (!vs.length) return src;
    vs.sort(function (a, b) { return b.length - a.length; });
    var nstr = '', map = [], i, c, nc, j;
    for (i = 0; i < src.length; i++) {
      c = src.charAt(i); nc = norm(c);
      for (j = 0; j < nc.length; j++) { nstr += nc.charAt(j); map.push(i); }
    }
    var isL = function (ch) { return /[A-Za-z0-9À-ỹ]/.test(ch || ''); };
    var spans = [], pos, v, k, idx, s0, e0;
    for (k = 0; k < vs.length; k++) {
      v = vs[k]; pos = 0;
      while ((idx = nstr.indexOf(v, pos)) >= 0) {
        s0 = map[idx]; e0 = map[idx + v.length - 1];
        pos = idx + v.length;
        if (isL(src.charAt(s0 - 1))) continue;
        if (isL(src.charAt(e0 + 1))) {
          /* sözcük ortasında bitiyorsa (ör. "Huế" → "Huế’nin") yalnızca ek bir tırnak veya boşluksa kabul */
          continue;
        }
        spans.push([s0, e0]);
      }
    }
    if (!spans.length) return src;
    spans.sort(function (a, b) { return a[0] - b[0] || b[1] - a[1]; });
    var out = '', last = 0;
    spans.forEach(function (sp) {
      if (sp[0] < last) return;
      out += src.slice(last, sp[0]) + '???';
      last = sp[1] + 1;
    });
    return out + src.slice(last);
  }
  /* il için maske varyantları */
  function variantsOf(o) {
    var out = [o.vi, o.vi.replace(/^TP\.\s*/, ''), o.ascii, o.en].concat(o.alias || []);
    if (o.cap) out.push(o.cap);
    return out.filter(Boolean);
  }
  function mask(text, o) { return maskText(text, variantsOf(o)); }

  g.Names = {
    FAMS: FAMS, famById: famById, INFO: INFO, PATTERNS: PATTERNS, TRAPS: TRAPS, WORDS: WORDS, SYLQ: SYLQ, sylqById: sylqById,
    AREA: AREA, PLACE_CUES: PLACE_CUES, WISH: WISH, NORTH: NORTH, SOUTH: SOUTH, half: half,
    info: info, famOf: famOf, famIds: famIds, maskText: maskText, mask: mask, variantsOf: variantsOf
  };
})(typeof window !== 'undefined' ? window : globalThis);
