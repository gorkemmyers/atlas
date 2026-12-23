# Fotoğraf avı listesi

Aranan her fotoğraf için kural aynı (KURALLAR.md §9): yalnız Wikimedia Commons; CC0, kamu malı, CC BY, CC BY-SA; yazar ve lisans API'den aynen; fotoğraf gerçekten görülür, alt yazı yalnız görüneni söyler. Bulunamazsa kart eklenmez.

Kayıt: `js/photos.js` → `add('mx-ornek-1', 'Commons dosya adı.jpg', 'yazar', 'CC BY-SA 4.0', 'alt yazı')`, küme `S['mx-ornek1'] = ['mx-ornek-1']`; pakette `visuals` kartı `set: 'mx-ornek1'`.
Yazısı küçükse `view('mx-ornek-1', [genişlik, yükseklik], crop, marks)`. Sonra `node tools/verify-photos.mjs`, `node tools/verify-packs.cjs`, `python3 tools/fetch_photos.py --dry-run`.

## Eksikler, öncelik sırasıyla

| Ülke | Aranan | Commons'ta denenecek aramalar | Fotoğrafta mutlaka |
|---|---|---|---|
| Japonya, Direk levhası | Tohoku dışındaki 9 şirketin levhası, yakın çekim | `電柱 札`, `電柱 東京電力`, `電柱 関西電力`, `Utility poles in <il>` | Levhanın yazı yönü ve şirket adı okunmalı. 484 dosya tarandı, yalnız Tohoku bulundu |
| Güney Asya, Alfabeler | Sinhala, Urduca, Tibet, Birman, Ol Chiki, Meetei Mayek tabelaları | `Sinhala signboard`, `Urdu sign Pakistan`, `Dzongkha sign`, `Burmese signboard`, `Ol Chiki sign`, `Meitei Mayek sign Imphal` | Yazı 960 px'te okunmalı; çekildiği yer belli olmalı |
| Vietnam, Alan kodları | Başında `ĐT: 02xx` olan dükkân tabelası | `biển hiệu Đà Nẵng`, `biển hiệu Cần Thơ`, `Vietnamese shop signs` | Kod okunmalı; kişinin cep numarası (09…) olmamalı |
| Vietnam, İl adları | Mavi yön levhası, il sınırı levhası | `Biển chỉ dẫn quốc lộ`, `Road signs in Vietnam` | İl adı ek işaretleriyle |
| Brezilya, Görünüm | Rio'nun ince uçlu direği | `utility pole Rio de Janeiro`, `poste Rio de Janeiro rua` | Direğin tepesi |
| Meksika, Görünüm | Çam ve meşe kaplı sıradağ (Durango, Chihuahua) | `Sierra Madre Occidental forest road` | Yoldan görünüm |
| Güney Kore, Alan kodu | `063-`, `055-` gibi kodlu dükkân tabelası | `Shop signs in South Korea`, `식당 간판` | Kod ve şehir |
| Rusya, Yollar | Üstünde М-, Р-, А- numarası okunan gerçek yön levhası | `Автодорога М-7 указатель`, `Road signs in Russia direction` | Numara; şu an kartta GOST çizimi var |
| Türkiye, Belediye adı | Bursa, Konya, Sakarya, Kocaeli, Çanakkale için ikinci fotoğraf | `rögar kapağı BUSKİ`, `KOSKİ rögar`, `İSU rögar kapağı` | Ad okunmalı |
| Endonezya, Alan kodu | `Telp. (0274)` gibi kodlu tabela | `Shop signs in Indonesia`, `papan nama toko Yogyakarta` | Kod ve şehir |

## Commons'ta arama

Tarayıcıda commons.wikimedia.org açıkken aynı kaynaktan:

```
/w/api.php?format=json&origin=*&action=query&generator=search&gsrsearch=<arama>&gsrnamespace=6&prop=imageinfo&iiprop=extmetadata|size|url&iiurlwidth=240&iiextmetadatafilter=Artist|LicenseShortName|ImageDescription
```

Sonuçları küçük resim olarak yan yana dizip gözden geçir, seçtiklerini 900 px'te aç, sonra kayda ekle.
