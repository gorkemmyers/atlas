/* scripts-data.js — Hindistan çevresi: yazı sistemleri (alfabeler) ve hangi yerde hangi yazının görüldüğü.
   Kaynaklar: Hindistan Anayasası 8. Çizelge ve eyaletlerin resmî dil mevzuatı, Unicode betik tabloları,
   Street View’da en sık görülen tabela dili örüntüleri. Metinler Türkçe, örnek sözcükler özgün yazıda. */
(function (g) {
  'use strict';

  /* aile: karıştırılan yazılar aynı ailede toplanır (alıştırmada kapsam ve şık seçimi için) */
  var FAMS = [
    { id: 'north', label: 'Kuzey ve batı' }, { id: 'east', label: 'Doğu' }, { id: 'south', label: 'Güney' },
    { id: 'round', label: 'Sri Lanka, Myanmar' }, { id: 'hima', label: 'Tibet, Urdu, Latin' }
  ];

  /* ---------------------------------------------------------------------------------------------
     YAZILAR. cls = haritadaki renk sırası (s0…s16). conf = karıştırılanlar (en çok → en az).
     words: [özgün yazı, okunuş, Türkçesi]. yer: nerede baskın · gist: ilk bakışta ne görünür · tells: ayrıntı.
     --------------------------------------------------------------------------------------------- */
  var SCRIPTS = [
    { id: 'deva', tr: 'Devanagari', nat: 'देवनागरी', lang: 'hi', fam: 'north', cls: 0,
      yer: 'Kuzey ve orta Hindistan, Nepal', langs: 'Hintçe, Marathi, Nepalce, Konkani',
      gist: 'Harfler tek parça düz bir çizgiye asılı; dik çubukları uzun.',
      tells: ['Çizgi sözcüğün başından sonuna kesilmez, harfler dar ve köşelidir.', 'Harflerin sağında uzun dik çubuk (ा, ी) çok geçer.', 'Maharashtra’da ळ harfi ve आहे sözcüğü, Nepal’de छ ve को görülür.'],
      words: [['भारत', 'Bhārat', 'Hindistan'], ['स्वागत', 'svāgat', 'hoş geldiniz'], ['पुलिस', 'pulis', 'polis'], ['अस्पताल', 'aspatāl', 'hastane'], ['राजस्थान', 'Rājasthān', 'Rajasthan']],
      conf: ['guru', 'beng', 'gujr', 'tibt'], dig: '०१२३४५६७८९' },
    { id: 'beng', tr: 'Bengali', nat: 'বাংলা', lang: 'bn', fam: 'east', cls: 1,
      yer: 'Batı Bengal, Bangladeş', langs: 'Bengalce',
      gist: 'Üst çizgi var ama harfler eğik ve dalgalı.',
      tells: ['Hintçe yazıdan daha yumuşak ve akıcı durur.', 'Ünlü işaretleri (ে, ো) harfin soluna geçer ya da iki yanını sarar.', 'Bangladeş’te Hintçe satır yoktur ve Bengal rakamları (০১২৩) daha sık çıkar.'],
      words: [['বাংলা', 'Bānlā', 'Bengalce'], ['কলকাতা', 'Kolkātā', 'Kalküta'], ['স্বাগতম', 'swāgatam', 'hoş geldiniz'], ['ঢাকা', 'Ḍhākā', 'Dakka'], ['বাংলাদেশ', 'Bānlādesh', 'Bangladeş']],
      conf: ['asm', 'deva', 'orya', 'guru'], dig: '০১২৩৪৫৬৭৮৯' },
    { id: 'asm', tr: 'Assam', nat: 'অসমীয়া', lang: 'as', fam: 'east', cls: 2,
      yer: 'Assam', langs: 'Assamca',
      gist: 'Bengal yazısıyla aynı, iki harf dışında: ৰ ve ৱ.',
      tells: ['Bengal’de bu iki harfin yerinde র ve ব durur.', 'Eyaletin adı da ayırır: Assam’da অসম, Bengalcede আসাম yazılır.', 'Assam’ın güneyinde (Silchar) düz Bengal yazısı kullanılır; bu harfler çıkmaz.'],
      words: [['অসম', 'Oxom', 'Assam'], ['গুৱাহাটী', 'Guwāhāṭī', 'Guvahati'], ['ব্ৰহ্মপুত্ৰ', 'Brahmaputra', 'Brahmaputra Nehri'], ['স্বাগতম', 'swāgatam', 'hoş geldiniz']],
      conf: ['beng', 'orya', 'deva'], dig: '০১২৩৪৫৬৭৮৯' },
    { id: 'guru', tr: 'Gurmukhi', nat: 'ਗੁਰਮੁਖੀ', lang: 'pa', fam: 'north', cls: 3,
      yer: 'Punjab', langs: 'Pencapça',
      gist: 'Üst çizgi var; harfler kısa, bacakları kıvrık.',
      tells: ['Uzun dik çubuk yerine küçük işaretler (ਾ, ੀ, ੁ) görürsün.', 'Sih tapınaklarında ੴ simgesi bulunur.'],
      words: [['ਪੰਜਾਬ', 'Pañjāb', 'Pencap'], ['ਅੰਮ੍ਰਿਤਸਰ', 'Amritsar', 'Amritsar'], ['ਚੰਡੀਗੜ੍ਹ', 'Chaṇḍīgaṛh', 'Chandigarh'], ['ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ', 'sat srī akāl', 'Sih selamı'], ['ਜੀ ਆਇਆਂ ਨੂੰ', 'jī āiāṃ nūṃ', 'hoş geldiniz']],
      conf: ['deva', 'beng', 'gujr'], dig: '੦੧੨੩੪੫੬੭੮੯' },
    { id: 'gujr', tr: 'Gujarati', nat: 'ગુજરાતી', lang: 'gu', fam: 'north', cls: 4,
      yer: 'Gujarat', langs: 'Gujarati',
      gist: 'Hintçe yazıya benzer ama üst çizgisi yok.',
      tells: ['Harfler daha yuvarlak, altları kıvrık.', 'Mumbai’de de tabelalara karışır.'],
      words: [['ગુજરાત', 'Gujarāt', 'Gujarat'], ['અમદાવાદ', 'Amdāvād', 'Ahmedabad'], ['સુરત', 'Surat', 'Surat'], ['સ્વાગત', 'svāgat', 'hoş geldiniz']],
      conf: ['deva', 'guru', 'orya'], dig: '૦૧૨૩૪૫૬૭૮૯' },
    { id: 'orya', tr: 'Odia', nat: 'ଓଡ଼ିଆ', lang: 'or', fam: 'east', cls: 5,
      yer: 'Odisha', langs: 'Odia',
      gist: 'Üst çizgi yok; her harfin tepesinde yuvarlak bir kubbe var.',
      tells: ['Harfler yuvarlak ve kapalı.', 'Güney yazılarındaki küçük “v” işaretleri burada azdır, büyük kubbeler baskındır.'],
      words: [['ଓଡ଼ିଶା', 'Oḍiśā', 'Odisha'], ['ଭୁବନେଶ୍ୱର', 'Bhubaneswar', 'Bhubaneswar'], ['କଟକ', 'Kaṭaka', 'Cuttack'], ['ସ୍ୱାଗତ', 'svāgata', 'hoş geldiniz']],
      conf: ['beng', 'telu', 'knda', 'gujr'], dig: '୦୧୨୩୪୫୬୭୮୯' },
    { id: 'telu', tr: 'Telugu', nat: 'తెలుగు', lang: 'te', fam: 'south', cls: 6,
      yer: 'Telangana, Andhra Pradesh', langs: 'Telugu',
      gist: 'Yuvarlak gövdeler, tepelerinde küçük “v” biçimli işaretler.',
      tells: ['Karnataka yazısından daha yuvarlaktır, üst işaretleri daha sivridir.', 'Hyderabad’da yanında Arap harfli Urdu tabela da olur.'],
      words: [['తెలంగాణ', 'Telangāṇa', 'Telangana'], ['ఆంధ్రప్రదేశ్', 'Āndhra Pradeś', 'Andhra Pradesh'], ['హైదరాబాద్', 'Haidarābād', 'Haydarabad'], ['విజయవాడ', 'Vijayawāḍa', 'Vijayawada'], ['స్వాగతం', 'svāgatam', 'hoş geldiniz']],
      conf: ['knda', 'orya', 'mlym', 'taml'], dig: '౦౧౨౩౪౫౬౭౮౯' },
    { id: 'knda', tr: 'Kannada', nat: 'ಕನ್ನಡ', lang: 'kn', fam: 'south', cls: 7,
      yer: 'Karnataka', langs: 'Kannada',
      gist: 'Yuvarlak harflerin sağında kalın, kıvrık kuyruklar var.',
      tells: ['Telangana yazısının kardeşidir; üst işaretleri sivri “v” değil, yumuşak kıvrımdır.', 'Yol levhasında üstte bu yazı, altta İngilizce durur; ulusal yollarda Hintçe de eklenir.'],
      words: [['ಕರ್ನಾಟಕ', 'Karnāṭaka', 'Karnataka'], ['ಬೆಂಗಳೂರು', 'Beṅgaḷūru', 'Bengaluru'], ['ಮೈಸೂರು', 'Maisūru', 'Mysuru'], ['ಸ್ವಾಗತ', 'svāgata', 'hoş geldiniz']],
      conf: ['telu', 'mlym', 'orya', 'sinh'], dig: '೦೧೨೩೪೫೬೭೮೯' },
    { id: 'mlym', tr: 'Malayalam', nat: 'മലയാളം', lang: 'ml', fam: 'south', cls: 8,
      yer: 'Kerala', langs: 'Malayalam',
      gist: 'Halka halka ilmekler; tek harfte birden çok döngü olur.',
      tells: ['Üst çizgi yok, harfler çok yuvarlak; ഠ gibi tam daireler de var.', 'Sri Lanka yazısına benzer ama halkaları daha büyük ve daha çok.'],
      words: [['കേരളം', 'Kēraḷaṃ', 'Kerala'], ['തിരുവനന്തപുരം', 'Tiruvananthapuram', 'Thiruvananthapuram'], ['കൊച്ചി', 'Koccī', 'Kochi'], ['കോഴിക്കോട്', 'Kōzhikkōṭ', 'Kozhikode'], ['സ്വാഗതം', 'svāgataṃ', 'hoş geldiniz']],
      conf: ['sinh', 'mymr', 'taml', 'knda'], dig: '൦൧൨൩൪൫൬൭൮൯' },
    { id: 'taml', tr: 'Tamil', nat: 'தமிழ்', lang: 'ta', fam: 'south', cls: 9,
      yer: 'Tamil Nadu', langs: 'Tamilce',
      gist: 'Sade, ince çizgili, açık harfler; süs ve ilmek az.',
      tells: ['Harfler çubuk ve kısa kıvrımlardan oluşur.', 'Eyalet tabelalarında çoğunlukla Hintçe satır yoktur; yalnızca bu yazı ve İngilizce yazar.', 'Sri Lanka’nın tabelalarında da ikinci yazı olarak çıkar.'],
      words: [['தமிழ்நாடு', 'Tamiḻnāṭu', 'Tamil Nadu'], ['சென்னை', 'Ceṉṉai', 'Chennai'], ['மதுரை', 'Maturai', 'Madurai'], ['வணக்கம்', 'vaṇakkam', 'merhaba'], ['கோயம்புத்தூர்', 'Kōyamputtūr', 'Coimbatore']],
      conf: ['mlym', 'sinh', 'knda', 'telu'], dig: '௦௧௨௩௪௫௬௭௮௯' },
    { id: 'sinh', tr: 'Sinhala', nat: 'සිංහල', lang: 'si', fam: 'round', cls: 10,
      yer: 'Sri Lanka', langs: 'Sinhala',
      gist: 'Dalgalı, çengelli harfler; çoğu açık bir halka gibi.',
      tells: ['Kerala yazısından daha yumuşak dalgalıdır.', 'Sri Lanka’da Tamil yazısı ve İngilizceyle yan yana yazılır.'],
      words: [['ශ්‍රී ලංකාව', 'Śrī Laṅkāva', 'Sri Lanka'], ['කොළඹ', 'Koḷamba', 'Kolombo'], ['ආයුබෝවන්', 'āyubōvan', 'merhaba'], ['මහනුවර', 'Mahanuvara', 'Kandy'], ['ගාල්ල', 'Gālla', 'Galle']],
      conf: ['mlym', 'mymr', 'knda', 'taml'], dig: '෦෧෨෩෪෫෬෭෮෯' },
    { id: 'tibt', tr: 'Tibet', nat: 'བོད་ཡིག', lang: 'bo', fam: 'hima', cls: 11,
      yer: 'Ladakh, Butan', langs: 'Tibetçe, Dzongkha, Ladakhi',
      gist: 'İnce bir üst çizgi; heceleri boşluk değil küçük bir nokta (་) ayırır.',
      tells: ['Harfler üst üste yığılır, iki üç kat olur.', 'Sikkim’de ve Arunachal’ın batısında (Tawang) manastır çevresinde de çıkar.'],
      words: [['བོད', 'Bod', 'Tibet'], ['ལ་དྭགས', 'La dwags', 'Ladakh'], ['འབྲུག', 'Druk', 'Butan'], ['ཐིམ་ཕུག', 'Thim phug', 'Thimphu'], ['བཀྲ་ཤིས་བདེ་ལེགས', 'bkra shis bde legs', 'Tashi Delek (selam)']],
      conf: ['deva', 'mymr', 'mtei'], dig: '༠༡༢༣༤༥༦༧༨༩' },
    { id: 'arab', tr: 'Urdu', nat: 'اردو', lang: 'ur', fam: 'hima', cls: 12, rtl: true,
      yer: 'Pakistan, Keşmir', langs: 'Urduca, Keşmirce, Sindhice',
      gist: 'Sağdan sola yazılır; harfler bitişik ve noktalı.',
      tells: ['Satır merdiven gibi aşağı eğilir.', 'Hyderabad’da, Lucknow’da ve Delhi’nin eski mahallelerinde de görülür.'],
      words: [['اردو', 'Urdū', 'Urduca'], ['کشمیر', 'Kashmīr', 'Keşmir'], ['پاکستان', 'Pākistān', 'Pakistan'], ['خوش آمدید', 'xush āmadīd', 'hoş geldiniz'], ['حیدرآباد', 'Haidarābād', 'Haydarabad']],
      conf: ['tibt', 'mtei', 'olck'], dig: '۰۱۲۳۴۵۶۷۸۹' },
    { id: 'olck', tr: 'Ol Chiki', nat: 'ᱚᱞ ᱪᱤᱠᱤ', lang: 'sat', fam: 'east', cls: 13,
      yer: 'Jharkhand çevresi', langs: 'Santali',
      gist: 'Daire, yarım daire ve çubuktan oluşan geometrik harfler.',
      tells: ['Hiçbir Hint yazısına benzemez.', 'Jharkhand’ın doğusunda, Odisha’nın kuzeyinde ve Batı Bengal’in batısında, başka bir yazının yanında çıkar.'],
      words: [['ᱥᱟᱱᱛᱟᱲᱤ', 'Santāṛi', 'Santali'], ['ᱡᱚᱦᱟᱨ', 'Johār', 'selam'], ['ᱚᱞ ᱪᱤᱠᱤ', 'Ol Chiki', 'Ol Chiki']],
      conf: ['mtei', 'tibt', 'mymr'], dig: '᱐᱑᱒᱓᱔᱕᱖᱗᱘᱙' },
    { id: 'mtei', tr: 'Meetei Mayek', nat: 'ꯃꯤꯇꯩ ꯃꯌꯦꯛ', lang: 'mni', fam: 'east', cls: 14,
      yer: 'Manipur', langs: 'Meitei',
      gist: 'Kanca, çubuk ve küçük halkalardan oluşan köşeli harfler; üst çizgi yok.',
      tells: ['Manipur dışında neredeyse hiç görülmez.', 'Eski tabelalarda yerinde Bengal yazısı olabilir.'],
      words: [['ꯃꯅꯤꯄꯨꯔ', 'Manipur', 'Manipur'], ['ꯏꯝꯐꯥꯜ', 'Imphal', 'Imphal'], ['ꯃꯤꯇꯩ', 'Meitei', 'Meitei halkı']],
      conf: ['olck', 'tibt', 'mymr'], dig: '꯰꯱꯲꯳꯴꯵꯶꯷꯸꯹' },
    { id: 'mymr', tr: 'Burmese', nat: 'မြန်မာ', lang: 'my', fam: 'round', cls: 15,
      yer: 'Myanmar', langs: 'Burmaca',
      gist: 'Harflerin çoğu tam daire ya da dairenin bir parçası.',
      tells: ['Boyları eşit durur; dalga ve çengel azdır.', 'Kerala ve Sri Lanka yazılarına benzer ama onlarda ilmek ve dalga çoktur.'],
      words: [['မြန်မာ', 'Myanma', 'Myanmar'], ['ရန်ကုန်', 'Yangon', 'Yangon'], ['မန္တလေး', 'Mandalay', 'Mandalay'], ['မင်္ဂလာပါ', 'mingalaba', 'merhaba']],
      conf: ['sinh', 'mlym', 'tibt', 'mtei'], dig: '၀၁၂၃၄၅၆၇၈၉' },
    { id: 'latn', tr: 'Latin', nat: 'Latin', lang: 'en', fam: 'hima', cls: 16, noquiz: true,
      yer: 'Nagaland, Mizoram, Meghalaya', langs: 'İngilizce, Mizo, Khasi, Garo',
      gist: 'Tabelada yalnızca Latin harfi varsa kuzeydoğudasın.',
      tells: ['Bu üç eyalette yerel diller de Latin harfiyle yazılır.', 'Arunachal Pradesh’te İngilizce resmî dildir, Hintçe de eklenir.', 'Hindistan’ın geri kalanında Latin harfi ikinci satırdır; tek başına yer göstermez.'],
      words: [['Mizoram', 'Mizoram', 'Mizoram'], ['Aizawl', 'Aizawl', 'Aizawl'], ['Shillong', 'Shillong', 'Shillong'], ['Kohima', 'Kohima', 'Kohima']],
      conf: [], dig: '0123456789' }
  ];

  /* ---------------------------------------------------------------------------------------------
     YERLER (36 eyalet/birlik bölgesi + 6 komşu). main = tabelaya HAKİM yazılar (ilki haritada renk verir);
     also = düzenli ama ikincil. Tabela notları Street View çalışmasına göredir.
     [id, ad, kısa ad, tür, merkez, main, also, dil, not, bölge]
     --------------------------------------------------------------------------------------------- */
  var ROWS = [
    ['andhra-pradesh', 'Andhra Pradesh', 'Andhra', 'state', 'Amaravati', ['telu'], ['latn', 'deva', 'arab'], 'Telugu', 'Üstte yerel yazı, altta İngilizce. Telangana ile aynı yazı; ikisini yazıdan ayıramazsın.', 'south'],
    ['arunachal-pradesh', 'Arunachal Pradesh', 'Arunachal', 'state', 'Itanagar', ['latn'], ['deva', 'tibt'], 'İngilizce (resmî), Hintçe lingua franca', 'Çoğunlukla yalnız Latin harfi. Batıda Tawang çevresinde Tibet yazısı çıkar.', 'ne'],
    ['assam', 'Assam', 'Assam', 'state', 'Dispur', ['asm'], ['beng', 'deva', 'latn'], 'Assamca', 'ৰ ve ৱ harflerini ara. Güneyde (Silchar) düz Bengal yazısı, Bodo bölgesinde Devanagari de görülür.', 'ne'],
    ['bihar', 'Bihar', 'Bihar', 'state', 'Patna', ['deva'], ['arab', 'latn'], 'Hintçe', 'Hintçe ve İngilizce. Kasabalarda Urdu tabelalar da olur.', 'north'],
    ['chhattisgarh', 'Chhattisgarh', 'Chhattisgarh', 'state', 'Raipur', ['deva'], ['latn'], 'Hintçe, Chhattisgarhi', 'Hintçe ve İngilizce.', 'central'],
    ['goa', 'Goa', 'Goa', 'state', 'Panaji', ['deva'], ['latn'], 'Konkani, Marathi', 'Hintçeyle aynı yazı, ama Latin harfli tabela çok yaygın.', 'west'],
    ['gujarat', 'Gujarat', 'Gujarat', 'state', 'Gandhinagar', ['gujr'], ['deva', 'latn'], 'Gujarati', 'Üstte yerel yazı; ulusal yollarda Hintçe ve İngilizce eklenir.', 'west'],
    ['haryana', 'Haryana', 'Haryana', 'state', 'Chandigarh', ['deva'], ['guru', 'latn'], 'Hintçe', 'Hintçe ve İngilizce. Punjab sınırına yakın yerlerde Punjab yazısı da sık.', 'north'],
    ['himachal-pradesh', 'Himachal Pradesh', 'Himachal', 'state', 'Shimla', ['deva'], ['tibt', 'guru', 'latn'], 'Hintçe', 'Hintçe ve İngilizce. Spiti ve Lahaul’da manastır tabelalarında Tibet yazısı.', 'north'],
    ['jharkhand', 'Jharkhand', 'Jharkhand', 'state', 'Ranchi', ['deva'], ['olck', 'arab', 'beng', 'latn'], 'Hintçe', 'Hintçe ve İngilizce. Doğusunda Ol Chiki ve Bengal yazısı da çıkar.', 'east'],
    ['karnataka', 'Karnataka', 'Karnataka', 'state', 'Bengaluru', ['knda'], ['latn', 'deva', 'arab'], 'Kannada', 'Üstte yerel yazı, altta İngilizce; ulusal yollarda Hintçe de var.', 'south'],
    ['kerala', 'Kerala', 'Kerala', 'state', 'Thiruvananthapuram', ['mlym'], ['latn', 'arab'], 'Malayalam', 'Yerel yazı ve İngilizce; Hintçe nadir. Camilerde Arap harfli yazı.', 'south'],
    ['madhya-pradesh', 'Madhya Pradesh', 'Madhya Pradesh', 'state', 'Bhopal', ['deva'], ['arab', 'latn'], 'Hintçe', 'Hintçe ve İngilizce. Bhopal’ın eski kentinde Urdu.', 'central'],
    ['maharashtra', 'Maharashtra', 'Maharashtra', 'state', 'Mumbai', ['deva'], ['latn', 'gujr', 'arab'], 'Marathi', 'Hintçeyle aynı yazı ama dil Marathi: आहे sözcüğünü ve ळ harfini ara. Mumbai’de Gujarat yazısı ve İngilizce de çok.', 'west'],
    ['manipur', 'Manipur', 'Manipur', 'state', 'Imphal', ['mtei'], ['beng', 'latn', 'deva'], 'Meitei', 'Yeni tabelalarda kendi yazısı, eskilerde Bengal yazısı.', 'ne'],
    ['meghalaya', 'Meghalaya', 'Meghalaya', 'state', 'Shillong', ['latn'], ['beng', 'deva'], 'İngilizce, Khasi, Garo', 'Yerel diller Latin harfiyle yazılır; tabelada başka yazı neredeyse yok.', 'ne'],
    ['mizoram', 'Mizoram', 'Mizoram', 'state', 'Aizawl', ['latn'], ['deva'], 'Mizo, İngilizce', 'Yalnız Latin harfi. Kilise tabelalarında en sık geçen ad “Presbyterian”.', 'ne'],
    ['nagaland', 'Nagaland', 'Nagaland', 'state', 'Kohima', ['latn'], ['deva'], 'İngilizce, Nagamese', 'Yalnız Latin harfi. Kilise tabelalarında en sık geçen ad “Baptist”.', 'ne'],
    ['odisha', 'Odisha', 'Odisha', 'state', 'Bhubaneswar', ['orya'], ['deva', 'latn', 'olck'], 'Odia', 'Üstte yerel yazı, altta İngilizce. Kuzeyinde Ol Chiki görülebilir.', 'east'],
    ['punjab', 'Punjab', 'Punjab', 'state', 'Chandigarh', ['guru'], ['deva', 'latn'], 'Pencapça', 'Üstte yerel yazı, altında Hintçe ve İngilizce. Sih tapınağı tabelaları.', 'north'],
    ['rajasthan', 'Rajasthan', 'Rajasthan', 'state', 'Jaipur', ['deva'], ['latn', 'arab', 'gujr'], 'Hintçe, Rajasthani', 'Hintçe ve İngilizce; çöl bölgesinde İngilizce artar.', 'north'],
    ['sikkim', 'Sikkim', 'Sikkim', 'state', 'Gangtok', ['deva', 'latn'], ['tibt'], 'Nepalce, İngilizce', 'Nepalce ve İngilizce; manastırlarda Tibet yazısı.', 'hima'],
    ['tamil-nadu', 'Tamil Nadu', 'Tamil Nadu', 'state', 'Chennai', ['taml'], ['latn'], 'Tamilce', 'Yerel yazı ve İngilizce. Eyalet tabelalarında Hintçe yok; ulusal yol levhalarına eklenmiş olabilir.', 'south'],
    ['telangana', 'Telangana', 'Telangana', 'state', 'Hyderabad', ['telu'], ['arab', 'latn', 'deva'], 'Telugu, Urdu', 'Üstte yerel yazı. Hyderabad’da Urdu da sık görülür.', 'south'],
    ['tripura', 'Tripura', 'Tripura', 'state', 'Agartala', ['beng'], ['latn'], 'Bengalce, Kokborok', 'Bengal yazısı; Hintçe neredeyse yok.', 'ne'],
    ['uttar-pradesh', 'Uttar Pradesh', 'Uttar Pradesh', 'state', 'Lucknow', ['deva'], ['arab', 'latn'], 'Hintçe, Urdu', 'Hintçe ve İngilizce; şehirlerde Urdu da var.', 'north'],
    ['uttarakhand', 'Uttarakhand', 'Uttarakhand', 'state', 'Dehradun', ['deva'], ['latn'], 'Hintçe', 'Hintçe ve İngilizce.', 'north'],
    ['west-bengal', 'West Bengal', 'W. Bengal', 'state', 'Kolkata', ['beng'], ['latn', 'deva', 'olck', 'arab'], 'Bengalce', 'Üstte Bengal yazısı, yanında Hintçe ve İngilizce. Darjeeling’de Nepalce.', 'east'],
    ['andaman-nicobar', 'Andaman ve Nicobar', 'Andaman', 'ut', 'Port Blair', ['latn'], ['deva', 'beng'], 'Hintçe, İngilizce', 'İngilizce ve Hintçe; Bengal yazısı da çıkar.', 'islands'],
    ['chandigarh', 'Chandigarh', 'Chandigarh', 'ut', 'Chandigarh', ['deva', 'latn'], ['guru'], 'İngilizce, Hintçe, Pencapça', 'Üç yazı yan yana: Latin, Hintçe ve Punjab yazısı.', 'north'],
    ['dnhdd', 'Dadra, Nagar Haveli, Daman ve Diu', 'Dadra, Daman', 'ut', 'Daman', ['gujr'], ['deva', 'latn'], 'Gujarati, Hintçe, Marathi', 'Gujarat yazısı ağırlıklı. Daman ve Diu’da Portekiz döneminden kalma Latin harfli adlar.', 'west'],
    ['delhi', 'Delhi', 'Delhi', 'ut', 'Yeni Delhi', ['deva', 'latn'], ['guru', 'arab'], 'Hintçe, İngilizce', 'Yol levhasında Hintçe ve İngilizce. Sokak adı levhalarına Punjab yazısı ve Urdu da eklenir: dört yazı bir aradaysa Delhi.', 'north'],
    ['jammu-kashmir', 'Jammu ve Keşmir', 'Keşmir', 'ut', 'Srinagar / Jammu', ['arab', 'deva'], ['latn'], 'Urdu, Keşmirce, Dogri, Hintçe', 'Srinagar vadisinde Urdu, Jammu’da Hintçeyle aynı yazı.', 'hima'],
    ['ladakh', 'Ladakh', 'Ladakh', 'ut', 'Leh', ['tibt', 'latn'], ['arab', 'deva'], 'Ladakhi, İngilizce, Urdu', 'Tibet yazısı ve İngilizce; Kargil çevresinde Urdu.', 'hima'],
    ['lakshadweep', 'Lakshadweep', 'Lakshadweep', 'ut', 'Kavaratti', ['mlym'], ['latn', 'arab'], 'Malayalam, Mahl', 'Kerala yazısı ve İngilizce.', 'islands'],
    ['puducherry', 'Puducherry', 'Puducherry', 'ut', 'Puducherry', ['taml'], ['latn', 'telu', 'mlym'], 'Tamilce, Fransızca mirası', 'Tamil yazısı, yanında İngilizce ya da Fransızca. Yanam’da Telangana, Mahé’de Kerala yazısı.', 'south'],
    ['bangladesh', 'Bangladeş', 'Bangladeş', 'nation', 'Dakka', ['beng'], ['latn', 'arab'], 'Bengalce', 'Bengal yazısı ve İngilizce, Hintçe yok. Bengal rakamları (০১২৩) yaygın.', 'nbr'],
    ['bhutan', 'Butan', 'Butan', 'nation', 'Thimphu', ['tibt'], ['latn'], 'Dzongkha, İngilizce', 'Tibet yazısı ve İngilizce. Binalar geleneksel biçimde yapılır.', 'nbr'],
    ['myanmar', 'Myanmar', 'Myanmar', 'nation', 'Naypyidaw', ['mymr'], ['latn'], 'Burmaca', 'Kendi yuvarlak yazısı, bazen yanında İngilizce.', 'nbr'],
    ['nepal', 'Nepal', 'Nepal', 'nation', 'Katmandu', ['deva'], ['latn', 'tibt'], 'Nepalce', 'Hintçeyle aynı yazı ama dil Nepalce: छ ve को görürsün. Rakamlar çoğu kez ०१२३.', 'nbr'],
    ['pakistan', 'Pakistan', 'Pakistan', 'nation', 'İslamabad', ['arab'], ['latn'], 'Urduca, Pencapça, Sindhice', 'Urdu ve İngilizce.', 'nbr'],
    ['sri-lanka', 'Sri Lanka', 'Sri Lanka', 'nation', 'Kolombo (Sri Jayawardenepura)', ['sinh', 'taml'], ['latn'], 'Sinhala, Tamilce, İngilizce', 'Üç yazı yan yana: Sinhala, Tamil ve Latin.', 'nbr']
  ];
  var PLACES = ROWS.map(function (r) {
    return { id: r[0], en: r[1], short: r[2], kind: r[3], cap: r[4], main: r[5], also: r[6], lang: r[7], note: r[8], zone: r[9] };
  });

  var ZONES = {
    north: 'Kuzey', west: 'Batı', central: 'Orta', east: 'Doğu', ne: 'Kuzeydoğu', south: 'Güney', hima: 'Himalaya', islands: 'Adalar', nbr: 'Komşu ülke'
  };

  /* ---------------------------------------------------------------------------------------------
     KARIŞANLAR: ayırt etmenin tek cümlelik yolu (anahtar: id|id, alfabetik sıra)
     --------------------------------------------------------------------------------------------- */
  var PAIRS = {
    'deva|guru': 'İkisinde de üst çizgi var. Punjab harfleri kısa ve kıvrık bacaklı; Hintçenin dik çubukları uzun.',
    'beng|deva': 'Bengal yazısı eğik ve yumuşak, Hintçe dik ve köşeli.',
    'deva|gujr': 'Gujarat yazısının üst çizgisi yok, harfleri daha yuvarlak.',
    'gujr|guru': 'Punjab yazısında üst çizgi var, Gujarat’ınkinde yok.',
    'asm|beng': 'Aynı yazı. ৰ ya da ৱ görürsen Assam; Bengal’de yerlerinde র ve ব durur.',
    'beng|orya': 'Bengal yazısında düz üst çizgi var. Odisha’da çizgi yok, her harfin tepesinde kubbe var.',
    'asm|orya': 'Assam yazısında düz üst çizgi var. Odisha’da çizgi yerine kubbeler var.',
    'knda|telu': 'Telangana yazısının tepesinde küçük “v” işaretleri, Karnataka yazısının sağında kalın kıvrık kuyruklar var.',
    'orya|telu': 'Odisha’da büyük yuvarlak kubbeler, Telangana’da küçük “v” işaretleri.',
    'knda|orya': 'Odisha’da kubbeler, Karnataka’da kalın kuyruklar öne çıkar.',
    'mlym|taml': 'Kerala yazısı bol ilmekli; Tamil yazısı sade ve ince.',
    'mlym|sinh': 'Kerala yazısında halkalar büyük ve çok; Sri Lanka yazısı dalgalı ve çengelli.',
    'mlym|mymr': 'Myanmar yazısı neredeyse yalnızca dairelerden oluşur; Kerala yazısında ilmekler birbirine dolanır.',
    'mymr|sinh': 'Myanmar yazısı daireler, Sri Lanka yazısı dalgalı çengeller.',
    'knda|mlym': 'Karnataka’da kalın kuyruklar, Kerala’da yuvarlak ilmekler.',
    'sinh|taml': 'Tamil yazısı sade ve ince; Sri Lanka yazısı yuvarlak ve dalgalı.',
    'knda|taml': 'Tamil yazısı sade, Karnataka yazısı kalın kıvrımlı.',
    'taml|telu': 'Tamil yazısı sade ve açık; Telangana yazısı yuvarlak, tepesinde “v” işaretleri var.',
    'deva|tibt': 'Hintçede çizgi sürekli ve sözcükler boşlukla ayrılır; Tibet yazısında çizgi ince, heceleri küçük noktalar ayırır.',
    'mtei|olck': 'Ol Chiki daire ve çubuklardan, Manipur yazısı kanca ve halkalardan oluşur.',
    'mtei|tibt': 'Tibet yazısında ince üst çizgi ve ayırıcı noktalar var; Manipur yazısında çizgi yok.',
    'olck|tibt': 'Ol Chiki büyük daire ve çubuklardan oluşur; Tibet yazısında ince üst çizgi ve noktalar var.',
    'mymr|tibt': 'Myanmar yazısı yuvarlak halkalı; Tibet yazısı ince çizgili ve üst üste yığılı.',
    'mtei|mymr': 'Myanmar yazısı yuvarlak daireler, Manipur yazısı köşeli kanca ve çubuklar.',
    'mymr|olck': 'Myanmar yazısı yuvarlak ve eşit boylu; Ol Chiki daire ile çubuğu karıştırır.',
    'arab|tibt': 'Urdu sağdan sola ve bitişik yazılır; Tibet yazısında ince üst çizgi ve noktalar var.',
    'arab|mtei': 'Urdu sağdan sola ve bitişik; Manipur yazısında harfler ayrı durur.',
    'arab|olck': 'Urdu sağdan sola ve bitişik; Ol Chiki ayrı ayrı geometrik şekiller.',
    'beng|guru': 'İkisinde de üst çizgi var. Bengal harfleri eğik ve dalgalı, Punjab harfleri kısa ve sade.',
    'asm|deva': 'Assam yazısı eğik ve yumuşak, Hintçe dik ve köşeli. ৰ görürsen Assam.',
    'knda|sinh': 'Karnataka’da kalın kuyruklar, Sri Lanka’da açık halkalı dalgalı harfler.',
    'mlym|telu': 'Kerala yazısı bol ilmekli; Telangana yazısının tepesinde küçük “v” işaretleri var.',
    'gujr|orya': 'Gujarat harfleri Hintçe gibi dik durur; Odisha’da her harfin tepesinde kubbe var.'
  };
  function pairKey(a, b) { return a < b ? a + '|' + b : b + '|' + a; }

  /* Alfabeler sayfasının sırası: yazıya bakınca ilk görülen şey */
  var GROUPS = [
    { t: 'Harfler bir üst çizgiye asılı', ids: ['deva', 'beng', 'asm', 'guru', 'tibt'] },
    { t: 'Üst çizgi yok, harfler yuvarlak', ids: ['telu', 'knda', 'mlym', 'taml', 'orya', 'gujr', 'sinh', 'mymr'] },
    { t: 'Bunlara benzemeyenler', ids: ['arab', 'mtei', 'olck', 'latn'] }
  ];
  /* yan yana gösterilen çiftler (Karışanlar sayfası), en çok karışandan başlayarak */
  var FEATURED = ['knda|telu', 'asm|beng', 'deva|gujr', 'deva|guru', 'beng|deva', 'mlym|taml', 'mlym|sinh', 'beng|orya', 'mymr|sinh', 'deva|tibt'];
  /* aynı yazıyı kullanan yerleri ayıran harf ve sözcükler: [yazı, tabelada aranan, başlık, açıklama, yerler] */
  var TWINS = [
    ['deva', 'आहे ळ', 'Maharashtra', 'Marathi. Bu sözcük ve harf Hintçede geçmez.', ['maharashtra']],
    ['deva', 'छ को मा', 'Nepal', 'Nepalce. Sikkim ve Darjeeling’de de görülür.', ['nepal', 'sikkim']],
    ['deva', 'है का की', 'Hintçe konuşulan eyaletler', 'Rajasthan’dan Bihar’a kadar bütün kuşak.', ['rajasthan', 'haryana', 'uttar-pradesh', 'uttarakhand', 'himachal-pradesh', 'madhya-pradesh', 'chhattisgarh', 'bihar', 'jharkhand', 'delhi']],
    ['asm', 'ৰ ৱ', 'Assam', 'Bengalcede bu iki harf yok.', ['assam']],
    ['beng', 'র ব', 'Batı Bengal, Tripura, Bangladeş', 'Hintçe satır da varsa Hindistan’dasın.', ['west-bengal', 'tripura', 'bangladesh']],
    ['beng', '০১২৩', 'Bangladeş', 'Bengal rakamları burada daha sık; Hindistan tarafında çoğunlukla 0123.', ['bangladesh']]
  ];
  /* levhadaki satır düzeni */
  var LINES = [
    { t: 'Üç satır olağan', b: 'Hindistan’da yol levhası çoğunlukla üç satırdır: eyaletin yazısı, Hintçe, İngilizce. Hintçe satıra bakıp kuzeydeyim deme; yerel yazıyı ara.' },
    { t: 'Hintçe satır yoksa', b: 'Tamil Nadu, Kerala, Tripura ya da kuzeydoğunun Latin harfli eyaletleri. Bengal yazısı varsa Bangladeş.', ids: ['tamil-nadu', 'kerala', 'tripura', 'nagaland', 'mizoram', 'meghalaya', 'bangladesh'] },
    { t: 'Yalnız Latin harfi', b: 'Nagaland, Mizoram, Meghalaya. Kilise tabelaları çoktur; “Baptist” en çok Nagaland’da, “Presbyterian” en çok Mizoram’da geçer.', ids: ['nagaland', 'mizoram', 'meghalaya'] },
    { t: 'Arap harfli ikinci yazı', b: 'Hyderabad, Lucknow, Bhopal ve Delhi’nin eski mahalleleri.', ids: ['telangana', 'uttar-pradesh', 'madhya-pradesh', 'delhi'] }
  ];

  /* Yer adı kendi yazısında: [yazı, metin, okunuş]. Yazı her zaman yerin main[0] değeridir (Bangladeş, Myanmar vb. dahil). */
  var NATIVE = {
    'andhra-pradesh': ['telu', 'ఆంధ్రప్రదేశ్', 'Āndhra Pradēś'],
    'arunachal-pradesh': ['latn', 'Arunachal Pradesh', 'Arunachal Pradesh'],
    'assam': ['asm', 'অসম', 'Oxom'],
    'bihar': ['deva', 'बिहार', 'Bihār'],
    'chhattisgarh': ['deva', 'छत्तीसगढ़', 'Chhattīsgaṛh'],
    'goa': ['deva', 'गोवा', 'Gōvā'],
    'gujarat': ['gujr', 'ગુજરાત', 'Gujarāt'],
    'haryana': ['deva', 'हरियाणा', 'Hariyāṇā'],
    'himachal-pradesh': ['deva', 'हिमाचल प्रदेश', 'Himāchal Pradēś'],
    'jharkhand': ['deva', 'झारखंड', 'Jhārkhaṇḍ'],
    'karnataka': ['knda', 'ಕರ್ನಾಟಕ', 'Karnāṭaka'],
    'kerala': ['mlym', 'കേരളം', 'Kēraḷaṃ'],
    'madhya-pradesh': ['deva', 'मध्य प्रदेश', 'Madhya Pradēś'],
    'maharashtra': ['deva', 'महाराष्ट्र', 'Mahārāṣṭra'],
    'manipur': ['mtei', 'ꯃꯅꯤꯄꯨꯔ', 'Manipur'],
    'meghalaya': ['latn', 'Meghalaya', 'Meghalaya'],
    'mizoram': ['latn', 'Mizoram', 'Mizoram'],
    'nagaland': ['latn', 'Nagaland', 'Nagaland'],
    'odisha': ['orya', 'ଓଡ଼ିଶା', 'Oḍiśā'],
    'punjab': ['guru', 'ਪੰਜਾਬ', 'Pañjāb'],
    'rajasthan': ['deva', 'राजस्थान', 'Rājasthān'],
    'sikkim': ['deva', 'सिक्किम', 'Sikkim'],
    'tamil-nadu': ['taml', 'தமிழ்நாடு', 'Tamiḻnāṭu'],
    'telangana': ['telu', 'తెలంగాణ', 'Telaṅgāṇa'],
    'tripura': ['beng', 'ত্রিপুরা', 'Tripurā'],
    'uttar-pradesh': ['deva', 'उत्तर प्रदेश', 'Uttar Pradēś'],
    'uttarakhand': ['deva', 'उत्तराखंड', 'Uttarākhaṇḍ'],
    'west-bengal': ['beng', 'পশ্চিমবঙ্গ', 'Paścimbaṅga'],
    'andaman-nicobar': ['latn', 'Andaman & Nicobar', 'Andaman & Nicobar'],
    'chandigarh': ['deva', 'चंडीगढ़', 'Chaṇḍīgaṛh'],
    'dnhdd': ['gujr', 'દમણ અને દીવ', 'Damaṇ anē Dīv'],
    'delhi': ['deva', 'दिल्ली', 'Dillī'],
    'jammu-kashmir': ['arab', 'جموں و کشمیر', 'Jammūṇ o Kashmīr'],
    'ladakh': ['tibt', 'ལ་དྭགས', 'La dwags'],
    'lakshadweep': ['mlym', 'ലക്ഷദ്വീപ്', 'Lakṣadvīp'],
    'puducherry': ['taml', 'புதுச்சேரி', 'Putuccēri'],
    'bangladesh': ['beng', 'বাংলাদেশ', 'Bānlādesh'],
    'bhutan': ['tibt', 'འབྲུག་ཡུལ', 'Druk Yul'],
    'myanmar': ['mymr', 'မြန်မာ', 'Myanma'],
    'nepal': ['deva', 'नेपाल', 'Nēpāl'],
    'pakistan': ['arab', 'پاکستان', 'Pākistān'],
    'sri-lanka': ['sinh', 'ශ්‍රී ලංකාව', 'Śrī Laṅkāva']
  };

  /* Hindistan posta kodu (PIN), altı hane: [ilk haneler, yerler]. Uzun önek önce aranır (403 Goa, 40 Maharashtra); ilk yer o önekte çoğunlukta olandır.
     Aralık 2026'da 164.912 postanelik açık dizinle (npm: india-pincode) karşılaştırıldı; üç haneli satırlar iki eyalete bölünen aralıkları ayırır (js/pages-data.js > Kaynaklar) */
  var PIN = [
    ['11', ['delhi']], ['12', ['haryana']], ['13', ['haryana']], ['14', ['punjab']], ['15', ['punjab']], ['16', ['punjab', 'chandigarh']], ['17', ['himachal-pradesh']],
    ['18', ['jammu-kashmir']], ['19', ['jammu-kashmir']], ['194', ['ladakh']],
    ['20', ['uttar-pradesh']], ['21', ['uttar-pradesh']], ['22', ['uttar-pradesh']], ['23', ['uttar-pradesh']], ['24', ['uttar-pradesh']], ['244', ['uttar-pradesh', 'uttarakhand']], ['246', ['uttarakhand', 'uttar-pradesh']], ['247', ['uttar-pradesh', 'uttarakhand']], ['248', ['uttarakhand']], ['249', ['uttarakhand']], ['26', ['uttar-pradesh']], ['262', ['uttar-pradesh', 'uttarakhand']], ['263', ['uttarakhand']], ['25', ['uttar-pradesh']], ['27', ['uttar-pradesh']], ['28', ['uttar-pradesh']],
    ['30', ['rajasthan']], ['31', ['rajasthan']], ['32', ['rajasthan']], ['33', ['rajasthan']], ['34', ['rajasthan']],
    ['36', ['gujarat']], ['362', ['gujarat', 'dnhdd']], ['37', ['gujarat']], ['38', ['gujarat']], ['39', ['gujarat']], ['396', ['gujarat', 'dnhdd']],
    ['40', ['maharashtra']], ['403', ['goa']], ['41', ['maharashtra']], ['42', ['maharashtra']], ['43', ['maharashtra']], ['44', ['maharashtra']],
    ['45', ['madhya-pradesh']], ['46', ['madhya-pradesh']], ['47', ['madhya-pradesh']], ['48', ['madhya-pradesh']], ['49', ['chhattisgarh']],
    ['50', ['telangana']], ['51', ['andhra-pradesh']], ['52', ['andhra-pradesh']], ['53', ['andhra-pradesh']],
    ['56', ['karnataka']], ['57', ['karnataka']], ['58', ['karnataka']], ['59', ['karnataka']],
    ['60', ['tamil-nadu']], ['605', ['tamil-nadu', 'puducherry']], ['609', ['tamil-nadu', 'puducherry']], ['61', ['tamil-nadu']], ['62', ['tamil-nadu']], ['63', ['tamil-nadu']], ['64', ['tamil-nadu']],
    ['67', ['kerala']], ['68', ['kerala']], ['682', ['kerala', 'lakshadweep']], ['69', ['kerala']],
    ['70', ['west-bengal']], ['71', ['west-bengal']], ['72', ['west-bengal']], ['73', ['west-bengal']], ['737', ['sikkim']], ['74', ['west-bengal']], ['744', ['andaman-nicobar']],
    ['75', ['odisha']], ['76', ['odisha']], ['77', ['odisha']], ['78', ['assam']],
    ['790', ['arunachal-pradesh']], ['791', ['arunachal-pradesh']], ['792', ['arunachal-pradesh']], ['793', ['meghalaya']], ['794', ['meghalaya']], ['795', ['manipur']], ['796', ['mizoram']], ['797', ['nagaland']], ['798', ['nagaland']], ['799', ['tripura']],
    ['80', ['bihar']], ['81', ['bihar']], ['813', ['bihar', 'jharkhand']], ['814', ['jharkhand']], ['815', ['jharkhand']], ['816', ['jharkhand']], ['818', ['jharkhand']], ['82', ['jharkhand']], ['821', ['bihar']], ['823', ['bihar']], ['824', ['bihar']], ['83', ['jharkhand']], ['84', ['bihar']], ['85', ['bihar']]
  ];
  /* Eyaletler sayfasındaki satırlar: [levhadaki haneler, başlık, açıklama] */
  var PIN_ROWS = [
    ['1', 'Kuzeybatı', '11 Delhi, 12–13 Haryana, 14–16 Punjab, 17 Himachal Pradesh, 18–19 Keşmir, 194 Ladakh.'],
    ['2', 'Uttar Pradesh, Uttarakhand', '20–28 arası Uttar Pradesh. 248, 249 ve 263 Uttarakhand; 246 ile 262 ikisinde de var.'],
    ['3', 'Rajasthan, Gujarat', '30–34 Rajasthan, 36–39 Gujarat.'],
    ['4', 'Orta Hindistan', '40–44 Maharashtra, 45–48 Madhya Pradesh, 49 Chhattisgarh. 403 Goa.'],
    ['5', 'Güney', '50 Telangana, 51–53 Andhra Pradesh, 56–59 Karnataka.'],
    ['6', 'En güney', '60–64 Tamil Nadu, 67–69 Kerala. 605 Puducherry.'],
    ['7', 'Doğu', '70–74 West Bengal, 75–77 Odisha, 78 Assam. 737 Sikkim, 744 Andaman.'],
    ['79', 'Kuzeydoğu', '790–792 Arunachal Pradesh, 793–794 Meghalaya, 795 Manipur, 796 Mizoram, 797–798 Nagaland, 799 Tripura.'],
    ['8', 'Bihar, Jharkhand', '80, 84, 85 ve 811–813 Bihar. 83, 814–818 ve 82’nin çoğu Jharkhand; 821, 823, 824 Bihar.']
  ];
  /* ilk hanenin yönü (soru ipucu; eyalet adı geçmez) */
  var PIN_DIR = { 1: 'kuzeybatı', 2: 'kuzey', 3: 'batı', 4: 'orta', 5: 'güney', 6: 'en güney', 7: 'doğu ve kuzeydoğu', 8: 'doğu, Ganj ovası' };
  /* yazı kümesinin dışındaki fotoğraf soruları: { küme, yerler, açıklama } */
  var FOTO = {
    delhi: { set: 'in-delhi', ids: ['delhi'], note: 'Hintçe, İngilizce, Pencapça ve Urduca aynı levhada: Delhi.' },
    latin: { set: 'as-latn', ids: ['nagaland', 'mizoram', 'meghalaya', 'arunachal-pradesh'], note: 'Yalnızca Latin harfi: kuzeydoğu eyaletleri.' }
  };
  /* yazılan haneler → yerler. Tam eşleşme yoksa o hanelerle başlayan bütün kodlar */
  function pinOf(digits) {
    var d = String(digits).replace(/\D/g, ''), hit = null, ids = [];
    if (!d) return ids;
    PIN.forEach(function (x) { if (d.indexOf(x[0]) === 0 && (!hit || x[0].length > hit[0].length)) hit = x; });
    if (hit && d.length >= 2 && !(d.length === 2 && d === '79')) return hit[1].slice();
    PIN.forEach(function (x) { if (x[0].indexOf(d) === 0) x[1].forEach(function (i) { if (ids.indexOf(i) < 0) ids.push(i); }); });
    return ids;
  }

  /* arama için ek yazılışlar: İngilizce kent adları ve eski adlar */
  var ALIAS = {
    'andhra-pradesh': ['Amaravati', 'Vijayawada', 'Visakhapatnam'], 'arunachal-pradesh': ['Itanagar'], 'assam': ['Dispur', 'Guwahati'], 'bihar': ['Patna'],
    'chhattisgarh': ['Raipur', 'Chattisgarh'], 'goa': ['Panaji', 'Panjim'], 'gujarat': ['Gandhinagar', 'Ahmedabad', 'Surat'], 'haryana': ['Gurgaon', 'Gurugram'],
    'himachal-pradesh': ['Shimla'], 'jharkhand': ['Ranchi'], 'karnataka': ['Bengaluru', 'Bangalore', 'Mysuru', 'Mysore'], 'kerala': ['Thiruvananthapuram', 'Trivandrum', 'Kochi', 'Cochin'],
    'madhya-pradesh': ['Bhopal', 'Indore'], 'maharashtra': ['Mumbai', 'Bombay', 'Pune'], 'manipur': ['Imphal'], 'meghalaya': ['Shillong'], 'mizoram': ['Aizawl'], 'nagaland': ['Kohima'],
    'odisha': ['Orissa', 'Bhubaneswar'], 'punjab': ['Amritsar', 'Ludhiana'], 'rajasthan': ['Jaipur', 'Jodhpur', 'Udaipur'], 'sikkim': ['Gangtok'],
    'tamil-nadu': ['Chennai', 'Madras', 'Madurai', 'Coimbatore'], 'telangana': ['Hyderabad'], 'tripura': ['Agartala'], 'uttar-pradesh': ['Lucknow', 'Varanasi', 'Agra'],
    'uttarakhand': ['Dehradun'], 'west-bengal': ['Kolkata', 'Calcutta', 'Darjeeling'], 'andaman-nicobar': ['Port Blair', 'Andaman', 'Nicobar'], 'chandigarh': [],
    'dnhdd': ['Daman', 'Diu', 'Silvassa', 'Dadra', 'Nagar Haveli'], 'delhi': ['New Delhi', 'Yeni Delhi'], 'jammu-kashmir': ['Srinagar', 'Jammu', 'Kashmir', 'Keşmir'],
    'ladakh': ['Leh', 'Kargil'], 'lakshadweep': ['Kavaratti'], 'puducherry': ['Pondicherry'], 'bangladesh': ['Dhaka', 'Bangladesh'], 'bhutan': ['Thimphu', 'Bhutan'],
    'myanmar': ['Burma', 'Naypyidaw', 'Yangon', 'Rangoon'], 'nepal': ['Kathmandu'], 'pakistan': ['Islamabad', 'Karachi', 'Lahore'], 'sri-lanka': ['Colombo', 'Ceylon', 'Kandy']
  };

  /* İngilizce yol tabelalarında geçen şehirler (Pratik: "Bu şehir nerede?") */
  var CITIES = {
    'andhra-pradesh': ['Vijayawada', 'Visakhapatnam'], 'arunachal-pradesh': ['Itanagar'], 'assam': ['Guwahati'], 'bihar': ['Patna'], 'chhattisgarh': ['Raipur'], 'goa': ['Panaji'],
    'gujarat': ['Ahmedabad', 'Surat', 'Gandhinagar'], 'haryana': ['Gurugram'], 'himachal-pradesh': ['Shimla'], 'jharkhand': ['Ranchi'], 'karnataka': ['Bengaluru', 'Mysuru'],
    'kerala': ['Thiruvananthapuram', 'Kochi'], 'madhya-pradesh': ['Bhopal', 'Indore'], 'maharashtra': ['Mumbai', 'Pune'], 'manipur': ['Imphal'], 'meghalaya': ['Shillong'], 'mizoram': ['Aizawl'],
    'nagaland': ['Kohima'], 'odisha': ['Bhubaneswar'], 'punjab': ['Amritsar', 'Ludhiana'], 'rajasthan': ['Jaipur', 'Jodhpur', 'Udaipur'], 'sikkim': ['Gangtok'],
    'tamil-nadu': ['Chennai', 'Madurai', 'Coimbatore'], 'telangana': ['Hyderabad'], 'tripura': ['Agartala'], 'uttar-pradesh': ['Lucknow', 'Varanasi', 'Agra'], 'uttarakhand': ['Dehradun'],
    'west-bengal': ['Kolkata', 'Darjeeling'], 'andaman-nicobar': ['Port Blair'], 'delhi': ['New Delhi'], 'dnhdd': ['Daman', 'Silvassa'], 'jammu-kashmir': ['Srinagar', 'Jammu'], 'ladakh': ['Leh', 'Kargil'],
    'lakshadweep': ['Kavaratti'], 'bangladesh': ['Dhaka'], 'bhutan': ['Thimphu'], 'myanmar': ['Yangon', 'Naypyidaw'], 'nepal': ['Kathmandu'], 'pakistan': ['Karachi', 'Lahore', 'Islamabad'], 'sri-lanka': ['Colombo', 'Kandy']
  };

  var byId = {}, pById = {};
  SCRIPTS.forEach(function (s, i) { s.idx = i; byId[s.id] = s; });
  PLACES.forEach(function (p) { pById[p.id] = p; });

  function norm(str) {
    return String(str).toLowerCase().replace(/ı/g, 'i').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9؀-ۿऀ-῿ꀀ-﷿]+/g, '');
  }
  function statesOf(sid, onlyMain) {
    return PLACES.filter(function (p) { return p.main.indexOf(sid) >= 0 || (!onlyMain && p.also.indexOf(sid) >= 0); }).map(function (p) { return p.id; });
  }
  function pairTell(a, b) { return PAIRS[pairKey(a, b)] || null; }

  g.AS_DATA = {
    FAMS: FAMS, SCRIPTS: SCRIPTS, PLACES: PLACES, ZONES: ZONES, PAIRS: PAIRS, GROUPS: GROUPS, FEATURED: FEATURED, TWINS: TWINS, LINES: LINES, NATIVE: NATIVE, ALIAS: ALIAS, CITIES: CITIES, PIN: PIN, PIN_ROWS: PIN_ROWS, pinOf: pinOf, PIN_DIR: PIN_DIR, FOTO: FOTO,
    sById: byId, pById: pById, norm: norm, statesOf: statesOf, pairTell: pairTell, pairKey: pairKey
  };
})(typeof window !== 'undefined' ? window : globalThis);
