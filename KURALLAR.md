# KURALLAR.md — Atlas çalışma kuralları

Atlas üzerinde çalışan herkes içindir: insan, Claude, Gemini/Antigravity, başka bir yapay zekâ. Değişiklik yapmadan önce baştan sona oku.
Kısa özet `GEMINI.md` ve `AGENTS.md` içindedir; çelişirse bu dosya geçerlidir.

Burada olmayan bir durumla karşılaşırsan §14'teki öncelik sırasıyla karar ver, kararı tarihiyle §15'e yaz.
Bir kural projeye zarar veriyorsa kuralı değiştir ve nedenini §15'e yaz; sessizce çiğneme.

---

## 0. Proje

Atlas, GeoGuessr'da **ülkeyi bilip bölgeyi bulamayanlar** için Türkçe bir çalışma sitesidir. Vanilla JS, derleme yok, sunucu yok.
Her ülkede yalnızca sokak görüntüsünde görünen ve yeri daraltan birkaç konu çalışılır. Amaç her şeyin olduğu bir site değil, **az ve keskin** olmaktır.

Canlı adres: https://atlas.gorkemugurguler.workers.dev (GitHub `main` dalına gönderilen sürüm Cloudflare'da kendiliğinden yayına girer).
Sahibi Görkem; Türkçe konuşur, telefondan da bakar.

| Ülke | Konular (adres anahtarı) |
|---|---|
| Vietnam | Bölgeler (`bolgeler`), Alan kodları (`alankodlari`), İl adları (`iladlari`) |
| Güney Asya | Alfabeler (`alfabe`), Karışanlar (`tabelalar`), Eyaletler (`bolgeler`) |
| Rusya | Yollar (`yollar`), Harfler (`harfler`), Görünüm (`yerel`) |
| Türkiye | Alan kodu (`alan`), Yollar (`yollar`), Belediye adı (`belediye`), Görünüm (`yerel`) |
| Japonya | Kanji (`kanji`), Alan kodu (`alan`), Direk levhası (`elektrik`) |
| Endonezya | Alan kodu (`alan`), Yazılar (`yazi`), Görünüm (`yerel`) |
| Brezilya | Yollar (`yollar`), Alan kodu (`ddd`), Görünüm (`yerel`) |
| Meksika | Alan kodu (`lada`), Yollar (`yollar`), Görünüm (`yerel`) |
| Güney Kore | Hangul (`hangul`), Alan kodu (`alan`), Yol numarası (`yollar`), Görünüm (`yerel`) |

## 1. Altın kurallar

1. **Az ve keskin.** Ülke başına en çok 3 konu; Türkiye (kullanıcı kararı) ve Güney Kore (gerekçe §15) istisna, 4. Her konu §2.1'i geçer. `verify-packs` fazlasına hata verir.
2. **Alan kodunu her ülkeye kopyalama.** Bu hata yapıldı, 22 ülke arşive alındı. Kod ancak tabelada sık görünen ve bölgeyi gerçekten ayıran ülkede konu olur
   (şu an Vietnam, Türkiye, Meksika, Brezilya, Güney Kore, Japonya, Endonezya; gerekçeler §15). **Rusya'da şehir kodu yok:** kullanıcı "işe yaramaz" dedi, geri ekleme.
3. **Tek çatı.** Bütün ülkeler aynı ekranları ve aynı ortak bileşenleri kullanır (§4). Bir ekranda olan harita ayarı hepsinde olur.
4. **Uydurma yok.** Doğrulayamadığın bilgiyi, kodu, fotoğrafı yazma; alanı boş bırak. Hatırladığın bilgi doğrulanmış bilgi değildir (§8).
5. **Önce fotoğraf.** Oyuncu ipucunu gerçek görüntüde görmeden öğrenemez (kullanıcı: "özellikle fotoğraflar çok önemli"). Her konuda aramanın hemen altında gerçek fotoğraf durur; liste ondan sonra gelir.
   Fotoğraf gerçek, doğrulanmış ve tek yerlidir: yalnız Wikimedia Commons, altında yazar ve lisans satırı (§9).
6. **Soru, ekranda görülen şeyden gelir ve haritada cevaplanır.** "Bu yazının adı ne", "bu yapının adı ne" gibi oyunda işe yaramayan soru yok. Güney Asya'da **yazının adı sorulmaz**; yazıya bakılıp yeri bulunur.
7. **Plaka yok.** Street View'da bulanık. Konu, fotoğraf ya da çizim olarak hiçbir ülkede eklenmez.
8. **Vietnam 63 il kalır.** 2025 birleşmesi (34 il) uygulamaya girmez; Street View, tabelalar ve kodlar eski düzene ait. "Düzeltme" diye 34'e çevirme.
9. **Kullanıcının ilerlemesini koru.** localStorage anahtarı `vietatlas.v1`, tekrar anahtarları (`<srsPrefix>:tür:kimlik`), birim kimlikleri ve adresler değişmez (§4.6).
10. **Türkçe açık ve kısa** (§7). Boş laf, slogan, ünlem yok.
11. **Bitti demeden sına** (§11). Çalıştırmadığın testi "geçti" diye yazma.
12. **Veri koddan ayrı.** Ülke içeriği `js/packs/<ülke>.js` içindedir. Ülkeye özel `if` yazma; eksik özellik motora ortak olarak eklenir.
13. **İzin isteme, kararı yaz.** Kullanıcı yetkiyi verdi. Kararlarını §15'e ve son raporuna yaz.

## 2. Ne eklenir, ne eklenmez

### 2.1 Karar testi
1. **Görünür mü?** Bu bilgi GeoGuessr'da ekranda gerçekten karşıma çıkar mı?
2. **Daraltır mı?** Görünce bölge belirgin biçimde daralır mı?
3. **Başka ipucu zaten çözüyor mu?** Çözüyorsa ayrı konu yapma, bir cümle yeter.

