# ori — Startup Website

ori için hazırlanmış, dört dilli (Türkçe, İngilizce, Rusça, Arapça), responsive ve GitHub Pages uyumlu statik startup web sitesi.

## Dosyalar

- `index.html` — sayfa yapısı ve içerik
- `styles.css` — koyu/premium tasarım ve responsive düzen
- `script.js` — ana sayfanın metinleri ve iletişim formu
- `menu.js` — üst menü ve sektör listesi
- `dil.js`, `dil.css`, `dil/` — dil seçimi, sağdan sola düzen, Rusça ve Arapça sözlükler
- `advertising.html`: Google Haritalar kaydı, Google reklamları, kurumsal mail ve reklam videosu
- `projects.html`, `projeler.js`: yapılan işler. Yeni iş `projeler.js` içindeki `PROJELER` listesine eklenir, alanların açıklaması dosyanın başındadır. Müşterinin izni olmadan işini eklemeyin
- `sayfa.js`, `sayfa.css`: Reklam, Projelerimiz ve Gizlilik sayfalarının ortak kodu ve görünümü
- `privacy.html`: gizlilik metni. Form servisi ya da toplanan bilgi değişirse burası da güncellenir
- `demos.html`, `demolar.css`, `demolar.js`: on iki sektör demosunun vitrini. Kartların Türkçesi ve İngilizcesi `demos.html` içindedir
- `demo/`: her sektörün kendi sayfası (`restaurant.html`, `beauty.html` …), kodu ve görünümü Türkçe adlı dosyalarda (`restoran.js`, `restoran.css`); ortak altyapı `ortak.js` ve `ortak.css` içinde. Bu dosyalar değişince HTML içindeki `?v=` numarasını artırın
- `routes.js`: sayfa, bölüm ve parametre adları. Adresler İngilizcedir (`/demo/restaurant.html#desserts`, `?table=5`). Yeni sayfa ya da bölüm açarken adını İngilizce verin
- `reklam.html`, `demolar.html`, `projeler.html`, `gizlilik.html` ve `demo/` içindeki Türkçe adlı `.html` dosyaları eski adreslerdir, yalnızca yeni sayfaya yönlendirir. Silmeyin, paylaşılmış linkler ve karekodlar bunlarla çalışır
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

İletişim formunu [Web3Forms](https://web3forms.com) `info@ori.software` adresine iletir (ücretsiz planda ayda 250 mesaj). Anahtar `script.js` içindeki `FORM_ANAHTARI` satırındadır. Anahtar gizli değildir. Boşken ya da servis cevap vermediğinde ziyaretçi mesajını kopyalayıp mail atabilir.

Google Fonts bağlantısı internet bağlantısı gerektirir; fontlar yüklenemezse sistem fontları kullanılır.

## Dil desteği (TR / EN / RU / AR)

Türkçe ve İngilizce sayfaların kendi kodunda yan yana durur:

- Ana sayfada Türkçesi `index.html` içinde, İngilizcesi `script.js` içindeki `EN` sözlüğünde
- Reklam, Projelerimiz, Gizlilik ve demo listesi sayfalarında İngilizcesi aynı etiketin `data-en` özelliğinde
- Demolarda aynı satırda: `L('Sepete ekle', 'Add to basket')`

Rusça ve Arapça `dil/` klasöründedir: `dil/site.ru.js` ana sayfa, demo listesi, Reklam ve Projelerimiz sayfalarının, `dil/ortak.ru.js` bütün demolarda ortak metinlerin, `dil/oto.ru.js` gibi dosyalar tek bir demonun Rusçasıdır (`.ar.js` olanlar Arapçası). Her sözlükte İngilizce cümlenin karşısında çevirisi yazar.

Bir metni değiştirirken ya da yenisini eklerken:

1. Türkçesini ve İngilizcesini sayfanın kodunda yazın.
2. İngilizce cümleyi `dil/` içindeki Rusça ve Arapça sözlüğe ekleyip çevirisini yazın. İngilizcesi değişen cümlenin sözlükteki anahtarı da değişmelidir, yoksa o dillerde İngilizce görünür.
3. Çevrilmeyi bekleyen cümleleri görmek için sayfayı `?lang=ru` ile açıp tarayıcı konsoluna `ORI_DIL.eksik` yazın.

Cümlenin değişen parçaları ve çoğul biçimler için kurallar `dil.js` içinde, "Sözlükler" başlığında.

Dil seçimi sırası: bağlantıdaki `?lang=tr|en|ru|ar` → ziyaretçinin menüden daha önce yaptığı seçim → tarayıcısı Rusça ya da Arapça olana o dil → Türkiye saat dilimi veya Türkçe tarayıcı dili ise Türkçe, diğer herkese İngilizce. Sağ üstteki dil menüsüyle her zaman değiştirilebilir. Arapçada sayfa sağdan sola döner.
