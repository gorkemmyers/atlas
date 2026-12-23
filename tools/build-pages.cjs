/* build-pages.cjs — arama motorları ve JavaScript'siz okuma için duran sayfaları üretir; elle düzenleme, buradan üret.
     node tools/build-pages.cjs
   Üretir: rehber/<ülke>.html (9), hakkimizda/gizlilik/kullanim-kosullari/kaynaklar/iletisim.html, 404.html, sitemap.xml,
           index.html içindeki SSR ve META bölümleri ile bütün css/js bağlantılarındaki ?v= sürüm damgası.
   Kaynak: uygulamanın kendi verisi (js/packs, js/data.js, js/names.js, js/scripts-data.js, js/pages-data.js). Site adresi robots.txt'teki Sitemap satırından okunur.
   İletişim adresi sayfalara yazılmaz: tarayıcıda js/static.js, js/site-config.js'ten doldurur. */
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const { load, lazyFiles } = require('./lib-dom.cjs');
const ROOT = path.join(__dirname, '..'), R = f => fs.readFileSync(path.join(ROOT, f), 'utf8'), W = (f, s) => { fs.mkdirSync(path.dirname(path.join(ROOT, f)), { recursive: true }); fs.writeFileSync(path.join(ROOT, f), s); };
const w = load(ROOT, { skip: /site-config|ads\.js/ });
const SITE = /Sitemap:\s*(https?:\/\/[^/\s]+)/.exec(R('robots.txt'))[1], TODAY = new Date().toISOString().slice(0, 10);
const e = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const SLUG = { vietnam: 'vietnam', guneyasya: 'guney-asya', turkiye: 'turkiye', russia: 'rusya', japan: 'japonya', indonesia: 'endonezya', brazil: 'brezilya', mexico: 'meksika', guneykore: 'guney-kore' };
const LOC = { vietnam: 'Vietnam’da', guneyasya: 'Güney Asya’da', turkiye: 'Türkiye’de', russia: 'Rusya’da', japan: 'Japonya’da', indonesia: 'Endonezya’da', brazil: 'Brezilya’da', mexico: 'Meksika’da', guneykore: 'Güney Kore’de' };
const order = w.Regions.order();
const ADS = (/<!-- ADSENSE:HEAD:START -->\n([\s\S]*?)<!-- ADSENSE:HEAD:END -->/.exec(R('index.html')) || ['', ''])[1];      // tools/set_domain.py yazar

/* ---- sürüm damgası: css ve js içeriği değişince adres değişir, tarayıcı eski dosyayı kullanamaz ---- */
const files = [...R('index.html').matchAll(/(?:src|href)="((?:js|css)\/[^"?]+)/g)].map(m => m[1]).concat('css/pages.css', 'js/static.js', lazyFiles(ROOT));
const V = crypto.createHash('sha1').update(files.map(f => R(f)).join('\n')).digest('hex').slice(0, 8);

const MARK = '<svg class="mark" viewBox="0 0 28 32" aria-hidden="true"><path fill="var(--surface)" d="M1 14A13 13 0 0 1 27 14V29a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2Z"/><path fill="var(--accent)" d="M1 14A13 13 0 0 1 27 14Z"/><path fill="none" stroke="var(--ink)" stroke-width="1.8" d="M1 14A13 13 0 0 1 27 14V29a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2Z"/><path fill="var(--ink)" d="M8.34 28 12.86 16.4H15.13L19.66 28H17.07L16.18 25.67H11.8L10.93 28ZM12.6 23.48H15.38L14.33 20.77Q14.28 20.64 14.21 20.48Q14.14 20.32 14.09 20.15Q14.03 19.99 13.99 19.86Q13.95 19.99 13.89 20.15Q13.83 20.32 13.76 20.48Q13.7 20.64 13.65 20.77Z"/></svg>';