"Evet, evet, hayır" diyemiyorsan ekleme.

### 2.2 Eklenmeyenler
- Bayrak, başkent, nüfus, para birimi, yemek gibi ansiklopedi bilgisi.
- Tabelada görünmeyen kod listeleri, Rusya şehir kodları. Posta kodu yalnız iki yerde var, çünkü ikisinde de tabelada yazar ve başka ipucu ayırmaz: Hindistan (Hintçe yazan eyaletleri ayırır) ve Endonezya (alan kodu sayfasında bir liste).
- **Brezilya'da yol çizgisi** (levha nadir görünür; km taşı daha işe yarar) ve **Meksika'da elektrik direği** (bölge ayırmaz): kullanıcı kararları.
- Yapay üretilmiş görsel; başka yerin fotoğrafı; çizimi fotoğraf gibi sunmak.
- Kaynağı olmayan sayı ve oran ("çoğu mavidir", "yüzde seksen").

### 2.3 Yeni ülke
Önce §2.1, sonra §15'e üç cümle gerekçe. Aynı anda bir iki ülkeden fazla ekleme; her biri tam doğrulanmış olsun.
Arşivdeki 22 ülkenin geometrisi `js/_arsiv/` içindedir (yüklenmez, yayına girmez); nasıl geri getirileceği oradaki README'de.

## 3. Mimari

```
index.html              kabuk; betik sırası önemli. SSR ve META blokları ile ?v= damgaları tools/build-pages.cjs yazar
css/style.css           uygulamanın bütün stili (renk, yazı, ölçü değişkenleri başında)
css/fonts.css           Güney Asya yazı tipleri (üretilir, elle değiştirme)
css/pages.css           statik okuma sayfaları (rehber/, hakkimizda.html …)
js/
  lazy                          büyük harita dosyalarını (geo-*, routes-*, world-geo) ülke açılınca indirir; hangi ülke hangi dosya burada yazar
  util store srs ui kit         temel: U.h (DOM), Store (localStorage), SRS (Leitner), UI parçaları, Kit (harita ayarları, fotoğraf galerisi)
  photos photos-local           fotoğraf kayıt defteri; isteğe bağlı yerel önbellek
  places                        levhada okunan ilçe, şehir ve kasaba adından ile (yalnız arama); listeler places-<ülke>.js, ülke açılınca arkadan iner
  plates                        Japon direk levhası çizimleri (§9b)
  map geom sheet relief-index world-geo     harita motoru (MapView; fotoğraf iğneleri ve bilgi balonu da burada), geometri, bilgi kartının yerleşimi (telefonda alt panel), kabartma pencereleri, dünya karası
  play                          Pratik + Simülasyon + İlerleme, bütün ülkelerde ortak; oyun turu (Play.Game), soru görselleri (Play.sign)
  play-vn play-as               Vietnam ve Güney Asya'nın oyun kartı (spec)
  daily                         Günün turu (#gunluk): herkese aynı beş ipucu
  view-hub view-overview        ana sayfa; ülkenin Genel sayfası
  view-map                      Harita bölümü (bütün ülkeler)
  guide                         konu sayfasının iskeleti (Guide.open), fotoğraf görüntüleyici
  view-guide view-alfabe        Vietnam ve Güney Asya konu sayfaları
  country-engine                ülke paketlerinin motoru: paketi denetler, konu sayfasını ve oyun kartını kurar
  geo-<ülke> routes-<ülke> packs/<ülke>    sınırlar, yol çizgileri (Rusya, Türkiye), ülke verisi
  data names bank hints paint geo           Vietnam verisi, il adı mantığı, sorular, ipuçları, renkler
  scripts-data scripts-bank geo-asia        Güney Asya verisi ve soruları
  regions                       ülke kaydı, adres çözümü, eski adres eşlemesi
  pages-data view-pages static  Hakkımızda, Gizlilik, Koşullar, Kaynaklar, İletişim: metin, uygulama görünümü, statik sayfa yardımcısı
  site-config ads               site adresi, iletişim, reklam ayarı (kapalı)
  app                           kabuk, yönlendirme, düzen (app.layout), klavye
  _arsiv/                       yüklenmeyen eski ülkeler
assets/relief fonts icons       kabartma görselleri (webp), yazı tipleri (woff2), uygulama simgeleri
rehber/*.html, *.html           arama motorları ve JavaScript'siz ziyaretçi için okunur sayfalar (üretilir)
tools/                          denetleyiciler ve üreticiler (§11)
```

- **Adres:** `#<ülke>` (Genel), `#<ülke>-<bölüm>`; bölümler `kesfet` (Harita), konu anahtarları, `pratik`, `simulasyon`, `ilerleme`. `#ana`, `#gunluk`, `#hakkimizda`, `#kaynaklar` …
  Eski adresler `regions.js` içindeki `ALIAS`/`RALIAS` ile çalışır; tanınmayan bölüm ülkenin Genel sayfasına düşer.
- **Ekranlar arası istek:** `app.launch = { preset | keys | filterUnit | select }` yazıp `app.go('pratik')`.
- **Yükleme sırası:** index.html'deki sırayı bozma. Yeni ülkede yalnız `packs/X` satırı eklenir (`country-engine.js`'ten sonra, `app.js`'ten önce); `geo-X` ve `routes-X` index.html'e değil **`js/lazy.js` tablosuna** yazılır.
- **Harita verisi sonradan gelir:** dosya yüklenirken `VN_GEO.p[...]` gibi okuma yapma; değerleri işlev çağrılınca oku. Ekranlar açıldığında veri hazırdır (yönlendirici bekler).

## 4. Tek çatı ve tasarım

