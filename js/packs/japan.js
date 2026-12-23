/* packs/japan.js — Japonya: kanji il ve şehir adları, elektrik direği levhaları (çizimler: js/plates.js).
   Şema ve kurallar: KURALLAR.md. Bu dosya veridir: uydurma alan yok, olmayan bilgi boş kalır. */
(function (g) {
  'use strict';
  g.registerCountryPack({
    id: 'japan',
    name: 'Japonya',
    code: 'JP',
    area: 'Asya',
    tone: 'rose',
    sample: '大阪府',
    kunye: [['Trafik', 'Soldan akar'], ['Yazı', 'Kanji, hiragana, katakana'], ['İnternet adresi', '.jp'], ['Telefon', '+81']],
    geoVar: 'JP_GEO',
    themeId: 'jp',
    themeCfg: {
      aria: 'Japonya haritası. Yakınlaştırmak için + ve - tuşları, kaydırmak için ok tuşları.',
      fit: 'Tüm Japonya’yı göster',
      grid: { lat: [24, 48, 4], lon: [122, 148, 4], txt: [26, 46, 4], refLon: 136, refLat: 36 },
      excludeWorld: ['Japan'],
      bg: [
        [127.8, 36.6, 'G. KORE', 'c'],
        [127.2, 39.8, 'K. KORE', 'c'],
        [140.5, 45.8, 'SAHALİN (RUSYA)', 'c'],
        [121, 24.4, 'TAYVAN', 'c'],
        [133.5, 39.8, 'Japonya Denizi', 's'],
        [143, 32, 'Pasifik Okyanusu', 's'],
        [125, 29, 'Doğu Çin Denizi', 's']
      ]
    },
    srsPrefix: 'jp',
    simKmScale: 340,
    maxFitZoom: 8,
    labelSize: 9,
    unitLabel: 'il',
    unitLabelCap: 'İl',
    placeWord: 'şehir',
    codeLabel: 'Alan kodu',
    codePrefix: 2,
    codeModeLabel: 'Kodun ilk iki hanesi',
    phone: { cc: '81', lang: 'ja', tag: 'TEL', fmt: { "2": '#-1ddd-dddd', "3": '#-1dd-dddd', "4": '#-1d-dddd' }, names: ['さくら食堂', 'みどり薬局', 'ひまわり美容室', 'たけだ歯科', 'あおぞら幼稚園', 'いちばん酒店', 'まるい自転車店', 'わかば書店'] },
    localLabel: 'Kanji',
    line: 'Alan kodu, kanji il adı, direk levhası',
    blurb: 'Tabeladaki numaranın ilk üç hanesi ili verir. Numara yoksa ilin kanjisine, o da yoksa elektrik direğindeki levhanın biçimine bak.',
    colorModes: [
      { id: 'reg', label: 'Bölge' },
      { id: 'code', label: 'Alan kodu' },
      {
        id: 'util',
        label: 'Elektrik şirketi',
        groups: [
          { label: 'Hokkaido', sub: '', ids: ['hokkaido'], main: ['hokkaido'], cls: 'q0' },
          { label: 'Tohoku', sub: '', ids: ['aomori', 'iwate', 'miyagi', 'akita', 'yamagata', 'fukushima', 'niigata'], main: ['aomori', 'iwate', 'miyagi', 'akita', 'yamagata', 'fukushima', 'niigata'], cls: 'q2' },
          {
            label: 'Tokyo',
            sub: '',
            ids: ['ibaraki', 'tochigi', 'gunma', 'saitama', 'chiba', 'tokyo', 'kanagawa', 'yamanashi', 'shizuoka'],
            main: ['ibaraki', 'tochigi', 'gunma', 'saitama', 'chiba', 'tokyo', 'kanagawa', 'yamanashi'],
            cls: 'q3'
          },
          { label: 'Chubu', sub: '', ids: ['aichi', 'nagano', 'gifu', 'mie', 'shizuoka'], main: ['aichi', 'nagano', 'gifu', 'mie', 'shizuoka'], cls: 'q1' },
          { label: 'Hokuriku', sub: '', ids: ['toyama', 'ishikawa', 'fukui', 'gifu'], main: ['toyama', 'ishikawa', 'fukui'], cls: 'q5' },
          { label: 'Kansai', sub: '', ids: ['shiga', 'kyoto', 'osaka', 'hyogo', 'nara', 'wakayama', 'fukui', 'mie', 'gifu'], main: ['shiga', 'kyoto', 'osaka', 'hyogo', 'nara', 'wakayama'], cls: 'q7' },
          { label: 'Chugoku', sub: '', ids: ['tottori', 'shimane', 'okayama', 'hiroshima', 'yamaguchi'], main: ['tottori', 'shimane', 'okayama', 'hiroshima', 'yamaguchi'], cls: 'q4' },
          { label: 'Shikoku', sub: '', ids: ['tokushima', 'kagawa', 'ehime', 'kochi'], main: ['tokushima', 'kagawa', 'ehime', 'kochi'], cls: 'q8' },
          { label: 'Kyushu', sub: '', ids: ['fukuoka', 'saga', 'nagasaki', 'kumamoto', 'oita', 'miyazaki', 'kagoshima'], main: ['fukuoka', 'saga', 'nagasaki', 'kumamoto', 'oita', 'miyazaki', 'kagoshima'], cls: 'q6' },
          { label: 'Okinawa', sub: '', ids: ['okinawa'], main: ['okinawa'], cls: 'q9' }
        ]
      }
    ],
    regions: [
      { id: 'hokkaido', tr: 'Hokkaido', key: 'HOK', color: 0, cue: 'Kuzeydeki büyük ada. Adı 道 ile biten tek yer.' },
      { id: 'tohoku', tr: 'Tohoku', key: 'TOH', color: 2, cue: 'Ana adanın kuzeyi, altı il.' },
      { id: 'kanto', tr: 'Kanto', key: 'KAN', color: 1, cue: 'Tokyo ve çevresi, yedi il. Tokyo 都 ile biter.' },
      { id: 'chubu', tr: 'Chubu', key: 'CHU', color: 3, cue: 'Ana adanın ortası, dokuz il. Dağlar ve iki kıyı.' },
      { id: 'kansai', tr: 'Kansai', key: 'KSI', color: 7, cue: 'Osaka, Kyoto ve çevresi, yedi il. Osaka ile Kyoto 府 ile biter.' },
      { id: 'chugoku', tr: 'Chugoku', key: 'CGK', color: 5, cue: 'Ana adanın batı ucu, beş il.' },
      { id: 'shikoku', tr: 'Shikoku', key: 'SHK', color: 4, cue: 'Dört illi ada.' },
      { id: 'kyushu', tr: 'Kyushu ve Okinawa', lbl: 'Kyushu', key: 'KYU', color: 6, cue: 'Güneybatıdaki ada ve en güneydeki Okinawa.' }
    ],
    units: [
      { id: 'hokkaido', name: 'Hokkaido', short: 'Hokkaido', local: '北海道', cap: 'Sapporo', reg: 'hokkaido', codes: ['011', '0123', '0124', '0125', '0126', '0133', '0134', '0135', '0136', '0137', '0138', '0139', '0142', '0143', '0144', '0145', '0146', '0152', '0153', '0154', '0155', '0156', '0157', '0158', '0162', '0163', '0164', '0165', '0166', '0167'] },
      { id: 'aomori', name: 'Aomori', short: 'Aomori', local: '青森県', cap: 'Aomori', reg: 'tohoku', codes: ['017', '0172', '0173', '0174', '0175', '0176', '0178', '0179'] },
      { id: 'iwate', name: 'Iwate', short: 'Iwate', local: '岩手県', cap: 'Morioka', reg: 'tohoku', codes: ['019', '0191', '0192', '0193', '0194', '0195', '0197', '0198'] },
      { id: 'miyagi', name: 'Miyagi', short: 'Miyagi', local: '宮城県', cap: 'Sendai', reg: 'tohoku', codes: ['022', '0220', '0223', '0224', '0225', '0226', '0228', '0229'] },
      { id: 'akita', name: 'Akita', short: 'Akita', local: '秋田県', cap: 'Akita', reg: 'tohoku', codes: ['018', '0182', '0183', '0184', '0185', '0186', '0187'] },
      { id: 'yamagata', name: 'Yamagata', short: 'Yamagata', local: '山形県', cap: 'Yamagata', reg: 'tohoku', codes: ['023', '0233', '0234', '0235', '0237', '0238'] },
      { id: 'fukushima', name: 'Fukushima', short: 'Fukushima', local: '福島県', cap: 'Fukushima', reg: 'tohoku', codes: ['024', '0240', '0241', '0242', '0243', '0244', '0246', '0247', '0248'] },
      { id: 'ibaraki', name: 'Ibaraki', short: 'Ibaraki', local: '茨城県', cap: 'Mito', reg: 'kanto', codes: ['029', '0280', '0291', '0293', '0294', '0295', '0296', '0297', '0299'] },
      { id: 'tochigi', name: 'Tochigi', short: 'Tochigi', local: '栃木県', cap: 'Utsunomiya', reg: 'kanto', codes: ['028', '0282', '0283', '0284', '0285', '0287', '0288', '0289'] },
      { id: 'gunma', name: 'Gunma', short: 'Gunma', local: '群馬県', cap: 'Maebashi', reg: 'kanto', codes: ['027', '0270', '0274', '0276', '0277', '0278', '0279'] },
      { id: 'saitama', name: 'Saitama', short: 'Saitama', local: '埼玉県', cap: 'Saitama', reg: 'kanto', codes: ['048', '0480', '049', '0493', '0494', '0495'] },
      { id: 'chiba', name: 'Chiba', short: 'Chiba', local: '千葉県', cap: 'Chiba', reg: 'kanto', codes: ['043', '0436', '0438', '0439', '047', '0470', '0475', '0476', '0478', '0479'] },
      { id: 'tokyo', name: 'Tokyo', short: 'Tokyo', local: '東京都', cap: 'Tokyo', reg: 'kanto', codes: ['03', '042', '0422', '0428'] },
      { id: 'kanagawa', name: 'Kanagawa', short: 'Kanagawa', local: '神奈川県', cap: 'Yokohama', reg: 'kanto', codes: ['045', '042', '044', '046', '0460', '0463', '0465', '0466', '0467'] },
      { id: 'niigata', name: 'Niigata', short: 'Niigata', local: '新潟県', cap: 'Niigata', reg: 'chubu', codes: ['025', '0250', '0254', '0255', '0256', '0257', '0258', '0259'] },
      { id: 'toyama', name: 'Toyama', short: 'Toyama', local: '富山県', cap: 'Toyama', reg: 'chubu', codes: ['076', '0763', '0765', '0766'] },
      { id: 'ishikawa', name: 'Ishikawa', short: 'Ishikawa', local: '石川県', cap: 'Kanazawa', reg: 'chubu', codes: ['076', '0761', '0767', '0768'] },
      { id: 'fukui', name: 'Fukui', short: 'Fukui', local: '福井県', cap: 'Fukui', reg: 'chubu', codes: ['0776', '0770', '0778', '0779'] },
      { id: 'yamanashi', name: 'Yamanashi', short: 'Yamanashi', local: '山梨県', cap: 'Kofu', reg: 'chubu', codes: ['055', '0551', '0553', '0554', '0555', '0556'] },
      { id: 'nagano', name: 'Nagano', short: 'Nagano', local: '長野県', cap: 'Nagano', reg: 'chubu', codes: ['026', '0260', '0261', '0263', '0264', '0265', '0266', '0267', '0268', '0269'] },
      { id: 'gifu', name: 'Gifu', short: 'Gifu', local: '岐阜県', cap: 'Gifu', reg: 'chubu', codes: ['058', '0572', '0573', '0574', '0575', '0576', '0577', '0578', '0581', '0584', '0585'] },
      { id: 'shizuoka', name: 'Shizuoka', short: 'Shizuoka', local: '静岡県', cap: 'Shizuoka', reg: 'chubu', codes: ['054', '053', '0537', '0538', '0544', '0545', '0547', '0548', '055', '0550', '0557', '0558'] },
      { id: 'aichi', name: 'Aichi', short: 'Aichi', local: '愛知県', cap: 'Nagoya', reg: 'chubu', codes: ['052', '0531', '0532', '0533', '0536', '0561', '0562', '0563', '0564', '0565', '0566', '0567', '0568', '0569', '0586', '0587'] },
      { id: 'mie', name: 'Mie', short: 'Mie', local: '三重県', cap: 'Tsu', reg: 'kansai', codes: ['059', '0594', '0595', '0596', '0597', '0598', '0599'] },
      { id: 'shiga', name: 'Shiga', short: 'Shiga', local: '滋賀県', cap: 'Otsu', reg: 'kansai', codes: ['077', '0740', '0748', '0749'] },
      { id: 'kyoto', name: 'Kyoto', short: 'Kyoto', local: '京都府', cap: 'Kyoto', reg: 'kansai', codes: ['075', '0771', '0772', '0773', '0774'] },
      { id: 'osaka', name: 'Osaka', short: 'Osaka', local: '大阪府', cap: 'Osaka', reg: 'kansai', codes: ['06', '072', '0721', '0725'] },
      { id: 'hyogo', name: 'Hyogo', short: 'Hyogo', local: '兵庫県', cap: 'Kobe', reg: 'kansai', codes: ['078', '079', '0790', '0791', '0794', '0795', '0796', '0797', '0798', '0799'] },
      { id: 'nara', name: 'Nara', short: 'Nara', local: '奈良県', cap: 'Nara', reg: 'kansai', codes: ['0742', '0743', '0744', '0745', '0746', '0747'] },
      { id: 'wakayama', name: 'Wakayama', short: 'Wakayama', local: '和歌山県', cap: 'Wakayama', reg: 'kansai', codes: ['073', '0735', '0736', '0737', '0738', '0739'] },
      { id: 'tottori', name: 'Tottori', short: 'Tottori', local: '鳥取県', cap: 'Tottori', reg: 'chugoku', codes: ['0857', '0858', '0859'] },
      { id: 'shimane', name: 'Shimane', short: 'Shimane', local: '島根県', cap: 'Matsue', reg: 'chugoku', codes: ['0852', '0853', '0854', '0855', '0856'] },
      { id: 'okayama', name: 'Okayama', short: 'Okayama', local: '岡山県', cap: 'Okayama', reg: 'chugoku', codes: ['086', '0863', '0865', '0866', '0867', '0868', '0869'] },
      { id: 'hiroshima', name: 'Hiroshima', short: 'Hiroshima', local: '広島県', cap: 'Hiroshima', reg: 'chugoku', codes: ['082', '0823', '0824', '0826', '0827', '0829', '084', '0845', '0846', '0847', '0848'] },
      { id: 'yamaguchi', name: 'Yamaguchi', short: 'Yamaguchi', local: '山口県', cap: 'Yamaguchi', reg: 'chugoku', codes: ['083', '0820', '0827', '0833', '0834', '0835', '0836', '0837', '0838'] },
      { id: 'tokushima', name: 'Tokushima', short: 'Tokushima', local: '徳島県', cap: 'Tokushima', reg: 'shikoku', codes: ['088', '0883', '0884', '0885'] },
      { id: 'kagawa', name: 'Kagawa', short: 'Kagawa', local: '香川県', cap: 'Takamatsu', reg: 'shikoku', codes: ['087', '0875', '0877', '0879'] },
      { id: 'ehime', name: 'Ehime', short: 'Ehime', local: '愛媛県', cap: 'Matsuyama', reg: 'shikoku', codes: ['089', '0892', '0893', '0894', '0895', '0896', '0897', '0898'] },
      { id: 'kochi', name: 'Kochi', short: 'Kochi', local: '高知県', cap: 'Kochi', reg: 'shikoku', codes: ['088', '0880', '0887', '0889'] },
      { id: 'fukuoka', name: 'Fukuoka', short: 'Fukuoka', local: '福岡県', cap: 'Fukuoka', reg: 'kyushu', codes: ['092', '093', '0930', '0940', '0942', '0943', '0944', '0946', '0947', '0948', '0949', '0979'] },
      { id: 'saga', name: 'Saga', short: 'Saga', local: '佐賀県', cap: 'Saga', reg: 'kyushu', codes: ['0952', '0942', '0954', '0955'] },
      { id: 'nagasaki', name: 'Nagasaki', short: 'Nagasaki', local: '長崎県', cap: 'Nagasaki', reg: 'kyushu', codes: ['095', '0920', '0950', '0956', '0957', '0959'] },
      { id: 'kumamoto', name: 'Kumamoto', short: 'Kumamoto', local: '熊本県', cap: 'Kumamoto', reg: 'kyushu', codes: ['096', '0964', '0965', '0966', '0967', '0968', '0969'] },
      { id: 'oita', name: 'Oita', short: 'Oita', local: '大分県', cap: 'Oita', reg: 'kyushu', codes: ['097', '0972', '0973', '0974', '0977', '0978', '0979'] },
      { id: 'miyazaki', name: 'Miyazaki', short: 'Miyazaki', local: '宮崎県', cap: 'Miyazaki', reg: 'kyushu', codes: ['0985', '0982', '0983', '0984', '0986', '0987'] },
      { id: 'kagoshima', name: 'Kagoshima', short: 'Kagoshima', local: '鹿児島県', cap: 'Kagoshima', reg: 'kyushu', codes: ['099', '0993', '0994', '0995', '0996', '0997'] },
      { id: 'okinawa', name: 'Okinawa', short: 'Okinawa', local: '沖縄県', cap: 'Naha', reg: 'kyushu', codes: ['098', '0980'] }
    ],
    topics: [
      {
        key: 'kanji',
        sample: '札幌',
        navLabel: 'Kanji',
        icon: 'langs',
        drillPreset: 'kanji',
        mapMode: 'reg',
        labelMode: 'local',
        title: 'İl adları',
        lead: 'Tabelada ilin ya da merkez şehrin adını kanjiden tanırsan yerini doğrudan bulursun. 47 ilin adı iki üç kanjidir.',
        desc: 'İl ve merkez şehir adını kanjiden oku: 愛知, 福岡, 札幌.',
        decoder: {
          placeholder: 'Kanji ya da Latin harfli ad',
          hint: 'Örnek: 愛知, 倉敷, Hamamatsu',
          noHit: 'Bu ad listede yok. 47 il ve merkezleri var.',
          entries: [
            { key: '北海道', label: 'Hokkaido', sub: 'Merkezi Sapporo, 札幌.', keys: ['北海道', 'hokkaido'], ids: ['hokkaido'], main: '北海道' },
            { key: '青森県', label: 'Aomori', sub: 'Tohoku bölgesinde.', keys: ['青森', 'aomori'], ids: ['aomori'], main: '青森県' },
            { key: '岩手県', label: 'Iwate', sub: 'Merkezi Morioka, 盛岡.', keys: ['岩手', 'iwate'], ids: ['iwate'], main: '岩手県' },
            { key: '宮城県', label: 'Miyagi', sub: 'Merkezi Sendai, 仙台.', keys: ['宮城', 'miyagi'], ids: ['miyagi'], main: '宮城県' },
            { key: '秋田県', label: 'Akita', sub: 'Tohoku bölgesinde.', keys: ['秋田', 'akita'], ids: ['akita'], main: '秋田県' },
            { key: '山形県', label: 'Yamagata', sub: 'Tohoku bölgesinde.', keys: ['山形', 'yamagata'], ids: ['yamagata'], main: '山形県' },
            { key: '福島県', label: 'Fukushima', sub: 'Tohoku bölgesinde.', keys: ['福島', 'fukushima'], ids: ['fukushima'], main: '福島県' },
            { key: '茨城県', label: 'Ibaraki', sub: 'Merkezi Mito, 水戸.', keys: ['茨城', 'ibaraki'], ids: ['ibaraki'], main: '茨城県' },
            { key: '栃木県', label: 'Tochigi', sub: 'Merkezi Utsunomiya, 宇都宮.', keys: ['栃木', 'tochigi'], ids: ['tochigi'], main: '栃木県' },
            { key: '群馬県', label: 'Gunma', sub: 'Merkezi Maebashi, 前橋.', keys: ['群馬', 'gunma'], ids: ['gunma'], main: '群馬県' },
            { key: '埼玉県', label: 'Saitama', sub: 'Kanto bölgesinde.', keys: ['埼玉', 'saitama'], ids: ['saitama'], main: '埼玉県' },
            { key: '千葉県', label: 'Chiba', sub: 'Kanto bölgesinde.', keys: ['千葉', 'chiba'], ids: ['chiba'], main: '千葉県' },
            { key: '東京都', label: 'Tokyo', sub: 'Kanto bölgesinde.', keys: ['東京', 'tokyo'], ids: ['tokyo'], main: '東京都' },
            { key: '神奈川県', label: 'Kanagawa', sub: 'Merkezi Yokohama, 横浜.', keys: ['神奈川', 'kanagawa'], ids: ['kanagawa'], main: '神奈川県' },
            { key: '新潟県', label: 'Niigata', sub: 'Chubu bölgesinde.', keys: ['新潟', 'niigata'], ids: ['niigata'], main: '新潟県' },
            { key: '富山県', label: 'Toyama', sub: 'Chubu bölgesinde.', keys: ['富山', 'toyama'], ids: ['toyama'], main: '富山県' },
            { key: '石川県', label: 'Ishikawa', sub: 'Merkezi Kanazawa, 金沢.', keys: ['石川', 'ishikawa'], ids: ['ishikawa'], main: '石川県' },
            { key: '福井県', label: 'Fukui', sub: 'Chubu bölgesinde.', keys: ['福井', 'fukui'], ids: ['fukui'], main: '福井県' },
            { key: '山梨県', label: 'Yamanashi', sub: 'Merkezi Kofu, 甲府.', keys: ['山梨', 'yamanashi'], ids: ['yamanashi'], main: '山梨県' },
            { key: '長野県', label: 'Nagano', sub: 'Chubu bölgesinde.', keys: ['長野', 'nagano'], ids: ['nagano'], main: '長野県' },
            { key: '岐阜県', label: 'Gifu', sub: 'Chubu bölgesinde.', keys: ['岐阜', 'gifu'], ids: ['gifu'], main: '岐阜県' },
            { key: '静岡県', label: 'Shizuoka', sub: 'Chubu bölgesinde.', keys: ['静岡', 'shizuoka'], ids: ['shizuoka'], main: '静岡県' },
            { key: '愛知県', label: 'Aichi', sub: 'Merkezi Nagoya, 名古屋.', keys: ['愛知', 'aichi'], ids: ['aichi'], main: '愛知県' },
            { key: '三重県', label: 'Mie', sub: 'Merkezi Tsu, 津.', keys: ['三重', 'mie'], ids: ['mie'], main: '三重県' },
            { key: '滋賀県', label: 'Shiga', sub: 'Merkezi Otsu, 大津.', keys: ['滋賀', 'shiga'], ids: ['shiga'], main: '滋賀県' },
            { key: '京都府', label: 'Kyoto', sub: 'Kansai bölgesinde.', keys: ['京都', 'kyoto'], ids: ['kyoto'], main: '京都府' },
            { key: '大阪府', label: 'Osaka', sub: 'Kansai bölgesinde.', keys: ['大阪', 'osaka'], ids: ['osaka'], main: '大阪府' },
            { key: '兵庫県', label: 'Hyogo', sub: 'Merkezi Kobe, 神戸.', keys: ['兵庫', 'hyogo'], ids: ['hyogo'], main: '兵庫県' },
            { key: '奈良県', label: 'Nara', sub: 'Kansai bölgesinde.', keys: ['奈良', 'nara'], ids: ['nara'], main: '奈良県' },
            { key: '和歌山県', label: 'Wakayama', sub: 'Kansai bölgesinde.', keys: ['和歌山', 'wakayama'], ids: ['wakayama'], main: '和歌山県' },
            { key: '鳥取県', label: 'Tottori', sub: 'Chugoku bölgesinde.', keys: ['鳥取', 'tottori'], ids: ['tottori'], main: '鳥取県' },
            { key: '島根県', label: 'Shimane', sub: 'Merkezi Matsue, 松江.', keys: ['島根', 'shimane'], ids: ['shimane'], main: '島根県' },
            { key: '岡山県', label: 'Okayama', sub: 'Chugoku bölgesinde.', keys: ['岡山', 'okayama'], ids: ['okayama'], main: '岡山県' },
            { key: '広島県', label: 'Hiroshima', sub: 'Chugoku bölgesinde.', keys: ['広島', 'hiroshima'], ids: ['hiroshima'], main: '広島県' },
            { key: '山口県', label: 'Yamaguchi', sub: 'Chugoku bölgesinde.', keys: ['山口', 'yamaguchi'], ids: ['yamaguchi'], main: '山口県' },
            { key: '徳島県', label: 'Tokushima', sub: 'Shikoku bölgesinde.', keys: ['徳島', 'tokushima'], ids: ['tokushima'], main: '徳島県' },
            { key: '香川県', label: 'Kagawa', sub: 'Merkezi Takamatsu, 高松.', keys: ['香川', 'kagawa'], ids: ['kagawa'], main: '香川県' },
            { key: '愛媛県', label: 'Ehime', sub: 'Merkezi Matsuyama, 松山.', keys: ['愛媛', 'ehime'], ids: ['ehime'], main: '愛媛県' },
            { key: '高知県', label: 'Kochi', sub: 'Shikoku bölgesinde.', keys: ['高知', 'kochi'], ids: ['kochi'], main: '高知県' },
            { key: '福岡県', label: 'Fukuoka', sub: 'Kyushu ve Okinawa bölgesinde.', keys: ['福岡', 'fukuoka'], ids: ['fukuoka'], main: '福岡県' },
            { key: '佐賀県', label: 'Saga', sub: 'Kyushu ve Okinawa bölgesinde.', keys: ['佐賀', 'saga'], ids: ['saga'], main: '佐賀県' },
            { key: '長崎県', label: 'Nagasaki', sub: 'Kyushu ve Okinawa bölgesinde.', keys: ['長崎', 'nagasaki'], ids: ['nagasaki'], main: '長崎県' },
            { key: '熊本県', label: 'Kumamoto', sub: 'Kyushu ve Okinawa bölgesinde.', keys: ['熊本', 'kumamoto'], ids: ['kumamoto'], main: '熊本県' },
            { key: '大分県', label: 'Oita', sub: 'Kyushu ve Okinawa bölgesinde.', keys: ['大分', 'oita'], ids: ['oita'], main: '大分県' },
            { key: '宮崎県', label: 'Miyazaki', sub: 'Kyushu ve Okinawa bölgesinde.', keys: ['宮崎', 'miyazaki'], ids: ['miyazaki'], main: '宮崎県' },
            { key: '鹿児島県', label: 'Kagoshima', sub: 'Kyushu ve Okinawa bölgesinde.', keys: ['鹿児島', 'kagoshima'], ids: ['kagoshima'], main: '鹿児島県' },
            { key: '沖縄県', label: 'Okinawa', sub: 'Merkezi Naha, 那覇.', keys: ['沖縄', 'okinawa'], ids: ['okinawa'], main: '沖縄県' },
            { key: '札幌', label: 'Hokkaido', sub: 'Sapporo, Hokkaido ilinin merkezi.', keys: ['sapporo'], ids: ['hokkaido'], main: '札幌' },
            { key: '盛岡', label: 'Iwate', sub: 'Morioka, Iwate ilinin merkezi.', keys: ['morioka'], ids: ['iwate'], main: '盛岡' },
            { key: '仙台', label: 'Miyagi', sub: 'Sendai, Miyagi ilinin merkezi.', keys: ['sendai'], ids: ['miyagi'], main: '仙台' },
            { key: '水戸', label: 'Ibaraki', sub: 'Mito, Ibaraki ilinin merkezi.', keys: ['mito'], ids: ['ibaraki'], main: '水戸' },
            { key: '宇都宮', label: 'Tochigi', sub: 'Utsunomiya, Tochigi ilinin merkezi.', keys: ['utsunomiya'], ids: ['tochigi'], main: '宇都宮' },
            { key: '前橋', label: 'Gunma', sub: 'Maebashi, Gunma ilinin merkezi.', keys: ['maebashi'], ids: ['gunma'], main: '前橋' },
            { key: '横浜', label: 'Kanagawa', sub: 'Yokohama, Kanagawa ilinin merkezi.', keys: ['yokohama'], ids: ['kanagawa'], main: '横浜' },
            { key: '金沢', label: 'Ishikawa', sub: 'Kanazawa, Ishikawa ilinin merkezi.', keys: ['kanazawa'], ids: ['ishikawa'], main: '金沢' },
            { key: '甲府', label: 'Yamanashi', sub: 'Kofu, Yamanashi ilinin merkezi.', keys: ['kofu'], ids: ['yamanashi'], main: '甲府' },
            { key: '名古屋', label: 'Aichi', sub: 'Nagoya, Aichi ilinin merkezi.', keys: ['nagoya'], ids: ['aichi'], main: '名古屋' },
            { key: '津', label: 'Mie', sub: 'Tsu, Mie ilinin merkezi.', keys: ['tsu'], ids: ['mie'], main: '津' },
            { key: '大津', label: 'Shiga', sub: 'Otsu, Shiga ilinin merkezi.', keys: ['otsu'], ids: ['shiga'], main: '大津' },
            { key: '神戸', label: 'Hyogo', sub: 'Kobe, Hyogo ilinin merkezi.', keys: ['kobe'], ids: ['hyogo'], main: '神戸' },
            { key: '松江', label: 'Shimane', sub: 'Matsue, Shimane ilinin merkezi.', keys: ['matsue'], ids: ['shimane'], main: '松江' },
            { key: '高松', label: 'Kagawa', sub: 'Takamatsu, Kagawa ilinin merkezi.', keys: ['takamatsu'], ids: ['kagawa'], main: '高松' },
            { key: '松山', label: 'Ehime', sub: 'Matsuyama, Ehime ilinin merkezi.', keys: ['matsuyama'], ids: ['ehime'], main: '松山' },
            { key: '那覇', label: 'Okinawa', sub: 'Naha, Okinawa ilinin merkezi.', keys: ['naha'], ids: ['okinawa'], main: '那覇' }
          ]
        },
        flows: [{ title: '県 il, 府 Osaka ve Kyoto, 都 Tokyo, 道 Hokkaido', body: 'Tabelada çoğu zaman yazılmaz: 愛知県 yerine 愛知 görürsün.' }],
        bandsTitle: 'Bölge bölge',
        gallery: {
          note: 'İl sınırındaki levhada üstte ilin, altta girdiğin şehrin adı yazar. Altıgen mavi levha il yoludur, ilin adı alt satırındadır. Fotoğrafa dokun, büyüsün.',
          set: 'jp-il-',
          noquiz: ['toyama', 'hiroshima']
        },
        bands: [
          { key: '北海道', cls: 'q0', title: 'Hokkaido', sub: 'Kuzeydeki büyük ada. Adı 道 ile biten tek yer.', ids: ['hokkaido'] },
          { key: '東北', cls: 'q2', title: 'Tohoku', sub: 'Ana adanın kuzeyi, altı il.', ids: ['aomori', 'iwate', 'miyagi', 'akita', 'yamagata', 'fukushima'], chips: true },
          { key: '関東', cls: 'q1', title: 'Kanto', sub: 'Tokyo ve çevresi, yedi il. Tokyo 都 ile biter.', ids: ['ibaraki', 'tochigi', 'gunma', 'saitama', 'chiba', 'tokyo', 'kanagawa'], chips: true },
          { key: '中部', cls: 'q3', title: 'Chubu', sub: 'Ana adanın ortası, dokuz il. Dağlar ve iki kıyı.', ids: ['niigata', 'toyama', 'ishikawa', 'fukui', 'yamanashi', 'nagano', 'gifu', 'shizuoka', 'aichi'], chips: true },
          { key: '近畿', cls: 'q7', title: 'Kansai', sub: 'Osaka, Kyoto ve çevresi, yedi il. Osaka ile Kyoto 府 ile biter.', ids: ['mie', 'shiga', 'kyoto', 'osaka', 'hyogo', 'nara', 'wakayama'], chips: true },
          { key: '中国', cls: 'q5', title: 'Chugoku', sub: 'Ana adanın batı ucu, beş il.', ids: ['tottori', 'shimane', 'okayama', 'hiroshima', 'yamaguchi'], chips: true },
          { key: '四国', cls: 'q4', title: 'Shikoku', sub: 'Dört illi ada.', ids: ['tokushima', 'kagawa', 'ehime', 'kochi'], chips: true },
          { key: '九州', cls: 'q6', title: 'Kyushu ve Okinawa', sub: 'Güneybatıdaki ada ve en güneydeki Okinawa.', ids: ['fukuoka', 'saga', 'nagasaki', 'kumamoto', 'oita', 'miyazaki', 'kagoshima', 'okinawa'], chips: true }
        ],
        visuals: [],
        ask: 'Bu tabela hangi ilde?',
        plate: '',
        flowsTitle: 'Son kanji ne demek?',
        lists: [
          {
            title: 'Birden çok ilde geçen kanjiler',
            note: 'Bunlardan birini görünce karar verme, yanındakine bak.',
            rows: [
              {
                key: '山',
                cls: 'qn',
                title: 'Dağ demek, 6 ilde var',
                sub: '山形 Yamagata, 富山 Toyama, 山梨 Yamanashi, 和歌山 Wakayama, 岡山 Okayama, 山口 Yamaguchi',
                ids: ['yamagata', 'toyama', 'yamanashi', 'wakayama', 'okayama', 'yamaguchi']
              },
              { key: '島', cls: 'qn', title: 'Ada demek, 5 ilde var', sub: '福島 Fukushima, 島根 Shimane, 広島 Hiroshima, 徳島 Tokushima, 鹿児島 Kagoshima', ids: ['fukushima', 'shimane', 'hiroshima', 'tokushima', 'kagoshima'] },
              { key: '福', cls: 'qn', title: 'Şans demek, 3 ilde var', sub: '福島 Fukushima, 福井 Fukui, 福岡 Fukuoka', ids: ['fukushima', 'fukui', 'fukuoka'] },
              { key: '岡', cls: 'qn', title: 'Tepe demek, 3 ilde var', sub: '静岡 Shizuoka, 岡山 Okayama, 福岡 Fukuoka', ids: ['shizuoka', 'okayama', 'fukuoka'] },
              { key: '川', cls: 'qn', title: 'Nehir demek, 3 ilde var', sub: '神奈川 Kanagawa, 石川 Ishikawa, 香川 Kagawa', ids: ['kanagawa', 'ishikawa', 'kagawa'] }
            ]
          },
          {
            title: 'İkisi karışır',
            rows: [
              { key: '宮城 宮崎', cls: 'qn', title: 'Miyagi, Miyazaki', sub: 'Miyagi: Tohoku. Miyazaki: Kyushu ve Okinawa.', ids: ['miyagi', 'miyazaki'] },
              { key: '長野 長崎', cls: 'qn', title: 'Nagano, Nagasaki', sub: 'Nagano: Chubu. Nagasaki: Kyushu ve Okinawa.', ids: ['nagano', 'nagasaki'] },
              { key: '愛知 愛媛', cls: 'qn', title: 'Aichi, Ehime', sub: 'Aichi: Chubu. Ehime: Shikoku.', ids: ['aichi', 'ehime'] },
              { key: '滋賀 佐賀', cls: 'qn', title: 'Shiga, Saga', sub: 'Shiga: Kansai. Saga: Kyushu ve Okinawa.', ids: ['shiga', 'saga'] },
              { key: '茨城 宮城', cls: 'qn', title: 'Ibaraki, Miyagi', sub: 'Ibaraki: Kanto. Miyagi: Tohoku.', ids: ['ibaraki', 'miyagi'] },
              { key: '大阪 大分', cls: 'qn', title: 'Osaka, Oita', sub: 'Osaka: Kansai. Oita: Kyushu ve Okinawa.', ids: ['osaka', 'oita'] },
              { key: '東京 京都', cls: 'qn', title: 'Tokyo, Kyoto', sub: 'Tokyo: Kanto. Kyoto: Kansai.', ids: ['tokyo', 'kyoto'] }
            ]
          },
          {
            title: 'Adı ilinden farklı merkezler',
            note: 'Yol levhasında il adından çok bu şehirler yazar.',
            plate: 'road',
            rows: [
              { key: '札幌', title: 'Sapporo', sub: 'Hokkaido.', ids: ['hokkaido'] },
              { key: '盛岡', title: 'Morioka', sub: 'Iwate, Tohoku.', ids: ['iwate'] },
              { key: '仙台', title: 'Sendai', sub: 'Miyagi, Tohoku.', ids: ['miyagi'] },
              { key: '水戸', title: 'Mito', sub: 'Ibaraki, Kanto.', ids: ['ibaraki'] },
              { key: '宇都宮', title: 'Utsunomiya', sub: 'Tochigi, Kanto.', ids: ['tochigi'] },
              { key: '前橋', title: 'Maebashi', sub: 'Gunma, Kanto.', ids: ['gunma'] },
              { key: '横浜', title: 'Yokohama', sub: 'Kanagawa, Kanto.', ids: ['kanagawa'] },
              { key: '金沢', title: 'Kanazawa', sub: 'Ishikawa, Chubu.', ids: ['ishikawa'] },
              { key: '甲府', title: 'Kofu', sub: 'Yamanashi, Chubu.', ids: ['yamanashi'] },
              { key: '名古屋', title: 'Nagoya', sub: 'Aichi, Chubu.', ids: ['aichi'] },
              { key: '津', title: 'Tsu', sub: 'Mie, Kansai.', ids: ['mie'] },
              { key: '大津', title: 'Otsu', sub: 'Shiga, Kansai.', ids: ['shiga'] },
              { key: '神戸', title: 'Kobe', sub: 'Hyogo, Kansai.', ids: ['hyogo'] },
              { key: '松江', title: 'Matsue', sub: 'Shimane, Chugoku.', ids: ['shimane'] },
              { key: '高松', title: 'Takamatsu', sub: 'Kagawa, Shikoku.', ids: ['kagawa'] },
              { key: '松山', title: 'Matsuyama', sub: 'Ehime, Shikoku.', ids: ['ehime'] },
              { key: '那覇', title: 'Naha', sub: 'Okinawa.', ids: ['okinawa'] }
            ]
          }
        ]
      },
      {
        key: 'alan',
        navLabel: 'Alan kodu',
        icon: 'phone',
        sample: '0532',
        title: 'Alan kodları',
        lead: 'Dükkân tabelasındaki numaranın ilk üç hanesi çoğu yerde ili verir: 0172 yazıyorsa 017’ye bak, Aomori. Kodlar kuzeyden güneye büyür.',
        desc: 'Numaranın ilk üç hanesinden il: 017, 045, 098.',
        phones: {
          head: '電話番号',
          color: '#1d4f86',
          rows: [
            { code: '011', rest: '-123-4567', note: 'Sapporo, Hokkaido' },
            { code: '0985', rest: '-12-3456', note: 'Miyazaki' },
            { rest: '090-1234-5678', note: 'cep; 080 ve 070 de öyle, yer göstermez', dim: true },
            { rest: '0120-123-456', note: 'ücretsiz hat, yer göstermez', dim: true }
          ]
        },
        decoder: {
          placeholder: 'Numaranın başını ya da şehri yaz',
          hint: 'Örnek: 0172, 045-123-4567, Kobe',
          noHit: 'Bu başlangıçla bir alan kodu yok.',
          entries: [
            {
              key: '011',
              label: 'Hokkaido',
              sub: '011 Sapporo, 0123 Chitose, 0124 Ashibetsu, 0125 Takikawa, 0126 Iwamizawa, 0133 Ishikari, 0134 Otaru, 0135 Yoichi, 0136 Kutchan, 0137 Yakumo, 0138 Hakodate, 0139 Matsumae, 0142 Date, 0143 Muroran, 0144 Tomakomai, 0145 Mukawa, 0146 Shinhidaka, 0152 Abashiri, 0153 Nemuro, 0154 Kushiro, 0155 Obihiro, 0156 Shintoku, 0157 Kitami, 0158 Monbetsu, 0162 Wakkanai, 0163 Esashi, 0164 Rumoi, 0165 Shibetsu, 0166 Asahikawa, 0167 Furano.',
              main: '011–016',
              ids: ['hokkaido'],
              keys: ['012', '013', '014', '015', '016'],
              short: '011 Sapporo, 0123 Chitose, 0124 Ashibetsu'
            },
            { key: '017', label: 'Aomori', sub: '017 Aomori, 0172 Hirosaki, 0173 Goshogawara, 0174 Sotogahama, 0175 Mutsu, 0176 Towada, 0178 Hachinohe, 0179 Sannohe.', main: '017', ids: ['aomori'], short: '017 Aomori, 0172 Hirosaki, 0173 Goshogawara' },
            { key: '018', label: 'Akita', sub: '018 Akita, 0182 Yokote, 0183 Yuzawa, 0184 Yurihonjo, 0185 Noshiro, 0186 Odate, 0187 Daisen.', main: '018', ids: ['akita'], short: '018 Akita, 0182 Yokote, 0183 Yuzawa' },
            {
              key: '019',
              label: 'Iwate',
              sub: '019 Morioka, 0191 Ichinoseki, 0192 Ofunato, 0193 Kamaishi, 0194 Kuji, 0195 Ninohe, 0197 Kitakami, 0198 Hanamaki.',
              main: '019',
              ids: ['iwate'],
              short: '019 Morioka, 0191 Ichinoseki, 0192 Ofunato'
            },
            { key: '022', label: 'Miyagi', sub: '022 Sendai, 0220 Tome, 0223 Iwanuma, 0224 Kakuda, 0225 Ishinomaki, 0226 Kesennuma, 0228 Kurihara, 0229 Osaki.', main: '022', ids: ['miyagi'], short: '022 Sendai, 0220 Tome, 0223 Iwanuma, 0224 Kakuda' },
            { key: '023', label: 'Yamagata', sub: '023 Yamagata, 0233 Shinjo, 0234 Sakata, 0235 Tsuruoka, 0237 Murayama, 0238 Yonezawa.', main: '023', ids: ['yamagata'], short: '023 Yamagata, 0233 Shinjo, 0234 Sakata' },
            {
              key: '024',
              label: 'Fukushima',
              sub: '024 Fukushima, Koriyama, 0240 Futaba, 0241 Kitakata, 0242 Aizuwakamatsu, 0243 Nihonmatsu, 0244 Minamisoma, 0246 Iwaki, 0247 Tamura, 0248 Sukagawa.',
              main: '024',
              ids: ['fukushima'],
              short: '024 Fukushima, Koriyama, 0240 Futaba'
            },
            { key: '025', label: 'Niigata', sub: '025 Niigata, 0250 Gosen, 0254 Murakami, 0255 Myoko, 0256 Sanjo, 0257 Kashiwazaki, 0258 Nagaoka, 0259 Sado.', main: '025', ids: ['niigata'], short: '025 Niigata, 0250 Gosen, 0254 Murakami, 0255 Myoko' },
            { key: '026', label: 'Nagano', sub: '026 Nagano, 0260 Anan, 0261 Omachi, 0263 Matsumoto, 0264 Kiso, 0265 Iida, 0266 Suwa, 0267 Saku, 0268 Ueda, 0269 Iiyama.', main: '026', ids: ['nagano'], short: '026 Nagano, 0260 Anan, 0261 Omachi, 0263 Matsumoto' },
            { key: '027', label: 'Gunma', sub: '027 Maebashi, Takasaki, 0270 Isesaki, 0274 Fujioka, 0276 Ota, 0277 Kiryu, 0278 Numata, 0279 Shibukawa.', main: '027', ids: ['gunma'], short: '027 Maebashi, Takasaki, 0270 Isesaki, 0274 Fujioka' },
            { key: '028', label: 'Tochigi', sub: '028 Utsunomiya, 0280 Koga (Ibaraki), 0282 Tochigi, 0283 Sano, 0284 Ashikaga, 0285 Moka, 0287 Otawara, 0288 Nikko, 0289 Kanuma.', main: '028', ids: ['tochigi'], short: '028 Utsunomiya, 0280 Koga, 0282 Tochigi, 0283 Sano' },
            { key: '029', label: 'Ibaraki', sub: '029 Mito, Tsukuba, 0291 Hokota, 0293 Takahagi, 0294 Hitachi, 0295 Hitachiomiya, 0296 Chikusei, 0297 Ryugasaki, 0299 Ishioka.', main: '029', ids: ['ibaraki'], short: '029 Mito, Tsukuba, 0291 Hokota, 0293 Takahagi' },
            { key: '03', label: 'Tokyo', sub: '03 Tokyo’nun merkezi.', main: '03', ids: ['tokyo'], short: '03 Tokyo’nun merkezi' },
            { key: '04', label: 'Saitama, Chiba', sub: '04-2 Tokorozawa (Saitama), 04-7 Kashiwa (Chiba).', main: '04', ids: ['saitama', 'chiba'], short: '04-2 Tokorozawa, 04-7 Kashiwa' },
            {
              key: '042',
              label: 'Tokyo, Kanagawa',
              sub: '042 Hachioji ve Tokyo’nun batısı, Sagamihara (Kanagawa), 0422 Mitaka, 0428 Ome.',
              main: '042',
              ids: ['tokyo', 'kanagawa'],
              short: '042 Hachioji ve Tokyo’nun batısı, Sagamihara'
            },
            { key: '043', label: 'Chiba', sub: '043 Chiba, 0436 Ichihara, 0438 Kisarazu, 0439 Futtsu.', main: '043', ids: ['chiba'], short: '043 Chiba, 0436 Ichihara, 0438 Kisarazu' },
            { key: '044', label: 'Kanagawa', sub: '044 Kawasaki.', main: '044', ids: ['kanagawa'], short: '044 Kawasaki' },
            { key: '045', label: 'Kanagawa', sub: '045 Yokohama.', main: '045', ids: ['kanagawa'], short: '045 Yokohama' },
            { key: '046', label: 'Kanagawa', sub: '046 Yokosuka, Atsugi, 0460 Hakone, 0463 Hiratsuka, 0465 Odawara, 0466 Fujisawa, 0467 Kamakura.', main: '046', ids: ['kanagawa'], short: '046 Yokosuka, Atsugi, 0460 Hakone, 0463 Hiratsuka' },
            { key: '047', label: 'Chiba', sub: '047 Funabashi, 0470 Katsuura, 0475 Mobara, 0476 Narita, 0478 Katori, 0479 Asahi.', main: '047', ids: ['chiba'], short: '047 Funabashi, 0470 Katsuura, 0475 Mobara' },
            { key: '048', label: 'Saitama', sub: '048 Saitama, Kawaguchi, 0480 Kuki.', main: '048', ids: ['saitama'], short: '048 Saitama, Kawaguchi, 0480 Kuki' },
            { key: '049', label: 'Saitama', sub: '049 Kawagoe, 0493 Higashimatsuyama, 0494 Chichibu, 0495 Honjo.', main: '049', ids: ['saitama'], short: '049 Kawagoe, 0493 Higashimatsuyama, 0494 Chichibu' },
            { key: '052', label: 'Aichi', sub: '052 Nagoya.', main: '052', ids: ['aichi'], short: '052 Nagoya' },
            {
              key: '053',
              label: 'Shizuoka, Aichi',
              sub: '053 Hamamatsu, 0531 Tahara (Aichi), 0532 Toyohashi (Aichi), 0533 Gamagori (Aichi), 0536 Shinshiro (Aichi), 0537 Kakegawa, 0538 Iwata.',
              main: '053',
              ids: ['shizuoka', 'aichi'],
              short: '053 Hamamatsu, 0531 Tahara, 0532 Toyohashi'
            },
            { key: '054', label: 'Shizuoka', sub: '054 Shizuoka, 0544 Fujinomiya, 0545 Fuji, 0547 Shimada, 0548 Makinohara.', main: '054', ids: ['shizuoka'], short: '054 Shizuoka, 0544 Fujinomiya, 0545 Fuji' },
            {
              key: '055',
              label: 'Yamanashi, Shizuoka',
              sub: '055 Kofu ve Numazu (Shizuoka), 0550 Gotemba (Shizuoka), 0551 Nirasaki, 0553 Koshu, 0554 Otsuki, 0555 Fujiyoshida, 0556 Minobu, 0557 Ito (Shizuoka), 0558 Shimoda (Shizuoka).',
              main: '055',
              ids: ['yamanashi', 'shizuoka'],
              short: '055 Kofu ve Numazu, 0550 Gotemba, 0551 Nirasaki'
            },
            { key: '056', label: 'Aichi', sub: '0561 Seto, 0562 Obu, 0563 Nishio, 0564 Okazaki, 0565 Toyota, 0566 Anjo, 0567 Tsushima, 0568 Kasugai, 0569 Handa.', main: '056', ids: ['aichi'], short: '0561 Seto, 0562 Obu, 0563 Nishio, 0564 Okazaki' },
            { key: '057', label: 'Gifu', sub: '0572 Tajimi, 0573 Nakatsugawa, 0574 Minokamo, 0575 Mino, 0576 Gero, 0577 Takayama, 0578 Hida.', main: '057', ids: ['gifu'], short: '0572 Tajimi, 0573 Nakatsugawa, 0574 Minokamo' },
            { key: '058', label: 'Gifu, Aichi', sub: '058 Gifu, 0584 Ogaki, 0585 Ibi, 0586 Ichinomiya (Aichi), 0587 Inazawa (Aichi).', main: '058', ids: ['gifu', 'aichi'], short: '058 Gifu, 0584 Ogaki, 0585 Ibi, 0586 Ichinomiya' },
            { key: '059', label: 'Mie', sub: '059 Tsu, Yokkaichi, 0594 Kuwana, 0595 Nabari, 0596 Ise, 0597 Owase, 0598 Matsusaka, 0599 Toba.', main: '059', ids: ['mie'], short: '059 Tsu, Yokkaichi, 0594 Kuwana, 0595 Nabari' },
            { key: '06', label: 'Osaka', sub: '06 Osaka; yanındaki Amagasaki (Hyogo) da 06 kullanır.', main: '06', ids: ['osaka'], short: '06 Osaka; yanındaki Amagasaki da 06 kullanır' },
            { key: '072', label: 'Osaka', sub: '072 Sakai, Hirakata, Itami (Hyogo), 0721 Kawachinagano, 0725 Izumi.', main: '072', ids: ['osaka'], short: '072 Sakai, Hirakata, Itami, 0721 Kawachinagano' },
            { key: '073', label: 'Wakayama', sub: '073 Wakayama, 0735 Shingu, 0736 Hashimoto, 0737 Arida, 0738 Gobo, 0739 Tanabe.', main: '073', ids: ['wakayama'], short: '073 Wakayama, 0735 Shingu, 0736 Hashimoto' },
            {
              key: '074',
              label: 'Nara, Shiga',
              sub: '0740 Takashima (Shiga), 0742 Nara, 0743 Ikoma, 0744 Kashihara, 0745 Yamatotakada, 0746 Yoshino, 0747 Gojo, 0748 Omihachiman (Shiga), 0749 Hikone (Shiga).',
              main: '074',
              ids: ['nara', 'shiga'],
              short: '0740 Takashima, 0742 Nara, 0743 Ikoma'
            },
            { key: '075', label: 'Kyoto', sub: '075 Kyoto.', main: '075', ids: ['kyoto'], short: '075 Kyoto' },
            {
              key: '076',
              label: 'Toyama, Ishikawa',
              sub: '076 Toyama ve Kanazawa (Ishikawa), 0761 Komatsu (Ishikawa), 0763 Tonami, 0765 Uozu, 0766 Takaoka, 0767 Nanao (Ishikawa), 0768 Wajima (Ishikawa).',
              main: '076',
              ids: ['toyama', 'ishikawa'],
              short: '076 Toyama ve Kanazawa, 0761 Komatsu, 0763 Tonami'
            },
            {
              key: '077',
              label: 'Shiga, Kyoto, Fukui',
              sub: '077 Otsu (Shiga), 0770 Tsuruga (Fukui), 0771 Kameoka (Kyoto), 0772 Miyazu (Kyoto), 0773 Fukuchiyama (Kyoto), 0774 Uji (Kyoto), 0776 Fukui, 0778 Sabae (Fukui), 0779 Katsuyama (Fukui).',
              main: '077',
              ids: ['shiga', 'kyoto', 'fukui'],
              short: '077 Otsu, 0770 Tsuruga, 0771 Kameoka, 0772 Miyazu'
            },
            { key: '078', label: 'Hyogo', sub: '078 Kobe.', main: '078', ids: ['hyogo'], short: '078 Kobe' },
            { key: '079', label: 'Hyogo', sub: '079 Himeji, 0790 Kasai, 0791 Tatsuno, 0794 Miki, 0795 Nishiwaki, 0796 Toyooka, 0797 Ashiya, 0798 Nishinomiya, 0799 Awaji.', main: '079', ids: ['hyogo'], short: '079 Himeji, 0790 Kasai, 0791 Tatsuno, 0794 Miki' },
            { key: '082', label: 'Hiroshima, Yamaguchi', sub: '082 Hiroshima, 0820 Yanai (Yamaguchi), 0823 Kure, 0824 Miyoshi, 0826 Akitakata, 0827 Iwakuni (Yamaguchi), 0829 Hatsukaichi.', main: '082', ids: ['hiroshima', 'yamaguchi'], short: '082 Hiroshima, 0820 Yanai, 0823 Kure, 0824 Miyoshi' },
            {
              key: '083',
              label: 'Yamaguchi',
              sub: '083 Yamaguchi, Shimonoseki, 0833 Kudamatsu, 0834 Shunan, 0835 Hofu, 0836 Ube, 0837 Nagato, 0838 Hagi.',
              main: '083',
              ids: ['yamaguchi'],
              short: '083 Yamaguchi, Shimonoseki, 0833 Kudamatsu'
            },
            { key: '084', label: 'Hiroshima', sub: '084 Fukuyama, 0845 Innoshima, 0846 Takehara, 0847 Fuchu, 0848 Mihara.', main: '084', ids: ['hiroshima'], short: '084 Fukuyama, 0845 Innoshima, 0846 Takehara' },
            {
              key: '085',
              label: 'Shimane, Tottori',
              sub: '0852 Matsue, 0853 Izumo, 0854 Yasugi, 0855 Hamada, 0856 Masuda, 0857 Tottori, 0858 Kurayoshi (Tottori), 0859 Yonago (Tottori).',
              main: '085',
              ids: ['shimane', 'tottori'],
              short: '0852 Matsue, 0853 Izumo, 0854 Yasugi, 0855 Hamada'
            },
            {
              key: '086',
              label: 'Okayama',
              sub: '086 Okayama, Kurashiki, 0863 Tamano, 0865 Kasaoka, 0866 Soja, 0867 Niimi, 0868 Tsuyama, 0869 Bizen.',
              main: '086',
              ids: ['okayama'],
              short: '086 Okayama, Kurashiki, 0863 Tamano, 0865 Kasaoka'
            },
            { key: '087', label: 'Kagawa', sub: '087 Takamatsu, 0875 Kanonji, 0877 Marugame, 0879 Higashikagawa.', main: '087', ids: ['kagawa'], short: '087 Takamatsu, 0875 Kanonji, 0877 Marugame' },
            {
              key: '088',
              label: 'Tokushima, Kochi',
              sub: '088 Tokushima ve Kochi, 0880 Shimanto (Kochi), 0883 Mima (Tokushima), 0884 Anan (Tokushima), 0885 Komatsushima (Tokushima), 0887 Aki (Kochi), 0889 Susaki (Kochi).',
              main: '088',
              ids: ['tokushima', 'kochi'],
              short: '088 Tokushima ve Kochi, 0880 Shimanto, 0883 Mima'
            },
            { key: '089', label: 'Ehime', sub: '089 Matsuyama, 0892 Kumakogen, 0893 Ozu, 0894 Yawatahama, 0895 Uwajima, 0896 Shikokuchuo, 0897 Niihama, 0898 Imabari.', main: '089', ids: ['ehime'], short: '089 Matsuyama, 0892 Kumakogen, 0893 Ozu' },
            { key: '092', label: 'Fukuoka', sub: '092 Fukuoka, 0920 Tsushima ve Iki adaları (Nagasaki).', main: '092', ids: ['fukuoka'], short: '092 Fukuoka, 0920 Tsushima ve Iki adaları' },
            { key: '093', label: 'Fukuoka', sub: '093 Kitakyushu, 0930 Yukuhashi.', main: '093', ids: ['fukuoka'], short: '093 Kitakyushu, 0930 Yukuhashi' },
            {
              key: '094',
              label: 'Fukuoka, Saga',
              sub: '0940 Munakata, 0942 Kurume ve Tosu (Saga), 0943 Yame, 0944 Omuta, 0946 Asakura, 0947 Tagawa, 0948 Iizuka, 0949 Nogata.',
              main: '094',
              ids: ['fukuoka', 'saga'],
              short: '0940 Munakata, 0942 Kurume ve Tosu, 0943 Yame'
            },
            {
              key: '095',
              label: 'Nagasaki, Saga',
              sub: '095 Nagasaki, 0950 Hirado, 0952 Saga, 0954 Takeo (Saga), 0955 Karatsu (Saga), 0956 Sasebo, 0957 Isahaya, 0959 Goto.',
              main: '095',
              ids: ['nagasaki', 'saga'],
              short: '095 Nagasaki, 0950 Hirado, 0952 Saga, 0954 Takeo'
            },
            { key: '096', label: 'Kumamoto', sub: '096 Kumamoto, 0964 Uto, 0965 Yatsushiro, 0966 Hitoyoshi, 0967 Aso, 0968 Kikuchi, 0969 Amakusa.', main: '096', ids: ['kumamoto'], short: '096 Kumamoto, 0964 Uto, 0965 Yatsushiro' },
            { key: '097', label: 'Oita', sub: '097 Oita, 0972 Saiki, 0973 Hita, 0974 Taketa, 0977 Beppu, 0978 Usa, 0979 Nakatsu ve Buzen (Fukuoka).', main: '097', ids: ['oita'], short: '097 Oita, 0972 Saiki, 0973 Hita, 0974 Taketa' },
            {
              key: '098',
              label: 'Okinawa, Miyazaki',
              sub: '098 Naha, 0980 Nago, Ishigaki, 0982 Hyuga (Miyazaki), 0983 Saito (Miyazaki), 0984 Kobayashi (Miyazaki), 0985 Miyazaki, 0986 Miyakonojo (Miyazaki), 0987 Nichinan (Miyazaki).',
              main: '098',
              ids: ['okinawa', 'miyazaki'],
              short: '098 Naha, 0980 Nago, Ishigaki, 0982 Hyuga'
            },
            { key: '099', label: 'Kagoshima', sub: '099 Kagoshima, 0993 Ibusuki, 0994 Kanoya, 0995 Kirishima, 0996 Satsumasendai, 0997 Amami.', main: '099', ids: ['kagoshima'], short: '099 Kagoshima, 0993 Ibusuki, 0994 Kanoya' }
          ]
        },
        bandsTitle: 'İlk iki haneye göre',
        bands: [
          { key: '01x', title: 'Hokkaido ve kuzey Tohoku', sub: '', ids: ['hokkaido', 'aomori', 'iwate', 'akita'] },
          { key: '02x', title: 'Güney Tohoku, Niigata, Nagano ve kuzey Kanto', sub: '', ids: ['miyagi', 'yamagata', 'fukushima', 'ibaraki', 'tochigi', 'gunma', 'niigata', 'nagano'] },
          { key: '03', title: 'Tokyo', sub: '', ids: ['tokyo'] },
          { key: '04x', title: 'Tokyo çevresi', sub: '', ids: ['saitama', 'chiba', 'kanagawa'] },
          { key: '05x', title: 'Nagoya çevresi: Tokai ve Yamanashi', sub: '', ids: ['yamanashi', 'gifu', 'shizuoka', 'aichi', 'mie'] },
          { key: '06', title: 'Osaka', sub: '', ids: ['osaka'] },
          { key: '07x', title: 'Kansai ve Hokuriku', sub: '', ids: ['toyama', 'ishikawa', 'fukui', 'shiga', 'kyoto', 'hyogo', 'nara', 'wakayama'] },
          { key: '08x', title: 'Chugoku ve Shikoku', sub: '', ids: ['tottori', 'shimane', 'okayama', 'hiroshima', 'yamaguchi', 'tokushima', 'kagawa', 'ehime', 'kochi'] },
          { key: '09x', title: 'Kyushu ve Okinawa', sub: '', ids: ['fukuoka', 'saga', 'nagasaki', 'kumamoto', 'oita', 'miyazaki', 'kagoshima', 'okinawa'] }
        ],
        lists: [
          {
            title: '01 ile başlayanlar',
            cols: 2,
            rows: [
              { key: '011–016', title: 'Hokkaido', sub: '', ids: ['hokkaido'] },
              { key: '017', title: 'Aomori', sub: '', ids: ['aomori'] },
              { key: '018', title: 'Akita', sub: '', ids: ['akita'] },
              { key: '019', title: 'Iwate', sub: '', ids: ['iwate'] }
            ]
          },
          {
            title: '02 ile başlayanlar',
            cols: 2,
            rows: [
              { key: '022', title: 'Miyagi', sub: '', ids: ['miyagi'] },
              { key: '023', title: 'Yamagata', sub: '', ids: ['yamagata'] },
              { key: '024', title: 'Fukushima', sub: '', ids: ['fukushima'] },
              { key: '025', title: 'Niigata', sub: '', ids: ['niigata'] },
              { key: '026', title: 'Nagano', sub: '', ids: ['nagano'] },
              { key: '027', title: 'Gunma', sub: '', ids: ['gunma'] },
              { key: '028', title: 'Tochigi', sub: '', ids: ['tochigi'] },
              { key: '029', title: 'Ibaraki', sub: '', ids: ['ibaraki'] }
            ]
          },
          {
            title: '04 ile başlayanlar',
            cols: 2,
            rows: [
              { key: '04', title: 'Saitama, Chiba', sub: '04-2 Tokorozawa, 04-7 Kashiwa', ids: ['saitama', 'chiba'] },
              { key: '042', title: 'Tokyo, Kanagawa', sub: '', ids: ['tokyo', 'kanagawa'] },
              { key: '043', title: 'Chiba', sub: '', ids: ['chiba'] },
              { key: '044', title: 'Kanagawa', sub: '', ids: ['kanagawa'] },
              { key: '045', title: 'Kanagawa', sub: '', ids: ['kanagawa'] },
              { key: '046', title: 'Kanagawa', sub: '', ids: ['kanagawa'] },
              { key: '047', title: 'Chiba', sub: '', ids: ['chiba'] },
              { key: '048', title: 'Saitama', sub: '', ids: ['saitama'] },
              { key: '049', title: 'Saitama', sub: '', ids: ['saitama'] }
            ]
          },
          {
            title: '05 ile başlayanlar',
            cols: 2,
            rows: [
              { key: '052', title: 'Aichi', sub: '', ids: ['aichi'] },
              { key: '053', title: 'Shizuoka, Aichi', sub: '', ids: ['shizuoka', 'aichi'] },
              { key: '054', title: 'Shizuoka', sub: '', ids: ['shizuoka'] },
              { key: '055', title: 'Yamanashi, Shizuoka', sub: '', ids: ['yamanashi', 'shizuoka'] },
              { key: '056', title: 'Aichi', sub: '', ids: ['aichi'] },
              { key: '057', title: 'Gifu', sub: '', ids: ['gifu'] },
              { key: '058', title: 'Gifu, Aichi', sub: '', ids: ['gifu', 'aichi'] },
              { key: '059', title: 'Mie', sub: '', ids: ['mie'] }
            ]
          },
          {
            title: '07 ile başlayanlar',
            cols: 2,
            rows: [
              { key: '072', title: 'Osaka', sub: '', ids: ['osaka'] },
              { key: '073', title: 'Wakayama', sub: '', ids: ['wakayama'] },
              { key: '074', title: 'Nara, Shiga', sub: '', ids: ['nara', 'shiga'] },
              { key: '075', title: 'Kyoto', sub: '', ids: ['kyoto'] },
              { key: '076', title: 'Toyama, Ishikawa', sub: '', ids: ['toyama', 'ishikawa'] },
              { key: '077', title: 'Shiga, Kyoto, Fukui', sub: '', ids: ['shiga', 'kyoto', 'fukui'] },
              { key: '078', title: 'Hyogo', sub: '', ids: ['hyogo'] },
              { key: '079', title: 'Hyogo', sub: '', ids: ['hyogo'] }
            ]
          },
          {
            title: '08 ile başlayanlar',
            cols: 2,
            rows: [
              { key: '082', title: 'Hiroshima, Yamaguchi', sub: '', ids: ['hiroshima', 'yamaguchi'] },
              { key: '083', title: 'Yamaguchi', sub: '', ids: ['yamaguchi'] },
              { key: '084', title: 'Hiroshima', sub: '', ids: ['hiroshima'] },
              { key: '085', title: 'Shimane, Tottori', sub: '', ids: ['shimane', 'tottori'] },
              { key: '086', title: 'Okayama', sub: '', ids: ['okayama'] },
              { key: '087', title: 'Kagawa', sub: '', ids: ['kagawa'] },
              { key: '088', title: 'Tokushima, Kochi', sub: '', ids: ['tokushima', 'kochi'] },
              { key: '089', title: 'Ehime', sub: '', ids: ['ehime'] }
            ]
          },
          {
            title: '09 ile başlayanlar',
            cols: 2,
            rows: [
              { key: '092', title: 'Fukuoka', sub: '', ids: ['fukuoka'] },
              { key: '093', title: 'Fukuoka', sub: '', ids: ['fukuoka'] },
              { key: '094', title: 'Fukuoka, Saga', sub: '', ids: ['fukuoka', 'saga'] },
              { key: '095', title: 'Nagasaki, Saga', sub: '', ids: ['nagasaki', 'saga'] },
              { key: '096', title: 'Kumamoto', sub: '', ids: ['kumamoto'] },
              { key: '097', title: 'Oita', sub: '', ids: ['oita'] },
              { key: '098', title: 'Okinawa, Miyazaki', sub: '', ids: ['okinawa', 'miyazaki'] },
              { key: '099', title: 'Kagoshima', sub: '', ids: ['kagoshima'] }
            ]
          }
        ],
        visuals: [
          { id: 'jp-tel', title: 'Dükkân tabelasında', sub: 'Numara tabelanın altında ya da yanında durur. Burada 0532 yazıyor: ilk üç hane 053, Hamamatsu ile Toyohashi çevresi.', set: 'jp-0532', ids: ['aichi'] }
        ],
        drillPreset: 'code',
        mapMode: 'code',
        labelMode: 'code'
      },
      {
        key: 'elektrik',
        navLabel: 'Direk levhası',
        photo: 'jp-toh-1',
        icon: 'bolt',
        drillPreset: 'elektrik',
        mapMode: 'util',
        labelMode: 'short',
        title: 'Direk levhaları',
        lead: 'Elektriği on bölge şirketi dağıtır ve her birinin direk levhası farklıdır. Yazıyı okuman gerekmez; levhanın biçimine, yazının yönüne ve hizasına bak.',
        desc: 'Direğin üstündeki levhanın biçiminden bölge.',
        decoder: {
          search: false,
          entries: [
            {
              key: '北海道電力',
              label: 'Hokkaido',
              sub: 'Üstte küçük iki haneli sayılar, altta iki büyük numara. Yanındaki telefon levhası çoğunlukla sarı.',
              short: 'Üstte küçük iki haneli sayılar, altta iki büyük numara. Yanındaki telefon levhası çoğunlukla sarı.',
              main: 'Hokkaido levhası',
              art: 'jp-hkd',
              ids: ['hokkaido']
            },
            {
              key: '東北電力',
              label: 'Tohoku, Niigata',
              sub: 'Yatay levha; solda logo ve kanji, altta büyük sayı.',
              short: 'Yatay levha; solda logo ve kanji, altta büyük sayı.',
              main: 'Tohoku levhası',
              art: 'jp-toh',
              ids: ['aomori', 'iwate', 'miyagi', 'akita', 'yamagata', 'fukushima', 'niigata']
            },
            {
              key: '東京電力',
              label: 'Kanto, Yamanashi, Shizuoka’nın doğusu',
              sub: 'Dikey beyaz levha, kanji yan yana yazılır. Koyu mavi ve el yazılı gri levhalar da yalnızca burada.',
              short: 'Dikey beyaz levha, kanji yan yana yazılır. Koyu mavi ve el yazılı gri levhalar da yalnızca burada.',
              main: 'Kanto levhası',
              art: 'jp-tep',
              ids: ['ibaraki', 'tochigi', 'gunma', 'saitama', 'chiba', 'tokyo', 'kanagawa', 'yamanashi', 'shizuoka']
            },
            {
              key: '中部電力',
              label: 'Aichi, Nagano, Gifu, Mie, Shizuoka',
              sub: 'Köşeleri yuvarlak; başka hiçbir yerde yok. Eskileri açık turuncu, yenileri beyaz.',
              short: 'Köşeleri yuvarlak; başka hiçbir yerde yok. Eskileri açık turuncu, yenileri beyaz.',
              main: 'Aichi levhası',
              art: 'jp-chu',
              ids: ['aichi', 'nagano', 'gifu', 'mie', 'shizuoka']
            },
            {
              key: '北陸電力',
              label: 'Toyama, Ishikawa, Fukui',
              sub: 'Yatay levha, sol üstte dört haneli sayı. 0–3 ile başlarsa Toyama, 4–7 Ishikawa, 8–9 Fukui.',
              short: 'Yatay levha, sol üstte dört haneli sayı. 0–3 ile başlarsa Toyama, 4–7 Ishikawa, 8–9 Fukui.',
              main: 'Toyama levhası',
              art: 'jp-hrk',
              ids: ['toyama', 'ishikawa', 'fukui', 'gifu']
            },
            {
              key: '関西電力',
              label: 'Kansai',
              sub: 'Dikey levha, yazı alt alta. Chugoku’nun bazı yerlerinde de çıkar.',
              short: 'Dikey levha, yazı alt alta. Chugoku’nun bazı yerlerinde de çıkar.',
              main: 'Kansai levhası',
              art: 'jp-kan',
              ids: ['shiga', 'kyoto', 'osaka', 'hyogo', 'nara', 'wakayama', 'fukui', 'mie', 'gifu']
            },
            {
              key: '中国電力',
              label: 'Chugoku',
              sub: 'Yatay katakana, sağa yaslı. Aynı direkte üç ya da daha çok levha olabilir.',
              short: 'Yatay katakana, sağa yaslı. Aynı direkte üç ya da daha çok levha olabilir.',
              main: 'Chugoku levhası',
              art: 'jp-chg',
              ids: ['tottori', 'shimane', 'okayama', 'hiroshima', 'yamaguchi']
            },
            {
              key: '四国電力',
              label: 'Shikoku',
              sub: 'Yatay katakana, sola yaslı; üstte dört parçalı logo. Levhalar küçüktür.',
              short: 'Yatay katakana, sola yaslı; üstte dört parçalı logo. Levhalar küçüktür.',
              main: 'Shikoku levhası',
              art: 'jp-shk',
              ids: ['tokushima', 'kagawa', 'ehime', 'kochi']
            },
            {
              key: '九州電力',
              label: 'Kyushu',
              sub: 'Tek bir katakana harfi, altında sayı.',
              short: 'Tek bir katakana harfi, altında sayı.',
              main: 'Kyushu levhası',
              art: 'jp-kyu',
              ids: ['fukuoka', 'saga', 'nagasaki', 'kumamoto', 'oita', 'miyazaki', 'kagoshima']
            },
            {
              key: '沖縄電力',
              label: 'Okinawa',
              sub: 'Satırları çizgiyle ayrılmış levha; direkte üç levha olur.',
              short: 'Satırları çizgiyle ayrılmış levha; direkte üç levha olur.',
              main: 'Okinawa levhası',
              art: 'jp-oki',
              ids: ['okinawa']
            }
          ]
        },
        bandsTitle: 'On levha',
        bands: [
          { key: '北海道電力', art: 'jp-hkd', title: 'Hokkaido', sub: 'Üstte küçük iki haneli sayılar, altta iki büyük numara. Yanındaki telefon levhası çoğunlukla sarı.', ids: ['hokkaido'] },
          { key: '東北電力', art: 'jp-toh', title: 'Tohoku, Niigata', sub: 'Yatay levha; solda logo ve kanji, altta büyük sayı.', ids: ['aomori', 'iwate', 'miyagi', 'akita', 'yamagata', 'fukushima', 'niigata'] },
          {
            key: '東京電力',
            art: 'jp-tep',
            title: 'Kanto, Yamanashi, Shizuoka’nın doğusu',
            sub: 'Dikey beyaz levha, kanji yan yana yazılır. Koyu mavi ve el yazılı gri levhalar da yalnızca burada.',
            ids: ['ibaraki', 'tochigi', 'gunma', 'saitama', 'chiba', 'tokyo', 'kanagawa', 'yamanashi', 'shizuoka']
          },
          { key: '中部電力', art: 'jp-chu', title: 'Aichi, Nagano, Gifu, Mie, Shizuoka', sub: 'Köşeleri yuvarlak; başka hiçbir yerde yok. Eskileri açık turuncu, yenileri beyaz.', ids: ['aichi', 'nagano', 'gifu', 'mie', 'shizuoka'] },
          { key: '北陸電力', art: 'jp-hrk', title: 'Toyama, Ishikawa, Fukui', sub: 'Yatay levha, sol üstte dört haneli sayı. 0–3 ile başlarsa Toyama, 4–7 Ishikawa, 8–9 Fukui.', ids: ['toyama', 'ishikawa', 'fukui', 'gifu'] },
          { key: '関西電力', art: 'jp-kan', title: 'Kansai', sub: 'Dikey levha, yazı alt alta. Chugoku’nun bazı yerlerinde de çıkar.', ids: ['shiga', 'kyoto', 'osaka', 'hyogo', 'nara', 'wakayama', 'fukui', 'mie', 'gifu'] },
          { key: '中国電力', art: 'jp-chg', title: 'Chugoku', sub: 'Yatay katakana, sağa yaslı. Aynı direkte üç ya da daha çok levha olabilir.', ids: ['tottori', 'shimane', 'okayama', 'hiroshima', 'yamaguchi'] },
          { key: '四国電力', art: 'jp-shk', title: 'Shikoku', sub: 'Yatay katakana, sola yaslı; üstte dört parçalı logo. Levhalar küçüktür.', ids: ['tokushima', 'kagawa', 'ehime', 'kochi'] },
          { key: '九州電力', art: 'jp-kyu', title: 'Kyushu', sub: 'Tek bir katakana harfi, altında sayı.', ids: ['fukuoka', 'saga', 'nagasaki', 'kumamoto', 'oita', 'miyazaki', 'kagoshima'] },
          { key: '沖縄電力', art: 'jp-oki', title: 'Okinawa', sub: 'Satırları çizgiyle ayrılmış levha; direkte üç levha olur.', ids: ['okinawa'] }
        ],
        rulesTitle: 'Dikkat et',
        rules: [
          {
            title: 'Şirketin bölgesi her zaman haritadaki bölge değildir',
            body: 'Niigata Tohoku’nun, Yamanashi ve Shizuoka’nın doğusu Tokyo’nun levhasını kullanır. Gifu, Mie ve Fukui’de iki ya da üç şirket vardır.',
            ids: ['niigata', 'yamanashi', 'shizuoka', 'gifu', 'mie', 'fukui']
          },
          {
            title: 'Gövdedeki şerit',
            body: 'Düz sarı-siyah dikey şerit her yerde var. Farklı olanlar, bir topluluk rehberine göre:',
            traps: [
              ['Eğri, çapraz sarı bant', 'Hokuriku'],
              ['Çapraz çizgi, üstte ve altta sarı yazı', 'Chubu'],
              ['Gri ve beyaz yansıtıcı', 'Tohoku'],
              ['Dört yansıtıcı, üstte sarı yazı', 'Chugoku'],
              ['Altı yansıtıcı, küçük şerit', 'Shikoku'],
              ['Ortada koyu, kabartmalı yansıtıcı', 'Kyushu ve Okinawa']
            ]
          }
        ],
        visuals: [
          {
            id: 'jp-direk',
            title: 'Levha direğin neresinde?',
            sub: 'Sarı-siyah şeridin üstünde. İki levha varsa üstteki elektrik şirketinindir, bölgeyi o söyler; alttaki telefonundur.',
            set: 'jp-direk',
            ids: ['kyoto', 'ishikawa'],
            quiz: false
          },
          { id: 'jp-toh-foto', title: 'Tohoku levhası', sub: 'Sarı da olabilir. Solda logo, yanında hat adı.', set: 'jp-toh', ids: ['aomori', 'iwate', 'miyagi', 'akita', 'yamagata', 'fukushima', 'niigata'], quiz: false }
        ],
        ask: 'Bu direk levhası nerede görülür?',
        bandsNote: 'Çizimler şematiktir; sayı ve adlar örnektir.'
      }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
