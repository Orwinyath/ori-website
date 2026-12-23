// Koyak: altı odalı Ege oteli. Tarih seçimi, müsaitlik ve fiyat tek takvimden okunur;
// siteden yapılan rezervasyon resepsiyonun oda takvimine düşer.

const ODA = [
  { id: 'tas', ad: ['Taş Oda', 'Stone Room'], p: 4500, m2: 22, kisi: 2, foto: 'turizm/oda1', no: ['101', '102', '103'], tr: 'Kalın duvarlar, serin öğleden sonralar. Avluya açılır.', en: 'Thick walls and cool afternoons. Opens onto the courtyard.', oz: [['Avlu', 'Courtyard'], ['Çift kişilik yatak', 'Double bed'], ['Yağmur duşu', 'Rain shower']] },
  { id: 'mavi', ad: ['Mavi Oda', 'Blue Room'], p: 6000, m2: 30, kisi: 3, foto: 'turizm/oda2', no: ['201', '202'], tr: 'Sabah ilk ışık buraya girer. Yüksek tavan, deniz tarafı.', en: 'The first light comes in here. High ceiling, sea side.', oz: [['Deniz tarafı', 'Sea side'], ['Yüksek tavan', 'High ceiling'], ['Küvet', 'Bathtub']] },
  { id: 'keten', ad: ['Keten Oda', 'Linen Room'], p: 7500, m2: 38, kisi: 4, foto: 'turizm/oda3', no: ['301'], tr: 'Üst katta tek başına. Kendi terası, iki kişilik hamağı var.', en: 'Alone on the top floor, with its own terrace and a hammock for two.', oz: [['Özel teras', 'Private terrace'], ['Hamak', 'Hammock'], ['Manzara', 'View']] }
];
const EK = [['tekne', 'Koylarda tekne günü', 'Boat day in the coves', 2500], ['masa', 'Bağ evinde akşam yemeği', 'Dinner at the vineyard', 1800], ['transfer', 'Havaalanı transferi', 'Airport transfer', 1500]];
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
      { id: 6, ad: 'Yıldız', no: '301', g: 2, c: 5 }, { id: 7, ad: 'Laurent', no: '101', g: 5, c: 10 }, { id: 8, ad: 'Koç', no: '201', g: 9, c: 13 }, { id: 9, ad: 'Bennett', no: '301', g: 7, c: 14 }
    ]
  }),

  site: () => `
    <header class="ko-ust"><nav>${go('ko-oda', L('Odalar', 'Rooms'))}${go('ko-sofra', L('Sofra', 'Table'))}${go('ko-koy', L('Koy', 'The cove'))}</nav><a href="#ko-giris" data-go="ko-giris" class="ko-logo">Koyak</a>${btn('rezAc', '', L('Yer ayırt', 'Reserve'), 'ko-ayirt')}</header>
    <main>
    <section class="ko-giris" id="ko-giris">${loop('turizm/kiyi', 'dolu', true)}<div><h1>${words(L('Denizin geldiği yer', 'Where the sea comes in'))}</h1><p>${L('Bodrum’un batısında, altı odalı bir taş ev.', 'A stone house with six rooms, west of Bodrum.')}</p></div></section>
    <div class="ko-cubuk">${part('cubuk')}</div>

    <section class="ko-kap ko-soz"><p data-gel>${L('Burada yapılacak çok az şey var. Yüzmek, uyumak, uzun kahvaltı etmek, sonra yine yüzmek.', 'There is very little to do here. Swim, sleep, take a long breakfast, then swim again.')}</p><div class="ko-uclu"><figure><div data-kay=".07">${img('turizm/tas', L('Mavi panjurlu taş ev', 'Stone house with blue shutters'))}</div></figure><figure><div data-kay="-.05">${loop('turizm/deniz')}</div></figure><figure><div data-kay=".04">${img('turizm/begonvil', L('Begonvilli cumba', 'Bay window with bougainvillea'))}</div></figure></div></section>

    <section class="ko-oda" id="ko-oda"><div class="ko-kap"><h2 data-gel>${L('Üç tür oda, altı anahtar', 'Three kinds of room, six keys')}</h2></div>${part('odalar')}</section>

    <section class="ko-sofra" id="ko-sofra"><div class="ko-genis"><div data-kay="-.08">${img('turizm/sofra', L('Üstten görünen serpme kahvaltı sofrası', 'Breakfast table from above'))}</div></div><div class="ko-kap"><div data-gel><h2>${L('Kahvaltı öğlene kadar sürer', 'Breakfast lasts until noon')}</h2><p>${L('Saat yok, büfe yok. Oturduğunuz an çay gelir, gerisi mutfaktan yavaş yavaş. Reçeller Ayşe Hanım’ın, zeytinler arka bahçenin.', 'No hours, no buffet. Tea arrives as you sit and the rest follows slowly from the kitchen. The jams are Ayşe’s, the olives are from the back garden.')}</p></div><figure data-gel="perde">${img('turizm/kahvalti', L('Kaşıkla uzayan peynirli mıhlama', 'Melted cheese stretching from a spoon'))}</figure></div></section>

    <section class="ko-havuz">${loop('turizm/havuz', 'dolu')}<h2 data-gel>${L('Öğleden sonra dört, kimse kalkmıyor.', 'Four in the afternoon, nobody is getting up.')}</h2></section>

    <section class="ko-kap ko-koy" id="ko-koy"><div><h2 data-gel>${L('Kapıdan koya yüz seksen adım', 'One hundred and eighty steps to the cove')}</h2><ul>${[['3′', L('Koy', 'The cove'), L('Kum ve çakıl, iskele otelin', 'Sand and pebbles, our own jetty')], ['12′', L('Köy meydanı', 'Village square'), L('Fırın, iki kahve, pazartesi pazarı', 'A bakery, two cafés, Monday market')], ['25′', 'Bodrum', L('Marina ve kale', 'Marina and castle')], ['40′', L('Havaalanı', 'Airport'), L('Transfer rezervasyona eklenebilir', 'Transfers can be added to your stay')]].map(([d, n, t], i) => `<li data-gel style="--i:${i}"><b>${d}</b><span>${n}<small>${t}</small></span></li>`).join('')}</ul></div><figure data-gel="perde">${img('turizm/koyust', L('Yelkenlilerle dolu koyun kuşbakışı görünümü', 'Aerial view of the bay with sailing boats'))}</figure></section>

    <section class="ko-son">${loop('turizm/dalga', 'dolu')}<div><h2 data-gel>${L('Anahtar kapının üstünde.', 'The key is in the door.')}</h2>${btn('rezAc', '', L('Tarih seç', 'Choose dates'), 'ko-dugme')}</div></section>
    </main>
    <footer class="ko-alt"><div class="ko-kap"><span class="ko-logo">Koyak</span><span>Bodrum, Muğla</span><span>0850 000 00 00</span><span>${L('Yıl boyu açık', 'Open all year')}</span></div></footer>`,

  parts: {
    cubuk: s => `${btn('takvimAc', '', `<small>${L('Giriş', 'Check-in')}</small><b>${day(s.giris, { weekday: 'short', day: 'numeric', month: 'long' })}</b>`)}${btn('takvimAc', '', `<small>${L('Çıkış', 'Check-out')}</small><b>${day(s.cikis, { weekday: 'short', day: 'numeric', month: 'long' })}</b>`)}<div><small>${L('Misafir', 'Guests')}</small><span class="ko-kisi">${btn('kisi', '-1', '−', '', `aria-label="${L('Misafir azalt', 'Fewer guests')}" ${s.kisi < 2 ? 'disabled' : ''}`)}<b>${s.kisi}</b>${btn('kisi', '1', '+', '', `aria-label="${L('Misafir artır', 'More guests')}" ${s.kisi > 3 ? 'disabled' : ''}`)}</span></div>${btn('rezAc', '', L('Müsait odalar', 'See free rooms'), 'ko-dugme')}`,
    odalar: s => `<div class="ko-odalar">${ODA.map((o, i) => { const bos = bosNo(s, o.id, s.giris, s.cikis), sigar = o.kisi >= s.kisi; return `<article data-gel style="--i:${i}"><figure><div>${img(o.foto, oAd(o))}</div></figure><div><h3>${oAd(o)}</h3><p>${L(o.tr, o.en)}</p><ul>${o.oz.map(x => `<li>${L(...x)}</li>`).join('')}<li>${o.m2} m²</li><li>${L(`${o.kisi} kişiye kadar`, `Up to ${o.kisi} guests`)}</li></ul><p class="ko-fiyat"><b>${money(o.p)}</b> ${L('gecelik, kahvaltı dâhil', 'per night with breakfast')}</p>${btn('odaSec', o.id, bos && sigar ? L('Bu odayı ayırt', 'Reserve this room') : !sigar ? L('Bu odaya sığmazsınız', 'Too small for your party') : L('Bu tarihte dolu, tarih değiştir', 'Full on these dates, change dates'), 'ko-bag')}</div></article>`; }).join('')}</div>`
  },

  layers: {
    rez: s => {
      const o = oda(s.oda), bos = bosNo(s, s.oda, s.giris, s.cikis);
      if (s.layer.ok) return { type: 'pencere', label: L('Rezervasyon tamam', 'Reservation confirmed'), html: `<div class="ko-tamam">${loop('turizm/deniz', 'dolu')}<div><h2>${L('Sizi bekliyoruz', 'We’ll be waiting')}</h2><p>${oAd(o)}, ${day(s.giris, { day: 'numeric', month: 'long' })} – ${day(s.cikis, { day: 'numeric', month: 'long' })}<br>${L('Rezervasyon', 'Reservation')} K-${s.sonNo}</p><a href="#panel" data-view="panel" class="ko-dugme">${L('Resepsiyonun takviminde gör', 'See it in reception’s calendar')}</a></div></div>` };
      const bas = new Date(); bas.setHours(12, 0, 0, 0);
      const ay = new Date(bas.getFullYear(), bas.getMonth() + s.ay, 1, 12), sonGun = new Date(ay.getFullYear(), ay.getMonth() + 1, 0).getDate(), kay = (ay.getDay() + 6) % 7;
      const gunler = Array.from({ length: sonGun }, (_, i) => Math.round((new Date(ay.getFullYear(), ay.getMonth(), i + 1, 12) - bas) / 864e5));
      return { type: 'pencere', label: L('Rezervasyon', 'Reservation'), html: `<div class="ko-rez"><div><h2>${s.sec ? L('Çıkış gününü seçin', 'Choose your check-out day') : L('Ne zaman?', 'When?')}</h2>
        <div class="ko-ay">${btn('ay', '-1', icon('geri'), '', `aria-label="${L('Önceki ay', 'Previous month')}" ${s.ay ? '' : 'disabled'}`)}<b>${ay.toLocaleDateString(L('tr-TR', 'en-GB'), { month: 'long', year: 'numeric' })}</b>${btn('ay', '1', icon('ok'), '', `aria-label="${L('Sonraki ay', 'Next month')}" ${s.ay > 0 ? 'disabled' : ''}`)}</div>
        <div class="ko-takvim">${[1, 2, 3, 4, 5, 6, 7].map(d => `<small>${new Date(2024, 0, d, 12).toLocaleDateString(L('tr-TR', 'en-GB'), { weekday: 'short' }).slice(0, 2)}</small>`).join('')}${gunler.map((g, i) => btn('gun', g, i + 1, `${g > s.giris && g < s.cikis ? 'ara' : ''} ${g === s.giris ? 'bas' : ''} ${g === s.cikis && !s.sec ? 'son' : ''}`, `${i ? '' : `style="grid-column:${kay + 1}"`} aria-label="${day(g, { day: 'numeric', month: 'long' })}" ${g < 0 || g > ILK || (s.sec && g <= s.giris) ? 'disabled' : ''}`)).join('')}</div>
        <div class="ko-odasec">${ODA.map(x => { const b = bosNo(s, x.id, s.giris, s.cikis), k = x.kisi >= s.kisi; return btn('odaDeg', x.id, `${img(x.foto)}<span><b>${oAd(x)}</b><small>${!k ? L('Kişi sayısı fazla', 'Too many guests') : b ? money(x.p) : L('Dolu', 'Full')}</small></span>`, '', `aria-pressed="${s.oda === x.id}" ${b && k ? '' : 'disabled'}`); }).join('')}</div></div>
        <aside>${img(o.foto)}<h3>${oAd(o)}</h3><p>${day(s.giris, { day: 'numeric', month: 'short' })} – ${s.sec ? '…' : day(s.cikis, { day: 'numeric', month: 'short' })} · ${s.kisi} ${L('misafir', s.kisi > 1 ? 'guests' : 'guest')}</p><div class="ko-ekler">${EK.map(([id, tr, en, p]) => btn('ek', id, `<span>${L(tr, en)}</span><b>+${money(p)}</b>`, '', `aria-pressed="${!!s.ek[id]}"`)).join('')}</div>
        <dl><div><dt>${geceYaz(gece(s))}</dt><dd>${money(o.p * gece(s))}</dd></div><div class="top"><dt>${L('Toplam', 'Total')}</dt><dd>${money(tutar(s))}</dd></div></dl>${bos && o.kisi >= s.kisi && !s.sec ? btn('ayir', '', L('Rezervasyonu tamamla', 'Complete reservation'), 'ko-dugme') : `<p class="ko-uyari">${s.sec ? L('Çıkış gününü seçin.', 'Choose a check-out day.') : L('Bu oda seçtiğiniz tarihte uygun değil.', 'This room isn’t available on your dates.')}</p>`}<small>${L('Demo: ödeme alınmaz.', 'Demo: no payment is taken.')}</small></aside></div>` };
    }
  },

  act: {
    kisi(s, v) { s.kisi += +v; }, rezAc(s) { uygunOda(s); s.layer = { name: 'rez' }; }, takvimAc(s) { s.layer = { name: 'rez' }; }, ay(s, v) { s.ay += +v; },
    odaSec(s, id) { s.oda = id; s.layer = { name: 'rez' }; }, odaDeg(s, id) { s.oda = id; }, ek(s, id) { s.ek[id] = !s.ek[id]; },
    gun(s, g) { if (!s.sec) { s.giris = +g; s.cikis = +g + 1; s.sec = true; } else { s.cikis = +g; s.sec = false; uygunOda(s); } },
    ayir(s) {
      const t = tutar(s);
      s.rez.push({ id: ++s.sonNo, ad: L('Siz', 'You'), no: bosNo(s, s.oda, s.giris, s.cikis), g: s.giris, c: s.cikis, yeni: true });
      s.ciro += t; s.layer = { name: 'rez', ok: true };
      return { toast: L('Rezervasyon takvime işlendi', 'Added to the room calendar'), panel: true };
    },
    temizle(s, n) { s.temiz[n] = !s.temiz[n]; }
  },

  panel: {
    name: ['Otel yönetimi', 'Hotel management'], hint: ['Siteden yer ayırtın, oda takviminde yerini alsın.', 'Reserve on the site and it fills a slot in this calendar.'],
    tabs: [['takvim', ['Oda takvimi', 'Room calendar']], ['kat', ['Kat hizmeti', 'Housekeeping'], s => ODA.flatMap(o => o.no).filter(n => !s.temiz[n]).length], ['gelir', ['Gelir', 'Revenue']]],
    view: {
      takvim: s => `<div class="p-bas"><div><h1>${L('Oda takvimi', 'Room calendar')}</h1><p>${L('Site, rezervasyon portalları ve telefon tek takvimde', 'Website, booking portals and phone in one calendar')}</p></div></div>${kpi([[L('Bu gece dolu', 'Occupied tonight'), `${s.rez.filter(r => r.g <= 0 && r.c > 0).length} / 6`], [L('Bugün giriş', 'Arrivals today'), s.rez.filter(r => r.g === 0).length], [L('14 günlük doluluk', '14-day occupancy'), L('%', '') + Math.round(s.rez.reduce((t, r) => t + Math.max(0, Math.min(14, r.c) - r.g), 0) / 84 * 100) + L('', '%')]])}
        <div class="kutu ko-pano"><div class="ko-izgara"><span></span>${Array.from({ length: 14 }, (_, g) => `<small class="${g ? '' : 'bugun'}">${day(g, { weekday: 'short' })}<b>${day(g, { day: 'numeric' })}</b></small>`).join('')}${ODA.flatMap(o => o.no.map(n => [n, o])).map(([n, o], k) => `<strong style="grid-row:${k + 2}">${n}<small>${oAd(o)}</small></strong><i style="grid-row:${k + 2}"></i>${s.rez.filter(r => r.no === n && r.g < 14).map(r => `<article class="${r.yeni ? 'yeni-kart siz' : ''}" style="grid-row:${k + 2};grid-column:${r.g + 2}/${Math.min(16, r.c + 2)}">${r.ad}</article>`).join('')}`).join('')}</div></div>`,
      kat: s => `<div class="p-bas"><div><h1>${L('Kat hizmeti', 'Housekeeping')}</h1><p>${L('Oda hazır olunca resepsiyon anında görür.', 'Reception sees it the moment a room is ready.')}</p></div></div><div class="p-izgara">${ODA.flatMap(o => o.no.map(n => { const r = s.rez.find(x => x.no === n && x.g <= 0 && x.c > 0); return `<div class="kutu s4 ko-odakart">${img(o.foto)}<h2>${n} · ${oAd(o)}</h2><p>${r ? L(`${r.ad} kalıyor`, `${r.ad} staying`) : L('Bu gece boş', 'Free tonight')}</p><footer>${s.temiz[n] ? tag(L('Hazır', 'Ready'), 'iyi') : tag(L('Temizlenecek', 'To clean'), 'dikkat')}${btn('temizle', n, s.temiz[n] ? L('Geri al', 'Undo') : L('Hazır işaretle', 'Mark ready'), `p-dugme ${s.temiz[n] ? '' : 'ana'}`)}</footer></div>`; })).join('')}</div>`,
      gelir: s => `<div class="p-bas"><div><h1>${L('Gelir', 'Revenue')}</h1><p>${L('Son altı ay', 'Last six months')}</p></div></div>${kpi([[L('Bu ay', 'This month'), money(s.ciro)], [L('Oda başı gelir', 'Revenue per room'), money(s.ciro / 6)], [L('Doğrudan rezervasyon', 'Booked direct'), L('%61', '61%'), L('komisyonsuz', 'no commission')]])}<div class="p-izgara"><div class="s7">${bars(L('Aylık gelir', 'Revenue per month'), [512000, 584000, 621000, 565000, 540000, s.ciro].map((v, i) => [month(i - 5), v]), money)}</div><div class="s5">${ranks(L('Rezervasyon kaynağı', 'Where bookings come from'), [[L('Kendi sitesi', 'Own website'), 61], [L('Rezervasyon portalları', 'Booking portals'), 27], [L('Telefon ve mesaj', 'Phone and messages'), 12]], n => L(`%${n}`, `${n}%`))}</div></div>`
    }
  },
  film: {
    title: ['Tatil kararı 15 saniyede verilir.', 'Holidays are decided in 15 seconds.'], text: ['Oda anlatmıyor, bir günü anlatıyor. Bahar başında, tatil aramalarının arttığı haftalarda gösterilmek üzere kurgulandı.', 'It doesn’t describe rooms, it describes a day. Cut for early spring, when holiday searches climb.'],
    post: ['Burada yapılacak çok az şey var. Yaz takvimi açıldı. #koyakbodrum', 'There is very little to do here. The summer calendar is open. #koyakbodrum'],
    scenes: [{ text: ['Yüz.', 'Swim.'], shot: ['Koyun suyu', 'Water in the cove'] }, { text: ['Kuru.', 'Dry off.'], shot: ['Havuz başı', 'Poolside'] }, { text: ['Uyu.', 'Sleep.'], shot: ['Öğle uykusu', 'Afternoon nap'] }, { text: ['Tekrar yüz.', 'Swim again.'], shot: ['Palmiye gölgesi', 'Palm shade'] }, { text: ['Uzun uzun ye.', 'Eat slowly.'], shot: ['Kahvaltı', 'Breakfast'] }, { text: ['Hepsi bu.', 'That’s it.'], small: ['Bodrum’da altı odalı bir taş ev', 'A six-room stone house in Bodrum'], cta: ['Yer ayırt', 'Reserve'], shot: ['Koy ve çağrı', 'The cove and the call'] }]
  }
});
// Seçili oda doluysa ya da kişi sayısına küçükse uygun ilk odaya geç
function uygunOda(s) {
  const ok = o => o.kisi >= s.kisi && bosNo(s, o.id, s.giris, s.cikis);
  if (!ok(oda(s.oda))) s.oda = (ODA.find(ok) || oda(s.oda)).id;
}