### 4.1 Harita
- Her harita `new g.MapView(L.stage, …)` ile kurulur; ayar penceresi (tek `#map-settings-btn`: Zemin, Etiketler, Renk, Renklerin anlamı) kendiliğinden gelir.
  Ekran yalnızca satırları doldurur: `map.cfg.labels / colors / legend / routes / lock`. Kendi harita düğmeni yapma. Değişmeyen satır gizlenmez, `lock` ile nedeni yazılır.
- Zemin üç türdür: Renkli (varsayılan: bölge renkleri kabartmanın üstünde), Doğa (arazinin kendi rengi), Düz. Görseller `assets/relief/<ülke>-{f,c,r,n,p}.webp` (§10). Harici harita karosu ya da API anahtarı kullanılmaz.
  Genel, Görünüm ve rengi bilgi taşımayan fotoğraf konuları (belediye adı, yerel yazı, harf) `base: 'doga'` ile açılır: ana sayfanın devamı gibi dururlar, seçilen yer ülke renginde hemen görünür. Renkli zemin kod ve bölge gruplarını anlatan konularındır.
- **Fotoğraf iğneleri:** `map.setPhotos([{ key, photo, title, x, y }], seçilince)`. Ülkenin tamamı görünürken küçük resimler karayı kapatmadan çevresine dizilir ve ince çizgiyle yerine bağlanır; yakınlaşınca yerinin üstüne çekilir. Dizilimi motor bulur (toplam çizgi en kısa, çizgiler kesişmez, kara ve birim adları açıkta), elle yer verilmez.
- **Bilgi balonu:** `map.showPop(x, y, öğe)`: geniş ekranda haritada dokunulan birimin adı, kodu ve orada görülenler.
- Aynı ülkede bölüm değişince harita kaybolmaz: görseller ve kamera saklanır, yeni yerine kayar.

### 4.2 Sayfa: harita sayfanın kendisidir, bilgi onun üstünde durur
- Üst sekmeler her ülkede aynı: **Genel, Öğren, Pratik, Simülasyon, İlerleme.** Harita ve konular Öğren altında, kartın üst kenarından çıkan atlas sekmelerindedir (`app.topics`; telefonda kayan şerit).
- `app.layout(root, { w })` → `L.stage` (haritanın yeri, sayfanın tamamı), `L.panel` (bilgi kartı: `.p-top` + `.p-body`), `L.size(w)`, `L.bar(öğe)`, `L.foot([...])`, `L.sheet`, `L.bind(map)`.
  - `w` kartın enidir (css › `[data-w]`): `home` (Genel, kart zemini yok), `read` (konu), `unit` (Harita), `menu` (Pratik ve Simülasyon başlangıcı), `photo` / `sign` / `mc` (soru), `stat` (sonuç, İlerleme). Yeni en eklemeden önce bunlardan birini kullan.
  - Kartın boyu içeriği kadardır; altında boş sütun kalmaz, harita görünür. Kart haritanın solunu kapatır, `sheet.side()` haritayı kalan yere sığdırır (`map.setInsets`). Kenarındaki kulp kartı gizler.
  - `L.bar`: haritanın altındaki şerit. Soru haritada cevaplandığı için "Tahmin et", cevap ve "Sonraki soru" geniş ekranda oradadır; sorunun fotoğrafı kartta kalır. Telefonda aynı içerik panele girer.
- **Genel:** ülke adı, iki cümle, Pratik ve Simülasyon düğmesi, konu kutuları (fotoğraf + köşede levha örneği), ülke bilgisi. Kutunun resmi `TopicPicture`'dan gelir; Pratik listesinde de aynı resim durur.
- **Konu sayfası:** başlık ve "Bu konuyu alıştır", bir iki cümle, **gerçek fotoğraflar**, arama, satırlar, nasıl bakılır, dikkat et, bütün liste. Dört ve üstü fotoğraf kartı görüntüleyicide gösterilir: büyük fotoğraf, yanında adı, yeri, açıklaması, altta bütün kartlar; aynı fotoğraflar haritada iğnedir. Fotoğrafın üstüne düğme, sayaç, ok konmaz: künye ve oklar altındaki satırdadır. Daha az kart varsa önce tabela örneği ile arama yan yana gelir.
- Listeler geniş kartta iki sütundur; genişliği kutu kendisi seçer (`repeat(auto-fill, minmax(300px, 1fr))`), ekran genişliğine göre ayrı kural yazma.
- Telefonda konu paneli yarım açılır (harita ve iğneler üstte görünür, panelde büyük fotoğraf); yukarı kaydırınca tam ekran olur.
- `<html data-mode>`: `sheet` (≤ 860 px, panel alttan açılır), `rail` (yan yatmış telefon, kart yan sütun), `wide`. Ekran dönünce (`vnmode`) soru ve cevap yeni düzene taşınır. Yatay taşma olmaz; dokunma hedefi ≥ 44 px (fareyle 40).

### 4.3 Görünüm: "okul atlası + yol levhası"
- Rengi ve dokuyu **harita** taşır; arayüz sakindir. Ayrım çizgiyle değil ton ve boşlukla yapılır. Sert siyah çizgi, nokta doku, çerçeve içinde çerçeve yok (kullanıcı: "göz yoruyor").
  Öbür uçta gölgeli kart yığını, degrade, hap rozet kalabalığı da yok ("çok yumuşak olunca çok AI oluyor").
- Yazı: Overpass (karayolu levhası yazısı) her yerde; yalnız su adları serif italik. Ölçek 12, 13, 14, 16, 18, 22, 28 ve büyük başlıklar.
- **Tek tema vardır, açık.** Gece modu kullanıcı isteğiyle kaldırıldı (23 Aralık 2026); geri ekleme. `color-scheme: only light` tarayıcının sayfayı kendiliğinden karartmasını da önler.
- Renkler `css/style.css` başındaki değişkenlerden gelir. Yeni renk kodu yazmadan önce var olan değişkeni kullan.
- Gerçek nesneler kendi renginde durur: yol levhası, dükkân tabelası, kilometre taşı rozeti, yazı örneği.
- Satır rengi haritadaki renkle aynıdır; motor kodun başından ya da bölgeden kendisi bulur.
- Hareket yalnız kullanıcının yaptığına cevap verir (panel, vurgu, puan sayacı). `prefers-reduced-motion` altında kapalıdır.

