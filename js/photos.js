/* photos.js — FOTOĞRAF KAYIT DEFTERİ (tek doğru kaynak).
   Her fotoğraf Wikimedia Commons'tan gelir; uygulama dosyayı Special:FilePath ile çağırır (çevrimiçi),
   yazar ve lisans satırı her fotoğrafın altında görünür. Kurallar: KURALLAR.md > "Fotoğraflar".
   Şema:  PHOTOS[anahtar] = { f:'Commons dosya adı.jpg', by:'yazar', lic:'CC BY-SA 4.0', cap:'Türkçe: ne / nerede', v:'doğrulama' }
          v = 'goz' (fotoğraf gözle görüldü ve alt yazıdaki her iddia fotoğrafta doğrulandı)
              · 'aciklama' (yalnızca Commons dosya açıklamasıyla doğrulandı, görüntü görülmedi)
              · 'bekliyor' (doğrulanmadı: yayında gösterilmez)
   İsteğe bağlı görünüm alanları (view() ile eklenir, kit.js çizer):
          d    = [genişlik, yükseklik] özgün piksel boyutu (kırpma ve işaret için ZORUNLU; verify-photos.mjs Commons ile karşılaştırır)
          crop = [x, y, w, h] kırpma, özgün görüntünün 0–1 oranları (levhayı büyütüp yazıyı okunur yapar)
          marks= [[x, y, w, h, 'Türkçe açıklama'], …] 0–1 oranları, TÜM özgün görüntüye göre; sarı kutu + numara, açıklamalar fotoğrafın altında listelenir
   Kümeler: PHOTO_SETS[kümeId] = [anahtar, …]; paketlerdeki `visuals` kartları kümeyi adıyla çağırır.
   ÖNEMLİ: Bir kümedeki tüm fotoğraflar AYNI yeri (aynı birim kimliklerini) göstermelidir; Pratik ve Simülasyon fotoğraf sorusu
   kümeyi cevap anahtarı olarak kullanır. Alt yazı ve kartın "badge" alanı YALNIZCA fotoğrafta gerçekten okunan harf/kodu söyler.
   Yazar ve lisans: Commons dosya sayfasındaki değerler (API: extmetadata Artist / LicenseShortName) aynen yazılır.
   Yazarı ya da lisansı okunamayan dosya yayına girmez (by/lic boş bırakılırsa LIC_SAYFA yedeği görünür, bu bir eksiktir). */
