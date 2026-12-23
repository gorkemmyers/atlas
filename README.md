# Atlas

GeoGuessr'da ülkeyi bilip bölgeyi bulamayanlar için Türkçe çalışma sitesi.
Canlı: **https://atlas.gorkemugurguler.workers.dev**

| Ülke | Ne çalışılır |
|---|---|
| **Vietnam** | 8 bölge, alan kodları, il adı kalıpları (63 il) |
| **Güney Asya** | Tabeladaki yazıdan eyalet ve ülke (17 yazı); birbirine benzeyen yazılar; Hindistan posta kodunun ilk haneleri |
| **Rusya** | Federal yol numaraları (haritada çizgi olarak), cumhuriyetlerin ek harfleri, bölgesel görünüm |
| **Türkiye** | Alan kodu, D ve O yolları (haritada çizgi olarak), belediye adı, bölgesel görünüm |
| **Japonya** | Kanji il adları, alan kodu, elektrik direği levhaları |
| **Endonezya** | Alan kodu, sokak levhasındaki yerel yazılar, çatı biçimi ve bitki örtüsü |
| **Brezilya** | Eyalet yolu harfleri, alan kodu, bölgesel görünüm |
| **Meksika** | Alan kodu, yol kalkanındaki eyalet kısaltması, bölgesel görünüm |
| **Güney Kore** | Hangul il ve şehir adları, alan kodu, yerel yol numarası, bölgesel görünüm |

## Bölümler

- **Genel:** ülkenin haritası, konuları ve ülkeyi tanımaya yarayan dört bilgi.
- **Öğren:** harita ve konu sayfaları. Harita sayfanın tamamıdır, bilgi üstünde duran karttadır (kenarındaki kulp kartı gizler). Fotoğraflar haritada yerlerine çizgiyle bağlıdır; dokununca kartta büyür. Bir satırın üstüne gelince ya da dokununca yeri haritada yanar, haritada bir ile dokununca adı, kodu ve orada görülenler çıkar. Arama kutusuna tabelada gördüğün numarayı, yazıyı ya da yer adını olduğu gibi yazabilirsin: `(0274) 512 345`, `+81 45-…`, `SP-310`, `Etimesgut`, `Сызрань`, `浜松`.
- **Pratik:** tabela, levha, yazı ya da fotoğraf görürsün, haritada yerine dokunursun. Bilemediğin sorular sık, bildiklerin seyrek gelir (aralıklı tekrar).
- **Simülasyon:** bir ipucu, bir iğne, mesafeye göre puan. 5 ya da 10 tur; Kolay, Orta, Zor.
- **İlerleme:** haritada neyi öğrendiğin, en zayıf yerlerin, tek dokunuşla onlara dönmek.
- **Günün turu:** her gün herkese aynı beş ipucu, beş ayrı ülkeden. Sonucu paylaşabilirsin.

Klavye: `1`–`4` şık, `Enter` ya da `→` sonraki, `H` ipucu, `/` ara; konu sayfasında `←` `→` fotoğraf; harita odaktayken `+` `-` ok tuşları ve `0`.

İlerleme yalnızca tarayıcında durur (`localStorage`, `vietatlas.v1`). Ana sayfanın altındaki yedek bölümünden kopyalayıp başka cihaza yapıştırabilirsin.

## Çalıştırmak

`index.html` dosyasını tarayıcıda aç; sunucu gerekmez. Yalnız fotoğraflar internetten (Wikimedia Commons) gelir.
Tek dosyalık çevrimdışı sürüm: `python3 tools/bundle.py` → `dist/vietnam-atlas.html`.

## Yayınlamak

`main` dalına gönderilen sürüm Cloudflare'da kendiliğinden yayına girer. **css ya da js değiştiyse önce `node tools/build-pages.cjs` çalıştır:** dosya adreslerine sürüm damgası koyar, statik sayfaları ve site haritasını yeniler.
Alan adı ve reklam için `REKLAM-REHBERI.md`.

23 Aralık 2026'dan önceki tasarım `yedek-7-aralik` dalında duruyor:

```
git checkout main
git revert --no-edit c3675f1..HEAD     # eski görünüme dönmek için
git push
```

## Dosyalar

- `KURALLAR.md`: çalışma kuralları, paket şeması, tasarım dili, karar günlüğü. Bir şey değiştirmeden önce oku. `GEMINI.md` ve `AGENTS.md` özetidir.
- `js/packs/<ülke>.js`: ülke verisi. `js/country-engine.js`: hepsinin ortak motoru.
- `js/places.js`: levhada okunan ilçe ve şehir adlarını arama; listeler `js/places-<ülke>.js`.
- `js/play.js`: Pratik, Simülasyon, İlerleme. `js/guide.js`: konu sayfası iskeleti. `js/map.js`: harita.
- `css/style.css`: bütün görünüm; renk ve ölçü değişkenleri başında.
- `tools/`: denetleyiciler ve üreticiler. Tam liste KURALLAR.md §11'de.

## Kaynaklar

- **Sınırlar ve kabartma:** Natural Earth (kamu malı), sadeleştirildi. Vietnam'ın eski 63 ili: Free-GIS-Data (nguyenduy1133).
- **Yol çizgileri:** © OpenStreetMap katkıcıları, ODbL. Rusya 26 federal yol, Türkiye 18 yol; 1–3 km toleransla sadeleştirildi.
- **Alan kodları:** Vikipedi'nin ülke listeleri (Vietnam, Türkiye, Japonya, Endonezya, Brezilya, Meksika, Güney Kore); Japonya için ayrıca İçişleri Bakanlığı (soumu.go.jp), Endonezya için detikINET listesi.
- **Rusya harfleri:** Vikipedi, Kiril alfabeleri. **Yol levhaları:** GOST R 52290-2004 (Commons'taki çizimler).
- **Japon direk levhaları:** topluluk rehberleri (wikiwiki.jp/geoguessr, sloor.hatenablog.com, note.com yazarları, mititt.jp). Çizimler Atlas'ın, oran ve renk yaklaşık.
- **Bitki ve arazi:** Vikipedi, Embrapa, FAO, Arizona-Sonora Desert Museum.
- **Posta kodları:** Vikipedi (Hindistan PIN, Endonezya kodepos); Hindistan tablosu 165 bin postanelik açık dizinle (npm `india-pincode`) karşılaştırıldı.
- **İlçe ve şehir adları (arama):** Türkiye'nin 973 ilçesi; Endonezya İçişleri Bakanlığı kod listesi (Kepmendagri 300.2.2-2138/2025); Vietnam'ın 2025 öncesi ilçeleri; Japonya, Rusya, Brezilya, Meksika ve Hindistan için Wikidata (CC0) ve aynı postane dizini. Üreten: `tools/build-places.cjs`.
- **Yol numaraları:** Güney Kore yerel yolları ve Meksika federal yolları Vikipedi'den, Meksika eyalet kısaltmaları OpenStreetMap wiki'den; Rusya'nın eski numaraları BFM.ru.
- **Fotoğraflar:** Wikimedia Commons, 382 kayıt; yazar ve lisans her fotoğrafın altında ve Kaynaklar sayfasında.
- **Yazı tipleri:** Overpass, Source Serif 4, Noto; SIL Open Font License 1.1.

Dünya değişir: Vietnam 2025'te 63 ili 34'e indirdi (Atlas 63'te kalır, görüntüler ve tabelalar eski düzende), Endonezya 38 ile çıktı (haritada 33), Gwangju ile Güney Jeolla 2026'da birleşti. İlgili ülke sayfasında not olarak yazar.
