// Web sitesi & reklam demoları: örnek markalar, çizimler, mini siteler ve reklam metinleri.
// Çizimler iki yerde (site ve reklam) kullanıldığı için id içermez.

const PRODUCTS = {
  vazo: `<g class="layer"><path d="M52 92h36v22c22 14 30 34 30 54 0 26-14 44-30 44H52c-16 0-30-18-30-44 0-20 8-40 30-54z" fill="#2f4fc4"/><path d="M24 150h92v14H24z" fill="#dfe5ff"/><path d="M68 92C60 60 40 50 34 22M72 92c0-36 8-54 24-76M70 92V30" fill="none" stroke="#5c7a4c" stroke-width="4"/><g fill="#e2a63a"><circle cx="34" cy="20" r="10"/><circle cx="97" cy="15" r="10"/><circle cx="70" cy="26" r="8"/></g></g>`,
  kupa: `<g class="layer"><path d="M150 148h64v38c0 16-10 26-24 26h-16c-14 0-24-10-24-26z" fill="#e8674a"/><path d="M214 160h10c18 0 18 32 0 32h-12" fill="none" stroke="#e8674a" stroke-width="9"/><path d="M150 164h64" stroke="#ffd9cd" stroke-width="5"/></g>`,
  mum: `<g class="layer"><rect x="250" y="136" width="44" height="76" rx="6" fill="#ffd9cd"/><path d="M272 136v-14" stroke="#333" stroke-width="3"/><path d="M272 98c12 14 8 24 0 24s-12-10 0-24z" fill="#f2a92f"/><rect x="258" y="164" width="28" height="22" fill="#cdd6fa"/></g>`
};

