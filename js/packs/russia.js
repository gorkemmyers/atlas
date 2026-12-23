/* packs/russia.js — Rusya: federal yol numaraları (haritada çizgi olarak da), cumhuriyetlerdeki ek harfler, bölgesel görünüm.
   Şema ve kurallar: KURALLAR.md. Bu dosya veridir: uydurma alan yok, olmayan bilgi boş kalır. */
(function (g) {
  'use strict';
  g.registerCountryPack({
    id: 'russia',
    name: 'Rusya',
    code: 'RU',
    area: 'Avrupa ve Avrasya',
    tone: 'indigo',
    sample: 'М-7',
    kunye: [['Trafik', 'Sağdan akar'], ['Yazı', 'Kiril'], ['İnternet adresi', '.ru'], ['Telefon', '+7']],
    geoVar: 'RU_GEO',
    themeId: 'ru',
    themeCfg: {
      aria: 'Rusya haritası. Yakınlaştırmak için + ve - tuşları, kaydırmak için ok tuşları.',
      fit: 'Tüm Rusya’yı göster',
      wrap360: true,
      grid: { lat: [40, 80, 10], lon: [20, 190, 20], txt: [44, 76, 8], refLon: 90, refLat: 60 },
      excludeWorld: ['Russia'],
      bg: [
        [24, 64.5, 'FİNLANDİYA', 'c'],
        [31.5, 49, 'UKRAYNA', 'c'],
        [28, 53.8, 'BELARUS', 'c'],
        [67, 48, 'KAZAKİSTAN', 'c'],
        [103, 46.5, 'MOĞOLİSTAN', 'c'],
        [122, 45, 'ÇİN', 'c'],
        [19, 55.8, 'Baltık Denizi', 's'],
        [34, 43.3, 'Karadeniz', 's'],
        [50.6, 41.6, 'Hazar Denizi', 's'],
        [149, 54.6, 'Ohotsk Denizi', 's'],
        [176, 57.6, 'Bering Denizi', 's']
      ]
    },
    srsPrefix: 'ru',
    simKmScale: 1100,
    maxFitZoom: 8,
    labelSize: 8.6,
    unitLabel: 'bölge',
    unitLabelCap: 'Bölge',
    placeWord: 'şehir',
    codeLabel: 'Kod',
    line: 'Yol numarası ve cumhuriyet harfleri',
    blurb: 'Manzara çoğu yerde birbirine benzer. Yeri en hızlı federal yol numarası ve cumhuriyetlerin Rusçada olmayan harfleri verir.',
    regions: [
      { id: 'cfo', tr: 'Merkez', key: 'MRK', color: 0, cue: 'Moskova ve çevresi. М ile başlayan yolların hepsi Moskova’dan çıkar.' },
      { id: 'nwfo', tr: 'Kuzeybatı', key: 'KB', color: 4, cue: 'St. Petersburg, Karelya ve Kuzey. Orman içinde iri kütük evler.' },
      { id: 'sfo', tr: 'Güney ve Kuzey Kafkasya', lbl: 'Güney, Kafkasya', key: 'GNY', color: 5, cue: 'Bozkır ve Kafkasya. Cumhuriyetlerde tabelada Ӏ harfi, köylerde ince minareli camiler, evlerin önünde sarı gaz borusu.' },
      { id: 'pfo', tr: 'İdil (Volga) boyu', lbl: 'Volga', key: 'VLG', color: 2, cue: 'Tataristan, Başkurdistan, Çuvaşistan gibi cumhuriyetlerde iki dilli tabelalar. Köylerde sarı gaz borusu.' },
      { id: 'ufo', tr: 'Ural ve Batı Sibirya', lbl: 'Ural', key: 'URL', color: 3, cue: 'Ural Dağları ve Batı Sibirya. М-5 Çelyabinsk’te biter, Р-254 doğuya devam eder.' },
      { id: 'sib', tr: 'Sibirya', key: 'SIB', color: 7, cue: 'Р-254, Р-255 ve Р-258 bir hat gibi doğuya uzanır. Buryatya ve Tuva’da Budist tapınakları.' },
      { id: 'dfo', tr: 'Uzak Doğu', key: 'UZD', color: 6, cue: 'Arabaların çoğunda direksiyon sağdadır. Kuzeyinde donmuş toprak, yerden yüksek ısıtma boruları.' }
    ],
    units: [
      { id: 'ru-mow', name: 'Moskova Şehri', short: 'Moskova', local: 'Москва', cap: 'Moskova', reg: 'cfo' },
      { id: 'ru-mos', name: 'Moskova Oblastı', short: 'Moskova Obl.', local: 'Московская обл.', cap: 'Krasnogorsk', reg: 'cfo' },
      { id: 'ru-bel', name: 'Belgorod', short: 'Belgorod', local: 'Белгородская обл.', cap: 'Belgorod', reg: 'cfo' },
      { id: 'ru-bry', name: 'Bryansk', short: 'Bryansk', local: 'Брянская обл.', cap: 'Bryansk', reg: 'cfo' },
      { id: 'ru-vla', name: 'Vladimir', short: 'Vladimir', local: 'Владимирская обл.', cap: 'Vladimir', reg: 'cfo' },
      { id: 'ru-vor', name: 'Voronej', short: 'Voronej', local: 'Воронежская обл.', cap: 'Voronej', reg: 'cfo' },
      { id: 'ru-iva', name: 'Ivanovo', short: 'Ivanovo', local: 'Ивановская обл.', cap: 'Ivanovo', reg: 'cfo' },
      { id: 'ru-klu', name: 'Kaluga', short: 'Kaluga', local: 'Калужская обл.', cap: 'Kaluga', reg: 'cfo' },
      { id: 'ru-kos', name: 'Kostroma', short: 'Kostroma', local: 'Костромская обл.', cap: 'Kostroma', reg: 'cfo' },
      { id: 'ru-krs', name: 'Kursk', short: 'Kursk', local: 'Курская обл.', cap: 'Kursk', reg: 'cfo' },
      { id: 'ru-lip', name: 'Lipetsk', short: 'Lipetsk', local: 'Липецкая обл.', cap: 'Lipetsk', reg: 'cfo' },
      { id: 'ru-orl', name: 'Oryol', short: 'Oryol', local: 'Орловская обл.', cap: 'Oryol', reg: 'cfo' },
      { id: 'ru-rya', name: 'Ryazan', short: 'Ryazan', local: 'Рязанская обл.', cap: 'Ryazan', reg: 'cfo' },
      { id: 'ru-smo', name: 'Smolensk', short: 'Smolensk', local: 'Смоленская обл.', cap: 'Smolensk', reg: 'cfo' },
      { id: 'ru-tam', name: 'Tambov', short: 'Tambov', local: 'Тамбовская обл.', cap: 'Tambov', reg: 'cfo' },
      { id: 'ru-tve', name: 'Tver', short: 'Tver', local: 'Тверская обл.', cap: 'Tver', reg: 'cfo' },
      { id: 'ru-tul', name: 'Tula', short: 'Tula', local: 'Тульская обл.', cap: 'Tula', reg: 'cfo' },
      { id: 'ru-yar', name: 'Yaroslavl', short: 'Yaroslavl', local: 'Ярославская обл.', cap: 'Yaroslavl', reg: 'cfo' },
      { id: 'ru-spe', name: 'St. Petersburg', short: 'SPb', local: 'Санкт-Петербург', cap: 'St. Petersburg', reg: 'nwfo' },
      { id: 'ru-len', name: 'Leningrad Oblastı', short: 'Leningrad O.', local: 'Ленинградская обл.', cap: 'Gatçina', reg: 'nwfo' },
      { id: 'ru-ark', name: 'Arhangelsk', short: 'Arhangelsk', local: 'Архангельская обл.', cap: 'Arhangelsk', reg: 'nwfo' },
      { id: 'ru-vlg', name: 'Vologda', short: 'Vologda', local: 'Вологодская обл.', cap: 'Vologda', reg: 'nwfo' },
      { id: 'ru-kgd', name: 'Kaliningrad', short: 'Kaliningrad', local: 'Калининградская обл.', cap: 'Kaliningrad', reg: 'nwfo' },
      { id: 'ru-kr', name: 'Karelya', short: 'Karelya', local: 'Респ. Карелия', cap: 'Petrozavodsk', reg: 'nwfo' },
      { id: 'ru-ko', name: 'Komi', short: 'Komi', local: 'Респ. Коми', cap: 'Syktyvkar', reg: 'nwfo' },
      { id: 'ru-mur', name: 'Murmansk', short: 'Murmansk', local: 'Мурманская обл.', cap: 'Murmansk', reg: 'nwfo' },
      { id: 'ru-nen', name: 'Nenets', short: 'Nenets', local: 'Ненецкий АО', cap: 'Naryan-Mar', reg: 'nwfo' },
      { id: 'ru-ngr', name: 'Novgorod', short: 'Novgorod', local: 'Новгородская обл.', cap: 'Veliki Novgorod', reg: 'nwfo' },
      { id: 'ru-psk', name: 'Pskov', short: 'Pskov', local: 'Псковская обл.', cap: 'Pskov', reg: 'nwfo' },
      { id: 'ru-ad', name: 'Adıge', short: 'Adıge', local: 'Респ. Адыгея', cap: 'Maykop', reg: 'sfo' },
      { id: 'ru-ast', name: 'Astrahan', short: 'Astrahan', local: 'Астраханская обл.', cap: 'Astrahan', reg: 'sfo' },
      { id: 'ru-vgg', name: 'Volgograd', short: 'Volgograd', local: 'Волгоградская обл.', cap: 'Volgograd', reg: 'sfo' },
      { id: 'ru-kl', name: 'Kalmukya', short: 'Kalmukya', local: 'Респ. Калмыкия', cap: 'Elista', reg: 'sfo', cue: 'Hazar’ın kuzeybatısında kuru bozkır, Budist tapınakları.' },
      { id: 'ru-kda', name: 'Krasnodar', short: 'Krasnodar', local: 'Краснодарский край', cap: 'Krasnodar', reg: 'sfo' },
      { id: 'ru-ros', name: 'Rostov', short: 'Rostov', local: 'Ростовская обл.', cap: 'Rostov-na-Donu', reg: 'sfo' },
      { id: 'ru-da', name: 'Dağıstan', short: 'Dağıstan', local: 'Респ. Дагестан', cap: 'Mahaçkale', reg: 'sfo' },
      { id: 'ru-in', name: 'İnguşetya', short: 'İnguşetya', local: 'Респ. Ингушетия', cap: 'Magas', reg: 'sfo' },
      { id: 'ru-kb', name: 'Kabardino-Balkarya', short: 'KBR', local: 'Кабардино-Балкария', cap: 'Nalçik', reg: 'sfo' },
      { id: 'ru-kc', name: 'Karaçay-Çerkesya', short: 'KÇR', local: 'Карачаево-Черкесия', cap: 'Çerkessk', reg: 'sfo' },
      { id: 'ru-se', name: 'Kuzey Osetya', short: 'K. Osetya', local: 'Северная Осетия', cap: 'Vladikavkaz', reg: 'sfo' },
      { id: 'ru-sta', name: 'Stavropol', short: 'Stavropol', local: 'Ставропольский край', cap: 'Stavropol', reg: 'sfo' },
      { id: 'ru-ce', name: 'Çeçenya', short: 'Çeçenya', local: 'Чеченская Респ.', cap: 'Grozni', reg: 'sfo' },
      { id: 'ru-ba', name: 'Başkurdistan', short: 'Başkurdistan', local: 'Башкортостан', cap: 'Ufa', reg: 'pfo' },
      { id: 'ru-kir', name: 'Kirov', short: 'Kirov', local: 'Кировская обл.', cap: 'Kirov', reg: 'pfo' },
      { id: 'ru-me', name: 'Mari El', short: 'Mari El', local: 'Респ. Марий Эл', cap: 'Yoşkar-Ola', reg: 'pfo' },
      { id: 'ru-mo', name: 'Mordovya', short: 'Mordovya', local: 'Респ. Мордовия', cap: 'Saransk', reg: 'pfo' },
      { id: 'ru-niz', name: 'Nijni Novgorod', short: 'Nijni Nov.', local: 'Нижегородская обл.', cap: 'Nijni Novgorod', reg: 'pfo' },
      { id: 'ru-ore', name: 'Orenburg', short: 'Orenburg', local: 'Оренбургская обл.', cap: 'Orenburg', reg: 'pfo' },
      { id: 'ru-pnz', name: 'Penza', short: 'Penza', local: 'Пензенская обл.', cap: 'Penza', reg: 'pfo' },
      { id: 'ru-per', name: 'Perm', short: 'Perm', local: 'Пермский край', cap: 'Perm', reg: 'pfo' },
      { id: 'ru-sam', name: 'Samara', short: 'Samara', local: 'Самарская обл.', cap: 'Samara', reg: 'pfo' },
      { id: 'ru-sar', name: 'Saratov', short: 'Saratov', local: 'Саратовская обл.', cap: 'Saratov', reg: 'pfo' },
      { id: 'ru-ta', name: 'Tataristan', short: 'Tataristan', local: 'Респ. Татарстан', cap: 'Kazan', reg: 'pfo' },
      { id: 'ru-ud', name: 'Udmurtya', short: 'Udmurtya', local: 'Удмуртия', cap: 'İjevsk', reg: 'pfo' },
      { id: 'ru-uly', name: 'Ulyanovsk', short: 'Ulyanovsk', local: 'Ульяновская обл.', cap: 'Ulyanovsk', reg: 'pfo' },
      { id: 'ru-cu', name: 'Çuvaşistan', short: 'Çuvaşistan', local: 'Чувашия', cap: 'Çeboksarı', reg: 'pfo' },
      { id: 'ru-kgn', name: 'Kurgan', short: 'Kurgan', local: 'Курганская обл.', cap: 'Kurgan', reg: 'ufo' },
      { id: 'ru-sve', name: 'Sverdlovsk', short: 'Sverdlovsk', local: 'Свердловская обл.', cap: 'Yekaterinburg', reg: 'ufo' },
      { id: 'ru-tyu', name: 'Tyumen', short: 'Tyumen', local: 'Тюменская обл.', cap: 'Tyumen', reg: 'ufo' },
      { id: 'ru-khm', name: 'Hantı-Mansi', short: 'Hantı-Mansi', local: 'Ханты-Мансийский АО', cap: 'Hantı-Mansiysk', reg: 'ufo' },
      { id: 'ru-che', name: 'Çelyabinsk', short: 'Çelyabinsk', local: 'Челябинская обл.', cap: 'Çelyabinsk', reg: 'ufo' },
      { id: 'ru-yan', name: 'Yamalo-Nenets', short: 'Yamal', local: 'Ямало-Ненецкий АО', cap: 'Salehard', reg: 'ufo' },
      { id: 'ru-al', name: 'Altay Cumhuriyeti', short: 'Altay Cum.', local: 'Респ. Алтай', cap: 'Gorno-Altaysk', reg: 'sib' },
      { id: 'ru-alt', name: 'Altay Krayı', short: 'Altay Krayı', local: 'Алтайский край', cap: 'Barnaul', reg: 'sib' },
      { id: 'ru-irk', name: 'İrkutsk', short: 'İrkutsk', local: 'Иркутская обл.', cap: 'İrkutsk', reg: 'sib' },
      { id: 'ru-kem', name: 'Kemerovo', short: 'Kemerovo', local: 'Кемеровская обл.', cap: 'Kemerovo', reg: 'sib' },
      { id: 'ru-kya', name: 'Krasnoyarsk', short: 'Krasnoyarsk', local: 'Красноярский край', cap: 'Krasnoyarsk', reg: 'sib' },
      { id: 'ru-nvs', name: 'Novosibirsk', short: 'Novosibirsk', local: 'Новосибирская обл.', cap: 'Novosibirsk', reg: 'sib' },
      { id: 'ru-oms', name: 'Omsk', short: 'Omsk', local: 'Омская обл.', cap: 'Omsk', reg: 'sib' },
      { id: 'ru-tom', name: 'Tomsk', short: 'Tomsk', local: 'Томская обл.', cap: 'Tomsk', reg: 'sib' },
      { id: 'ru-ty', name: 'Tuva', short: 'Tuva', local: 'Респ. Тыва', cap: 'Kızıl', reg: 'sib' },
      { id: 'ru-kk', name: 'Hakasya', short: 'Hakasya', local: 'Респ. Хакасия', cap: 'Abakan', reg: 'sib' },
      { id: 'ru-amu', name: 'Amur', short: 'Amur', local: 'Амурская обл.', cap: 'Blagoveşçensk', reg: 'dfo' },
      { id: 'ru-bu', name: 'Buryatya', short: 'Buryatya', local: 'Респ. Бурятия', cap: 'Ulan-Ude', reg: 'dfo' },
      { id: 'ru-yev', name: 'Yahudi Özerk Oblastı', short: 'Yahudi ÖO', local: 'Еврейская АО', cap: 'Birobidjan', reg: 'dfo' },
      { id: 'ru-zab', name: 'Zabaykalye', short: 'Zabaykalye', local: 'Забайкальский край', cap: 'Çita', reg: 'dfo' },
      { id: 'ru-kam', name: 'Kamçatka', short: 'Kamçatka', local: 'Камчатский край', cap: 'Petropavlovsk-Kamçatski', reg: 'dfo', cue: 'Volkanlar ve sağdan direksiyonlu Japon arabalar.' },
      { id: 'ru-mag', name: 'Magadan', short: 'Magadan', local: 'Магаданская обл.', cap: 'Magadan', reg: 'dfo' },
      { id: 'ru-pri', name: 'Primorye', short: 'Primorye', local: 'Приморский край', cap: 'Vladivostok', reg: 'dfo' },
      { id: 'ru-sa', name: 'Saha (Yakutistan)', short: 'Saha', local: 'Респ. Саха (Якутия)', cap: 'Yakutsk', reg: 'dfo' },
      { id: 'ru-sak', name: 'Sahalin', short: 'Sahalin', local: 'Сахалинская обл.', cap: 'Yujno-Sahalinsk', reg: 'dfo' },
      { id: 'ru-kha', name: 'Habarovsk', short: 'Habarovsk', local: 'Хабаровский край', cap: 'Habarovsk', reg: 'dfo' },
      { id: 'ru-chu', name: 'Çukotka', short: 'Çukotka', local: 'Чукотский АО', cap: 'Anadır', reg: 'dfo' }
    ],
    topics: [
      {
        key: 'yollar',
        sample: 'Р-23',
        navLabel: 'Yollar',
        icon: 'road',
        drillPreset: 'yollar',
        mapMode: 'reg',
        labelMode: 'short',
        title: 'Federal yollar',
        lead: 'Büyük yollarda levhada numara, çoğu zaman adı da yazar: М-7 «Волга». Yola dokun, geçtiği bölgeler ve çizgisi haritada yansın.',
        desc: 'Yol numarasından bölge: М-7, Р-254, А-360.',
        decoder: {
          placeholder: 'Yol numarası ya da levhadaki şehir',
          hint: 'Örnek: M7, Р-254, Урал, Сызрань. Latin harfle de yazabilirsin.',
          noHit: 'Bu yol listede yok; yalnızca büyük federal yollar var.',
          entries: [
            {
              key: 'М-1',
              label: 'Moskova’dan Belarus’a',
              sub: '«Беларусь». Smolensk’ten geçer.',
              keys: ['M-1', 'M1', 'м1', 'Беларусь', 'беларусь'],
              ids: ['ru-mow', 'ru-mos', 'ru-smo'],
              main: 'М-1',
              short: 'Moskova’dan Belarus’a'
            },
            {
              key: 'М-2',
              label: 'Moskova’dan Belgorod’a',
              sub: '«Крым». Tula, Oryol ve Kursk’tan geçer.',
              keys: ['M-2', 'M2', 'м2', 'Крым', 'крым'],
              ids: ['ru-mow', 'ru-mos', 'ru-tul', 'ru-orl', 'ru-krs', 'ru-bel'],
              main: 'М-2',
              short: 'Moskova’dan Belgorod’a'
            },
            {
              key: 'М-3',
              label: 'Moskova’dan Bryansk’a',
              sub: '«Украина». Kaluga’dan geçer.',
              keys: ['M-3', 'M3', 'м3', 'Украина', 'украина'],
              ids: ['ru-mow', 'ru-mos', 'ru-klu', 'ru-bry'],
              main: 'М-3',
              short: 'Moskova’dan Bryansk’a'
            },
            {
              key: 'М-4',
              label: 'Moskova’dan Karadeniz’e',
              sub: '«Дон». Tula, Lipetsk, Voronej, Rostov ve Krasnodar’dan geçer. Güneye giden ana yol.',
              keys: ['M-4', 'M4', 'м4', 'Дон', 'дон'],
              ids: ['ru-mow', 'ru-mos', 'ru-tul', 'ru-lip', 'ru-vor', 'ru-ros', 'ru-kda', 'ru-ad'],
              main: 'М-4',
              short: 'Moskova’dan Karadeniz’e'
            },
            {
              key: 'М-5',
              label: 'Moskova’dan Çelyabinsk’e',
              sub: '«Урал». Ryazan, Penza, Samara ve Ufa’dan geçer.',
              keys: ['M-5', 'M5', 'м5', 'Урал', 'урал'],
              ids: ['ru-mow', 'ru-mos', 'ru-rya', 'ru-mo', 'ru-pnz', 'ru-uly', 'ru-sam', 'ru-ore', 'ru-ta', 'ru-ba', 'ru-che'],
              main: 'М-5',
              short: 'Moskova’dan Çelyabinsk’e'
            },
            {
              key: 'М-7',
              label: 'Moskova’dan Kazan’a',
              sub: '«Волга». Vladimir, Nijni Novgorod ve Çuvaşistan’dan geçer. Eski görüntülerde Kazan’dan Ufa’ya kadar da М-7 yazar.',
              keys: ['M-7', 'M7', 'м7', 'Волга', 'волга'],
              ids: ['ru-mow', 'ru-mos', 'ru-vla', 'ru-niz', 'ru-cu', 'ru-ta', 'ru-ba'],
              main: 'М-7',
              short: 'Moskova’dan Kazan’a'
            },
            {
              key: 'М-8',
              label: 'Moskova’dan Arhangelsk’e',
              sub: '«Холмогоры». Yaroslavl ve Vologda’dan geçer.',
              keys: ['M-8', 'M8', 'м8', 'Холмогоры', 'холмогоры'],
              ids: ['ru-mow', 'ru-mos', 'ru-vla', 'ru-yar', 'ru-vlg', 'ru-ark'],
              main: 'М-8',
              short: 'Moskova’dan Arhangelsk’e'
            },
            {
              key: 'М-9',
              label: 'Moskova’dan Letonya’ya',
              sub: '«Балтия». Tver bölgesinin batısından, Velikiye Luki’den geçer.',
              keys: ['M-9', 'M9', 'м9', 'Балтия', 'балтия'],
              ids: ['ru-mow', 'ru-mos', 'ru-tve', 'ru-psk'],
              main: 'М-9',
              short: 'Moskova’dan Letonya’ya'
            },
            {
              key: 'М-10',
              label: 'Moskova’dan St. Petersburg’a',
              sub: '«Россия». Tver ve Veliki Novgorod’dan geçer.',
              keys: ['M-10', 'M10', 'м10', 'Россия', 'россия'],
              ids: ['ru-mow', 'ru-mos', 'ru-tve', 'ru-ngr', 'ru-len', 'ru-spe'],
              main: 'М-10',
              short: 'Moskova’dan St. Petersburg’a'
            },
            {
              key: 'М-11',
              label: 'Moskova’dan St. Petersburg’a',
              sub: '«Нева». М-10’un yanındaki ücretli otoyol; levhası yeşildir.',
              keys: ['M-11', 'M11', 'м11', 'Нева', 'нева'],
              ids: ['ru-mow', 'ru-mos', 'ru-tve', 'ru-ngr', 'ru-len', 'ru-spe'],
              main: 'М-11',
              short: 'Moskova’dan St. Petersburg’a'
            },
            {
              key: 'М-12',
              label: 'Moskova’dan Yekaterinburg’a',
              sub: '«Восток». Yeni ücretli otoyol. Vladimir, Nijni Novgorod, Kazan ve Başkurdistan’dan geçer.',
              keys: ['M-12', 'M12', 'м12', 'Восток', 'восток'],
              ids: ['ru-mow', 'ru-mos', 'ru-vla', 'ru-niz', 'ru-cu', 'ru-ta', 'ru-ba', 'ru-per', 'ru-sve'],
              main: 'М-12',
              short: 'Moskova’dan Yekaterinburg’a'
            },
            {
              key: 'Р-21',
              label: 'St. Petersburg’dan Murmansk’a',
              sub: '«Кола». Karelya’dan geçer.',
              keys: ['R-21', 'R21', 'р21', 'Кола', 'кола'],
              ids: ['ru-spe', 'ru-len', 'ru-kr', 'ru-mur'],
              main: 'Р-21',
              short: 'St. Petersburg’dan Murmansk’a'
            },
            {
              key: 'Р-22',
              label: 'М-4’ten Astrahan’a',
              sub: '«Каспий». Ryazan, Tambov, Voronej ve Volgograd’dan geçer.',
              keys: ['R-22', 'R22', 'р22', 'Каспий', 'каспий'],
              ids: ['ru-mos', 'ru-tul', 'ru-rya', 'ru-tam', 'ru-vor', 'ru-vgg', 'ru-kl', 'ru-ast'],
              main: 'Р-22',
              short: 'М-4’ten Astrahan’a'
            },
            { key: 'Р-23', label: 'St. Petersburg’dan Belarus’a', sub: 'Pskov’dan geçer.', keys: ['R-23', 'R23', 'р23'], ids: ['ru-spe', 'ru-len', 'ru-psk'], main: 'Р-23', short: 'St. Petersburg’dan Belarus’a' },
            { key: 'А-180', label: 'St. Petersburg’dan Estonya’ya', sub: '«Нарва».', keys: ['A-180', 'A180', 'а180', 'Нарва', 'нарва'], ids: ['ru-spe', 'ru-len'], main: 'А-180', short: 'St. Petersburg’dan Estonya’ya' },
            {
              key: 'А-181',
              label: 'St. Petersburg’dan Finlandiya’ya',
              sub: '«Скандинавия». Vıborg’dan geçer.',
              keys: ['A-181', 'A181', 'а181', 'Скандинавия', 'скандинавия'],
              ids: ['ru-spe', 'ru-len'],
              main: 'А-181',
              short: 'St. Petersburg’dan Finlandiya’ya'
            },
            {
              key: 'Р-217',
              label: 'Kuzey Kafkasya boyunca',
              sub: '«Кавказ». Stavropol, Nalçik, Vladikavkaz, Grozni ve Mahaçkale’den geçer.',
              keys: ['R-217', 'R217', 'р217', 'Кавказ', 'кавказ'],
              ids: ['ru-kda', 'ru-sta', 'ru-kb', 'ru-se', 'ru-in', 'ru-ce', 'ru-da'],
              main: 'Р-217',
              short: 'Kuzey Kafkasya boyunca'
            },
            {
              key: 'Р-254',
              label: 'Çelyabinsk’ten Novosibirsk’e',
              sub: '«Иртыш». Kurgan ve Omsk’tan geçer.',
              keys: ['R-254', 'R254', 'р254', 'Иртыш', 'иртыш'],
              ids: ['ru-che', 'ru-kgn', 'ru-oms', 'ru-nvs'],
              main: 'Р-254',
              short: 'Çelyabinsk’ten Novosibirsk’e'
            },
            {
              key: 'Р-255',
              label: 'Novosibirsk’ten İrkutsk’a',
              sub: '«Сибирь». Kemerovo ve Krasnoyarsk’tan geçer.',
              keys: ['R-255', 'R255', 'р255', 'Сибирь', 'сибирь'],
              ids: ['ru-nvs', 'ru-kem', 'ru-kya', 'ru-irk'],
              main: 'Р-255',
              short: 'Novosibirsk’ten İrkutsk’a'
            },
            {
              key: 'Р-256',
              label: 'Novosibirsk’ten Altay Dağları’na',
              sub: '«Чуйский тракт». Barnaul ve Biysk’ten geçer, Moğolistan sınırında biter.',
              keys: ['R-256', 'R256', 'р256', 'Чуйский тракт', 'чуйский тракт'],
              ids: ['ru-nvs', 'ru-alt', 'ru-al'],
              main: 'Р-256',
              short: 'Novosibirsk’ten Altay Dağları’na'
            },
            {
              key: 'Р-257',
              label: 'Krasnoyarsk’tan Tuva’ya',
              sub: '«Енисей». Abakan ve Kızıl’dan geçer.',
              keys: ['R-257', 'R257', 'р257', 'Енисей', 'енисей'],
              ids: ['ru-kya', 'ru-kk', 'ru-ty'],
              main: 'Р-257',
              short: 'Krasnoyarsk’tan Tuva’ya'
            },
            {
              key: 'Р-258',
              label: 'İrkutsk’tan Çita’ya',
              sub: '«Байкал». Baykal Gölü’nün güneyinden, Ulan-Ude’den geçer.',
              keys: ['R-258', 'R258', 'р258', 'Байкал', 'байкал'],
              ids: ['ru-irk', 'ru-bu', 'ru-zab'],
              main: 'Р-258',
              short: 'İrkutsk’tan Çita’ya'
            },
            {
              key: 'Р-297',
              label: 'Çita’dan Habarovsk’a',
              sub: '«Амур». Amur bölgesi ve Birobidjan’dan geçer.',
              keys: ['R-297', 'R297', 'р297', 'Амур', 'амур'],
              ids: ['ru-zab', 'ru-amu', 'ru-yev', 'ru-kha'],
              main: 'Р-297',
              short: 'Çita’dan Habarovsk’a'
            },
            { key: 'А-360', label: 'Amur’dan Yakutsk’a', sub: '«Лена». Tynda ve Aldan’dan geçer.', keys: ['A-360', 'A360', 'а360', 'Лена', 'лена'], ids: ['ru-amu', 'ru-sa'], main: 'А-360', short: 'Amur’dan Yakutsk’a' },
            {
              key: 'Р-504',
              label: 'Yakutsk’tan Magadan’a',
              sub: '«Колыма». İki bölgeden başka yerden geçmez.',
              keys: ['R-504', 'R504', 'р504', 'Колыма', 'колыма'],
              ids: ['ru-sa', 'ru-mag'],
              main: 'Р-504',
              short: 'Yakutsk’tan Magadan’a'
            },
            { key: 'А-370', label: 'Habarovsk’tan Vladivostok’a', sub: '«Уссури».', keys: ['A-370', 'A370', 'а370', 'Уссури', 'уссури'], ids: ['ru-kha', 'ru-pri'], main: 'А-370', short: 'Habarovsk’tan Vladivostok’a' },
            { key: 'М-6', route: 'Р-22', label: 'М-4’ten Astrahan’a', sub: 'Bugünkü Р-22’nin eski numarası. 2018’den önceki görüntülerde görürsün.', keys: ['M-6', 'M6', 'м6'], ids: ['ru-mos', 'ru-tul', 'ru-rya', 'ru-tam', 'ru-vor', 'ru-vgg', 'ru-kl', 'ru-ast'], main: 'М-6', short: 'bugün Р-22' },
            { key: 'М-18', route: 'Р-21', label: 'St. Petersburg’dan Murmansk’a', sub: 'Bugünkü Р-21’in eski numarası. 2018’den önceki görüntülerde görürsün.', keys: ['M-18', 'M18', 'м18'], ids: ['ru-spe', 'ru-len', 'ru-kr', 'ru-mur'], main: 'М-18', short: 'bugün Р-21' },
            { key: 'М-20', route: 'Р-23', label: 'St. Petersburg’dan Belarus’a', sub: 'Bugünkü Р-23’ün eski numarası. 2018’den önceki görüntülerde görürsün.', keys: ['M-20', 'M20', 'м20'], ids: ['ru-spe', 'ru-len', 'ru-psk'], main: 'М-20', short: 'bugün Р-23' },
            { key: 'М-29', route: 'Р-217', label: 'Kuzey Kafkasya boyunca', sub: 'Bugünkü Р-217’nin eski numarası. 2018’den önceki görüntülerde görürsün.', keys: ['M-29', 'M29', 'м29'], ids: ['ru-kda', 'ru-sta', 'ru-kb', 'ru-se', 'ru-in', 'ru-ce', 'ru-da'], main: 'М-29', short: 'bugün Р-217' },
            { key: 'М-51', route: 'Р-254', label: 'Çelyabinsk’ten Novosibirsk’e', sub: 'Bugünkü Р-254’ün eski numarası. 2018’den önceki görüntülerde görürsün.', keys: ['M-51', 'M51', 'м51'], ids: ['ru-che', 'ru-kgn', 'ru-oms', 'ru-nvs'], main: 'М-51', short: 'bugün Р-254' },
            { key: 'М-52', route: 'Р-256', label: 'Novosibirsk’ten Altay Dağları’na', sub: 'Bugünkü Р-256’nın eski numarası. 2018’den önceki görüntülerde görürsün.', keys: ['M-52', 'M52', 'м52'], ids: ['ru-nvs', 'ru-alt', 'ru-al'], main: 'М-52', short: 'bugün Р-256' },
            { key: 'М-53', route: 'Р-255', label: 'Novosibirsk’ten İrkutsk’a', sub: 'Bugünkü Р-255’in eski numarası. 2018’den önceki görüntülerde görürsün.', keys: ['M-53', 'M53', 'м53'], ids: ['ru-nvs', 'ru-kem', 'ru-kya', 'ru-irk'], main: 'М-53', short: 'bugün Р-255' },
            { key: 'М-54', route: 'Р-257', label: 'Krasnoyarsk’tan Tuva’ya', sub: 'Bugünkü Р-257’nin eski numarası. 2018’den önceki görüntülerde görürsün.', keys: ['M-54', 'M54', 'м54'], ids: ['ru-kya', 'ru-kk', 'ru-ty'], main: 'М-54', short: 'bugün Р-257' },
            { key: 'М-55', route: 'Р-258', label: 'İrkutsk’tan Çita’ya', sub: 'Bugünkü Р-258’in eski numarası. 2018’den önceki görüntülerde görürsün.', keys: ['M-55', 'M55', 'м55'], ids: ['ru-irk', 'ru-bu', 'ru-zab'], main: 'М-55', short: 'bugün Р-258' },
            { key: 'М-56', route: 'А-360', label: 'Yakutsk’a ve Magadan’a', sub: 'Bugün iki ayrı yol: А-360 «Лена» ve Р-504 «Колыма».', keys: ['M-56', 'M56', 'м56'], ids: ['ru-amu', 'ru-sa', 'ru-mag'], main: 'М-56', short: 'bugün А-360 ve Р-504' },
            { key: 'М-58', route: 'Р-297', label: 'Çita’dan Habarovsk’a', sub: 'Bugünkü Р-297’nin eski numarası. 2018’den önceki görüntülerde görürsün.', keys: ['M-58', 'M58', 'м58'], ids: ['ru-zab', 'ru-amu', 'ru-yev', 'ru-kha'], main: 'М-58', short: 'bugün Р-297' },
            { key: 'М-60', route: 'А-370', label: 'Habarovsk’tan Vladivostok’a', sub: 'Bugünkü А-370’in eski numarası. 2018’den önceki görüntülerde görürsün.', keys: ['M-60', 'M60', 'м60'], ids: ['ru-kha', 'ru-pri'], main: 'М-60', short: 'bugün А-370' }
          ]
        },
        flows: [
          { title: 'Harf', body: 'М Moskova’dan çıkan ana yoldur, Р bölge merkezlerini bağlar, А daha kısa bağlantı yoludur.' },
          { title: 'Kilometre direği', body: 'М yollarında sayı Moskova’dan uzaklıktır. М-5 üzerinde 634 Penza, 1855 Çelyabinsk demektir.' }
        ],
        visualsTitle: 'Numara nerede yazar?',
        visuals: [
          { id: 'ru-route', title: 'Yön levhasında', set: 'ru-route', at: 'ru-psk', ids: ['ru-psk', 'ru-nvs'], sub: 'Yolun numarası kendi kutusunda durur; yanındaki yeşil kutudaki E, Avrupa yoludur.', quiz: false },
          { id: 'ru-km', title: 'Kilometre levhası', set: 'ru-km', ids: ['ru-kda', 'ru-al', 'ru-alt'], sub: 'Yolun başından kaç kilometre uzakta olduğunu söyler; yolun numarası yazmaz.', quiz: false },
          { id: 'ru-y-kola', title: 'Р-21 «Кола»', set: 'ru-kola', ids: ['ru-mur', 'ru-kr', 'ru-len', 'ru-spe'], sub: 'Yolun adı tırnak içinde, yanında numarası. E105 Avrupa yoludur.' },
          { id: 'ru-y-eski', title: 'Eski numara', set: 'ru-eski', ids: ['ru-kr', 'ru-mur', 'ru-len', 'ru-spe'], sub: '2013’te aynı yol: levhada М18 yazıyor.' },
          { id: 'ru-y-skand', title: 'А-181 «Скандинавия»', set: 'ru-skand', ids: ['ru-spe', 'ru-len'], sub: 'Avrupa yolunun numarası E18, Rusya’nınki А181.' },
          { id: 'ru-y-lena', title: 'А-360 «Лена»', set: 'ru-lena', ids: ['ru-sa', 'ru-amu'], sub: 'Uzak Doğu’da iki yer arası bin kilometre olabilir. Levhadaki Якутск ve Большой Невер bu yolun iki ucu.' }
        ],
        routesVar: 'RU_ROUTES',
        routesNote: 'Yol çizgileri © OpenStreetMap katkıcıları (ODbL). Sadeleştirildi; birkaç kilometre sapabilir. А-360 ve Р-22’nin bir bölümü ana noktalardan geçirilerek çizildi.',
        plate: 'road',
        lists: [
          {
            title: 'Moskova’dan çıkanlar',
            plate: 'road',
            rows: [
              { key: 'М-1', title: 'Moskova’dan Belarus’a', sub: '«Беларусь». Smolensk’ten geçer.', ids: ['ru-mow', 'ru-mos', 'ru-smo'] },
              { key: 'М-2', title: 'Moskova’dan Belgorod’a', sub: '«Крым». Tula, Oryol ve Kursk’tan geçer.', ids: ['ru-mow', 'ru-mos', 'ru-tul', 'ru-orl', 'ru-krs', 'ru-bel'] },
              { key: 'М-3', title: 'Moskova’dan Bryansk’a', sub: '«Украина». Kaluga’dan geçer.', ids: ['ru-mow', 'ru-mos', 'ru-klu', 'ru-bry'] },
              {
                key: 'М-4',
                title: 'Moskova’dan Karadeniz’e',
                sub: '«Дон». Tula, Lipetsk, Voronej, Rostov ve Krasnodar’dan geçer. Güneye giden ana yol.',
                ids: ['ru-mow', 'ru-mos', 'ru-tul', 'ru-lip', 'ru-vor', 'ru-ros', 'ru-kda', 'ru-ad']
              },
              {
                key: 'М-5',
                title: 'Moskova’dan Çelyabinsk’e',
                sub: '«Урал». Ryazan, Penza, Samara ve Ufa’dan geçer.',
                ids: ['ru-mow', 'ru-mos', 'ru-rya', 'ru-mo', 'ru-pnz', 'ru-uly', 'ru-sam', 'ru-ore', 'ru-ta', 'ru-ba', 'ru-che']
              },
              { key: 'М-7', title: 'Moskova’dan Kazan’a', sub: '«Волга». Vladimir, Nijni Novgorod ve Çuvaşistan’dan geçer. Eski görüntülerde Ufa’ya kadar М-7 yazar.', ids: ['ru-mow', 'ru-mos', 'ru-vla', 'ru-niz', 'ru-cu', 'ru-ta', 'ru-ba'] },
              { key: 'М-8', title: 'Moskova’dan Arhangelsk’e', sub: '«Холмогоры». Yaroslavl ve Vologda’dan geçer.', ids: ['ru-mow', 'ru-mos', 'ru-vla', 'ru-yar', 'ru-vlg', 'ru-ark'] },
              { key: 'М-9', title: 'Moskova’dan Letonya’ya', sub: '«Балтия». Tver bölgesinin batısından, Velikiye Luki’den geçer.', ids: ['ru-mow', 'ru-mos', 'ru-tve', 'ru-psk'] },
              { key: 'М-10', title: 'Moskova’dan St. Petersburg’a', sub: '«Россия». Tver ve Veliki Novgorod’dan geçer.', ids: ['ru-mow', 'ru-mos', 'ru-tve', 'ru-ngr', 'ru-len', 'ru-spe'] },
              { key: 'М-11', title: 'Moskova’dan St. Petersburg’a', sub: '«Нева». М-10’un yanındaki ücretli otoyol; levhası yeşildir.', ids: ['ru-mow', 'ru-mos', 'ru-tve', 'ru-ngr', 'ru-len', 'ru-spe'], plate: 'green' },
              {
                key: 'М-12',
                title: 'Moskova’dan Yekaterinburg’a',
                sub: '«Восток». Yeni ücretli otoyol. Vladimir, Nijni Novgorod, Kazan ve Başkurdistan’dan geçer.',
                ids: ['ru-mow', 'ru-mos', 'ru-vla', 'ru-niz', 'ru-cu', 'ru-ta', 'ru-ba', 'ru-per', 'ru-sve'],
                plate: 'green'
              }
            ]
          },
          {
            title: 'St. Petersburg’dan çıkanlar',
            plate: 'road',
            rows: [
              { key: 'Р-21', title: 'St. Petersburg’dan Murmansk’a', sub: '«Кола». Karelya’dan geçer.', ids: ['ru-spe', 'ru-len', 'ru-kr', 'ru-mur'] },
              { key: 'Р-23', title: 'St. Petersburg’dan Belarus’a', sub: 'Pskov’dan geçer.', ids: ['ru-spe', 'ru-len', 'ru-psk'] },
              { key: 'А-180', title: 'St. Petersburg’dan Estonya’ya', sub: '«Нарва».', ids: ['ru-spe', 'ru-len'] },
              { key: 'А-181', title: 'St. Petersburg’dan Finlandiya’ya', sub: '«Скандинавия». Vıborg’dan geçer.', ids: ['ru-spe', 'ru-len'] }
            ]
          },
          {
            title: 'Güney',
            plate: 'road',
            rows: [
              { key: 'Р-22', title: 'М-4’ten Astrahan’a', sub: '«Каспий». Ryazan, Tambov, Voronej ve Volgograd’dan geçer.', ids: ['ru-mos', 'ru-tul', 'ru-rya', 'ru-tam', 'ru-vor', 'ru-vgg', 'ru-kl', 'ru-ast'] },
              { key: 'Р-217', title: 'Kuzey Kafkasya boyunca', sub: '«Кавказ». Stavropol, Nalçik, Vladikavkaz, Grozni ve Mahaçkale’den geçer.', ids: ['ru-kda', 'ru-sta', 'ru-kb', 'ru-se', 'ru-in', 'ru-ce', 'ru-da'] }
            ]
          },
          {
            title: 'Sibirya',
            plate: 'road',
            rows: [
              { key: 'Р-254', title: 'Çelyabinsk’ten Novosibirsk’e', sub: '«Иртыш». Kurgan ve Omsk’tan geçer.', ids: ['ru-che', 'ru-kgn', 'ru-oms', 'ru-nvs'] },
              { key: 'Р-255', title: 'Novosibirsk’ten İrkutsk’a', sub: '«Сибирь». Kemerovo ve Krasnoyarsk’tan geçer.', ids: ['ru-nvs', 'ru-kem', 'ru-kya', 'ru-irk'] },
              { key: 'Р-256', title: 'Novosibirsk’ten Altay Dağları’na', sub: '«Чуйский тракт». Barnaul ve Biysk’ten geçer, Moğolistan sınırında biter.', ids: ['ru-nvs', 'ru-alt', 'ru-al'] },
              { key: 'Р-257', title: 'Krasnoyarsk’tan Tuva’ya', sub: '«Енисей». Abakan ve Kızıl’dan geçer.', ids: ['ru-kya', 'ru-kk', 'ru-ty'] },
              { key: 'Р-258', title: 'İrkutsk’tan Çita’ya', sub: '«Байкал». Baykal Gölü’nün güneyinden, Ulan-Ude’den geçer.', ids: ['ru-irk', 'ru-bu', 'ru-zab'] }
            ]
          },
          {
            title: 'Uzak Doğu',
            plate: 'road',
            rows: [
              { key: 'Р-297', title: 'Çita’dan Habarovsk’a', sub: '«Амур». Amur bölgesi ve Birobidjan’dan geçer.', ids: ['ru-zab', 'ru-amu', 'ru-yev', 'ru-kha'] },
              { key: 'А-360', title: 'Amur’dan Yakutsk’a', sub: '«Лена». Tynda ve Aldan’dan geçer.', ids: ['ru-amu', 'ru-sa'] },
              { key: 'Р-504', title: 'Yakutsk’tan Magadan’a', sub: '«Колыма». İki bölgeden başka yerden geçmez.', ids: ['ru-sa', 'ru-mag'] },
              { key: 'А-370', title: 'Habarovsk’tan Vladivostok’a', sub: '«Уссури».', ids: ['ru-kha', 'ru-pri'] }
            ]
          },
          {
            title: 'Eski numaralar',
            note: 'Bu yolların numarası değişti ama eskisi 2018’e kadar levhalarda kaldı. Eski görüntüde yalnızca bunları görürsün.',
            plate: 'road',
            rows: [
              { key: 'М-6', route: 'Р-22', title: 'М-4’ten Astrahan’a', sub: 'bugün Р-22', ids: ['ru-mos', 'ru-tul', 'ru-rya', 'ru-tam', 'ru-vor', 'ru-vgg', 'ru-kl', 'ru-ast'] },
              { key: 'М-18', route: 'Р-21', title: 'St. Petersburg’dan Murmansk’a', sub: 'bugün Р-21', ids: ['ru-spe', 'ru-len', 'ru-kr', 'ru-mur'] },
              { key: 'М-20', route: 'Р-23', title: 'St. Petersburg’dan Belarus’a', sub: 'bugün Р-23', ids: ['ru-spe', 'ru-len', 'ru-psk'] },
              { key: 'М-29', route: 'Р-217', title: 'Kuzey Kafkasya boyunca', sub: 'bugün Р-217', ids: ['ru-kda', 'ru-sta', 'ru-kb', 'ru-se', 'ru-in', 'ru-ce', 'ru-da'] },
              { key: 'М-51', route: 'Р-254', title: 'Çelyabinsk’ten Novosibirsk’e', sub: 'bugün Р-254', ids: ['ru-che', 'ru-kgn', 'ru-oms', 'ru-nvs'] },
              { key: 'М-52', route: 'Р-256', title: 'Novosibirsk’ten Altay Dağları’na', sub: 'bugün Р-256', ids: ['ru-nvs', 'ru-alt', 'ru-al'] },
              { key: 'М-53', route: 'Р-255', title: 'Novosibirsk’ten İrkutsk’a', sub: 'bugün Р-255', ids: ['ru-nvs', 'ru-kem', 'ru-kya', 'ru-irk'] },
              { key: 'М-54', route: 'Р-257', title: 'Krasnoyarsk’tan Tuva’ya', sub: 'bugün Р-257', ids: ['ru-kya', 'ru-kk', 'ru-ty'] },
              { key: 'М-55', route: 'Р-258', title: 'İrkutsk’tan Çita’ya', sub: 'bugün Р-258', ids: ['ru-irk', 'ru-bu', 'ru-zab'] },
              { key: 'М-56', route: 'А-360', title: 'Yakutsk’a ve Magadan’a', sub: 'bugün А-360 ve Р-504', ids: ['ru-amu', 'ru-sa', 'ru-mag'] },
              { key: 'М-58', route: 'Р-297', title: 'Çita’dan Habarovsk’a', sub: 'bugün Р-297', ids: ['ru-zab', 'ru-amu', 'ru-yev', 'ru-kha'] },
              { key: 'М-60', route: 'А-370', title: 'Habarovsk’tan Vladivostok’a', sub: 'bugün А-370', ids: ['ru-kha', 'ru-pri'] }
            ]
          }
        ],
        flowsTitle: 'Numarayı okumak'
      },
      {
        key: 'harfler',
        sample: 'Ә Ө Ү',
        base: 'doga',
        navLabel: 'Harfler',
        icon: 'langs',
        drillPreset: 'harfler',
        mapMode: 'reg',
        labelMode: 'short',
        title: 'Rusçada olmayan harfler',
        lead: 'Cumhuriyetlerde tabelalar iki dillidir. Rusçada bulunmayan bir harf görürsen hangi cumhuriyette olduğun büyük ölçüde belli olur.',
        desc: 'Ә, Җ, Ӏ gibi harflerden cumhuriyet.',
        decoder: {
          placeholder: 'Gördüğün harfi yapıştır',
          hint: 'Klavyende yoksa harfe bir bak, aşağıdaki listeden seç.',
          noHit: 'Bu harf listede yok. Rusçadaki harfler yer göstermez.',
          entries: [
            {
              key: 'Ә',
              label: 'Tataristan, Başkurdistan, Kalmukya',
              sub: 'Ters e. Üç cumhuriyette ortak; Җ ya da Ҡ ara.',
              keys: ['ә'],
              ids: ['ru-ta', 'ru-ba', 'ru-kl'],
              main: 'Ә',
              short: 'Ters e. Üç cumhuriyette ortak; Җ ya da Ҡ ara.'
            },
            {
              key: 'Ө',
              label: 'Tataristan, Başkurdistan, Kalmukya, Buryatya, Tuva, Saha',
              sub: 'Ortası çizgili O. Altı cumhuriyette ortak.',
              keys: ['ө'],
              ids: ['ru-ta', 'ru-ba', 'ru-kl', 'ru-bu', 'ru-ty', 'ru-sa'],
              main: 'Ө',
              short: 'Ortası çizgili O. Altı cumhuriyette ortak.'
            },
            {
              key: 'Ү',
              label: 'Tataristan, Başkurdistan, Kalmukya, Buryatya, Tuva, Saha',
              sub: 'Düz bacaklı Y. Altı cumhuriyette ortak.',
              keys: ['ү'],
              ids: ['ru-ta', 'ru-ba', 'ru-kl', 'ru-bu', 'ru-ty', 'ru-sa'],
              main: 'Ү',
              short: 'Düz bacaklı Y. Altı cumhuriyette ortak.'
            },
            { key: 'Ң', label: 'Tataristan, Başkurdistan, Kalmukya, Tuva, Hakasya', sub: 'Kuyruklu Н.', keys: ['ң'], ids: ['ru-ta', 'ru-ba', 'ru-kl', 'ru-ty', 'ru-kk'], main: 'Ң', short: 'Kuyruklu Н.' },
            { key: 'Һ', label: 'Tataristan, Başkurdistan, Kalmukya, Buryatya, Saha', sub: 'Latin h harfinin büyüğü.', keys: ['һ'], ids: ['ru-ta', 'ru-ba', 'ru-kl', 'ru-bu', 'ru-sa'], main: 'Һ', short: 'Latin h harfinin büyüğü.' },
            { key: 'Җ', label: 'Tataristan, Kalmukya', sub: 'Kuyruklu Ж. Başkurtçada yok.', keys: ['җ'], ids: ['ru-ta', 'ru-kl'], main: 'Җ', short: 'Kuyruklu Ж. Başkurtçada yok.' },
            { key: 'Ғ', label: 'Başkurdistan, Hakasya', sub: 'Çizgili Г. Başkurtça ve Hakasça.', keys: ['ғ'], ids: ['ru-ba', 'ru-kk'], main: 'Ғ', short: 'Çizgili Г. Başkurtça ve Hakasça.' },
            { key: 'Ҡ', label: 'Başkurdistan', sub: 'Yalnızca Başkurtça.', keys: ['ҡ'], ids: ['ru-ba'], main: 'Ҡ', short: 'Yalnızca Başkurtça.' },
            { key: 'Ҙ', label: 'Başkurdistan', sub: 'Kuyruklu З. Yalnızca Başkurtça.', keys: ['ҙ'], ids: ['ru-ba'], main: 'Ҙ', short: 'Kuyruklu З. Yalnızca Başkurtça.' },
            { key: 'Ҫ', label: 'Başkurdistan, Çuvaşistan', sub: 'Kuyruklu С. Çuvaşça ve Başkurtça.', keys: ['ҫ'], ids: ['ru-ba', 'ru-cu'], main: 'Ҫ', short: 'Kuyruklu С. Çuvaşça ve Başkurtça.' },
            { key: 'Ӑ', label: 'Çuvaşistan', sub: 'Üstü yaylı А. Yalnızca Çuvaşça.', keys: ['ӑ'], ids: ['ru-cu'], main: 'Ӑ', short: 'Üstü yaylı А. Yalnızca Çuvaşça.' },
            { key: 'Ӗ', label: 'Çuvaşistan', sub: 'Üstü yaylı Е. Yalnızca Çuvaşça.', keys: ['ӗ'], ids: ['ru-cu'], main: 'Ӗ', short: 'Üstü yaylı Е. Yalnızca Çuvaşça.' },
            { key: 'Ӳ', label: 'Çuvaşistan', sub: 'Üstünde iki kısa çizgi olan У. Yalnızca Çuvaşça.', keys: ['ӳ'], ids: ['ru-cu'], main: 'Ӳ', short: 'Üstünde iki kısa çizgi olan У. Yalnızca Çuvaşça.' },
            { key: 'Ҕ', label: 'Saha', sub: 'Kancalı Г. Yalnızca Sahaca.', keys: ['ҕ'], ids: ['ru-sa'], main: 'Ҕ', short: 'Kancalı Г. Yalnızca Sahaca.' },
            {
              key: 'Ҥ',
              label: 'Saha, Mari El, Altay Cumhuriyeti',
              sub: 'Н ile Г bitişik. Sahaca, Marice ve Altayca.',
              keys: ['ҥ'],
              ids: ['ru-sa', 'ru-me', 'ru-al'],
              main: 'Ҥ',
              short: 'Н ile Г bitişik. Sahaca, Marice ve Altayca.'
            },
            { key: 'Ӏ', label: 'Kuzey Kafkasya', sub: 'Dik çubuk. Kuzey Kafkasya dilleri.', keys: ['ӏ'], ids: ['ru-ad', 'ru-kb', 'ru-kc', 'ru-ce', 'ru-in', 'ru-da'], main: 'Ӏ', short: 'Dik çubuk. Kuzey Kafkasya dilleri.' },
            { key: 'Ӕ', label: 'Kuzey Osetya', sub: 'А ile Е bitişik. Osetçe.', keys: ['ӕ', 'Æ'], ids: ['ru-se'], main: 'Ӕ', short: 'А ile Е bitişik. Osetçe.' },
            { key: 'Ӝ', label: 'Udmurtya', sub: 'Noktalı Ж. Yalnızca Udmurtça.', keys: ['ӝ'], ids: ['ru-ud'], main: 'Ӝ', short: 'Noktalı Ж. Yalnızca Udmurtça.' },
            { key: 'Ӟ', label: 'Udmurtya', sub: 'Noktalı З. Yalnızca Udmurtça.', keys: ['ӟ'], ids: ['ru-ud'], main: 'Ӟ', short: 'Noktalı З. Yalnızca Udmurtça.' },
            { key: 'Ӥ', label: 'Udmurtya', sub: 'Noktalı И. Yalnızca Udmurtça.', keys: ['ӥ'], ids: ['ru-ud'], main: 'Ӥ', short: 'Noktalı И. Yalnızca Udmurtça.' },
            { key: 'Ӵ', label: 'Udmurtya', sub: 'Noktalı Ч. Yalnızca Udmurtça.', keys: ['ӵ'], ids: ['ru-ud'], main: 'Ӵ', short: 'Noktalı Ч. Yalnızca Udmurtça.' },
            {
              key: 'Ӧ',
              label: 'Udmurtya, Mari El, Komi, Hakasya, Altay Cumhuriyeti',
              sub: 'Noktalı О. Komi, Udmurtça, Marice, Hakasça ve Altayca.',
              keys: ['ӧ'],
              ids: ['ru-ud', 'ru-me', 'ru-ko', 'ru-kk', 'ru-al'],
              main: 'Ӧ',
              short: 'Noktalı О. Komi, Udmurtça, Marice, Hakasça ve Altayca.'
            },
            { key: 'І', label: 'Komi, Hakasya', sub: 'Latin i harfinin aynısı, küçüğü noktalı. Kafkasya’daki dik çubuk noktasızdır.', keys: ['і'], ids: ['ru-ko', 'ru-kk'], main: 'І', short: 'Latin i harfinin aynısı, küçüğü noktalı.' },
            { key: 'Ӱ', label: 'Mari El, Altay Cumhuriyeti, Hakasya', sub: 'Noktalı У. Marice, Altayca ve Hakasça.', keys: ['ӱ'], ids: ['ru-me', 'ru-al', 'ru-kk'], main: 'Ӱ', short: 'Noktalı У. Marice, Altayca ve Hakasça.' }
          ],
          pads: ['Ә', 'Ө', 'Ү', 'Ң', 'Һ', 'Җ', 'Ғ', 'Ҡ', 'Ҙ', 'Ҫ', 'Ӑ', 'Ӗ', 'Ӳ', 'Ҕ', 'Ҥ', 'Ӏ', 'Ӕ', 'Ӝ', 'Ӟ', 'Ӥ', 'Ӵ', 'Ӧ', 'Ӱ', 'І']
        },
        bandsTitle: 'Harften cumhuriyet',
        bands: [
          { key: 'Җ Ә Һ', cls: 'q2', title: 'Tataristan, Kalmukya', sub: 'İki dilde aynı altı harf var: Ә Ө Ү Җ Ң Һ. Kalmukya Hazar’a yakın kuru bozkırdadır, Tataristan İdil boyunda.', ids: ['ru-ta', 'ru-kl'] },
          { key: 'Ҡ Ҙ Ғ', cls: 'q2', title: 'Başkurdistan', sub: 'Ҡ ve Ҙ başka hiçbir yerde yok.', ids: ['ru-ba'] },
          { key: 'Ӑ Ӗ Ӳ', cls: 'q2', title: 'Çuvaşistan', sub: 'Üstü yaylı harfler. Kuyruklu Ҫ de var, onu Başkurtça da kullanır.', ids: ['ru-cu'] },
          { key: 'Ӝ Ӟ Ӵ', cls: 'q2', title: 'Udmurtya', sub: 'Noktalı Ж, З ve Ч yalnızca burada.', ids: ['ru-ud'] },
          { key: 'Ӧ', cls: 'q4', title: 'Komi', sub: 'Başka ek harf yoksa ve kuzeybatıdaysan Komi. Ӧ harfini Udmurtça, Marice, Hakasça ve Altayca da kullanır.', ids: ['ru-ko'] },
          { key: 'Ӱ Ӧ Ҥ', cls: 'q2', title: 'Mari El, Altay Cumhuriyeti', sub: 'Mari El İdil boyunda, Altay güney Sibirya’nın dağlarında.', ids: ['ru-me', 'ru-al'] },
          { key: 'Ӏ', cls: 'q5', title: 'Kuzey Kafkasya', sub: 'Dik çubuğa benzer. Çeçenya, İnguşetya, Dağıstan, Kabardino-Balkarya, Karaçay-Çerkesya, Adıge.', ids: ['ru-ad', 'ru-kb', 'ru-kc', 'ru-ce', 'ru-in', 'ru-da'] },
          { key: 'Ӕ', cls: 'q5', title: 'Kuzey Osetya', sub: 'Yalnızca Osetçede.', ids: ['ru-se'] },
          { key: 'Ҕ', cls: 'q6', title: 'Saha (Yakutistan)', sub: 'Yanında Ө, Ү ve Һ da görürsün.', ids: ['ru-sa'] },
          { key: 'Ө Ү Һ', cls: 'q6', title: 'Buryatya', sub: 'Ҕ yoksa ve Baykal çevresindeysen.', ids: ['ru-bu'] },
          { key: 'Ң Ө Ү', cls: 'q7', title: 'Tuva', sub: 'Ң var, Һ yok.', ids: ['ru-ty'] },
          { key: 'Ң Ӧ Ғ', cls: 'q7', title: 'Hakasya', sub: 'Noktalı Ӧ ve Ӱ, kuyruklu Ң ile birlikte.', ids: ['ru-kk'] },
          { key: 'Ä Š Č', cls: 'q4', title: 'Karelya', sub: 'Tek Latin harfli dil. Köy girişinde Rusça adın altında Karelce ad yazar.', ids: ['ru-kr'] }
        ],
        rulesTitle: 'Ortak harfler yanıltmasın',
        rules: [
          {
            title: 'Ә Ө Ү Ң Һ tek başına yetmez',
            body: 'Bu beş harfi Tataristan, Başkurdistan ve Kalmukya paylaşır. Ayıran harfi ara:',
            ids: ['ru-ta', 'ru-ba', 'ru-kl'],
            traps: [['Ҡ, Ҙ', 'Başkurdistan'], ['Җ', 'Tataristan ya da Kalmukya']]
          },
          {
            title: 'Noktalı harfler',
            body: 'Ӧ tek başına Komi, Udmurtya, Mari El, Hakasya ya da Altay olabilir. Yanındakine bak:',
            ids: ['ru-ud', 'ru-me', 'ru-ko', 'ru-kk', 'ru-al'],
            traps: [['Ӝ, Ӟ, Ӥ, Ӵ', 'Udmurtya'], ['Ӱ ve Ҥ', 'Mari El ya da Altay'], ['Ң', 'Hakasya']]
          }
        ],
        visualsTitle: 'Gerçek levhalar',
        visuals: [
          { id: 'v-tat', title: 'Tataristan', set: 'ru-tat', ids: ['ru-ta'], sub: 'Resmî levhalar iki dillidir. Sıradan sokak levhasında bu harfler her zaman çıkmaz.' },
          { id: 'v-ba', title: 'Başkurdistan', set: 'ru-ba', ids: ['ru-ba'], sub: 'Tatarcaya çok benzer; Ғ, Ҡ ya da Ҙ görürsen Başkurtçadır.' },
          { id: 'v-cu', title: 'Çuvaşistan', set: 'ru-cu', ids: ['ru-cu'], sub: 'Üstü yaylı Ӑ ve Ӗ ile kuyruklu Ҫ hemen göze çarpar.' },
          { id: 'v-ko', title: 'Komi', set: 'ru-ko', ids: ['ru-ko'], sub: 'Noktalı Ӧ Komi dilinde çok sık geçer.' },
          { id: 'v-kl', title: 'Kalmukya', set: 'ru-kl', ids: ['ru-kl'], sub: 'Harfleri Tatarcayla aynı; çevresi kuru bozkırdır.' },
          { id: 'v-ce', title: 'Çeçenya', set: 'ru-ch', ids: ['ru-ce'], sub: 'Ortadaki satırda dik çubuk: Ӏ.' },
          { id: 'v-se', title: 'Kuzey Osetya', set: 'ru-se', ids: ['ru-se'], sub: 'А ile Е bitişik: Ӕ. Osetçede neredeyse her sözcükte var.' },
          { id: 'v-bu', title: 'Buryatya', set: 'ru-bu', ids: ['ru-bu'], sub: 'Ortadaki satırda düz bacaklı Ү: Хүннү.' },
          { id: 'v-ty', title: 'Tuva', set: 'ru-ty', ids: ['ru-ty'], sub: 'Resmî levhanın bir yarısı Rusça, öbür yarısı Tuvacadır.' },
          { id: 'v-al', title: 'Altay Cumhuriyeti', set: 'ru-al', ids: ['ru-al'], sub: 'Gölün Altayca adı Алтын Кӧл: noktalı Ӧ.' },
          { id: 'v-sa', title: 'Saha', set: 'ru-sa', ids: ['ru-sa'], sub: 'Дүллүкү: düz bacaklı Ү arka arkaya.' },
          { id: 'v-kr', title: 'Karelya', set: 'ru-ka', ids: ['ru-kr'], sub: 'Rusça МЕГРЕГА, altında Karelce Mägrii.' },
          { id: 'v-ud', title: 'Udmurtya', set: 'ru-ud', ids: ['ru-ud'], sub: 'Bu tabelada yalnızca Ӧ görünüyor; Udmurtçaya özgü harfler Ӝ, Ӟ, Ӥ, Ӵ.' }
        ],
        ask: 'Bu harf nerede görülür?',
        plate: ''
      },
      {
        key: 'yerel',
        navLabel: 'Görünüm',
        icon: 'camera',
        drillPreset: 'yerel',
        mapMode: 'reg',
        labelMode: 'short',
        title: 'Bölgesel görünüm',
        lead: 'Tabela dili her yerde aynıdır; sokak değişir. Borulara, evlere, arabalara ve tapınaklara bak.',
        desc: 'Ahşap ev, boru, araba ve tapınaktan bölge.',
        rulesTitle: 'İki boruyu karıştırma',
        rules: [
          {
            title: 'Renge ve kalınlığa bak',
            body: 'İkisi de sokakta yerin üstünden geçer ama ülkenin iki ucunu söyler.',
            traps: [['İnce ve sarı', 'köy gazı; Volga boyu ve güney'], ['Kalın ve yalıtımlı', 'ısıtma hattı; donmuş topraklı kuzey']]
          }
        ],
        visualsTitle: '',
        visuals: [
          { id: 'ru-yer-ev', title: 'İri kütük evler', set: 'ru-yer-ev', ids: ['ru-ark', 'ru-vlg', 'ru-kr', 'ru-ko'], sub: 'Grileşmiş kalın kütükler, iki kat, çevrede orman: Arhangelsk, Vologda, Karelya, Komi.' },
          {
            id: 'ru-yer-gaz',
            title: 'Sarı gaz borusu',
            set: 'ru-yer-gaz',
            ids: ['ru-sam', 'ru-ta', 'ru-ba', 'ru-sar', 'ru-uly', 'ru-pnz', 'ru-vgg', 'ru-sta', 'ru-kda', 'ru-ros', 'ru-ore', 'ru-lip', 'ru-vor', 'ru-tam', 'ru-bel', 'ru-krs', 'ru-ad', 'ru-da', 'ru-ce', 'ru-in', 'ru-kb', 'ru-kc', 'ru-se', 'ru-ast', 'ru-kl', 'ru-cu', 'ru-mo', 'ru-niz'],
            sub: 'Evlerin önünden, yolun üstünden dirsek yapıp geçer. Volga boyu ve güney; Sibirya’nın doğusunda neredeyse yoktur.'
          },
          {
            id: 'ru-yer-isi',
            title: 'Yerden yüksek kalın boru',
            set: 'ru-yer-isi',
            ids: ['ru-yan', 'ru-sa', 'ru-chu', 'ru-mag', 'ru-nen', 'ru-kya', 'ru-ko'],
            sub: 'Donmuş toprağa gömülemeyen yalıtımlı ısıtma borusu, üstünde yaya merdiveni: Yamal, Saha, Çukotka, Magadan. Norilsk ve Vorkuta’da da vardır.'
          },
          {
            id: 'ru-yer-rhd',
            title: 'Direksiyonu sağda arabalar',
            set: 'ru-yer-rhd',
            ids: ['ru-pri', 'ru-yev', 'ru-sak', 'ru-kha', 'ru-amu', 'ru-mag', 'ru-kam', 'ru-sa', 'ru-zab', 'ru-bu'],
            sub: 'Japonya’dan gelen ikinci el arabalar. Çoğunluktaysa Uzak Doğu’dasın: Primorye’de arabaların %84’ü böyle, Moskova’da %1’i.'
          },
          {
            id: 'ru-yer-cami',
            title: 'İnce minareli cami',
            set: 'ru-yer-cami',
            ids: ['ru-da', 'ru-ce', 'ru-in', 'ru-kb', 'ru-kc', 'ru-ad', 'ru-se', 'ru-ta', 'ru-ba'],
            sub: 'Kafkasya cumhuriyetleri; Tataristan ve Başkurdistan’da da var. Fotoğraflar Dağıstan’dan.'
          },
          { id: 'ru-yer-bud', title: 'Beyaz stupalar, çok katlı çatılar', set: 'ru-yer-bud', ids: ['ru-bu', 'ru-ty', 'ru-kl', 'ru-zab'], sub: 'Budist tapınağı: Buryatya, Tuva, Kalmukya, Zabaykalye.' },
          { id: 'ru-yer-volkan', title: 'Şehrin üstünde volkan', set: 'ru-yer-volkan', ids: ['ru-kam'], sub: 'Petropavlovsk-Kamçatski, Kamçatka.' }
        ],
        practice: 'visual'
      }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