function shell(o) {     // o: { file, title, desc, body, tone, noindex, ld }
  const up = o.file.indexOf('/') >= 0 ? '../' : o.file === '404.html' ? '/' : '', url = SITE + '/' + o.file;
  return `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(o.title)}</title>
<meta name="description" content="${e(o.desc)}">
${o.noindex ? '<meta name="robots" content="noindex, follow">' : `<link rel="canonical" href="${url}">`}
<meta name="theme-color" content="#fbfcfb" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#15272d" media="(prefers-color-scheme: dark)">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Atlas">
<meta property="og:title" content="${e(o.title)}">
<meta property="og:description" content="${e(o.desc)}">
<meta property="og:locale" content="tr_TR">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/og-image.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${up}favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${up}assets/icons/icon-180.png">
<link rel="stylesheet" href="${up}css/fonts.css?v=${V}">
<link rel="stylesheet" href="${up}css/pages.css?v=${V}">
${o.ld ? `<script type="application/ld+json">${JSON.stringify(o.ld).replace(/</g, '\\u003c')}</script>\n` : ''}${ADS}</head>
<body${o.tone ? ` class="tone-${o.tone}"` : ''}>
<header class="top"><a class="brand" href="${up || './'}">${MARK}<b>Atlas</b></a><a class="btn btn-main" href="${up || './'}${o.app || ''}">${o.appText || 'Haritayı aç'}</a></header>
<main>
${o.body}
</main>
<footer class="foot"><nav aria-label="Site sayfaları">${w.PAGES_ORDER.map(id => `<a href="${up}${id}.html">${e(w.PAGES[id].nav)}</a>`).join('')}</nav><p>${e(w.PAGES_NOTE)}</p></footer>
<script src="${up}js/site-config.js?v=${V}"></script>
<script src="${up}js/static.js?v=${V}"></script>
</body>
</html>
`;
}

/* webp genişlik ve yüksekliği (VP8X / VP8 / VP8L başlığı) */
function webp(f) { const b = fs.readFileSync(path.join(ROOT, f)), t = b.toString('latin1', 12, 16); return t === 'VP8X' ? [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)] : t === 'VP8 ' ? [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff] : [1 + (b.readUInt32LE(21) & 0x3fff), 1 + (b.readUInt32LE(21) >> 14 & 0x3fff)]; }
/* duran sayfada dokunulacak bir şey yok: "… dokun …" cümleleri çıkar */
const still = t => String(t).replace(/(^|\s)[^.]*\bdokun[^.]*\./g, '').trim();

/* ---- parçalar ---- */
const lang = t => { const l = w.U.langOf(t); return l ? ` lang="${l}"` : ''; };
const plate = (t, cls) => `<span class="pl ${cls || ''}"${lang(t)}>${e(t)}</span>`;
const rows = (list, title) => list.length ? (title ? `<h3>${e(title)}</h3>\n` : '') + `<div class="rows">${list.map(r => `<div class="row">${r.p}<div>${r.t ? `<b>${e(r.t)}</b>` : ''}${r.s ? `<p>${e(r.s)}</p>` : ''}</div></div>`).join('\n')}</div>` : '';
const table = (head, body) => `<div class="tw"><table><thead><tr>${head.map(x => `<th scope="col">${e(x)}</th>`).join('')}</tr></thead><tbody>${body.map(r => `<tr>${r.map((c, i) => i ? `<td${lang(c)}>${e(c)}</td>` : `<th scope="row">${e(c)}</th>`).join('')}</tr>`).join('\n')}</tbody></table></div>`;
const section = (id, h, lead, html, href) => `<section id="${id}"><h2>${e(h)}</h2>\n<p class="lead2">${e(lead)}</p>\n${html}\n<p class="go"><a href="../${href}">Haritada göster ve alıştır</a></p></section>`;