### 4.4 Ortak bileşenler
`U.h`, `UI.icon / sec / fact / seg / multi / modal / toast / ring / hintBox / empty`, `Kit.carousel / lightbox / cfg`, `Guide.*`, `Play.*`, `SRS`, `Store`.
Aynı işi yapan ikinci bir sürüm yazma; eksik olanı ortak bileşene ekle.

### 4.5 Metin üslubu (`verify-packs` denetler)
Ekranda ok işareti, orta nokta ayracı ve araya giren uzun çizgi kullanılmaz; virgül, iki nokta ya da yeni cümle kullan. Ünlem yok. Etiket cümle düzeninde, tamamı büyük harf değil. Yüzde işareti önde: %52.

### 4.6 Kalıcı veri
`Store.data` (localStorage `vietatlas.v1`) ve SRS anahtarları. Vietnam: `loc:`, `cap:`, `plc:`, `a2p:`, `rg:` …; Güney Asya: `as:reg|pair|loc|foto|pin:`; paketler: `<srsPrefix>:code|fact|vis|loc:<kimlik>`.
Sorudan kaldırılan anahtarın kaydı silinmez, yalnızca sorulmaz. Kimlik değişmesi gerekiyorsa göç kodu yaz.

## 5. Ülke paketi şeması

`js/packs/<ülke>.js` yalnızca `g.registerCountryPack({...})` çağırır. Olmayan alan ekranda görünmez; doldurmak için doldurma.

### 5.1 Paket
| Alan | Anlamı |
|---|---|
| `id`, `name`, `code` | Tiresiz kimlik (`turkiye`), görünen ad, iki harf (rozet) |
| `area`, `tone` | Ülke seçicideki grup; renk: blue green red amber violet teal indigo rose olive |
| `line`, `blurb` | Ana sayfadaki tek satır; ülke sayfasındaki en çok üç cümle |
| `sample`, `kunye` | Ana sayfa levhasındaki örnek; dört bilgi `[['Trafik','Sağdan akar'], …]` |
| `note` | `{title, text}`: idari değişiklik gibi bilinmesi gereken tek not |
| `geoVar`, `themeId`, `themeCfg` | Geometri değişkeni, tema: `aria`, `fit`, `excludeWorld`, `bg` (`[boylam, enlem, ad, 's' deniz / 'c' ülke]`) |
| `srsPrefix` | Benzersiz önek. Değiştirme. |
| `unitLabel`, `unitLabelCap`, `codeLabel` | `il`, `eyalet`, `bölge`; kodun adı her ülkede "Alan kodu" |
| `placeWord` | Aramadaki yer adının türü: `ilçe`, `şehir`. Adların kendisi `js/places-<ülke>.js` içinde |
| `localLabel` | Haritada yerel yazı etiketi (Kanji, Hangul); her birimde `local` varsa çalışır |
| `codePrefix`, `codeModeLabel` | Kodun ilk n hanesi aynıysa aynı renk; renk kipinin adı |
| `phone` | Dükkân tabelası: `{ cc, len, lang, tag, names: [en az 4 ad], fmt: { <kod uzunluğu>: '0 (#) 1dd dd dd' } }`. `#` kod, `d` rastgele rakam. Kalan numara **1 ile başlar** ki gerçek bir numara çıkmasın |
| `colorModes` | Ek renk kipleri `{ id, label, groups: [{ label, sub, ids, main?, cls? }] }` |
| `simKmScale`, `maxFitZoom`, `labelSize` | Puan mesafe ölçeği, en fazla yakınlaşma, etiket boyu |
| `regions`, `units`, `topics` | Aşağıda |

`regions[]`: `{ id, tr, lbl?, key, color 0–11, cue }` · `units[]`: `{ id (geometrideki anahtar), name, short (harita etiketi), local, cap, reg, codes[], cue, trap }`

