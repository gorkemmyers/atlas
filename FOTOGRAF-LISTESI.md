# Fotoğraf avı listesi

Aranan her fotoğraf için kural aynı (KURALLAR.md §9): yalnız Wikimedia Commons; CC0, kamu malı, CC BY, CC BY-SA; yazar ve lisans API'den aynen; fotoğraf gerçekten görülür, alt yazı yalnız görüneni söyler; çekildiği yer sorunun cevap kümesinde olur. Bulunamazsa kart eklenmez.

Kayıt: `js/photos.js` → `add('mx-ornek-1', 'Commons dosya adı.jpg', 'yazar', 'CC BY-SA 4.0', 'alt yazı')`, küme `S['mx-ornek1'] = ['mx-ornek-1']`; pakette `visuals` kartı `set: 'mx-ornek1'`.
Yazısı küçükse `view('mx-ornek-1', [genişlik, yükseklik], crop, marks)`. Sonra `node tools/verify-photos.mjs`, `node tools/verify-packs.cjs`, `python3 tools/fetch_photos.py --dry-run`.

## Eksikler, öncelik sırasıyla

| Ülke | Aranan | Commons'ta denenecek aramalar | Fotoğrafta mutlaka |
|---|---|---|---|
| Türkiye, Alan kodu | Üstünde `0 (222)` gibi sabit numara okunan dükkân tabelası | `Shop signs in Turkey`, `Storefronts in Turkey`, `lokanta tabela`, `eczane tabela`, `kasap tabela` | Kod okunmalı, şehir belli olmalı; cep (05…) ya da 444 yetmez. Bu konuda hiç gerçek fotoğraf yok |
| Türkiye, Yollar | D-750, D-300, O-4, O-21 yazan yön levhaları | `Road signs in Turkey`, `D 750 karayolu levha`, `Otoyol 4 levha` | Numara ve şehir adları |
| Brezilya, Görünüm | Yuvaları görünen merdiven direk; Rio'nun ince uçlu direği | `poste de concreto duplo T`, `poste de luz Fortaleza`, `poste Rio de Janeiro rua` | Direğin alt yarısı (merdiven), tepesi (Rio) |
| Japonya, Direk levhası | Tohoku dışındaki 9 şirketin levhası, yakın çekim | `電柱 札`, `電柱 東京電力`, `電柱 関西電力`, `Utility poles in <il>` | Levhanın yazı yönü ve şirket adı okunmalı. 484 dosya tarandı, yalnız Tohoku bulundu |
| Japonya, Alan kodu | `011-`, `075-`, `092-`, `098-` kodlu dükkân tabelası | `看板 電話`, `Shop signs in Sapporo`, `Shop signs in Fukuoka` | Kod ve şehir |
| Brezilya, Alan kodu | `(71)`, `(85)`, `(31)` kodlu tabela | `Shop signs in Brazil`, `fachada loja Salvador`, `placa oficina` | Kod ve şehir |
| Vietnam, Alan kodları | Yeni kodla `ĐT: 02xx` olan dükkân tabelası | `biển hiệu Đà Nẵng`, `biển hiệu Cần Thơ`, `Vietnamese shop signs` | Kod okunmalı; yalnız cep numarası (09…) olmamalı |
| Güney Kore, Alan kodu | `051-`, `063-`, `064-` kodlu dükkân tabelası | `Shop signs in South Korea`, `식당 간판` | Kod ve şehir. Şu an yalnız 033 (Wonju) var |
| Meksika, Görünüm | Çam ve meşe kaplı sıradağ (Durango, Chihuahua) | `Sierra Madre Occidental forest road` | Yoldan görünüm |
| Türkiye, Belediye adı | Bursa, Kocaeli, Sakarya, Antalya, Adana, Gaziantep | `rögar kapağı BUSKİ`, `ASAT rögar`, `GASKİ rögar` | Ad okunmalı |

## Bulunanlar (Aralık 2026)

Güney Asya'nın bütün yazıları, Vietnam'ın sekiz bölgesi, Japonya'nın 47 ili (levhada kanji adıyla), Rusya'da numarası okunan yön levhaları, on üç Rus cumhuriyetinin iki dilli levhası, Meksika'da kodlu tabelalar ve yol kalkanları, Güney Kore'de yerel yol levhası.

## Commons'ta arama

Tarayıcıda commons.wikimedia.org açıkken aynı kaynaktan:

```
/w/api.php?format=json&origin=*&action=query&generator=search&gsrsearch=<arama>&gsrnamespace=6&prop=imageinfo&iiprop=extmetadata|size|url&iiurlwidth=240&iiextmetadatafilter=Artist|LicenseShortName|ImageDescription
```

Sonuçları küçük resim olarak yan yana dizip gözden geçir, seçtiklerini 900 px'te aç, sonra kayda ekle.