/* gerçek fotoğraf: uygulamadaki kümenin ilk karesi, aynı kırpma ve işaretle; künyesi hep altında (KURALLAR.md §9) */
const stepW = (n, max) => { const s = [500, 960, 1280, 1920].find(x => x >= n) || 1920; return max ? Math.min(s, Math.max(500, max)) : s; };
function frame(k, box) {
  const p = w.PHOTOS[k], c = p.crop || [0, 0, 1, 1], ar = p.d ? c[2] * p.d[0] / (c[3] * p.d[1]) : 4 / 3, fill = !p.crop && ar > 1.15 && ar < 1.9, a = fill ? 4 / 3 : ar, wd = Math.min(1, a / (4 / 3)) * 100, f = n => +n.toFixed(2);
  const im = fill ? 'inset:0;width:100%;height:100%;object-fit:cover' : `left:${f(-c[0] / c[2] * 100)}%;top:${f(-c[1] / c[3] * 100)}%;width:${f(100 / c[2])}%;height:${f(100 / c[3])}%`;
  const mk = fill || box < 200 ? '' : (p.marks || []).map(m => `<i style="left:${f((m[0] - c[0]) / c[2] * 100)}%;top:${f((m[1] - c[1]) / c[3] * 100)}%;width:${f(m[2] / c[2] * 100)}%;height:${f(m[3] / c[3] * 100)}%"></i>`).join('');
  return `<a class="ph-f" href="${e(w.Kit.photoPage(k))}" rel="noopener"><span class="ph-c" style="width:${f(wd)}%;aspect-ratio:${f(a)}"><img src="${e(w.Kit.photoSrc(k, stepW(box / c[2], p.d && p.d[0])))}" alt="${e(p.cap)}" loading="lazy" decoding="async" style="${im}">${mk}</span></a>`;
}
function credit(k) { const p = w.PHOTOS[k], lu = w.Kit.licenseUrl(p.lic); return `<small>Fotoğraf: ${e(p.by)}, ${lu ? `<a href="${lu}" rel="noopener">${e(p.lic)}</a>` : e(p.lic)}${p.crop || (p.marks || []).length ? ' (kırpıldı)' : ''}, <a href="${e(w.Kit.photoPage(k))}" rel="noopener">Wikimedia Commons</a></small>`; }
const fig = (set, t, s, pl) => { const k = w.Kit.setKeys(set)[0]; return k ? `<figure class="ph">${frame(k, 460)}<figcaption>${pl || ''}<b>${e(t)}</b>${s ? `<p>${e(s)}</p>` : ''}${credit(k)}</figcaption></figure>` : ''; };
const figs = (list, title) => list.length ? (title ? `<h3>${e(title)}</h3>\n` : '') + `<div class="phs">${list.join('\n')}</div>` : '';
const tiles = items => { const ks = items.map(x => x.k), by = [...new Set(ks.map(k => w.PHOTOS[k].by))], li = [...new Set(ks.map(k => w.PHOTOS[k].lic))];
  return `<div class="phg">${items.map(x => `<figure class="ph">${frame(x.k, 150)}<figcaption><b${lang(x.t)}>${e(x.t)}</b><p>${e(x.s)}</p></figcaption></figure>`).join('\n')}</div><p class="ph-by">Fotoğraflar: ${by.map(e).join(', ')}. Lisanslar: ${li.map(l => { const u = w.Kit.licenseUrl(l); return u ? `<a href="${u}" rel="noopener">${e(l)}</a>` : e(l); }).join(', ')}. Her fotoğraf Wikimedia Commons’taki sayfasına bağlıdır.</p>`; };

