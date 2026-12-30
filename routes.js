// Sitenin adresleri. Sayfa, bölüm ve parametre adları İngilizcedir; eski Türkçe adresler buradan yenilerine gider.
// Her sayfa bu dosyayı <head> içinde, öteki kodlardan önce yükler. Kodun içinde demoların adı Türkçe kalır (restoran, oto);
// bağlantı yazarken ORI_ADRES.demo('oto') kullanılır, 'car-service' döner.
// Eski sayfaların yerinde (reklam.html, demo/restoran.html …) yalnızca bu dosyayı çağıran kısa birer yönlendirme durur, silmeyin:
// daha önce paylaşılmış linkler ve basılmış karekodlar onlarla çalışır.
const ORI_ADRES = (() => {
  const DEMO = {
    restoran: 'restaurant', guzellik: 'beauty', perakende: 'retail', klinik: 'clinic', emlak: 'real-estate', turizm: 'hotel',
    kimya: 'chemicals', uretim: 'manufacturing', oto: 'car-service', spor: 'fitness', dugun: 'wedding-venue', kurs: 'language-school'
  };
  const SAYFA = { index: 'index', demolar: 'demos', reklam: 'advertising', projeler: 'projects', gizlilik: 'privacy', ...DEMO };

  // Eski bölüm adı: yenisi (#iletisim -> #contact)
  const BOLUM = {
    index: { cozumler: 'services', yaklasim: 'approach', surec: 'process', destek: 'support', sorular: 'faq', iletisim: 'contact' },
    reklam: { harita: 'maps', 'google-reklam': 'google-ads', site: 'website', sosyal: 'social-media', kampanya: 'campaign', mail: 'business-email', bilin: 'good-to-know' },
    projeler: { projeler: 'projects' },
    demolar: DEMO,
    restoran: { 'kb-kapak': 'cover', 'kb-burger': 'burgers', 'kb-izgara': 'grill', 'kb-baslangic': 'starters', 'kb-salata': 'salads', 'kb-yan': 'sides', 'kb-tatli': 'desserts', 'kb-icecek': 'drinks', 'kb-biz': 'about', 'kb-dukkan': 'locations' },
    guzellik: { 'ay-giris': 'home', 'ay-hesap': 'colour-price', 'ay-liste': 'price-list', 'ay-salon': 'salons', 'ay-soru': 'faq', 'ay-iletisim': 'contact' },
    perakende: { 'rf-giris': 'home', 'rf-raftakiler': 'shelf', 'rf-sofra': 'set-a-table', 'rf-kusurlu': 'seconds', 'rf-firin': 'kiln', 'rf-atolye': 'workshop', 'rf-dukkan': 'shops', 'rf-soru': 'faq', 'rf-iletisim': 'contact' },
    klinik: { 'du-giris': 'home', 'du-dert': 'symptoms', 'du-randevu': 'booking', 'du-hekim': 'dentists', 'du-ilk': 'first-visit', 'du-ucret': 'fees', 'du-soru': 'faq', 'du-iletisim': 'contact' },
    emlak: { 'es-giris': 'listings', 'es-bakis': 'viewing', 'es-hesap': 'costs', 'es-tapu': 'deed-day', 'es-semt': 'areas', 'es-sat': 'sell', 'es-biz': 'about', 'es-soru': 'faq', 'es-iletisim': 'contact' },
    turizm: { 'ko-giris': 'home', 'ko-oda': 'rooms', 'ko-sofra': 'breakfast', 'ko-ay': 'months', 'ko-yol': 'directions', 'ko-defter': 'guestbook', 'ko-soru': 'faq', 'ko-iletisim': 'contact' },
    kimya: { 'pk-giris': 'home', 'pk-urun': 'products', 'pk-cuval': 'bag-calculator', 'pk-lot': 'lot-lookup', 'pk-yol': 'delivery', 'pk-biz': 'about', 'pk-soru': 'faq', 'pk-iletisim': 'contact' },
    uretim: { 'te-giris': 'home', 'te-urun': 'soaps', 'te-ev': 'how-its-made', 'te-basim': 'your-stamp', 'te-dukkan': 'wholesale', 'te-nerede': 'where-to-buy', 'te-soru': 'faq', 'te-iletisim': 'contact' },
    oto: { 'rl-giris': 'home', 'rl-hizmet': 'services', 'rl-isik': 'warning-lights', 'rl-fiyat': 'prices', 'rl-aracim': 'my-car', 'rl-servis': 'garage', 'rl-soru': 'faq', 'rl-iletisim': 'contact' },
    spor: { 'es-giris': 'home', 'es-hangi': 'which-class', 'es-program': 'timetable', 'es-dersler': 'classes', 'es-ilk': 'first-class', 'es-hoca': 'trainers', 'es-paket': 'prices', 'es-soru': 'faq', 'es-iletisim': 'contact' },
    dugun: { 'nb-giris': 'home', 'nb-tarih': 'dates', 'nb-masa': 'table-plan', 'nb-yemek': 'food', 'nb-gun': 'the-day', 'nb-yol': 'directions', 'nb-soru': 'faq', 'nb-iletisim': 'contact' },
    kurs: { 'kp-giris': 'home', 'kp-test': 'level-test', 'kp-sinif': 'groups', 'kp-ders': 'lesson', 'kp-hoca': 'teachers', 'kp-ucret': 'fees', 'kp-soru': 'faq', 'kp-iletisim': 'contact' }
  };
  // Eski parametre: [yenisi, değeri çeviren]
  const EKRAN = { telefon: 'phone', bilgisayar: 'desktop' };
  const PARAMETRE = {
    gorunum: ['view', x => EKRAN[x] ?? x], masa: ['table'], dukkan: ['shop'], konu: ['topic'],
    demo: ['demo', x => x.replace(/^([a-z]+)-(site|yazilim)$/, (hepsi, id, tur) => (Object.hasOwn(DEMO, id) ? `${DEMO[id]}-${tur === 'site' ? 'site' : 'software'}` : hepsi))]
  };

  const kimlik = ad => Object.keys(SAYFA).find(k => SAYFA[k] === ad);

  function yenile() {
    const adres = new URL(location.href), yol = adres.pathname.split('/');
    const [, ad, uzanti] = yol.at(-1).match(/^(.*?)(\.html)?$/);
    const eski = ad !== 'index' && Object.hasOwn(SAYFA, ad), sayfa = eski ? ad : ad ? kimlik(ad) : 'index';
    if (!sayfa) return;
    if (eski) { yol[yol.length - 1] = SAYFA[ad] + (uzanti ?? ''); adres.pathname = yol.join('/'); }

    Object.entries(PARAMETRE).forEach(([p, [yeni, cevir = x => x]]) => {
      if (!adres.searchParams.has(p)) return;
      const once = adres.searchParams.get(p), deger = cevir(once);
      if (yeni === p && deger === once) return;
      adres.searchParams.delete(p);
      adres.searchParams.set(yeni, deger);
    });

    const bolum = adres.hash.slice(1), [ilk, tur] = bolum.split('-');
    if (sayfa === 'demolar' && Object.hasOwn(DEMO, ilk) && tur) { // en eski demo linkleri: demolar.html#restoran-yazilim
      yol[yol.length - 1] = `demo/${DEMO[ilk]}.html`;
      adres.pathname = yol.join('/');
      adres.hash = tur === 'site' ? 'site' : 'panel';
    } else if (Object.hasOwn(BOLUM[sayfa] ?? {}, bolum)) adres.hash = BOLUM[sayfa][bolum];

    if (adres.pathname !== location.pathname) location.replace(adres);
    else if (adres.href !== location.href) history.replaceState(null, '', adres);
  }
  yenile();

  return { demo: id => DEMO[id], demoId: ad => Object.keys(DEMO).find(k => DEMO[k] === ad) };
})();
