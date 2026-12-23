/* pages-data.js — Hakkımızda, Gizlilik, Kullanım koşulları, İletişim ve Kaynaklar metinleri (tek kaynak).
   Uygulama içinde js/view-pages.js, arama motorları için duran .html dosyalarında tools/build-pages.cjs aynı metni basar.
   HTML kısaltmaları: <a data-page="gizlilik">…</a> site içi sayfa · <a data-mail></a> iletişim adresi (yalnız js/site-config.js'te yazar) */
(function (g) {
  'use strict';
  function a(url, t) { return '<a href="' + url + '" target="_blank" rel="noopener noreferrer">' + t + '</a>'; }
  function ul(rows) { return '<ul>' + rows.map(function (r) { return '<li>' + r + '</li>'; }).join('') + '</ul>'; }
  function p(t) { return '<p>' + t + '</p>'; }

  g.PAGES = {
    hakkimizda: {
      title: 'Hakkımızda', nav: 'Hakkımızda',
      desc: 'Atlas, GeoGuessr’da ülkeyi bilip bölgeyi bulamayanlar için ücretsiz bir Türkçe çalışma sitesi.',
      lead: 'Atlas, GeoGuessr’da ülkeyi bilip bölgeyi bulamayanlar için hazırlanmış ücretsiz bir Türkçe çalışma sitesi.',
      sections: [
        { h: 'Ne var, ne yok', html: p('Her ülkede yalnızca sokak görüntüsünde gerçekten karşına çıkan ve yeri daraltan konular var: alan kodu, yol numarası, posta kodu, tabeladaki yazı ve il adı, elektrik direği, bitki ve arazi. Ülke başına en çok dört konu.') + p('Bayrak, plaka ya da nüfus gibi oyunda işine yaramayacak bilgiler yok; plakalar görüntülerde zaten bulanık.') },
        { h: 'Nasıl çalışılır', html: p('Konu sayfasında bir satıra dokununca yeri haritada yanar. Pratik’te bilemediğin sorular sık, bildiklerin seyrek gelir. Simülasyon’da bir ipucu görür, haritaya iğne bırakırsın. Günün turu her gün herkese aynı beş ipucunu verir.') },
        { h: 'Bilgiler nereden geliyor', html: p('Alan kodları ve yol numaraları resmî listelerden ve Vikipedi’den, sınırlar Natural Earth’ten alındı. Emin olamadığımız şeyi yazmıyoruz. Fotoğraflar Wikimedia Commons’tan; her birinin altında yazarı ve lisansı durur. Listenin tamamı <a data-page="kaynaklar">Kaynaklar</a> sayfasında.') },
        { h: 'GeoGuessr ile ilişkisi', html: p('Atlas bağımsız bir çalışmadır. GeoGuessr AB ile bağlantısı ya da ortaklığı yoktur.') },
        { h: 'Hata mı gördün?', html: p('Yanlış bir kod, eksik bir kaynak ya da bozuk bir ekran görürsen <a data-page="iletisim">yaz</a>, düzeltelim.') }
      ]
    },

    gizlilik: {
      title: 'Gizlilik ve çerezler', nav: 'Gizlilik ve çerezler',
      desc: 'Atlas üyelik istemez; çalışma kayıtların tarayıcında kalır. Çerezler, reklamlar ve hakların.',
      lead: 'Üyelik yok. Çalışma kayıtların kendi tarayıcında durur, bize gelmez. Şu anda sitede reklam ve reklam çerezi de yok.',
      sections: [
        { h: 'Tarayıcında saklananlar', html: p('Soru geçmişin, simülasyon ve günün turu sonuçların, tema ve harita ayarların tarayıcının yerel depolama alanında <code>vietatlas.v1</code> adıyla durur. Hiçbir sunucuya gönderilmez. Ana sayfanın altındaki yedek bölümünden kopyalayabilir ya da silebilirsin.') },
        { h: 'Bağlandığın servisler', html: ul(['<b>Cloudflare</b> siteyi barındırır; güvenlik ve dağıtım için IP adresi ve tarayıcı bilgisi gibi olağan erişim kayıtlarını işler.', '<b>Wikimedia Commons</b> fotoğrafları gönderir. Bir fotoğraf açıldığında tarayıcın görseli doğrudan Wikimedia’dan ister.', 'Yazı tipleri ve haritalar sitenin kendisinden yüklenir.']) },
        { h: 'Reklamlar ve çerezler', html: p('Siteyi ücretsiz tutmak için ileride Google AdSense reklamları gösterilebilir. O zaman Google’ın da aralarında bulunduğu üçüncü taraf satıcılar, bu siteye ve başka sitelere önceki ziyaretlerine dayanarak reklam göstermek için çerez kullanır.') +
          ul(['Kişiselleştirilmiş reklamları ' + a('https://adssettings.google.com/', 'Google Reklam Ayarları') + '’ndan kapatabilirsin.', 'Diğer satıcıların çerezleri için ' + a('https://www.aboutads.info/choices/', 'aboutads.info') + ' adresini kullanabilirsin.', 'Google’ın verileri nasıl kullandığı ' + a('https://policies.google.com/technologies/partner-sites', 'Google’ın iş ortağı siteler sayfasında') + ' yazar.']) +
          p('Avrupa Ekonomik Alanı, Birleşik Krallık ve İsviçre’den gelenlere reklamdan önce onay penceresi gösterilir. Seçimini sayfanın altındaki Çerez tercihleri bağlantısından değiştirebilirsin.') },
        { h: 'Hakların (KVKK ve GDPR)', html: p('6698 sayılı Kişisel Verilerin Korunması Kanunu’nun 11. maddesi ve GDPR uyarınca verilerinin işlenip işlenmediğini öğrenme, düzeltilmesini ya da silinmesini isteme ve itiraz etme hakkın var. Site ad, parola ya da profil bilgisi toplamaz. Yazdığın e-postalar yalnızca sana cevap vermek için kullanılır.') },
        { h: 'Veri sorumlusu', html: p('Siteyi Atlas işletir. Gizlilikle ilgili her konuda <a data-mail></a> adresine yazabilirsin.') },
        { h: 'Çocuklar ve değişiklikler', html: p('Site 13 yaşından küçüklerden bilerek veri toplamaz. Bu metin değişirse yenisi tarihiyle birlikte bu sayfada durur.') }
      ]
    },

    'kullanim-kosullari': {
      title: 'Kullanım koşulları', nav: 'Kullanım koşulları',
      desc: 'Atlas’ı kullanma koşulları, GeoGuessr markası, haritalar ve lisanslar hakkında bilgi.',
      lead: 'Siteyi kullanarak aşağıdakileri kabul etmiş olursun.',
      sections: [
        { h: 'Hizmet', html: p('Atlas ücretsiz bir çalışma sitesidir. İçerik özenle hazırlanır ama olduğu gibi sunulur; hatasız ya da kesintisiz olacağına söz veremeyiz.') },
        { h: 'GeoGuessr', html: p('GeoGuessr, GeoGuessr AB’nin markasıdır. Atlas bağımsızdır; GeoGuessr AB tarafından desteklenmez, onaylanmaz ve onunla bağlantısı yoktur.') },
        { h: 'Haritalar', html: p('Haritalar Natural Earth ve OpenStreetMap verisinden sadeleştirildi ve yalnızca bölge tanıma çalışması içindir. Resmî sınır, kadastro ya da yol tarifi kaynağı değildir; siyasi bir görüş bildirmez.') },
        { h: 'Metin, kod ve fotoğraflar', html: p('Sitenin metinleri ve yazılımı Atlas’a aittir; izinsiz toplu kopyalanamaz. Fotoğraflar kendi yazarlarınındır ve Creative Commons lisanslarıyla kullanılır. Yol çizgileri © OpenStreetMap katkıcıları (ODbL). Ayrıntı <a data-page="kaynaklar">Kaynaklar</a> sayfasında.') },
        { h: 'Yapılmaması gerekenler', html: p('Siteye otomatik istek yağdırma, reklamlara geçersiz tıklama üretme ve içeriği toplu indirip başka yerde yayımlama.') },
        { h: 'Telif bildirimi', html: p('Hakkını ihlal ettiğini düşündüğün bir içerik varsa sayfa adresiyle birlikte <a data-mail></a> adresine yaz; inceleyip düzeltir ya da kaldırırız.') }
      ]
    },

    iletisim: {
      title: 'İletişim', nav: 'İletişim',
      desc: 'Atlas’a hata bildirimi, öneri, telif ve gizlilik konularında yaz.',
      lead: 'Tek adres var, her konu için oraya yazabilirsin.',
      sections: [
        { h: 'E-posta', html: '<p class="mail-line"><a data-mail></a></p>' },
        { h: 'Yazarken', html: ul(['<b>Hata bildiriyorsan</b> hangi ülke ve sayfa olduğunu, biliyorsan doğrusunun kaynağını ekle.', '<b>Fotoğraf ya da telif için</b> sayfanın adresi ve fotoğrafın adı yeter.', '<b>Gizlilik için</b> neyin silinmesini ya da açıklanmasını istediğini yaz.']) }
      ]
    },

    kaynaklar: {
      title: 'Kaynaklar', nav: 'Kaynaklar',
      desc: 'Atlas’taki haritaların, bilgilerin, yazı tiplerinin ve Wikimedia Commons fotoğraflarının kaynakları ve lisansları.',
      lead: 'Haritalar, bilgiler, yazı tipleri ve fotoğraflar nereden geliyor.',
      photos: true,
      sections: [
        { h: 'Haritalar', html: ul([
          'Ülke ve bölge sınırları ile kabartma zemin: ' + a('https://www.naturalearthdata.com/', 'Natural Earth') + ', kamu malı. Sınırlar sadeleştirildi.',
          'Vietnam’ın eski 63 ili: Free-GIS-Data (nguyenduy1133), 2025 öncesi sınırlar.',
          'Rusya ve Türkiye’deki yol çizgileri: ' + a('https://www.openstreetmap.org/copyright', '© OpenStreetMap katkıcıları') + ', ' + a('https://opendatacommons.org/licenses/odbl/', 'ODbL') + '. Sadeleştirildi.']) },
        { h: 'Bilgiler', html: ul([
          'Alan kodları: Vikipedi’nin ülke listeleri (' + a('https://en.wikipedia.org/wiki/Telephone_numbers_in_Vietnam', 'Vietnam') + ', ' + a('https://en.wikipedia.org/wiki/List_of_dialing_codes_in_Japan', 'Japonya') + ', ' + a('https://en.wikipedia.org/wiki/Telephone_numbers_in_Indonesia', 'Endonezya') + ', ' + a('https://en.wikipedia.org/wiki/Telephone_numbers_in_South_Korea', 'Güney Kore') + '), ' + a('https://www.soumu.go.jp/main_sosiki/joho_tsusin/top/tel_number/shigai_list.html', 'Japonya İçişleri Bakanlığı’nın kod listesi') + ', ' + a('https://inet.detik.com/telecommunication/d-7070855/daftar-kode-telepon-34-provinsi-di-indonesia-jangan-bingung-lagi/amp', 'detikINET’in Endonezya listesi') + ' ve ' + a('https://skipcall.io/es/blog/ladas-de-mexico', 'SkipCall’un Meksika listesi') + '.',
          'Posta kodlarının ilk haneleri: Vikipedi, ' + a('https://en.wikipedia.org/wiki/Postal_Index_Number', 'Hindistan') + ' ve ' + a('https://en.wikipedia.org/wiki/Postal_codes_in_Indonesia', 'Endonezya') + '. Hindistan tablosu ' + a('https://www.npmjs.com/package/india-pincode', '165 bin postanelik açık bir dizinle') + ' karşılaştırıldı.',
          'Aramadaki ilçe ve şehir adları: Türkiye’nin 973 ilçesi, Endonezya İçişleri Bakanlığı’nın kod listesi (2025), Vietnam’ın 2025 öncesi ilçeleri; Japonya, Rusya, Brezilya, Meksika ve Hindistan için ' + a('https://www.wikidata.org/', 'Wikidata') + ' (CC0).',
          'Yol numaraları: Vikipedi, ' + a('https://en.wikipedia.org/wiki/Local_highways_of_South_Korea', 'Güney Kore’nin yerel yolları') + ' ve ' + a('https://en.wikipedia.org/wiki/Highway_system_of_Mexico', 'Meksika’nın federal yolları') + '; eyalet kısaltmaları ' + a('https://wiki.openstreetmap.org/wiki/Mexico/National_Road_Network', 'OpenStreetMap wiki') + '; Rusya’da eski ve yeni numaralar ' + a('https://www.bfm.ru/news/373849', 'BFM.ru') + '.',
          'Rusya’daki cumhuriyetlerin harfleri: ' + a('https://en.wikipedia.org/wiki/Cyrillic_alphabets', 'Vikipedi, Kiril alfabeleri') + '.',
          'Japonya’nın elektrik direği levhaları: Japonca GeoGuessr topluluk rehberleri (wikiwiki.jp/geoguessr, sloor.hatenablog.com). Çizimler Atlas’ındır; oran ve renk yaklaşıktır.',
          'Türkiye’nin su idareleri: ' + a('https://www.crwflags.com/fotw/flags/tr-metm.html', 'büyükşehir kurumları listesi') + ' ve Sayıştay raporları.',
          'Rusya’da direksiyonu sağda arabaların oranı: ' + a('https://www.autonews.ru/news/6b081717a42946ff8254325c', 'Avtostat, 2026') + '.',
          'Bitki ve arazi bilgileri: Vikipedi ile Embrapa, FAO ve Arizona-Sonora Desert Museum gibi kurum sayfaları.']) },
        { h: 'Yazı tipleri', html: p('Overpass (Red Hat), Source Serif 4 (Adobe) ve Noto (Google); üçü de SIL Open Font License 1.1 ile. Siteye gerekli harflere indirgenerek kondu.') },
        { h: 'Düzeltme', html: p('Eksik ya da yanlış bir atıf görürsen <a data-mail></a> adresine yaz.') }
      ]
    }
  };
  g.PAGES_ORDER = ['hakkimizda', 'gizlilik', 'kullanim-kosullari', 'kaynaklar', 'iletisim'];
  g.PAGES_NOTE = 'Atlas bağımsız bir çalışma sitesidir; GeoGuessr AB ile bağlantısı yoktur.';
})(typeof window !== 'undefined' ? window : globalThis);