function packTopics(pk) {
  const u = pk.uById, cc = (b, t) => { const gi = t.mapMode === 'code' && pk.codeGroups ? pk.codeGroups.indexOf(String(b.key).slice(0, pk.codePrefix)) : -1, x = u[b.ids[0]]; return gi >= 0 ? 'q' + gi % 12 : 'q' + pk.regById[x.reg].color; };
  const key = t => k => t.key === 'yollar' ? String(k).replace(/^([DOE])(\d)/, '$1 $2').replace(/^O (\d)/, 'O-$1') : k;
  return pk.topics.map(t => {
    const K = key(t), row = pl => b => ({ p: b.art ? '' : plate(K(b.key), pl || b.plate ? 'pl-' + (b.plate || pl) : b.cls || cc(b, t)), t: b.title, s: [b.sub, b.chips ? b.ids.map(i => (u[i].local ? u[i].local + ' ' : '') + u[i].short).join(', ') + '.' : ''].filter(Boolean).join(' ') });
    const ph = t.phones ? `<div class="sign"><b${lang(t.phones.head)}>${e(t.phones.head)}</b>${t.phones.rows.map(r => `<p${r.dim ? ' class="dim"' : ''}><span>${e(r.pre || '')}${r.code ? `<mark>${e(r.code)}</mark>` : ''}${e(r.rest)}</span> <small>${e(r.note)}</small></p>`).join('')}</div>` : '';
    return { id: t.key, nav: t.navLabel, html: section(t.key, t.title, still(t.lead), [ph,
      figs(t.visuals.map(v => fig(v.set, v.title, v.sub)), t.visualsTitle),
      t.gallery ? `<h3>${e(t.bandsTitle)}</h3>\n<p class="lead2">${e(still(t.gallery.note))}</p>\n` + t.bands.map(b => `<h4>${e(b.title)}</h4>\n${b.sub ? `<p class="lead2">${e(b.sub)}</p>\n` : ''}` + tiles(t.gallery.items.filter(x => x.photo && b.ids.includes(x.ids[0])).map(x => ({ k: x.photo, t: x.sign, s: x.sub })))).join('\n') : t.bands ? rows(t.bands.map(row(t.plate)), t.bandsTitle) + (t.bandsNote ? `<p class="mic">${e(t.bandsNote)}</p>` : '') : '',
      (t.lists || []).map(l => rows(l.rows.map(row(l.plate)), l.title)).join('\n'),
      t.flows ? `<h3>${e(t.flowsTitle || 'Nasıl bakılır')}</h3><ol>${t.flows.map(f => `<li><b>${e(f.title)}.</b> ${e(f.body)}</li>`).join('')}</ol>` : '',
      t.rules ? `<h3>${e(t.rulesTitle || 'Dikkat et')}</h3><dl class="vis">${t.rules.map(r => `<div><dt>${e(r.title)}</dt><dd>${e(r.body)}${r.traps ? ' ' + r.traps.map(x => `<b${lang(x[0])}>${e(x[0])}</b>: ${e(x[1])}`).join('; ') + '.' : ''}</dd></div>`).join('')}</dl>` : ''].filter(Boolean).join('\n'), '#' + pk.id + '-' + t.key) };
  }).concat([{ id: 'liste', nav: 'Liste', html: `<section id="liste"><h2>Bütün liste</h2>\n${table([pk.unitLabelCap].concat(pk.units.some(x => x.local) ? ['Yerel adı'] : [], pk.units.some(x => x.codes.length) ? [pk.codeLabel] : [], ['Merkez', 'Bölge']),
    pk.units.slice().sort((a, b) => a.name.localeCompare(b.name, 'tr')).map(x => [x.name].concat(pk.units.some(y => y.local) ? [x.local] : [], pk.units.some(y => y.codes.length) ? [x.codes.join(', ')] : [], [x.cap, pk.regById[x.reg].lbl])))}</section>` }]);
}
function vnTopics() {
  const D = w.VN_DATA, N = w.Names, B = w.Bank, fam = k => 'q' + w.Paint.famIdx[k], sh = i => B.shortName(D.pById[i]);
  return [
    { id: 'bolgeler', nav: 'Bölgeler', html: section('bolgeler', 'Bölgeler', 'Tabela yoksa araziye bak. Sekiz bölgenin toprağı, bitkisi ve evleri birbirinden ayrılır.', figs(D.regions.map((r, i) => fig('vn-' + r.id, r.tr, r.cue, plate(r.code, 'q' + i)))), '#vietnam-bolgeler') },
    { id: 'alankodlari', nav: 'Alan kodları', html: section('alankodlari', 'Alan kodları', 'Sabit hat numaraları 02 ile başlar ve başı ili verir. 03, 05, 07, 08 ve 09 cep numarasıdır, yer göstermez.',
      figs([fig('vn-alan', 'Kod kısaysa görüntü eskidir', '2017’den önce asılmış tabelalarda 08 ve 063 gibi eski kodlar durur. Karşılıkları aşağıda.')], 'Gerçek tabelada') + '\n' +
      rows(N.AREA.sweep.map(x => { const ids = D.provinces.filter(p => w.Paint.famOfArea(p.area) === x.k).sort((a, b) => a.area < b.area ? -1 : 1), one = ids.length === 1; return { p: plate('0' + x.k + (one ? '' : 'x'), fam(x.k)), t: x.t, s: x.n + '.' + (one ? '' : ' ' + ids.map(p => '0' + p.area + ' ' + B.shortName(p)).join(', ') + '.') }; }), '02’den sonraki hane') +
      '\n<h3>2017 öncesi görüntülerdeki eski kodlar</h3>\n' + table(['İl', 'Eski kod', 'Şimdiki kod'], D.oldCodes.map(r => [sh(D.areaOwner[r[2]]), r[1], '0' + r[2]])), '#vietnam-alankodlari') },
    { id: 'iladlari', nav: 'İl adları', html: section('iladlari', 'İl adları', 'Adın içindeki sözcükler çoğu zaman ülkenin neresinde olduğunu söyler.', rows(N.PATTERNS.map(x => ({ p: plate(x.p, x.cls), t: x.w, s: x.t })), 'Yeri söyleyen adlar') + rows(N.TRAPS.map(x => ({ p: plate(x.p, 'q3'), t: '', s: x.t })), 'Yanıltanlar') + rows(N.WORDS.map(x => ({ p: plate(x.p, 'q' + B.regIdx[x.r[0]]), t: x.w, s: x.m.charAt(0).toLocaleUpperCase('tr') + x.m.slice(1) + ' demek.' })), 'Köy ve kasaba adlarında') +
      figs([fig('vn-ad', 'Yol levhası', '«Địa phận tỉnh» il sınırıdır. Kilometreli levhalarda önce uzaktaki büyük şehir, yanında bulunduğun yerin adı yazar.'), fig('vn-km', 'Kilometre taşı', 'Kırmızı tepede yolun numarası, beyaz gövdede sıradaki yerin adı ve uzaklığı yazar.')], 'Adı nerede okursun'), '#vietnam-iladlari') },
    { id: 'liste', nav: 'Liste', html: `<section id="liste"><h2>63 il</h2>\n${table(['İl', 'Alan kodu', 'Merkez', 'Bölge'], D.provinces.slice().sort((a, b) => a.area < b.area ? -1 : 1).map(p => [B.shortName(p), '0' + p.area, B.hasCap(p) ? p.cap : B.shortName(p), D.regionById[p.region].tr]))}</section>` }];
}
function asTopics() {
  const D = w.AS_DATA, S = D.sById, P = D.pById, sp = (sid, t) => `<span class="pl pl-green" lang="${S[sid].lang}"${S[sid].rtl ? ' dir="rtl"' : ''}>${e(t)}</span>`, smp = s => s === 'asm' ? S.asm.words[1][0] : S[s].words[0][0];
  return [
    { id: 'alfabe', nav: 'Alfabeler', html: section('alfabe', 'Alfabeler', 'Yazıların adını ezberlemen gerekmez. Biçimini tanı, haritada nereye denk geldiğini öğren.', D.GROUPS.map(g => figs(g.ids.map(s => fig('as-' + s, S[s].yer, S[s].gist + ' ' + S[s].tells.join(' '), sp(s, smp(s))) || `<div class="ph">${sp(s, smp(s))}<b>${e(S[s].yer)}</b><p>${e(S[s].gist + ' ' + S[s].tells.join(' '))}</p></div>`), g.t)).join('\n'), '#guneyasya-alfabe') },
    { id: 'tabelalar', nav: 'Karışanlar', html: section('tabelalar', 'Karışan yazılar', 'Birbirine benzeyen yazılar ve aralarındaki fark.', `<dl class="vis">${D.FEATURED.map(k => { const [a, b] = k.split('|'); return `<div><dt><span lang="${S[a].lang}">${e(smp(a))}</span> ${e(S[a].yer)}, <span lang="${S[b].lang}">${e(smp(b))}</span> ${e(S[b].yer)}</dt><dd>${e(D.PAIRS[k])}</dd></div>`; }).join('')}</dl>` + rows(D.TWINS.map(t => ({ p: sp(t[0], t[1]), t: t[2], s: t[3] })), 'Aynı yazı, başka yer'), '#guneyasya-tabelalar') },
    { id: 'bolgeler', nav: 'Eyaletler', html: section('bolgeler', 'Eyaletler ve ülkeler', 'Önce yazıya bak. Yazı birden çok eyalette aynıysa posta kodunun ilk iki hanesi ayırır.', figs([fig('in-pin', 'Postane tabelası', 'Kırmızı tabelanın en altındaki altı haneye bak.'), fig('in-delhi', 'Dört yazı bir arada: Delhi', 'Sokak levhasında yukarıdan aşağıya Hintçe, İngilizce, Pencapça ve Urduca. En altta posta kodu, 110 ile başlar.')], 'Gerçek tabelada') + '\n' + rows(D.PIN_ROWS.map(r => ({ p: plate(r[0], ''), t: r[1], s: r[2] })), 'Posta kodunun ilk haneleri') + '\n<h3>Hangi eyalette ne yazar</h3>\n' + rows(D.PLACES.slice().sort((a, b) => a.short.localeCompare(b.short, 'tr')).map(p => ({ p: sp(D.NATIVE[p.id][0], D.NATIVE[p.id][1]), t: p.short, s: p.note }))), '#guneyasya-bolgeler') }];
}