(function (g) {
  'use strict';
  var LIC_SAYFA = 'Serbest lisans (ayrıntı kaynak sayfasında)';
  var P = g.PHOTOS = g.PHOTOS || {};
  var S = g.PHOTO_SETS = g.PHOTO_SETS || {};
  /* add(anahtar, dosya, yazar, lisans, altYazı, doğrulama='goz') */
  function add(k, f, by, lic, cap, v) {
    P[k] = { f: f, by: by || 'Wikimedia Commons katkıcısı', lic: lic || LIC_SAYFA, cap: cap, v: v || 'goz' };
  }

  /* ---- Endonezya: yerel yazılı tabelalar ve geleneksel yapılar (hepsi gözle doğrulandı) ---- */
  /* Java yazısı: Yogyakarta ve Surakarta */
  add('id-jawa-1', 'Yogyakarta Indonesia Jalan-Abu-Bakar-Ali-01.jpg', 'CEphoto, Uwe Aranas', 'CC BY-SA 3.0',
    'Yogyakarta: «Jl. Abu Bakar Ali» sokak levhası. Latin adın altında Java yazısıyla yazılmış ikinci bir satır var.');
  add('id-jawa-2', 'Javanesiska i yogya.jpg', 'Rotsee2', 'CC BY 3.0',
    'Yogyakarta: «Jl. Siliran Lor» levhası, altında Java yazısı satırı.');
  add('id-jawa-3', 'Jalan Slamet Riyadi (Road sign in Surakarta).jpg', 'Meursault2004', 'CC BY-SA 3.0',
    'Surakarta (Solo): «Jl. Brigjend. Slamet Riyadi» levhası, altında Java yazısı satırı.');
  S['id-jawa'] = ['id-jawa-1', 'id-jawa-2', 'id-jawa-3'];

  /* Sunda yazısı: Bandung ve Bogor */
  add('id-sunda-1', 'Jl Braga Street Sign in Bandung.jpg', 'J-lorentz', 'CC BY-SA 4.0',
    'Bandung: «Jl. Braga» levhası. Latin adın altında küçük bir Sunda yazısı satırı var.');
  add('id-sunda-2', 'Street name sign in Bogor uses Roman and Sundanese script.jpg', 'RXerself', 'CC BY-SA 3.0',
    'Bogor: «Jl. Saleh Danasasmita» levhası, altında Sunda yazısı satırı.');
  S['id-sunda'] = ['id-sunda-1', 'id-sunda-2'];

  /* Bali yazısı ve tapınak kapısı */
  add('id-bali-1', 'Sign of Klungkung Regent\'s Office.JPG', 'Alteaven', 'CC BY-SA 3.0',
    'Klungkung (Bali): ilçe başkanlığı tabelası. Latin satırların altında üç ayrı Bali yazısı satırı var.');
  add('id-bali-2', 'A school code in Bali.jpg', 'Mx. Granger', 'CC0',
    'Bali: okul tabelası. Bali yazısı satırı, altındaki Latin «NPSN» kodunun ÜSTÜNDE duruyor.');
  S['id-bali'] = ['id-bali-1', 'id-bali-2'];
  add('id-pura-1', 'Balinese Traditional Temple 1454.jpg', 'Michael Gunther', 'CC BY-SA 4.0',
    'Bali: tapınak girişi. Ortadan ikiye bölünmüş, süslü taş kule çifti (candi bentar); iki yanında heykeller ve şemsiyeler.');
  S['id-pura'] = ['id-pura-1'];

  /* Lontara: Güney Sulawesi */
  add('id-lontara-1', 'Lontara-Makassar.JPG', 'Lord Mountbatten', 'CC BY-SA 4.0',
    'Makassar: kamu kurumu tabelası. Latin başlığın altında Lontara yazısı satırı var.');
  S['id-lontara'] = ['id-lontara-1'];

  /* Minangkabau evi: Batı Sumatra */
  add('id-gadang-1', 'Rumah Gadang.jpg', 'MichaelJLowe', 'CC BY-SA 2.5',
    'Batı Sumatra: Minangkabau evi (rumah gadang). Çatının uçları boynuz gibi yukarı sivrilir (gonjong).');
  add('id-gadang-2', 'Komplek Rumah Gadang Balimbiang Di Minangkabau.jpg', 'Deni Dahniel', 'CC BY-SA 4.0',
    'Minangkabau bölgesi (Balimbiang): yan yana rumah gadang evleri; hepsinde boynuz biçimli çatı uçları görünür.');
  S['id-gadang'] = ['id-gadang-1', 'id-gadang-2'];

  /* Toba Batak evi: Kuzey Sumatra */
  add('id-bolon-1', 'Rumah Bolon (Batak Traditional House).jpg', 'Roberto Marpaung', 'CC BY-SA 4.0',
    'Kuzey Sumatra: Toba Batak evi (rumah bolon). Kazıklar üzerinde yükselir; çatı eyer gibi ortası çökük, iki ucu yukarı kalkıktır.');
  add('id-bolon-2', 'Ruma Bolon, traditional Batak Toba house (2).jpg', 'Sam Hidayat', 'CC BY-SA 4.0',
    'Toba Batak evi: öne çıkan üçgen alınlık ve onu örten dev çatı.');
  S['id-bolon'] = ['id-bolon-1', 'id-bolon-2'];

  /* Tongkonan: Toraja, Güney Sulawesi */
  add('id-tongkonan-1', 'Tongkonan Toraja.jpg', 'Idris prasetiawan', 'CC BY-SA 4.0',
    'Toraja (Güney Sulawesi): tongkonan evleri. Tekne biçimli çatılar iki uçta yukarı kalkar.');
  add('id-tongkonan-2', 'Tongkonan, Toraja houses.jpg', 'RianHS', 'CC BY-SA 4.0',
    'Toraja: iki yanda sıralanmış tongkonan evleri; hepsinin çatısı tekne biçimli.');
  S['id-tongkonan'] = ['id-tongkonan-1', 'id-tongkonan-2'];

  /* Endonezya bölgesel görünüm: Papua, Kalimantan, Sulawesi, Sumatra, Nusa Tenggara, Bali (hepsi gözle doğrulandı) */
  add('id-honai-1', 'Honai.jpg', 'Irsam24', 'CC BY-SA 4.0',
    'Honai: Papua dağ bölgesinin yuvarlak planlı, saz kubbe çatılı evi. Önünde çit ve arkada dağlar var.');
  add('id-honai-2', 'Honai House Papua.jpg', 'Irfantraveller', 'CC BY-SA 4.0',
    'Papua dağ köyünde sıralı honai evleri: duvarlar tahta, çatılar kalın saz. Fotoğraf Yali halkının yaşadığı Papua yaylalarından.');
  add('id-honai-3', 'Vallée de Baliem en Papouasie (Indonésie) Village le matin.JPG', 'Philomène Martinelli Globe-Trotting.com', 'CC BY-SA 4.0',
    'Baliem Vadisi (Papua): kubbe biçimli saz çatılı honai evleri, arkada yamaçlar.');
  add('id-betang-1', 'Rumah Betang Manggatang Utus Sei Pasah.jpg', 'Martini Rahman', 'CC BY-SA 4.0',
    'Betang: Dayak uzun evi. Bu örnek Sei Pasah (Kapuas, Orta Kalimantan) köyünde; kazıklar üstünde, tek uzun çatı altında, önünde merdivenli giriş.');
  add('id-betang-2', 'Rumah Betang di Tumbang Gagu.jpg', 'Hellandac', 'CC BY-SA 4.0',
    'Orta Kalimantan’da Dayak betang evi: uzun, kazıklar üzerinde yükseltilmiş yapı.');
  add('id-banjar-1', 'Rumah Adat Banjar Bubungan Tinggi di Martapura.jpg', 'Khafi Muzakkir', 'CC BY-SA 4.0',
    'Banjar evi (bubungan tinggi), Martapura, Güney Kalimantan: ahşap, geniş eğimli çatı ve ortasında yükselen dik çatı bölümü. Ev 1875’te yapılmış.');
  add('id-banjar-2', 'Rumah Banjar Bubungan Tinggi Habirau.jpg', 'Tim WikiBanua 2.0', 'CC BY-SA 4.0',
    'Habirau, Hulu Sungai Selatan (Güney Kalimantan): ahşap Banjar evi, ortada yükselen sivri çatı.');
  add('id-bugis-1', 'Rumah tradisional Bugis-Makassar.JPG', 'Midori', 'CC BY 3.0',
    'Bulukumba (Güney Sulawesi): Bugis-Makassar evi. Kazıklar üstünde yükselmiş ahşap ev; ön cephede üst üste katlı üçgen alınlık.');
  add('id-sawit-1', 'Oil palm plantation in Indonesia.jpg', 'Rasyid Ridha', 'CC BY-SA 4.0',
    'Yağ palmiyesi plantasyonu: yol kenarında yan yana palmiyeler, arkada dağ.');
  add('id-sawit-2', 'Oil Palm plantation in Rupit, North Musi Rawas, South Sumatra.jpg', 'Firzafp', 'CC BY-SA 4.0',
    'Rupit (Kuzey Musi Rawas, Güney Sumatra): Trans-Sumatra yolu kenarındaki yağ palmiyesi plantasyonu.');
  add('id-savan-1', 'Savana at the foot of Mount Tambora.jpg', 'Budi Wasisto', 'CC BY-SA 4.0',
    'Tambora Dağı eteğinde (Dompu, Sumbawa) savan: yeşil otlak, dağınık ağaç ve çalı, sığırlar.');
  add('id-savan-2', 'Savana, kempo, dompu regency, west nusa tenggara.jpg', 'Reza al fachrusi', 'CC BY-SA 4.0',
    'Kempo (Dompu, Sumbawa): düz otlak, seyrek ağaçlar ve 1815 Tambora patlamasından kalma kara taşlar.');
  add('id-teras-1', 'Tegalalang Rice Terraces.jpg', 'Freddy eduardo', 'CC BY-SA 4.0',
    'Tegalalang (Ubud, Bali): su dolu pirinç terasları, hindistan cevizi palmiyeleri.');
  S['id-honai'] = ['id-honai-1', 'id-honai-2', 'id-honai-3'];
  S['id-betang'] = ['id-betang-1', 'id-betang-2'];
  S['id-banjar'] = ['id-banjar-1', 'id-banjar-2'];
  S['id-bugis'] = ['id-bugis-1'];
  S['id-sawit'] = ['id-sawit-1', 'id-sawit-2'];
  S['id-savan'] = ['id-savan-1', 'id-savan-2'];
  S['id-teras'] = ['id-teras-1'];

  /* ---- Türkiye: belediye ve ilçe adı (sokak levhası + rögar kapağı); hepsi gözle doğrulandı ---- */
  add('tr-sign-ist', 'Ahmet Refik St., Kadıköy.jpg', 'Adem', 'CC BY 4.0',
    'İstanbul, Kadıköy: «Ahmet Refik Sokağı» levhası. Kırmızı levhanın altında turkuaz bir şerit var; şeritte ilçe adı (KADIKÖY), üstündeki ince satırda mahalle adı (GÖZTEPE MAHALLESİ) yazıyor.');
  add('tr-iski', 'Manhole Cover in Istanbul 21.11.2025.jpg', 'Wiki leylek', 'CC BY 4.0',
    'İstanbul: kanalizasyon kapağı. Ortada İSKİ logosu ve yazısı, kenar halkasında «KANALİZASYON» yazıyor.');
  add('tr-ibb', 'A manhole cover 22.09 24 in Istanbul 04.jpg', 'Anastasiya Lvova', 'CC BY-SA 4.0',
    'İstanbul: beton kapak. Ortada İBB (İstanbul Büyükşehir Belediyesi) logosu, altında «İBB F/O» yazısı.');
  add('tr-kadikoy', 'A manhole cover 22.09 24 in Istanbul 08.jpg', 'Anastasiya Lvova', 'CC BY-SA 4.0',
    'İstanbul, Kadıköy: kapağın ortasında «KADIKÖY BELEDİYESİ» yazıyor. Bu, büyükşehir değil ilçe belediyesinin kapağıdır.');
  S['tr-istanbul'] = ['tr-sign-ist', 'tr-iski', 'tr-ibb', 'tr-kadikoy'];

  add('tr-sign-ank', '"109. Sokak" tabelası, Göksu, Ankara.jpg', 'Kayra', 'CC BY 4.0',
    'Ankara, Etimesgut (Göksu): «109. Sokak» levhası. Koyu kırmızı levhanın siyah alt şeridinde mahalle ve ilçe adı yazıyor: «GÖKSU MAHALLESİ - ETİMESGUT».');
  S['tr-ankara'] = ['tr-sign-ank'];

  add('tr-sign-izm', 'Açelya Sokağı.jpg', 'Satirdan kahraman', 'CC BY-SA 4.0',
    'İzmir: «Açelya Sokağı» levhası. Lacivert levhanın üstünde İzmir Büyükşehir Belediyesi logosu, altında mahalle adı (HUZUR MAHALLESİ) yazıyor.');
  add('tr-izmirbb', 'İBB Kanal kapağı.jpg', 'Satirdan kahraman', 'CC BY-SA 4.0',
    'İzmir: kanal kapağının ortasında yana yatık yazı var: «İZMİR BÜYÜKŞEHİR BLD. KANAL KAPAĞI».');
  S['tr-izmir'] = ['tr-sign-izm', 'tr-izmirbb'];

  add('tr-sign-brs', 'Fışkırık caddesi bursa ahsap evleri - panoramio (4).jpg', 'Mustafa DUMAN', 'CC BY 3.0',
    'Bursa: «Fışkırık Caddesi» levhası. Yeşil levha, beyaz çerçeve ve beyaz harfler.');
  S['tr-bursa'] = ['tr-sign-brs'];

  add('tr-konya', 'Koski kanalizasyon kapağı 2.jpg', 'Satirdan kahraman', 'CC BY-SA 4.0',
    'Konya: kapağın ortadaki halkasında «KOSKİ GENEL MÜDÜRLÜĞÜ» ve «KANALİZASYON» yazıyor; ortada KOSKİ logosu var.');
  S['tr-konya'] = ['tr-konya', 'tr-bin-3'];

  add('tr-sakarya', 'SASKİ Rögar Kapakları 01.jpg', 'Satirdan kahraman', 'CC BY-SA 4.0',
    'Sakarya (Adapazarı): kapağın ortasında SASKİ logosu ve yazısı var. Sol tutamaçta «PAYZA KAYSERİ» yazıyor: bu dökümcü firmanın adıdır, kapağın bulunduğu yer değil.');
  S['tr-sakarya'] = ['tr-sakarya'];

  add('tr-kocaeli', 'Manhole Cover in Izmit, Kocaeli 26.07.2025 01.jpg', 'Wiki leylek', 'CC BY 4.0',
    'Kocaeli (İzmit): ızgaralı kapağın ortasında «İSU İÇMESUYU» yazıyor; İSU, Kocaeli’nin su idaresidir.');
  S['tr-kocaeli'] = ['tr-kocaeli'];

  add('tr-canakkale', 'Manhole Cover in Çanakkale 05.06.2025 01.jpg', 'Wiki leylek', 'CC BY 4.0',
    'Çanakkale: kapağın ortasındaki üçgen işaretin altında «ÇANAKKALE BELEDİYESİ», kenarda «KANALİZASYON» yazıyor.');
  S['tr-canakkale'] = ['tr-canakkale'];

  /* ---- Türkiye: bölgesel görünümler (peyzaj ve yapı; hepsi görselle kontrol edildi) ---- */
  add('tr-cay-4', 'Çeçeva çay bahçesi.jpg', 'İmmortalance', 'CC0', 'Çeçeva, Rize: yamaca sıra sıra dizilmiş, tepesi düz budanmış çay çalıları; aralarında toplayanlar.');
  add('tr-cay-5', 'Tea Rize.jpg', 'sly06', 'CC BY 2.0', 'Rize: evlerin hemen arkasında dik yamaçta çay bahçeleri.');
  add('tr-cay-6', 'Rize Tea Plantation 2005-jk.jpg', 'Photo by User:Wikimol', 'CC BY-SA 2.5', 'Rize çevresi: vadinin iki yanında ağaçların arasında çay sıraları.');
  add('tr-cay-3', 'TeaFields@Espiye-Giresun-Turkey.JPG', 'Dr. Zeynel Cebeci', 'CC BY-SA 3.0',
    'Giresun (Espiye): ağaçların arasında düz teraslı bir çay bahçesi.');
  S['tr-cay'] = ['tr-cay-4', 'tr-cay-5', 'tr-cay-6', 'tr-cay-3'];

  add('tr-findik-3', 'Corylus avellana - Hazelnut - Fındık 1.JPG', 'Zeynel Cebeci', 'CC BY-SA 4.0', 'Espiye, Giresun: yamacın tamamı küme küme fındık ocakları, aralarında toprak yol.');
  add('tr-findik-4', 'Camas Hazelnut Field 01.jpg', 'The original uploader was Beratuygun at Turkish Wikipedia.', 'Public domain', 'Çamaş, Ordu: önde sık fındık çalıları, karşı yamaçta sıraları.');
  S['tr-findik'] = ['tr-findik-3', 'tr-findik-4'];

  add('tr-serander-1', 'Serender Arhavi.jpg', 'Onerhoca', 'CC BY 4.0',
    'Artvin (Arhavi): serender, yani direkler üstüne kurulmuş ahşap tahıl ambarı; çatısı oluklu saç.');
  add('tr-serander-2', 'Serander.jpg', 'Macukali', 'CC BY 2.5',
    'Trabzon (Sürmene): serender; altı açık direkler, üstünde balkonlu ahşap kutu.');
  add('tr-serander-3', 'Serender in Ünye.jpg', 'E4024', 'CC BY-SA 3.0',
    'Ordu (Ünye): kırdan şehre getirilmiş bir serender; ahşap ambar yine direkler üstünde duruyor.');
  S['tr-serander'] = ['tr-serander-1', 'tr-serander-2', 'tr-serander-3'];

  add('tr-orman-1', 'Pokut Yayalası.jpg', 'Engin Tavlı', 'CC BY-SA 4.0',
    'Rize (Çamlıhemşin, Pokut Yaylası): yamaçlarda sık iğne yapraklı orman, vadilerde sis.');
  add('tr-orman-2', 'Efeler ormanları.jpg', 'Enverkaranfil', 'CC BY-SA 4.0',
    'Artvin (Camili, Efeler): ıslak ve sık orman, yeşil yamaçta patika.');
  add('tr-orman-3', 'Aksu Valley, Dereli - Giresun 2016 01-1.jpg', 'Zeynel Cebeci', 'CC BY-SA 4.0',
    'Giresun (Dereli, Aksu Vadisi): dik vadi tepeye kadar ormanla kaplı; huş ve iğne yapraklı ağaçlar karışık.');
  S['tr-orman'] = ['tr-orman-1', 'tr-orman-2', 'tr-orman-3'];

  add('tr-aycicegi-2', 'Ayçiçeği tarlası - Flickr - s gulfidan.jpg', 'Sebnem Gulfidan from Istanbul, Turkey', 'CC BY 2.0', 'Tekirdağ: açık arazide ufka doğru uzanan ayçiçeği tarlası.');
  add('tr-aycicegi-3', 'Yayla Köy Ayçiçeği Tarlası - panoramio (3).jpg', 'Aziz Akbiyik', 'CC BY-SA 3.0', 'Yayla köyü, Saros Körfezi’nin kuzeyi: toprak yolun kenarında ayçiçeği.');
  S['tr-aycicegi'] = ['tr-aycicegi-2', 'tr-aycicegi-3'];

  add('tr-sera-3', 'Limyra hills 3920.jpg', 'Dosseman', 'CC BY-SA 4.0', 'Limyra, Finike (Antalya): köy yolunun iki yanında naylon seralar, arkada kayalık tepeler.');
  add('tr-sera-4', 'Gewächshäuser im Yavu Bergland 22 09 2003.jpg', 'Volker Höhfeld', 'CC BY-SA 4.0', 'Yavu yaylası, Antalya: maki kaplı tepelerin arasında düzlüğü dolduran seralar.');
  add('tr-sera-5', 'AntalyaGreenhousesForVegetablesAndFruits.jpg', 'Claude Valette', 'CC BY-SA 4.0', 'Antalya ovası uçaktan: tarlalar beyaz sera örtüleriyle kaplı.');
  S['tr-sera'] = ['tr-sera-3', 'tr-sera-4', 'tr-sera-5'];

  add('tr-harran-1', 'Beehive houses in Harran - panoramio.jpg', 'Alen Ištoković', 'CC BY 3.0',
    'Şanlıurfa (Harran): toprak renkli, koni biçimli kubbeli evler düz ve kurak arazide.');
  add('tr-harran-2', 'EX02 - Harran.jpg', 'Misa.stefanovic.07', 'CC BY-SA 4.0',
    'Harran: düz duvarlı evin üstünde iki koni kubbe.');
  add('tr-harran-3', 'EX04 - Harran.jpg', 'Misa.stefanovic.07', 'CC BY-SA 4.0',
    'Harran: koni kubbeler yan yana sıralanmış.');
  S['tr-harran'] = ['tr-harran-1', 'tr-harran-2', 'tr-harran-3'];

  add('tr-mardin-1', 'Eski Mardin 2.jpg', 'Hamdigumus', 'CC0',
    'Mardin: bal rengi taş evler tepeye basamak basamak diziliyor.');
  add('tr-mardin-2', 'Eski Mardin 8.jpg', 'Hamdigumus', 'CC0',
    'Mardin: kemerli pencereli, düzgün kesme taş cephe.');
  add('tr-mardin-3', 'Eski Mardin 7.jpg', 'Hamdigumus', 'CC0',
    'Mardin: iri kemerli pencere ve kesme taş duvarlar.');
  S['tr-mardin'] = ['tr-mardin-1', 'tr-mardin-2', 'tr-mardin-3'];

  add('tr-kapadokya-1', 'AvcilarValley.jpg', 'Noumenon', 'CC BY-SA 3.0',
    'Nevşehir (Avcılar Vadisi, Kapadokya): yumuşak, açık renkli kayadan oyulmuş külah biçimli kayalar.');
  add('tr-kapadokya-2', 'Cave hotels in Goreme.jpg', 'Codas', 'CC BY-SA 4.0',
    'Nevşehir (Göreme): kayanın içine oyulmuş evler ve oteller; ön cepheler taşla örülmüş.');
  S['tr-kapadokya'] = ['tr-kapadokya-1', 'tr-kapadokya-2'];

  add('tr-agri-1', 'Ağrı Dağı (Mt. Ararat).jpg', 'ender gürel', 'CC BY-SA 4.0',
    'Doğubayazıt (Ağrı): çıplak, kurak düzlüğün üstünde karlı Ağrı Dağı.');
  add('tr-agri-2', 'Doğubayazıt ve Ağrı Dağı.jpg', 'ender gürel', 'CC BY-SA 4.0',
    'Doğubayazıt: şehrin binalarının üstünde tek başına yükselen karlı Ağrı Dağı.');
  S['tr-agri'] = ['tr-agri-1', 'tr-agri-2'];

  add('tr-van-1', 'Ahtamara Kilisesi.jpg', 'Varilci', 'CC0',
    'Van Gölü, Akdamar Adası: adada Ahtamar Kilisesi; gölün ardında karlı dağlar.');
  add('tr-van-2', 'Akdamar Island on Lake Van with the Armenian Church of the Holy Cross and Mount Artos in the background.jpg', 'Bryce Edwards', 'CC BY 2.0',
    'Akdamar Adası: kilise, mavi göl ve arkada Artos Dağı.');
  S['tr-van'] = ['tr-van-1', 'tr-van-2'];

  add('tr-bodrum-1', 'Bodrum - panoramio (28).jpg', 'Tanya Dedyukhina', 'CC BY 3.0',
    'Muğla (Bodrum): beyaz badanalı, küp biçimli evler yamaca yayılmış.');
  add('tr-bodrum-2', 'Bodrum - 46216644144.jpg', 'Shadowgate', 'CC BY 2.0',
    'Bodrum: düz çatılı beyaz küp evler, aralarında çiçekli bahçeler.');
  S['tr-bodrum'] = ['tr-bodrum-1', 'tr-bodrum-2'];

  /* ---- Rusya: cumhuriyetlerde Rusça + yerel dil levhaları (hepsi gözle doğrulandı) ---- */
  /* Tatarstan: Kazan */
  add('ru-tat-1', 'Germanetto Kazan.jpg', 'OsteGuido', 'CC BY-SA 4.0',
    'Kazan: Giovanni Germanetto anma levhası, Rusça + Tatarca. Tatarca bölümde Ө, Ә ve Ү görünür («төбәк», «дәүләт»).');
  add('ru-tat-2', 'Kazan — City of Labour Valour stele (2023-05-12) 04.jpg', 'Vyacheslav Kirillin', 'CC BY-SA 4.0',
    'Kazan: «Emek Kahramanlığı Şehri» anıtı. Tatarca satırda «Хезмәт батырлыгы шәһәре»: Ә ve Һ harfleri.');
  add('ru-tat-3', 'Улица Академика Завойского (название на татарском и русском).jpg', 'MarSaf', 'CC0',
    'Kazan: sokak levhası iki satırlı (üstte Tatarca, altta Rusça). Bu levhada ayırt edici harf yok, yalnızca çift dilli düzeni gösterir.');
  S['ru-tat'] = ['ru-tat-1', 'ru-tat-2', 'ru-tat-3'];

  /* Başkurdistan */
  add('ru-ba-1', 'LEROY MERLIN\'daki Başkurtça ve rusça tabelayı.jpg', 'Ayratayrat', 'CC BY-SA 4.0',
    'Başkurdistan: mağaza tabelasında Başkurtça (üstte) ve Rusça (altta). «һәм» sözünde Һ ve Ә, «биреү» sözünde Ү.');
  add('ru-ba-2', 'Бөрйән районы сиге.jpg', 'Рәшиҙә Ғизәтуллина', 'CC BY-SA 4.0',
    'Başkurdistan, Burzyan ilçesinin sınırı: «Бөрйән районы» yazısında Ө ve Ә. Altında Rusça «Бурзянский район».');
  S['ru-ba'] = ['ru-ba-1', 'ru-ba-2'];

  /* Çuvaşistan */
  add('ru-cu-1', 'Приветственный знак при въезде в Новую Шемуршу.jpg', 'Ленгесов Антон', 'CC BY-SA 4.0',
    'Çuvaşistan, Novaya Şemurşa girişi: üstte Çuvaşça «Ҫӗнӗ Шӑмӑрша» (Ҫ, Ӗ, Ӑ), altta Rusça «Добро пожаловать!».');
  add('ru-cu-2', 'При въезде в Марпосад - panoramio.jpg', 'Даниил Прокопьев', 'CC BY 3.0',
    'Çuvaşistan, Mariinskiy Posad girişi: kemerin üstünde Çuvaşça «Сӗнтӗрвӑрри» (Ӗ, Ӑ).');
  S['ru-cu'] = ['ru-cu-1', 'ru-cu-2'];

  /* Komi */
  add('ru-ko-1', 'Архивный отдел в Коми.jpg', 'Апатинаити', 'CC BY-SA 3.0',
    'Komi Cumhuriyeti, Uhta: arşiv dairesi levhası. Üstte Komi dilinde «Архив юкӧн» (noktalı Ӧ), altta Rusça «Архивный отдел».');
  S['ru-ko'] = ['ru-ko-1'];

  /* Kalmukya */
  add('ru-kl-1', 'Bilingual sign in Elista.jpg', 'Dor Shabashewitz', 'CC BY-SA 4.0',
    'Kalmukya, Elista: devlet kurumu levhası, solda Rusça, sağda Kalmukça. Kalmukça yazıda Ң, Һ ve Ө harfleri görünür.');
  S['ru-kl'] = ['ru-kl-1'];

  /* Udmurtya */
  add('ru-ud-1', 'Otiskom.jpg', 'Ds02006', 'CC BY-SA 3.0',
    'Udmurtya: mağaza girişinde üstte Rusça «Добро пожаловать», altta Udmurtça «Гажаса ӧтиськом» (noktalı Ӧ).');
  S['ru-ud'] = ['ru-ud-1'];

  /* ---- Güney Asya: gerçek tabelalarda yazı sistemleri (hepsi gözle doğrulandı) ----
     Küme adı: 'as-' + yazı kimliği (AS_DATA.SCRIPTS[].id). view-alfabe.js > scriptCard, kümeyi "Gerçek tabelalar" olarak gösterir. */
  add('as-deva-1', 'Trilingual signboard of Phursungi Railway Station.jpg', 'DesiBoy101', 'CC BY 4.0',
    'Phursungi (Maharashtra) istasyon tabelası: Devanagari «फुरसुंगी». Harflerin tepesinden geçen yatay çizgiye bak.');
  add('as-deva-2', 'Habibganj signboard.jpg', 'Aman Gupta', 'CC BY-SA 3.0',
    'Habibganj (Bhopal) istasyon tabelası: Devanagari «हबीबगंज», altında Latin yazı. Üst çizgi harfleri birbirine bağlar.');
  add('as-deva-3', 'Signboard Samalka.jpg', 'Zuck', 'CC0',
    'Yol tabelası: Devanagari «समालखा गाँव», altında Latin «Samalka Village».');
  S['as-deva'] = ['as-deva-1', 'as-deva-2', 'as-deva-3'];

  add('as-beng-1', 'Central Nursery signboard at Sitakunda Botanical Garden and Eco Park, Chattogram.jpg', 'Sultan Sunnny', 'CC BY-SA 4.0',
    'Bangladeş, Sitakunda: Bengalce «কেন্দ্রীয় নার্সারী» (Merkez Fidanlık) levhası. Harflerin tepesinde yatay çizgi var.');
  add('as-beng-2', 'Ashoknagar Road railway station.jpg', 'Anup Sadi', 'CC BY-SA 4.0',
    'Batı Bengal, Ashoknagar Road istasyon levhası: Bengalce «অশোক নগর রোড», altında Latin yazı.');
  S['as-beng'] = ['as-beng-1', 'as-beng-2'];

  add('as-guru-1', 'Doraha Railway satation - panoramio (Cropped).jpg', 'rupinder - panoramio', 'CC BY-SA 4.0',
    'Pencap, Doraha istasyonu: üstte Gurmukhi «ਦੋਰਾਹਾ», altında Devanagari «दोराहा» ve Latin «DORAHA».');
  S['as-guru'] = ['as-guru-1'];

  add('as-gujr-1', 'Ahichchhatra sanskaar kendra pustakalay board.jpg', 'Aniket', 'CC BY-SA 4.0',
    'Gujarati yazı: «પ્રજ્ઞા પુસ્તકાલય» (kütüphane). Devanagari’deki gibi üst çizgi yok, harfler yuvarlak.');
  add('as-gujr-2', 'Sabarmati Junction - Signboard.jpg', 'Kool Nerd 123', 'CC BY-SA 4.0',
    'Sabarmati istasyonu: üstte Gujarati «સાબરમતી» (üst çizgi yok), ortada Devanagari «साबरमती» (üst çizgi var), altta Latin.');
  S['as-gujr'] = ['as-gujr-1', 'as-gujr-2'];

  add('as-orya-1', 'Trilingual Signboard leading to Reservation Office.jpg', 'କଳିଙ୍ଗପୁତ୍ର', 'CC BY-SA 4.0',
    'Bhubaneswar: üç dilli levha. Üstte Odia «ଆରକ୍ଷଣ କାର୍ଯ୍ୟାଳୟ», ortada İngilizce, altta Hintçe (Devanagari). Odia’da düz üst çizgi yok; harflerin tepesi yay gibi yuvarlak.');
  add('as-orya-2', 'Trilingual Signboard at Bhubaneswar Railway Station Ticket Counter.jpg', 'କଳିଙ୍ଗପୁତ୍ର', 'CC BY-SA 4.0',
    'Bhubaneswar istasyonu rezervasyonsuz bilet gişesi: Odia, Hintçe ve İngilizce üç dilli levhalar.');
  S['as-orya'] = ['as-orya-1', 'as-orya-2'];

  add('as-telu-1', 'Vejendla railway station signboard.jpg', 'Vin09', 'CC BY-SA 4.0',
    'Andhra Pradesh, Vejendla istasyon tabelası: Telugu «వేజెండ్ల», altında Latin «VEJENDLA».');
  add('as-telu-2', 'Srinivasa Nagar Bank Colony board in Road No-1.jpg', 'Anil 666', 'CC BY-SA 4.0',
    'Mahalle yönlendirme levhası: Telugu harflerle Srinivasa Nagar Bank Colony. Harfler yuvarlak, düz üst çizgi yok.');
  S['as-telu'] = ['as-telu-1', 'as-telu-2'];

  add('as-knda-1', 'Signboard Bengaluru Street.JPG', 'ସୁଭ ପା/Subha Pa', 'CC BY-SA 3.0',
    'Bengaluru: elle boyanmış tabela. Üstte Kannada «ಅಮೆರಿಕನ್ ಮೆನ್ಸ್ ಬ್ಯೂಟಿ ಪಾರ್ಲರ್», altında aynı ad Latin harflerle.');
  add('as-knda-2', 'Indiranagar Metro Station Signage.jpg', 'Blu Adi', 'CC BY-SA 4.0',
    'Bengaluru, Indiranagar metro istasyonu: Kannada «ಇಂದಿರಾನಗರ» ve Latin «Indiranagar».');
  S['as-knda'] = ['as-knda-1', 'as-knda-2'];

  add('as-mlym-1', 'Malkassignboard.JPG', 'ARUNKUMAR P.R', 'CC BY-SA 3.0',
    'Kerala yol tabelası: iki yön de Malayalam ve Latin yazılı («കാസർഗോഡ് ടൗൺ» = Kasaragod Town, diğer yön Mangalore). Malayalam harfleri yuvarlak ve halkalıdır.');
  add('as-mlym-2', 'Environmental awareness signboard at Kozhikode beach by Haritha Keralam Mission.jpg', 'Shem.iz', 'CC0',
    'Kozhikode plajı: Malayalam çevre bilinci levhası (Haritha Keralam Mission).');
  S['as-mlym'] = ['as-mlym-1', 'as-mlym-2'];

  add('as-taml-1', '"Panchayat Union Primary School Chinna Salem".jpg', 'Thamizhpparithi Maari', 'CC BY-SA 3.0',
    'Tamil Nadu, Chinna Salem: ilkokul kapısındaki Tamilce levha «ஊராட்சி ஒன்றிய தொடக்கப்பள்ளி».');
  add('as-taml-2', 'An announcement by Police.JPG', 'Thamizhpparithi Maari', 'CC BY-SA 3.0',
    'Tamil Nadu, Hokenakal: polis duyuru levhası, Tamilce yazılı.');
  S['as-taml'] = ['as-taml-1', 'as-taml-2'];
  /* ---- Meksika: bölgesel görünümler (bitki, yapı, volkan; çekim yeri açıklama/koordinatla doğrulandı, hepsi gözle görüldü) ---- */
  add('mx-cardon-1', 'Pachycereus pringlei 1702p2.jpg', 'Carlos Valenzuela', 'CC BY-SA 4.0',
    'Baja California Sur, La Paz: cardón (Pachycereus pringlei). Kısa kalın bir gövdeden alçakta ayrılan çok sayıda dik dal.');
  add('mx-cardon-2', 'Pachycereus pringlei (5782057703).jpg', 'Amante Darmanin from Malta', 'CC BY 2.0',
    'Baja California Sur, Vizcaíno bölgesi: cardón; dik dallar gövdenin alt kısmından çıkıyor, çevresi alçak çöl çalılığı.');
  add('mx-saguaro-1', 'Sonoran desert sunset.jpg', 'Tomas Castelazo', 'CC BY-SA 3.0',
    'Sonora Çölü, Meksika: gün batımında saguaro (Carnegiea gigantea) silüeti; kollar dirsek yapıp yukarı dönüyor.');
  add('mx-agave-1', 'Agave field in Jalisco, Mexico.jpg', 'Tomascastelazo', 'CC BY-SA 4.0',
    'Jalisco: havadan görünüş. Kırmızı toprakta çapraz uzanan düzgün mavi agave sıraları.');
  add('mx-agave-2', 'Campos de Agave, Tequila, Jalisco y su ancestral bebida tradicional.jpg', 'Javier Salazar Villagomez', 'CC BY-SA 4.0',
    'Tequila (Jalisco): geniş aralıklı agave sıraları, açık renkli toprak, ufukta dağ.');
  add('mx-agave-3', 'Paisaje agavero en Paraíso Azul, Tequila, Jalisco.jpg', 'Pequeño mar', 'CC BY-SA 4.0',
    'Tequila yakınları, Jalisco: sıra sıra mavi-gri agave, arkada alçak tepeler.');
  add('mx-maya-1', 'Maya house Yucatan, Mar 2022.jpg', 'Pavel Kirillov', 'CC BY-SA 2.0',
    'Yucatán: sazla örtülü geleneksel Maya evi, çevresinde palmiyeler; arazi düz.');
  add('mx-volcan-1', 'Popocatépetl e Iztaccíhuatl nevado desde la azotea de una casa (Puebla, 2010).jpg', 'Luis Alvaz', 'CC BY-SA 4.0',
    'Popocatépetl ve Iztaccíhuatl: bir çatıdan uzakta görünen karlı iki volkan.');
  add('mx-volcan-2', 'Ambos nevados.jpg', 'Rubelillo', 'CC BY-SA 4.0',
    'Popocatépetl ve Iztaccíhuatl (“Ambos nevados”): yeşil yamaçların üstünde karlı zirveler.');
  add('mx-volcan-3', 'Pico de Orizaba 1.jpg', 'pacomexico', 'CC BY 2.0',
    'Pico de Orizaba (Puebla–Veracruz sınırı, Meksika’nın en yüksek noktası): Cofre de Perote’den görünen kar örtülü koni.');
  S['mx-volcan'] = ['mx-volcan-1', 'mx-volcan-2', 'mx-volcan-3'];
  add('mx-plato-1', 'Chihuahuan Desert 01.jpg', 'Ricraider', 'CC BY-SA 3.0',
    'Chihuahua, Coyame kuzeyi: Chihuahua Çölü. Çıplak kumlu zeminde alçak seyrek çalılar; dev sütun kaktüs yok.');
  add('mx-plato-2', 'Chihuahua Desert SW of Tula, Municipality of Tula, Tamaulipas, Mexico (24 September 2003).jpg', 'William L. Farr', 'CC BY-SA 4.0',
    'Tula (Tamaulipas) güneybatısı: Chihuahua Çölü çalı düzlüğü. Seyrek çalılar arasında uzun yucca’lar yükselir.');
  S['mx-plato'] = ['mx-plato-1', 'mx-plato-2'];
  /* Meksika bölgesel görünüm (ek): Cataviña, Cuatro Ciénegas, Istmo, Yucatán, Tabasco, Barrancas (gözle doğrulandı) */
  add('mx-cirio-1', 'Cirio columnaris, boojum tree.jpg', 'Tomas Castelazo', 'CC BY 3.0',
    'Cirio (boojum, Fouquieria columnaris), Baja California Yarımadası, Cataviña çevresi: ince, sivrilen, dikenli tek gövde.');
  add('mx-yeso-1', 'Dunas de Yeso - Cuatro Ciénegas, Coahuila, México.jpg', 'Juan Carlos Fonseca Mata', 'CC BY-SA 4.0',
    'Cuatro Ciénegas (Coahuila): beyaz alçı kumulları ve arkada kuru dağlar.');
  add('mx-viento-1', 'HighwayWindTurbinesLaVentosa.jpg', 'Thelmadatter', 'CC BY-SA 3.0',
    'La Ventosa (Oaxaca) yakınında karayolu ve rüzgâr türbinleri.');
  add('mx-viento-2', 'WindTurbinesLaVentosa.jpg', 'Thelmadatter', 'CC BY-SA 3.0',
    'La Ventosa (Oaxaca) yakınında düz ovada sıralı rüzgâr türbinleri.');
  add('mx-viento-3', 'La Ventosa.JPG', 'Laloixx', 'CC BY-SA 3.0',
    'La Ventosa (Oaxaca): güçlü rüzgârın yan yatırdığı ağaçlar; yol kenarında elektrik direkleri.');
  add('mx-henequen-1', 'HennequinTelchac01.JPG', 'AlejandroLinaresGarcia', 'CC BY-SA 4.0',
    'Telchac Puerto (Yucatán): henequén (sisal agavesi) tarlası; uzun, kılıç gibi sivri yapraklar kaya zeminde.');
  add('mx-henequen-2', 'HennequinTelchac03.JPG', 'AlejandroLinaresGarcia', 'CC BY-SA 4.0',
    'Telchac Puerto (Yucatán): henequén bitkileri, taşlı kuru zemin.');
  add('mx-henequen-3', 'HennequinTelchac05.JPG', 'AlejandroLinaresGarcia', 'CC BY-SA 4.0',
    'Telchac Puerto (Yucatán): henequén tarlası, önde taş duvar ve arkada alçak orman.');
  add('mx-centla-1', 'Pantanos de Centla 2.JPG', 'Alfonsobouchot', 'Public domain',
    'Pantanos de Centla Biyosfer Rezervi (Tabasco): geniş nehir, yeşil sulak alan ve saz çatılı gözlem kulübeleri.');
  add('mx-canon-1', 'Barrancas de Cobre.jpg', 'Arzam879', 'CC BY-SA 4.0',
    'Barrancas del Cobre (Chihuahua): derin kanyon, dik duvarlar ve ağaçlı yamaçlar.');
  S['mx-cirio'] = ['mx-cirio-1'];
  S['mx-yeso'] = ['mx-yeso-1'];
  S['mx-viento'] = ['mx-viento-1', 'mx-viento-2', 'mx-viento-3'];
  S['mx-henequen'] = ['mx-henequen-1', 'mx-henequen-2', 'mx-henequen-3'];
  S['mx-centla'] = ['mx-centla-1'];
  S['mx-canon'] = ['mx-canon-1'];

  /* ---- Brezilya: bölgesel görünümler (ağaç, palmiye, kaktüs, biyom; çekim yeri açıklama/koordinatla doğrulandı, hepsi gözle görüldü) ---- */
  add('br-arauc-1', 'AraucariasPiraquara.jpg', 'SamirNosteb', 'CC BY 3.0',
    'Paraná, Piraquara (Curitiba çevresi): araucária; tepesi yassı, şemsiye gibi geniş taçlar.');
  add('br-arauc-2', 'Vale de Araucarias em São Joaquim.jpg', 'Miguel Santos', 'CC BY-SA 3.0',
    'Santa Catarina, São Joaquim Ulusal Parkı: vadide araucária ağaçları.');
  add('br-acai-1', 'Açaizeiro no palácio.JPG', 'User:Arouck', 'Public domain',
    'Pará, Belém: açaí palmiyesi (Euterpe oleracea); birkaç ince gövde bir arada, tepede dağılan yapraklar.');
  add('br-babacu-1', 'Babacu.jpg', 'Nando cunha', 'CC BY-SA 3.0',
    'Maranhão, Governador Edison Lobão: babaçu palmiyesi; tek uzun gövde, tepede geniş yay gibi kıvrılan yapraklar.');
  add('br-babacu-2', 'Morros (2007) 09.jpg', 'LBM1948', 'CC BY-SA 4.0',
    'Maranhão, Morros: babaçu palmiyeleri; ince, uzun gövdeler ve yoğun yaprak tacı.');
  add('br-cactus-1', 'Mandacaru Florando.jpg', 'Lia b magalhaes', 'CC BY-SA 4.0',
    'Bahia iç kesimi (Chapada Diamantina çevresi): mandacaru kaktüsü; çok kollu dik gövde, çevresi alçak bitki örtüsü.');
  add('br-cactus-2', 'Casa x Xique-Xique.JPG', 'Acilondioliveira', 'CC BY-SA 3.0',
    'Bahia sertão’u: kaktüsler ve yaprağını dökmüş seyrek ağaçlar, ortada küçük bir ev.');
  add('br-cerrado-1', 'Cerrado - Parque Nacional Chapada dos veadeiros.jpg', 'Eliane de Castro', 'CC BY-SA 4.0',
    'Goiás, Chapada dos Veadeiros Ulusal Parkı: cerrado; otlar arasında tek, bükük gövdeli ağaç, uzakta dağlar.');
  add('br-cerrado-2', 'Cerrado - Parque Nacional Chapada dos veadeiros 2.jpg', 'Eliane de Castro', 'CC BY-SA 4.0',
    'Goiás, Chapada dos Veadeiros Ulusal Parkı: cerrado; boylu otlar arasında dağınık ağaçlar ve palmiyeler.');
  S['br-cerrado'] = ['br-cerrado-1', 'br-cerrado-2'];
  add('br-pampa-1', 'Área de Proteção Ambiental Ibirapuitã por Roberta Farenzena (07).jpg', 'Roberta Farenzena', 'CC BY-SA 4.0',
    'Rio Grande do Sul, Ibirapuitã Koruma Alanı (Alegrete çevresi): pampa; otlarla kaplı dalgalı geniş ova, ağaçlar seyrek ve dağınık.');
  add('br-pampa-2', 'Área de Proteção Ambiental Ibirapuitã por Roberta Farenzena (03).jpg', 'Roberta Farenzena', 'CC BY-SA 4.0',
    'Rio Grande do Sul, Ibirapuitã Koruma Alanı: pampa; otlak, aralarında alçak ağaç öbekleri.');
  S['br-pampa'] = ['br-pampa-1', 'br-pampa-2'];
  add('br-pantanal-1', 'Pantanal Wetland (28743841172).jpg', 'Bernard DUPONT from FRANCE', 'CC BY-SA 2.0',
    'Mato Grosso, Poconé (Transpantaneira): Pantanal; su dolu alçak alan, ufka kadar düz.');
  S['br-pantanal'] = ['br-pantanal-1'];
  add('br-amazon-1', 'Amazon rainforest manaus APA Margem Esquerda do Rio Negro - panoramio.jpg', 'James Martins', 'CC BY 3.0',
    'Amazonas, Manaus çevresi (Rio Negro sol kıyısı): havadan görünüş; ufka kadar sürekli, sık orman.');
  add('br-amazon-2', 'AMAZON RAINFOREST RIVER AND JUNGLE - panoramio.jpg', 'James Martins', 'CC BY 3.0',
    'Amazonas, Manaus çevresi: havadan görünüş; geniş nehir ve iki yanda sık yağmur ormanı.');
  S['br-amazon'] = ['br-amazon-1', 'br-amazon-2'];

  /* ---- Japonya: elektrik direği levhası (Commons'ta etiketli levha fotoğrafı çok az; yalnızca gözle doğrulananlar) ---- */
  add('jp-toh-1', 'Tohoku-Epco Bakagawa River Branch 180318.jpg', 'Yauchi', 'CC BY-SA 4.0',
    'Aomori, Nakadomari: Tohoku Elektrik direğinde sarı yatay levha. Solda şirket logosu, yanında hat adı 馬鹿川枝線; altında kalın dikey bir çizgi (1 rakamına benziyor).');
  /* ---- Rusya: yol numarası levhaları (Commons'taki resmî levha çizimleri, GOST R 52290-2004; fotoğraf değil, hepsi gözle görüldü) ---- */

  /* ---- Güney Kore: levhalarda Hangul ad + Latin satır (hepsi gözle görüldü; yazı küçük olduğundan crop + marks) ---- */
  add('kr-border-1', 'Gyeonggi-Gangwon Border sign in Seoul-Yangyang Expwy Magok TN(Yangyyang Dir).jpg', 'Jhcbs1019', 'CC BY-SA 4.0',
    'Seul–Yangyang Otoyolu, Gyeonggi–Gangwon sınırı: yeşil levhada üstte büyük il adı (강원도 / Gangwon-do), altta ilçe adı (홍천군 / Hongcheon).');
  add('kr-border-2', 'Route1 Anyang, Gyeonggi-do-Geumcheon-gu Seoul border.JPG', 'hyolee2', 'CC BY-SA 3.0',
    'Anyang (Gyeonggi) – Seul sınırı, 1 numaralı ulusal yol: üstte il düzeyi ad (서울특별시 / Seoul), altta ilçe adı (금천구 / Geumcheon).');
  S['kr-border'] = ['kr-border-1', 'kr-border-2'];

  /* Güney Kore bölgesel görünüm: Jeju, Gangwon yaylası, Namhae, Boseong (hepsi gözle doğrulandı) */
  add('kr-batdam-1', '13 사진 지질마을이야기 만장굴 둘러보기 밭담1.JPG', 'JEJUGEO', 'CC BY-SA 4.0',
    'Gimnyeong (Jeju): tarla kenarında kaba, siyah bazalt taşlardan örülmüş alçak duvar (batdam). Duvarın iki yanı yeşil ekin.');
  add('kr-gam-1', 'KOCIS Trip to Jeju Island and Seoul (6278662099).jpg', 'Korea.net / Korean Culture and Information Service', 'CC BY-SA 2.0',
    'Jeju’da mandalina, dalında.');
  add('kr-oreum-1', '따라비오름 04.jpg', 'KIMJUNGWOOK', 'CC BY-SA 4.0',
    'Jeju’da Tarabi Oreum çevresi: otla kaplı yumuşak yamaçlar ve uzakta ova.');
  add('kr-daegwal-1', 'Samyang Farm, Pyeongchang.jpg', 'Choi2451', 'CC BY-SA 3.0',
    'Daegwallyeong Samyang Çiftliği (Pyeongchang, Gangwon), Ekim 2018: ağaçsız yüksek otlak sırtlar ve rüzgâr türbinleri.');
  add('kr-daegwal-2', 'Daegwallyeong sheep farm1.jpg', 'Taehoon Kang from SAN FRANCISCO, USA', 'CC BY 2.0',
    'Daegwallyeong’de koyun otlayan yeşil, ağaçsız yamaç.');
  add('kr-daegwal-3', '대관령.jpg', 'Taehoon Kang from SAN FRANCISCO, USA', 'CC BY 2.0',
    'Daegwallyeong: çit boyunca otlak, arkada sıralı rüzgâr türbinleri.');
  add('kr-namhae-1', 'Rice Terrace in Namhae, South Korea.jpg', 'Choi2451', 'CC0',
    'Namhae (Güney Gyeongsang), Ağustos 2019: denize bakan yamaçta taş duvarlı basamaklı çeltik tarlaları (darangi).');
  add('kr-namhae-2', 'Gacheon Daraengi Village, Namhae on September 1st, 2019.jpg', 'Choi2451', 'CC0',
    'Gacheon köyü, Namhae (Eylül 2019): denize inen yamaçta basamaklı çeltik tarlaları ve köy evleri.');
  add('kr-boseong-1', 'Boseong Green Tea Field in summer 2017.jpg', 'S Shamima Nasrin', 'CC BY-SA 4.0',
    'Boseong (Güney Jeolla), yaz 2017: yamaçta kıvrımlı sıralar hâlinde çay çalıları.');
  add('kr-boseong-2', 'Korea-Boseong-Green.tea-06.jpg', 'by ~Mers', 'CC BY-SA 2.0',
    'Boseong çay tarlası (Daehan Dawon, Güney Jeolla): yamaç boyunca düzenli çay sıraları.');
  add('kr-boseong-3', 'Boseong Green Tea Field.jpg', 'Jakob Reichmann', 'CC BY-SA 3.0',
    'Boseong çay tarlası, hasat mevsimi (Mayıs 2017): teraslı yamaç.');
  S['kr-batdam'] = ['kr-batdam-1'];
  S['kr-gam'] = ['kr-gam-1'];
  S['kr-oreum'] = ['kr-oreum-1'];
  S['kr-daegwal'] = ['kr-daegwal-1', 'kr-daegwal-2', 'kr-daegwal-3'];
  S['kr-namhae'] = ['kr-namhae-1', 'kr-namhae-2'];
  S['kr-boseong'] = ['kr-boseong-1', 'kr-boseong-2', 'kr-boseong-3'];
  add('kr-dir-1', 'Sanin JCT 2.jpg', 'User:Jytim', 'CC BY-SA 3.0',
    'Sanin Kavşağı: yeşil üst geçit levhası. Her adın altında küçük Latin satırı var; solda Busan ile Daegu–Gimcheon, sağda Busan ile Changwon.');

  /* ---- Vietnam: km direkleri (hepsi gözle görüldü; yazı küçük olduğundan crop + marks) ---- */
  add('vn-km-1', 'Bắc Giang6.jpg', 'Dongson.vmvn', 'CC BY-SA 4.0',
    'Bắc Giang yakını, QL1: kırmızı tepede «QL1 · Km 119», beyaz gövdede gidilecek yer ve uzaklık (L.SƠN 103Km = Lạng Sơn’a 103 km).');
  add('vn-km-2', 'QL4E - Lao Cai to Pho Lu - P1380570.JPG', 'User:Vmenkov', 'CC BY-SA 3.0',
    'Lào Cai – Phố Lu, QL4E: kırmızı tepede «QL 4E · Km 21», beyaz gövdede gidilecek yer ve uzaklık (PHỐ LU 12 Km); yan yüzde «QL 4E».');
  add('vn-km-3', 'Quốc lộ 1A.JPG', 'Hoangvantoanajc', 'CC BY-SA 3.0',
    'QL1A’nın son kilometresi (Năm Căn, Cà Mau): kırmızı tepede yol numarası ve «Km 2301», beyaz gövdede gidilecek yer ve uzaklık (CẢNG MỚI 1 Km).');

  /* ---- Hindistan: çok dilli yön levhası ve mil taşları (hepsi gözle görüldü; crop + marks) ---- */
  add('in-dir-te-1', 'Andhra Pradesh NH 5 Highway India.jpg', 'Ramakrishna Reddy Y', 'CC BY-SA 2.0',
    'Andhra Pradesh, NH 5: her sütunda üstte Telugu yazılı ad, ortada uzaklık sayısı, altta İngilizce ad (KAVALI 46, VIJAYAWADA 265, BALASORE 1284, KOLKATTA 1516).');
  add('in-dir-ta-1', 'NH-Coimbatore-Road-Sign.JPG', 'Rsrikanth05', 'CC BY-SA 3.0',
    'Coimbatore çevresi (Tamil Nadu): her levhada üstte Tamil, ortada Hindi (Devanagari), altta İngilizce ad (Coimbatore, Erode, Salem).');

  /* ---- Japonya: direk gövde şeridi ve levhalar (gerçek fotoğraf; hepsi gözle görüldü) ---- */
  add('jp-wrap-1', 'Sento by Takanori Ishikawa in Kyoto.jpg', 'Takanori Ishikawa', 'CC BY 2.0',
    'Kyoto: direğin alt kısmında kalın sarı-siyah dikey şerit; üstte iki küçük beyaz levha, yazı dikey akar.');
  add('jp-wrap-2', 'Boekhandel Tomoda te Higashiyama 3-chōme, Kanazawa, -28 augustus 2009.jpg', 'Takeshi Kuboki', 'CC BY 2.0',
    'Kanazawa (Ishikawa): kısa sarı-siyah şerit ve üstünde dikey yazılı sarı-beyaz levhalar; bu direkte şerit düz dikey tür.');

  /* ---- Rusya: gerçek yol numarası ve kilometre levhaları (gözle görüldü; crop + marks) ---- */
  add('ru-route-5', 'Ludoni village, R23 route.jpg', 'Alandislands', 'CC BY-SA 4.0',
    'Р-23 yolunda (Ludoni köyü) mavi yön levhası: üst panelde kırmızı kutuda Р-23, altında yeşil kutuda Avrupa yolu numarası E95; yanında ЛУГА / LUGA ve С.-ПЕТЕРБУРГ / St. PETERSBURG.');
  add('ru-route-6', 'M52 highway in Novosibirsk.jpg', 'Obakeneko', 'CC BY 3.0',
    'Novosibirsk yakınında mavi yol numarası levhası: solda yukarı ok, sağda М 52.');
  add('ru-km-1', 'А-147, 16 км. Километровый знак (1).jpg', 'WWBM', 'CC BY-SA 4.0',
    'А-147 yolu, 16. kilometre: mavi plakada kilometre sayısı (16), altında РОСАВТОДОР (federal yol kurumu).');
  add('ru-km-2', 'Р-256 highway (Russia) 544km (Altai Republic).jpg', 'А. В. Кузичкин', 'CC BY-SA 4.0',
    'Р-256 yolu (Altay Cumhuriyeti), 544. kilometre: yol kenarındaki direkte mavi kilometre plakası (544).');
  S['ru-route'] = ['ru-route-5', 'ru-route-6'];
  S['ru-km'] = ['ru-km-1', 'ru-km-2'];

  /* ---- Rusya: bölgesel görünümler (ahşap ev, gaz ve ısıtma borusu, sağdan direksiyon, cami, stupa, volkan; çekim yeri Commons açıklaması/kategorisiyle doğrulandı) ---- */
  add('ru-yer-ev-1', 'Leunovo.jpg', 'Shum96', 'CC BY-SA 3.0',
    'Leunovo köyü, Holmogorı, Arhangelsk: iki katlı, düzenli pencere sıralı kuzey kütük evi.');
  add('ru-yer-ev-2', 'Wodden houses, Kimzha village.jpg', 'Engine9', 'CC BY-SA 4.0',
    'Kimja köyü, Arhangelsk: iki katlı kütük evler, kütükler kararmış.');
  add('ru-yer-ev-3', 'KargopolskyDistrict Fominskaya 008 3641.jpg', 'Ludvig14', 'CC BY-SA 4.0',
    'Fominskaya köyü, Kargopol, Arhangelsk: eğimli tahta çatılı ahşap kütük ev.');
  add('ru-yer-ev-4', 'Деревея Усть-Мехреньга Холмогорский район.jpg', 'Kargopolis', 'CC BY-SA 4.0',
    'Ust-Mehrenga köyü, Holmogorı, Arhangelsk: toprak yol boyunca kütük evler.');
  add('ru-yer-gaz-1', 'Vyselki-8295.JPG', 'ShinePhantom', 'CC BY-SA 3.0',
    'Vıselki köyü, Samara Oblastı (Stavropol bölgesi): evlerin önünden geçen ve yol üstünde dirsek yapan sarı yer üstü gaz borusu.');
  add('ru-yer-gaz-2', 'Yagodnoe 8593.JPG', 'ShinePhantom', 'CC BY-SA 4.0',
    'Yagodnoye köyü, Samara Oblastı: sokağın üstünden geçen sarı gaz borusu.');
  add('ru-yer-gaz-3', 'Казань, посёлок Отары. Улица Молдавская.JPG', 'MarSaf', 'CC BY-SA 4.0',
    'Kazan (Tataristan), Otarı mahallesi, Moldavskaya Sokağı: çitin üstünden uzanan sarı gaz borusu.');
  add('ru-yer-isi-1', 'Walkways across the heating pipe at Gubkina Street in Salekhard (1).jpg', 'Vasyatka1', 'CC BY-SA 4.0',
    'Salehard (Yamal), Gubkina Sokağı: merkezi ısıtma borusu yerde, üstünden geçmek için merdivenli geçitler yapılmış.');
  add('ru-yer-isi-2', 'Raised pipes in permafrost.jpg', 'Stacy from Minneapolis', 'CC BY 2.0',
    'Yakutsk (Saha): yalıtımlı borular ayaklar üstünde, yerden yüksekte.');
  add('ru-yer-isi-3', 'Якутск - panoramio (3).jpg', 'Николай Максимович', 'CC BY 3.0',
    'Yakutsk (Saha): kent içinde yerde uzanan yalıtımlı boru hattı.');
  add('ru-yer-rhd-1', 'Vladivostok Toyota car 2019-03.jpg', 'Svetlov Artem', 'CC BY-SA 4.0',
    'Vladivostok (Primorye): direksiyonu sağda bir Toyota Crown.');
  add('ru-yer-rhd-2', 'Vladivostok Toyota car 2019-03 2.jpg', 'Svetlov Artem', 'CC BY-SA 4.0',
    'Vladivostok: aynı Toyota Crown.');
  add('ru-yer-rhd-3', 'Vladivostok Toyota car 2019-03 3.jpg', 'Svetlov Artem', 'CC BY-SA 4.0',
    'Vladivostok: çatı bagajlı, direksiyonu sağda Japon arabası.');
  add('ru-yer-cami-1', 'Главная улица и мечеть (Юрт-Аух.jpg', 'Дагиров Умар', 'CC BY 3.0',
    'Kalininaul (Yurt-Auh) köyü, Dağıstan: ana cadde ve cami minaresi.');
  add('ru-yer-cami-2', 'Мечеть в селе Калининаул.jpg', 'Дагиров Умар', 'CC BY-SA 3.0',
    'Kalininaul köyü, Dağıstan: kırmızı tuğlalı köy camisi ve minaresi.');
  add('ru-yer-cami-3', 'Кизлярская мечеть.jpg', 'Tamdikatamdikabalebale', 'CC BY-SA 4.0',
    'Kızlar şehir camisi, Dağıstan; 2015 yangınından sonra yeniden inşa edilmiş.');
  add('ru-yer-cami-4', 'Мечеть в Буйнакске - Дагестан.jpg', 'АбуУбайда', 'CC BY-SA 3.0',
    'Buynaksk, Dağıstan: kubbeli, kemerli cami avlusu ve minare.');
  add('ru-yer-bud-1', 'Самая большая ступа в России - Джарун Хашор в Кижингинском районе Бурятии, копия непальской Бодхнатх.jpg', 'Bayartuya', 'CC0',
    'Cerün Haşor stupası, Kijinga, Buryatya: Nepal’deki Boudhanath örnek alınarak yapılmış büyük stupa.');
  add('ru-yer-bud-2', 'Санагинский дацан. Ступы.jpg', 'Аркадий Зарубин', 'CC BY 4.0',
    'Sanaga köyü, Zakamensk bölgesi, Buryatya: datsanın önünde sıralı beyaz stupalar.');
  add('ru-yer-bud-3', 'Dugan in Zakamensk.jpg', 'УмныйПёс', 'CC0',
    'Zakamensk, Buryatya: Sanaga duganı; çok katlı çatılı, kırmızı ahşap Budist tapınak yapısı (dugan).');
  add('ru-yer-vol-1', 'Kamchatka Petropavlovsk-Kamchatsky and its Volcanoes (25022593335).jpg', 'kuhnmi', 'CC BY 2.0',
    'Petropavlovsk-Kamçatski’den Koryaksky, Avaçinsky ve Kozelsky volkanları; kent volkan konilerinin eteğinde.');
  add('ru-yer-vol-2', 'Petropavlovsk-Kamchatsky, Mutnovsky and Vilyuchinsky volcano, a view from the summit of Avachinsky volcano.jpg', '-= Nikita Zhuravlev =-', 'CC BY-SA 4.0',
    'Avaçinsky Volkanı’nın zirvesinden Petropavlovsk-Kamçatski, Mutnovsky ve Vilyuçinsky volkanları.');
  S['ru-yer-ev'] = ['ru-yer-ev-1', 'ru-yer-ev-2', 'ru-yer-ev-3', 'ru-yer-ev-4'];
  S['ru-yer-gaz'] = ['ru-yer-gaz-1', 'ru-yer-gaz-2', 'ru-yer-gaz-3'];
  S['ru-yer-isi'] = ['ru-yer-isi-1', 'ru-yer-isi-2', 'ru-yer-isi-3'];
  S['ru-yer-rhd'] = ['ru-yer-rhd-1', 'ru-yer-rhd-2', 'ru-yer-rhd-3'];
  S['ru-yer-cami'] = ['ru-yer-cami-1', 'ru-yer-cami-2', 'ru-yer-cami-3', 'ru-yer-cami-4'];
  S['ru-yer-bud'] = ['ru-yer-bud-1', 'ru-yer-bud-2', 'ru-yer-bud-3'];
  S['ru-yer-volkan'] = ['ru-yer-vol-1', 'ru-yer-vol-2'];

  /* ---- Türkiye: çöp kovası ve konteyner (belediye adı ve amblemi okunan örnekler; Commons'ta okunaklı örnek az) ---- */
  add('tr-bin-1', 'Trabzon Apr 2020.jpeg', 'Robot8A', 'CC BY-SA 4.0',
    'Trabzon: gri metal çöp konteynerinin ön yüzüne boyayla «ORTAHİSAR BELEDİYESİ» ve 444 61 44 numarası yazılmış (Ortahisar, Trabzon’un merkez ilçesidir).');
  add('tr-bin-2', 'Amasra 158.JPG', 'Vikiçizer', 'CC BY-SA 4.0',
    'Amasra (Bartın): mavi çöp kovasında belediyenin amblemi ve «AMASRA BELEDİYESİ» yazısı.');
  add('tr-bin-3', 'Kullanılmış Giysi ve Ayakkabı Atık Kumbarası 01.jpg', 'Satirdan kahraman', 'CC BY-SA 4.0',
    'Konya: kullanılmış giysi kumbarası; üstte «SELÇUKLU BELEDİYESİ» yazısı ve «KONYA · 1989» mührü, altta 444 numaraları.');
  S['tr-trabzon'] = ['tr-bin-1']; S['tr-bartin'] = ['tr-bin-2'];

  /* ---- Türkiye: bölgesel görünümler (Ege, İç Anadolu, Güneydoğu; çekim yeri Commons açıklaması/kategorisiyle doğrulandı) ---- */
  add('tr-zeytin-1', 'Olives Of Cunda.jpg', 'Ahmet Ali Arslan', 'CC BY-SA 4.0',
    'Cunda (Alibey) Adası, Ayvalık (Balıkesir): iki zeytin ağacı ve arkada devam eden zeytinlikler (Ayvalık Adaları Tabiat Parkı).');
  add('tr-pamuk-1', 'Cotton field Turkey.jpg', 'Gerhard Pils', 'CC BY-SA 3.0',
    'Belek (Antalya): kozaları açmış pamuk tarlası, arkada dağlar.');
  add('tr-pamukkale-1', 'The Travertine terraces of Pamukkale.jpg', 'Slyronit', 'CC BY-SA 4.0',
    'Pamukkale (Denizli): beyaz travertenler ve içlerinde turkuaz-yeşil sığ havuzlar.');
  add('tr-pamukkale-2', 'Lake of Pamukkale seen from the travertines.jpg', 'Slyronit', 'CC BY-SA 4.0',
    'Pamukkale (Denizli): travertenlerin üstünden yamaçtaki göl ve aşağıdaki köy görünümü.');
  add('tr-nemrut-1', 'Nemrut Dağı 01.jpg', 'Bernard Gagnon', 'CC BY-SA 3.0',
    'Nemrut Dağı (Adıyaman), doğu teras: kartal tanrı başı; çevresinde taş yığını ve heykel parçaları.');
  add('tr-nemrut-2', 'Nemrut Dağı 06.jpg', 'Bernard Gagnon', 'CC BY-SA 3.0',
    'Nemrut Dağı (Adıyaman), batı teras: Kommagene Kralı I. Antiochos’un başı.');
  add('tr-nemrut-3', 'Nemrut Dağı Günbatımı.jpg', 'Sayonlinecy', 'CC BY-SA 4.0',
    'Nemrut Dağı doğu terası (Adıyaman): oturan heykellerin önünde batan güneşi izleyen ziyaretçiler; yamaçta kar.');
  add('tr-tuz-1', 'Tuz Gölü, Lake Tuz, Salt Lake (52397353264).jpg', 'Sonse', 'CC BY 2.0',
    'Tuz Gölü: düz, ağaçsız kıyı, alçak tuz bitkileri ve ufka uzanan göl.');
  add('tr-tuz-2', 'Tuz Gölü, Lake Tuz, Salt Lake (52397494360).jpg', 'Sonse', 'CC BY 2.0',
    'Tuz Gölü: tuz kabuğu ve alçak çalılar; çevrede ağaç yok.');
  add('tr-tuz-3', 'Salt lake, Tuz golu.jpg', 'Lethiciasouza', 'CC BY-SA 4.0',
    'Tuz Gölü: sığ, açık pembe renkli tuzlu su.');
  S['tr-zeytin'] = ['tr-zeytin-1'];
  S['tr-pamuk'] = ['tr-pamuk-1'];
  S['tr-pamukkale'] = ['tr-pamukkale-1', 'tr-pamukkale-2'];
  S['tr-nemrut'] = ['tr-nemrut-1', 'tr-nemrut-2', 'tr-nemrut-3'];
  S['tr-tuz'] = ['tr-tuz-3', 'tr-tuz-2', 'tr-tuz-1'];

  /* ---- Türkiye: yol numarası levhaları (D ve O numaraları gerçek levhada; Commons açıklaması/kategorisiyle doğrulandı) ---- */
  add('tr-yol-1', 'KınalıJunction.JPG', 'CeeGee', 'CC BY-SA 4.0',
    'Kınalı Kavşağı, Silivri (İstanbul): mavi yön levhasında yol numaraları çerçeveli kutuda yazıyor: D-110 (Marmara Ereğlisi, Tekirdağ, İpsala yönü) ve D-100 (Çerkezköy, Çorlu, Edirne, Kapıkule).');
  add('tr-yol-2', 'O3ExitSelimpaşa.JPG', 'CeeGee', 'CC BY-SA 4.0',
    'O-3 otoyolu Selimpaşa çıkışı (Silivri, İstanbul): yeşil levhada turuncu kutuda O-3 ve çerçeveli E-80; mavi çıkış panelinde çerçeveli D-100 (Selimpaşa).');
  add('tr-yol-3', 'D 400 Antalya - 23.6.15.JPG', 'Onur', 'CC BY-SA 4.0',
    'Antalya, Dumlupınar Bulvarı: mavi yön levhasında (Otogar, Havalimanı, Burdur, Isparta) altta çerçeveli D.400 yazıyor.');
  S['tr-yol'] = ['tr-yol-2', 'tr-yol-1', 'tr-yol-3'];

  /* Telefon numarası fotoğrafları (gerçek tabelalar; çoğunda alan kodu yazılmaz, yalnız yerel numara) */
  /* ---- Brezilya: direk (gerçek fotoğraf) ---- */
  add('br-pole-1', 'Padre Cícero.jpg', 'Joelkaula', 'CC BY-SA 4.0',
    'Fortaleza (Ceará): dikdörtgen kesitli beton direk, gövdede dikey sıra küçük delikler, tepede çapraz kollar. Kuzeydoğu şehirlerinde görülen «merdiven» (çift T) tür; alt kısımdaki yuvalar teller yüzünden görünmüyor.');
  add('br-pole-2', 'Avbrasil.jpg', 'Andrevruas', 'CC BY-SA 4.0',
    'Belo Horizonte (Minas Gerais): kalın, yuvarlak, düz yüzeyli beton direk; tepede trafo ve sokak lambası kolu. Güneydoğu şehirlerinde yaygın tür.');


  /* Brezilya: kilometre levhası ve ek bölgesel görünüm (gözle doğrulandı) */
  add('br-km-1', 'Rodovia BR-485 km 7.jpg', 'Py4nf', 'CC BY 4.0',
    'BR-485, Itatiaia Milli Parkı (Rio de Janeiro): mavi kilometre levhası. Üstte yol kodu (BR-485), altta km 7.');
  add('br-km-2', 'Rodovia br460 carmo de minas1.jpg', 'Py4nf', 'Public domain',
    'BR-460, Carmo de Minas (Minas Gerais): yol kenarında küçük mavi levha; üstte yol kodu, altta km 63.');
  add('br-soja-1', 'SojaBrasnorte.jpg', 'Marcelo Camargo/Agência Brasil', 'CC BY 3.0 br',
    'Brasnorte (Mato Grosso): uçsuz bucaksız düz soya tarlası, ağaçsız ufuk.');
  add('br-soja-2', 'Ronodonópolis colheita soja (Roosevelt Pinheiro) 28mar09.jpg', 'Roosevelt Pinheiro/ABr', 'CC BY 3.0 br',
    'Rondonópolis (Mato Grosso): soya hasadı, düz geniş tarla ve biçerdöver.');
  add('br-soja-3', 'Plantação de soja.jpg', 'Coloradogoias', 'CC BY-SA 3.0',
    'Montividiu (Goiás): yumuşak dalgalı arazide soya tarlası.');
  add('br-soja-4', 'PlantacaodeSoja.JPG', 'Tiago Fioreze', 'CC BY-SA 3.0',
    'Rio Grande do Sul: soya tarlası ve kırmızı toprak yol.');
  add('br-carn-1', 'Carnaúbas no Ceará.jpg', 'Otávio Nogueira', 'CC BY 2.0',
    'Ceará: sulak zeminde yelpaze yapraklı carnaúba palmiyeleri.');
  add('br-carn-2', 'Carnaubal - panoramio.jpg', 'Claudio Oliveira Lima', 'CC BY-SA 3.0',
    'Cruz (Ceará): carnaúba palmiyesi koruluğu, kurak çalılık zemin.');
  add('br-cafe-1', 'Município de Três Pontas (setembro de 2013).JPG', 'WOtP', 'CC BY-SA 3.0',
    'Três Pontas (Minas Gerais): yumuşak dalgalı arazide kahve sıraları ve uzakta şehir.');
  add('br-cafe-2', 'Café conilon Timbuí.JPG', 'Denis Rizzoli', 'CC BY-SA 3.0',
    'Timbuí (Espírito Santo), BR-101 kenarı: yamaçta sık kahve (conilon) sıraları.');
  S['br-km'] = ['br-km-1', 'br-km-2'];
  S['br-soja'] = ['br-soja-1', 'br-soja-2', 'br-soja-3', 'br-soja-4'];
  S['br-carn'] = ['br-carn-1', 'br-carn-2'];
  S['br-cafe'] = ['br-cafe-1', 'br-cafe-2'];

  /* Hindistan: bölge yazılı yön levhaları, gerçek fotoğraf (hepsi gözle okundu) */
  add('in-dir-kn-1', 'Shaamanur.jpg', 'Irrigator', 'CC BY-SA 3.0',
    'Shamanur (Davanagere, Karnataka): yeşil yön levhası. Her panelde üstte Kannada yazısıyla ad, altında İngilizce: ಶಾಮನೂರು / SHAMANUR (sol ok), ದಾವಣಗೆರೆ ಟೌನ್ / DAVANAGERE TOWN (sağ ok).');
  add('in-dir-gu-1', 'Mehsana 02.jpg', 'Bernard Gagnon', 'CC BY-SA 3.0',
    'Mehsana (Gujarat): kavşak levhasında her ad önce Gujarati, altında İngilizce: Palanpur, Modhera, Mehsana.');
  add('in-dir-bn-1', 'Basanti Highway - SH 3 - Catholic Church Area - Basanti - South 24 Parganas 2016-07-10 4698.JPG', 'Biswarup Ganguly', 'CC BY 3.0',
    'Basanti (South 24 Parganas, Batı Bengal), SH 3: yön levhası. Her panelde üstte İngilizce ad ve uzaklık (GODHKHALI 10 K.M., GOSABA 12 K.M.), altında aynı bilgi Bengal yazısı ve Bengal rakamlarıyla.');
  add('in-dir-pa-1', 'Sign board (Fazilka).jpg', 'Stalinjeet', 'CC BY-SA 4.0',
    'Fazilka (Pencap), NH 07: yön levhası. Her satırda üstte Gurmukhi (Pencapça), altında İngilizce ad: SULEMANKI BORDER 12.500 KM, AASFWALA WAR MEMORIAL 5.500 KM; altta P.W.D. B&R PUNJAB.');
  add('in-dir-mr-1', 'Sant Tukaram Maharaj Square, National Highway 6 - panoramio.jpg', 'Ganesh Dhamodkar', 'CC BY 3.0',
    'Maharashtra, Sant Tukaram Maharaj Meydanı (NH 6): levhalar yalnız Marathi (Devanagari) yazılı: संत तुकाराम महाराज चौक, राष्ट्रीय महामार्ग क्र. ६, इतवारी, छत्रपती नगर, कृषी उत्पन्न बाजार समिती, भंडारा. İngilizce satır yok.');
  add('in-dir-mr-2', 'Sion Panvel Highway Sign.jpeg', 'Abhijitsathe', 'CC BY-SA 3.0',
    'Sion–Panvel Otoyolu (Maharashtra): yön levhaları. Üstte Devanagari, altında İngilizce: औद्योगिक क्षेत्र / M.I.D.C., ज.ने.प.न्यास/उरण / J.N.P.T. / URAN, पनवेल / PANVEL.');
  add('in-dir-ml-1', 'A sign board in NH 208.jpg', 'Akhilan', 'CC BY-SA 2.5',
    'NH 208 yolu, Kerala: her satırda üstte İngilizce ad ve uzaklık, altında Malayalam yazısı.');
  add('in-dir-ml-2', 'Vyttila junction NHAI sign board.jpg', 'Casianjoseph', 'Public domain',
    'Vyttila kavşağı (Kochi): NHAI levhası, üç satır: Malayalam വൈറ്റില, Hindi (Devanagari) वैटिला, İngilizce VYTTILA.');
  add('in-dir-or-1', 'Route Confirmation Sign - NH 16 - Gopalpur - Cuttack 2018-01-26 0210.JPG', 'Biswarup Ganguly', 'CC BY-SA 4.0',
    'Odisha, NH 16: yön levhası. Her panelde üç satır: İngilizce (KOLKATA 416 KM), Hindi (कोलकाता ४१६ कि.मी.), Odia (କୋଲକାତା ୪୧୬ କି.ମି.); rakamlar da yazıya göre değişir.');
  S['as-knda'] = ['as-knda-2', 'in-dir-kn-1', 'as-knda-1'];
  S['as-gujr'] = ['as-gujr-2', 'as-gujr-1', 'in-dir-gu-1'];
  S['as-beng'].push('in-dir-bn-1');
  S['as-guru'].push('in-dir-pa-1');
  S['as-deva'] = ['as-deva-2', 'as-deva-1', 'as-deva-3', 'in-dir-mr-1', 'in-dir-mr-2'];
  S['as-mlym'] = ['as-mlym-1', 'in-dir-ml-2', 'in-dir-ml-1', 'as-mlym-2'];
  S['as-orya'].push('in-dir-or-1');

  /* ---- Japonya: bölgesel gövde şeridi (gerçek fotoğraf; gözle görüldü) ---- */

  /* ---- Görünüm: özgün boyut (d), kırpma (crop) ve işaretler (marks). Kırpma levhayı büyütür; işaretler yazının NEREDE olduğunu gösterir. ---- */
  function view(k, d, crop, marks) {
    var p = P[k]; if (!p) return;
    p.d = d; if (crop) p.crop = crop; if (marks) p.marks = marks;
  }
  view('jp-toh-1', [1600, 1200], [0.33, 0.4, 0.38, 0.28], [
    [0.45, 0.455, 0.14, 0.165, 'Sarı levha: solda şirket logosu, yanında hat adı 馬鹿川枝線 (Bakagawa kolu); altında kalın dikey çizgi.']]);
  view('kr-border-1', [4608, 3456], [0.63, 0.32, 0.24, 0.24], [
    [0.667, 0.376, 0.173, 0.094, 'Üst panel: büyük Hangul il adı 강원도 ve altında Latin yazılışı Gangwon-do.'],
    [0.667, 0.481, 0.173, 0.035, 'Alt panel: ilçe adı 홍천군 (Hongcheon).']]);
  view('kr-border-2', [3264, 2448], [0.2, 0.25, 0.57, 0.48], [
    [0.277, 0.338, 0.43, 0.172, 'Üst panel: Hangul 서울특별시 (Seul Özel Şehri) ve Latin «Seoul».'],
    [0.259, 0.518, 0.452, 0.119, 'Alt panel: ilçe adı 금천구 (Geumcheon).']]);
  view('kr-dir-1', [3264, 2448], [0.22, 0.15, 0.55, 0.37], [
    [0.286, 0.232, 0.13, 0.113, 'Büyük Hangul ad (부산) ve altında küçük Latin yazılışı (Busan).'],
    [0.286, 0.363, 0.178, 0.095, 'İkinci yön: 대구, 김천 = Daegu, Gimcheon.'],
    [0.603, 0.248, 0.093, 0.192, 'Sağdaki yön: 부산 Busan ve 창원 Changwon.']]);
  view('vn-km-1', [1024, 768], [0.1, 0.33, 0.32, 0.45], [
    [0.211, 0.419, 0.061, 0.05, 'Kırmızı tepe: yol numarası (QL1) ve yolun başından itibaren kilometre (Km 119).'],
    [0.211, 0.464, 0.061, 0.105, 'Beyaz gövde: gidilecek yer ve uzaklık (L.SƠN 103Km = Lạng Sơn’a 103 km).']]);
  view('vn-km-2', [2560, 1920], [0.22, 0.35, 0.42, 0.45], [
    [0.363, 0.452, 0.124, 0.084, 'Kırmızı tepe: yol numarası (QL 4E) ve «Km 21».'],
    [0.363, 0.536, 0.128, 0.16, 'Beyaz gövde: gidilecek yer ve uzaklık (PHỐ LU 12 Km); yan yüzde yol numarası.']]);
  view('vn-km-3', [4592, 3056], [0.55, 0.25, 0.42, 0.55], [
    [0.718, 0.347, 0.178, 0.123, 'Kırmızı tepe: yol numarası ve «Km 2301».'],
    [0.712, 0.47, 0.19, 0.236, 'Beyaz gövde: gidilecek yer ve uzaklık (CẢNG MỚI 1 Km).']]);
  view('in-dir-te-1', [3456, 2304], [0.17, 0.36, 0.66, 0.26], [
    [0.215, 0.425, 0.58, 0.05, 'Üst satır: yer adları Telugu yazısıyla (కావలి, విజయవాడ, బాలాసోర్, కోల్కతా).'],
    [0.215, 0.51, 0.58, 0.05, 'Alt satır: aynı adlar İngilizce (KAVALI, VIJAYAWADA, BALASORE, KOLKATTA); ortadaki sayı uzaklıktır.']]);
  view('in-dir-ta-1', [2304, 1728], [0.02, 0.29, 0.62, 0.24], [
    [0.054, 0.328, 0.17, 0.048, 'Üst satır: Tamil yazısı (கோயமுத்தூர்).'],
    [0.054, 0.378, 0.17, 0.045, 'Orta satır: Hindi, Devanagari yazısı (कोयम्बटोर).'],
    [0.054, 0.428, 0.17, 0.048, 'Alt satır: İngilizce (Coimbatore).']]);
  view('jp-wrap-1', [1280, 960], [0.0, 0.0, 0.5, 0.95], [
    [0.088, 0.05, 0.04, 0.26, 'Levhalar: küçük beyaz, yazı dikey akıyor (üstteki levhada numara).'],
    [0.052, 0.525, 0.105, 0.37, 'Gövde şeridi: kalın sarı-siyah dikey şerit, direğin alt kısmında.']]);
  view('jp-wrap-2', [4256, 2832], [0.03, 0.0, 0.3, 0.92], [
    [0.12, 0.31, 0.055, 0.3, 'Levhalar: sarı-beyaz, dikey yazılı.'],
    [0.115, 0.69, 0.065, 0.115, 'Gövde şeridi: sarı-siyah dikey şerit.']]);
  view('br-pole-1', [3264, 2448], [0.15, 0.0, 0.3, 0.7], [
    [0.28, 0.01, 0.034, 0.65, 'Beton direk gövdesi: dikdörtgen kesit, dikey sıra küçük delikler; tepede çapraz kollar.']]);
  view('br-pole-2', [3072, 4080], [0.0, 0.0, 0.5, 1], [
    [0.0, 0.03, 0.11, 0.93, 'Yuvarlak beton direk: kalın, düz yüzeyli; tepede trafo ve lamba kolu.']]);
  view('ru-route-5', [3480, 2357], [0.612, 0.475, 0.105, 0.13], [
    [0.6326, 0.4943, 0.0156, 0.0108, 'Kırmızı kutu: yol numarası Р-23.'],
    [0.6339, 0.5078, 0.0138, 0.0104, 'Yeşil kutu: Avrupa yolu numarası E95.'],
    [0.6522, 0.4932, 0.0495, 0.032, 'Yer adları önce Kiril, sonra Latin: ЛУГА / LUGA, С.-ПЕТЕРБУРГ / St. PETERSBURG.']]);
  view('ru-route-6', [1712, 2288], [0.48, 0.29, 0.32, 0.12], [
    [0.525, 0.3218, 0.0767, 0.0588, 'Yön oku: yol bu yönde devam ediyor.'],
    [0.6064, 0.3218, 0.159, 0.0588, 'Harf + sayı: М 52. Harf yol sınıfını (М, Р, А), sayı yolun numarasını söyler.']]);
  view('ru-km-1', [5760, 4312], [0.25, 0.25, 0.65, 0.62], [
    [0.38, 0.378, 0.444, 0.294, 'Mavi plaka: kilometre sayısı (16) ve РОСАВТОДОР.']]);
  view('ru-km-2', [5053, 3369], [0.5, 0.1, 0.5, 0.7], [
    [0.73, 0.41, 0.055, 0.055, 'Mavi kilometre plakası: 544.']]);
  view('tr-bin-1', [4032, 3024], [0.0, 0.1, 0.6, 0.7], [
    [0.23, 0.435, 0.22, 0.185, 'Konteynerin ön yüzüne boyayla belediye adı (ORTAHİSAR BELEDİYESİ) ve telefon (444 61 44) yazılmış.']]);
  view('tr-bin-2', [2592, 3872], [0.2, 0.05, 0.6, 0.6], [
    [0.41, 0.375, 0.25, 0.235, 'Kovanın ön yüzünde belediyenin amblemi ve adı (AMASRA BELEDİYESİ).']]);
  view('tr-bin-3', [3000, 4000], [0.25, 0.14, 0.5, 0.55], [
    [0.43, 0.14, 0.19, 0.19, 'Belediye adı (SELÇUKLU BELEDİYESİ) ve «KONYA · 1989» mührü.'],
    [0.44, 0.575, 0.17, 0.075, '444 ile başlayan numaralar yer söylemez (alan kodu değildir).']]);
  view('tr-yol-1', [3686, 2432], [0.5, 0.05, 0.42, 0.7], [
    [0.798, 0.226, 0.08, 0.036, 'D-110: Marmara Ereğlisi, Tekirdağ, İpsala yönü.'],
    [0.633, 0.335, 0.108, 0.044, 'D-100: Çerkezköy, Çorlu, Edirne, Kapıkule yönü.']]);
  view('tr-yol-2', [3636, 2352], [0.55, 0.05, 0.4, 0.62], [
    [0.629, 0.162, 0.077, 0.058, 'O-3: otoyol numarası, turuncu kutuda.'],
    [0.716, 0.162, 0.085, 0.058, 'E-80: Avrupa yolu numarası, çerçeveli.'],
    [0.723, 0.458, 0.1, 0.045, 'D-100: çıkıştaki devlet yolu numarası (Selimpaşa).']]);
  view('tr-yol-3', [2592, 1728], [0.4, 0.1, 0.32, 0.28], [
    [0.502, 0.275, 0.082, 0.04, 'D.400: devlet yolu numarası, levhanın altında çerçeveli.']]);
  view('br-km-1', [4608, 3456], [0.35, 0.05, 0.65, 0.9], [[0.665, 0.23, 0.29, 0.15, 'Üstte yol kodu: BR-485.'], [0.67, 0.5, 0.28, 0.35, 'Altta kilometre: km 7.']]);
  view('br-km-2', [2048, 1536], [0.3, 0.15, 0.65, 0.7], [[0.645, 0.44, 0.09, 0.16, 'Küçük mavi levha: BR-460, km 63.']]);
  view('in-dir-kn-1', [1728, 2538], [0.1, 0.04, 0.85, 0.2], [[0.204, 0.075, 0.335, 0.128, 'Sol panel: Kannada ಶಾಮನೂರು, altında SHAMANUR; ok sola.'], [0.542, 0.075, 0.35, 0.128, 'Sağ panel: Kannada ದಾವಣಗೆರೆ ಟೌನ್, altında DAVANAGERE TOWN; ok sağa.']]);
  view('in-dir-gu-1', [1788, 2562], [0.1, 0.24, 0.8, 0.32], [[0.19, 0.345, 0.65, 0.055, 'Üst satır: Gujarati yer adları.'], [0.19, 0.456, 0.65, 0.048, 'Alt satır: aynı adlar İngilizce.']]);
  view('in-dir-bn-1', [6016, 4000], [0.06, 0.15, 0.78, 0.2], [[0.285, 0.205, 0.185, 0.095, 'GOSABA paneli: üstte İngilizce ad ve 12 K.M., altında Bengal yazısıyla aynı bilgi.']]);
  view('in-dir-pa-1', [5456, 3632], [0.15, 0.4, 0.62, 0.23], [[0.18, 0.452, 0.25, 0.03, 'Gurmukhi satırı (Pencapça ad).'], [0.18, 0.485, 0.3, 0.026, 'Altında İngilizce ad: SULEMANKI BORDER.']]);
  view('in-dir-mr-1', [1733, 1298], [0.36, 0.22, 0.3, 0.5], [[0.39, 0.25, 0.245, 0.115, 'Sarı levha: संत तुकाराम महाराज चौक (Marathi).'], [0.39, 0.365, 0.245, 0.335, 'Yeşil levhalar: राष्ट्रीय महामार्ग क्र. ६, इतवारी, छत्रपती नगर … भंडारा; hepsi yalnız Devanagari.']]);
  view('in-dir-mr-2', [2268, 1701], [0.02, 0.24, 0.9, 0.22], [[0.045, 0.296, 0.225, 0.12, 'Üstte Devanagari औद्योगिक क्षेत्र, altında M.I.D.C.'], [0.32, 0.296, 0.227, 0.12, 'ज.ने.प.न्यास/उरण ve altında J.N.P.T. / URAN.'], [0.6, 0.296, 0.226, 0.109, 'पनवेल ve altında PANVEL.']]);
  view('in-dir-ml-1', [1944, 2592], [0.25, 0.13, 0.6, 0.65], [[0.285, 0.175, 0.5, 0.09, 'Üstte İngilizce THIRUMANGALAM 188 Km, altında Malayalam തിരുമംഗലം.'], [0.285, 0.495, 0.5, 0.115, 'KOTTAVASAL 31 Km ve altında Malayalam കോട്ടവാസൽ.']]);
  view('in-dir-ml-2', [700, 525], [0.25, 0.3, 0.45, 0.4], [[0.34, 0.39, 0.27, 0.22, 'Üstte Malayalam വൈറ്റില, ortada Hindi वैटिला, altta İngilizce VYTTILA.']]);
  view('in-dir-or-1', [6016, 4000], [0.04, 0.3, 0.58, 0.22], [[0.09, 0.355, 0.22, 0.03, 'Üstte İngilizce: KOLKATA 416 KM.'], [0.09, 0.40, 0.22, 0.033, 'Ortada Hindi: कोलकाता ४१६ कि.मी.'], [0.09, 0.44, 0.22, 0.035, 'Altta Odia: କୋଲକାତା ୪୧୬ କି.ମି.']]);
  view("ru-tat-1", [586, 692], [0.12, 0.44, 0.76, 0.42],
    [[0.25, 0.472, 0.5, 0.078, "Tatarca satırlar: Ә, Ө ve Һ harfleri (ТӨБӘК, МӘДӘНИ, ӘҺӘМИЯТКӘ)."]]);
  view("ru-tat-2", [5152, 3864], [0.02, 0.2, 0.96, 0.5],
    [[0.17, 0.33, 0.76, 0.07, "Tatarca satır: Ә ve Һ harfleri (ХЕЗМӘТ, ШӘҺӘРЕ)."]]);
  view("ru-tat-3", [2108, 1462]);
  view("ru-ba-1", [3264, 1836], [0.55, 0.36, 0.45, 0.42],
    [[0.645, 0.395, 0.355, 0.165, "Başkurtça iki satır: Һ, Ә, Ҙ ve Ү harfleri (ҺӘМ, ЗАКАЗДАРҘЫ, БИРЕҮ). Altındaki Rusça satırda bu harfler yok."]]);
  view("ru-ba-2", [3120, 4160], [0.15, 0.47, 0.55, 0.2],
    [[0.2, 0.505, 0.42, 0.075, "Başkurtça «Бөрйән районы»: Ө ve Ә harfleri. Altındaki Rusça satırda yok."]]);
  view("ru-cu-1", [3000, 4000], [0.08, 0.52, 0.84, 0.34],
    [[0.18, 0.606, 0.66, 0.045, "Çuvaşça ad «Ҫӗнӗ Шӑмӑрша»: Ҫ, Ӗ ve Ӑ harfleri."], [0.17, 0.754, 0.68, 0.045, "Çuvaşça karşılama cümlesi: Ӑ ve Ӗ harfleri."]]);
  view("ru-cu-2", [2592, 1944], [0.02, 0.0, 0.78, 0.26],
    [[0.36, 0.07, 0.38, 0.13, "Çuvaşça «Сӗнтӗрвӑрри» (Mariinskiy Posad): Ӗ ve Ӑ harfleri."]]);
  view("ru-ko-1", [1964, 2883], [0.0, 0.07, 1.0, 0.36],
    [[0.07, 0.312, 0.86, 0.088, "Komi dilinde «АРХИВ ЮКӦН»: noktalı Ӧ harfi."]]);
  view("ru-kl-1", [2795, 1996], [0.48, 0.22, 0.5, 0.55],
    [[0.58, 0.278, 0.26, 0.06, "Kalmukça başlık «ХАЛЬМГ ТАҢҺЧ»: Ң ve Һ harfleri."], [0.53, 0.598, 0.38, 0.1, "Kalmukça okul adı: Ә, Ү ve Ө harfleri."]]);
  view("ru-ud-1", [1675, 1134], [0.44, 0.28, 0.56, 0.34],
    [[0.5, 0.412, 0.47, 0.07, "Udmurtça «ГАЖАСА ӦТИСЬКОМ»: noktalı Ӧ harfi. Üstteki Rusça «Добро пожаловать» ile karşılaştırın."]]);
  view("as-deva-1", [3000, 4000]);
  view("as-deva-2", [3264, 2448]);
  view("as-deva-3", [3024, 4032]);
  view("as-beng-1", [2268, 4032]);
  view("as-beng-2", [552, 664]);
  view("as-guru-1", [1080, 459]);
  view("as-gujr-1", [2926, 2272]);
  view("as-gujr-2", [3687, 2074]);
  view("as-orya-1", [2898, 3391]);
  view("as-orya-2", [3024, 2419]);
  view("as-telu-1", [3092, 1740]);
  view("as-telu-2", [2592, 1944]);
  view("as-knda-1", [672, 1042]);
  view("as-knda-2", [4080, 3072]);
  view("as-mlym-1", [2048, 1536]);
  view("as-mlym-2", [987, 1280]);
  view("as-taml-1", [4000, 3000]);
  view("as-taml-2", [3648, 2736]);

  /* Endonezya: boyutlar, kırpma ve "nereye bak" kutuları */
  view('id-jawa-1', [3814, 5721], [0.1, 0.11, 0.88, 0.24], [[0.29, 0.232, 0.58, 0.06, 'Latin adın hemen altındaki ikinci satır Java yazısıdır (aksara Jawa).']]);
  view('id-jawa-2', [1023, 999], [0.05, 0.15, 0.9, 0.32], [[0.33, 0.3, 0.42, 0.075, 'Latin «JL SILIRAN LOR» adının altında Java yazısı satırı.']]);
  view('id-jawa-3', [1024, 768], [0.1, 0.36, 0.72, 0.3], [[0.23, 0.52, 0.48, 0.09, 'Latin adın altında uzun Java yazısı satırı.']]);
  view('id-sunda-1', [2322, 1790], [0.15, 0.5, 0.5, 0.34], [[0.3, 0.705, 0.14, 0.05, 'Latin «JL. BRAGA» adının altında küçük Sunda yazısı.']]);
  view('id-sunda-2', [577, 418], [0.1, 0.38, 0.8, 0.32], [[0.3, 0.565, 0.4, 0.075, 'Latin adın altında Sunda yazısı satırı.']]);
  view('id-bali-1', [3888, 2592], [0.05, 0.15, 0.9, 0.56], [
    [0.4, 0.295, 0.31, 0.075, 'Başlık satırının altında Bali yazısı.'],
    [0.15, 0.44, 0.79, 0.09, 'Adres ve telefon satırının altında Bali yazısı.'],
    [0.34, 0.59, 0.35, 0.08, 'Posta kodu satırının altında Bali yazısı.']]);
  view('id-bali-2', [1933, 1024], [0, 0, 1, 1], [[0.32, 0.24, 0.6, 0.14, 'Bali yazısı satırı; Latin «NPSN» kodunun üstünde.']]);
  view('id-pura-1', [3072, 2304], [0, 0, 1, 1], [[0.31, 0.04, 0.34, 0.62, 'Ortadan ikiye bölünmüş kule çifti: candi bentar, Bali tapınak kapısı.']]);
  view('id-lontara-1', [2736, 1824], [0, 0.42, 1, 0.4], [[0.1, 0.615, 0.88, 0.07, 'Lontara yazısı: Latin başlığın altında sivri, birbirinden kopuk işaretler.']]);
  view('id-gadang-1', [1600, 1200], [0, 0, 1, 1], [[0.2, 0.13, 0.62, 0.34, 'Gonjong: boynuz gibi yukarı sivrilen çatı uçları.']]);
  view('id-gadang-2', [4928, 3264], [0, 0, 1, 1], [
    [0.58, 0.1, 0.32, 0.34, 'Boynuz biçimli çatı uçları.'],
    [0.05, 0.0, 0.3, 0.35, 'Soldaki evlerde de aynı çatı uçları.']]);
  view('id-bolon-1', [6000, 3368], [0, 0, 1, 1], [
    [0.25, 0.02, 0.62, 0.6, 'Eyer gibi ortası çökük, uçları yukarı kalkık dev çatı.'],
    [0.36, 0.68, 0.42, 0.11, 'Gövdede kırmızı-beyaz süs şeridi.']]);
  view('id-bolon-2', [1280, 720], [0, 0, 1, 1], [[0.32, 0.0, 0.58, 0.74, 'Üçgen alınlık ve dev çatı.']]);
  view('id-tongkonan-1', [3000, 2000], [0, 0, 1, 1], [
    [0.02, 0.12, 0.43, 0.46, 'Tekne biçimli, iki ucu yukarı kalkık çatı.'],
    [0.46, 0.02, 0.5, 0.46, 'Karşıdaki evlerde de aynı çatı.']]);
  view('id-tongkonan-2', [4011, 3008], [0, 0, 1, 1], [
    [0.02, 0.02, 0.4, 0.36, 'Soldaki tongkonan çatıları.'],
    [0.58, 0.0, 0.4, 0.36, 'Sağdaki tongkonan çatıları.']]);

  /* Türkiye: boyutlar, kırpma ve "nereye bak" kutuları */
  view('tr-sign-ist', [4032, 3024], [0.1, 0.15, 0.8, 0.62], [
    [0.16, 0.585, 0.69, 0.12, 'Alt şerit: üstte küçük mahalle adı (GÖZTEPE MAHALLESİ), turkuaz şeritte ilçe adı (KADIKÖY).']]);
  view('tr-iski', [3456, 4608], [0.12, 0.17, 0.88, 0.66], [
    [0.39, 0.38, 0.26, 0.1, 'Ortada İSKİ logosu ve yazısı (İstanbul Su ve Kanalizasyon İdaresi).'],
    [0.32, 0.63, 0.3, 0.065, 'Kenar halkasında KANALİZASYON yazısı.']]);
  view('tr-ibb', [2939, 2960], [0, 0, 1, 1], [
    [0.42, 0.3, 0.18, 0.15, 'İBB logosu (İstanbul Büyükşehir Belediyesi).'],
    [0.43, 0.57, 0.16, 0.1, '«İBB F/O» yazısı.']]);
  view('tr-kadikoy', [2874, 3223], [0, 0.04, 1, 0.9], [
    [0.35, 0.2, 0.56, 0.4, 'Ortada «KADIKÖY BELEDİYESİ» yazısı: ilçe belediyesi.']]);
  view('tr-sign-ank', [3872, 2592], [0.1, 0.2, 0.84, 0.62], [
    [0.17, 0.665, 0.7, 0.115, 'Alt şerit: mahalle ve ilçe adı. «GÖKSU MAHALLESİ - ETİMESGUT» = Ankara’nın Etimesgut ilçesi.']]);
  view('tr-sign-izm', [11840, 5328], [0.25, 0.05, 0.5, 0.8], [
    [0.44, 0.1, 0.1, 0.14, 'Üstte İzmir Büyükşehir Belediyesi logosu (saat kulesi).'],
    [0.32, 0.61, 0.38, 0.1, 'Alt satır: mahalle adı (HUZUR MAHALLESİ).']]);
  view('tr-izmirbb', [5328, 11840], [0.12, 0.27, 0.76, 0.34], [
    [0.375, 0.38, 0.25, 0.16, 'Ortada yana yatık yazı: İZMİR BÜYÜKŞEHİR BLD. KANAL KAPAĞI.']]);
  view('tr-sign-brs', [3648, 2736], [0.03, 0.05, 0.94, 0.68], [
    [0.07, 0.1, 0.86, 0.58, 'Yeşil levha: beyaz çerçeve, beyaz harfler.']]);
  view('tr-konya', [4000, 2992], [0.2, 0, 0.8, 1], [
    [0.4, 0.07, 0.36, 0.52, 'Ortadaki halka: KOSKİ GENEL MÜDÜRLÜĞÜ · KANALİZASYON; ortada KOSKİ logosu.']]);
  view('tr-sakarya', [5328, 11840], [0.1, 0.25, 0.88, 0.4], [
    [0.44, 0.4, 0.24, 0.14, 'Ortada SASKİ logosu ve yazısı (Sakarya Su ve Kanalizasyon İdaresi).'],
    [0.105, 0.445, 0.09, 0.075, '«PAYZA KAYSERİ»: dökümcü firma adı, yer değil.']]);
  view('tr-kocaeli', [2106, 1863], [0.03, 0.12, 0.97, 0.84], [
    [0.28, 0.44, 0.48, 0.12, '«İSU İÇMESUYU»: İSU, Kocaeli Su ve Kanalizasyon İdaresi.']]);
  view('tr-canakkale', [2743, 3658], [0, 0.1, 0.96, 0.76], [
    [0.31, 0.37, 0.34, 0.09, 'Üçgenin altında «ÇANAKKALE BELEDİYESİ» yazısı.'],
    [0.16, 0.28, 0.28, 0.12, 'Kenarda KANALİZASYON yazısı.']]);

  /* konu sayfalarındaki kümeler (her küme tek bir yerin ya da tek bir ipucunun fotoğrafları) */
  S['br-merdiven'] = ['br-pole-1'];
  S['br-yuvarlak'] = ['br-pole-2'];
  S['br-arauc'] = ['br-arauc-1', 'br-arauc-2'];
  S['br-acai'] = ['br-acai-1'];
  S['br-babacu'] = ['br-babacu-1', 'br-babacu-2'];
  S['br-cactus'] = ['br-cactus-1', 'br-cactus-2'];
  S['mx-cardon'] = ['mx-cardon-1', 'mx-cardon-2'];
  S['mx-saguaro'] = ['mx-saguaro-1'];
  S['mx-agave'] = ['mx-agave-1', 'mx-agave-2', 'mx-agave-3'];
  S['mx-maya'] = ['mx-maya-1'];
  S['kr-yon'] = ['kr-dir-1'];
  S['vn-km'] = ['vn-km-1', 'vn-km-2', 'vn-km-3'];
  S['jp-direk'] = ['jp-wrap-1', 'jp-wrap-2'];
  S['jp-toh'] = ['jp-toh-1'];
  S['in-yon'] = ['in-dir-ta-1', 'in-dir-te-1', 'in-dir-kn-1', 'in-dir-ml-1', 'in-dir-bn-1', 'in-dir-gu-1', 'in-dir-pa-1', 'in-dir-or-1', 'in-dir-mr-1'];

  /* ================= 23 Aralık 2026: eksik ipuçlarının fotoğrafları (hepsi Commons'ta gözle seçildi) ================= */
  /* ---- Vietnam: sekiz bölge ---- */
  add('vn-ne-1', 'Road in Hà Giang province.jpg', 'Benjamin Smith', 'CC BY-SA 4.0', 'Hà Giang: dik yeşil yamaçların arasında üst üste kıvrılan dağ yolu.');
  add('vn-ne-2', 'SaPhin HaGiang Vietnam.JPG', 'BacLuong at Vietnamese Wikipedia', 'Public domain', 'Sà Phìn, Hà Giang: sivri karst tepeleri, taşlı küçük tarlalar.');
  add('vn-ne-3', 'Tea hill in Thai Nguyen.jpg', 'Bacthai20', 'CC0', 'Thái Nguyên: alçak bir tepede sıra sıra çay çalıları.');
  add('vn-nw-1', 'Mu Cang Chai.jpg', 'Viethavvh', 'Public domain', 'Mù Cang Chải, Yên Bái: dağ köyü yolu; mavi levhada kasabanın adı yazıyor.');
  add('vn-nw-2', 'Rice terraces in Sa Pa 12.jpg', 'Christophe95', 'CC BY-SA 4.0', 'Sa Pa ile Tả Phìn arası, Lào Cai: yamaçta basamak basamak pirinç tarlaları.');
  add('vn-nw-3', 'Mai Chau - Häuser im Reisfeld.jpg', 'Franzfoto', 'CC BY-SA 3.0', 'Mai Châu, Hòa Bình: kazıklar üstünde evler, arkada sık ağaçlı dağlar.');
  add('vn-rrd-1', 'Canh dong lua Thai Binh.jpg', 'Davutru', 'CC BY-SA 3.0', 'Thái Bình: ufka kadar dümdüz pirinç tarlası.');
  add('vn-rrd-2', 'Cánh đồng lúa ven sông thái Bình, đoạn thuôc phường Ngọc Châu, thành phố Hải Dương, tỉnh Hải Dương.jpg', 'Nguoivietbao', 'CC BY-SA 4.0', 'Hải Dương: nehir kıyısında kanallarla bölünmüş düz tarlalar.');
  add('vn-rrd-3', 'Những ngôi nhà ống - Phủ lý - 19-2-2009 - panoramio.jpg', 'ngocchat1014', 'CC BY 3.0', 'Phủ Lý, Hà Nam: birbirine yapışık, dar cepheli, üç katlı evler.');
  add('vn-ncc-1', 'Dãy núi Hoành Sơn, nhìn từ Hà Tĩnh.JPG', 'Nguyễn Đông Sơn', 'CC BY-SA 3.0', 'Hà Tĩnh: dar bir ova, hemen arkasında Hoành Sơn sıradağı.');
  add('vn-ncc-2', 'Cảnh nông thôn ở thị trấn Cửa Việt-Gio Linh, Tết năm 2018.jpg', 'Phương Huy', 'CC BY-SA 4.0', 'Cửa Việt, Quảng Trị: kıyı köyünde kenarı kumlu düz yol, yol boyunca bahçe duvarları.');
  add('vn-scc-1', 'Ruộng muối Phan Rang.jpg', 'Bùi Thụy Đào Nguyên', 'CC BY-SA 3.0', 'Phan Rang, Ninh Thuận: kareler halinde tuz tarlaları, arkada dağlar.');
  add('vn-scc-2', 'Tháp Po Klaung Garai, Phan Rang, Ninh Thuận.JPG', 'Dongson*vmvn at Vietnamese Wikipedia', 'CC BY-SA 3.0', 'Phan Rang, Ninh Thuận: tuğladan yapılmış Cham kuleleri.');
  add('vn-scc-3', 'Mui Ne rough dunes.JPG', 'Dragfyre', 'CC BY-SA 3.0', 'Mũi Né, Bình Thuận: kızıl kum tepeleri, arkada deniz.');
  add('vn-scc-4', 'Điện Gió Bình Thuận - panoramio (1).jpg', 'Lam Tr Th', 'CC BY-SA 3.0', 'Bình Thuận: kurak düzlükte rüzgâr türbinleri.');
  add('vn-ch-1', 'Nhà rông (26149678118).jpg', 'Vinnie Cartabiano', 'CC BY 2.0', 'Köyün ortak evi (nhà rông): kazıklar üstünde, çatısı gövdesinden çok daha yüksek.');
  add('vn-ch-2', 'Kafarboj sur kampoj apud Da Lat, Vjetnamio 07.jpg', 'RG72', 'CC BY-SA 4.0', 'Đà Lạt çevresi, Lâm Đồng: yamaçlarda kahve ağaçları, tepede çam ormanı.');
  add('vn-ch-3', 'Nha rong.jpg', 'Rasheel Karmacharya', 'CC BY 2.0', 'Kızıl toprak ve uzakta yüksek saz çatılı bir ortak ev.');
  add('vn-se-1', 'An Viễn, Trảng Bom, Đồng Nai, Vietnam - panoramio (2).jpg', 'Lam Tr Th', 'CC BY-SA 3.0', 'Trảng Bom, Đồng Nai: iki yanına sıra sıra ağaç dikilmiş dümdüz yol.');
  add('vn-se-2', 'Rừng cao su Cẩm Mỹ - panoramio.jpg', 'ChieuTimViet', 'CC BY 3.0', 'Cẩm Mỹ, Đồng Nai: aynı aralıkla dikilmiş kauçuk ağaçları, gövdelerinde kesik izleri.');
  add('vn-se-3', 'Quoc lo 22, duong Xuyen a, tt Go Dầu,Huyen Gò Dầu,tinh Tây Ninh, Việt Nam,25-06-16-Dyt - panoramio.jpg', 'trungydang', 'CC BY 3.0', 'Gò Dầu, Tây Ninh: ulusal yol 22 üzerinde geniş bir kavşak.');
  add('vn-md-1', 'Ben Tre -Kutschenfahrt, Brücke.jpg', 'Franzfoto', 'CC BY-SA 3.0', 'Bến Tre: dar köprü, iki yanda hindistan cevizi ve nipa palmiyeleri.');
  add('vn-md-2', 'Cầu sắt Tân Hội.jpg', 'Bùi Thụy Đào Nguyên', 'CC BY-SA 3.0', 'Tân Hội, Kiên Giang: çamur rengi kanal, demir köprü, su kenarına dizilmiş evler.');
  add('vn-md-3', 'Road near Sa Dec.jpg', 'Karel Bilek', 'CC BY-SA 4.0', 'Sa Đéc, Đồng Tháp: hindistan cevizi palmiyelerinin arasında daracık yol.');
  ['ne', 'nw', 'rrd', 'scc', 'ch', 'se', 'md'].forEach(function (r) { S['vn-' + r] = ['vn-' + r + '-1', 'vn-' + r + '-2', 'vn-' + r + '-3']; });
  S['vn-ncc'] = ['vn-ncc-1', 'vn-ncc-2']; S['vn-scc'].push('vn-scc-4');

  /* Vietnam: numaralı tabela ve il adı yazan levhalar */
  add('vn-alan-1', 'NX DT.jpg', 'Công ty Kính Đại Tân', 'CC BY-SA 4.0', 'Hóc Môn, Hồ Chí Minh: cam atölyesinin tabelasında eski kodla sabit hat ve yanında cep numarası.');
  add('vn-alan-2', 'Cuc thi hanh an dan su tinh Lam Dong - sign.jpg', 'Diane Selwyn', 'CC BY-SA 3.0', 'Đà Lạt, Lâm Đồng: resmî kurum levhası. İlin adı da telefon kodu da yazıyor.');
  S['vn-alan'] = ['vn-alan-1', 'vn-alan-2'];
  view('vn-alan-1', [1280, 960], [0.3, 0.26, 0.7, 0.5], [[0.6, 0.51, 0.265, 0.06, '«ĐT 08…»: 08, Hồ Chí Minh’in 2017 öncesi kodu; bugün 028. Yanındaki 0903 cep numarasıdır.']]);
  view('vn-alan-2', [1320, 1096], null, [[0.27, 0.51, 0.46, 0.16, '«TỈNH LÂM ĐỒNG»: tỉnh il demek, ardından ilin adı gelir.'], [0.57, 0.7, 0.275, 0.1, '«ĐT: 063…»: eski kod; bugün 0263.']]);
  add('vn-ad-1', 'Tan An Rural Commune - P1380757 - leaving Lao Cai Province.JPG', 'Vmenkov', 'CC BY-SA 3.0', 'Lào Cai il sınırı: mavi levhada «Địa phận tỉnh Lào Cai» yazıyor.');
  add('vn-ad-2', 'Road sign Quang Nam.jpg', 'Dragfyre', 'CC BY-SA 3.0', 'Vĩnh Điện, Quảng Nam: levhada bulunduğun yerin adı, AH1 ve Hồ Chí Minh’e kalan 952 km.');
  add('vn-ad-3', 'Biển chỉ dẫn đường.JPG', 'LÊ TẤN LỘC at Vietnamese Wikipedia', 'CC BY-SA 3.0', 'Huế’nin kuzeyi: 1A yolunda Hà Nội’ye 616 km, 49B yolunda Phước Tích köyüne 1 km.');
  add('vn-ad-4', 'Vinh Long Can Tho roundabout.jpg', 'Dragfyre', 'CC BY-SA 3.0', 'Mekong Deltası: kavşakta Vĩnh Long ve Cần Thơ yönleri.');
  view('vn-ad-2', [937, 1382], [0.05, 0.14, 0.9, 0.5], null);
  view('vn-ad-4', [977, 603], [0.35, 0.1, 0.65, 0.79], null);
  S['vn-ad'] = ['vn-ad-1', 'vn-ad-2', 'vn-ad-3', 'vn-ad-4'];

  /* ---- Güney Asya: fotoğrafı olmayan yazılar ---- */
  add('as-asm-1', 'Assamese-language road sign.jpg', 'SlowPhoton', 'CC BY-SA 4.0', 'Dibrugarh, Assam: yol levhasında üstte Assamca, altta İngilizce ad.');
  add('as-asm-2', 'Silapathar police Station.jpg', 'Deepjyoti05', 'CC BY-SA 3.0', 'Silapathar, Assam: karakol tabelası. En altta Assam rakamlarıyla posta kodu: ৭৮৭০৫৯, yani 787059.');
  add('as-asm-3', 'Rangia HS School.jpg', 'NabaJyoti', 'CC BY-SA 4.0', 'Rangia, Assam: okul kapısında Assamca ve İngilizce ad.');
  S['as-asm'] = ['as-asm-1', 'as-asm-2', 'as-asm-3'];
  view('as-asm-1', [4000, 3000], [0.1, 0.05, 0.7, 0.7], null);
  view('as-asm-3', [4000, 2250], [0.06, 0.05, 0.82, 0.8], null);
  view('as-deva-1', [3000, 4000], [0, 0.02, 1, 0.5625], null);
  view('as-beng-1', [2268, 4032], [0, 0.14, 1, 0.44], null);
  view('as-beng-2', [552, 664], [0.1, 0.22, 0.85, 0.56], null);
  add('as-sinh-1', 'Adams peak.jpg', 'Jolle~commonswiki', 'CC BY-SA 3.0', 'Sri Lanka: Sri Pada levhası. Üstte Sinhala, ortada Tamil, altta Latin.');
  add('as-sinh-2', 'Godigamuwa, Ratnapura, Sri Lanka - panoramio.jpg', 'Luboš Holič', 'CC BY-SA 3.0', 'Ratnapura, Sri Lanka: yeşil yol levhasında her şehir üç yazıyla yazılmış.');
  add('as-sinh-3', 'Negombo, Railway Station, 2025-07 CN-03.jpg', 'Steffen Schmitz', 'CC BY-SA 4.0', 'Negombo, Sri Lanka: istasyon levhası, Sinhala, Tamil ve Latin alt alta.');
  S['as-sinh'] = ['as-sinh-1', 'as-sinh-3', 'as-sinh-2'];
  view('as-sinh-1', [1199, 749], null, null);
  view('as-sinh-2', [3245, 2433], [0.25, 0.05, 0.6, 0.65], null);
  view('as-sinh-3', [4582, 3422], [0.3, 0.05, 0.6, 0.6], null);
  add('as-tibt-1', 'Hotel Phuntsho Pelri sign.jpg', 'Christopher J. Fynn', 'CC BY-SA 4.0', 'Thimphu, Butan: otel tabelası, üst satır Dzongkha; çevresinde boyalı ahşap saçak.');
  add('as-tibt-2', 'Road to Paro Airport - Bhutan.jpg', 'Wiki.cullin', 'CC BY-SA 4.0', 'Paro, Butan: üst geçit levhasında Dzongkha ve İngilizce.');
  add('as-tibt-3', 'Ajay Tallam Women\'s Alliance of Ladakh Sign in Leh.jpg', 'Ajay Tallam', 'CC BY-SA 2.0', 'Leh, Ladakh: dernek tabelası, üst satır Tibet yazısıyla.');
  S['as-tibt'] = ['as-tibt-1', 'as-tibt-2', 'as-tibt-3'];
  view('as-tibt-1', [6823, 4346], [0.16, 0.1, 0.68, 0.8], null);
  view('as-tibt-2', [2751, 1786], [0.35, 0.28, 0.32, 0.37], null);
  add('as-arab-1', 'Flickr - boellstiftung - Wegweiser Lahore.jpg', 'Heinrich Böll Stiftung from Berlin, Deutschland', 'CC BY-SA 2.0', 'Lahor yakını, Pakistan: mavi yön levhasında Urduca ve İngilizce «Lahore».');
  add('as-arab-2', 'Gilgit Baltistan 7.jpg', 'Mrhyd', 'CC BY-SA 4.0', 'Gilgit-Baltistan, Pakistan: dağ yolunda mavi yer levhası.');
  add('as-arab-3', 'Flag Staff House (Quaid-e-Azam House Museum) 15.jpg', 'Kabir118', 'CC BY-SA 3.0', 'Karaçi, Pakistan: cadde levhasında üstte Urduca, altta İngilizce.');
  add('as-arab-4', '"7-Star Fast Food" @ Near Data Darbar Shrine @ Lahore (15284875098).jpg', 'Guilhem Vellut from Annecy, France', 'CC BY 2.0', 'Lahor, Pakistan: duvara boyanmış lokanta reklamı.');
  S['as-arab'] = ['as-arab-3', 'as-arab-1', 'as-arab-2', 'as-arab-4'];
  view('as-arab-2', [2048, 1152], [0.37, 0.12, 0.3, 0.4], null);
  view('as-arab-3', [3264, 1836], [0, 0.3, 0.55, 0.7], null);
  add('as-olck-1', 'OP Mart in Santali Script 01.jpg', 'ᱯᱨᱚᱯᱷᱮᱥᱥᱚᱨ', 'CC0', 'Odisha’nın kuzeyi: mağazanın adı solda Odia, sağda Ol Chiki yazısıyla.');
  S['as-olck'] = ['as-olck-1'];
  view('as-olck-1', [4080, 3060], [0.2, 0.05, 0.55, 0.65], [[0.53, 0.355, 0.15, 0.065, 'Sağdaki Ol Chiki: birbirinden kopuk, geometrik harfler.'], [0.245, 0.385, 0.14, 0.06, 'Soldaki Odia: tepesi kubbeli harfler.']]);
  add('as-mtei-1', 'A bilingual signboard in Classical Meitei language (in traditional Meetei Mayek script) & English language, writing “Rose Garden”, displayed inside the historical site of Kangla Fort, Imphal, Kangleipak.jpg', 'Haoreima', 'CC BY 4.0', 'Imphal, Manipur: Kangla Kalesi’nde yön levhası.');
  add('as-mtei-2', 'Bilingual signboard in Classical Meitei language (in traditional Meetei Mayek script) & English language, writing “Light and Sound Show”, in the ancient historical and archaeological site of Kangla Fort in Imphal, Kangleipak.jpg', 'Haoreima', 'CC BY 4.0', 'Imphal, Manipur: üstte Meitei, altta İngilizce.');
  add('as-mtei-3', 'Bilingual information board of Sanamahism (Classical Meitei religion) - written in Meitei language (officially called "Manipuri") & English; Meitei language in two writing systems - Meetei Mayek script & Eastern Nagari (Bengali) script.jpg', 'Haoreima', 'CC0', 'Manipur: aynı metin üç kez; üstte Meitei yazısı, ortada Bengal yazısı, altta İngilizce.');
  S['as-mtei'] = ['as-mtei-1', 'as-mtei-2', 'as-mtei-3'];
  add('as-mymr-1', '20200207 083047 Downtown Mawlamyaing Myanmar anagoria.jpg', 'Anagoria', 'CC BY 3.0', 'Mawlamyaing, Myanmar: dükkân tabelası, harfler yuvarlaklardan kurulu.');
  add('as-mymr-3', '20160809 Szyld rzemieślnika w Pyain 9163 DxO.jpg', 'Jakub Hałun', 'CC BY-SA 4.0', 'Pyay, Myanmar: atölye tabelası, üstte Burmaca, altta İngilizce.');
  S['as-mymr'] = ['as-mymr-3', 'as-mymr-1'];
  add('as-latn-1', 'Khonoma 03.jpg', 'Girish Mohan P K', 'CC BY-SA 4.0', 'Khonoma, Nagaland: yön levhasında yalnızca Latin harfleri.');
  add('as-latn-2', 'Hill Cutting, Rajabala-Selsella-Tura Rd, Meghalaya.JPG', 'Anup Sadi', 'CC BY-SA 4.0', 'Meghalaya: yeşil yol levhasında yalnızca Latin harfleri.');
  S['as-latn'] = ['as-latn-1', 'as-latn-2'];
  view('as-latn-1', [4023, 2715], null, null);
  view('as-mymr-3', [4548, 2552], null, null);
  view('as-latn-2', [5080, 3096], [0.35, 0.15, 0.5, 0.6], null);
  add('as-beng-3', 'Karimpur, a census town in Nadia district, West Bengal 07.jpg', 'Pinakpani', 'CC BY 4.0', 'Karimpur, Batı Bengal: kasaba kavşağında yalnızca Bengalce yön levhası.');
  add('as-beng-4', 'মিষ্টির দোকানের বোর্ড ১.jpg', 'শরদিন্দু ভট্টাচার্য্য', 'CC BY-SA 4.0', 'Bir tatlıcı dükkânının duvarındaki levha: harfler üst çizgiye asılı ama eğik ve dalgalı.');
  S['as-beng'] = ['as-beng-4', 'as-beng-3', 'as-beng-1', 'as-beng-2', 'in-dir-bn-1'];
  view('as-beng-3', [4080, 1836], [0.03, 0.12, 0.36, 0.6], null);
  add('as-telu-3', 'Name board of James Street MMTS railway station.jpg', 'Adityamadhav83', 'CC BY-SA 3.0', 'Secunderabad, Telangana: istasyon levhasında Telugu, Hintçe, İngilizce ve en altta Urduca.');
  S['as-telu'] = ['as-telu-2', 'as-telu-1', 'as-telu-3'];
  view('as-telu-3', [1135, 832], [0.32, 0.2, 0.4, 0.4], null);
  add('as-mlym-3', 'Feroke Railway Station (1).jpg', 'Prof tpms', 'CC BY-SA 4.0', 'Feroke, Kerala: yol levhasında üstte Malayalam, altta İngilizce.');
  S['as-mlym'] = ['as-mlym-1', 'as-mlym-3', 'in-dir-ml-2', 'in-dir-ml-1', 'as-mlym-2'];
  view('as-mlym-3', [3264, 2448], [0, 0, 0.68, 0.68], null);
  add('as-knda-3', 'Kurmagiri kshetra sign board.jpg', 'Sathyanveshane', 'CC0', 'Köy yolunda tapınak levhası, tamamı Kannada.');
  S['as-knda'] = ['as-knda-2', 'as-knda-3', 'in-dir-kn-1', 'as-knda-1'];
  view('as-knda-3', [3988, 2988], [0, 0.12, 0.5, 0.5], null);
  /* posta kodu (PIN): postane tabelaları */
  add('in-pin-1', '530 Allahabad (4237086856).jpg', 'ptwo from France and India', 'CC BY 2.0', 'Allahabad, Uttar Pradesh: postane tabelası, en altta posta kodu.');
  add('in-pin-2', 'Post office,, kulasekharam, kanyakumari District.jpg', 'Sujithshivam511', 'CC BY-SA 4.0', 'Kulasekharam, Tamil Nadu: postane tabelası; ad Tamil, Devanagari ve Latin yazısıyla.');
  add('in-pin-3', 'Puvar Post Office.jpg', 'Rathfelder', 'CC BY-SA 4.0', 'Puvar, Kerala: postane tabelası; ad Malayalam, Devanagari ve Latin yazısıyla.');
  S['in-pin'] = ['in-pin-1', 'in-pin-2', 'in-pin-3'];
  add('in-delhi-1', 'অশোক রোড.jpg', 'শরদিন্দু ভট্টাচার্য্য', 'CC BY-SA 4.0', 'Yeni Delhi: Ashoka Road levhası. Yukarıdan aşağıya Hintçe, İngilizce, Pencapça, Urduca; altında «Pin Code: 110001».');
  add('in-delhi-2', 'Red cross road, street signboard, New delhi.jpg', 'Sidheeq', 'CC BY-SA 4.0', 'Yeni Delhi: Red Cross Road levhası, aynı dört yazı ve 110001.');
  S['in-delhi'] = ['in-delhi-1', 'in-delhi-2'];
  view('in-delhi-1', [4080, 3060], [0.2, 0.14, 0.7, 0.7], null);
  view('in-delhi-2', [2560, 1536], [0.17, 0.1, 0.64, 0.8], null);
  view('in-pin-1', [3008, 2000], null, [[0.71, 0.64, 0.18, 0.105, '211006: 21 ile başlar, Uttar Pradesh.']]);
  view('in-pin-2', [3072, 3072], [0, 0, 1, 0.6], [[0.65, 0.34, 0.29, 0.09, '629161: 62 ile başlar, Tamil Nadu.']]);
  view('in-pin-3', [4160, 3120], [0.1, 0.05, 0.8, 0.62], [[0.59, 0.34, 0.165, 0.08, '695 525: 69 ile başlar, Kerala.']]);

  /* ---- Rusya: cumhuriyet harfleri ve yol numaraları ---- */
  add('ru-ch-1', 'Соьлжа-ГӀалин кӀошт (4).jpg', 'Takhirgeran Umar', 'CC BY-SA 4.0', 'Grozni ilçesi sınırı, Çeçenya: üstte Rusça, ortada Çeçence, altta İngilizce.');
  add('ru-se-1', 'Æз уаржын Дзæуджыхъæу, Дзæуджыхъæу.jpg', 'Rartat', 'CC BY-SA 4.0', 'Vladikavkaz, Kuzey Osetya: köprüdeki yazıda şehrin Osetçe adı.');
  add('ru-bu-1', 'Город гуннов (указатель).jpg', 'Аркадий Зарубин', 'CC BY-SA 3.0', 'Ulan-Ude yakını, Buryatya: üstte Rusça, ortada Buryatça, altta İngilizce.');
  add('ru-ty-1', 'Кызылдың №1 божулга чери (cropped).jpg', 'Agilight', 'CC BY-SA 3.0', 'Kızıl, Tuva: doğumevi levhasının sol yarısı Rusça, sağ yarısı Tuvaca. İkisinde de cumhuriyetin adı var: Тыва.');
  add('ru-al-1', 'На озере Телецком.jpg', 'Новинская Г.А.', 'CC BY-SA 4.0', 'Teletskoye Gölü, Altay Cumhuriyeti: süslü taşın üstünde gölün Altayca adı.');
  add('ru-ka-1', 'Mägrii.jpg', 'Miikul', 'CC BY 4.0', 'Megrega, Karelya: köy girişinde beyaz levhanın altındaki sarı levhada Latin harfleriyle Karelce ad.');
  add('ru-sa-1', 'Dulluku Aartyk.jpg', 'Томская Ирина Иннокентьевна', 'CC BY-SA 4.0', 'Saha: köy girişindeki dikme, yeşil harflerle ДҮЛЛҮКҮ.');
  add('ru-cu-3', 'Приветственный знак при въезде в Новую Шемуршу.jpg', 'Ленгесов Антон', 'CC BY-SA 4.0', 'Novaya Şemurşa, Çuvaşistan: köyün adı önce Rusça, altında Çuvaşça.');
  add('ru-kl-2', 'Кибитка в Калмыкии на трассе Волгоград -Элиста, около Элисты.jpg', 'Rartat', 'CC BY-SA 3.0', 'Elista yakını, Kalmukya: iki dilli karşılama levhası, arkasında keçe çadır.');
  S['ru-ch'] = ['ru-ch-1']; S['ru-se'] = ['ru-se-1']; S['ru-bu'] = ['ru-bu-1']; S['ru-ty'] = ['ru-ty-1']; S['ru-al'] = ['ru-al-1']; S['ru-ka'] = ['ru-ka-1']; S['ru-sa'] = ['ru-sa-1'];
  S['ru-cu'].unshift('ru-cu-3'); S['ru-kl'].unshift('ru-kl-2');
  view('ru-ch-1', [4032, 3024], [0.24, 0.15, 0.5, 0.5], null);
  view('ru-se-1', [1024, 768], [0.5, 0.15, 0.36, 0.36], null);
  view('ru-bu-1', [1500, 981], [0.5, 0, 0.47, 0.54], null);
  view('ru-ty-1', [2023, 1745], [0.33, 0.03, 0.5, 0.43], null);
  view('ru-al-1', [5056, 3370], [0.28, 0.02, 0.46, 0.52], null);
  view('ru-sa-1', [6016, 4000], [0.22, 0.25, 0.6, 0.677], null);
  view('ru-ka-1', [3200, 1440], [0.25, 0.15, 0.35, 0.65], null);
  view('ru-cu-3', [3000, 4000], [0, 0.3, 1, 0.65], [[0.13, 0.595, 0.76, 0.065, '«Çӗнӗ Шӑмӑршӑ»: kuyruklu Ҫ, üstü yaylı Ӗ ve Ӑ.']]);
  view('ru-kl-2', [4000, 3000], [0.2, 0.12, 0.6, 0.5], [[0.33, 0.35, 0.3, 0.055, 'Alttaki Kalmukça satırda Җ ve Ә.']]);
  add('ru-yol-1', 'Конечная точка трассы Е18 180429.jpg', 'Grigorius m', 'CC BY-SA 4.0', 'St. Petersburg çıkışı: yeşil kutuda E18, mavi kutuda А181.');
  add('ru-yol-3', 'Yakutsk 112 km - Bolshoy Never 1052 km.jpg', 'Svetlana Ivanova', 'CC BY 3.0', 'Saha: «Лена» yolunda bir yanda Yakutsk 112, öbür yanda Bolşoy Never 1052 km.');
  add('ru-yol-4', 'Км 592 автодороги "Лена".JPG', 'Darya Gor4', 'CC BY-SA 4.0', 'Saha: «Лена» yolunun 592. kilometresi, orman içinde yeni asfalt.');
  add('ru-yol-5', 'Предварительный указатель направлений.jpg', 'Росавтодор', 'CC BY 4.0', 'Murmansk çevresi: «Кола» adının yanında kırmızı kutuda Р-21, altında yeşil kutuda E105.');
  add('ru-yol-6', 'Around Medvezhyegorsk 4.JPG', 'Visem', 'CC BY-SA 3.0', 'Medvejyegorsk, Karelya, 2013: levhada hâlâ eski numara, М18.');
  S['ru-kola'] = ['ru-yol-5']; S['ru-eski'] = ['ru-yol-6']; S['ru-skand'] = ['ru-yol-1']; S['ru-lena'] = ['ru-yol-3', 'ru-yol-4'];
  view('ru-yol-1', [4032, 3024], [0.55, 0.14, 0.42, 0.42], null);
  view('ru-yol-3', [1024, 768], [0.25, 0.1, 0.5, 0.5], null);
  view('ru-yol-4', [2256, 1504], [0.5, 0.25, 0.5, 0.5], null);
  view('ru-yol-5', [3000, 2000], [0.5, 0.2, 0.5, 0.5], null);
  view('ru-yol-6', [4928, 3264], [0.36, 0.07, 0.36, 0.407], null);

  /* ---- Brezilya: eyalet yolu ve alan kodu ---- */
  add('br-yol-1', 'Road sign SP346.JPG', 'Marcello Borges', 'CC BY-SA 4.0', 'São Paulo: yeşil levhada beşgen içinde SP 346.');
  add('br-yol-2', 'MG-295 em Inconfidentes.jpg', 'Py4nf', 'CC BY 4.0', 'Inconfidentes, Minas Gerais: mavi levhada beşgen içinde MG 295.');
  add('br-yol-3', 'Rodovia CE 240 Km 84.JPG', 'Almanaque Lusofonista', 'CC BY 3.0 br', 'Coreaú, Ceará: kalkan biçimli kilometre levhası, CE-240 Km 84.');
  add('br-yol-4', 'BA-001 - Marco.jpg', 'Albertoleoncio', 'CC BY 4.0', 'Bahia kıyısı: küçük mavi levhada BA-001 Km 105.');
  add('br-divisa', 'Mg173 sapucaimirim sp42sbsapucai01.jpg', 'Py4nf', 'CC BY-SA 3.0', 'São Paulo ile Minas Gerais sınırı: «Divisa de Estados» levhası.');
  add('br-ddd-1', 'BORRACHARIA DO PAULINHO E ELÉTRICA - panoramio.jpg', 'Jair Seibert', 'CC BY-SA 3.0', 'Rio Grande do Sul’un kuzeyi: oto elektrikçisinin tabelası, köşede (54) ile başlayan numara.');
  S['br-sp'] = ['br-yol-1']; S['br-mg'] = ['br-yol-2']; S['br-ce'] = ['br-yol-3']; S['br-ba'] = ['br-yol-4']; S['br-sinir'] = ['br-divisa']; S['br-ddd'] = ['br-ddd-1'];
  view('br-yol-1', [2592, 1944], [0.22, 0.22, 0.68, 0.6], null);
  view('br-yol-2', [4096, 3072], [0.5, 0.1, 0.5, 0.62], null);
  view('br-yol-3', [4320, 3240], [0.35, 0.12, 0.6, 0.6], null);
  view('br-yol-4', [2944, 1697], [0.38, 0.34, 0.24, 0.312], null);
  view('br-divisa', [2048, 1536], [0.45, 0.2, 0.55, 0.55], null);
  view('br-ddd-1', [1600, 1200], [0.42, 0.2, 0.44, 0.36], [[0.7, 0.33, 0.095, 0.06, '(54): Rio Grande do Sul.']]);

  add('br-amyol-1', 'Amazonas BR319c.jpg', 'Agencia CNT de Noticias', 'CC BY 2.0', 'BR-319, Manaus ile Porto Velho arası: tahta köprü, kızıl toprak yol, iki yanı orman.');
  add('br-amyol-2', 'BR-319 The road ahead.jpg', 'Ben Sutherland from Crystal Palace, London, UK', 'CC BY 2.0', 'BR-319: ormanın içinden dümdüz giden yamalı asfalt.');
  add('br-amyol-3', 'Amazonas BR-319.jpg', 'Agencia CNT de Noticias', 'CC BY 2.0', 'BR-319: yağmurdan yarılmış kızıl toprak yol.');
  S['br-amazon'] = ['br-amyol-1', 'br-amyol-2', 'br-amyol-3', 'br-amazon-1', 'br-amazon-2'];
  add('br-enx-1', 'Casa Enxaimel simbolo da arquitetura Alemã. (7902559944).jpg', 'Marinelson Almeida - Traveling through Brazil from Niteroi, Brasil', 'CC BY 2.0', 'Pomerode, Santa Catarina: tuğla duvarın içinde koyu ahşap iskelet, dik kiremit çatı.');
  add('br-enx-2', 'Casa Enxaimel Testo Alto.jpg', 'Silvio Klotz', 'CC BY-SA 4.0', 'Testo Alto, Pomerode: önü verandalı ahşap iskeletli ev.');
  add('br-enx-3', 'RenatoSoares Rota Enxaimel Pomerode SC (40181310614).jpg', 'MTur Destinos', 'Public domain', 'Pomerode, Santa Catarina: çiçekli bahçede ahşap iskeletli uzun ev.');
  S['br-enx'] = ['br-enx-1', 'br-enx-2', 'br-enx-3'];

  /* ---- Meksika: alan kodu ve yol kalkanı ---- */
  add('mx-lada-1', 'Puerto Vallarta, Jalisco (February 2023) - 001.jpg', 'Another Believer', 'CC BY-SA 4.0', 'Puerto Vallarta, Jalisco: taco dükkânının tabelasında 322 ile başlayan numara.');
  add('mx-lada-2', 'Estetica Unisex “Sosa” - Mérida, Yucatán.jpg', 'eileenmak', 'CC BY 4.0', 'Mérida, Yucatán: kuaförün duvarında bitişik yazılmış 999 numarası.');
  add('mx-lada-3', 'La Ley 7722 No Se Toca - QR June 2024.jpg', 'edenpictures', 'CC BY 2.0', 'Tulum, Quintana Roo: pizza kuryesinin kutusunda 984 ile başlayan numara.');
  add('mx-lada-4', 'Valladolid, Yucatán - Agave Azul, el futuro de Yucatan.jpg', 'Shinya Suzuki', 'CC BY 2.0', 'Valladolid, Yucatán: agave tarlasının başında 985 ile başlayan numara.');
  S['mx-322'] = ['mx-lada-1']; S['mx-999'] = ['mx-lada-2', 'mx-lada-4']; S['mx-984'] = ['mx-lada-3'];
  view('mx-lada-1', [4032, 3024], [0.3, 0.3, 0.52, 0.55], null);
  view('mx-lada-2', [5184, 3888], [0.1, 0, 0.75, 0.75], [[0.18, 0.14, 0.2, 0.1, '999: Mérida’nın kodu.']]);
  view('mx-lada-3', [4032, 2268], [0.59, 0.47, 0.36, 0.48], null);
  view('mx-lada-4', [2592, 1728], [0.05, 0.02, 0.62, 0.62], [[0.19, 0.405, 0.335, 0.085, '985: Valladolid’in kodu.']]);
  add('mx-yol-1', 'Mexican Fed 15 Guide Sign.jpg', 'Elnogalense', 'CC BY-SA 4.0', 'Nayarit: 15 numaralı federal yol; alttaki 15 D aynı yönün ücretli otoyolu.');
  add('mx-yol-2', 'Mexican overhead guide sign to El Puertecito.jpg', 'Too Classy for This World', 'CC0', 'Aguascalientes: aynı levhada bir eyalet yolu ve bir federal yol.');
  add('mx-yol-3', 'This way 👉 to Chicxulub, Yucatan, Mexico.jpg', 'Sharon Hahn Darlin', 'CC BY 2.0', 'Mérida’nın kuzeyi, Yucatán: Progreso’ya federal yol, Chicxulub’a eyalet yolu.');
  add('mx-sinir-1', 'Termina-Principia - panoramio.jpg', 'Malomalverde', 'CC BY-SA 3.0', 'Eyalet sınırı: Guerrero biter, Oaxaca başlar.');
  S['mx-fed'] = ['mx-yol-1']; S['mx-ags'] = ['mx-yol-2']; S['mx-yuc'] = ['mx-yol-3']; S['mx-sinir'] = ['mx-sinir-1'];
  view('mx-yol-2', [2268, 4032], [0.1, 0.07, 0.9, 0.28], [[0.195, 0.225, 0.13, 0.09, 'AGS 152: Aguascalientes eyalet yolu.'], [0.685, 0.138, 0.15, 0.09, 'MÉXICO 25: federal yol.']]);
  view('mx-yol-3', [2551, 1777], [0.57, 0.1, 0.27, 0.29], [[0.783, 0.242, 0.033, 0.048, 'YUC 07: Yucatán eyalet yolu.'], [0.783, 0.196, 0.033, 0.04, 'MÉXICO 261: federal yol.']]);
  view('mx-sinir-1', [2048, 1536], [0.1, 0.2, 0.8, 0.62], null);

  /* ---- Türkiye: iki kapak daha ---- */
  add('tr-baski', 'BASKI manhole cover Marmara Island 2024.jpg', 'Furkan Akkurt', 'CC BY-SA 4.0', 'Marmara Adası, Balıkesir: kapağın ortasında BASKİ.');
  add('tr-bodrumk', 'Manhole cover in Bodrum.jpg', 'Daniel Wütschert', 'CC BY 2.0', 'Bodrum, Muğla: kapağın ortasında Bodrum Belediyesi.');
  S['tr-balikesir'] = ['tr-baski']; S['tr-mugla'] = ['tr-bodrumk'];
  view('tr-baski', [1920, 2560], [0.26, 0.27, 0.44, 0.2475], null);

  /* ---- Endonezya: yerel yazılar ve alan kodu ---- */
  add('id-jawi-1', 'Ade Irma Suryani St.JPG', 'D.W. Fisher-Freberg', 'CC BY-SA 3.0', 'Pekanbaru, Riau: sokak levhasında Latin adın altında Arap harfli satır.');
  add('id-jawi-2', 'Datuk Pesisir street sign.JPG', 'D.W. Fisher-Freberg', 'CC BY-SA 3.0', 'Siak, Riau: «Jl. Datuk Pesisir», altında Arap harfleriyle.');
  add('id-jawi-3', 'Kartini street sign.JPG', 'D.W. Fisher-Freberg', 'CC BY-SA 3.0', 'Siak, Riau: «Jl. Kartini», altında Arap harfleriyle.');
  S['id-jawi'] = ['id-jawi-1', 'id-jawi-2', 'id-jawi-3'];
  add('id-lontara-2', 'Papan Aksara Lontara dan Latin Jalan Tanah Bumbu.jpg', 'Tim WikiBanua 2.0', 'CC BY-SA 4.0', 'Tanah Bumbu, Güney Kalimantan: sokak levhasında üstte Lontara, altta Latin.');
  S['id-lontara-kal'] = ['id-lontara-2'];
  view('id-lontara-2', [4240, 2832], [0, 0.35, 0.6, 0.6], null);
  add('id-alan-1', 'Nama Instansi.jpg', 'Al Rendra', 'CC BY-SA 4.0', 'Kerinci, Jambi: resmî kurum tabelası; ortada Incung yazısı, altta telefon kodu.');
  S['id-incung'] = ['id-alan-1'];
  view('id-alan-1', [1040, 585], null, [[0.19, 0.54, 0.57, 0.12, 'Incung: çizgi gibi ince, yatık harfler. Yalnızca Kerinci’de.'], [0.51, 0.67, 0.25, 0.09, '«Telp. (0748)»: Kerinci’nin alan kodu.']]);
  add('id-alan-2', 'Plang Balai Pelestarian Nilai Budaya Sulawesi Selatan.jpg', 'Gunarta', 'CC BY-SA 4.0', 'Makassar, Güney Sulawesi: resmî kurum tabelası; ortada Lontara yazısı, altta telefon kodu.');
  S['id-0411'] = ['id-alan-2'];
  view('id-alan-2', [2382, 1588], null, [[0.28, 0.47, 0.48, 0.19, 'Lontara yazısı.'], [0.3, 0.735, 0.35, 0.09, '«(0411)»: Makassar’ın alan kodu.']]);
  add('id-hangul-1', 'State Elementary School Karya Baru.jpg', 'Bagas Hutagalung', 'CC BY 3.0', 'Baubau, Güneydoğu Sulawesi: okulun adı Endonezcenin altında bir de Kore harfleriyle.');
  S['id-hangul'] = ['id-hangul-1'];

  /* ---- Güney Kore: yol numarası, alan kodu, şehir adları ---- */
  add('kr-yol-1', 'KL-1022.jpg', 'Dittwjfsdgkvkdjg', 'CC BY-SA 4.0', 'Yangsan, Güney Gyeongsang: yol kenarındaki yeşil levhada «지방도» ve sarı kutuda 1022.');
  add('kr-yol-2', 'K-L514.jpg', 'Dittwjfsdgkvkdjg', 'CC BY-SA 3.0', 'Yeongdong, Kuzey Chungcheong: seraların önünde 514 numaralı yerel yol levhası.');
  S['kr-1022'] = ['kr-yol-1']; S['kr-514'] = ['kr-yol-2'];
  view('kr-yol-1', [6016, 4016], [0.76, 0.4, 0.24, 0.27], null);
  view('kr-yol-2', [4624, 2600], [0.5, 0.34, 0.2, 0.267], null);
  add('kr-tel-1', '20200806 165654 things places in south korea IMG 9637.jpg', 'Choi Kwang-mo', 'CC0', 'Wonju, Gangwon: nakliyecinin tabelasında (033) ile başlayan numara.');
  add('kr-tel-3', '20200806 164808 things places in south korea IMG 9617.jpg', 'Choi Kwang-mo', 'CC0', 'Wonju, Gangwon: tek satırda kodsuz telefon, 033 ile başlayan faks ve 010 ile başlayan cep.');
  S['kr-033'] = ['kr-tel-1', 'kr-tel-3'];
  view('kr-tel-1', [4032, 3024], [0.3, 0.02, 0.46, 0.46], null);
  view('kr-tel-3', [4032, 3024], [0.2, 0.12, 0.65, 0.6], [[0.29, 0.315, 0.45, 0.085, 'T. 900-7002 kodsuz yerel numara; F. 033 Gangwon; 010 cep.']]);
  add('kr-hare-1', 'Jeju - Harubang.jpg', 'J. Patrick Fischer', 'CC BY-SA 3.0', 'Jeju: deniz kenarında şapkalı, iri gözlü iki taş heykel (돌하르방).');
  add('kr-hare-2', 'Seongeup Historic Village Dol hareubang.jpg', 'Trainholic', 'CC BY-SA 4.0', 'Seongeup köyü, Jeju: bazalt duvarın önünde iki taş heykel.');
  add('kr-hare-3', 'Seongeup Folk Village 40.jpg', 'Seefooddiet', 'CC BY-SA 4.0', 'Seongeup köyü, Jeju: gözenekli volkan taşından heykel, arkasında harçsız duvar.');
  S['kr-hare'] = ['kr-hare-1', 'kr-hare-2', 'kr-hare-3'];
  add('kr-dir-2', 'Gimcheon-Sangju-Hamchang-Chungju-Mungyeong City Hall.JPG', 'hyolee2', 'CC BY-SA 3.0', 'Sangju, Kuzey Gyeongsang: 김천 Gimcheon, 상주 Sangju, 문경 Mungyeong yönleri.');
  add('kr-dir-3', 'Chungju-Mungyeong City Hall-Mungyeong Saejae IC-Mungyeong-eup.JPG', 'hyolee2', 'CC BY-SA 3.0', 'Mungyeong, Kuzey Gyeongsang: 충주 Chungju ve 문경 Mungyeong yönleri.');
  S['kr-gb'] = ['kr-dir-2', 'kr-dir-3'];
  add('kr-sinir-3', 'Bupyeong-gu, Incheon Bucheon, Gyeonggi-do border.JPG', 'hyolee2', 'CC BY-SA 3.0', 'İncheon’dan çıkış: «경기도 부천시», Gyeonggi ilinin Bucheon şehri.');
  S['kr-border'].push('kr-sinir-3');

  /* ---- Japonya: il sınırı levhaları ve il yolu işaretleri (Kanji sayfasındaki galeri) ---- */
  [
    ['hokkaido', 'Country sign of Sapporo 01.jpg', '恋し夜よ', 'CC BY-SA 4.0', '札幌市 Sapporo. Hokkaido’da belediye levhaları resimlidir: burada saat kulesi.', [3232, 2424], [0.145, 0.04, 0.76, 0.76]],
    ['aomori', 'Aomori Pref Hirakawa City Country Sign.jpg', 'Ebiebi2', 'CC BY-SA 3.0', '青森県 Aomori, altında 平川市 Hirakawa.'],
    ['iwate', 'M1033353m.jpg', 'Tokyobear', 'CC BY-SA 4.0', '41 numaralı il yolu; altıgenin altında 岩手 Iwate.', [1068, 801], [0.14, 0, 0.5, 0.56]],
    ['miyagi', 'Miyagi Pref Yamamoto Town Country Sign.jpg', 'Ebiebi2', 'CC BY-SA 3.0', '宮城県 Miyagi, altında 山元町 Yamamoto.'],
    ['yamagata', 'Yamagata Prefectural Road Route 25 (Sagae Murayama Line) at Tsukuriyama, Kahoku Town.jpg', '小石川人晃', 'CC BY-SA 4.0', '25 numaralı il yolu; altıgenin altında 山形 Yamagata.', [4928, 3280], [0.095, 0.085, 0.21, 0.236]],
    ['fukushima', 'Fukushima Pref Shinchi Town Country Sign.jpg', 'Ebiebi2', 'CC BY-SA 3.0', '福島県 Fukushima, altında 新地町 Shinchi.'],
    ['ibaraki', 'Ibaraki Pref Yuki City Country Sign.jpg', 'Ebiebi2', 'CC BY-SA 3.0', '茨城県 Ibaraki, altında 結城市 Yuki.'],
    ['tochigi', 'Tochigi Prefecture and Oyama City Country Sign.JPG', 'Ebiebi2', 'CC BY-SA 3.0', '栃木県 Tochigi, altında 小山市 Oyama.'],
    ['gunma', 'Gunma Prefecture and Oura Town Country Sign.JPG', 'Ebiebi2', 'CC BY-SA 3.0', '群馬県 Gunma, altında 邑楽町 Oura.'],
    ['saitama', 'Saitama Pref and Kasukabe City Country Sign 1.jpg', 'Ebiebi2', 'CC BY-SA 3.0', '埼玉県 Saitama, altında 春日部市 Kasukabe.'],
    ['chiba', 'Chiba Pref and Abiko City Country Sign 1.JPG', 'Ebiebi2', 'CC BY-SA 3.0', '千葉県 Chiba, altında 我孫子市 Abiko.'],
    ['tokyo', 'Tokoyo Metoro Machida City Country Sign3.JPG', 'Ebiebi2', 'CC BY-SA 4.0', '東京都 Tokyo, altında 町田市 Machida.'],
    ['kanagawa', 'Kanagawa Pref and Yamato City Country Sign 1.jpg', 'Ebiebi2', 'CC BY-SA 3.0', '神奈川県 Kanagawa, altında 大和市 Yamato.'],
    ['niigata', 'Nigata Pref. and Myoko City Country Sign.jpg', 'Ebiebi2', 'CC BY-SA 4.0', '新潟県 Niigata, altında 妙高市 Myoko.'],
    ['toyama', 'Border of Toyama Prefecture and Gifu Prefecture at Sakaigawa Dam (Sept. 22, 2008).jpg', '河川一等兵', 'Public domain', 'Baraj üstünde sınır: 富山県 Toyama; yanında komşu il 岐阜県 Gifu.', [3072, 2304], [0.52, 0.2, 0.24, 0.24]],
    ['ishikawa', 'R160 ishikawa.JPG', 'Tokatsu kokubu', 'CC BY-SA 3.0', 'Kıyı yolunda il sınırı: 石川県 Ishikawa, haritadaki Noto Yarımadası biçimiyle.', [800, 600], [0.27, 0.13, 0.32, 0.32]],
    ['fukui', 'Fukui Prefectural Road and Kyoto Prefectural Road Route 1-01.jpg', 'Gohachiyasu1214', 'CC BY-SA 4.0', '福井県 Fukui, altında おおい町 Ohi.', [5472, 3648], [0.33, 0.1, 0.24, 0.27]],
    ['yamanashi', 'Route52 shizuoka yamanashi kenkyou.jpg', 'Gdrag', 'CC BY-SA 3.0', '山梨県 Yamanashi, altında 南部町 Nanbu.', [2592, 1936], [0.21, 0.03, 0.24, 0.24]],
    ['nagano', 'Nagano Prefectural Road Route 48 (Matsumoto Azusagawayamato).jpg', 'Alpsdake', 'CC BY-SA 4.0', '48 numaralı il yolu; altıgenin altında 長野 Nagano.', [3271, 2181], [0.03, 0.05, 0.21, 0.236]],
    ['gifu', 'Gifu pref and Takayama City Country Sign 1.jpg', 'Ebiebi2', 'CC BY-SA 3.0', '岐阜県 Gifu, altında 高山市 Takayama.'],
    ['shizuoka', 'Shizuoka Pref and Fujinomiya City Country Sign 1.JPG', 'Ebiebi2', 'CC BY-SA 3.0', '静岡県 Shizuoka, altında 富士宮市 Fujinomiya.'],
    ['aichi', 'Aichi Pref r-041 Higashidosojin.JPG', 'Charidri', 'CC0', 'Kota, Aichi: üstte 岡崎 Okazaki ve 蒲郡 Gamagori yönleri, direkte 41 ve 322 numaralı il yolları.', [2048, 1536], [0.05, 0, 0.6, 0.55]],
    ['mie', 'Route 25（Iga, Mie）-01.jpg', 'Gohachiyasu1214', 'CC BY-SA 4.0', '三重県 Mie, altında 伊賀市 Iga.', [4352, 3264], [0.12, 0.12, 0.32, 0.32]],
    ['shiga', '途中越-03.jpg', 'Gohachiyasu1214', 'CC BY-SA 4.0', 'Tel örgünün arkasında 滋賀県 Shiga, yanında 大津市 Otsu.', [5472, 3648], [0.09, 0.15, 0.4, 0.45]],
    ['kyoto', 'Kyoto Pref and Yawata City Country Sign 1.jpg', 'Ebiebi2', 'CC BY-SA 4.0', '京都府 Kyoto, altında 八幡市 Yawata.'],
    ['osaka', '県境 - panoramio - familiarNS.jpg', 'familiarNS', 'CC BY 3.0', '大阪府 Osaka, altında 豊能町 Toyono.', [866, 1154], [0.24, 0.38, 0.44, 0.38]],
    ['hyogo', 'Kozako Pass-02.jpg', 'Gohachiyasu1214', 'CC BY-SA 4.0', '兵庫県 Hyogo, altında 豊岡市 Toyooka.', [4928, 3264], [0.02, 0.1, 0.27, 0.305]],
    ['nara', 'Border sign Route 25（Osaka prefecture-Nara prefecture）-02.jpg', 'Gohachiyasu1214', 'CC BY-SA 4.0', '奈良県 Nara, altında 王寺町 Oji.', [6016, 4000], [0.52, 0.08, 0.18, 0.2]],
    ['wakayama', 'TM2BH- Good bye, Wakayama!!!.jpg', 'm-louis .®', 'CC BY-SA 2.0', '和歌山県 Wakayama, altında 和歌山市 Wakayama şehri.'],
    ['tottori', 'Tottori Prefectural Road Route 25 -01.jpg', 'Phronimoi', 'Public domain', '25 numaralı il yolu; altıgenin altında 鳥取 Tottori.', [2560, 1920], [0.33, 0.2, 0.32, 0.36]],
    ['okayama', '岡山県 - panoramio.jpg', '工務店', 'CC BY 3.0', '岡山県 Okayama il sınırı.', [4000, 2672], [0.15, 0.09, 0.42, 0.47]],
    ['hiroshima', '呉市 今治市 (14501498961).jpg', 'nimame', 'CC BY 2.0', 'Köprüde sınır: solda 広島県 Hiroshima, sağda 愛媛県 Ehime.', [3648, 2736], [0, 0.28, 0.48, 0.55]],
    ['tokushima', 'Tokushima-r188.JPG', 'Shugyoso', 'CC0', '188 numaralı il yolu; altıgenin altında 徳島 Tokushima.', [1536, 2048], [0, 0, 0.56, 0.36]],
    ['kagawa', 'Kagawa pref root38.jpg', 'Aikaleido', 'CC BY-SA 4.0', '38 numaralı il yolu; altıgenin altında 香川 Kagawa.', [1416, 968], [0.36, 0, 0.46, 0.5]],
    ['kochi', 'Kōchi Prefectural Road Route 4 in front of Sukumo castle site at Sukumo city.JPG', 'Twilight2640', 'CC BY-SA 4.0', '4 numaralı il yolu; altıgenin altında 高知 Kochi.', [4608, 3456], [0, 0, 0.46, 0.48]],
    ['fukuoka', 'Saga Prefectural Road and Fukuoka Prefectural Road Route 140 Saga, Saga-Okawa, Fukuoka border.JPG', 'hyolee2', 'CC BY-SA 4.0', '福岡県 Fukuoka, altında 大川市 Okawa.', [2560, 1920], [0.4, 0.19, 0.27, 0.27]],
    ['saga', 'Prefecture limit signs in Shimoda and Higashizu.jpg', 'Peka', 'CC BY-SA 4.0', '佐賀県 Saga, altında みやき町 Miyaki.', [3000, 2000], [0.06, 0.06, 0.4, 0.5]],
    ['kumamoto', 'Oita Prefectural Road and Kumamoto Prefectural Road and Miyazaki Prefectural Road Route 8 Takachiho, Miyazaki-Takamori, Kumamoto border.JPG', 'hyolee2', 'CC BY-SA 4.0', '熊本県 Kumamoto, altında Aso ilçesi.', [1920, 2560], [0.2, 0.18, 0.66, 0.4]],
    ['oita', 'Route 57 Ubuyama, Kumamoto and Aso, Kumamoto-Taketa, Oita border.JPG', 'hyolee2', 'CC BY-SA 4.0', '大分県 Oita il sınırı.', [2027, 1612], [0.44, 0.22, 0.24, 0.226]],
    ['miyazaki', 'Route 10 Kagoshima Soo-Miyazaki Miyakonojo border.JPG', 'hyolee2', 'CC BY-SA 3.0', '宮崎県 Miyazaki, altında 都城市 Miyakonojo.', [3264, 2448], [0.24, 0.12, 0.34, 0.34]],
    ['kagoshima', 'Miyazaki Ebino-Kagoshima Yusui border.JPG', 'hyolee2', 'CC BY-SA 3.0', '鹿児島県 Kagoshima, altında 湧水町 Yusui.', [3264, 2448], [0.16, 0.28, 0.35, 0.35]],
    ['akita', 'Akitakendo317 Noshiro City.JPG', 'Ebiebi2', 'CC BY-SA 3.0', '317 numaralı il yolu; altıgenin altında 秋田 Akita.', [2816, 2112], [0, 0.09, 0.26, 0.26]],
    ['shimane', '島根県道176号掛合大東線.JPG', '（Boowytakuya）', 'CC BY-SA 3.0', '176 numaralı il yolu; altıgenin altında 島根 Shimane.', [3648, 2736], [0.08, 0, 0.34, 0.34]],
    ['yamaguchi', 'Yamaguchi shimane route12.jpg', 'みんと', 'Public domain', '12 numaralı il yolu; altıgenin altında 山口 Yamaguchi.', [1024, 768], [0.03, 0.08, 0.4, 0.4]],
    ['ehime', '愛媛県道2262.jpg', 'wazukanazikanwomitsukete', 'CC BY-SA 4.0', '226 numaralı il yolu; altıgenin altında 愛媛県 Ehime.', [4000, 3000], [0.39, 0.26, 0.36, 0.36]],
    ['nagasaki', 'Nagasaki prefectural road 11 Sasebo-Hino-Matsuura route.jpg', 'Twilight2640', 'CC BY-SA 3.0', '11 numaralı il yolu; altıgenin altında 長崎 Nagasaki.', [4000, 3000], [0.74, 0.2, 0.26, 0.26]],
    ['okinawa', '沖縄県道215号201904.jpg', 'Narutora', 'CC BY-SA 4.0', '215 numaralı il yolu, Iriomote Adası; altıgenin altında 沖縄 Okinawa.', [1447, 1056], [0.36, 0.06, 0.28, 0.29]]
  ].forEach(function (x) { var k = 'jp-il-' + x[0]; add(k, x[1], x[2], x[3], x[4]); S[k] = [k]; if (x[5]) view(k, x[5], x[6], null); });
  add('jp-tel-1', '愛知県豊橋市 唐揚げのスズヒロ 20241020 1554.jpg', '円周率３パーセント', 'CC BY-SA 4.0', 'Toyohashi, Aichi: tavukçunun tabelasında 0532 ile başlayan numara.');
  S['jp-0532'] = ['jp-tel-1'];
  view('jp-tel-1', [5472, 3648], [0.14, 0.05, 0.74, 0.62], [[0.4, 0.315, 0.31, 0.085, '0532: Toyohashi, Aichi.']]);
})(typeof window !== 'undefined' ? window : globalThis);
