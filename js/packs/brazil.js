/* packs/brazil.js — Brezilya: eyalet yolu harfleri, federal yollar, alan kodları, bölgesel görünüm.
   Şema ve kurallar: KURALLAR.md. Bu dosya veridir: uydurma alan yok, olmayan bilgi boş kalır. */
(function (g) {
  'use strict';
  g.registerCountryPack({
    id: 'brazil',
    name: 'Brezilya',
    code: 'BR',
    area: 'Güney Amerika',
    tone: 'amber',
    sample: 'SP-310',
    kunye: [['Trafik', 'Sağdan akar'], ['Yazı', 'Latin: ã, ç, õ'], ['İnternet adresi', '.br'], ['Telefon', '+55']],
    geoVar: 'BR_GEO',
    themeId: 'br',
    themeCfg: {
      aria: 'Brezilya haritası. Yakınlaştırmak için + ve - tuşları, kaydırmak için ok tuşları.',
      fit: 'Tüm Brezilya’yı göster',
      grid: { lat: [-36, 8, 4], lon: [-76, -32, 4], txt: [-32, 4, 4], refLon: -54, refLat: -14 },
      excludeWorld: ['Brazil', 'Argentina'],
      bg: [
        [-65, -35.2, 'ARJANTİN', 'c'],
        [-64.8, -17, 'BOLİVYA', 'c'],
        [-75, -9.8, 'PERU', 'c'],
        [-73.2, 3.6, 'KOLOMBİYA', 'c'],
        [-66.5, 7.2, 'VENEZUELA', 'c'],
        [-58.4, -23.4, 'PARAGUAY', 'c'],
        [-56, -32.8, 'URUGUAY', 'c'],
        [-34.6, -21.5, 'Atlas Okyanusu', 's']
      ]
    },
    srsPrefix: 'br',
    simKmScale: 680,
    maxFitZoom: 7,
    labelSize: 9.6,
    unitLabel: 'eyalet',
    unitLabelCap: 'Eyalet',
    placeWord: 'şehir',
    codeLabel: 'Alan kodu',
    phone: {
      cc: '55',
      lang: 'pt',
      tag: 'Tel.',
      fmt: { "2": '(#) 1ddd-dddd' },
      names: ['Padaria Bom Dia', 'Auto Peças Central', 'Farmácia Saúde', 'Lanchonete Avenida', 'Borracharia 24 Horas', 'Pizzaria Bella', 'Loja da Economia', 'Material de Construção União']
    },
    codePrefix: 1,
    codeModeLabel: 'Kodun ilk rakamı',
    line: 'Yol numarası, alan kodu, direk ve bitki',
    blurb: 'Yol levhasındaki iki harf eyaleti söyler: SP-310, São Paulo yoludur. Levha yoksa duvardaki telefon numarasının alan koduna ve bitki örtüsüne bak.',
    regions: [
      { id: 'sudeste', tr: 'Güneydoğu', key: 'SDE', color: 0, cue: 'São Paulo, Rio de Janeiro, Minas Gerais, Espírito Santo. Kalabalık şehirler, kalın yuvarlak direkler, tepelerde kahve.' },
      { id: 'sul', tr: 'Güney', key: 'SUL', color: 2, cue: 'Paraná, Santa Catarina, Rio Grande do Sul. Yaylada araucária ağaçları, en güneyde ağaçsız çayır.' },
      { id: 'co', tr: 'Orta-Batı', key: 'ORB', color: 7, cue: 'Brasília ve çevresindeki geniş tarım ovaları. Kırmızı toprak, soya tarlaları, bükük ağaçlı savan.' },
      { id: 'nordeste', tr: 'Kuzeydoğu', key: 'KDE', color: 5, cue: 'Dokuz eyalet. Merdiven gibi yuvalı direkler; iç kesimde kaktüslü, kurak çalılık.' },
      { id: 'norte', tr: 'Kuzey', key: 'KZY', color: 4, cue: 'Amazon havzası. Sık orman ve geniş nehirler.' }
    ],
    units: [
      { id: 'sp', name: 'São Paulo', short: 'SP', cap: 'São Paulo', reg: 'sudeste', codes: ['11', '12', '13', '14', '15', '16', '17', '18', '19'] },
      { id: 'rj', name: 'Rio de Janeiro', short: 'RJ', cap: 'Rio de Janeiro', reg: 'sudeste', codes: ['21', '22', '24'] },
      { id: 'es', name: 'Espírito Santo', short: 'ES', cap: 'Vitória', reg: 'sudeste', codes: ['27', '28'], cue: 'Yamaçlarda kahve (conilon).' },
      { id: 'mg', name: 'Minas Gerais', short: 'MG', cap: 'Belo Horizonte', reg: 'sudeste', codes: ['31', '32', '33', '34', '35', '37', '38'], cue: 'Yumuşak tepelerde kahve sıraları.' },
      { id: 'pr', name: 'Paraná', short: 'PR', cap: 'Curitiba', reg: 'sul', codes: ['41', '42', '43', '44', '45', '46'] },
      { id: 'sc', name: 'Santa Catarina', short: 'SC', cap: 'Florianópolis', reg: 'sul', codes: ['47', '48', '49'] },
      { id: 'rs', name: 'Rio Grande do Sul', short: 'RS', cap: 'Porto Alegre', reg: 'sul', codes: ['51', '53', '54', '55'] },
      { id: 'df', name: 'Distrito Federal', short: 'DF', cap: 'Brasília', reg: 'co', codes: ['61'] },
      { id: 'go', name: 'Goiás', short: 'GO', cap: 'Goiânia', reg: 'co', codes: ['62', '64', '61'], cue: 'Dalgalı arazide soya tarlaları.' },
      { id: 'to', name: 'Tocantins', short: 'TO', cap: 'Palmas', reg: 'norte', codes: ['63'] },
      { id: 'mt', name: 'Mato Grosso', short: 'MT', cap: 'Cuiabá', reg: 'co', codes: ['65', '66'], cue: 'Ufka kadar düz soya tarlaları.' },
      { id: 'ms', name: 'Mato Grosso do Sul', short: 'MS', cap: 'Campo Grande', reg: 'co', codes: ['67'] },
      { id: 'ac', name: 'Acre', short: 'AC', cap: 'Rio Branco', reg: 'norte', codes: ['68'] },
      { id: 'ro', name: 'Rondônia', short: 'RO', cap: 'Porto Velho', reg: 'norte', codes: ['69'] },
      { id: 'ba', name: 'Bahia', short: 'BA', cap: 'Salvador', reg: 'nordeste', codes: ['71', '73', '74', '75', '77'] },
      { id: 'se', name: 'Sergipe', short: 'SE', cap: 'Aracaju', reg: 'nordeste', codes: ['79'] },
      { id: 'pe', name: 'Pernambuco', short: 'PE', cap: 'Recife', reg: 'nordeste', codes: ['81', '87'] },
      { id: 'al', name: 'Alagoas', short: 'AL', cap: 'Maceió', reg: 'nordeste', codes: ['82'] },
      { id: 'pb', name: 'Paraíba', short: 'PB', cap: 'João Pessoa', reg: 'nordeste', codes: ['83'] },
      { id: 'rn', name: 'Rio Grande do Norte', short: 'RN', cap: 'Natal', reg: 'nordeste', codes: ['84'] },
      { id: 'ce', name: 'Ceará', short: 'CE', cap: 'Fortaleza', reg: 'nordeste', codes: ['85', '88'], cue: 'Yelpaze yapraklı carnaúba palmiyeleri.' },
      { id: 'pi', name: 'Piauí', short: 'PI', cap: 'Teresina', reg: 'nordeste', codes: ['86', '89'] },
      { id: 'ma', name: 'Maranhão', short: 'MA', cap: 'São Luís', reg: 'nordeste', codes: ['98', '99'] },
      { id: 'pa', name: 'Pará', short: 'PA', cap: 'Belém', reg: 'norte', codes: ['91', '93', '94'] },
      { id: 'ap', name: 'Amapá', short: 'AP', cap: 'Macapá', reg: 'norte', codes: ['96'] },
      { id: 'am', name: 'Amazonas', short: 'AM', cap: 'Manaus', reg: 'norte', codes: ['92', '97'] },
      { id: 'rr', name: 'Roraima', short: 'RR', cap: 'Boa Vista', reg: 'norte', codes: ['95'] }
    ],
    topics: [
      {
        key: 'yollar',
        sample: 'SP-346',
        navLabel: 'Yollar',
        icon: 'road',
        drillPreset: 'yollar',
        mapMode: 'reg',
        labelMode: 'short',
        title: 'Yol numaraları',
        lead: 'İki harfle başlayan yol o eyaletindir: SP-310, São Paulo. BR ile başlayanlar federaldir ve birkaç eyaletten geçer.',
        desc: 'Levhadaki iki harf eyaleti verir: SP-310, MG-050.',
        decoder: {
          placeholder: 'Yol numarası ya da şehir adı',
          hint: 'Örnek: SP-310, BR-101, Uberlândia',
          noHit: 'Bu yol listede yok. Federal yollardan yalnızca büyükleri var.',
          entries: [
            { key: 'SP', label: 'São Paulo', sub: '', keys: ['sp', 'SP-', 'São Paulo'], ids: ['sp'], main: 'SP-…', short: 'Eyalet yolu', sign: 'SP-' },
            { key: 'RJ', label: 'Rio de Janeiro', sub: '', keys: ['rj', 'RJ-', 'Rio de Janeiro'], ids: ['rj'], main: 'RJ-…', short: 'Eyalet yolu', sign: 'RJ-' },
            { key: 'ES', label: 'Espírito Santo', sub: '', keys: ['es', 'ES-', 'Espírito Santo'], ids: ['es'], main: 'ES-…', short: 'Eyalet yolu', sign: 'ES-' },
            { key: 'MG', label: 'Minas Gerais', sub: '', keys: ['mg', 'MG-', 'Minas Gerais'], ids: ['mg'], main: 'MG-…', short: 'Eyalet yolu', sign: 'MG-' },
            { key: 'PR', label: 'Paraná', sub: '', keys: ['pr', 'PR-', 'Paraná'], ids: ['pr'], main: 'PR-…', short: 'Eyalet yolu', sign: 'PR-' },
            { key: 'SC', label: 'Santa Catarina', sub: '', keys: ['sc', 'SC-', 'Santa Catarina'], ids: ['sc'], main: 'SC-…', short: 'Eyalet yolu', sign: 'SC-' },
            { key: 'RS', label: 'Rio Grande do Sul', sub: '', keys: ['rs', 'RS-', 'Rio Grande do Sul'], ids: ['rs'], main: 'RS-…', short: 'Eyalet yolu', sign: 'RS-' },
            { key: 'DF', label: 'Distrito Federal', sub: '', keys: ['df', 'DF-', 'Distrito Federal'], ids: ['df'], main: 'DF-…', short: 'Eyalet yolu', sign: 'DF-' },
            { key: 'GO', label: 'Goiás', sub: '', keys: ['go', 'GO-', 'Goiás'], ids: ['go'], main: 'GO-…', short: 'Eyalet yolu', sign: 'GO-' },
            { key: 'TO', label: 'Tocantins', sub: '', keys: ['to', 'TO-', 'Tocantins'], ids: ['to'], main: 'TO-…', short: 'Eyalet yolu', sign: 'TO-' },
            { key: 'MT', label: 'Mato Grosso', sub: '', keys: ['mt', 'MT-', 'Mato Grosso'], ids: ['mt'], main: 'MT-…', short: 'Eyalet yolu', sign: 'MT-' },
            { key: 'MS', label: 'Mato Grosso do Sul', sub: '', keys: ['ms', 'MS-', 'Mato Grosso do Sul'], ids: ['ms'], main: 'MS-…', short: 'Eyalet yolu', sign: 'MS-' },
            { key: 'AC', label: 'Acre', sub: '', keys: ['ac', 'AC-', 'Acre'], ids: ['ac'], main: 'AC-…', short: 'Eyalet yolu', sign: 'AC-' },
            { key: 'RO', label: 'Rondônia', sub: '', keys: ['ro', 'RO-', 'Rondônia'], ids: ['ro'], main: 'RO-…', short: 'Eyalet yolu', sign: 'RO-' },
            { key: 'BA', label: 'Bahia', sub: '', keys: ['ba', 'BA-', 'Bahia'], ids: ['ba'], main: 'BA-…', short: 'Eyalet yolu', sign: 'BA-' },
            { key: 'SE', label: 'Sergipe', sub: '', keys: ['se', 'SE-', 'Sergipe'], ids: ['se'], main: 'SE-…', short: 'Eyalet yolu', sign: 'SE-' },
            { key: 'PE', label: 'Pernambuco', sub: '', keys: ['pe', 'PE-', 'Pernambuco'], ids: ['pe'], main: 'PE-…', short: 'Eyalet yolu', sign: 'PE-' },
            { key: 'AL', label: 'Alagoas', sub: '', keys: ['al', 'AL-', 'Alagoas'], ids: ['al'], main: 'AL-…', short: 'Eyalet yolu', sign: 'AL-' },
            { key: 'PB', label: 'Paraíba', sub: '', keys: ['pb', 'PB-', 'Paraíba'], ids: ['pb'], main: 'PB-…', short: 'Eyalet yolu', sign: 'PB-' },
            { key: 'RN', label: 'Rio Grande do Norte', sub: '', keys: ['rn', 'RN-', 'Rio Grande do Norte'], ids: ['rn'], main: 'RN-…', short: 'Eyalet yolu', sign: 'RN-' },
            { key: 'CE', label: 'Ceará', sub: '', keys: ['ce', 'CE-', 'Ceará'], ids: ['ce'], main: 'CE-…', short: 'Eyalet yolu', sign: 'CE-' },
            { key: 'PI', label: 'Piauí', sub: '', keys: ['pi', 'PI-', 'Piauí'], ids: ['pi'], main: 'PI-…', short: 'Eyalet yolu', sign: 'PI-' },
            { key: 'MA', label: 'Maranhão', sub: '', keys: ['ma', 'MA-', 'Maranhão'], ids: ['ma'], main: 'MA-…', short: 'Eyalet yolu', sign: 'MA-' },
            { key: 'PA', label: 'Pará', sub: '', keys: ['pa', 'PA-', 'Pará'], ids: ['pa'], main: 'PA-…', short: 'Eyalet yolu', sign: 'PA-' },
            { key: 'AP', label: 'Amapá', sub: '', keys: ['ap', 'AP-', 'Amapá'], ids: ['ap'], main: 'AP-…', short: 'Eyalet yolu', sign: 'AP-' },
            { key: 'AM', label: 'Amazonas', sub: '', keys: ['am', 'AM-', 'Amazonas'], ids: ['am'], main: 'AM-…', short: 'Eyalet yolu', sign: 'AM-' },
            { key: 'RR', label: 'Roraima', sub: '', keys: ['rr', 'RR-', 'Roraima'], ids: ['rr'], main: 'RR-…', short: 'Eyalet yolu', sign: 'RR-' },
            {
              key: 'BR-101',
              label: 'Doğu kıyısı',
              sub: 'Rio Grande do Norte’den Rio Grande do Sul’a, deniz boyunca.',
              keys: ['BR101', 'br-101', '101'],
              ids: ['rn', 'pb', 'pe', 'al', 'se', 'ba', 'es', 'rj', 'sp', 'pr', 'sc', 'rs'],
              main: 'BR-101',
              short: 'Doğu kıyısı'
            },
            {
              key: 'BR-116',
              label: 'Kıyının hemen içi',
              sub: 'Fortaleza’dan Rio Grande do Sul’a; São Paulo ile Rio arasında adı Via Dutra.',
              keys: ['BR116', 'br-116', '116'],
              ids: ['ce', 'pe', 'ba', 'mg', 'rj', 'sp', 'pr', 'sc', 'rs'],
              main: 'BR-116',
              short: 'Kıyının hemen içi'
            },
            {
              key: 'BR-153',
              label: 'Ülkenin ortası',
              sub: 'Pará’dan Goiás ve São Paulo üzerinden güneye.',
              keys: ['BR153', 'br-153', '153'],
              ids: ['pa', 'to', 'go', 'mg', 'sp', 'pr', 'sc', 'rs'],
              main: 'BR-153',
              short: 'Ülkenin ortası'
            },
            {
              key: 'BR-163',
              label: 'Batıda, kuzeyden güneye',
              sub: 'Santarém’den Cuiabá üzerinden güneye.',
              keys: ['BR163', 'br-163', '163'],
              ids: ['pa', 'mt', 'ms', 'pr', 'sc', 'rs'],
              main: 'BR-163',
              short: 'Batıda, kuzeyden güneye'
            },
            { key: 'BR-364', label: 'Batıya giden yol', sub: 'São Paulo’dan Rondônia ve Acre’ye.', keys: ['BR364', 'br-364', '364'], ids: ['sp', 'mg', 'go', 'mt', 'ro', 'ac'], main: 'BR-364', short: 'Batıya giden yol' },
            { key: 'BR-174', label: 'Amazonas ve Roraima', sub: 'Manaus’tan Boa Vista’ya ve Venezuela sınırına.', keys: ['BR174', 'br-174', '174'], ids: ['am', 'rr'], main: 'BR-174', short: 'Amazonas ve Roraima' },
            { key: 'BR-040', label: 'Brasília’dan Rio’ya', sub: 'Goiás ve Minas Gerais’ten geçer.', keys: ['BR040', 'br-040', '040'], ids: ['df', 'go', 'mg', 'rj'], main: 'BR-040', short: 'Brasília’dan Rio’ya' },
            { key: 'BR-050', label: 'Brasília’dan Santos’a', sub: 'Goiás, Minas Gerais ve São Paulo’dan geçer.', keys: ['BR050', 'br-050', '050'], ids: ['df', 'go', 'mg', 'sp'], main: 'BR-050', short: 'Brasília’dan Santos’a' },
            { key: 'BR-381', label: 'Minas Gerais ve çevresi', sub: 'Espírito Santo’dan São Paulo’ya çapraz iner.', keys: ['BR381', 'br-381', '381'], ids: ['es', 'mg', 'sp'], main: 'BR-381', short: 'Minas Gerais ve çevresi' }
          ]
        },
        flows: [
          { title: 'İlk rakam yönü verir', body: '0 Brasília’dan çıkar, 1 kuzeyden güneye, 2 doğudan batıya gider. 3 çapraz, 4 bağlantı yoludur.' },
          { title: '1 ile başlayanlar batıya doğru büyür', body: '101 kıyıda, 116 hemen içeride, 153 ortada, 163 batıda, 174 Amazonas’ta.' },
          { title: '2 ile başlayanlar güneye doğru büyür', body: '200 en kuzeyde, 250 Brasília hizasında, 299 en güneyde.' }
        ],
        bandsTitle: 'Eyalet yolları',
        bands: [
          { cls: 'q0', key: 'SP RJ MG ES', title: 'Güneydoğu', sub: 'SP São Paulo, RJ Rio de Janeiro, MG Minas Gerais, ES Espírito Santo.', ids: ['sp', 'rj', 'mg', 'es'] },
          { cls: 'q2', key: 'PR SC RS', title: 'Güney', sub: 'PR Paraná, SC Santa Catarina, RS Rio Grande do Sul.', ids: ['pr', 'sc', 'rs'] },
          { cls: 'q7', key: 'DF GO MT MS', title: 'Orta-Batı', sub: 'DF Distrito Federal, GO Goiás, MT Mato Grosso, MS Mato Grosso do Sul.', ids: ['df', 'go', 'mt', 'ms'] },
          {
            cls: 'q5',
            key: 'BA SE AL PE PB RN CE PI MA',
            title: 'Kuzeydoğu',
            sub: 'BA Bahia, SE Sergipe, AL Alagoas, PE Pernambuco, PB Paraíba, RN Rio Grande do Norte, CE Ceará, PI Piauí, MA Maranhão.',
            ids: ['ba', 'se', 'al', 'pe', 'pb', 'rn', 'ce', 'pi', 'ma']
          },
          { cls: 'q4', key: 'AM RR AP PA TO RO AC', title: 'Kuzey', sub: 'AM Amazonas, RR Roraima, AP Amapá, PA Pará, TO Tocantins, RO Rondônia, AC Acre.', ids: ['am', 'rr', 'ap', 'pa', 'to', 'ro', 'ac'] }
        ],
        rulesTitle: 'BR-101 mi, BR-116 mı?',
        rules: [
          {
            title: 'İkisi de güneye iner',
            body: 'Orta ve güney kıyısındaki eyaletlerde ikisi birden var. Yalnız birinin geçtiği yerler ayırır:',
            ids: ['rn', 'pb', 'pe', 'al', 'se', 'ba', 'es', 'rj', 'sp', 'pr', 'sc', 'rs', 'ce', 'mg'],
            traps: [['Yalnız BR-101', 'Rio Grande do Norte, Paraíba, Alagoas, Sergipe, Espírito Santo'], ['Yalnız BR-116', 'Ceará, Minas Gerais']]
          }
        ],
        visuals: [
          { id: 'br-y-sp', title: 'SP 346', set: 'br-sp', ids: ['sp'], sub: 'Yeşil levhada beyaz beşgen eyalet yoludur: São Paulo.' },
          { id: 'br-y-mg', title: 'MG 295', set: 'br-mg', ids: ['mg'], sub: 'Beşgen tek başına mavi levhada da durur: Minas Gerais.' },
          { id: 'br-km', title: 'Kilometre levhası', set: 'br-km', ids: ['rj', 'mg'], sub: 'Yol numarasını en sık bu küçük mavi levhada okursun: üstte yol, altta kilometre.', quiz: false },
          { id: 'br-y-ba', title: 'BA-001', set: 'br-ba', ids: ['ba'], sub: 'Kilometre levhasında eyalet yolu: Bahia.' },
          { id: 'br-y-ce', title: 'CE-240', set: 'br-ce', ids: ['ce'], sub: 'Bazı eyaletlerde kilometre levhası kalkan biçimindedir: Ceará.' },
          { id: 'br-y-sinir', title: 'Eyalet sınırı', set: 'br-sinir', ids: ['sp', 'mg'], sub: 'Divisa de Estados: iki komşu eyaletin adı alt alta yazar.' }
        ],
        visualsTitle: 'Numara nerede yazar?',
        ask: 'Bu yol nerede?',
        plate: '',
        lists: [
          {
            title: 'Büyük federal yollar',
            plate: 'white',
            rows: [
              { key: 'BR-101', title: 'Doğu kıyısı', sub: 'Rio Grande do Norte’den Rio Grande do Sul’a, deniz boyunca.', ids: ['rn', 'pb', 'pe', 'al', 'se', 'ba', 'es', 'rj', 'sp', 'pr', 'sc', 'rs'] },
              { key: 'BR-116', title: 'Kıyının hemen içi', sub: 'Fortaleza’dan Rio Grande do Sul’a; São Paulo ile Rio arasında adı Via Dutra.', ids: ['ce', 'pe', 'ba', 'mg', 'rj', 'sp', 'pr', 'sc', 'rs'] },
              { key: 'BR-153', title: 'Ülkenin ortası', sub: 'Pará’dan Goiás ve São Paulo üzerinden güneye.', ids: ['pa', 'to', 'go', 'mg', 'sp', 'pr', 'sc', 'rs'] },
              { key: 'BR-163', title: 'Batıda, kuzeyden güneye', sub: 'Santarém’den Cuiabá üzerinden güneye.', ids: ['pa', 'mt', 'ms', 'pr', 'sc', 'rs'] },
              { key: 'BR-364', title: 'Batıya giden yol', sub: 'São Paulo’dan Rondônia ve Acre’ye.', ids: ['sp', 'mg', 'go', 'mt', 'ro', 'ac'] },
              { key: 'BR-174', title: 'Amazonas ve Roraima', sub: 'Manaus’tan Boa Vista’ya ve Venezuela sınırına.', ids: ['am', 'rr'] },
              { key: 'BR-040', title: 'Brasília’dan Rio’ya', sub: 'Goiás ve Minas Gerais’ten geçer.', ids: ['df', 'go', 'mg', 'rj'] },
              { key: 'BR-050', title: 'Brasília’dan Santos’a', sub: 'Goiás, Minas Gerais ve São Paulo’dan geçer.', ids: ['df', 'go', 'mg', 'sp'] },
              { key: 'BR-381', title: 'Minas Gerais ve çevresi', sub: 'Espírito Santo’dan São Paulo’ya çapraz iner.', ids: ['es', 'mg', 'sp'] }
            ]
          }
        ],
        flowsTitle: 'BR numarasını okumak'
      },
      {
        key: 'ddd',
        sample: '(54)',
        navLabel: 'Alan kodu',
        icon: 'phone',
        drillPreset: 'code',
        mapMode: 'code',
        labelMode: 'code',
        title: 'Alan kodları',
        visuals: [
          { id: 'br-ddd', plate: '54', title: 'Rio Grande do Sul', set: 'br-ddd', ids: ['rs'], sub: 'Numara çoğu zaman tabelanın köşesinde, «Fone» ya da «Tel» yazısının yanında durur.' }
        ],
        lead: 'Duvar yazısında, kamyonda ve dükkân tabelasında numaranın başındaki parantez eyaleti verir: (19) São Paulo.',
        desc: 'Parantez içindeki iki rakam eyaleti verir: (11), (31), (85).',
        decoder: {
          placeholder: 'Kod ya da şehir adı',
          hint: 'Örnek: 11, (85) 3222-1234, Campinas',
          noHit: 'Böyle bir kod yok.',
          entries: [
            { key: '11', label: 'São Paulo', sub: 'São Paulo şehri ve çevresi', keys: ['(11)', '011'], ids: ['sp'], main: '(11)', quiz: false, short: 'São Paulo şehri ve çevresi' },
            {
              key: '12',
              label: 'São Paulo',
              sub: 'Vale do Paraíba ve kuzey kıyısı, São José dos Campos',
              keys: ['(12)', '012'],
              ids: ['sp'],
              main: '(12)',
              quiz: false,
              short: 'Vale do Paraíba ve kuzey kıyısı, São José dos Campos'
            },
            { key: '13', label: 'São Paulo', sub: 'Güney kıyısı, Santos', keys: ['(13)', '013'], ids: ['sp'], main: '(13)', quiz: false, short: 'Güney kıyısı, Santos' },
            { key: '14', label: 'São Paulo', sub: 'Bauru, Marília', keys: ['(14)', '014'], ids: ['sp'], main: '(14)', quiz: false, short: 'Bauru, Marília' },
            { key: '15', label: 'São Paulo', sub: 'Sorocaba', keys: ['(15)', '015'], ids: ['sp'], main: '(15)', quiz: false, short: 'Sorocaba' },
            { key: '16', label: 'São Paulo', sub: 'Ribeirão Preto, Araraquara', keys: ['(16)', '016'], ids: ['sp'], main: '(16)', quiz: false, short: 'Ribeirão Preto, Araraquara' },
            { key: '17', label: 'São Paulo', sub: 'São José do Rio Preto', keys: ['(17)', '017'], ids: ['sp'], main: '(17)', quiz: false, short: 'São José do Rio Preto' },
            { key: '18', label: 'São Paulo', sub: 'Presidente Prudente, Araçatuba', keys: ['(18)', '018'], ids: ['sp'], main: '(18)', quiz: false, short: 'Presidente Prudente, Araçatuba' },
            { key: '19', label: 'São Paulo', sub: 'Campinas', keys: ['(19)', '019'], ids: ['sp'], main: '(19)', quiz: false, short: 'Campinas' },
            { key: '21', label: 'Rio de Janeiro', sub: 'Rio de Janeiro şehri ve çevresi', keys: ['(21)', '021'], ids: ['rj'], main: '(21)', quiz: false, short: 'Rio de Janeiro şehri ve çevresi' },
            { key: '22', label: 'Rio de Janeiro', sub: 'Campos dos Goytacazes, Cabo Frio', keys: ['(22)', '022'], ids: ['rj'], main: '(22)', quiz: false, short: 'Campos dos Goytacazes, Cabo Frio' },
            { key: '24', label: 'Rio de Janeiro', sub: 'Volta Redonda, Petrópolis', keys: ['(24)', '024'], ids: ['rj'], main: '(24)', quiz: false, short: 'Volta Redonda, Petrópolis' },
            { key: '27', label: 'Espírito Santo', sub: 'Vitória', keys: ['(27)', '027'], ids: ['es'], main: '(27)', quiz: false, short: 'Vitória' },
            { key: '28', label: 'Espírito Santo', sub: 'Cachoeiro de Itapemirim, eyaletin güneyi', keys: ['(28)', '028'], ids: ['es'], main: '(28)', quiz: false, short: 'Cachoeiro de Itapemirim, eyaletin güneyi' },
            { key: '31', label: 'Minas Gerais', sub: 'Belo Horizonte', keys: ['(31)', '031'], ids: ['mg'], main: '(31)', quiz: false, short: 'Belo Horizonte' },
            { key: '32', label: 'Minas Gerais', sub: 'Juiz de Fora', keys: ['(32)', '032'], ids: ['mg'], main: '(32)', quiz: false, short: 'Juiz de Fora' },
            { key: '33', label: 'Minas Gerais', sub: 'Governador Valadares, eyaletin doğusu', keys: ['(33)', '033'], ids: ['mg'], main: '(33)', quiz: false, short: 'Governador Valadares, eyaletin doğusu' },
            { key: '34', label: 'Minas Gerais', sub: 'Uberlândia, eyaletin batı ucu', keys: ['(34)', '034'], ids: ['mg'], main: '(34)', quiz: false, short: 'Uberlândia, eyaletin batı ucu' },
            { key: '35', label: 'Minas Gerais', sub: 'Poços de Caldas ve Varginha, eyaletin güneyi', keys: ['(35)', '035'], ids: ['mg'], main: '(35)', quiz: false, short: 'Poços de Caldas ve Varginha, eyaletin güneyi' },
            { key: '37', label: 'Minas Gerais', sub: 'Divinópolis', keys: ['(37)', '037'], ids: ['mg'], main: '(37)', quiz: false, short: 'Divinópolis' },
            { key: '38', label: 'Minas Gerais', sub: 'Montes Claros, eyaletin kuzeyi', keys: ['(38)', '038'], ids: ['mg'], main: '(38)', quiz: false, short: 'Montes Claros, eyaletin kuzeyi' },
            { key: '41', label: 'Paraná', sub: 'Curitiba', keys: ['(41)', '041'], ids: ['pr'], main: '(41)', quiz: false, short: 'Curitiba' },
            { key: '42', label: 'Paraná', sub: 'Ponta Grossa', keys: ['(42)', '042'], ids: ['pr'], main: '(42)', quiz: false, short: 'Ponta Grossa' },
            { key: '43', label: 'Paraná', sub: 'Londrina', keys: ['(43)', '043'], ids: ['pr'], main: '(43)', quiz: false, short: 'Londrina' },
            { key: '44', label: 'Paraná', sub: 'Maringá', keys: ['(44)', '044'], ids: ['pr'], main: '(44)', quiz: false, short: 'Maringá' },
            { key: '45', label: 'Paraná', sub: 'Cascavel, Foz do Iguaçu', keys: ['(45)', '045'], ids: ['pr'], main: '(45)', quiz: false, short: 'Cascavel, Foz do Iguaçu' },
            { key: '46', label: 'Paraná', sub: 'Francisco Beltrão, Pato Branco', keys: ['(46)', '046'], ids: ['pr'], main: '(46)', quiz: false, short: 'Francisco Beltrão, Pato Branco' },
            { key: '47', label: 'Santa Catarina', sub: 'Joinville, Blumenau', keys: ['(47)', '047'], ids: ['sc'], main: '(47)', quiz: false, short: 'Joinville, Blumenau' },
            { key: '48', label: 'Santa Catarina', sub: 'Florianópolis', keys: ['(48)', '048'], ids: ['sc'], main: '(48)', quiz: false, short: 'Florianópolis' },
            { key: '49', label: 'Santa Catarina', sub: 'Chapecó, Lages', keys: ['(49)', '049'], ids: ['sc'], main: '(49)', quiz: false, short: 'Chapecó, Lages' },
            { key: '51', label: 'Rio Grande do Sul', sub: 'Porto Alegre', keys: ['(51)', '051'], ids: ['rs'], main: '(51)', quiz: false, short: 'Porto Alegre' },
            { key: '53', label: 'Rio Grande do Sul', sub: 'Pelotas', keys: ['(53)', '053'], ids: ['rs'], main: '(53)', quiz: false, short: 'Pelotas' },
            { key: '54', label: 'Rio Grande do Sul', sub: 'Caxias do Sul, Passo Fundo', keys: ['(54)', '054'], ids: ['rs'], main: '(54)', quiz: false, short: 'Caxias do Sul, Passo Fundo' },
            { key: '55', label: 'Rio Grande do Sul', sub: 'Santa Maria', keys: ['(55)', '055'], ids: ['rs'], main: '(55)', quiz: false, short: 'Santa Maria' },
            {
              key: '61',
              label: 'Distrito Federal, Goiás',
              sub: 'Brasília ve Goiás’ın Brasília’ya yakın kesimi',
              keys: ['(61)', '061'],
              ids: ['df', 'go'],
              main: '(61)',
              quiz: false,
              short: 'Brasília ve Goiás’ın Brasília’ya yakın kesimi'
            },
            { key: '62', label: 'Goiás', sub: 'Goiânia', keys: ['(62)', '062'], ids: ['go'], main: '(62)', quiz: false, short: 'Goiânia' },
            { key: '63', label: 'Tocantins', sub: 'Palmas', keys: ['(63)', '063'], ids: ['to'], main: '(63)', quiz: false, short: 'Palmas' },
            { key: '64', label: 'Goiás', sub: 'Rio Verde, eyaletin güneyi', keys: ['(64)', '064'], ids: ['go'], main: '(64)', quiz: false, short: 'Rio Verde, eyaletin güneyi' },
            { key: '65', label: 'Mato Grosso', sub: 'Cuiabá', keys: ['(65)', '065'], ids: ['mt'], main: '(65)', quiz: false, short: 'Cuiabá' },
            { key: '66', label: 'Mato Grosso', sub: 'Rondonópolis, Sinop', keys: ['(66)', '066'], ids: ['mt'], main: '(66)', quiz: false, short: 'Rondonópolis, Sinop' },
            { key: '67', label: 'Mato Grosso do Sul', sub: 'Campo Grande', keys: ['(67)', '067'], ids: ['ms'], main: '(67)', quiz: false, short: 'Campo Grande' },
            { key: '68', label: 'Acre', sub: 'Rio Branco', keys: ['(68)', '068'], ids: ['ac'], main: '(68)', quiz: false, short: 'Rio Branco' },
            { key: '69', label: 'Rondônia', sub: 'Porto Velho', keys: ['(69)', '069'], ids: ['ro'], main: '(69)', quiz: false, short: 'Porto Velho' },
            { key: '71', label: 'Bahia', sub: 'Salvador', keys: ['(71)', '071'], ids: ['ba'], main: '(71)', quiz: false, short: 'Salvador' },
            { key: '73', label: 'Bahia', sub: 'Ilhéus ve Porto Seguro, eyaletin güneyi', keys: ['(73)', '073'], ids: ['ba'], main: '(73)', quiz: false, short: 'Ilhéus ve Porto Seguro, eyaletin güneyi' },
            { key: '74', label: 'Bahia', sub: 'Juazeiro, eyaletin kuzeyi', keys: ['(74)', '074'], ids: ['ba'], main: '(74)', quiz: false, short: 'Juazeiro, eyaletin kuzeyi' },
            { key: '75', label: 'Bahia', sub: 'Feira de Santana', keys: ['(75)', '075'], ids: ['ba'], main: '(75)', quiz: false, short: 'Feira de Santana' },
            { key: '77', label: 'Bahia', sub: 'Vitória da Conquista ve Barreiras, eyaletin batısı', keys: ['(77)', '077'], ids: ['ba'], main: '(77)', quiz: false, short: 'Vitória da Conquista ve Barreiras, eyaletin batısı' },
            { key: '79', label: 'Sergipe', sub: 'Aracaju', keys: ['(79)', '079'], ids: ['se'], main: '(79)', quiz: false, short: 'Aracaju' },
            { key: '81', label: 'Pernambuco', sub: 'Recife', keys: ['(81)', '081'], ids: ['pe'], main: '(81)', quiz: false, short: 'Recife' },
            { key: '82', label: 'Alagoas', sub: 'Maceió', keys: ['(82)', '082'], ids: ['al'], main: '(82)', quiz: false, short: 'Maceió' },
            { key: '83', label: 'Paraíba', sub: 'João Pessoa', keys: ['(83)', '083'], ids: ['pb'], main: '(83)', quiz: false, short: 'João Pessoa' },
            { key: '84', label: 'Rio Grande do Norte', sub: 'Natal', keys: ['(84)', '084'], ids: ['rn'], main: '(84)', quiz: false, short: 'Natal' },
            { key: '85', label: 'Ceará', sub: 'Fortaleza', keys: ['(85)', '085'], ids: ['ce'], main: '(85)', quiz: false, short: 'Fortaleza' },
            { key: '86', label: 'Piauí', sub: 'Teresina', keys: ['(86)', '086'], ids: ['pi'], main: '(86)', quiz: false, short: 'Teresina' },
            { key: '87', label: 'Pernambuco', sub: 'Petrolina ve Garanhuns, eyaletin iç kesimi', keys: ['(87)', '087'], ids: ['pe'], main: '(87)', quiz: false, short: 'Petrolina ve Garanhuns, eyaletin iç kesimi' },
            { key: '88', label: 'Ceará', sub: 'Juazeiro do Norte ve Sobral, eyaletin iç kesimi', keys: ['(88)', '088'], ids: ['ce'], main: '(88)', quiz: false, short: 'Juazeiro do Norte ve Sobral, eyaletin iç kesimi' },
            { key: '89', label: 'Piauí', sub: 'Picos, eyaletin güneyi', keys: ['(89)', '089'], ids: ['pi'], main: '(89)', quiz: false, short: 'Picos, eyaletin güneyi' },
            { key: '91', label: 'Pará', sub: 'Belém', keys: ['(91)', '091'], ids: ['pa'], main: '(91)', quiz: false, short: 'Belém' },
            { key: '92', label: 'Amazonas', sub: 'Manaus', keys: ['(92)', '092'], ids: ['am'], main: '(92)', quiz: false, short: 'Manaus' },
            { key: '93', label: 'Pará', sub: 'Santarém, eyaletin batısı', keys: ['(93)', '093'], ids: ['pa'], main: '(93)', quiz: false, short: 'Santarém, eyaletin batısı' },
            { key: '94', label: 'Pará', sub: 'Marabá, eyaletin güneydoğusu', keys: ['(94)', '094'], ids: ['pa'], main: '(94)', quiz: false, short: 'Marabá, eyaletin güneydoğusu' },
            { key: '95', label: 'Roraima', sub: 'Boa Vista', keys: ['(95)', '095'], ids: ['rr'], main: '(95)', quiz: false, short: 'Boa Vista' },
            { key: '96', label: 'Amapá', sub: 'Macapá', keys: ['(96)', '096'], ids: ['ap'], main: '(96)', quiz: false, short: 'Macapá' },
            { key: '97', label: 'Amazonas', sub: 'Tefé ve Coari, eyaletin iç kesimi', keys: ['(97)', '097'], ids: ['am'], main: '(97)', quiz: false, short: 'Tefé ve Coari, eyaletin iç kesimi' },
            { key: '98', label: 'Maranhão', sub: 'São Luís', keys: ['(98)', '098'], ids: ['ma'], main: '(98)', quiz: false, short: 'São Luís' },
            { key: '99', label: 'Maranhão', sub: 'Imperatriz ve iç kesim', keys: ['(99)', '099'], ids: ['ma'], main: '(99)', quiz: false, short: 'Imperatriz ve iç kesim' }
          ]
        },
        bandsTitle: 'İlk rakama göre',
        bands: [
          { cls: 'q0', key: '1x', title: 'São Paulo', sub: '11 başkent çevresi, 12–19 iç kesim ve kıyı.', ids: ['sp'] },
          { cls: 'q1', key: '2x', title: 'Rio de Janeiro, Espírito Santo', sub: '21, 22, 24 Rio de Janeiro; 27, 28 Espírito Santo.', ids: ['rj', 'es'] },
          { cls: 'q2', key: '3x', title: 'Minas Gerais', sub: '31–35, 37 ve 38.', ids: ['mg'] },
          { cls: 'q3', key: '4x', title: 'Paraná, Santa Catarina', sub: '41–46 Paraná; 47–49 Santa Catarina.', ids: ['pr', 'sc'] },
          { cls: 'q4', key: '5x', title: 'Rio Grande do Sul', sub: '51, 53, 54 ve 55.', ids: ['rs'] },
          {
            cls: 'q5',
            key: '6x',
            title: 'Orta-Batı ve batı ucu',
            sub: '61 Brasília, 62 ve 64 Goiás, 63 Tocantins, 65 ve 66 Mato Grosso, 67 Mato Grosso do Sul, 68 Acre, 69 Rondônia.',
            ids: ['df', 'go', 'to', 'mt', 'ms', 'ac', 'ro']
          },
          { cls: 'q6', key: '7x', title: 'Bahia, Sergipe', sub: '71–77 Bahia; 79 Sergipe.', ids: ['ba', 'se'] },
          { cls: 'q7', key: '8x', title: 'Kuzeydoğu', sub: '81 ve 87 Pernambuco, 82 Alagoas, 83 Paraíba, 84 Rio Grande do Norte, 85 ve 88 Ceará, 86 ve 89 Piauí.', ids: ['pe', 'al', 'pb', 'rn', 'ce', 'pi'] },
          { cls: 'q8', key: '9x', title: 'Kuzey ve Maranhão', sub: '91, 93, 94 Pará; 92, 97 Amazonas; 95 Roraima; 96 Amapá; 98, 99 Maranhão.', ids: ['pa', 'am', 'rr', 'ap', 'ma'] }
        ],
        phones: {
          head: 'LOJA',
          color: '#1c6b41',
          rows: [
            { code: '(11)', rest: ' 3123-4567', note: 'São Paulo' },
            { code: '(85)', rest: ' 9 9123-4567', note: 'Fortaleza, Ceará; 9 cep numarasının başı' },
            { rest: '0800 123 4567', note: 'ücretsiz hat, yer göstermez', dim: true },
            { rest: '2556-7646', note: 'kodsuz yerel numara', dim: true }
          ]
        }
      },
      {
        key: 'yerel',
        navLabel: 'Görünüm',
        photo: 'br-cactus-1',
        icon: 'camera',
        drillPreset: 'yerel',
        mapMode: 'reg',
        labelMode: 'short',
        title: 'Bölgesel görünüm',
        lead: 'Levha dili her yerde Portekizcedir. Yazı yoksa elektrik direğine, bitkiye ve tarlaya bak.',
        desc: 'Direk, palmiye, kaktüs ve tarladan bölge.',
        rulesTitle: 'Direğe bakarken',
        rules: [
          {
            title: 'Tek direğe değil, birkaçına bak',
            body: 'İki tür de her yerde çıkabilir; fark orandadır. Bir topluluk sayımına göre başkentlerde:',
            ids: ['ma', 'ce', 'rn', 'pe', 'pi', 'to', 'pb', 'se', 'al', 'am', 'ro', 'ac', 'rr', 'sp', 'mg', 'es', 'rj', 'sc', 'pr', 'ba', 'go', 'mt', 'ms', 'rs', 'df'],
            traps: [
              ['Neredeyse hep merdiven', 'São Luís, Fortaleza, Natal, Recife, Teresina, Palmas, João Pessoa, Aracaju, Maceió'],
              ['Neredeyse hep yuvarlak', 'São Paulo, Belo Horizonte, Vitória, Florianópolis, Rio de Janeiro'],
              ['Çoğu yuvarlak', 'Salvador, Goiânia, Cuiabá, Campo Grande, Porto Alegre'],
              ['Tepesi kalem ucu gibi sivri', 'önce Rio de Janeiro; Manaus ve Brasília’da da görülür']
            ]
          }
        ],
        visualsTitle: '',
        visuals: [
          {
            id: 'br-merdiven',
            title: 'Merdiven direk',
            sub: 'Alt yarısı merdiven gibi yuvalı, dikdörtgen kesitli beton direk: Kuzeydoğu’nun çoğu ve Kuzey’in büyük şehirleri.',
            set: 'br-merdiven',
            ids: ['ma', 'ce', 'rn', 'pe', 'pi', 'to', 'pb', 'se', 'al', 'am', 'ro', 'ac', 'rr']
          },
          { id: 'br-yuvarlak', title: 'Yuvarlak direk', sub: 'Kalın, düz yüzeyli beton direk: Güneydoğu ve Güney.', set: 'br-yuvarlak', ids: ['sp', 'mg', 'es', 'rj', 'sc', 'pr'] },
          { id: 'br-arauc', title: 'Araucária', sub: 'Düz gövde, tepede yassı bir taç. Güney yaylaları: Paraná, Santa Catarina, Rio Grande do Sul.', set: 'br-arauc', ids: ['pr', 'sc', 'rs'] },
          { id: 'br-enx', title: 'Ahşap iskeletli evler', sub: 'Tuğla duvarın içinde koyu ahşap çerçeve, dik kiremit çatı (enxaimel): en çok Santa Catarina’da, Pomerode ve Blumenau çevresinde. Rio Grande do Sul’da da var.', set: 'br-enx', ids: ['sc', 'rs'] },
          { id: 'br-cactus', title: 'Kaktüslü çalılık', sub: 'Seyrek, dikenli, kurak: Kuzeydoğu’nun iç kesimi.', set: 'br-cactus', ids: ['ce', 'rn', 'pb', 'pe', 'al', 'se', 'ba', 'pi'] },
          { id: 'br-acai', title: 'Açaí palmiyesi', sub: 'Nehir kıyısında, tek kökten çıkan ince gövdeler: Pará, Amapá.', set: 'br-acai', ids: ['pa', 'ap'] },
          { id: 'br-babacu', title: 'Babaçu palmiyesi', sub: 'Tek uzun gövde, dev yapraklı yoğun koruluk: Maranhão, Piauí, Tocantins.', set: 'br-babacu', ids: ['ma', 'pi', 'to'] },
          { id: 'br-carn', title: 'Carnaúba palmiyesi', sub: 'Yelpaze yapraklı, ince gövdeli: Ceará, Piauí ve Rio Grande do Norte.', set: 'br-carn', ids: ['ce', 'pi', 'rn'] },
          { id: 'br-cerrado', title: 'Bükük ağaçlı savan', sub: 'Otlar arasında dağınık, bükük gövdeli alçak ağaçlar: Orta Brezilya.', set: 'br-cerrado', ids: ['go', 'df', 'to', 'mt', 'ms', 'mg'] },
          { id: 'br-soja', title: 'Soya tarlası', sub: 'Ağaçsız dev tarlalar, çoğu zaman kırmızı toprak yol: Mato Grosso, Goiás, Mato Grosso do Sul, Paraná, Rio Grande do Sul.', set: 'br-soja', ids: ['mt', 'go', 'ms', 'pr', 'rs'] },
          { id: 'br-pampa', title: 'Ağaçsız çayır', sub: 'Hafif dalgalı, uçsuz bucaksız ot: yalnızca Rio Grande do Sul.', set: 'br-pampa', ids: ['rs'] },
          { id: 'br-pantanal', title: 'Sulak ova', sub: 'Mevsimlik sular altında kalan dümdüz ova: Mato Grosso ve Mato Grosso do Sul.', set: 'br-pantanal', ids: ['ms', 'mt'] },
          { id: 'br-amazon', title: 'Amazon ormanı', sub: 'Kızıl toprak ya da yamalı asfalt yol, iki yanı kesintisiz orman: Kuzey bölgesi.', set: 'br-amazon', ids: ['am', 'pa', 'ac', 'ro', 'rr', 'ap'] },
          { id: 'br-cafe', title: 'Kahve tepeleri', sub: 'Yumuşak tepelerde sıra sıra kahve: en çok Minas Gerais, sonra Espírito Santo ve São Paulo.', set: 'br-cafe', ids: ['mg', 'es', 'sp'] }
        ],
        practice: 'visual'
      }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