/* ---- ülke rehberleri ---- */
order.forEach(r => {
  const T = r.id === 'vietnam' ? vnTopics() : r.id === 'guneyasya' ? asTopics() : packTopics(w.CountryPacks[r.id]);
  const names = T.filter(t => t.id !== 'liste').map(t => t.nav.toLocaleLowerCase('tr')), file = 'rehber/' + SLUG[r.id] + '.html', title = `${r.name} GeoGuessr rehberi: ${names.join(', ')} | Atlas`, desc = r.blurb.length > 158 ? r.blurb.slice(0, 155).replace(/\s+\S*$/, '') + '…' : r.blurb;
  W(file, shell({ file, title, desc, tone: r.tone, app: '#' + r.id, appText: 'Haritada çalış', ld: { '@context': 'https://schema.org', '@type': 'Article', headline: `${r.name} GeoGuessr rehberi`, description: r.blurb, inLanguage: 'tr', dateModified: TODAY, author: { '@type': 'Organization', name: 'Atlas' }, mainEntityOfPage: SITE + '/' + file },
    body: `<div class="hero"><div><h1>${e(LOC[r.id])} bölge nasıl bulunur?</h1><p class="lead">${e(r.blurb)}</p><p class="cta"><a class="btn btn-main" href="../#${r.id}-pratik">Pratiğe başla</a><a class="btn" href="../#${r.id}-kesfet">Haritayı aç</a></p></div><img src="../assets/relief/${r.id}-p.webp" alt="${e(r.name)} kabartma haritası" width="${webp('assets/relief/' + r.id + '-p.webp')[0]}" height="${webp('assets/relief/' + r.id + '-p.webp')[1]}"></div>
<nav class="toc" aria-label="Bu sayfada">${T.map(t => `<a href="#${t.id}">${e(t.nav)}</a>`).join('')}</nav>
${r.note ? `<aside class="note"><b>${e(r.note.title)}</b><p>${e(r.note.text)}</p></aside>\n` : ''}${T.map(t => t.html).join('\n')}
<section><h2>Diğer ülkeler</h2><nav class="others" aria-label="Diğer ülkeler">${order.filter(x => x !== r).map(x => `<a class="tone-${x.tone}" href="${SLUG[x.id]}.html"><i>${x.code}</i>${e(x.name)}</a>`).join('')}</nav></section>` }));
});

