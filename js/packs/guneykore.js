/* packs/guneykore.js — Güney Kore: Hangul il ve şehir adları, telefon alan kodları, bölgesel görünüm.
   Şema ve kurallar: KURALLAR.md. Bu dosya veridir: uydurma alan yok, olmayan bilgi boş kalır. */
(function (g) {
  'use strict';
  g.registerCountryPack({
    id: 'guneykore',
    name: 'Güney Kore',
    code: 'KR',
    area: 'Asya',
    tone: 'olive',
    sample: '수원',
    kunye: [['Trafik', 'Sağdan akar'], ['Yazı', 'Hangul'], ['İnternet adresi', '.kr'], ['Telefon', '+82']],
    geoVar: 'KR_GEO',
    themeId: 'th-guneykore',
    themeCfg: { aria: 'Güney Kore haritası', fit: 'Tüm Güney Kore haritasını göster', grid: { lat: [33, 39, 2], lon: [125, 130, 2], txt: [34, 38, 2], refLon: 128, refLat: 36 }, excludeWorld: ['South Korea', 'Korea'], bg: [] },
    srsPrefix: 'kr',
    simKmScale: 520,
    maxFitZoom: 7,
    labelSize: 9,
    unitLabel: 'il',
    unitLabelCap: 'İl',
    codeLabel: 'Alan kodu',
    phone: { cc: '82', lang: 'ko', tag: '', fmt: { "2": '#-1dd-dddd', "3": '#-1dd-dddd' }, names: ['행복마트', '우리슈퍼', '미소약국', '사랑미용실', '소망부동산', '엄마손식당', '튼튼정형외과', '푸른세탁소'] },
    codePrefix: 2,
    codeModeLabel: 'Kodun ilk iki hanesi',
    localLabel: 'Hangul',
    line: 'Hangul şehir adı, alan kodu, yol numarası',
    blurb: 'Tabeladaki şehir adını Hangul’dan okuyabilirsen ili bulursun. Okuyamazsan telefon numarasının başı ya da sarı kutudaki yol numarası yeter.',
    note: { title: 'Gwangju ve Güney Jeolla birleşti', text: '1 Temmuz 2026’dan beri ikisi tek idari birim. Görüntülerdeki tabelalar eski adları taşıdığı için haritada ayrı duruyorlar.' },
    regions: [
      { id: 'sudogwon', tr: 'Seul çevresi', lbl: 'Seul çevresi', key: 'SDG', color: 0, cue: 'Seul, İncheon ve ikisini çevreleyen Gyeonggi.' },
      { id: 'gangwon', tr: 'Gangwon', key: 'GNG', color: 1, cue: 'Doğuda dağlar ve kıyı.' },
      { id: 'hoseo', tr: 'Chungcheong', lbl: 'Chungcheong', key: 'HSO', color: 2, cue: 'Orta batı: iki Chungcheong, Daejeon ve Sejong.' },
      { id: 'honam', tr: 'Jeolla', lbl: 'Jeolla', key: 'HNM', color: 3, cue: 'Güneybatı: iki Jeolla ve Gwangju.' },
      { id: 'yeongnam', tr: 'Gyeongsang', lbl: 'Gyeongsang', key: 'YNM', color: 4, cue: 'Güneydoğu: iki Gyeongsang, Busan, Daegu ve Ulsan.' },
      { id: 'jeju', tr: 'Jeju', key: 'JEJ', color: 5, cue: 'Güneydeki volkanik ada.' }
    ],
    units: [
      { id: '11', name: 'Seul', short: 'Seul', local: '서울', cap: 'Seul', reg: 'sudogwon', codes: ['02'] },
      { id: '28', name: 'İncheon', short: 'İncheon', local: '인천', cap: 'İncheon', reg: 'sudogwon', codes: ['032'] },
      { id: '41', name: 'Gyeonggi', short: 'Gyeonggi', local: '경기', cap: 'Suwon', reg: 'sudogwon', codes: ['031'] },
      { id: '42', name: 'Gangwon', short: 'Gangwon', local: '강원', cap: 'Chuncheon', reg: 'gangwon', codes: ['033'], cue: 'Yaylada ağaçsız otlak ve rüzgâr türbinleri (Daegwallyeong).' },
      { id: '30', name: 'Daejeon', short: 'Daejeon', local: '대전', cap: 'Daejeon', reg: 'hoseo', codes: ['042'] },
      { id: '50', name: 'Sejong', short: 'Sejong', local: '세종', cap: 'Sejong', reg: 'hoseo', codes: ['044'] },
      { id: '43', name: 'Kuzey Chungcheong', short: 'Chungbuk', local: '충북', cap: 'Cheongju', reg: 'hoseo', codes: ['043'] },
      { id: '44', name: 'Güney Chungcheong', short: 'Chungnam', local: '충남', cap: 'Hongseong', reg: 'hoseo', codes: ['041'] },
      { id: '29', name: 'Gwangju', short: 'Gwangju', local: '광주', cap: 'Gwangju', reg: 'honam', codes: ['062'], cue: '1 Temmuz 2026’dan beri Gwangju ile Güney Jeolla tek idari birim; tabelalarda eski adlar sürüyor.' },
      { id: '45', name: 'Kuzey Jeolla', short: 'Jeonbuk', local: '전북', cap: 'Jeonju', reg: 'honam', codes: ['063'] },
      { id: '46', name: 'Güney Jeolla', short: 'Jeonnam', local: '전남', cap: 'Muan', reg: 'honam', codes: ['061'], cue: '1 Temmuz 2026’dan beri Gwangju ile Güney Jeolla tek idari birim; tabelalarda eski adlar sürüyor.' },
      { id: '26', name: 'Busan', short: 'Busan', local: '부산', cap: 'Busan', reg: 'yeongnam', codes: ['051'] },
      { id: '27', name: 'Daegu', short: 'Daegu', local: '대구', cap: 'Daegu', reg: 'yeongnam', codes: ['053'] },
      { id: '31', name: 'Ulsan', short: 'Ulsan', local: '울산', cap: 'Ulsan', reg: 'yeongnam', codes: ['052'] },
      { id: '47', name: 'Kuzey Gyeongsang', short: 'Gyeongbuk', local: '경북', cap: 'Andong', reg: 'yeongnam', codes: ['054'] },
      { id: '48', name: 'Güney Gyeongsang', short: 'Gyeongnam', local: '경남', cap: 'Changwon', reg: 'yeongnam', codes: ['055'], cue: 'Namhae’de denize inen basamaklı çeltikler.' },
      { id: '49', name: 'Jeju', short: 'Jeju', local: '제주', cap: 'Jeju', reg: 'jeju', codes: ['064'], cue: 'Siyah bazalt tarla duvarı, mandalina bahçesi, otla kaplı küçük volkan konileri.' }
    ],
    topics: [
      {
        key: 'hangul',
        sample: '수원',
        navLabel: 'Hangul',
        icon: 'langs',
        drillPreset: 'hangul',
        mapMode: 'reg',
        labelMode: 'local',
        title: 'İl ve şehir adları',
        lead: 'Yol levhasında adın altında Latin harfli yazılışı da olur; dükkânlarda çoğunlukla yalnız Hangul vardır. İl adları iki hecelidir ve hecelerin anlamı sabittir.',
        desc: 'Tabeladaki addan il: 경기, 충북, 수원.',
        decoder: {
          placeholder: 'Hangul ya da Latin harfli ad',
          hint: 'Örnek: 수원, Jeonju, 충북',
          noHit: 'Bu ad listede yok. İller, şehirler ve ilçeler (군) var; mahalle adları yok.',
          entries: [
            { key: '서울', label: 'Seul', sub: 'Büyükşehir.', keys: ['서울특별시', 'seul'], ids: ['11'], main: '서울' },
            { key: '인천', label: 'İncheon', sub: 'Büyükşehir.', keys: ['인천광역시', 'incheon'], ids: ['28'], main: '인천' },
            { key: '경기', label: 'Gyeonggi', sub: 'Merkezi Suwon.', keys: ['경기도', 'gyeonggi'], ids: ['41'], main: '경기' },
            { key: '강원', label: 'Gangwon', sub: 'Merkezi Chuncheon.', keys: ['강원특별자치도', 'gangwon'], ids: ['42'], main: '강원' },
            { key: '대전', label: 'Daejeon', sub: 'Büyükşehir.', keys: ['대전광역시', 'daejeon'], ids: ['30'], main: '대전' },
            { key: '세종', label: 'Sejong', sub: 'Büyükşehir.', keys: ['세종특별자치시', 'sejong'], ids: ['50'], main: '세종' },
            { key: '충북', label: 'Kuzey Chungcheong', sub: 'Merkezi Cheongju.', keys: ['충청북도', 'chungbuk', 'kuzey chungcheong'], ids: ['43'], main: '충북' },
            { key: '충남', label: 'Güney Chungcheong', sub: 'Merkezi Hongseong.', keys: ['충청남도', 'chungnam', 'güney chungcheong'], ids: ['44'], main: '충남' },
            { key: '광주', label: 'Gwangju', sub: 'Büyükşehir.', keys: ['광주광역시', 'gwangju'], ids: ['29'], main: '광주' },
            { key: '전북', label: 'Kuzey Jeolla', sub: 'Merkezi Jeonju.', keys: ['전북특별자치도', 'jeonbuk', 'kuzey jeolla (jeonbuk)'], ids: ['45'], main: '전북' },
            { key: '전남', label: 'Güney Jeolla', sub: 'Merkezi Muan.', keys: ['전라남도', 'jeonnam', 'güney jeolla (jeonnam)'], ids: ['46'], main: '전남' },
            { key: '부산', label: 'Busan', sub: 'Büyükşehir.', keys: ['부산광역시', 'busan'], ids: ['26'], main: '부산' },
            { key: '대구', label: 'Daegu', sub: 'Büyükşehir.', keys: ['대구광역시', 'daegu'], ids: ['27'], main: '대구' },
            { key: '울산', label: 'Ulsan', sub: 'Büyükşehir.', keys: ['울산광역시', 'ulsan'], ids: ['31'], main: '울산' },
            { key: '경북', label: 'Kuzey Gyeongsang', sub: 'Merkezi Andong.', keys: ['경상북도', 'gyeongbuk', 'kuzey gyeongsang'], ids: ['47'], main: '경북' },
            { key: '경남', label: 'Güney Gyeongsang', sub: 'Merkezi Changwon.', keys: ['경상남도', 'gyeongnam', 'güney gyeongsang'], ids: ['48'], main: '경남' },
            { key: '제주', label: 'Jeju', sub: 'Merkezi Jeju.', keys: ['제주특별자치도', 'jeju'], ids: ['49'], main: '제주' },
            { key: '수원', label: 'Gyeonggi', sub: 'Suwon, Gyeonggi ilinde.', keys: ['suwon'], ids: ['41'], main: '수원' },
            { key: '성남', label: 'Gyeonggi', sub: 'Seongnam, Gyeonggi ilinde.', keys: ['seongnam'], ids: ['41'], main: '성남' },
            { key: '고양', label: 'Gyeonggi', sub: 'Goyang, Gyeonggi ilinde.', keys: ['goyang'], ids: ['41'], main: '고양' },
            { key: '용인', label: 'Gyeonggi', sub: 'Yongin, Gyeonggi ilinde.', keys: ['yongin'], ids: ['41'], main: '용인' },
            { key: '부천', label: 'Gyeonggi', sub: 'Bucheon, Gyeonggi ilinde.', keys: ['bucheon'], ids: ['41'], main: '부천' },
            { key: '안산', label: 'Gyeonggi', sub: 'Ansan, Gyeonggi ilinde.', keys: ['ansan'], ids: ['41'], main: '안산' },
            { key: '안양', label: 'Gyeonggi', sub: 'Anyang, Gyeonggi ilinde.', keys: ['anyang'], ids: ['41'], main: '안양' },
            { key: '화성', label: 'Gyeonggi', sub: 'Hwaseong, Gyeonggi ilinde.', keys: ['hwaseong'], ids: ['41'], main: '화성' },
            { key: '평택', label: 'Gyeonggi', sub: 'Pyeongtaek, Gyeonggi ilinde.', keys: ['pyeongtaek'], ids: ['41'], main: '평택' },
            { key: '의정부', label: 'Gyeonggi', sub: 'Uijeongbu, Gyeonggi ilinde.', keys: ['uijeongbu'], ids: ['41'], main: '의정부' },
            { key: '파주', label: 'Gyeonggi', sub: 'Paju, Gyeonggi ilinde.', keys: ['paju'], ids: ['41'], main: '파주' },
            { key: '김포', label: 'Gyeonggi', sub: 'Gimpo, Gyeonggi ilinde.', keys: ['gimpo'], ids: ['41'], main: '김포' },
            { key: '남양주', label: 'Gyeonggi', sub: 'Namyangju, Gyeonggi ilinde.', keys: ['namyangju'], ids: ['41'], main: '남양주' },
            { key: '광주시', label: 'Gyeonggi', sub: 'Gwangju, Gyeonggi ilinde.', keys: ['gwangju (gyeonggi)'], ids: ['41'], main: '광주시' },
            { key: '춘천', label: 'Gangwon', sub: 'Chuncheon, Gangwon ilinde.', keys: ['chuncheon'], ids: ['42'], main: '춘천' },
            { key: '원주', label: 'Gangwon', sub: 'Wonju, Gangwon ilinde.', keys: ['wonju'], ids: ['42'], main: '원주' },
            { key: '강릉', label: 'Gangwon', sub: 'Gangneung, Gangwon ilinde.', keys: ['gangneung'], ids: ['42'], main: '강릉' },
            { key: '속초', label: 'Gangwon', sub: 'Sokcho, Gangwon ilinde.', keys: ['sokcho'], ids: ['42'], main: '속초' },
            { key: '동해', label: 'Gangwon', sub: 'Donghae, Gangwon ilinde.', keys: ['donghae'], ids: ['42'], main: '동해' },
            { key: '평창', label: 'Gangwon', sub: 'Pyeongchang, Gangwon ilinde.', keys: ['pyeongchang'], ids: ['42'], main: '평창' },
            { key: '청주', label: 'Kuzey Chungcheong', sub: 'Cheongju, Kuzey Chungcheong ilinde.', keys: ['cheongju'], ids: ['43'], main: '청주' },
            { key: '충주', label: 'Kuzey Chungcheong', sub: 'Chungju, Kuzey Chungcheong ilinde.', keys: ['chungju'], ids: ['43'], main: '충주' },
            { key: '제천', label: 'Kuzey Chungcheong', sub: 'Jecheon, Kuzey Chungcheong ilinde.', keys: ['jecheon'], ids: ['43'], main: '제천' },
            { key: '천안', label: 'Güney Chungcheong', sub: 'Cheonan, Güney Chungcheong ilinde.', keys: ['cheonan'], ids: ['44'], main: '천안' },
            { key: '아산', label: 'Güney Chungcheong', sub: 'Asan, Güney Chungcheong ilinde.', keys: ['asan'], ids: ['44'], main: '아산' },
            { key: '공주', label: 'Güney Chungcheong', sub: 'Gongju, Güney Chungcheong ilinde.', keys: ['gongju'], ids: ['44'], main: '공주' },
            { key: '서산', label: 'Güney Chungcheong', sub: 'Seosan, Güney Chungcheong ilinde.', keys: ['seosan'], ids: ['44'], main: '서산' },
            { key: '당진', label: 'Güney Chungcheong', sub: 'Dangjin, Güney Chungcheong ilinde.', keys: ['dangjin'], ids: ['44'], main: '당진' },
            { key: '전주', label: 'Kuzey Jeolla', sub: 'Jeonju, Kuzey Jeolla ilinde.', keys: ['jeonju'], ids: ['45'], main: '전주' },
            { key: '익산', label: 'Kuzey Jeolla', sub: 'Iksan, Kuzey Jeolla ilinde.', keys: ['iksan'], ids: ['45'], main: '익산' },
            { key: '군산', label: 'Kuzey Jeolla', sub: 'Gunsan, Kuzey Jeolla ilinde.', keys: ['gunsan'], ids: ['45'], main: '군산' },
            { key: '남원', label: 'Kuzey Jeolla', sub: 'Namwon, Kuzey Jeolla ilinde.', keys: ['namwon'], ids: ['45'], main: '남원' },
            { key: '목포', label: 'Güney Jeolla', sub: 'Mokpo, Güney Jeolla ilinde.', keys: ['mokpo'], ids: ['46'], main: '목포' },
            { key: '여수', label: 'Güney Jeolla', sub: 'Yeosu, Güney Jeolla ilinde.', keys: ['yeosu'], ids: ['46'], main: '여수' },
            { key: '순천', label: 'Güney Jeolla', sub: 'Suncheon, Güney Jeolla ilinde.', keys: ['suncheon'], ids: ['46'], main: '순천' },
            { key: '나주', label: 'Güney Jeolla', sub: 'Naju, Güney Jeolla ilinde.', keys: ['naju'], ids: ['46'], main: '나주' },
            { key: '광양', label: 'Güney Jeolla', sub: 'Gwangyang, Güney Jeolla ilinde.', keys: ['gwangyang'], ids: ['46'], main: '광양' },
            { key: '무안', label: 'Güney Jeolla', sub: 'Muan, Güney Jeolla ilinde.', keys: ['muan'], ids: ['46'], main: '무안' },
            { key: '포항', label: 'Kuzey Gyeongsang', sub: 'Pohang, Kuzey Gyeongsang ilinde.', keys: ['pohang'], ids: ['47'], main: '포항' },
            { key: '구미', label: 'Kuzey Gyeongsang', sub: 'Gumi, Kuzey Gyeongsang ilinde.', keys: ['gumi'], ids: ['47'], main: '구미' },
            { key: '경주', label: 'Kuzey Gyeongsang', sub: 'Gyeongju, Kuzey Gyeongsang ilinde.', keys: ['gyeongju'], ids: ['47'], main: '경주' },
            { key: '안동', label: 'Kuzey Gyeongsang', sub: 'Andong, Kuzey Gyeongsang ilinde.', keys: ['andong'], ids: ['47'], main: '안동' },
            { key: '경산', label: 'Kuzey Gyeongsang', sub: 'Gyeongsan, Kuzey Gyeongsang ilinde.', keys: ['gyeongsan'], ids: ['47'], main: '경산' },
            { key: '창원', label: 'Güney Gyeongsang', sub: 'Changwon, Güney Gyeongsang ilinde.', keys: ['changwon'], ids: ['48'], main: '창원' },
            { key: '김해', label: 'Güney Gyeongsang', sub: 'Gimhae, Güney Gyeongsang ilinde.', keys: ['gimhae'], ids: ['48'], main: '김해' },
            { key: '진주', label: 'Güney Gyeongsang', sub: 'Jinju, Güney Gyeongsang ilinde.', keys: ['jinju'], ids: ['48'], main: '진주' },
            { key: '양산', label: 'Güney Gyeongsang', sub: 'Yangsan, Güney Gyeongsang ilinde.', keys: ['yangsan'], ids: ['48'], main: '양산' },
            { key: '거제', label: 'Güney Gyeongsang', sub: 'Geoje, Güney Gyeongsang ilinde.', keys: ['geoje'], ids: ['48'], main: '거제' },
            { key: '통영', label: 'Güney Gyeongsang', sub: 'Tongyeong, Güney Gyeongsang ilinde.', keys: ['tongyeong'], ids: ['48'], main: '통영' },
            { key: '서귀포', label: 'Jeju', sub: 'Seogwipo, Jeju ilinde.', keys: ['seogwipo'], ids: ['49'], main: '서귀포' }
          ],
          /* geri kalan bütün şehir (시) ve ilçeler (군): yalnızca arama kutusu için, soru olmaz */
          more: {
            '41': '광명 Gwangmyeong, 동두천 Dongducheon, 과천 Gwacheon, 구리 Guri, 오산 Osan, 시흥 Siheung, 군포 Gunpo, 의왕 Uiwang, 하남 Hanam, 이천 Icheon, 안성 Anseong, 양주 Yangju, 포천 Pocheon, 여주 Yeoju, 연천 Yeoncheon, 가평 Gapyeong, 양평 Yangpyeong',
            '42': '태백 Taebaek, 삼척 Samcheok, 홍천 Hongcheon, 횡성 Hoengseong, 영월 Yeongwol, 정선 Jeongseon, 철원 Cheorwon, 화천 Hwacheon, 양구 Yanggu, 인제 Inje, 고성 Goseong, 양양 Yangyang',
            '43': '보은 Boeun, 옥천 Okcheon, 영동 Yeongdong, 증평 Jeungpyeong, 진천 Jincheon, 괴산 Goesan, 음성 Eumseong, 단양 Danyang',
            '44': '보령 Boryeong, 논산 Nonsan, 계룡 Gyeryong, 금산 Geumsan, 부여 Buyeo, 서천 Seocheon, 청양 Cheongyang, 홍성 Hongseong, 예산 Yesan, 태안 Taean',
            '45': '정읍 Jeongeup, 김제 Gimje, 완주 Wanju, 진안 Jinan, 무주 Muju, 장수 Jangsu, 임실 Imsil, 순창 Sunchang, 고창 Gochang, 부안 Buan',
            '46': '담양 Damyang, 곡성 Gokseong, 구례 Gurye, 고흥 Goheung, 보성 Boseong, 화순 Hwasun, 장흥 Jangheung, 강진 Gangjin, 해남 Haenam, 영암 Yeongam, 함평 Hampyeong, 영광 Yeonggwang, 장성 Jangseong, 완도 Wando, 진도 Jindo, 신안 Sinan',
            '47': '김천 Gimcheon, 영주 Yeongju, 영천 Yeongcheon, 상주 Sangju, 문경 Mungyeong, 의성 Uiseong, 청송 Cheongsong, 영양 Yeongyang, 영덕 Yeongdeok, 청도 Cheongdo, 고령 Goryeong, 성주 Seongju, 칠곡 Chilgok, 예천 Yecheon, 봉화 Bonghwa, 울진 Uljin, 울릉 Ulleung',
            '27': '군위 Gunwi',
            '48': '사천 Sacheon, 밀양 Miryang, 의령 Uiryeong, 함안 Haman, 창녕 Changnyeong, 고성 Goseong, 남해 Namhae, 하동 Hadong, 산청 Sancheong, 함양 Hamyang, 거창 Geochang, 합천 Hapcheon'
          }
        },
        bandsTitle: 'Heceyi çöz',
        bands: [
          { key: '북', cls: 'qn', title: 'Kuzey', sub: '충북, 전북 ve 경북 haritada kendi çiftinin kuzeyindedir.', ids: ['43', '45', '47'] },
          { key: '남', cls: 'qn', title: 'Güney', sub: '충남, 전남 ve 경남.', ids: ['44', '46', '48'] },
          { key: '충', cls: 'q2', title: 'Chungcheong, orta', sub: '충북 kuzeyi, 충남 güneyi.', ids: ['43', '44'] },
          { key: '전', cls: 'q3', title: 'Jeolla, güneybatı', sub: '전북 kuzeyi, 전남 güneyi.', ids: ['45', '46'] },
          { key: '경', cls: 'q4', title: 'Gyeongsang, güneydoğu', sub: '경북 kuzeyi, 경남 güneyi. İstisna: 경기, Seul’ün çevresi.', ids: ['47', '48'] }
        ],
        rulesTitle: 'Karışanlar',
        rules: [
          { title: '대구 ve 대전', body: '대구 Daegu güneydoğuda, 대전 Daejeon ülkenin ortasında.', ids: ['27', '30'] },
          { title: '충주, 전주, 경주', body: 'Chungju ortada, Jeonju güneybatıda, Gyeongju güneydoğuda.', ids: ['43', '45', '47'] },
          { title: 'İki Gwangju var', body: '광주 güneybatıdaki büyükşehir. 광주시 ise Seul’ün güneydoğusunda, Gyeonggi’de küçük bir şehir.', ids: ['29', '41'] },
          {
            title: 'Sokak levhasındaki ayrıntılar',
            body: 'Bir topluluk derlemesinden; kesin değildir.',
            traps: [
              ['Martı işareti', 'Busan'],
              ['Yan sokak adında 북, 동, 남, 서', 'Daegu'],
              ['Yan sokak adında 가, 나, 다, 라', 'Seul'],
              ['Yuvarlak, el yazısı gibi harfler', 'Seul (Gangnam ve Guro dışında)'],
              ['Levhanın arkasında kale resmi', 'Suwon'],
              ['Levhanın arkasında 미항 목포', 'Mokpo'],
              ['Levha, lamba ve trafik ışığı tek direkte', 'Jeonju'],
              ['Levhayı tutan kiriş kavisli', 'Daejeon'],
              ['Hangul, Çince ve Latin bir arada', 'Jeju']
            ]
          }
        ],
        visuals: [
          {
            id: 'kr-dir',
            title: 'Üst geçit levhası',
            sub: 'Büyük Hangul adın altında küçük Latin yazılışı durur. Yeşil otoyol ve şehir dışı, mavi şehir içi yollar.',
            set: 'kr-yon',
            ids: ['11', '28', '41', '42', '30', '50', '43', '44', '29', '45', '46', '26', '27', '31', '47', '48', '49'],
            quiz: false
          },
          { id: 'kr-sinir', title: 'İl sınırı', set: 'kr-border', ids: ['11', '41', '42'], sub: 'Sınırı geçerken yeni ilin adı büyük yazar; alttaki küçük panel ilçeyi söyler.', quiz: false },
          { id: 'kr-gb', title: 'Şehir adından il', set: 'kr-gb', ids: ['47'], sub: '김천, 상주 ve 문경 aynı levhada: üçü de Kuzey Gyeongsang’da. Uzaktaki 충주 komşu ildedir.' }
        ],
        visualsTitle: 'Yol levhasında',
        ask: 'Burası hangi ilde?',
        lists: [
          {
            title: 'İller ve büyük şehirleri',
            note: 'Daha küçük yerleri üstteki arama kutusu bilir.',
            plate: 'green',
            rows: [
              {
                key: '경기',
                title: 'Gyeonggi',
                sub: '수원 Suwon, 성남 Seongnam, 고양 Goyang, 용인 Yongin, 부천 Bucheon, 안산 Ansan, 안양 Anyang, 화성 Hwaseong, 평택 Pyeongtaek, 의정부 Uijeongbu, 파주 Paju, 김포 Gimpo, 남양주 Namyangju, 광주시 Gwangju.',
                ids: ['41']
              },
              { key: '강원', title: 'Gangwon', sub: '춘천 Chuncheon, 원주 Wonju, 강릉 Gangneung, 속초 Sokcho, 동해 Donghae, 평창 Pyeongchang.', ids: ['42'] },
              { key: '충북', title: 'Kuzey Chungcheong', sub: '청주 Cheongju, 충주 Chungju, 제천 Jecheon.', ids: ['43'] },
              { key: '충남', title: 'Güney Chungcheong', sub: '천안 Cheonan, 아산 Asan, 공주 Gongju, 서산 Seosan, 당진 Dangjin.', ids: ['44'] },
              { key: '전북', title: 'Kuzey Jeolla', sub: '전주 Jeonju, 익산 Iksan, 군산 Gunsan, 남원 Namwon.', ids: ['45'] },
              { key: '전남', title: 'Güney Jeolla', sub: '목포 Mokpo, 여수 Yeosu, 순천 Suncheon, 나주 Naju, 광양 Gwangyang, 무안 Muan.', ids: ['46'] },
              { key: '경북', title: 'Kuzey Gyeongsang', sub: '포항 Pohang, 구미 Gumi, 경주 Gyeongju, 안동 Andong, 경산 Gyeongsan.', ids: ['47'] },
              { key: '경남', title: 'Güney Gyeongsang', sub: '창원 Changwon, 김해 Gimhae, 진주 Jinju, 양산 Yangsan, 거제 Geoje, 통영 Tongyeong.', ids: ['48'] },
              { key: '제주', title: 'Jeju', sub: '서귀포 Seogwipo.', ids: ['49'] }
            ]
          },
          {
            title: 'Kendi başına il sayılan şehirler',
            plate: 'green',
            rows: [
              { key: '서울', title: 'Seul', sub: 'Başkent.', ids: ['11'] },
              { key: '인천', title: 'İncheon', sub: 'Seul’ün batısı, kıyı.', ids: ['28'] },
              { key: '대전', title: 'Daejeon', sub: 'Ülkenin ortası.', ids: ['30'] },
              { key: '세종', title: 'Sejong', sub: 'Daejeon’un kuzeyi.', ids: ['50'] },
              { key: '광주', title: 'Gwangju', sub: 'Güneybatı, Jeolla’nın ortası.', ids: ['29'] },
              { key: '부산', title: 'Busan', sub: 'Güneydoğu kıyısı.', ids: ['26'] },
              { key: '대구', title: 'Daegu', sub: 'Güneydoğu, iç kesim.', ids: ['27'] },
              { key: '울산', title: 'Ulsan', sub: 'Güneydoğu kıyısı, Busan’ın kuzeyi.', ids: ['31'] }
            ]
          }
        ]
      },
      {
        key: 'alan',
        sample: '051',
        navLabel: 'Alan kodu',
        icon: 'phone',
        drillPreset: 'code',
        mapMode: 'code',
        labelMode: 'code',
        title: 'Alan kodları',
        lead: 'Tabeladaki sabit hat numarası ilin koduyla başlar. 010 cep telefonudur, yer göstermez.',
        desc: 'Numaranın başından il: 02, 051, 064.',
        decoder: {
          placeholder: 'Numaranın başını yaz',
          hint: 'Örnek: 02, 051, 064-123-4567',
          noHit: 'Böyle bir alan kodu yok. 010 cep telefonudur.',
          entries: [
            { key: '02', label: 'Seul', sub: 'Gwacheon, Gwangmyeong ve Goyang ile Hanam’ın bir bölümü de.', keys: ['seul'], ids: ['11'], main: '02', short: 'Gwacheon, Gwangmyeong ve Goyang ile Hanam’ın bir bölümü de.' },
            { key: '031', label: 'Gyeonggi', sub: '', keys: ['gyeonggi'], ids: ['41'], main: '031', short: 'Gyeonggi' },
            { key: '032', label: 'İncheon', sub: 'Gyeonggi’deki Bucheon da bu kodu kullanır.', keys: ['i̇ncheon'], ids: ['28', '41'], main: '032', short: 'Gyeonggi’deki Bucheon da bu kodu kullanır.' },
            { key: '033', label: 'Gangwon', sub: '', keys: ['gangwon'], ids: ['42'], main: '033', short: 'Gangwon' },
            { key: '041', label: 'Güney Chungcheong', sub: '', keys: ['güney chungcheong'], ids: ['44'], main: '041', short: 'Güney Chungcheong' },
            { key: '042', label: 'Daejeon', sub: 'Gyeryong da bu kodu kullanır.', keys: ['daejeon'], ids: ['30'], main: '042', short: 'Gyeryong da bu kodu kullanır.' },
            { key: '043', label: 'Kuzey Chungcheong', sub: '', keys: ['kuzey chungcheong'], ids: ['43'], main: '043', short: 'Kuzey Chungcheong' },
            { key: '044', label: 'Sejong', sub: '', keys: ['sejong'], ids: ['50'], main: '044', short: 'Sejong' },
            { key: '051', label: 'Busan', sub: '', keys: ['busan'], ids: ['26'], main: '051', short: 'Busan' },
            { key: '052', label: 'Ulsan', sub: '', keys: ['ulsan'], ids: ['31'], main: '052', short: 'Ulsan' },
            { key: '053', label: 'Daegu', sub: 'Kuzey Gyeongsang’daki Gyeongsan da bu kodu kullanır.', keys: ['daegu'], ids: ['27', '47'], main: '053', short: 'Kuzey Gyeongsang’daki Gyeongsan da bu kodu kullanır.' },
            { key: '054', label: 'Kuzey Gyeongsang', sub: '', keys: ['kuzey gyeongsang'], ids: ['47'], main: '054', short: 'Kuzey Gyeongsang' },
            { key: '055', label: 'Güney Gyeongsang', sub: '', keys: ['güney gyeongsang'], ids: ['48'], main: '055', short: 'Güney Gyeongsang' },
            { key: '061', label: 'Güney Jeolla', sub: '', keys: ['güney jeolla'], ids: ['46'], main: '061', short: 'Güney Jeolla' },
            { key: '062', label: 'Gwangju', sub: '', keys: ['gwangju'], ids: ['29'], main: '062', short: 'Gwangju' },
            { key: '063', label: 'Kuzey Jeolla', sub: '', keys: ['kuzey jeolla'], ids: ['45'], main: '063', short: 'Kuzey Jeolla' },
            { key: '064', label: 'Jeju', sub: '', keys: ['jeju'], ids: ['49'], main: '064', short: 'Jeju' }
          ]
        },
        bandsTitle: 'İlk iki haneye göre',
        bands: [
          { cls: 'q0', key: '02', title: 'Seul', sub: 'Yanındaki Gwacheon ve Gwangmyeong da 02 kullanır.', ids: ['11'] },
          { cls: 'q1', key: '03x', title: 'Kuzey', sub: '031 Gyeonggi, 032 İncheon, 033 Gangwon.', ids: ['41', '28', '42'] },
          { cls: 'q2', key: '04x', title: 'Orta', sub: '041 Güney Chungcheong, 042 Daejeon, 043 Kuzey Chungcheong, 044 Sejong.', ids: ['44', '30', '43', '50'] },
          { cls: 'q4', key: '05x', title: 'Güneydoğu', sub: '051 Busan, 052 Ulsan, 053 Daegu, 054 Kuzey Gyeongsang, 055 Güney Gyeongsang.', ids: ['26', '31', '27', '47', '48'] },
          { cls: 'q3', key: '06x', title: 'Güneybatı ve Jeju', sub: '061 Güney Jeolla, 062 Gwangju, 063 Kuzey Jeolla, 064 Jeju.', ids: ['46', '29', '45', '49'] }
        ],
        rulesTitle: 'Büyükşehrin kodu çevresinden farklıdır',
        rules: [
          {
            title: 'Kodu görünce çevredeki ili yazma',
            body: 'Bir numara fark, ayrı bir il demektir:',
            ids: ['26', '31', '27', '30', '29', '28'],
            traps: [['051 Busan', 'çevresi 055'], ['053 Daegu', 'çevresi 054'], ['042 Daejeon', 'çevresi 041'], ['062 Gwangju', 'çevresi 061'], ['032 İncheon', 'çevresi 031']]
          }
        ],
        phones: {
          head: '전화',
          color: '#1f4e99',
          rows: [
            { code: '02', rest: '-123-4567', note: 'Seul, tek iki haneli kod' },
            { code: '051', rest: '-123-4567', note: 'Busan' },
            { rest: '010-1234-5678', note: 'cep, yer göstermez', dim: true },
            { rest: '734-6622', note: 'kodsuz yerel numara', dim: true }
          ]
        },
        visuals: [
          { id: 'kr-033', title: 'Dükkân tabelasında', set: 'kr-033', ids: ['42'], sub: '033 Gangwon’dur. Aynı tabelada kodsuz bir yerel numara ve 010 ile başlayan bir cep numarası da olabilir.' }
        ]
      },
      {
        key: 'yollar',
        sample: '1022',
        navLabel: 'Yol numarası',
        icon: 'road',
        drillPreset: 'yollar',
        mapMode: 'reg',
        labelMode: 'short',
        title: 'Yerel yol numaraları',
        lead: 'Sarı kutudaki sayı yerel yoldur (지방도) ve başı ili verir. 514 yazıyorsa Kuzey Chungcheong, 1022 yazıyorsa Güney Gyeongsang.',
        desc: 'Sarı kutudaki sayının başından il: 514, 1022.',
        decoder: {
          placeholder: 'Sarı kutudaki sayı',
          hint: 'Örnek: 514, 1022',
          noHit: 'Bu sayı ili göstermez. Üç haneliler 3–9, dört haneliler 10 ya da 11 ile başlar; iki haneliler birden çok ilden geçer.',
          entries: [
            { key: '3xx', label: 'Gyeonggi', sub: 'Üç haneli, 3 ile başlar.', ids: ['41'] },
            { key: '4xx', label: 'Gangwon', sub: 'Üç haneli, 4 ile başlar.', ids: ['42'] },
            { key: '5xx', label: 'Kuzey Chungcheong', sub: 'Üç haneli, 5 ile başlar.', ids: ['43'] },
            { key: '6xx', label: 'Güney Chungcheong', sub: 'Üç haneli, 6 ile başlar.', ids: ['44'] },
            { key: '7xx', label: 'Kuzey Jeolla', sub: 'Üç haneli, 7 ile başlar.', ids: ['45'] },
            { key: '8xx', label: 'Güney Jeolla', sub: 'Üç haneli, 8 ile başlar.', ids: ['46'] },
            { key: '9xx', label: 'Kuzey Gyeongsang', sub: 'Üç haneli, 9 ile başlar.', ids: ['47'] },
            { key: '10xx', label: 'Güney Gyeongsang', sub: 'Dört haneli, 10 ile başlar.', ids: ['48'] },
            { key: '11xx', label: 'Jeju', sub: 'Dört haneli, 11 ile başlar.', ids: ['49'] }
          ]
        },
        visuals: [
          { id: 'kr-1022', title: '1022', set: 'kr-1022', ids: ['48'], sub: '10 ile başlar: Güney Gyeongsang. Yeşil levhada sarı kutu yerel yol demektir.' },
          { id: 'kr-514', title: '514', set: 'kr-514', ids: ['43'], sub: '5 ile başlar: Kuzey Chungcheong.' }
        ],
        bandsTitle: 'Sayının başı',
        plate: 'yellow',
        bands: [
          { key: '3', title: 'Gyeonggi', sub: '', ids: ['41'] },
          { key: '4', title: 'Gangwon', sub: '', ids: ['42'] },
          { key: '5', title: 'Kuzey Chungcheong', sub: '', ids: ['43'] },
          { key: '6', title: 'Güney Chungcheong', sub: '', ids: ['44'] },
          { key: '7', title: 'Kuzey Jeolla', sub: '', ids: ['45'] },
          { key: '8', title: 'Güney Jeolla', sub: '', ids: ['46'] },
          { key: '9', title: 'Kuzey Gyeongsang', sub: '', ids: ['47'] },
          { key: '10', title: 'Güney Gyeongsang', sub: '', ids: ['48'] },
          { key: '11', title: 'Jeju', sub: '', ids: ['49'] }
        ],
        bandsNote: 'Numaralar kuzeyden güneye büyür.',
        rulesTitle: 'Her numara ili vermez',
        rules: [
          { title: 'Sarı kutuda iki hane', body: 'Devletin desteklediği yerel yollardır, birden çok ilden geçerler.' },
          { title: 'Mavi oval ve kırmızı-mavi kalkan', body: 'Mavi oval ulusal yol, kalkan otoyoldur. İkisi de ülkeyi boydan boya geçer.' }
        ],
        ask: 'Bu yol hangi ilde?'
      },
      {
        key: 'yerel',
        navLabel: 'Görünüm',
        icon: 'camera',
        drillPreset: 'visual',
        mapMode: 'reg',
        labelMode: 'short',
        title: 'Bölgesel görünüm',
        lead: 'Kore’nin çoğu yeri birbirine benzer: çeltik, apartman, sera. Ayırt edici birkaç görünüm bunlar.',
        desc: 'Jeju, Gangwon yaylası, Namhae, Boseong.',
        visualsTitle: '',
        visuals: [
          { id: 'kr-batdam', title: 'Siyah taş duvar', set: 'kr-batdam', ids: ['49'], sub: 'Tarlayı çeviren harçsız bazalt duvar: Jeju.' },
          { id: 'kr-hare', title: 'Şapkalı taş heykel', set: 'kr-hare', ids: ['49'], sub: 'İri gözlü, elleri karnında bazalt heykel (돌하르방): Jeju’da köy girişinde ve kapı önünde.' },
          { id: 'kr-gam', title: 'Mandalina bahçesi', set: 'kr-gam', ids: ['49'], sub: 'Yol kenarında ağaçlar ve seralar: Jeju.' },
          { id: 'kr-oreum', title: 'Otlu küçük volkanlar', set: 'kr-oreum', ids: ['49'], sub: 'Düzlükten tek tek yükselen yumuşak koniler: Jeju.' },
          { id: 'kr-daegwal', title: 'Ağaçsız yayla', set: 'kr-daegwal', ids: ['42'], sub: 'Yüksek otlak, çit, koyun ve sırtta rüzgâr türbinleri: Gangwon.' },
          { id: 'kr-namhae', title: 'Denize inen teraslar', set: 'kr-namhae', ids: ['48'], sub: 'Taş duvarlı küçük çeltikler, altında deniz: Namhae, Güney Gyeongsang.' },
          { id: 'kr-boseong', title: 'Çay yamaçları', set: 'kr-boseong', ids: ['46'], sub: 'Tarakla çizilmiş gibi koyu yeşil sıralar: Boseong, Güney Jeolla.' }
        ],
        practice: 'visual'
      }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