const ART = {
  restoran: `<svg viewBox="0 0 300 260" aria-hidden="true">
    <g class="layer"><path d="M38 108C38 48 88 20 150 20s112 28 112 88z" fill="#e79a3c"/><path d="M62 88c8-32 38-48 72-50" fill="none" stroke="#f6c47c" stroke-width="9" stroke-linecap="round"/><g fill="#fff0cf"><ellipse cx="150" cy="52" rx="7" ry="4"/><ellipse cx="186" cy="66" rx="7" ry="4"/><ellipse cx="212" cy="88" rx="7" ry="4"/><ellipse cx="122" cy="74" rx="7" ry="4"/><ellipse cx="164" cy="86" rx="7" ry="4"/></g></g>
    <g class="layer"><path d="M28 124q15-16 30 0t30 0 30 0 30 0 30 0 30 0 30 0 34 0v10H28z" fill="#7fb344"/></g>
    <g class="layer"><rect x="44" y="134" width="212" height="13" rx="6" fill="#d8402b"/></g>
    <g class="layer"><path d="M34 148h232l-34 9-26 26-26-26H34z" fill="#ffc83d"/><rect x="34" y="158" width="232" height="36" rx="17" fill="#5a2a1b"/><path d="M58 172h40M120 180h52M196 170h38" stroke="#7d412b" stroke-width="6" stroke-linecap="round"/><path d="M168 157h50l-25 24z" fill="#ffc83d"/></g>
    <g class="layer"><path d="M38 201h224v12c0 18-13 29-31 29H69c-18 0-31-11-31-29z" fill="#e79a3c"/></g></svg>`,
  guzellik: `<svg viewBox="0 0 260 300" aria-hidden="true">
    <g class="layer"><path d="M30 290V130a100 100 0 0 1 200 0v160z" fill="#c98f7c"/><path d="M44 290V132a86 86 0 0 1 172 0v158z" fill="#f3dcd0"/></g>
    <g class="layer"><path d="M86 290c-30-60-34-170 44-176 82-4 82 110 58 176z" fill="#4a2620"/></g>
    <g class="layer"><path d="M112 206h38v34c22 8 40 20 46 50H64c6-30 26-42 48-50z" fill="#dca58c"/><path d="M96 160c0-30 16-44 36-44s36 14 36 44c0 38-16 62-36 62s-36-24-36-62z" fill="#e8b79f"/><path d="M92 170c2-34 26-34 44-48 6 18 22 22 36 48 8-40-10-66-40-66s-48 26-40 66z" fill="#4a2620"/></g>
    <g class="layer"><path d="M112 172q8 6 15 0M139 172q8 6 15 0" fill="none" stroke="#4a2620" stroke-width="3" stroke-linecap="round"/><path d="M123 198q10 9 20 0-10-5-20 0z" fill="#b1483f"/><path d="M190 60l22-22M200 72l30-8" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/></g></svg>`,
  perakende: `<svg viewBox="0 0 320 240" aria-hidden="true">
    <g class="layer"><rect x="10" y="212" width="300" height="10" rx="2" fill="#20347a"/></g>
    ${Object.values(PRODUCTS).join('')}</svg>`,
  klinik: `<svg viewBox="0 0 280 280" aria-hidden="true">
    <g class="layer"><circle cx="140" cy="140" r="126" fill="#c6ebf4"/></g>
    <g class="layer"><path d="M140 78c-26-22-74-14-76 36-1 30 14 46 20 74 5 24 8 44 22 44 18 0 12-54 34-54s16 54 34 54c14 0 17-20 22-44 6-28 21-44 20-74-2-50-50-58-76-36z" fill="#fff"/><path d="M84 112c2-16 12-24 26-25" fill="none" stroke="#c6ebf4" stroke-width="9" stroke-linecap="round"/></g>
    <g class="layer"><circle cx="212" cy="82" r="34" fill="#0e6f86"/><path d="M198 82l10 11 19-21" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g></svg>`,
  emlak: `<svg viewBox="0 0 320 260" aria-hidden="true">
    <g class="layer"><circle cx="246" cy="70" r="36" fill="#e9b872"/></g>
    <g class="layer"><path d="M186 250V108l56-26 56 26v142z" fill="#8fa38a"/><g fill="#29463a"><rect x="204" y="126" width="24" height="30"/><rect x="254" y="126" width="24" height="30"/><rect x="204" y="176" width="24" height="30"/><rect x="254" y="176" width="24" height="30"/></g></g>
    <g class="layer"><path d="M34 250V84h132v166z" fill="#f1e6d3"/><path d="M24 74h152v14H24z" fill="#c4633f"/><g fill="#29463a"><rect x="52" y="106" width="38" height="44"/><rect x="110" y="106" width="38" height="44"/><rect x="52" y="178" width="38" height="44"/></g><path d="M110 250v-58a19 19 0 0 1 38 0v58z" fill="#c4633f"/><path d="M46 150h50M104 150h50" stroke="#c4633f" stroke-width="5"/></g>
    <g class="layer"><rect y="248" width="320" height="6" fill="#29463a"/><circle cx="178" cy="218" r="20" fill="#5d8061"/><path d="M178 218v32" stroke="#29463a" stroke-width="4"/></g></svg>`,
  turizm: `<svg viewBox="0 0 640 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <rect width="640" height="320" fill="#f7c9a0"/><g class="layer"><circle cx="430" cy="150" r="52" fill="#fff0d6"/></g>
    <g class="layer"><path d="M0 176l110-66 80 44 96-72 130 94 90-40 134 54v130H0z" fill="#c98683"/></g>
    <g class="layer"><path d="M0 190h640v130H0z" fill="#1e6a7d"/><path d="M380 206h100M360 222h140M396 238h68M80 216h90M190 240h70" stroke="#f7d9b4" stroke-width="4" stroke-linecap="round" opacity=".7"/></g>
    <g class="layer"><path d="M0 214c90-8 170 26 226 106H0z" fill="#123f4b"/><path d="M50 224v-52h64v58zM114 230v-36h44v52z" fill="#fff4e4"/><g fill="#1e6a7d"><path d="M62 206v-14a7 7 0 0 1 14 0v14zM88 206v-14a7 7 0 0 1 14 0v14zM128 224v-12a6 6 0 0 1 12 0v12z"/></g><path d="M300 262l54-4-10 18h-34zM326 258v-44l26 38z" fill="#fff4e4"/></g></svg>`
};

// Mini site bölümlerine, çerçevenin içinde kaydıran bağlantı
const jump = (to, label, cls = '') => `<button type="button" class="${cls}" data-jump="${to}">${label}</button>`;

