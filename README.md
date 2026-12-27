# ori — Startup Website

ori için hazırlanmış, dört dilli (Türkçe, İngilizce, Rusça, Arapça), responsive ve GitHub Pages uyumlu statik startup web sitesi.

## Dosyalar

- `index.html` — sayfa yapısı ve içerik
- `styles.css` — koyu/premium tasarım ve responsive düzen
- `script.js` — ana sayfanın metinleri ve e-posta ile iletişim formu
- `menu.js` — üst menü ve sektör listesi
- `dil.js`, `dil.css`, `dil/` — dil seçimi, sağdan sola düzen, Rusça ve Arapça sözlükler
- `reklam.html`: Google Haritalar kaydı, Google reklamları, kurumsal mail ve reklam videosu
- `projeler.html`, `projeler.js`: yapılan işler. Yeni iş `projeler.js` içindeki `PROJELER` listesine eklenir, alanların açıklaması dosyanın başındadır. Müşterinin izni olmadan işini eklemeyin
- `sayfa.js`, `sayfa.css`: bu iki sayfanın ortak kodu ve görünümü
- `demolar.html`, `demolar.css`, `demolar.js`: on iki sektör demosunun vitrini
- `demo/`: her sektörün kendi sayfası (`restoran`, `guzellik`, `perakende`, `klinik`, `emlak`, `turizm`, `kimya`, `uretim`, `oto`, `spor`, `dugun`, `kurs`); ortak altyapı `ortak.js` ve `ortak.css` içinde. Bu dosyalar değişince HTML içindeki `?v=` numarasını artırın
- `gorseller/` — demolardaki fotoğraf, video ve sesler; kaynaklar ve lisans `gorseller/KAYNAKLAR.md` içinde

## GitHub Pages üzerinde yayınlama

1. GitHub'da yeni bir repository oluşturun (ör. `ori-website`).
2. Bu klasördeki dosyaların tamamını repository'nin ana dizinine yükleyin.
3. Repository içinde **Settings → Pages** bölümüne gidin.
4. **Build and deployment** altında `Deploy from a branch` seçin.
5. Branch olarak `main`, klasör olarak `/ (root)` seçip **Save**'e basın.
6. Birkaç dakika sonra GitHub Pages adresiniz yayınlanır.

## Yayına almadan önce düzenleyin

İletişim adresi `info@ori.software`. Gelen mailler Name.com yönlendirmesiyle iletilir. Adresi değiştirmek için `index.html`, `menu.js`, `script.js`, `dil/site.ru.js` ve `dil/site.ar.js` içinde aratıp hepsini güncelleyin, `?v=` sayılarını da artırın.

İletişim formu bir backend kullanmaz; ziyaretçinin varsayılan e-posta uygulamasında doldurulmuş bir e-posta taslağı açar. E-posta uygulaması olmayanlar "Mesajı kopyala" butonunu kullanabilir. Gerçek sunucu taraflı form gönderimi için Formspree, Netlify Forms veya kendi API'niz entegre edilebilir.

Google Fonts bağlantısı internet bağlantısı gerektirir; fontlar yüklenemezse sistem fontları kullanılır.

## Dil desteği (TR / EN / RU / AR)

Türkçe ve İngilizce sayfaların kendi kodunda yan yana durur:

- Ana sayfada Türkçesi `index.html` içinde, İngilizcesi `script.js` içindeki `EN` sözlüğünde
- Reklam ve Projelerimiz sayfalarında İngilizcesi aynı etiketin `data-en` özelliğinde
- Demo listesinde ve demolarda aynı satırda: `L('Sepete ekle', 'Add to basket')`

Rusça ve Arapça `dil/` klasöründedir: `dil/site.ru.js` ana sayfa, demo listesi, Reklam ve Projelerimiz sayfalarının, `dil/ortak.ru.js` bütün demolarda ortak metinlerin, `dil/oto.ru.js` gibi dosyalar tek bir demonun Rusçasıdır (`.ar.js` olanlar Arapçası). Her sözlükte İngilizce cümlenin karşısında çevirisi yazar.

Bir metni değiştirirken ya da yenisini eklerken:

1. Türkçesini ve İngilizcesini sayfanın kodunda yazın.
2. İngilizce cümleyi `dil/` içindeki Rusça ve Arapça sözlüğe ekleyip çevirisini yazın. İngilizcesi değişen cümlenin sözlükteki anahtarı da değişmelidir, yoksa o dillerde İngilizce görünür.
3. Çevrilmeyi bekleyen cümleleri görmek için sayfayı `?lang=ru` ile açıp tarayıcı konsoluna `ORI_DIL.eksik` yazın.

Cümlenin değişen parçaları ve çoğul biçimler için kurallar `dil.js` içinde, "Sözlükler" başlığında.

Dil seçimi sırası: bağlantıdaki `?lang=tr|en|ru|ar` → ziyaretçinin menüden daha önce yaptığı seçim → tarayıcısı Rusça ya da Arapça olana o dil → Türkiye saat dilimi veya Türkçe tarayıcı dili ise Türkçe, diğer herkese İngilizce. Sağ üstteki dil menüsüyle her zaman değiştirilebilir. Arapçada sayfa sağdan sola döner.
