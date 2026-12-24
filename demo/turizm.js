// Koyak: altı odalı Ege oteli. Tarih seçimi, müsaitlik ve fiyat tek takvimden okunur;
// siteden yapılan rezervasyon resepsiyonun oda takvimine düşer.

const ODA = [
  { id: 'tas', ad: ['Taş Oda', 'Stone Room'], p: 4500, m2: 22, kisi: 2, foto: 'turizm/oda1', no: ['101', '102', '103'], tr: 'Giriş katında, avluya bakıyor. Öğle sıcağında en serin odalarımız bunlar.', en: 'On the ground floor, looking onto the courtyard. These are our coolest rooms in the midday heat.', oz: [['Avlu manzarası', 'Courtyard view'], ['1 çift kişilik yatak', '1 double bed'], ['Klima', 'Air conditioning'], ['Duş', 'Shower']] },
  { id: 'mavi', ad: ['Mavi Oda', 'Blue Room'], p: 6000, m2: 30, kisi: 3, foto: 'turizm/oda2', no: ['201', '202'], tr: 'Balkonu denize bakıyor, güneşin batışını buradan görüyorsunuz. Çift kişilik yatağın yanında bir de tek kişilik yatak var.', en: 'The balcony faces the sea, so you can watch the sun go down. There’s a single bed next to the double.', oz: [['Deniz manzarası', 'Sea view'], ['1 çift, 1 tek kişilik yatak', '1 double, 1 single bed'], ['Balkon', 'Balcony'], ['Küvet', 'Bathtub']] },
  { id: 'keten', ad: ['Keten Oda', 'Linen Room'], p: 7500, m2: 38, kisi: 4, foto: 'turizm/oda3', no: ['301'], tr: 'En üst katta, 20 m² terası var. Çocuklu aileler genelde burayı istiyor. Asansör yok, iki kat çıkılıyor.', en: 'On the top floor with a 20 m² terrace. Families with children usually ask for this one. There’s no lift, so it’s two flights of stairs.', oz: [['Özel teras', 'Private terrace'], ['2 çift kişilik yatak', '2 double beds'], ['Deniz manzarası', 'Sea view'], ['Klima', 'Air conditioning']] }
];
const EK = [['tekne', 'Günübirlik tekne turu', 'Full-day boat trip', 2500], ['masa', 'İki kişilik akşam yemeği', 'Dinner for two', 1800], ['transfer', 'Havaalanı transferi', 'Airport transfer', 1500]];
const oda = id => ODA.find(o => o.id === id);
const oAd = o => L(...o.ad);
const cakis = (r, g, c) => r.g < c && r.c > g;
const bosNo = (s, id, g, c) => oda(id).no.find(n => !s.rez.some(r => r.no === n && cakis(r, g, c)));
const gece = s => s.cikis - s.giris;
const geceYaz = n => L(`${n} gece`, `${n} ${n > 1 ? 'nights' : 'night'}`);
const tutar = s => oda(s.oda).p * gece(s) + EK.filter(e => s.ek[e[0]]).reduce((t, e) => t + e[3], 0);
const ILK = 45; // takvimin son günü