### 5.2 Konu (`topics[]`)
```js
{ key, navLabel, icon, title, lead, desc, sample, photo?,  // sample: kutunun köşesindeki yazı, fotoğrafta okunanla aynı · photo: kutunun fotoğrafı (yoksa ilk fotoğraf)
  base?: 'doga',                                           // renk bilgi taşımıyorsa: doğal zemin, seçilen yer ülke renginde
  drillPreset: 'code',                                     // yalnız alan kodu konusunda
  mapMode: 'reg' | 'code' | '<renk kipi>', labelMode: 'short' | 'local' | 'code',
  ask: 'Bunu nerede görürsün?',                            // soru cümlesi
  phones: { head, color, rows: [{ pre, code, rest, note, dim }] },   // numaranın neresine bakılır
  decoder: { placeholder, hint, noHit, search: false?, entries: [{ key, keys?, main?, art?, label, short?, sub, ids, route?, quiz? }],
             more: { <birim>: '수원 Suwon, 용인 Yongin' } },      // yalnız aramada çıkan ek adlar ya da '238 Tehuacán' gibi kodlar
  bandsTitle, bandsNote, bands: [{ key, title, sub, ids, cls?, plate?, art?, chips? }], plate,
  lists: [{ title, note, cols: 2?, plate?, rows: [ …satır… ] }],
  visualsTitle, visuals: [{ id, title, sub, hint, set, ids, at?, plate?, plateCls?, quiz? }],   // at: iğnenin birimi (fotoğraflar ayrı yerlerdeyse) · plate: fotoğraftaki numara, yanında levha olarak durur
  gallery: { note, set: 'jp-il-', noquiz: [birim] },       // her birimin kendi levha fotoğrafı: küme adı set + birim kimliği
  flowsTitle, flows: [{ title, body, ids }], rulesTitle, rules: [{ title, body, ids, traps: [[sol, sağ]] }],
  routesVar, routesNote, practice: 'visual' }
```
- `decoder.entries` hem aramanın kaynağıdır hem de soru olur. Cevabı belirsiz girişe `quiz: false` yaz. `practice: 'visual'` ise yalnız fotoğraflar sorulur.
- `plate`: satır levhasının türü `road` (mavi), `green`, `white`, `orange`, `yellow` (Kore yerel yolu), `iron` (rögar). `visualsTitle: ''` başlığı gizler.
- `ids` doğru sayılan **bütün** birimlerdir. Fotoğraf sorusunda bunlardan herhangi biri doğrudur. İki şeyi denetle: fotoğrafın çekildiği yer listede mi, `sub` metninin saydığı her yer listede mi.
  Bu ikisi tutmayınca doğru bilen oyuncuya "yanlış" denir (Aralık 2026'da on üç kartta böyleydi).
- Motorun açtığı soru türleri: alan kodu (dükkân tabelası), çözücü girdisi (levha, harf, ad), fotoğraf.

## 6. Yeni ülke eklemek
1. Karar (§2.1, §2.3) ve kaynaklar.
2. Geometri: Natural Earth admin-1 → `tools/build_countries_geo.py` → `js/geo-<ülke>.js`. **Bu dosyaları `grep`/`cat` ile açma** (tek satırlık dev JSON); `node -e` ile oku.
3. Paket: en yakın örneği kopyala (`turkiye.js` kod + yol + ad, `japan.js` yazı), **her bilgiyi yeniden doğrula**.
4. `index.html`'e paket satırı, `js/lazy.js`'e harita dosyaları; `js/view-hub.js` `PIN` tablosuna konum; `css/style.css` `.pl-<ülke>` levha boyutu; `js/regions.js` `ORDER`; `js/site-config.js` `guideSlugs`.
5. Kabartma: `tools/build-relief.py` (başındaki yönerge) → `assets/relief/<ülke>-*.webp` ve `js/relief-index.js`.
6. Sına (§11), `node tools/build-pages.cjs`, README tablosu, Kaynaklar sayfası (`js/pages-data.js`), §15.

## 7. Dil
- Konu girişi (`lead`) iki üç cümle: nerede görünür, ne söyler, istisna. Tanım gerekiyorsa ilk cümlede.
- Aynı şeye her yerde aynı ad: "alan kodu" (telefon kodu değil), "Görünüm", "levha" (yol), "tabela" (dükkân).
- Yer adı orijinal yazımıyla, gerekiyorsa Türkçesi. Türkçe karakterler doğru (ı İ ğ ş ç ö ü). Kesme işareti ’.
- Kesin olmayanı kesin yazma: "çoğunlukla", "bazı yerlerde". İstisna varsa yaz.
- Boş cümle yok: "bölgeyi bulmak için önemli bir ipucudur" gibi hiçbir şey söylemeyen satırı sil.
- Metni bitirince sesli oku; takılıyorsan yeniden yaz.

## 8. Doğruluk ve kaynak
- Sıra: resmî kurum > Vikipedi'nin güncel listesi > diğer. Kritik iddiayı iki kaynakla karşılaştır.
- Toplamları say (81 il, 47 il, 63 il …). `verify-*` betiklerini çalıştır.
- İdari değişiklikleri tarihiyle `note`'a yaz. Bilinenler: Vietnam 1 Temmuz 2025 (63 → 34, uygulama 63'te kalır); Güney Kore Gangwon 2023, Jeonbuk 2024, Jeonnam ile Gwangju 1 Temmuz 2026;
  Endonezya'nın 2022'de kurulan yeni illeri haritada eski il içinde.
