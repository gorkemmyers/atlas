# Atlas — yapay zekâ ajanı kuralları (GEMINI.md)

Atlas, GeoGuessr'da ülkeyi bilip bölgeyi bulamayanlar için Türkçe bir çalışma sitesidir (vanilla JS, derleme yok, sunucu yok). Sahibi Görkem Türkçe konuşur; arayüz Türkçe.

**Değişiklik yapmadan önce `KURALLAR.md` dosyasını baştan sona oku.** Bu dosya özetidir; çelişirse `KURALLAR.md` geçerlidir. Orada olmayan bir durumda §14'e göre karar ver, kararı tarihiyle §15'e yaz.

## Kullanıcının şikâyet ettiği hatalar

1. **Her ülkeye aynı şablon.** Ülke başına en çok 3 konu (Türkiye ve Güney Kore 4). Yeni konu şu üç soruya "evet, evet, hayır" demeli: GeoGuessr'da ekranda görünür mü, bölgeyi daraltır mı, başka ipucu zaten çözüyor mu.
2. **Ekranlar arası tutarsızlık.** Her harita `MapView` (tek ayar düğmesi kendiliğinden gelir), her konu sayfası `Guide.open`, her soru `js/play.js`. Bir ülkeye özel ekran, düğme ya da `if` yazma.
3. **Uydurma bilgi ve görsel.** Doğrulayamadığını yazma, alanı boş bırak. Belgelenmemiş levhayı tahminle çizme.
4. **Alt yazı fotoğrafla uyuşmuyor.** Fotoğrafı gerçekten gör, sonra yaz. Yalnız Wikimedia Commons, yazar ve lisans API'den aynen. Fotoğrafın çekildiği yer sorunun cevap kümesinde (`ids`) olmalı.
   Fotoğraf kullanıcı için en önemli şey: her konuda gerçek görüntü listenin üstünde durur.
5. **Anlaşılmaz ya da boş metin.** Kısa cümle. "Önemli bir ipucudur" gibi hiçbir şey söylemeyen satırı sil. Ok, orta nokta, uzun çizgi, ünlem yok.
6. **Test etmeden "bitti" demek.**
7. **Göz yoran tasarım.** Nokta doku, sert siyah çizgi, çerçeve içinde çerçeve istemiyor; gölgeli kart yığını ve degrade de istemiyor. Tasarım dili KURALLAR.md §4.3'te.

## Geri alınmayacak kullanıcı kararları

Rusya'da şehir kodu yok. Brezilya'da yol çizgisi yok. Meksika'da direk konusu yok. Plaka hiçbir ülkede yok. Vietnam 63 il kalır. Güney Asya'da yazının adı sorulmaz, yeri sorulur.

## Dokunma

localStorage anahtarı `vietatlas.v1`, SRS anahtarları, birim kimlikleri, sayfa adresleri, fotoğraf ve OpenStreetMap atıf satırları. Geometri dosyalarını (`js/geo*.js`) `grep`/`cat` ile açma; tek satırlık dev JSON'dur.

## Bitirmeden önce

```
node tools/verify-packs.cjs            # paket şeması, kimlikler, üslup: HATA olmamalı
node tools/test-play.cjs               # her soru ve ipucu üretilir
node tools/verify-data.cjs ; node tools/verify-names.cjs ; node tools/verify-scripts.cjs ; node tools/test-geom.cjs
node tools/route-regions.cjs ; node tools/route-regions.cjs turkiye     # yola dokunduysan
python3 tools/qa_contract.py           # her ülke × her bölüm × 2 ekran boyu
python3 tools/shot.py 390x844 /tmp/a.png "#mexico-yerel"                # gözle bak; 1440x790, 1024x768, 390, 320, 740x360
node tools/verify-photos.mjs           # fotoğraf eklediysen (internet ister)
node tools/build-pages.cjs             # EN SON: statik sayfalar + css/js sürüm damgası. Çalıştırmazsan kullanıcı eski sürümü görür
```

Yayın: `git push origin main` (Cloudflare kendiliğinden yayınlar). Eski tasarım `yedek-7-aralik` dalında.

## Raporun

Türkçe ve kısa: ne değişti, hangi testleri gerçekten çalıştırdın, neyi doğrulayamadın. Kararları KURALLAR.md §15'e ekle.
