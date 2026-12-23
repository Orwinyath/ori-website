# ori — Startup Website

ori için hazırlanmış, Türkçe, responsive ve GitHub Pages uyumlu statik startup web sitesi.

## Dosyalar

- `index.html` — sayfa yapısı ve içerik
- `styles.css` — koyu/premium tasarım ve responsive düzen
- `script.js` — mobil menü, dil seçimi ve e-posta ile iletişim formu
- `demolar.html`, `demolar.css`, `demolar.js`: on iki sektör demosunun vitrini
- `demo/`: her sektörün kendi sayfası (`restoran`, `guzellik`, `perakende`, `klinik`, `emlak`, `turizm`, `kimya`, `uretim`); ortak altyapı `ortak.js` ve `ortak.css` içinde. Bu dosyalar değişince HTML içindeki `?v=` numarasını artırın
- `gorseller/` — demolardaki fotoğraf, video ve sesler; kaynaklar ve lisans `gorseller/KAYNAKLAR.md` içinde

## GitHub Pages üzerinde yayınlama

1. GitHub'da yeni bir repository oluşturun (ör. `ori-website`).
2. Bu klasördeki dosyaların tamamını repository'nin ana dizinine yükleyin.
3. Repository içinde **Settings → Pages** bölümüne gidin.
4. **Build and deployment** altında `Deploy from a branch` seçin.
5. Branch olarak `main`, klasör olarak `/ (root)` seçip **Save**'e basın.
6. Birkaç dakika sonra GitHub Pages adresiniz yayınlanır.

## Yayına almadan önce düzenleyin

İletişim adresi `orwinyath@gmail.com`. Değiştirmek için `script.js` ve `index.html` içinde bu adresi aratıp hepsini güncelleyin.

İletişim formu bir backend kullanmaz; ziyaretçinin varsayılan e-posta uygulamasında doldurulmuş bir e-posta taslağı açar. E-posta uygulaması olmayanlar "Mesajı kopyala" butonunu kullanabilir. Gerçek sunucu taraflı form gönderimi için Formspree, Netlify Forms veya kendi API'niz entegre edilebilir.

Google Fonts bağlantısı internet bağlantısı gerektirir; fontlar yüklenemezse sistem fontları kullanılır.

## Dil desteği (TR / EN)

Site Türkçe ve İngilizce çalışır. Türkçe metinler `index.html` içinde, İngilizce karşılıklar `script.js` içindeki `EN` sözlüğündedir.

Dil seçimi sırası: bağlantıdaki `?lang=en` / `?lang=tr` → ziyaretçinin menüden daha önce yaptığı seçim → Türkiye saat dilimi veya Türkçe tarayıcı dili ise Türkçe, diğer herkese İngilizce. Sağ üstteki TR / EN menüsüyle her zaman değiştirilebilir.