/* ---- site sayfaları ---- */
const others = up => `<nav class="others" aria-label="Ülke rehberleri">${order.map(x => `<a class="tone-${x.tone}" href="${up}rehber/${SLUG[x.id]}.html"><i>${x.code}</i>${e(x.name)}</a>`).join('')}</nav>`;
const fix = (html, up) => html.replace(/<a data-page="([\w-]+)">/g, (m, id) => `<a href="${up}${id}.html">`).replace(/<a data-mail><\/a>/g, `<a data-mail href="${up}iletisim.html">iletişim</a>`);
w.PAGES_ORDER.forEach(id => {
  const p = w.PAGES[id], file = id + '.html';
  let ph = '';
  if (p.photos) {
    const N = { ru: 'russia', tr: 'turkiye', jp: 'japan', id: 'indonesia', br: 'brazil', mx: 'mexico', kr: 'guneykore', vn: 'vietnam', in: 'guneyasya', as: 'guneyasya' }, gr = {};
    Object.keys(w.PHOTOS).forEach(k => { const x = w.PHOTOS[k], r = w.Regions.byId[N[k.split('-')[0]]]; if (r && x.v !== 'bekliyor') (gr[r.name] = gr[r.name] || []).push([k, x]); });
    ph = `<section><h2>Fotoğraflar</h2><p>${Object.keys(w.PHOTOS).length} fotoğrafın hepsi Wikimedia Commons’tan, serbest lisansla. Yazarlarına teşekkürler.</p>${Object.keys(gr).sort((a, b) => a.localeCompare(b, 'tr')).map(n => `<details><summary>${e(n)} <small>${gr[n].length} fotoğraf</small></summary><div class="tw"><table><thead><tr><th scope="col">Dosya</th><th scope="col">Yazar</th><th scope="col">Lisans</th></tr></thead><tbody>${gr[n].map(([k, x]) => { const lu = w.Kit.licenseUrl(x.lic); return `<tr><td><a href="${e(w.Kit.photoPage(k))}" rel="noopener">${e(x.f)}</a></td><td>${e(x.by)}</td><td>${lu ? `<a href="${lu}" rel="noopener">${e(x.lic)}</a>` : e(x.lic)}${x.crop ? ' (kırpıldı)' : ''}</td></tr>`; }).join('\n')}</tbody></table></div></details>`).join('\n')}</section>`;
  }
  W(file, shell({ file, title: p.title + ' | Atlas', desc: p.desc, body: `<div class="text"><h1>${e(p.title)}</h1><p class="lead">${e(p.lead)}</p>\n${p.sections.map(s => `<section><h2>${e(s.h)}</h2>${fix(s.html, '')}</section>`).join('\n')}\n${id === 'iletisim' ? '<noscript><p>Adresi görmek için tarayıcında JavaScript açık olmalı.</p></noscript>' : ''}${ph}\n<p class="mic">Son güncelleme: <span data-updated>${TODAY}</span></p></div>` }));
});
W('404.html', shell({ file: '404.html', title: 'Sayfa bulunamadı | Atlas', desc: 'Aradığın sayfa Atlas’ta yok.', noindex: true, body: `<div class="text"><h1>Bu adreste bir şey yok</h1><p class="lead">Sayfa taşınmış ya da adres yanlış yazılmış olabilir. Bir ülke seçip devam edebilirsin.</p></div>\n<section>${others('/')}</section>` }));