- Hiç ipucu olmayan yer boş kalır (şu an Rusya'da 7 bölge). Boşluğu tahminle doldurma.
- Her kaynak `js/pages-data.js` Kaynaklar sayfasına ve README'ye girer.

## 9. Fotoğraflar
- Kayıt: `js/photos.js` → `add(anahtar, 'Commons dosya adı', 'yazar', 'lisans', 'alt yazı')`, küme `S['ru-ko'] = [...]`, kart kümeyi `set` ile çağırır. Paketteki kart ayrıca `sub` (ne görülür, nerede) ve soruda çıkan `hint` taşır.
- Lisans: CC0, kamu malı, CC BY, CC BY-SA. NC, ND ve belirsiz olan alınmaz. Yazar ve lisans Commons API'den aynen (`extmetadata`).
- Her fotoğrafın altındaki "Fotoğraf: yazar, lisans, Wikimedia Commons" satırı **kaldırılmaz**; kırpılan ya da işaretlenen fotoğrafta bu da yazar.
- Fotoğrafı görmeden ekleme (`v: 'goz'`). Alt yazı yalnızca fotoğrafta görüneni söyler; "kaynağın açıklamasına göre" gibi söz yazma. Küme tek yeri gösterir.
- Kümenin **ilk** fotoğrafı en okunaklı olandır: soruda ve kartta önce o görünür. Yatay kare tercih et; levha küçükse kırp.
- Kırpma ve işaret: `view(anahtar, [genişlik, yükseklik], crop, marks)`; oranlar 0–1. Yazısı küçük fotoğrafta kullan, 390 px'te okunduğuna bak.
- Bulunamazsa kart eklenmez. Eksikler `FOTOGRAF-LISTESI.md`'de.
- Commons'ta arama tarayıcıdan yapılır: `/w/api.php?format=json&origin=*&action=query&generator=search&gsrsearch=<arama>&gsrnamespace=6&prop=imageinfo&iiprop=extmetadata|size|url&iiurlwidth=240`.
- Kontrol: `node tools/verify-photos.mjs` (internet ister), toplu bakış `tools/photo-review.html`, yerel kopya `tools/fetch_photos.py`.

## 9b. Çizimler
Yalnızca iki tür çizim var; ikisi de belgeli biçimi gösterir, fotoğraf diye sunulmaz:
- **HTML levhalar:** yol levhası, dükkân tabelası, telefon satırları (`Play.sign`, `.roadsign`, `.shop-sign`, `.psign`). Yazılar örnektir.
- **Japon direk levhaları:** `js/plates.js`, on elektrik şirketi. Biçim, yazı yönü, yaslanma ve renk topluluk rehberlerinden; logolar bilerek ayrıntısız.

Belgelenmemiş bir levha düzenini tahminle çizme. Eski 46 şema (`figures.js`, `figs-*.js`) Aralık 2026'da kaldırıldı; geri getirme.

## 9c. Yol çizgileri (Rusya ve Türkiye `yollar`)
- Veri: `js/routes-russia.js` (26 federal yol), `js/routes-turkiye.js` (18 yol). Kaynak OpenStreetMap, **ODbL atfı dosya başında ve `routesNote`'ta kalır.**
- Biçim: `{ v: 1, u: 1000, r: { 'М-4': [[boylam0, enlem0, dboylam, denlem, …]] } }`, sayılar 1/u derece, ilk ikisi mutlak, sonrası fark. 1–3 km toleransla sadeleştirilmiş.
- Anahtar, çözücü girdisinin `key`'iyle birebir aynıdır. Rusya'da М, Р, А **Kiril** harfidir.
- `node tools/route-regions.cjs [paket]` çizginin geçtiği bölgeleri paketteki `ids` ile karşılaştırır; gerekçeli farklar araçtaki `KNOWN` listesindedir.

## 9d. Japonya kaynakları
- Direk levhaları: Geoguessr Japan Wiki (wikiwiki.jp/geoguessr), sloor.hatenablog.com, note.com yazarları, mititt.jp. En az iki rehberde tutarlı olan yazıldı. Chugoku'da biçimler karışıktır; Shikoku sola, Chugoku sağa yaslı katakana yazar ama istisna olur.
- Alan kodları: İçişleri Bakanlığı (soumu.go.jp) kod listesi ve Vikipedi. Üç haneli önek il ile çoğu yerde birebir; karışanlar "Dikkat et"te.

## 10. Harita verisi
- `window.<KOD>_GEO = { v, K, lon0, yTop, bbox, fit, p: { id: { d, bb, lp, c, ar, nb } }, m }`. Natural Earth admin-1, Mercator, sadeleştirilmiş. Vietnam: `tools/build-geo.mjs`, Güney Asya: `tools/build-geo-asia.mjs`.
- Kabartma: Natural Earth arazi örtüsü ve gölgeli kabartma. `-u` uzak çevre (geniş ekranda kartın altında ve yanında görünen yerler; yalnız orada iner), `-c` çevre (soluk), `-r` ülke nötr kabartma, `-n` ülke doğal renk, `-p` ülke levhası (ana sayfa ve Genel'deki Harita kutusu), `world.webp` dünya. Pencereler `js/relief-index.js`.
- Çok yakında görsel bulanıklaşacağı için düz renge geçilir (`--deep`).

## 11. Sınama ve yayın

```
node tools/verify-packs.cjs        paket şeması, kimlikler, fotoğraf kaydı, yer adları, metin üslubu (HATA olmamalı)
node tools/test-play.cjs           bütün ülkelerde her soru ve ipucu üretilir, cevap ve metin denetlenir
node tools/verify-data.cjs  verify-names.cjs  verify-scripts.cjs  test-geom.cjs     Vietnam ve Güney Asya verisi, geometri
node tools/route-regions.cjs       yol çizgisi ↔ paket (Rusya); Türkiye için: route-regions.cjs turkiye
python3 tools/qa_contract.py       her ülke × her bölüm × 2 boyut: hata, tek ayar düğmesi, taşma, kesilen yazı, kartın ekrana sığması, üst üste binen ya da ülkeyi örten iğne (Playwright + Chrome)
python3 tools/shot.py 390x844 a.png "#mexico-yerel"     ekran görüntüsü; GÖZLE bak
node tools/verify-photos.mjs       fotoğraf eklediysen (internet ister)
node tools/build-pages.cjs         EN SON: statik sayfalar, 404, sitemap, index.html SSR ve ?v= damgaları
python3 tools/bundle.py            isteğe bağlı: dist/vietnam-atlas.html (tek dosya, çevrimdışı; depoya girmez)
```

- **css ya da js değiştiyse `build-pages.cjs` çalışmadan yayınlama:** yeni sürüm `?v=` damgasıyla gelir.
- **`_headers` içinde js, css ve `assets` için önbellek süresi yazma.** Cloudflare'in kendi ayarı (her açılışta sorulur, değişmediyse inmez) doğrusudur. Süre yazınca yayın sunuculara yayılırken alınan eski dosya ya da 404, ziyaretçide günlerce kalıyor. Yayından sonra siteye bakmadan önce bir iki dakika bekle.
- Ekran görüntüsü: 1440×790, 1280×640, 1024×768, 390, 320 ve yan yatmış telefon (740×360). Taşma, kesik yazı, boş kart, kırık harf ara.
- Yayın: `git push origin main`. Alan adı ve reklam: `tools/set_domain.py`, `REKLAM-REHBERI.md`.
- Üreticiler (yalnız gerektiğinde): `build-places.cjs` (yer adları; kaynak paketler başında), `build-relief.py` + `dump-relief-geo.cjs`, `build-fonts.py`, `build-script-fonts.py` (Güney Asya'ya yeni sözcük eklenince), `build-icons.py` (simgeler, og-image).

## 12. Sık düşülen tuzaklar

| Tuzak | Doğrusu |
|---|---|
| Her ülkeye aynı şablonu kopyalamak | §2.1 testi |
| Bir ekrana özel ayar düğmesi, ikinci bir bileşen | §4: ortak `MapView`, `Kit`, `Play`, `Guide` |
| "Hatırladığım" bilgiyi yazmak | §8: kaynakla doğrula |
| Alt yazıda fotoğrafta olmayanı iddia etmek | §9: gör, sonra yaz |
| Dev geometri dosyasını `grep`/`cat` ile açmak | `node -e`, `cut -c1-200` |
| SRS anahtarını, birim kimliğini, adresi değiştirmek | §1 kural 9 |
| Yol anahtarında Latin M yazmak (Kiril М yerine) | §9c |
| css/js değiştirip `build-pages.cjs` çalıştırmamak | Kullanıcı eski sürümü görür |
| `_headers` dosyasına js, css, assets için `max-age` yazmak | §11: yayın sırasında karışık sürüm günlerce kalır |
| Boş laf, ok, orta nokta, uzun çizgi, ünlem | §4.5, §7 |
| Yalnızca masaüstünde denemek | §11: 390 px, 320 px, yan yatmış |
| Bilgiyi dar bir yan sütuna sıkıştırmak, haritanın yanında boş beyaz sütun bırakmak | §4.2: kart, fotoğraf ve harita üstü şerit |
| Haritanın karasını kutuyla kapatmak | §4.1: iğneler çevreye dizilir, balon yalnız dokununca |

## 13. Vietnam ve Güney Asya
Bu iki bölgenin verisi paket biçiminde değildir ama ekranları ortaktır: `view-map.js`, `guide.js`, `play.js`. Kendilerine özel olan yalnızca konu sayfaları (`view-guide.js`, `view-alfabe.js`) ve oyun kartlarıdır (`play-vn.js`, `play-as.js`).
- Vietnam: 63 il, alan kodu `02` + bölge hanesi, il adı kalıpları (`names.js`, `verify-names.cjs` 607 iddiayı denetler). Her bölgenin fotoğraf kümesi `vn-<bölge>`; bölge sorusu bu fotoğrafı gösterir.
- Güney Asya: 17 yazı, 36 eyalet/birlik bölgesi ve 6 komşu ülke. Yazının adı bilgi olarak görünür ama **sorulmaz**. Haritada yazının adı değil kendisi durur.
  Her yazının fotoğraf kümesi `as-<yazı>`; posta kodu tablosu `scripts-data.js` içinde `PIN` (ilk iki hane, gerekirse üç).

## 14. Karar önceliği
1. Kullanıcının amacı: GeoGuessr'da bölge bulmaya yarayan az şey.
2. Doğruluk: yanlış bilgi eksik bilgiden kötüdür.
3. Tek çatı.
4. Kullanıcının ilerlemesi.
5. Sadelik: daha az ekran, daha kısa metin.
6. Kapsam: ancak yukarıdakiler sağlanınca yeni şey.

Emin değilsen ekleme.

## 15. Karar günlüğü

**15–16 Kasım 2026.** 22 ülke arşive alındı. Rusya şehir kodları çıkarıldı, yerine yol numaraları (haritada çizgi) ve cumhuriyet harfleri kondu. 141 sahte "ipucu fotoğrafı" silindi, yerine doğrulanmış Commons fotoğrafları geldi.
Türkiye'ye belediye adı ve bölgesel görünüm; konu sınırı 3 (Türkiye 4). Endonezya'da plaka konusu kaldırıldı. Brezilya'da yol çizgisi yok, km levhası var. Meksika'da direk konusu yok. "Adı ne" soruları kaldırıldı.

**23 Kasım 2026.** Yayın hazırlığı: Esri karoları lisans nedeniyle kaldırıldı; yasal sayfalar, Kaynaklar, AdSense iskeleti (kapalı), statik rehber sayfaları.

**6–7 Aralık 2026.** Ölçek, köşe ve dokunma hedefi temizliği; beş ana sekme ve konu şeridi; metin temizliği.

**23 Aralık 2026: baştan tasarım** (kullanıcı: "şu anki dizaynı sevmiyorum, noktalar sert çizgiler göz yoruyor; çok yumuşak olunca da AI oluyor. Sana bıraktım"; "işe yaramayacak test veya bilgi varsa kaldır, yarayacak varsa ekle").
- Görünüm §4.3'teki dile geçti: Overpass yazısı, petrol mürekkebi, kilometre taşı rozetleri, çizgisiz yüzeyler. Haritalar gerçek kabartma ve bitki örtüsüyle; ana sayfada Pasifik ortada dünya haritası ve ülke levhaları.
- Pratik, Simülasyon, İlerleme ve Harita bütün ülkelerde tek dosyadan (`play.js`, `view-map.js`). Eski ülkeye özel ekranlar silindi. Simülasyon tuhaf "manzara notu" yerine gerçek ipucu gösterir.
- Günün turu eklendi: her gün herkese aynı beş ipucu, beş ülke.
- Alan kodu soruları çıplak kod yerine **dükkân tabelası** gösterir (numara uydurma, 1 ile başlar); cevapta kod işaretlenir.
- **Japonya ve Endonezya'ya alan kodu eklendi.** Gerekçe: numara Japonya'da dükkân, araç ve ilan tahtasında, Endonezya'da ruko ve kurum tabelasında çok sık yazar; Japonya'da ilk üç hane ili, Endonezya'da kod şehri verir; ikisinde de elde ondan daha doğrudan bir il ipucu yoktu.
  Rusya için denendi ve aynı gün geri çıkarıldı (kullanıcının eski kararı).
- 46 şema çizimi kaldırıldı; yerlerine HTML levhalar ve on Japon direk levhası.
- Bütün metinler baştan yazıldı; terimler birleştirildi ("alan kodu").
- İlk açılışta inen betik 780 KB'den 245 KB'ye indi (sıkıştırılmış): sınırlar ve yol çizgileri ülke açılınca iner (`js/lazy.js`), bağlantıya dokununca önceden başlar.
- `dist/` depodan çıktı; statik sayfaları `build-pages.cjs` üretir. Eski sürüm GitHub'da `yedek-7-aralik` dalında.

**23 Aralık 2026: içerik ve fotoğraf turu** (kullanıcı: "içerikleri kontrol et ve güncelle, hem estetik hem doğruluk ve eksiklik açısından; özellikle fotoğraflar çok önemli, oyuncunun onu görmesi lazım").
- Fotoğraf 218'den 382'ye çıktı. Hepsi Commons'ta tek tek görüldü; görünüşü zayıf olan Türkiye fotoğrafları (çay, fındık, ayçiçeği, sera) değişti. Vietnam'ın sekiz bölgesi, Güney Asya'nın bütün yazıları ve Japonya'nın 47 ili artık gerçek görüntüyle.
- Konu sayfasında fotoğraf kural ve listenin önüne geçti; telefonda panel yarım açılıyor, kaydırınca tam ekran oluyor.
- **Meksika'ya Yollar eklendi.** Kalkan her kavşakta görünür, eyalet yolunda kısaltma eyaletin adıdır (YUC, JAL, AGS), başka ipucu bu kadar kesin değildir. Direk konusu yine yok.
- **Güney Kore'ye dördüncü konu: yol numarası.** Sarı kutudaki yerel yol numarasının başı ili verir (5 Kuzey Chungcheong, 10 Güney Gyeongsang). Şehir dışında, dükkân tabelasının olmadığı yerde Hangul okumayan oyuncunun elindeki tek kesin ipucu olduğu için sınır aşıldı.
- **Hindistan'a posta kodu.** Yazı, Hintçe kuşağındaki eyaletleri ayıramıyor; PIN'in ilk iki hanesi ayırıyor ve dükkân, banka, postane tabelasında yazıyor. Ayrı konu değil, Eyaletler sayfasında.
- Japonya alan kodları resmî listeye göre tamamlandı (04, 082, 011-016). Rusya'da eski yol numaraları aranabiliyor, çünkü 2013 görüntülerinde hâlâ onlar var.
- Fotoğraf sorularının cevap kümeleri tek tek okundu, on üç kart düzeltildi: fotoğrafın çekildiği ya da metnin saydığı yerler eksikti (pamuk Antalya, sağdan direksiyon Saha ve Buryatya, soya Paraná, yağ palmiyesi Aceh ...).
- Üç ayrı ilin fotoğrafını tek soruda toplayan "kova" kartı bölündü: Trabzon, Bartın, Konya.
- **Levhada okunan yer adları aranabiliyor** (`js/places.js`): Türkiye'nin 922 ilçesi, Endonezya'nın 489 kabupaten ve şehri, Japonya'nın 1751 belediyesi, Brezilya'nın 5569 belediyesi, Rusya, Meksika, Vietnam, Güney Kore ve Hindistan'ın şehirleri.
  Yön levhasında en çok görünen şey şehir adıdır; adın ilini bilmek oyunda doğrudan cevaptır. Yalnız aramada çalışır, soru olmaz, haritada yazmaz: "az ve keskin" bozulmaz.
- Hindistan posta kodu tablosu 164.912 postanelik açık dizinle (npm `india-pincode`) karşılaştırıldı (sapma on binde beş); iki eyalete bölünen aralıklar üçüncü haneyle ayrıldı.
- Rehber sayfalarına (`rehber/*.html`) uygulamadaki fotoğraflar eklendi; künye her birinin altında.

**23 Aralık 2026: ülke sayfaları haritanın üstüne taşındı, gece modu kalktı** (kullanıcı: "anasayfa aşırı güzel olmuş; ama ülkeye girdiğimizde bilgiler çok sıkışık bir köşede kalıyor, haritayı da kaldırmamamız lazım; haritanın üzerinde görebileceğimiz şekilde bir şey mi yapsak; gece modunu da kaldırabiliriz").
- Harita bütün ülke sayfalarında sayfanın tamamını kaplar; solda sabit sütun yok, bilgi haritanın üstünde duran geniş kartta (§4.2). Ana sayfanın görünümüne dokunulmadı; Genel sayfası onun devamı oldu.
- Fotoğraf büyüdü: konu sayfasında görüntüleyici, soruda kartın eni kadar. Fotoğraflar haritada da var: her kartın iğnesi, çevrede dizili (§4.1).
- Haritada bir ile dokununca balonda adı, kodu ve orada görülenler çıkar; düğmesi o fotoğrafı açar.
- Cevap ve "Sonraki soru" haritanın altına, "Tahmin et" de oraya alındı (GeoGuessr'daki yeri).
- Harita bölümünde her bölgenin yanında ne görüldüğü yazar; il kartında önce fotoğraf.
- Gece modu, düğmesi, renkleri ve kaydı silindi. Eski kayıttaki `set.theme` okunmaz, zararı yoktur.
- Yayındaki sitede gerçek fotoğraflarla bakılınca düzeltilenler: fotoğraf okları künye satırına indi (tabeladaki yazıyı kapatıyordu); konu kutusundaki yazı fotoğrafta okunanla aynı oldu; iğneler hiçbir birimin adını kapatmıyor; Rusya'nın P-23 levhası Moskova yerine Pskov'a bağlandı.
- `_headers` içindeki js, css ve assets önbellek süreleri kalktı: yayın yayılırken gelen eski dosya ve 404, tarayıcıda bir gün ile bir hafta arasında kalıyordu (§11).

**Öneriler (karar değil).** Türkiye'nin alan kodu sayfasına gerçek dükkân tabelası; Japonya'da diğer şirketlerin direk levhası; Brezilya'nın merdiven direği için yuvaları görünen bir fotoğraf. Liste: `FOTOGRAF-LISTESI.md`.