ORI.basla({
  id: 'turizm', brand: 'Koyak', sector: ['Otel', 'Hotel'],
  init: () => ({
    giris: 3, cikis: 6, kisi: 2, oda: 'mavi', ek: {}, ay: 0, sec: false, temiz: { 102: true }, ciro: 486000, sonNo: 318,
    rez: [
      { id: 1, ad: 'Aksoy', no: '101', g: 0, c: 3 }, { id: 2, ad: 'Müller', no: '102', g: 1, c: 6 }, { id: 3, ad: 'Demir', no: '103', g: 4, c: 9 }, { id: 4, ad: 'Rossi', no: '201', g: 0, c: 4 }, { id: 5, ad: 'Tan', no: '202', g: 8, c: 12 },
      { id: 6, ad: 'Yıldız', no: '301', g: 2, c: 5 }, { id: 7, ad: 'Laurent', no: '101', g: 6, c: 10 }, { id: 8, ad: 'Koç', no: '201', g: 9, c: 13 }, { id: 9, ad: 'Bennett', no: '301', g: 7, c: 14 }
    ]
  }),

  site: () => `
    <header class="ko-ust">${menu([go('ko-oda', L('Odalar', 'Rooms')), go('ko-sofra', L('Kahvaltı', 'Breakfast')), go('ko-koy', L('Konum', 'Location')), go('ko-yorum', L('Yorumlar', 'Reviews')), go('ko-kosul', L('Koşullar', 'House rules'))], btn('rezAc', '', L('Rezervasyon yap', 'Book now'), 'ko-dugme'), '0850 000 00 00')}<a href="#ko-giris" data-go="ko-giris" class="ko-logo">Koyak</a>${btn('rezAc', '', L('Rezervasyon yap', 'Book now'), 'ko-ayirt')}${menuBtn()}</header>
    <main>
    <section class="ko-giris" id="ko-giris">${loop('turizm/kiyi', 'dolu', true)}<div><h1>${words(L('Bodrum’da butik taş otel', 'Boutique stone hotel in Bodrum'))}</h1><p>${L('6 oda, kahvaltı dahil. Denize yürüyerek 3 dakika.', '6 rooms, breakfast included. 3 minutes’ walk to the sea.')}</p><p class="ko-puan"><b>${L('9,2', '9.2')}</b>${L('Mükemmel · 148 değerlendirme', 'Excellent · 148 reviews')}</p></div></section>
    <div class="ko-cubuk">${part('cubuk')}</div>

    <section class="ko-kap ko-soz"><p data-gel>${L('Gümüşlük’e arabayla 10 dakikadayız. Eski bir taş evi onarıp altı odalı otel yaptık. Bahçemiz, havuzumuz, bir de küçük iskelemiz var.', 'We’re ten minutes’ drive from Gümüşlük. We restored an old stone house and turned it into a six-room hotel. There’s a garden, a pool and a small jetty.')}</p><div class="ko-uclu"><figure><div data-kay=".07">${img('turizm/tas', L('Mavi panjurlu taş ev', 'Stone house with blue shutters'))}</div></figure><figure><div data-kay="-.05">${loop('turizm/deniz')}</div></figure><figure><div data-kay=".04">${img('turizm/begonvil', L('Begonvilli cumba', 'Bay window with bougainvillea'))}</div></figure></div></section>

    <section class="ko-oda" id="ko-oda"><div class="ko-kap"><h2 data-gel>${L('Odalar ve fiyatlar', 'Rooms and rates')}</h2></div>${part('odalar')}</section>

    <section class="ko-sofra" id="ko-sofra"><div class="ko-genis"><div data-kay="-.08">${img('turizm/sofra', L('Üstten görünen serpme kahvaltı sofrası', 'Breakfast table from above'))}</div></div><div class="ko-kap"><div data-gel><h2>${L('Kahvaltı 08.30–12.00', 'Breakfast from 08:30 to 12:00')}</h2><p>${L('Serpme kahvaltı fiyata dahil. Reçelleri kendimiz yapıyoruz, yumurta ve mıhlama sıcak geliyor. Vegan ya da glutensiz istiyorsanız akşamdan söyleyin yeter.', 'A full Turkish breakfast is included. We make the jams ourselves, and the eggs and mıhlama come to the table hot. If you’d like it vegan or gluten-free, just tell us the evening before.')}</p></div><figure data-gel="perde">${img('turizm/kahvalti', L('Kaşıkla uzayan peynirli mıhlama', 'Melted cheese stretching from a spoon'))}</figure></div></section>

    <section class="ko-havuz">${loop('turizm/havuz', 'dolu')}<h2 data-gel>${L('Havuz 08.00 – 20.00 arası açık. Şezlong ve havlu ücretsiz.', 'Pool open 08:00 to 20:00. Free sunbeds and towels.')}</h2></section>

    <section class="ko-kap ko-koy" id="ko-koy"><div><h2 data-gel>${L('Çevrede neler var?', 'What’s nearby')}</h2><ul>${[[L('3 dk', '3 min'), L('Plaj', 'Beach'), L('Yürüyerek. Kum ve çakıl, otele ait iskele', 'On foot. Sand and pebbles, with our own jetty')], [L('12 dk', '12 min'), L('Köy merkezi', 'Village centre'), L('Yürüyerek. Market, fırın, eczane, restoranlar', 'On foot. Shops, bakery, pharmacy, restaurants')], [L('25 dk', '25 min'), L('Bodrum merkez', 'Bodrum centre'), L('Arabayla. Marina ve Bodrum Kalesi', 'By car. Marina and Bodrum Castle')], [L('40 dk', '40 min'), L('Milas–Bodrum Havalimanı', 'Milas–Bodrum Airport'), L('Arabayla. Transferi rezervasyona ekleyebilirsiniz', 'By car. You can add a transfer to your booking')]].map(([d, n, t], i) => `<li data-gel style="--i:${i}"><b>${d}</b><span>${n}<small>${t}</small></span></li>`).join('')}</ul></div><figure data-gel="perde">${img('turizm/koyust', L('Yelkenlilerle dolu koyun kuşbakışı görünümü', 'Aerial view of the bay with sailing boats'))}</figure></section>

    <section class="ko-kap ko-olanak"><h2 data-gel>${L('Olanaklar', 'Amenities')}</h2><ul data-gel>${[['Ücretsiz Wi-Fi', 'Free Wi-Fi'], ['Açık havuz', 'Outdoor pool'], ['Ücretsiz otopark', 'Free parking'], ['Özel iskele', 'Private jetty'], ['Klima', 'Air conditioning'], ['Restoran ve bar', 'Restaurant and bar'], ['Havaalanı transferi', 'Airport transfer'], ['Oda servisi', 'Room service'], ['Çamaşır hizmeti', 'Laundry']].map(x => `<li>${icon('onay')}${L(...x)}</li>`).join('')}</ul></section>
    <section class="ko-kap ko-yorum" id="ko-yorum"><div data-gel><p class="ko-not">${L('9,2', '9.2')}</p><h2>${L('Misafir değerlendirmeleri', 'Guest reviews')}</h2><p>${L('148 değerlendirme', '148 reviews')}</p><dl>${[['Temizlik', 'Cleanliness', 9.5], ['Konum', 'Location', 9.4], ['Personel', 'Staff', 9.6], ['Fiyat performans', 'Value for money', 8.7]].map(([tr, en, p]) => `<div><dt>${L(tr, en)}</dt><dd>${num(p)}</dd><i style="width:${p * 10}%"></i></div>`).join('')}</dl></div>
      <ul>${[['Gökçe T.', L('Çift olarak kaldı · Mavi Oda', 'Couple · Blue Room'), L('Oda tertemizdi, balkondan deniz görünüyordu. Kahvaltı çok zengin. Merkeze gitmek için araba şart.', 'The room was spotless and you could see the sea from the balcony. Breakfast was generous. You need a car to get to town.')], ['Mark D.', L('Aile · Keten Oda', 'Family · Linen Room'), L('Çocuklarla rahat ettik, teras geniş. Bebek arabasıyla iki kat merdiven biraz yordu ama her seferinde yardım ettiler.', 'Easy with the kids, and the terrace is big. Two flights of stairs with a pushchair was hard work, but someone helped every time.')], ['Burcu E.', L('Tek kişi · Taş Oda', 'Solo · Stone Room'), L('Tek başıma kaldım, içim çok rahattı. Sabah dokuzda geldim, odayı bekletmeden verdiler. Turunç reçelinden iki kavanoz alıp döndüm.', 'I stayed on my own and felt at ease. I turned up at nine in the morning and got my room straight away. Went home with two jars of the bitter orange jam.')]].map(([n, k, t], i) => `<li data-gel style="--i:${i}"><b>${n}</b><small>${k}</small><p>${t}</p></li>`).join('')}</ul></section>
    <section class="ko-kap ko-kosul" id="ko-kosul"><h2 data-gel>${L('Otel koşulları', 'House rules')}</h2><dl data-gel>${[[L('Giriş', 'Check-in'), L('14.00’ten itibaren', 'From 14:00')], [L('Çıkış', 'Check-out'), L('11.00’e kadar', 'Until 11:00')], [L('İptal', 'Cancellation'), L('Girişten 3 gün öncesine kadar ücretsiz', 'Free until 3 days before arrival')], [L('Çocuklar', 'Children'), L('0–6 yaş ücretsiz, bebek yatağı isteğe bağlı', 'Ages 0–6 stay free, cot on request')], [L('Evcil hayvan', 'Pets'), L('Kabul edilir, ek ücret yok', 'Welcome at no extra charge')], [L('Ödeme', 'Payment'), L('Kredi kartı, banka kartı, nakit', 'Credit card, debit card, cash')]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section>
    <section class="ko-son">${loop('turizm/dalga', 'dolu')}<div><h2 data-gel>${L('Hangi tarihte gelmek istersiniz?', 'When would you like to stay?')}</h2>${btn('rezAc', '', L('Müsait odalara bak', 'Check availability'), 'ko-dugme')}</div></section>
    </main>
    <footer class="ko-alt"><div class="ko-kap"><span class="ko-logo">Koyak</span><span>Bodrum, Muğla</span><span>0850 000 00 00</span><span>${L('Yıl boyu açık', 'Open all year')}</span></div></footer>`,

  parts: {
    cubuk: s => `${btn('takvimAc', '', `<small>${L('Giriş', 'Check-in')}</small><b>${day(s.giris, { weekday: 'short', day: 'numeric', month: L('long', 'short') })}</b>`)}${btn('takvimAc', '', `<small>${L('Çıkış', 'Check-out')}</small><b>${day(s.cikis, { weekday: 'short', day: 'numeric', month: L('long', 'short') })}</b>`)}<div><small>${L('Misafir', 'Guests')}</small><span class="ko-kisi">${btn('kisi', '-1', '−', '', `aria-label="${L('Misafir azalt', 'Fewer guests')}" ${s.kisi < 2 ? 'disabled' : ''}`)}<b>${s.kisi}</b>${btn('kisi', '1', '+', '', `aria-label="${L('Misafir artır', 'More guests')}" ${s.kisi > 3 ? 'disabled' : ''}`)}</span></div>${btn('rezAc', '', L('Oda ara', 'Search'), 'ko-dugme')}`,
    odalar: s => `<div class="ko-odalar">${ODA.map((o, i) => { const bos = bosNo(s, o.id, s.giris, s.cikis), sigar = o.kisi >= s.kisi; return `<article data-gel style="--i:${i}"><figure><div>${img(o.foto, oAd(o))}</div></figure><div><h3>${oAd(o)}</h3><p>${L(o.tr, o.en)}</p><ul>${o.oz.map(x => `<li>${L(...x)}</li>`).join('')}<li>${o.m2} m²</li><li>${L(`${o.kisi} kişiye kadar`, `Up to ${o.kisi} guests`)}</li></ul><p class="ko-fiyat"><b>${money(o.p)}</b> ${L('gecelik, kahvaltı dahil', 'per night, breakfast included')}<small>${L('3 gün öncesine kadar ücretsiz iptal', 'Free cancellation until 3 days before')}</small></p>${btn('odaSec', o.id, bos && sigar ? L('Bu odayı seç', 'Select this room') : !sigar ? L(`En fazla ${o.kisi} kişi`, `Maximum ${o.kisi} guests`) : L('Bu tarihlerde dolu. Tarihi değiştir', 'Sold out on these dates. Change dates'), 'ko-bag')}</div></article>`; }).join('')}</div>`
  },

  layers: {
    rez: s => {
      const o = oda(s.oda), bos = bosNo(s, s.oda, s.giris, s.cikis);
      if (s.layer.ok) return { type: 'pencere', label: L('Rezervasyonunuz onaylandı', 'Booking confirmed'), html: `<div class="ko-tamam">${loop('turizm/dalga', 'dolu')}<div><h2>${L('Rezervasyonunuz onaylandı', 'Your booking is confirmed')}</h2><p>${oAd(o)}, ${day(s.giris, { day: 'numeric', month: 'long' })} – ${day(s.cikis, { day: 'numeric', month: 'long' })}<br>${L('Rezervasyon numarası', 'Booking number')} K-${s.sonNo}</p><p>${L('Odanız 14.00’te hazır olur. Yol tarifini gelmeden bir gün önce mesajla göndereceğiz.', 'Your room will be ready at 14:00. We’ll text you directions the day before you arrive.')}</p>${btn('close', '', L('Tamam', 'Done'), 'ko-dugme')}</div></div>` };
      const bas = new Date(); bas.setHours(12, 0, 0, 0);
      const ay = new Date(bas.getFullYear(), bas.getMonth() + s.ay, 1, 12), sonGun = new Date(ay.getFullYear(), ay.getMonth() + 1, 0).getDate(), kay = (ay.getDay() + 6) % 7;
      const gunler = Array.from({ length: sonGun }, (_, i) => Math.round((new Date(ay.getFullYear(), ay.getMonth(), i + 1, 12) - bas) / 864e5));
      return { type: 'pencere', label: L('Rezervasyon', 'Reservation'), html: `<div class="ko-rez"><div><h2>${s.sec ? L('Çıkış gününü seçin', 'Choose your check-out day') : L('Giriş gününü seçin', 'Choose your check-in day')}</h2>
        <div class="ko-ay">${btn('ay', '-1', icon('geri'), '', `aria-label="${L('Önceki ay', 'Previous month')}" ${s.ay ? '' : 'disabled'}`)}<b>${ay.toLocaleDateString(L('tr-TR', 'en-GB'), { month: 'long', year: 'numeric' })}</b>${btn('ay', '1', icon('ok'), '', `aria-label="${L('Sonraki ay', 'Next month')}" ${s.ay > 0 ? 'disabled' : ''}`)}</div>
        <div class="ko-takvim">${[1, 2, 3, 4, 5, 6, 7].map(d => `<small>${new Date(2024, 0, d, 12).toLocaleDateString(L('tr-TR', 'en-GB'), { weekday: 'short' }).slice(0, 2)}</small>`).join('')}${gunler.map((g, i) => btn('gun', g, i + 1, `${g > s.giris && g < s.cikis ? 'ara' : ''} ${g === s.giris ? 'bas' : ''} ${g === s.cikis && !s.sec ? 'son' : ''}`, `${i ? '' : `style="grid-column:${kay + 1}"`} aria-label="${day(g, { day: 'numeric', month: 'long' })}" ${g < 0 || g > ILK || (s.sec && g <= s.giris) ? 'disabled' : ''}`)).join('')}</div>
        <div class="ko-odasec">${ODA.map(x => { const b = bosNo(s, x.id, s.giris, s.cikis), k = x.kisi >= s.kisi; return btn('odaDeg', x.id, `${img(x.foto)}<span><b>${oAd(x)}</b><small>${!k ? L(`En fazla ${x.kisi} kişi`, `Max ${x.kisi} guests`) : b ? money(x.p) : L('Dolu', 'Full')}</small></span>`, '', `aria-pressed="${s.oda === x.id}" ${b && k ? '' : 'disabled'}`); }).join('')}</div></div>
        <aside>${img(o.foto)}<h3>${oAd(o)}</h3><p>${day(s.giris, { day: 'numeric', month: 'short' })} – ${s.sec ? '…' : day(s.cikis, { day: 'numeric', month: 'short' })} · ${s.kisi} ${L('misafir', s.kisi > 1 ? 'guests' : 'guest')}</p><div class="ko-ekler">${EK.map(([id, tr, en, p]) => btn('ek', id, `<span>${L(tr, en)}</span><b>+${money(p)}</b>`, '', `aria-pressed="${!!s.ek[id]}"`)).join('')}</div>
        <dl><div><dt>${geceYaz(gece(s))}</dt><dd>${money(o.p * gece(s))}</dd></div><div class="top"><dt>${L('Toplam', 'Total')}</dt><dd>${money(tutar(s))}</dd></div></dl>${bos && o.kisi >= s.kisi && !s.sec ? btn('ayir', '', L('Rezervasyonu tamamla', 'Complete reservation'), 'ko-dugme') : `<p class="ko-uyari">${s.sec ? L('Çıkış gününü seçin.', 'Choose a check-out day.') : L('Bu oda seçtiğiniz tarihlerde dolu.', 'This room is sold out on your dates.')}</p>`}<small>${L('Ödeme otelde. 3 gün öncesine kadar ücretsiz iptal. (Örnek sitedir, rezervasyon yapılmaz.)', 'Pay at the hotel. Free cancellation until 3 days before. (Sample site, no booking is made.)')}</small></aside></div>` };
    }
  },

  act: {
    kisi(s, v) { s.kisi += +v; }, rezAc(s) { uygunOda(s); s.layer = { name: 'rez' }; }, takvimAc(s) { s.layer = { name: 'rez' }; }, ay(s, v) { s.ay += +v; },
    odaSec(s, id) { s.oda = id; s.layer = { name: 'rez' }; }, odaDeg(s, id) { s.oda = id; }, ek(s, id) { s.ek[id] = !s.ek[id]; },
    gun(s, g) { if (!s.sec) { s.giris = +g; s.cikis = +g + 1; s.sec = true; } else { s.cikis = +g; s.sec = false; uygunOda(s); } },
    ayir(s) {
      const t = tutar(s);
      s.rez.push({ id: ++s.sonNo, ad: L('Aydın', 'Watson'), no: bosNo(s, s.oda, s.giris, s.cikis), g: s.giris, c: s.cikis, yeni: true });
      s.ciro += t; s.layer = { name: 'rez', ok: true };
      return { toast: L('Rezervasyonunuz onaylandı', 'Your booking is confirmed'), panel: true };
    },
    temizle(s, n) { s.temiz[n] = !s.temiz[n]; }
  },

  panel: {
    name: ['Resepsiyon', 'Front desk'], hint: ['Giriş 14.00, çıkış 11.00.', 'Check-in 14:00, check-out 11:00.'],
    tabs: [['takvim', ['Oda takvimi', 'Room calendar']], ['kat', ['Kat hizmeti', 'Housekeeping'], s => ODA.flatMap(o => o.no).filter(n => !s.temiz[n]).length], ['gelir', ['Gelir', 'Revenue']]],
    view: {
      takvim: s => `<div class="p-bas"><div><h1>${L('Oda takvimi', 'Room calendar')}</h1><p>${L('Önümüzdeki 14 gün', 'Next 14 days')}</p></div></div>${kpi([[L('Bu gece dolu', 'Occupied tonight'), `${s.rez.filter(r => r.g <= 0 && r.c > 0).length} / 6`], [L('Bugün giriş', 'Arrivals today'), s.rez.filter(r => r.g === 0).length], [L('14 günlük doluluk', '14-day occupancy'), L('%', '') + Math.round(s.rez.reduce((t, r) => t + Math.max(0, Math.min(14, r.c) - r.g), 0) / 84 * 100) + L('', '%')]])}
        <div class="kutu ko-pano"><div class="ko-izgara"><span></span>${Array.from({ length: 14 }, (_, g) => `<small class="${g ? '' : 'bugun'}">${day(g, { weekday: 'short' })}<b>${day(g, { day: 'numeric' })}</b></small>`).join('')}${ODA.flatMap(o => o.no.map(n => [n, o])).map(([n, o], k) => `<strong style="grid-row:${k + 2}">${n}<small>${oAd(o)}</small></strong><i style="grid-row:${k + 2}"></i>${s.rez.filter(r => r.no === n && r.g < 14).map(r => `<article class="${r.yeni ? 'yeni-kart siz' : ''}" style="grid-row:${k + 2};grid-column:${r.g + 2}/${Math.min(16, r.c + 2)}">${r.ad}</article>`).join('')}`).join('')}</div></div>`,
      kat: s => `<div class="p-bas"><div><h1>${L('Kat hizmeti', 'Housekeeping')}</h1><p>${L('Bugün temizlenecek odalar', 'Rooms to clean today')}</p></div></div><div class="p-izgara">${ODA.flatMap(o => o.no.map(n => { const r = s.rez.find(x => x.no === n && x.g <= 0 && x.c > 0); return `<div class="kutu s4 ko-odakart">${img(o.foto)}<h2>${n} · ${oAd(o)}</h2><p>${r ? L(`Dolu · ${r.ad}`, `Occupied · ${r.ad}`) : L('Bu gece boş', 'Free tonight')}</p><footer>${s.temiz[n] ? tag(L('Hazır', 'Ready'), 'iyi') : tag(L('Temizlenecek', 'To clean'), 'dikkat')}${btn('temizle', n, s.temiz[n] ? L('Geri al', 'Undo') : L('Oda hazır', 'Room is ready'), `p-dugme ${s.temiz[n] ? '' : 'ana'}`)}</footer></div>`; })).join('')}</div>`,
      gelir: s => `<div class="p-bas"><div><h1>${L('Gelir', 'Revenue')}</h1><p>${L('Son altı ay', 'Last six months')}</p></div></div>${kpi([[L('Bu ay', 'This month'), money(s.ciro)], [L('Oda başı gelir', 'Revenue per room'), money(s.ciro / 6)], [L('Kendi sitesinden', 'Booked direct'), L('%61', '61%'), L('bunlara komisyon ödemediniz', 'no commission on these')]])}<div class="p-izgara"><div class="s7">${bars(L('Aylık gelir', 'Revenue per month'), [512000, 584000, 621000, 565000, 540000, s.ciro].map((v, i) => [month(i - 5), v]), money)}</div><div class="s5">${ranks(L('Rezervasyonlar nereden geliyor?', 'Where do bookings come from?'), [[L('Kendi sitesi', 'Own website'), 61], [L('Rezervasyon portalları', 'Booking portals'), 27], [L('Telefon ve mesaj', 'Phone and messages'), 12]], n => L(`%${n}`, `${n}%`))}</div></div>`
    }
  },
  film: {
    title: ['Koyak yaz reklamı', 'Koyak summer ad'], text: ['Mart ve nisanda, Bodrum’da otel arayanlara çıkıyor. Tıklayan boş odaları görüyor.', 'Runs in March and April for people looking for a hotel in Bodrum. Tapping it shows the free rooms.'],
    muzik: 'BossaBossa',
    ses: ['Bodrum’da, Gümüşlük’e on dakika uzaklıkta altı odalı bir taş otelimiz var. Denize üç dakikada yürüyorsunuz. Kahvaltı on ikiye kadar, acele eden yok. Temmuz çabuk doluyor, haberiniz olsun.', 'We run a six-room stone hotel in Bodrum, ten minutes from Gümüşlük. The sea is a three-minute walk. Breakfast goes on until noon, so there’s no rush. July fills up fast, though, so book early.'],
    post: ['Yaz takvimini açtık ☀️ Temmuz çabuk doluyor, haziran ve eylül daha sakin. Boş tarihler profildeki linkte. #koyakbodrum #gümüşlük', 'Our summer calendar is open ☀️ July fills up fast, June and September are quieter. Free dates at the link in bio. #koyakbodrum'],
    scenes: [{ text: ['Denize 3 dakika', '3 minutes to the sea'], shot: ['Plaj', 'The beach'] }, { text: ['Bahçede havuz', 'A pool in the garden'], shot: ['Havuz', 'The pool'] }, { text: ['6 odalı taş otel', 'Six-room stone hotel'], shot: ['Oda', 'The room'] }, { text: ['Şezlong ve havlu ücretsiz', 'Free sunbeds and towels'], shot: ['Bahçe', 'The garden'] }, { text: ['Kahvaltı 12.00’ye kadar', 'Breakfast until noon'], shot: ['Kahvaltı', 'Breakfast'] }, { text: ['Yaz takvimi açıldı', 'Summer dates are open'], small: ['3 gün öncesine kadar ücretsiz iptal', 'Free cancellation until 3 days before'], cta: ['Rezervasyon yap', 'Book now'], shot: ['Rezervasyon bilgisi', 'Booking details'] }]
  }
});
// Seçili oda doluysa ya da kişi sayısına küçükse uygun ilk odaya geç
function uygunOda(s) {
  const ok = o => o.kisi >= s.kisi && bosNo(s, o.id, s.giris, s.cikis);
  if (!ok(oda(s.oda))) s.oda = (ODA.find(ok) || oda(s.oda)).id;
}