/* ---- index.html ---- */
let ix = R('index.html');
const DESC = 'GeoGuessr’da ülkeyi bildikten sonra bölgeyi bulmayı çalıştıran ücretsiz Türkçe site: alan kodu, yol numarası, tabeladaki yazı ve manzara; haritalı pratik ve simülasyon.';
ix = ix.replace(/<title>[\s\S]*?<\/title>/, '<title>Atlas: GeoGuessr bölge tahmin rehberi</title>').replace(/(<meta name="description" content=")[^"]*/, '$1' + DESC).replace(/(<meta property="og:title" content=")[^"]*/, '$1Atlas: GeoGuessr bölge tahmin rehberi').replace(/(<meta property="og:description" content=")[^"]*/, '$1' + DESC)
  .replace(/<meta name="theme-color"[^>]*>(\n<meta name="theme-color"[^>]*>)?/, '<meta name="theme-color" content="#fbfcfb" media="(prefers-color-scheme: light)">\n<meta name="theme-color" content="#15272d" media="(prefers-color-scheme: dark)">')
  .replace(/<!-- META:SEO:START -->[\s\S]*?<!-- META:SEO:END -->/, `<!-- META:SEO:START -->
<link rel="canonical" href="${SITE}/">
<meta property="og:url" content="${SITE}/">
<meta property="og:image" content="${SITE}/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="apple-touch-icon" href="assets/icons/icon-180.png">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebSite', name: 'Atlas', description: DESC, inLanguage: 'tr', url: SITE + '/' })}</script>
<!-- META:SEO:END -->`)
  .replace(/<!-- SSR:START -->[\s\S]*?<!-- SSR:END -->/, `<!-- SSR:START -->
<div class="ssr-shell">
<h1>Ülkeyi bildin, sıra bölgesinde</h1>
<p>Atlas, GeoGuessr’da ülkeyi bildikten sonra bölgeyi bulmayı çalıştıran ücretsiz Türkçe bir site. Tabela, yol numarası, alan kodu ve bitki örtüsünden yer bulursun.</p>
<ul class="ssr-grid">${order.map(r => `<li><a href="rehber/${SLUG[r.id]}.html"><strong>${e(r.name)}</strong></a> <span>${e(r.blurb)}</span></li>`).join('\n')}</ul>
<p>${w.PAGES_ORDER.map(id => `<a href="${id}.html">${e(w.PAGES[id].nav)}</a>`).join(' ')}</p>
<p>${e(w.PAGES_NOTE)}</p>
</div>
<!-- SSR:END -->`)
  .replace(/((?:src|href)="(?:js|css)\/[^"?]+)(\?v=\w+)?"/g, `$1?v=${V}"`);
W('index.html', ix);

/* ---- sitemap ---- */
const urls = [''].concat(order.map(r => 'rehber/' + SLUG[r.id] + '.html'), w.PAGES_ORDER.map(id => id + '.html'));
W('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.map(u => `  <url><loc>${SITE}/${u}</loc><lastmod>${TODAY}</lastmod></url>`).join('\n') + '\n</urlset>\n');
console.log(`sürüm ${V} · ${urls.length} sayfa + 404 · ${SITE}`);