const WEBSITE = {
  restoran: {
    brand: 'Kor Burger', url: 'korburger.ornek',
    title: () => L('Menüyü öne çıkaran site ve ürün reklamı', 'A menu-first site and a product ad'),
    text: () => L('Ziyaretçi menüyü ve fiyatı hemen görür. Reklam aynı ürünü telefonda öne çıkarır.', 'Visitors see the menu and prices right away. The ad puts the same product on their phone.'),
    site: () => `<header><b>KOR</b>${jump('menu', L('Menü', 'Menu'))}</header>
      <section class="w-hero"><h3>${L('Ateşten<br>tabağa.', 'Fire<br>to plate.')}</h3><div class="w-art">${ART.restoran}</div><div class="w-side"><p>${L('Günlük çekilen et, közde pişen ekmek.', 'Beef ground daily, buns toasted on embers.')}</p>${jump('menu', L('Menüye bak', 'See the menu'), 'w-cta')}</div></section>
      <section class="w-list" data-section="menu">${[[L('Kor Burger', 'Kor Burger'), L('Köz biber, eski kaşar', 'Charred pepper, aged cheese'), 350], [L('Çıtır tavuk', 'Crispy chicken'), L('Acılı bal, turşu', 'Hot honey, pickles'), 300], [L('Baharatlı patates', 'Spiced fries'), L('Ev yapımı sos', 'House sauce'), 150]].map(([a, b, c]) => `<div><b>${a}</b><span>${b}</span><strong>${money(c)}</strong></div>`).join('')}</section>`,
    ad: () => [L('Acıktın mı?', 'Hungry?'), L('Közde pişti.', 'Cooked on embers.'), L(`Burger ve patates ${money(450)}`, `Burger and fries ${money(450)}`), L('Hemen sipariş ver', 'Order now')]
  },
  guzellik: {
    brand: 'Ayna', url: 'aynasalon.ornek',
    title: () => L('Salon sitesi ve bakım reklamı', 'A salon site and a treatment ad'),
    text: () => L('Sakin bir ilk izlenim, açık fiyatlar ve aynı havada bir reklam.', 'A calm first impression, clear prices and an ad in the same mood.'),
    site: () => `<header><b>Ayna</b>${jump('fiyat', L('Hizmetler', 'Services'))}</header>
      <section class="w-hero"><div><h3>${L('Kendinize bir saat ayırın', 'Take an hour for yourself')}</h3><p>${L('Kesim, renk ve bakım. Önce dinliyoruz, sonra başlıyoruz.', 'Cut, colour and care. We listen first, then begin.')}</p>${jump('fiyat', L('Hizmetleri gör', 'See services'), 'w-cta')}</div><div class="w-art">${ART.guzellik}</div></section>
      <section class="w-list" data-section="fiyat">${[[L('Saç kesimi', 'Haircut'), 600], [L('Saç bakımı', 'Hair treatment'), 900], [L('Saç boyama', 'Hair colour'), 1800]].map(([a, b]) => `<div><b>${a}</b><strong>${money(b)}</strong></div>`).join('')}</section>`,
    ad: () => [L('Aynaya en son ne zaman gülümsediniz?', 'When did you last smile at the mirror?'), L('Yeni renk, yeni siz.', 'New colour, new you.'), L(`İlk bakım ${money(600)}`, `First treatment ${money(600)}`), L('Randevu al', 'Book now')]
  },
  perakende: {
    brand: 'Raf', url: 'rafev.ornek',
    title: () => L('E-ticaret sitesi ve ürün reklamı', 'Online shop and product ad'),
    text: () => L('Ürünler vitrinin kendisi olur. Reklam doğrudan ürüne götürür.', 'The products are the shop window. The ad leads straight to them.'),
    site: () => `<header><b>raf</b>${jump('urun', L('Ürünler', 'Products'))}</header>
      <section class="w-hero"><h3>${L('Rafta duran değil, her gün kullanılan şeyler.', 'Things you use every day, not things that sit on a shelf.')}</h3><div class="w-art">${ART.perakende}</div></section>
      <section class="w-list" data-section="urun">${[[L('Taş vazo', 'Stone vase'), 750, 'vazo', '0 0 130 216'], [L('El yapımı kupa', 'Handmade mug'), 300, 'kupa', '140 126 104 90'], [L('Soya mumu', 'Soy candle'), 250, 'mum', '237 92 70 124']].map(([a, b, product, box]) => `<div><svg viewBox="${box}" aria-hidden="true">${PRODUCTS[product]}</svg><b>${a}</b><strong>${money(b)}</strong></div>`).join('')}</section>`,
    ad: () => [L('Masanızda bir eksik var.', 'Your table is missing something.'), L('Elde yapıldı.', 'Made by hand.'), L(`Kupalar ${money(300)}`, `Mugs from ${money(300)}`), L('Alışverişe başla', 'Shop now')]
  },
  klinik: {
    brand: 'Duru Klinik', url: 'duruklinik.ornek',
    title: () => L('Güven veren klinik sitesi ve bilgilendirme videosu', 'A reassuring clinic site and an info video'),
    text: () => L('Hizmetler sade anlatılır. Video, hastayı satış diliyle değil bilgiyle karşılar.', 'Services are explained simply. The video informs patients instead of selling to them.'),
    site: () => `<header><b>Duru Klinik</b>${jump('hizmet', L('Hizmetler', 'Services'))}</header>
      <section class="w-hero"><div><h3>${L('Diş hekiminde rahat olun', 'Feel at ease at the dentist')}</h3><p>${L('Her adımı önce anlatıyoruz. Soru sormaktan çekinmeyin.', 'We explain every step first. Ask us anything.')}</p>${jump('hizmet', L('Nasıl yardımcı oluyoruz?', 'How we help'), 'w-cta')}</div><div class="w-art">${ART.klinik}</div></section>
      <section class="w-list" data-section="hizmet">${[[L('Kontrol', 'Check-up'), L('Muayene ve yazılı plan', 'Examination and a written plan')], [L('Diş temizliği', 'Cleaning'), L('Yaklaşık 40 dakika', 'About 40 minutes')], [L('Çocuklar için', 'For children'), L('Tanışma randevusu ile başlar', 'Starts with a hello visit')]].map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join('')}</section>`,
    ad: () => [L('Son kontrol ne zamandı?', 'When was your last check-up?'), L('Düzenli kontrol önemli.', 'Regular check-ups matter.'), L('Her adımı önce anlatıyoruz', 'We explain every step first'), L('Bize ulaşın', 'Get in touch')]
  },
  emlak: {
    brand: 'Eşik Emlak', url: 'esikemlak.ornek',
    title: () => L('İlan sitesi ve portföy reklamı', 'Listings site and property ad'),
    text: () => L('İlanlar öne çıkar, her ilan kendi kısa videosuna dönüşebilir.', 'Listings come first, and each one can become its own short video.'),
    site: () => `<header><b>Eşik</b>${jump('ilan', L('İlanlar', 'Listings'))}</header>
      <section class="w-hero"><div class="w-art">${ART.emlak}</div><div><h3>${L('Eşiği geçince ev gibi.', 'Home, from the first step in.')}</h3>${jump('ilan', L('Evlere bak', 'Browse homes'), 'w-cta')}</div></section>
      <section class="w-list" data-section="ilan">${[[L('Bahçe katı', 'Garden floor'), L('3+1, 125 m²', '3 bedrooms, 125 m²'), 5750000], [L('Çatı katı', 'Top floor'), L('2+1, 90 m²', '2 bedrooms, 90 m²'), 3900000]].map(([a, b, c]) => `<div><b>${a}</b><span>${b}</span><strong>${money(c)}</strong></div>`).join('')}</section>`,
    ad: () => [L('Bu ev kimi bekliyor?', 'Who is this home waiting for?'), L('Bahçesi hazır.', 'The garden is ready.'), L(`3+1 bahçe katı ${money(5750000)}`, `3-bed garden floor ${money(5750000)}`), L('Yerinde görün', 'Come and see it')]
  },
  turizm: {
    brand: 'Koyak Otel', url: 'koyakotel.ornek',
    title: () => L('Otel sitesi ve sezon reklamı', 'Hotel site and season ad'),
    text: () => L('Önce manzara, hemen ardından odalar ve fiyatlar. Reklam misafiri kendi sitenize getirir.', 'The view first, then rooms and prices. The ad brings guests to your own site.'),
    site: () => `<header><b>Koyak</b>${jump('oda', L('Odalar', 'Rooms'))}</header>
      <section class="w-hero"><div class="w-art">${ART.turizm}</div><h3>${L('Denize uyanın', 'Wake up to the sea')}</h3>${jump('oda', L('Odaları gör', 'See the rooms'), 'w-cta')}</section>
      <section class="w-list" data-section="oda">${[[L('Standart oda', 'Standard room'), L('Bahçeye bakar', 'Garden side'), 3500], [L('Deniz manzaralı', 'Sea view'), L('Balkonlu', 'With balcony'), 5000]].map(([a, b, c]) => `<div><b>${a}</b><span>${b}</span><strong>${money(c)}<small> / ${L('gece', 'night')}</small></strong></div>`).join('')}</section>`,
    ad: () => [L('Alarmı kapatın.', 'Turn off the alarm.'), L('Sizi dalgalar uyandırsın.', 'Let the waves wake you.'), L(`Gecesi ${money(3500)}`, `From ${money(3500)} a night`), L('Yerinizi ayırtın', 'Book your stay')]
  }
};
