/* packs/turkiye.js — Türkiye: alan kodları, yol numaraları (haritada çizgi olarak da), belediye ve su idaresi adları, bölgesel görünüm.
   Şema ve kurallar: KURALLAR.md. Bu dosya veridir: uydurma alan yok, olmayan bilgi boş kalır. */
(function (g) {
  'use strict';
  g.registerCountryPack({
    id: 'turkiye',
    name: 'Türkiye',
    code: 'TR',
    area: 'Avrupa ve Avrasya',
    tone: 'red',
    sample: '0 222',
    kunye: [['Trafik', 'Sağdan akar'], ['Yazı', 'Latin: ğ, ı, ş'], ['İnternet adresi', '.tr'], ['Telefon', '+90']],
    geoVar: 'TR_GEO',
    themeId: 'th-turkiye',
    themeCfg: {
      aria: 'Türkiye 81 il haritası',
      fit: 'Tüm Türkiye’yi göster',
      grid: { lat: [35, 43, 2], lon: [25, 46, 3], txt: [36, 42, 2], refLon: 35, refLat: 39 },
      excludeWorld: ['Turkey', 'Greece', 'Bulgaria', 'Georgia', 'Syria', 'Iraq', 'Iran', 'Armenia'],
      bg: [
        [34, 43, 'Karadeniz', 's'],
        [25.2, 38.8, 'Ege Denizi', 's'],
        [31.5, 35.4, 'Akdeniz', 's'],
        [23.2, 41.2, 'YUNANİSTAN', 'c'],
        [25.5, 42.3, 'BULGARİSTAN', 'c'],
        [43.5, 42.1, 'GÜRCİSTAN', 'c'],
        [38.5, 35.8, 'SURİYE', 'c'],
        [43.2, 36.6, 'IRAK', 'c'],
        [45.4, 38.2, 'İRAN', 'c']
      ]
    },
    srsPrefix: 'tr',
    simKmScale: 520,
    maxFitZoom: 7,
    labelSize: 8.6,
    unitLabel: 'il',
    unitLabelCap: 'İl',
    placeWord: 'ilçe',
    codeLabel: 'Alan kodu',
    phone: {
      cc: '90',
      len: 10,
      lang: 'tr',
      tag: 'Tel:',
      fmt: { "3": '0 (#) 1dd dd dd' },
      names: ['Yıldız Market', 'Can Oto Yıkama', 'Umut Kırtasiye', 'Lale Pastanesi', 'Güneş Eczanesi', 'Nar Lokantası', 'Usta Nalbur', 'Çınar Mobilya', 'Papatya Çiçekçilik', 'Kardeşler Kuruyemiş']
    },
    codePrefix: 1,
    codeModeLabel: 'Kodun ilk rakamı',
    line: 'Alan kodu, yol numarası, belediye adı',
    blurb: 'Tabeladaki alan kodu ili doğrudan verir. Kod yoksa yol numarasına, levhadaki belediye adına ve manzaraya bak.',
    regions: [
      { id: 'marmara', tr: 'Marmara', key: 'MRM', color: 0, cue: 'Kuzeybatı. Trakya’da düz ayçiçeği tarlaları, güneyinde zeytinlikler. Alan kodları 2 ile başlar.' },
      { id: 'ege', tr: 'Ege', key: 'EGE', color: 1, cue: 'Batı kıyısı ve iç Ege. Zeytinlik, pamuk, güneyinde beyaz evler. Kodlar 2 ile başlar.' },
      { id: 'akdeniz', tr: 'Akdeniz', key: 'AKD', color: 2, cue: 'Güney kıyısı. Ovalarda seralar, Çukurova’da pamuk. Antalya, Isparta ve Burdur 2, gerisi 3 ile başlar.' },
      { id: 'icanadolu', tr: 'İç Anadolu', key: 'İÇA', color: 3, cue: 'Ağaçsız düzlükler, Tuz Gölü, Kapadokya. Eskişehir 2, gerisi 3 ile başlar.' },
      { id: 'karadeniz', tr: 'Karadeniz', key: 'KRD', color: 4, cue: 'Dik yeşil yamaçlar, fındık, doğuda çay. Samsun’a kadar kodlar 3, Ordu’dan doğuya 4 ile başlar.' },
      { id: 'doguanadolu', tr: 'Doğu Anadolu', lbl: 'Doğu', key: 'DOĞ', color: 5, cue: 'Yüksek dağlar ve göller: Ağrı Dağı, Van Gölü. Kodlar 4 ile başlar.' },
      { id: 'guneydogu', tr: 'Güneydoğu Anadolu', lbl: 'Güneydoğu', key: 'GDA', color: 7, cue: 'Kurak ovalar, taş evler. Gaziantep ve Kilis 3, gerisi 4 ile başlar.' }
    ],
    units: [
      { id: '01', name: 'Adana', short: 'Adana', cap: 'Adana', reg: 'akdeniz', codes: ['322'] },
      { id: '02', name: 'Adıyaman', short: 'Adıyaman', cap: 'Adıyaman', reg: 'guneydogu', codes: ['416'] },
      { id: '03', name: 'Afyonkarahisar', short: 'Afyon', cap: 'Afyonkarahisar', reg: 'ege', codes: ['272'] },
      { id: '04', name: 'Ağrı', short: 'Ağrı', cap: 'Ağrı', reg: 'doguanadolu', codes: ['472'] },
      { id: '05', name: 'Amasya', short: 'Amasya', cap: 'Amasya', reg: 'karadeniz', codes: ['358'] },
      { id: '06', name: 'Ankara', short: 'Ankara', cap: 'Ankara', reg: 'icanadolu', codes: ['312'] },
      { id: '07', name: 'Antalya', short: 'Antalya', cap: 'Antalya', reg: 'akdeniz', codes: ['242'] },
      { id: '08', name: 'Artvin', short: 'Artvin', cap: 'Artvin', reg: 'karadeniz', codes: ['466'] },
      { id: '09', name: 'Aydın', short: 'Aydın', cap: 'Aydın', reg: 'ege', codes: ['256'] },
      { id: '10', name: 'Balıkesir', short: 'Balıkesir', cap: 'Balıkesir', reg: 'marmara', codes: ['266'] },
      { id: '11', name: 'Bilecik', short: 'Bilecik', cap: 'Bilecik', reg: 'marmara', codes: ['228'] },
      { id: '12', name: 'Bingöl', short: 'Bingöl', cap: 'Bingöl', reg: 'doguanadolu', codes: ['426'] },
      { id: '13', name: 'Bitlis', short: 'Bitlis', cap: 'Bitlis', reg: 'doguanadolu', codes: ['434'] },
      { id: '14', name: 'Bolu', short: 'Bolu', cap: 'Bolu', reg: 'karadeniz', codes: ['374'] },
      { id: '15', name: 'Burdur', short: 'Burdur', cap: 'Burdur', reg: 'akdeniz', codes: ['248'] },
      { id: '16', name: 'Bursa', short: 'Bursa', cap: 'Bursa', reg: 'marmara', codes: ['224'] },
      { id: '17', name: 'Çanakkale', short: 'Çanakkale', cap: 'Çanakkale', reg: 'marmara', codes: ['286'] },
      { id: '18', name: 'Çankırı', short: 'Çankırı', cap: 'Çankırı', reg: 'icanadolu', codes: ['376'] },
      { id: '19', name: 'Çorum', short: 'Çorum', cap: 'Çorum', reg: 'karadeniz', codes: ['364'] },
      { id: '20', name: 'Denizli', short: 'Denizli', cap: 'Denizli', reg: 'ege', codes: ['258'] },
      { id: '21', name: 'Diyarbakır', short: 'Diyarbakır', cap: 'Diyarbakır', reg: 'guneydogu', codes: ['412'] },
      { id: '22', name: 'Edirne', short: 'Edirne', cap: 'Edirne', reg: 'marmara', codes: ['284'] },
      { id: '23', name: 'Elazığ', short: 'Elazığ', cap: 'Elazığ', reg: 'doguanadolu', codes: ['424'] },
      { id: '24', name: 'Erzincan', short: 'Erzincan', cap: 'Erzincan', reg: 'doguanadolu', codes: ['446'] },
      { id: '25', name: 'Erzurum', short: 'Erzurum', cap: 'Erzurum', reg: 'doguanadolu', codes: ['442'] },
      { id: '26', name: 'Eskişehir', short: 'Eskişehir', cap: 'Eskişehir', reg: 'icanadolu', codes: ['222'] },
      { id: '27', name: 'Gaziantep', short: 'Gaziantep', cap: 'Gaziantep', reg: 'guneydogu', codes: ['342'] },
      { id: '28', name: 'Giresun', short: 'Giresun', cap: 'Giresun', reg: 'karadeniz', codes: ['454'] },
      { id: '29', name: 'Gümüşhane', short: 'Gümüşhane', cap: 'Gümüşhane', reg: 'karadeniz', codes: ['456'] },
      { id: '30', name: 'Hakkâri', short: 'Hakkâri', cap: 'Hakkâri', reg: 'doguanadolu', codes: ['438'] },
      { id: '31', name: 'Hatay', short: 'Hatay', cap: 'Hatay', reg: 'akdeniz', codes: ['326'] },
      { id: '32', name: 'Isparta', short: 'Isparta', cap: 'Isparta', reg: 'akdeniz', codes: ['246'] },
      { id: '33', name: 'Mersin', short: 'Mersin', cap: 'Mersin', reg: 'akdeniz', codes: ['324'] },
      { id: '34', name: 'İstanbul', short: 'İstanbul', cap: 'İstanbul', reg: 'marmara', codes: ['212', '216'] },
      { id: '35', name: 'İzmir', short: 'İzmir', cap: 'İzmir', reg: 'ege', codes: ['232'] },
      { id: '36', name: 'Kars', short: 'Kars', cap: 'Kars', reg: 'doguanadolu', codes: ['474'] },
      { id: '37', name: 'Kastamonu', short: 'Kastamonu', cap: 'Kastamonu', reg: 'karadeniz', codes: ['366'] },
      { id: '38', name: 'Kayseri', short: 'Kayseri', cap: 'Kayseri', reg: 'icanadolu', codes: ['352'] },
      { id: '39', name: 'Kırklareli', short: 'Kırklareli', cap: 'Kırklareli', reg: 'marmara', codes: ['288'] },
      { id: '40', name: 'Kırşehir', short: 'Kırşehir', cap: 'Kırşehir', reg: 'icanadolu', codes: ['386'] },
      { id: '41', name: 'Kocaeli', short: 'Kocaeli', cap: 'Kocaeli', reg: 'marmara', codes: ['262'] },
      { id: '42', name: 'Konya', short: 'Konya', cap: 'Konya', reg: 'icanadolu', codes: ['332'] },
      { id: '43', name: 'Kütahya', short: 'Kütahya', cap: 'Kütahya', reg: 'ege', codes: ['274'] },
      { id: '44', name: 'Malatya', short: 'Malatya', cap: 'Malatya', reg: 'doguanadolu', codes: ['422'] },
      { id: '45', name: 'Manisa', short: 'Manisa', cap: 'Manisa', reg: 'ege', codes: ['236'] },
      { id: '46', name: 'Kahramanmaraş', short: 'K.Maraş', cap: 'Kahramanmaraş', reg: 'akdeniz', codes: ['344'] },
      { id: '47', name: 'Mardin', short: 'Mardin', cap: 'Mardin', reg: 'guneydogu', codes: ['482'] },
      { id: '48', name: 'Muğla', short: 'Muğla', cap: 'Muğla', reg: 'ege', codes: ['252'] },
      { id: '49', name: 'Muş', short: 'Muş', cap: 'Muş', reg: 'doguanadolu', codes: ['436'] },
      { id: '50', name: 'Nevşehir', short: 'Nevşehir', cap: 'Nevşehir', reg: 'icanadolu', codes: ['384'] },
      { id: '51', name: 'Niğde', short: 'Niğde', cap: 'Niğde', reg: 'icanadolu', codes: ['388'] },
      { id: '52', name: 'Ordu', short: 'Ordu', cap: 'Ordu', reg: 'karadeniz', codes: ['452'] },
      { id: '53', name: 'Rize', short: 'Rize', cap: 'Rize', reg: 'karadeniz', codes: ['464'] },
      { id: '54', name: 'Sakarya', short: 'Sakarya', cap: 'Sakarya', reg: 'marmara', codes: ['264'] },
      { id: '55', name: 'Samsun', short: 'Samsun', cap: 'Samsun', reg: 'karadeniz', codes: ['362'] },
      { id: '56', name: 'Siirt', short: 'Siirt', cap: 'Siirt', reg: 'guneydogu', codes: ['484'] },
      { id: '57', name: 'Sinop', short: 'Sinop', cap: 'Sinop', reg: 'karadeniz', codes: ['368'] },
      { id: '58', name: 'Sivas', short: 'Sivas', cap: 'Sivas', reg: 'icanadolu', codes: ['346'] },
      { id: '59', name: 'Tekirdağ', short: 'Tekirdağ', cap: 'Tekirdağ', reg: 'marmara', codes: ['282'] },
      { id: '60', name: 'Tokat', short: 'Tokat', cap: 'Tokat', reg: 'karadeniz', codes: ['356'] },
      { id: '61', name: 'Trabzon', short: 'Trabzon', cap: 'Trabzon', reg: 'karadeniz', codes: ['462'] },
      { id: '62', name: 'Tunceli', short: 'Tunceli', cap: 'Tunceli', reg: 'doguanadolu', codes: ['428'] },
      { id: '63', name: 'Şanlıurfa', short: 'Şanlıurfa', cap: 'Şanlıurfa', reg: 'guneydogu', codes: ['414'] },
      { id: '64', name: 'Uşak', short: 'Uşak', cap: 'Uşak', reg: 'ege', codes: ['276'] },
      { id: '65', name: 'Van', short: 'Van', cap: 'Van', reg: 'doguanadolu', codes: ['432'] },
      { id: '66', name: 'Yozgat', short: 'Yozgat', cap: 'Yozgat', reg: 'icanadolu', codes: ['354'] },
      { id: '67', name: 'Zonguldak', short: 'Zonguldak', cap: 'Zonguldak', reg: 'karadeniz', codes: ['372'] },
      { id: '68', name: 'Aksaray', short: 'Aksaray', cap: 'Aksaray', reg: 'icanadolu', codes: ['382'] },
      { id: '69', name: 'Bayburt', short: 'Bayburt', cap: 'Bayburt', reg: 'karadeniz', codes: ['458'] },
      { id: '70', name: 'Karaman', short: 'Karaman', cap: 'Karaman', reg: 'icanadolu', codes: ['338'] },
      { id: '71', name: 'Kırıkkale', short: 'Kırıkkale', cap: 'Kırıkkale', reg: 'icanadolu', codes: ['318'] },
      { id: '72', name: 'Batman', short: 'Batman', cap: 'Batman', reg: 'guneydogu', codes: ['488'] },
      { id: '73', name: 'Şırnak', short: 'Şırnak', cap: 'Şırnak', reg: 'guneydogu', codes: ['486'] },
      { id: '74', name: 'Bartın', short: 'Bartın', cap: 'Bartın', reg: 'karadeniz', codes: ['378'] },
      { id: '75', name: 'Ardahan', short: 'Ardahan', cap: 'Ardahan', reg: 'doguanadolu', codes: ['478'] },
      { id: '76', name: 'Iğdır', short: 'Iğdır', cap: 'Iğdır', reg: 'doguanadolu', codes: ['476'] },
      { id: '77', name: 'Yalova', short: 'Yalova', cap: 'Yalova', reg: 'marmara', codes: ['226'] },
      { id: '78', name: 'Karabük', short: 'Karabük', cap: 'Karabük', reg: 'karadeniz', codes: ['370'] },
      { id: '79', name: 'Kilis', short: 'Kilis', cap: 'Kilis', reg: 'guneydogu', codes: ['348'] },
      { id: '80', name: 'Osmaniye', short: 'Osmaniye', cap: 'Osmaniye', reg: 'akdeniz', codes: ['328'] },
      { id: '81', name: 'Düzce', short: 'Düzce', cap: 'Düzce', reg: 'karadeniz', codes: ['380'] }
    ],
    topics: [
      {
        key: 'alan',
        sample: '0 222',
        navLabel: 'Alan kodu',
        icon: 'phone',
        drillPreset: 'code',
        mapMode: 'code',
        labelMode: 'code',
        title: 'Alan kodları',
        lead: 'Tabeladaki sabit hat numarasında 0’dan sonraki üç hane ili verir: 0 222 Eskişehir. İlk rakam ülkeyi üçe böler: 2 batı, 3 orta, 4 doğu.',
        desc: 'Numaranın başından il: 0 222, 0 212, 0 462.',
        decoder: {
          placeholder: 'Numaranın başını, ili ya da ilçeyi yaz',
          hint: 'Örnek: 222, 0 462 321 45 67, Etimesgut',
          noHit: 'Bu başlangıçla bir il kodu yok. 05 ile başlayanlar cep telefonudur.',
          entries: [
            { key: '212', label: 'İstanbul', sub: 'Avrupa yakası', keys: ['0212', 'istanbul'], ids: ['34'], main: '0 212', short: 'Avrupa yakası' },
            { key: '216', label: 'İstanbul', sub: 'Anadolu yakası', keys: ['0216', 'istanbul'], ids: ['34'], main: '0 216', short: 'Anadolu yakası' },
            { key: '222', label: 'Eskişehir', sub: '', keys: ['0222', 'eskişehir'], ids: ['26'], main: '0 222', short: 'Eskişehir' },
            { key: '224', label: 'Bursa', sub: '', keys: ['0224', 'bursa'], ids: ['16'], main: '0 224', short: 'Bursa' },
            { key: '226', label: 'Yalova', sub: '', keys: ['0226', 'yalova'], ids: ['77'], main: '0 226', short: 'Yalova' },
            { key: '228', label: 'Bilecik', sub: '', keys: ['0228', 'bilecik'], ids: ['11'], main: '0 228', short: 'Bilecik' },
            { key: '232', label: 'İzmir', sub: '', keys: ['0232', 'izmir'], ids: ['35'], main: '0 232', short: 'İzmir' },
            { key: '236', label: 'Manisa', sub: '', keys: ['0236', 'manisa'], ids: ['45'], main: '0 236', short: 'Manisa' },
            { key: '242', label: 'Antalya', sub: '', keys: ['0242', 'antalya'], ids: ['07'], main: '0 242', short: 'Antalya' },
            { key: '246', label: 'Isparta', sub: '', keys: ['0246', 'isparta'], ids: ['32'], main: '0 246', short: 'Isparta' },
            { key: '248', label: 'Burdur', sub: '', keys: ['0248', 'burdur'], ids: ['15'], main: '0 248', short: 'Burdur' },
            { key: '252', label: 'Muğla', sub: '', keys: ['0252', 'muğla'], ids: ['48'], main: '0 252', short: 'Muğla' },
            { key: '256', label: 'Aydın', sub: '', keys: ['0256', 'aydın'], ids: ['09'], main: '0 256', short: 'Aydın' },
            { key: '258', label: 'Denizli', sub: '', keys: ['0258', 'denizli'], ids: ['20'], main: '0 258', short: 'Denizli' },
            { key: '262', label: 'Kocaeli', sub: '', keys: ['0262', 'kocaeli'], ids: ['41'], main: '0 262', short: 'Kocaeli' },
            { key: '264', label: 'Sakarya', sub: '', keys: ['0264', 'sakarya'], ids: ['54'], main: '0 264', short: 'Sakarya' },
            { key: '266', label: 'Balıkesir', sub: '', keys: ['0266', 'balıkesir'], ids: ['10'], main: '0 266', short: 'Balıkesir' },
            { key: '272', label: 'Afyonkarahisar', sub: '', keys: ['0272', 'afyonkarahisar'], ids: ['03'], main: '0 272', short: 'Afyonkarahisar' },
            { key: '274', label: 'Kütahya', sub: '', keys: ['0274', 'kütahya'], ids: ['43'], main: '0 274', short: 'Kütahya' },
            { key: '276', label: 'Uşak', sub: '', keys: ['0276', 'uşak'], ids: ['64'], main: '0 276', short: 'Uşak' },
            { key: '282', label: 'Tekirdağ', sub: '', keys: ['0282', 'tekirdağ'], ids: ['59'], main: '0 282', short: 'Tekirdağ' },
            { key: '284', label: 'Edirne', sub: '', keys: ['0284', 'edirne'], ids: ['22'], main: '0 284', short: 'Edirne' },
            { key: '286', label: 'Çanakkale', sub: '', keys: ['0286', 'çanakkale'], ids: ['17'], main: '0 286', short: 'Çanakkale' },
            { key: '288', label: 'Kırklareli', sub: '', keys: ['0288', 'kırklareli'], ids: ['39'], main: '0 288', short: 'Kırklareli' },
            { key: '312', label: 'Ankara', sub: '', keys: ['0312', 'ankara'], ids: ['06'], main: '0 312', short: 'Ankara' },
            { key: '318', label: 'Kırıkkale', sub: '', keys: ['0318', 'kırıkkale'], ids: ['71'], main: '0 318', short: 'Kırıkkale' },
            { key: '322', label: 'Adana', sub: '', keys: ['0322', 'adana'], ids: ['01'], main: '0 322', short: 'Adana' },
            { key: '324', label: 'Mersin', sub: '', keys: ['0324', 'mersin'], ids: ['33'], main: '0 324', short: 'Mersin' },
            { key: '326', label: 'Hatay', sub: '', keys: ['0326', 'hatay'], ids: ['31'], main: '0 326', short: 'Hatay' },
            { key: '328', label: 'Osmaniye', sub: '', keys: ['0328', 'osmaniye'], ids: ['80'], main: '0 328', short: 'Osmaniye' },
            { key: '332', label: 'Konya', sub: '', keys: ['0332', 'konya'], ids: ['42'], main: '0 332', short: 'Konya' },
            { key: '338', label: 'Karaman', sub: '', keys: ['0338', 'karaman'], ids: ['70'], main: '0 338', short: 'Karaman' },
            { key: '342', label: 'Gaziantep', sub: '', keys: ['0342', 'gaziantep'], ids: ['27'], main: '0 342', short: 'Gaziantep' },
            { key: '344', label: 'Kahramanmaraş', sub: '', keys: ['0344', 'kahramanmaraş'], ids: ['46'], main: '0 344', short: 'Kahramanmaraş' },
            { key: '346', label: 'Sivas', sub: '', keys: ['0346', 'sivas'], ids: ['58'], main: '0 346', short: 'Sivas' },
            { key: '348', label: 'Kilis', sub: '', keys: ['0348', 'kilis'], ids: ['79'], main: '0 348', short: 'Kilis' },
            { key: '352', label: 'Kayseri', sub: '', keys: ['0352', 'kayseri'], ids: ['38'], main: '0 352', short: 'Kayseri' },
            { key: '354', label: 'Yozgat', sub: '', keys: ['0354', 'yozgat'], ids: ['66'], main: '0 354', short: 'Yozgat' },
            { key: '356', label: 'Tokat', sub: '', keys: ['0356', 'tokat'], ids: ['60'], main: '0 356', short: 'Tokat' },
            { key: '358', label: 'Amasya', sub: '', keys: ['0358', 'amasya'], ids: ['05'], main: '0 358', short: 'Amasya' },
            { key: '362', label: 'Samsun', sub: '', keys: ['0362', 'samsun'], ids: ['55'], main: '0 362', short: 'Samsun' },
            { key: '364', label: 'Çorum', sub: '', keys: ['0364', 'çorum'], ids: ['19'], main: '0 364', short: 'Çorum' },
            { key: '366', label: 'Kastamonu', sub: '', keys: ['0366', 'kastamonu'], ids: ['37'], main: '0 366', short: 'Kastamonu' },
            { key: '368', label: 'Sinop', sub: '', keys: ['0368', 'sinop'], ids: ['57'], main: '0 368', short: 'Sinop' },
            { key: '370', label: 'Karabük', sub: '', keys: ['0370', 'karabük'], ids: ['78'], main: '0 370', short: 'Karabük' },
            { key: '372', label: 'Zonguldak', sub: '', keys: ['0372', 'zonguldak'], ids: ['67'], main: '0 372', short: 'Zonguldak' },
            { key: '374', label: 'Bolu', sub: '', keys: ['0374', 'bolu'], ids: ['14'], main: '0 374', short: 'Bolu' },
            { key: '376', label: 'Çankırı', sub: '', keys: ['0376', 'çankırı'], ids: ['18'], main: '0 376', short: 'Çankırı' },
            { key: '378', label: 'Bartın', sub: '', keys: ['0378', 'bartın'], ids: ['74'], main: '0 378', short: 'Bartın' },
            { key: '380', label: 'Düzce', sub: '', keys: ['0380', 'düzce'], ids: ['81'], main: '0 380', short: 'Düzce' },
            { key: '382', label: 'Aksaray', sub: '', keys: ['0382', 'aksaray'], ids: ['68'], main: '0 382', short: 'Aksaray' },
            { key: '384', label: 'Nevşehir', sub: '', keys: ['0384', 'nevşehir'], ids: ['50'], main: '0 384', short: 'Nevşehir' },
            { key: '386', label: 'Kırşehir', sub: '', keys: ['0386', 'kırşehir'], ids: ['40'], main: '0 386', short: 'Kırşehir' },
            { key: '388', label: 'Niğde', sub: '', keys: ['0388', 'niğde'], ids: ['51'], main: '0 388', short: 'Niğde' },
            { key: '412', label: 'Diyarbakır', sub: '', keys: ['0412', 'diyarbakır'], ids: ['21'], main: '0 412', short: 'Diyarbakır' },
            { key: '414', label: 'Şanlıurfa', sub: '', keys: ['0414', 'şanlıurfa'], ids: ['63'], main: '0 414', short: 'Şanlıurfa' },
            { key: '416', label: 'Adıyaman', sub: '', keys: ['0416', 'adıyaman'], ids: ['02'], main: '0 416', short: 'Adıyaman' },
            { key: '422', label: 'Malatya', sub: '', keys: ['0422', 'malatya'], ids: ['44'], main: '0 422', short: 'Malatya' },
            { key: '424', label: 'Elazığ', sub: '', keys: ['0424', 'elazığ'], ids: ['23'], main: '0 424', short: 'Elazığ' },
            { key: '426', label: 'Bingöl', sub: '', keys: ['0426', 'bingöl'], ids: ['12'], main: '0 426', short: 'Bingöl' },
            { key: '428', label: 'Tunceli', sub: '', keys: ['0428', 'tunceli'], ids: ['62'], main: '0 428', short: 'Tunceli' },
            { key: '432', label: 'Van', sub: '', keys: ['0432', 'van'], ids: ['65'], main: '0 432', short: 'Van' },
            { key: '434', label: 'Bitlis', sub: '', keys: ['0434', 'bitlis'], ids: ['13'], main: '0 434', short: 'Bitlis' },
            { key: '436', label: 'Muş', sub: '', keys: ['0436', 'muş'], ids: ['49'], main: '0 436', short: 'Muş' },
            { key: '438', label: 'Hakkâri', sub: '', keys: ['0438', 'hakkâri'], ids: ['30'], main: '0 438', short: 'Hakkâri' },
            { key: '442', label: 'Erzurum', sub: '', keys: ['0442', 'erzurum'], ids: ['25'], main: '0 442', short: 'Erzurum' },
            { key: '446', label: 'Erzincan', sub: '', keys: ['0446', 'erzincan'], ids: ['24'], main: '0 446', short: 'Erzincan' },
            { key: '452', label: 'Ordu', sub: '', keys: ['0452', 'ordu'], ids: ['52'], main: '0 452', short: 'Ordu' },
            { key: '454', label: 'Giresun', sub: '', keys: ['0454', 'giresun'], ids: ['28'], main: '0 454', short: 'Giresun' },
            { key: '456', label: 'Gümüşhane', sub: '', keys: ['0456', 'gümüşhane'], ids: ['29'], main: '0 456', short: 'Gümüşhane' },
            { key: '458', label: 'Bayburt', sub: '', keys: ['0458', 'bayburt'], ids: ['69'], main: '0 458', short: 'Bayburt' },
            { key: '462', label: 'Trabzon', sub: '', keys: ['0462', 'trabzon'], ids: ['61'], main: '0 462', short: 'Trabzon' },
            { key: '464', label: 'Rize', sub: '', keys: ['0464', 'rize'], ids: ['53'], main: '0 464', short: 'Rize' },
            { key: '466', label: 'Artvin', sub: '', keys: ['0466', 'artvin'], ids: ['08'], main: '0 466', short: 'Artvin' },
            { key: '472', label: 'Ağrı', sub: '', keys: ['0472', 'ağrı'], ids: ['04'], main: '0 472', short: 'Ağrı' },
            { key: '474', label: 'Kars', sub: '', keys: ['0474', 'kars'], ids: ['36'], main: '0 474', short: 'Kars' },
            { key: '476', label: 'Iğdır', sub: '', keys: ['0476', 'iğdır'], ids: ['76'], main: '0 476', short: 'Iğdır' },
            { key: '478', label: 'Ardahan', sub: '', keys: ['0478', 'ardahan'], ids: ['75'], main: '0 478', short: 'Ardahan' },
            { key: '482', label: 'Mardin', sub: '', keys: ['0482', 'mardin'], ids: ['47'], main: '0 482', short: 'Mardin' },
            { key: '484', label: 'Siirt', sub: '', keys: ['0484', 'siirt'], ids: ['56'], main: '0 484', short: 'Siirt' },
            { key: '486', label: 'Şırnak', sub: '', keys: ['0486', 'şırnak'], ids: ['73'], main: '0 486', short: 'Şırnak' },
            { key: '488', label: 'Batman', sub: '', keys: ['0488', 'batman'], ids: ['72'], main: '0 488', short: 'Batman' }
          ]
        },
        rulesTitle: 'İlk rakamın değiştiği sınırlar',
        rules: [
          {
            title: 'Yan yana ama kodu çok farklı',
            body: 'Bu çiftlerde komşuya geçince ilk rakam değişir:',
            ids: ['26', '06', '03', '42', '07', '33', '55', '52', '27', '63', '02'],
            traps: [['222 Eskişehir', '312 Ankara'], ['242 Antalya', '324 Mersin'], ['362 Samsun', '452 Ordu'], ['342 Gaziantep', '414 Şanlıurfa']]
          }
        ],
        phones: {
          head: 'MARKET',
          color: '#c9302c',
          rows: [
            { pre: '0 ', code: '232', rest: ' 123 45 67', note: 'İzmir' },
            { pre: '0 ', code: '212', rest: ' 123 45 67', note: 'İstanbul, Avrupa yakası' },
            { rest: '0 532 123 45 67', note: 'cep, yer göstermez', dim: true },
            { rest: '444 12 34', note: 'çağrı merkezi, yer göstermez', dim: true }
          ]
        },
        lists: [
          {
            title: '2 ile başlayanlar: batı',
            rows: [
              { key: '21x', cls: 'q2', title: 'İstanbul', sub: '212 Avrupa yakası, 216 Anadolu yakası. İki kodu olan tek il.', ids: ['34'] },
              { key: '22x 23x', cls: 'q2', title: 'Eskişehir, Bursa, İzmir çevresi', sub: '222 Eskişehir, 224 Bursa, 226 Yalova, 228 Bilecik, 232 İzmir, 236 Manisa.', ids: ['26', '16', '77', '11', '35', '45'] },
              { key: '24x 25x', cls: 'q2', title: 'Antalya ve Güney Ege', sub: '242 Antalya, 246 Isparta, 248 Burdur, 252 Muğla, 256 Aydın, 258 Denizli.', ids: ['07', '32', '15', '48', '09', '20'] },
              { key: '26x 27x', cls: 'q2', title: 'Doğu Marmara ve iç Ege', sub: '262 Kocaeli, 264 Sakarya, 266 Balıkesir, 272 Afyonkarahisar, 274 Kütahya, 276 Uşak.', ids: ['41', '54', '10', '03', '43', '64'] },
              { key: '28x', cls: 'q2', title: 'Trakya ve Çanakkale', sub: '282 Tekirdağ, 284 Edirne, 286 Çanakkale, 288 Kırklareli.', ids: ['59', '22', '17', '39'] }
            ]
          },
          {
            title: '3 ile başlayanlar: orta',
            rows: [
              {
                key: '31x 33x',
                cls: 'q0',
                title: 'Ankara, Çukurova, Konya',
                sub: '312 Ankara, 318 Kırıkkale, 322 Adana, 324 Mersin, 326 Hatay, 328 Osmaniye, 332 Konya, 338 Karaman.',
                ids: ['06', '71', '01', '33', '31', '80', '42', '70']
              },
              {
                key: '34x 35x',
                cls: 'q0',
                title: 'Gaziantep, Sivas, Kayseri çevresi',
                sub: '342 Gaziantep, 344 Kahramanmaraş, 346 Sivas, 348 Kilis, 352 Kayseri, 354 Yozgat, 356 Tokat, 358 Amasya.',
                ids: ['27', '46', '58', '79', '38', '66', '60', '05']
              },
              {
                key: '36x 38x',
                cls: 'q0',
                title: 'Batı ve Orta Karadeniz, Kapadokya',
                sub: '362 Samsun, 364 Çorum, 366 Kastamonu, 368 Sinop, 370 Karabük, 372 Zonguldak, 374 Bolu, 376 Çankırı, 378 Bartın, 380 Düzce, 382 Aksaray, 384 Nevşehir, 386 Kırşehir, 388 Niğde.',
                ids: ['55', '19', '37', '57', '78', '67', '14', '18', '74', '81', '68', '50', '40', '51']
              }
            ]
          },
          {
            title: '4 ile başlayanlar: doğu',
            rows: [
              {
                key: '41x 42x',
                cls: 'q1',
                title: 'Diyarbakır, Malatya, Elazığ çevresi',
                sub: '412 Diyarbakır, 414 Şanlıurfa, 416 Adıyaman, 422 Malatya, 424 Elazığ, 426 Bingöl, 428 Tunceli.',
                ids: ['21', '63', '02', '44', '23', '12', '62']
              },
              { key: '43x', cls: 'q1', title: 'Van Gölü çevresi', sub: '432 Van, 434 Bitlis, 436 Muş, 438 Hakkâri.', ids: ['65', '13', '49', '30'] },
              {
                key: '44x 47x',
                cls: 'q1',
                title: 'Erzurum, Doğu Karadeniz, Kars',
                sub: '442 Erzurum, 446 Erzincan, 452 Ordu, 454 Giresun, 456 Gümüşhane, 458 Bayburt, 462 Trabzon, 464 Rize, 466 Artvin, 472 Ağrı, 474 Kars, 476 Iğdır, 478 Ardahan.',
                ids: ['25', '24', '52', '28', '29', '69', '61', '53', '08', '04', '36', '76', '75']
              },
              { key: '48x', cls: 'q1', title: 'Mardin, Siirt çevresi', sub: '482 Mardin, 484 Siirt, 486 Şırnak, 488 Batman.', ids: ['47', '56', '73', '72'] }
            ]
          }
        ]
      },
      {
        key: 'yollar',
        sample: 'D 100',
        navLabel: 'Yollar',
        icon: 'road',
        drillPreset: 'yollar',
        mapMode: 'reg',
        labelMode: 'short',
        title: 'Yol numaraları',
        lead: 'Yön levhasında yolun numarası kutu içinde yazar. Yola dokun, geçtiği iller ve çizgisi haritada yansın.',
        desc: 'Yol numarasından il: D-100, D-400, O-4.',
        decoder: {
          placeholder: 'Yol numarası ya da şehir adı',
          hint: 'Örnek: D100, D.400, Bolu',
          noHit: 'Bu yol listede yok; yalnızca büyük yollar var.',
          entries: [
            {
              key: 'D010',
              label: 'Karadeniz kıyısı',
              sub: 'Sakarya’dan Artvin’e kıyıyı izler, sonra Ardahan ve Kars’a çıkar.',
              keys: ['D010', 'd010', 'D-010', 'D.010', 'D 010', 'D10', 'D-10', 'D.10', 'D 10', 'd-010', 'd10', 'karadeniz kıyı yolu'],
              ids: ['54', '81', '67', '74', '37', '57', '55', '52', '28', '61', '53', '08', '75', '36'],
              main: 'D-010',
              short: 'Karadeniz kıyısı'
            },
            {
              key: 'D020',
              label: 'Trakya’dan Sakarya’ya',
              sub: 'Kırklareli, Tekirdağ, İstanbul ve Kocaeli’den geçer.',
              keys: ['D020', 'd020', 'D-020', 'D.020', 'D 020', 'D20', 'D-20', 'D.20', 'D 20', 'd-020', 'd20', 'trakya–kocaeli'],
              ids: ['22', '39', '59', '34', '41', '54'],
              main: 'D-020',
              short: 'Trakya’dan Sakarya’ya'
            },
            {
              key: 'D100',
              label: 'Edirne’den Ağrı’ya',
              sub: 'İstanbul, Bolu, Çankırı, Amasya, Sivas ve Erzurum’dan geçer. Yanında E-80 yazar.',
              keys: ['D100', 'd100', 'D-100', 'D.100', 'D 100', 'd-100', 'e-80 · edirne – ağrı'],
              ids: ['22', '39', '59', '34', '41', '54', '81', '14', '78', '18', '37', '19', '05', '60', '58', '24', '25', '04'],
              main: 'D-100',
              short: 'Edirne’den Ağrı’ya'
            },
            {
              key: 'D200',
              label: 'Çanakkale’den Erzincan’a',
              sub: 'Bursa, Eskişehir, Ankara ve Sivas’tan geçer.',
              keys: ['D200', 'd200', 'D-200', 'D.200', 'D 200', 'd-200', 'çanakkale – erzincan'],
              ids: ['17', '10', '16', '11', '26', '06', '71', '66', '58', '24'],
              main: 'D-200',
              short: 'Çanakkale’den Erzincan’a'
            },
            {
              key: 'D300',
              label: 'İzmir’den Van’a',
              sub: 'Uşak, Konya, Kayseri, Malatya ve Muş’tan geçer.',
              keys: ['D300', 'd300', 'D-300', 'D.300', 'D 300', 'd-300', 'i̇zmir – van'],
              ids: ['35', '45', '64', '43', '03', '42', '68', '50', '38', '58', '46', '44', '23', '12', '49', '13', '65'],
              main: 'D-300',
              short: 'İzmir’den Van’a'
            },
            {
              key: 'D400',
              label: 'Akdeniz kıyısı ve güneydoğu',
              sub: 'Muğla’dan Hakkâri’ye; Antalya, Mersin, Adana, Gaziantep ve Mardin’den geçer.',
              keys: ['D400', 'd400', 'D-400', 'D.400', 'D 400', 'd-400', 'akdeniz kıyı yolu'],
              ids: ['48', '07', '33', '01', '80', '27', '63', '47', '73', '30'],
              main: 'D-400',
              short: 'Akdeniz kıyısı ve güneydoğu'
            },
            {
              key: 'D750',
              label: 'Zonguldak’tan Mersin’e',
              sub: 'Bolu, Ankara, Aksaray ve Niğde’den geçer.',
              keys: ['D750', 'd750', 'D-750', 'D.750', 'D 750', 'd-750', 'zonguldak – mersin'],
              ids: ['33', '01', '51', '42', '68', '06', '14', '67'],
              main: 'D-750',
              short: 'Zonguldak’tan Mersin’e'
            },
            {
              key: 'D850',
              label: 'Ordu’dan Kilis’e',
              sub: 'Tokat, Sivas, Malatya ve Gaziantep’ten geçer.',
              keys: ['D850', 'd850', 'D-850', 'D.850', 'D 850', 'd-850', 'ordu – kilis'],
              ids: ['79', '27', '02', '44', '58', '60', '52'],
              main: 'D-850',
              short: 'Ordu’dan Kilis’e'
            },
            {
              key: 'D950',
              label: 'Artvin’den Mardin’e',
              sub: 'Erzurum, Bingöl ve Diyarbakır’dan geçer.',
              keys: ['D950', 'd950', 'D-950', 'D.950', 'D 950', 'd-950', 'artvin – mardin'],
              ids: ['47', '21', '12', '25', '08'],
              main: 'D-950',
              short: 'Artvin’den Mardin’e'
            },
            {
              key: 'O-3',
              label: 'Edirne’den İstanbul’a',
              sub: 'Kırklareli ve Tekirdağ’dan geçer. Yanında E-80 yazar.',
              keys: ['O-3', 'o-3', 'O3', 'O 3', 'o3', 'otoyol 3', 'avrupa otoyolu'],
              ids: ['22', '39', '59', '34'],
              main: 'O-3',
              short: 'Edirne’den İstanbul’a'
            },
            {
              key: 'O-4',
              label: 'İstanbul’dan Ankara’ya',
              sub: 'Kocaeli, Sakarya, Düzce ve Bolu’dan geçer.',
              keys: ['O-4', 'o-4', 'O4', 'O 4', 'o4', 'otoyol 4', 'anadolu otoyolu'],
              ids: ['34', '41', '54', '81', '14', '06'],
              main: 'O-4',
              short: 'İstanbul’dan Ankara’ya'
            },
            {
              key: 'O-5',
              label: 'Gebze’den İzmir’e',
              sub: 'Yalova, Bursa, Balıkesir ve Manisa’dan geçer.',
              keys: ['O-5', 'o-5', 'O5', 'O 5', 'o5', 'otoyol 5', 'i̇stanbul–bursa–i̇zmir otoyolu'],
              ids: ['41', '77', '16', '10', '45', '35'],
              main: 'O-5',
              short: 'Gebze’den İzmir’e'
            },
            {
              key: 'O-6',
              label: 'Tekirdağ’dan Balıkesir’e',
              sub: 'Çanakkale’den geçer.',
              keys: ['O-6', 'o-6', 'O6', 'O 6', 'o6', 'otoyol 6', 'kınalı–tekirdağ–çanakkale–balıkesir otoyolu'],
              ids: ['59', '17', '10'],
              main: 'O-6',
              short: 'Tekirdağ’dan Balıkesir’e'
            },
            {
              key: 'O-7',
              label: 'Kuzey Marmara',
              sub: 'Sakarya, Kocaeli ve İstanbul’un kuzeyi.',
              keys: ['O-7', 'o-7', 'O7', 'O 7', 'o7', 'otoyol 7', 'kuzey marmara otoyolu'],
              ids: ['54', '41', '34'],
              main: 'O-7',
              short: 'Kuzey Marmara'
            },
            {
              key: 'O-21',
              label: 'Ankara’dan Mersin’e',
              sub: 'Aksaray, Nevşehir, Niğde ve Adana’dan geçer.',
              keys: ['O-21', 'o-21', 'O21', 'O 21', 'o21', 'otoyol 21', 'tarsus–ankara otoyolu'],
              ids: ['33', '01', '51', '50', '68', '06'],
              main: 'O-21',
              short: 'Ankara’dan Mersin’e'
            },
            {
              key: 'O-31',
              label: 'İzmir’den Denizli’ye',
              sub: 'Aydın’dan geçer.',
              keys: ['O-31', 'o-31', 'O31', 'O 31', 'o31', 'otoyol 31', 'i̇zmir–denizli–burdur–antalya otoyolu'],
              ids: ['35', '09', '20'],
              main: 'O-31',
              short: 'İzmir’den Denizli’ye'
            },
            { key: 'O-51', label: 'Adana’dan Mersin’e', sub: '', keys: ['O-51', 'o-51', 'O51', 'O 51', 'o51', 'otoyol 51', 'adana–mersin otoyolu'], ids: ['33', '01'], main: 'O-51', short: 'Adana’dan Mersin’e' },
            {
              key: 'O-52',
              label: 'Adana’dan Şanlıurfa’ya',
              sub: 'Osmaniye ve Gaziantep’ten geçer.',
              keys: ['O-52', 'o-52', 'O52', 'O 52', 'o52', 'otoyol 52', 'adana–şanlıurfa otoyolu'],
              ids: ['01', '80', '27', '63'],
              main: 'O-52',
              short: 'Adana’dan Şanlıurfa’ya'
            }
          ]
        },
        flows: [
          { title: 'Harf', body: 'D devlet yolu, mavi levhada. O otoyol, yeşil levhada turuncu kutuda. E Avrupa yolu; yanındaki D ya da O’ya bak.' },
          { title: 'İlk rakam', body: '0’dan 4’e kadar olan D yolları doğu ile batı, 5 ve üstü kuzey ile güney arasında gider.' }
        ],
        rulesTitle: 'Yan yana giden yollar',
        rules: [
          { title: 'O-4 ve D-100', body: 'İstanbul’dan Bolu’ya kadar yan yanadır. Sonra O-4 Ankara’ya iner, D-100 Karabük ve Çankırı yönüne gider.', ids: ['34', '41', '54', '81', '14', '06'] },
          { title: 'O-3 ve D-100', body: 'Edirne ile İstanbul arasında yan yanadır.', ids: ['22', '39', '59', '34'] }
        ],
        visualsTitle: 'Numara nerede yazar?',
        visuals: [{ id: 'tr-yol', title: 'Kutu içindeki numara', set: 'tr-yol', ids: ['34', '22', '39', '07'], sub: 'Yeşil levhada turuncu kutu otoyolu, mavi levhada çerçeveli kutu devlet yolunu gösterir.', quiz: false }],
        routesVar: 'TR_ROUTES',
        routesNote: 'Yol çizgileri © OpenStreetMap katkıcıları (ODbL). Sadeleştirildi; birkaç kilometre sapabilir.',
        lists: [
          {
            title: 'Doğu ile batı arasında',
            plate: 'road',
            rows: [
              { key: 'D010', title: 'Karadeniz kıyısı', sub: 'Sakarya’dan Artvin’e kıyıyı izler, sonra Ardahan ve Kars’a çıkar.', ids: ['54', '81', '67', '74', '37', '57', '55', '52', '28', '61', '53', '08', '75', '36'] },
              { key: 'D020', title: 'Trakya’dan Sakarya’ya', sub: 'Kırklareli, Tekirdağ, İstanbul ve Kocaeli’den geçer.', ids: ['22', '39', '59', '34', '41', '54'] },
              {
                key: 'D100',
                title: 'Edirne’den Ağrı’ya',
                sub: 'İstanbul, Bolu, Çankırı, Amasya, Sivas ve Erzurum’dan geçer. Yanında E-80 yazar.',
                ids: ['22', '39', '59', '34', '41', '54', '81', '14', '78', '18', '37', '19', '05', '60', '58', '24', '25', '04']
              },
              { key: 'D200', title: 'Çanakkale’den Erzincan’a', sub: 'Bursa, Eskişehir, Ankara ve Sivas’tan geçer.', ids: ['17', '10', '16', '11', '26', '06', '71', '66', '58', '24'] },
              { key: 'D300', title: 'İzmir’den Van’a', sub: 'Uşak, Konya, Kayseri, Malatya ve Muş’tan geçer.', ids: ['35', '45', '64', '43', '03', '42', '68', '50', '38', '58', '46', '44', '23', '12', '49', '13', '65'] },
              { key: 'D400', title: 'Akdeniz kıyısı ve güneydoğu', sub: 'Muğla’dan Hakkâri’ye; Antalya, Mersin, Adana, Gaziantep ve Mardin’den geçer.', ids: ['48', '07', '33', '01', '80', '27', '63', '47', '73', '30'] }
            ]
          },
          {
            title: 'Kuzey ile güney arasında',
            plate: 'road',
            rows: [
              { key: 'D750', title: 'Zonguldak’tan Mersin’e', sub: 'Bolu, Ankara, Aksaray ve Niğde’den geçer.', ids: ['33', '01', '51', '42', '68', '06', '14', '67'] },
              { key: 'D850', title: 'Ordu’dan Kilis’e', sub: 'Tokat, Sivas, Malatya ve Gaziantep’ten geçer.', ids: ['79', '27', '02', '44', '58', '60', '52'] },
              { key: 'D950', title: 'Artvin’den Mardin’e', sub: 'Erzurum, Bingöl ve Diyarbakır’dan geçer.', ids: ['47', '21', '12', '25', '08'] }
            ]
          },
          {
            title: 'Otoyollar',
            plate: 'orange',
            rows: [
              { key: 'O-3', title: 'Edirne’den İstanbul’a', sub: 'Kırklareli ve Tekirdağ’dan geçer. Yanında E-80 yazar.', ids: ['22', '39', '59', '34'] },
              { key: 'O-4', title: 'İstanbul’dan Ankara’ya', sub: 'Kocaeli, Sakarya, Düzce ve Bolu’dan geçer.', ids: ['34', '41', '54', '81', '14', '06'] },
              { key: 'O-5', title: 'Gebze’den İzmir’e', sub: 'Yalova, Bursa, Balıkesir ve Manisa’dan geçer.', ids: ['41', '77', '16', '10', '45', '35'] },
              { key: 'O-6', title: 'Tekirdağ’dan Balıkesir’e', sub: 'Çanakkale’den geçer.', ids: ['59', '17', '10'] },
              { key: 'O-7', title: 'Kuzey Marmara', sub: 'Sakarya, Kocaeli ve İstanbul’un kuzeyi.', ids: ['54', '41', '34'] },
              { key: 'O-21', title: 'Ankara’dan Mersin’e', sub: 'Aksaray, Nevşehir, Niğde ve Adana’dan geçer.', ids: ['33', '01', '51', '50', '68', '06'] },
              { key: 'O-31', title: 'İzmir’den Denizli’ye', sub: 'Aydın’dan geçer.', ids: ['35', '09', '20'] },
              { key: 'O-51', title: 'Adana’dan Mersin’e', sub: '', ids: ['33', '01'] },
              { key: 'O-52', title: 'Adana’dan Şanlıurfa’ya', sub: 'Osmaniye ve Gaziantep’ten geçer.', ids: ['01', '80', '27', '63'] }
            ]
          }
        ],
        flowsTitle: 'Numarayı okumak'
      },
      {
        key: 'belediye',
        sample: 'Kadıköy',
        base: 'doga',
        navLabel: 'Belediye adı',
        icon: 'sign',
        drillPreset: 'belediye',
        mapMode: 'reg',
        labelMode: 'short',
        title: 'Belediye adları',
        lead: 'Sokak levhasının alt satırında çoğu zaman ilçe adı yazar. Rögar kapağında su idaresinin kısaltması, çöp kovasında belediyenin adı durur.',
        desc: 'Levha, rögar kapağı ve çöp kovasındaki addan il.',
        decoder: {
          placeholder: 'Okuduğun adı ya da kısaltmayı yaz',
          hint: 'Örnek: KOSKİ, Karşıyaka, Amasra Belediyesi',
          noHit: 'Bu ad listede yok. İlçe adıysa bir haritada ara.',
          entries: [
            {
              key: 'Bordo levha, siyah şerit',
              label: 'Ankara',
              sub: 'Etimesgut Ankara’nın ilçesi.',
              keys: ['bordo levha', 'koyu kırmızı', 'siyah şerit', 'etimesgut', 'göksu', 'sokak levhası', 'ankara levha'],
              ids: ['06'],
              main: 'Göksu Mahallesi, Etimesgut',
              short: 'ilçe adı'
            },
            { key: 'İSKİ', label: 'İstanbul', sub: 'Su idaresinin kısaltması.', keys: ['iski', 'istanbul su', 'rögar'], ids: ['34'], main: 'İSKİ', short: 'rögar kapağında' },
            { key: 'Kadıköy Belediyesi', label: 'İstanbul', sub: 'Kadıköy İstanbul’un ilçesi.', keys: ['kadıköy belediyesi', 'ilçe belediyesi', 'belediyesi'], ids: ['34'], main: 'Kadıköy Belediyesi', short: 'ilçe adı' },
            { key: 'İzmir Büyükşehir / İZSU', label: 'İzmir', sub: 'Su idaresinin kısaltması.', keys: ['izsu', 'izmir büyükşehir', 'bld', 'kanal kapağı'], ids: ['35'], main: 'İZSU', short: 'rögar kapağında' },
            { key: 'KOSKİ', label: 'Konya', sub: 'Su idaresinin kısaltması.', keys: ['koski', 'konya su'], ids: ['42'], main: 'KOSKİ', short: 'rögar kapağında' },
            { key: 'İSU', label: 'Kocaeli', sub: 'Su idaresinin kısaltması.', keys: ['isu', 'kocaeli su', 'izmit', 'içmesuyu'], ids: ['41'], main: 'İSU', short: 'rögar kapağında' },
            { key: 'SASKİ', label: 'Sakarya, Samsun', sub: 'İki ilin su idaresi aynı kısaltmayı kullanır.', keys: ['saski', 'sakarya su', 'samsun su', 'adapazarı'], ids: ['54', '55'], main: 'SASKİ', short: 'rögar kapağında' },
            { key: 'ASKİ', label: 'Ankara, Adana, Aydın', sub: 'Üç ilin su idaresi aynı kısaltmayı kullanır.', keys: ['aski', 'ankara su', 'adana su', 'aydın su'], ids: ['06', '01', '09'], main: 'ASKİ', short: 'rögar kapağında' },
            { key: 'KASKİ', label: 'Kayseri, Kahramanmaraş', sub: 'İki ilin su idaresi aynı kısaltmayı kullanır.', keys: ['kaski', 'kayseri su', 'kahramanmaraş su'], ids: ['38', '46'], main: 'KASKİ', short: 'rögar kapağında' },
            { key: 'BUSKİ', label: 'Bursa', sub: 'Su idaresinin kısaltması.', keys: ['buski', 'bursa su'], ids: ['16'], main: 'BUSKİ', short: 'rögar kapağında' },
            { key: 'ASAT', label: 'Antalya', sub: 'Su idaresinin kısaltması.', keys: ['asat', 'antalya su'], ids: ['07'], main: 'ASAT', short: 'rögar kapağında' },
            { key: 'MESKİ', label: 'Mersin', sub: 'Su idaresinin kısaltması.', keys: ['meski', 'mersin su'], ids: ['33'], main: 'MESKİ', short: 'rögar kapağında' },
            { key: 'GASKİ', label: 'Gaziantep', sub: 'Su idaresinin kısaltması.', keys: ['gaski', 'gaziantep su'], ids: ['27'], main: 'GASKİ', short: 'rögar kapağında' },
            { key: 'DİSKİ', label: 'Diyarbakır', sub: 'Su idaresinin kısaltması.', keys: ['diski', 'diyarbakır su'], ids: ['21'], main: 'DİSKİ', short: 'rögar kapağında' },
            { key: 'DESKİ', label: 'Denizli', sub: 'Su idaresinin kısaltması.', keys: ['deski', 'denizli su'], ids: ['20'], main: 'DESKİ', short: 'rögar kapağında' },
            { key: 'MASKİ', label: 'Malatya, Manisa', sub: 'İki ilin su idaresi aynı kısaltmayı kullanır.', keys: ['maski', 'malatya su', 'manisa su'], ids: ['44', '45'], main: 'MASKİ', short: 'rögar kapağında' },
            { key: 'ESKİ', label: 'Eskişehir, Erzurum', sub: 'İki ilin su idaresi aynı kısaltmayı kullanır.', keys: ['eski', 'eskişehir su', 'erzurum su'], ids: ['26', '25'], main: 'ESKİ', short: 'rögar kapağında' },
            { key: 'VASKİ', label: 'Van', sub: 'Su idaresinin kısaltması.', keys: ['vaski', 'van su'], ids: ['65'], main: 'VASKİ', short: 'rögar kapağında' },
            { key: 'MARSU', label: 'Mardin', sub: 'Su idaresinin kısaltması.', keys: ['marsu', 'mardin su'], ids: ['47'], main: 'MARSU', short: 'rögar kapağında' },
            { key: 'MUSKİ', label: 'Muğla', sub: 'Su idaresinin kısaltması.', keys: ['muski', 'muğla su'], ids: ['48'], main: 'MUSKİ', short: 'rögar kapağında' },
            { key: 'OSKİ', label: 'Ordu', sub: 'Su idaresinin kısaltması.', keys: ['oski', 'ordu su'], ids: ['52'], main: 'OSKİ', short: 'rögar kapağında' },
            { key: 'ŞUSKİ', label: 'Şanlıurfa', sub: 'Su idaresinin kısaltması.', keys: ['suski', 'şanlıurfa su', 'urfa su'], ids: ['63'], main: 'ŞUSKİ', short: 'rögar kapağında' },
            { key: 'TESKİ', label: 'Tekirdağ', sub: 'Su idaresinin kısaltması.', keys: ['teski', 'tekirdağ su'], ids: ['59'], main: 'TESKİ', short: 'rögar kapağında' },
            { key: 'TİSKİ', label: 'Trabzon', sub: 'Su idaresinin kısaltması.', keys: ['tiski', 'trabzon su'], ids: ['61'], main: 'TİSKİ', short: 'rögar kapağında' },
            { key: 'HATSU', label: 'Hatay', sub: 'Su idaresinin kısaltması.', keys: ['hatsu', 'hatay su'], ids: ['31'], main: 'HATSU', short: 'rögar kapağında' },
            { key: 'BASKİ', label: 'Balıkesir', sub: 'Su idaresinin kısaltması.', keys: ['baski', 'balıkesir su', 'marmara adası'], ids: ['10'], main: 'BASKİ', short: 'rögar kapağında' },
            {
              key: 'Çöp konteyneri: belediye adı',
              label: 'Trabzon',
              sub: 'Ortahisar Trabzon’un merkez ilçesi.',
              keys: ['konteyner', 'çöp konteyneri', 'çöp konteynerı', 'ortahisar', 'ortahisar belediyesi', '444 61 44', 'belediye konteyneri', 'boyalı yazı'],
              ids: ['61'],
              main: 'Ortahisar Belediyesi',
              short: 'ilçe adı'
            },
            {
              key: 'Çöp kovası: belediye amblemi',
              label: 'Bartın',
              sub: 'Amasra Bartın’ın ilçesi.',
              keys: ['çöp kovası', 'çöp kutusu', 'kova', 'amasra', 'amasra belediyesi', 'amblem', 'belediye amblemi', 'mavi kova'],
              ids: ['74'],
              main: 'Amasra Belediyesi',
              short: 'ilçe adı'
            },
            {
              key: 'Giysi kumbarası: ilçe mührü',
              label: 'Konya',
              sub: 'Selçuklu Konya’nın ilçesi.',
              keys: ['kumbara', 'giysi kumbarası', 'selçuklu', 'selçuklu belediyesi', 'konya mührü', 'sıfır atık', '444 8 394', '444 9 919'],
              ids: ['42'],
              main: 'Selçuklu Belediyesi',
              short: 'ilçe adı'
            }
          ]
        },
        rulesTitle: 'Yanıltanlar',
        rules: [
          { title: 'Dökümcünün adı yer değildir', body: 'Kapağın kenarındaki Payza, Erkon gibi adlar üreticidir; ortadaki yazıya bak.' },
          { title: '444’lü numaralar yer söylemez', body: 'Konteynerdeki 444 belediyenin ya da firmanın çağrı merkezidir. Belediyenin adını oku.' }
        ],
        visuals: [
          { id: 'v-istanbul', title: 'İstanbul', set: 'tr-istanbul', ids: ['34'], sub: 'Kadıköy’de kırmızı levha, turkuaz şeritte ilçe adı. Kapaklarda İSKİ ve İBB.' },
          { id: 'v-ankara', title: 'Ankara', set: 'tr-ankara', ids: ['06'], sub: 'Koyu kırmızı levha; siyah alt şeritte mahalle ve ilçe adı birlikte yazar.' },
          { id: 'v-izmir', title: 'İzmir', set: 'tr-izmir', ids: ['35'], sub: 'Lacivert levha, üstünde saat kuleli logo. Kapakta İzmir Büyükşehir yazısı.' },
          { id: 'v-bursa', title: 'Bursa', set: 'tr-bursa', ids: ['16'], sub: 'Beyaz çerçeveli yeşil levha.' },
          { id: 'v-konya', title: 'Konya', set: 'tr-konya', ids: ['42'], sub: 'Kapağın ortasında KOSKİ logosu. Giysi kumbarasında Selçuklu Belediyesi.' },
          { id: 'v-sakarya', title: 'Sakarya', set: 'tr-sakarya', ids: ['54'], sub: 'Ortada SASKİ. Tutamaktaki Payza Kayseri dökümcünün adı.' },
          { id: 'v-kocaeli', title: 'Kocaeli', set: 'tr-kocaeli', ids: ['41'], sub: 'Izgaralı kapakta İSU İçmesuyu.' },
          { id: 'v-balikesir', title: 'Balıkesir', set: 'tr-balikesir', ids: ['10'], sub: 'Kapakta BASKİ. Marmara Adası da Balıkesir’e bağlıdır.' },
          { id: 'v-mugla', title: 'Muğla', set: 'tr-mugla', ids: ['48'], sub: 'Kapakta ilçe belediyesinin adı: Bodrum.' },
          { id: 'v-canakkale', title: 'Çanakkale', set: 'tr-canakkale', ids: ['17'], sub: 'Kapakta doğrudan belediyenin adı.' },
          { id: 'v-cop', title: 'Trabzon', set: 'tr-trabzon', ids: ['61'], sub: 'Çöp konteynerinde ilçe belediyesinin adı: Ortahisar.' },
          { id: 'v-bartin', title: 'Bartın', set: 'tr-bartin', ids: ['74'], sub: 'Mavi çöp kovasında Amasra Belediyesi.' }
        ],
        ask: 'Bunu nerede görürsün?',
        lists: [
          {
            title: 'Rögar kapağındaki kısaltma',
            cols: 2,
            plate: 'iron',
            rows: [
              { key: 'İSKİ', title: 'İstanbul', sub: '', ids: ['34'] },
              { key: 'İZSU', title: 'İzmir', sub: '', ids: ['35'] },
              { key: 'BUSKİ', title: 'Bursa', sub: '', ids: ['16'] },
              { key: 'ASAT', title: 'Antalya', sub: '', ids: ['07'] },
              { key: 'KOSKİ', title: 'Konya', sub: '', ids: ['42'] },
              { key: 'İSU', title: 'Kocaeli', sub: '', ids: ['41'] },
              { key: 'MESKİ', title: 'Mersin', sub: '', ids: ['33'] },
              { key: 'GASKİ', title: 'Gaziantep', sub: '', ids: ['27'] },
              { key: 'HATSU', title: 'Hatay', sub: '', ids: ['31'] },
              { key: 'DİSKİ', title: 'Diyarbakır', sub: '', ids: ['21'] },
              { key: 'ŞUSKİ', title: 'Şanlıurfa', sub: '', ids: ['63'] },
              { key: 'MUSKİ', title: 'Muğla', sub: '', ids: ['48'] },
              { key: 'DESKİ', title: 'Denizli', sub: '', ids: ['20'] },
              { key: 'BASKİ', title: 'Balıkesir', sub: '', ids: ['10'] },
              { key: 'TESKİ', title: 'Tekirdağ', sub: '', ids: ['59'] },
              { key: 'OSKİ', title: 'Ordu', sub: '', ids: ['52'] },
              { key: 'TİSKİ', title: 'Trabzon', sub: '', ids: ['61'] },
              { key: 'VASKİ', title: 'Van', sub: '', ids: ['65'] },
              { key: 'MARSU', title: 'Mardin', sub: '', ids: ['47'] }
            ]
          },
          {
            title: 'Birden çok ilin paylaştıkları',
            cols: 2,
            plate: 'iron',
            rows: [
              { key: 'ASKİ', title: 'Ankara, Adana, Aydın', sub: '', ids: ['06', '01', '09'] },
              { key: 'ESKİ', title: 'Eskişehir, Erzurum', sub: '', ids: ['26', '25'] },
              { key: 'KASKİ', title: 'Kayseri, Kahramanmaraş', sub: '', ids: ['38', '46'] },
              { key: 'MASKİ', title: 'Malatya, Manisa', sub: '', ids: ['44', '45'] },
              { key: 'SASKİ', title: 'Sakarya, Samsun', sub: '', ids: ['54', '55'] }
            ]
          }
        ]
      },
      {
        key: 'yerel',
        navLabel: 'Görünüm',
        icon: 'camera',
        drillPreset: 'yerel',
        mapMode: 'reg',
        labelMode: 'short',
        title: 'Bölgesel görünüm',
        lead: 'Tabela yoksa bitkiye, eve ve ufka bak. Bunlar sık çıkan ve bölgeyi gerçekten daraltan görünümler.',
        desc: 'Çay, sera, taş ev ve dağdan bölge.',
        visualsTitle: '',
        visuals: [
          { id: 'v-cay', title: 'Çay bahçesi', set: 'tr-cay', ids: ['53', '61', '08', '28'], sub: 'Dik yamaçta sıra sıra, kısa budanmış yuvarlak çalılar: Rize, Trabzon, Artvin, Giresun.' },
          { id: 'v-findik', title: 'Fındık bahçesi', set: 'tr-findik', ids: ['52', '55', '28', '54', '81', '61', '67'], sub: 'Dik yamaçta sık ve düzensiz çalılar: Ordu, Giresun, Samsun, Trabzon; batıda Sakarya, Düzce ve Zonguldak.' },
          { id: 'v-serander', title: 'Direkler üstünde ambar', set: 'tr-serander', ids: ['08', '53', '61', '28', '52'], sub: 'Ahşap serender: Karadeniz köyleri.' },
          { id: 'v-orman', title: 'Dik vadide sık orman', set: 'tr-orman', ids: ['08', '53', '61', '28', '52', '55', '57', '37', '74', '67', '78', '14', '81'], sub: 'Yamaç tepeye kadar ağaçlı, vadide çoğu zaman sis: Karadeniz dağları. İç Anadolu’ya inince ağaç seyrekleşir.' },
          { id: 'v-aycicegi', title: 'Ayçiçeği tarlası', set: 'tr-aycicegi', ids: ['59', '22', '39', '42', '01'], sub: 'Düz, açık arazi: en çok Trakya. Konya ve Adana’da da ekilir.' },
          { id: 'v-sera', title: 'Seralar', set: 'tr-sera', ids: ['07', '33', '48', '01'], sub: 'Ovayı kaplayan beyaz örtüler: Akdeniz kıyısı, en çok Antalya.' },
          { id: 'v-harran', title: 'Koni kubbeli evler', set: 'tr-harran', ids: ['63'], sub: 'Kurak ovada toprak renkli kubbeler: Harran, Şanlıurfa.' },
          { id: 'v-mardin', title: 'Bal rengi taş evler', set: 'tr-mardin', ids: ['47'], sub: 'Kesme taş cephe, kemerli pencere, tepeye dizilmiş şehir: Mardin.' },
          { id: 'v-kapadokya', title: 'Kayaya oyulmuş evler', set: 'tr-kapadokya', ids: ['50', '38', '51', '68'], sub: 'Külah biçimli yumuşak kayalar: Nevşehir ve çevresi.' },
          { id: 'v-agri', title: 'Tek başına karlı koni', set: 'tr-agri', ids: ['04', '76'], sub: 'Ağrı Dağı; Ağrı ve Iğdır’dan görünür.' },
          { id: 'v-van', title: 'Deniz gibi mavi göl', set: 'tr-van', ids: ['65', '13'], sub: 'Arkasında karlı dağlar, adada kilise: Van Gölü; Van ve Bitlis.' },
          { id: 'v-bodrum', title: 'Beyaz küp evler', set: 'tr-bodrum', ids: ['48'], sub: 'Yamaca yayılan düz çatılı beyaz evler: Bodrum, Muğla.' },
          { id: 'v-zeytin', title: 'Zeytinlik', set: 'tr-zeytin', ids: ['10', '35', '09', '45', '48', '17', '16'], sub: 'Taşlı toprakta gri-yeşil, kıvrık gövdeli ağaçlar: Ege ve Marmara’nın güneyi.' },
          { id: 'v-pamuk', title: 'Pamuk tarlası', set: 'tr-pamuk', ids: ['01', '31', '07', '09', '35', '63', '21', '47'], sub: 'Alçak çalılarda beyaz kozalar: Çukurova, Antalya, Ege ovaları ve Güneydoğu.' },
          { id: 'v-pamukkale', title: 'Beyaz travertenler', set: 'tr-pamukkale', ids: ['20'], sub: 'Yamaçta kireç basamakları: Pamukkale, Denizli.' },
          { id: 'v-nemrut', title: 'Dev taş başlar', set: 'tr-nemrut', ids: ['02'], sub: 'Dağ tepesinde heykeller: Nemrut, Adıyaman.' },
          { id: 'v-tuz', title: 'Tuz düzlüğü', set: 'tr-tuz', ids: ['68', '42', '06'], sub: 'Ağaçsız kıyı, ufka kadar tuz: Tuz Gölü; Aksaray, Konya, Ankara.' }
        ],
        practice: 'visual'
      }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
