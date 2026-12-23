# AGENTS.md — Atlas

Bu depo **Atlas**: GeoGuessr'da ülkeyi bilip bölgeyi bulamayanlar için Türkçe çalışma sitesi (vanilla JS, derleme yok, sunucu yok).
Canlı: https://atlas.gorkemugurguler.workers.dev (GitHub `main` gönderilince Cloudflare yayınlar).

**Çalışmadan önce `KURALLAR.md` dosyasını baştan sona oku.** Çelişirse o geçerlidir. `GEMINI.md` aynı kuralların Antigravity için özetidir.

Özet:

- Ülke başına en çok 3 konu (Türkiye ve Güney Kore 4). Konu üç sorudan geçer: ekranda görünür mü, bölgeyi daraltır mı, başka ipucu zaten çözüyor mu.
- Kullanıcı kararları, geri alma: Rusya'da şehir kodu yok; Brezilya'da yol çizgisi yok; Meksika'da direk konusu yok; plaka hiçbir yerde yok; Vietnam 63 il; Güney Asya'da yazının adı sorulmaz.
- **Tek çatı:** her harita `MapView`, her konu sayfası `Guide.open`, her soru `js/play.js`. Ortak bileşenin ikinci sürümünü yazma.
- Ülke içeriği `js/packs/<ülke>.js` içinde veridir; motor `js/country-engine.js` ortaktır. Ülkeye özel `if` yok.
- **Önce fotoğraf.** Her konuda ipucunun gerçek görüntüsü listenin üstünde durur. Fotoğrafın çekildiği yer sorunun cevap kümesinde olmalı.
- **Uydurma yok.** Fotoğraf yalnız Wikimedia Commons; yazar ve lisans satırı kaldırılmaz. Belgelenmemiş levha düzeni çizilmez.
- Metin kısa ve açık. Ekranda ok, orta nokta, uzun çizgi, ünlem ve boş laf yok.
- `vietatlas.v1`, SRS anahtarları, birim kimlikleri ve adresler değişmez. Geometri dosyalarını `grep`/`cat` ile açma.
- Bitirmeden önce: `node tools/verify-packs.cjs`, `node tools/test-play.cjs`, `python3 tools/qa_contract.py`; masaüstü, 390 px ve koyu tema ekran görüntüsü; **en son `node tools/build-pages.cjs`** (css/js sürüm damgası).
