// Narlıbağ: Urla'da bağ içinde düğün mekânı. Çift müsait tarihleri takvimden görür, davetli sayısı ve menüyle
// fiyatını hesaplar, mekânı görmek için randevu alır; tarih 7 gün opsiyonlanır ve mekânın takviminde görünür.

const MENU = [
  { id: 'kokteyl', ad: ['Kokteyl menü', 'Cocktail menu'], kisa: ['Kokteyl', 'Cocktail'], p: 1950, foto: 'dugun/sandalye', tr: 'Ayakta servis. 14 çeşit kanepe ve atıştırmalık, limonata, çay, kahve.', en: 'Served standing. 14 kinds of canapés and finger food, lemonade, tea and coffee.' },
  { id: 'yemekli', ad: ['Yemekli menü', 'Dinner menu'], kisa: ['Yemekli', 'Dinner'], p: 2750, foto: 'dugun/tabak', tr: 'Ortaya mezeler, ara sıcak, ana yemekte kuzu tandır ya da levrek. Düğün pastası fiyata dahil.', en: 'Shared meze, a hot starter, then lamb or sea bass. The wedding cake is included.' },
  { id: 'gece', ad: ['Yemekli menü ve gece ikramı', 'Dinner menu with late-night food'], kisa: ['Yemekli + gece ikramı', 'Dinner + late food'], p: 3600, foto: 'dugun/masa2', tr: 'Yemekli menüye ek olarak saat 23.30’da çorba ve köfte ekmek çıkıyor.', en: 'The dinner menu, plus soup and köfte sandwiches at 23:30.' }
];
const EKLER = [['muzik', 'Canlı müzik (4 kişilik grup)', 'Live band (four people)', 68000], ['foto', 'Fotoğraf ve video çekimi', 'Photo and video', 54000], ['cicek', 'Çiçekli nikâh takı', 'Flower arch for the ceremony', 32000], ['oda', 'Gelin ve damat için oda, 1 gece', 'Room for the couple, 1 night', 9500]];
const YIL = new Date().getFullYear() + (new Date().getMonth() > 6 ? 1 : 0);
const AYLAR = [4, 5, 6, 7, 8, 9]; // mayıs – ekim
const trh = k => new Date(YIL, Math.floor(k / 100) - 1, k % 100, 12);
const trhYaz = (k, o = { weekday: 'long', day: 'numeric', month: 'long' }) => trh(k).toLocaleDateString(L('tr-TR', 'en-GB'), o);
// Ayın cuma, cumartesi ve pazar günleri; anahtar 612 = 12 Haziran
const gunler = ay => Array.from({ length: new Date(YIL, ay + 1, 0).getDate() }, (_, i) => i + 1).filter(g => [5, 6, 0].includes(new Date(YIL, ay, g).getDay())).map(g => (ay + 1) * 100 + g);
const cmt = k => trh(k).getDay() === 6;
const DOLU = AYLAR.flatMap(a => gunler(a).filter((k, i) => (cmt(k) && a > 4 && a < 9 ? i % 4 !== 1 || a === 7 : (k * 7) % 5 === 0)));
const cmts = AYLAR.flatMap(gunler).filter(k => cmt(k) && !DOLU.includes(k));
const ILK_BOS = cmts.find(k => k > 600);
const mn = id => MENU.find(m => m.id === id);
const HAL = { gezi: [['Mekânı görecek', 'Visit booked'], 'yeni'], teklif: [['Teklif verildi', 'Quote sent'], 'dikkat'], kesin: [['Kapora alındı', 'Deposit paid'], 'iyi'] };
const kisiBasi = f => Math.round(mn(f.menu).p * (cmt(f.gun) ? 1 : .85) / 10) * 10;
const ekTop = f => EKLER.reduce((t, e) => t + (f.ek[e[0]] ? e[3] : 0), 0);
const topla = f => kisiBasi(f) * f.kisi + ekTop(f);
const bosMu = (s, k) => !DOLU.includes(k) && !s.is.some(x => x.gun === k && x.hal !== 'iptal');

ORI.basla({
  id: 'dugun', brand: 'Narlıbağ', sector: ['Düğün ve davet mekânı', 'Wedding and event venue'],
  init: () => ({
    ay: Math.floor(ILK_BOS / 100) - 1, f: { gun: ILK_BOS, kisi: 180, menu: 'yemekli', ek: {} }, sonNo: 50, foto: 0, hatir: {},
    is: [
      { id: 1, ad: 'Ece & Kerem', gun: cmts[0], kisi: 220, menu: 'gece', ek: { muzik: true }, hal: 'kesin', odenen: 2 }, { id: 2, ad: 'Lara & Tuna', gun: cmts[1], kisi: 140, menu: 'yemekli', ek: { cicek: true, foto: true }, hal: 'teklif', odenen: 0 },
      { id: 3, ad: 'Melis & Arda', gun: cmts.at(-1), kisi: 300, menu: 'yemekli', ek: { muzik: true, foto: true }, hal: 'kesin', odenen: 1 }
    ]
  }),

  site: () => `
    <header class="nb-ust">${menu([go('nb-tarih', L('Müsait tarihler', 'Available dates')), go('nb-yer', L('Mekânımız', 'The venue')), go('nb-menu', L('Menüler', 'Menus')), go('nb-gun', L('Düğün programı', 'The day'))], go('nb-tarih', L('Fiyat al', 'Get a price'), 'nb-dugme'), '0232 000 00 00<br>Yağcılar, Urla')}<a href="#nb-giris" data-go="nb-giris" class="nb-logo">Narlıbağ</a>${go('nb-tarih', L('Fiyat al', 'Get a price'), 'nb-sag')}${menuBtn()}</header>
    <main>
    <section class="nb-giris" id="nb-giris">${loop('dugun/acilis', 'dolu', true)}<div><h1>${words(L('Urla’da\nkır düğünü', 'Vineyard\nweddings'))}</h1><p>${L('Yağcılar’da, bağın içinde açık hava düğün mekânı. 100 ile 400 kişi arası, yemekli ya da kokteyl.', 'An open-air venue among the vines in Yağcılar, Urla. 100 to 400 guests, seated dinner or cocktail.')}</p>${go('nb-tarih', L('Müsait tarihlere bakın', 'See available dates'), 'nb-dugme')}</div></section>

    <section class="nb-tarih kap" id="nb-tarih"><div class="nb-tbas"><h2 data-gel>${L(`${YIL} tarihleri ve fiyatlar`, `Dates and prices for ${YIL}`)}</h2><p data-gel>${L('Takvimden bir gün seçip davetli sayısını girin, toplam fiyatı görün. Cuma ve pazar günleri %15 daha uygun.', 'Pick a day, enter your guest count and see the total. Fridays and Sundays are 15% cheaper.')}</p></div><div class="nb-hesap">${part('takvim')}${part('fiyat')}</div></section>

    <section class="nb-yer" id="nb-yer"><figure class="nb-genis"><div data-kay="-.07">${img('dugun/salon', L('Çimenlikte, ışıkların altında kurulmuş uzun düğün masası', 'Long wedding table on the lawn under string lights'))}</div></figure><div class="kap nb-iki"><h2 data-gel>${L('Mekânımız', 'The venue')}</h2><p data-gel>${L('Çim bahçemiz 400, taş avlumuz 180 kişilik. Yağmur ihtimaline karşı aynı büyüklükte kapalı salonumuz da var. Havaya düğün günü saat 12.00’de bakıp karar veriyoruz, salona geçersek fark almıyoruz. Günde tek düğün yapıyoruz, yani o gün mekânda başka davet olmuyor.', 'The lawn seats 400 and the stone courtyard 180. If it rains, there is an indoor hall of the same size. We check the weather at noon on the day, and moving inside costs nothing extra. We only do one wedding a day, so there is never another party next door.')}</p></div>
      <div class="nb-dizi kap"><figure data-gel="perde">${img('dugun/bahce', L('Tuğla duvarlı taş avluda uzun masalar', 'Long tables in the brick courtyard'))}</figure><figure data-gel="perde">${loop('dugun/masa-v')}</figure><figure data-gel="perde">${img('dugun/uzun2', L('Ağaçların altında kurulmuş masa', 'Table set under the trees'))}</figure></div>
      <dl class="kap nb-bilgi" data-gel>${[['120 araç', '120 cars', 'Otopark, vale dahil', 'Parking, valet included'], ['2 oda', '2 rooms', 'Gelin ve damat odası', 'Rooms to get ready in'], ['24.00', 'Midnight', 'Bahçede müzik bitiş saati', 'Music outside ends'], ['45 dk', '45 min', 'Konak’tan arabayla', 'By car from Konak']].map(([a, b, c, d]) => `<div><dt>${L(c, d)}</dt><dd>${L(a, b)}</dd></div>`).join('')}</dl></section>

    <section class="nb-menu" id="nb-menu"><div class="kap"><h2 data-gel>${L('Düğün menüleri', 'Wedding menus')}</h2>${MENU.map(m => `<article data-gel><figure>${img(m.foto, L(...m.ad))}</figure><h3>${L(...m.ad)}</h3><p>${L(m.tr, m.en)}</p><p class="nb-kb"><b>${money(m.p)}</b>${L('kişi başı, cumartesi', 'per person, Saturday')}</p>${btn('menuSec', m.id, L('Bu menüyü seç', 'Choose this menu'), 'nb-bag')}</article>`).join('')}<p class="nb-tat">${L('Sözleşmeden sonra iki kişilik menü tadımı yapıyoruz, ücret almıyoruz. Vejetaryen, vegan ya da glutensiz yiyecek misafiriniz varsa bir hafta önceden haber vermeniz yeterli.', 'After you sign we do a menu tasting for two, free of charge. If any guests are vegetarian, vegan or gluten-free, just let us know a week ahead.')}</p></div></section>

    <section class="nb-gun kap" id="nb-gun"><figure>${loop('dugun/dans-v')}</figure><div><h2 data-gel>${L('Örnek düğün programı', 'A typical wedding day')}</h2><ol>${[['14.00', 'Hazırlık', 'Getting ready', 'Gelin ve damat odası açılır. Kuaförünüz ve fotoğrafçınız buraya gelebilir.', 'Your rooms open. Your hairdresser and photographer can come here.'], ['18.30', 'Karşılama', 'Welcome', 'Misafirlere taş avluda limonata ve kanepe ikram edilir.', 'Guests have lemonade and canapés in the stone courtyard.'], ['19.30', 'Nikâh', 'Ceremony', 'Bağın önünde kıyılır. Nikâh memurunun saatini biz takip ederiz.', 'In front of the vines. We make sure the registrar is on time.'], ['20.30', 'Yemek', 'Dinner', 'Masalara servis başlar. İlk dans genelde yemekten sonra olur.', 'Dinner is served. The first dance usually comes after the meal.'], ['24.00', 'After party', 'After-party', 'Bahçede müzik biter, isteyenler salonda devam eder. İzmir servisi 00.30’da kalkar.', 'Music ends outside and carries on in the hall. The shuttle to İzmir leaves at 00:30.']].map(([t, a, b, c, d]) => `<li data-gel><time>${L(t, t.replace('.', ':'))}</time><div><h3>${L(a, b)}</h3><p>${L(c, d)}</p></div></li>`).join('')}</ol></div></section>

    <section class="nb-soz"><div class="kap"><blockquote data-gel><p>${L('Sabah yağmur yağınca çok panikledik, Selin Hanım öğlen arayıp salonu hazırladıklarını söyledi. Akşam hiçbir aksilik olmadı, yemekleri hâlâ soran var. Yol gece biraz karanlık, misafirlerinize konum atın.', 'It rained that morning and we panicked, but Selin called at noon to say the hall was ready. Nothing went wrong in the evening and people still ask about the food. The road is a bit dark at night, so send your guests the location.')}</p><footer>${L('Ece ve Mert, eylülde evlendiler, 210 kişi', 'Ece and Mert, married in September, 210 guests')}</footer></blockquote></div></section>
    <section class="nb-son">${img('dugun/pasta', '', 'dolu')}<div><h2 data-gel>${L('Mekânı yerinde görün', 'See it in person')}</h2><p>${L('Haftanın her günü randevuyla gezdiriyoruz, yaklaşık 40 dakika sürüyor.', 'We show couples around by appointment, any day of the week. It takes about 40 minutes.')}</p>${btn('geziAc', '', L('Randevu al', 'Book a visit'), 'nb-dugme')}</div></section>
    </main>
    <footer class="nb-alt"><div class="kap"><span class="nb-logo">Narlıbağ</span><span>Yağcılar, Urla, İzmir</span><span>0232 000 00 00</span></div></footer>`,

  parts: {
    takvim: s => `<div class="nb-takvim"><div class="nb-aylar">${AYLAR.map(a => btn('ay', a, new Date(YIL, a, 1).toLocaleDateString(L('tr-TR', 'en-GB'), { month: 'long' }), '', `aria-pressed="${s.ay === a}"`)).join('')}</div>
      <div class="nb-gunler"><small>${L('Cuma', 'Friday')}</small><small>${L('Cumartesi', 'Saturday')}</small><small>${L('Pazar', 'Sunday')}</small>${gunler(s.ay).map((k, i) => { const bos = bosMu(s, k), siz = s.is.some(x => x.siz && x.gun === k); return btn('gun', k, `<b>${k % 100}</b><small>${siz ? L('Size opsiyonlu', 'On hold for you') : bos ? cmt(k) ? L('Müsait', 'Available') : L('Müsait, %15 indirimli', 'Available, 15% off') : L('Dolu', 'Booked')}</small>`, siz ? 'siz' : '', `aria-pressed="${s.f.gun === k}" aria-label="${trhYaz(k)}" ${i ? '' : `style="grid-column:${[5, 6, 0].indexOf(trh(k).getDay()) + 1}"`} ${bos ? '' : 'disabled'}`); }).join('')}</div></div>`,
    fiyat: s => {
      const f = s.f;
      return `<div class="nb-fiyat"><p class="nb-secili">${trhYaz(f.gun)}</p>
        <label for="nbKisi">${L('Davetli sayısı', 'Number of guests')}<output>${f.kisi}</output></label><input id="nbKisi" type="range" min="100" max="400" step="10" value="${f.kisi}" data-bind="kisi" style="--d:${(f.kisi - 100) / 3}%">
        <div class="nb-msec" role="group" aria-label="${L('Menü', 'Menu')}">${MENU.map(m => btn('menu_', m.id, L(...m.kisa), '', `aria-pressed="${f.menu === m.id}"`)).join('')}</div>
        <ul>${EKLER.map(([id, tr, en, p]) => `<li>${btn('ek', id, `<i>${icon('onay')}</i><span>${L(tr, en)}</span><b>${money(p)}</b>`, '', `aria-pressed="${!!f.ek[id]}"`)}</li>`).join('')}</ul>
        <dl><div><dt>${L(`${f.kisi} kişi × ${money(kisiBasi(f))}`, `${f.kisi} guests × ${money(kisiBasi(f))}`)}</dt><dd>${money(kisiBasi(f) * f.kisi)}</dd></div>${ekTop(f) ? `<div><dt>${L('Ekler', 'Extras')}</dt><dd>${money(ekTop(f))}</dd></div>` : ''}<div class="nb-top"><dt>${L('Toplam', 'Total')}</dt><dd>${money(topla(f))}</dd></div></dl>
        ${bosMu(s, f.gun) ? btn('geziAc', '', L('Mekânı görmek için randevu al', 'Book a visit'), 'nb-dugme') : `<p class="nb-ayrildi">${icon('onay')}${L('Bu tarihi 7 gün sizin için opsiyonladık', 'We’re holding this date for you for 7 days')}</p>`}<small>${L('Fiyata masa, sandalye, servis ekibi, ses sistemi ve KDV dahildir.', 'Includes tables, chairs, waiting staff, sound system and VAT.')}</small></div>`;
    }
  },

  layers: {
    gezi: s => (s.layer.ok
      ? { type: 'pencere nb-pencere', label: L('Randevunuz alındı', 'Your visit is booked'), html: `<div class="nb-oldu">${img('dugun/cift')}<div><h2>${L('Randevunuz alındı', 'Your visit is booked')}</h2><p>${L(`${day(s.layer.g, { weekday: 'long', day: 'numeric', month: 'long' })} günü saat ${s.layer.t}’${s.layer.t === '15.00' ? 'te' : 'de'} sizi bekliyoruz. Konumu mesajla gönderdik. ${trhYaz(s.f.gun)} için 7 gün opsiyon koyduk, bu sürede o günü başkasına vermiyoruz.`, `See you on ${day(s.layer.g, { weekday: 'long', day: 'numeric', month: 'long' })} at ${vakit(s.layer.t)}. We’ve texted you the location. We’ll also hold ${trhYaz(s.f.gun)} for 7 days, so nobody else can take it.`)}</p>${btn('close', '', L('Tamam', 'Done'), 'nb-dugme')}</div></div>` }
      : { type: 'pencere nb-pencere', label: L('Mekânı görmek için randevu', 'Book a visit'), html: `<form class="nb-form" data-submit="gezi"><h2>${L('Mekânı ne zaman görmek istersiniz?', 'When would you like to see the venue?')}</h2><p>${L(`${trhYaz(s.f.gun)}, ${s.f.kisi} kişi, ${money(topla(s.f))}`, `${trhYaz(s.f.gun)}, ${s.f.kisi} guests, ${money(topla(s.f))}`)}</p>
        <fieldset><legend>${L('Gün', 'Day')}</legend>${[2, 3, 5].map((g, i) => `<label><input type="radio" name="g" value="${g}" ${i ? '' : 'checked'}><span>${day(g, { weekday: 'short', day: 'numeric', month: 'short' })}</span></label>`).join('')}</fieldset><fieldset><legend>${L('Saat', 'Time')}</legend>${['11.00', '15.00', '18.00'].map((t, i) => `<label><input type="radio" name="t" value="${L(t, t.replace('.', ':'))}" ${i ? '' : 'checked'}><span>${L(t, t.replace('.', ':'))}</span></label>`).join('')}</fieldset>
        <label class="nb-alan">${L('İsimleriniz', 'Your names')}<input name="ad" maxlength="40" autocomplete="off" placeholder="${L('Ayşe & Can', 'Emma & Jack')}"></label><label class="nb-alan">${L('Telefon', 'Phone')}<input name="tel" maxlength="20" inputmode="tel" autocomplete="off" placeholder="05xx xxx xx xx"></label><button class="nb-dugme">${L('Randevu al', 'Book the visit')}</button><small>${L('Örnek sitedir, randevu oluşturulmaz.', 'Sample site, no visit is booked.')}</small></form>` })
  },

  act: {
    ay(s, a) { s.ay = +a; }, gun(s, k) { s.f.gun = +k; }, kisi(s, v) { s.f.kisi = +v; }, menu_(s, id) { s.f.menu = id; }, ek(s, id) { s.f.ek[id] = !s.f.ek[id]; }, geziAc(s) { if (bosMu(s, s.f.gun)) s.layer = { name: 'gezi' }; else document.getElementById('nb-tarih').scrollIntoView(); },
    menuSec(s, id) { s.f.menu = id; document.getElementById('nb-tarih').scrollIntoView(); },
    gezi(s, v) {
      s.is.unshift({ id: s.sonNo++, ad: v.ad.trim() || L('Ayşe & Can', 'Emma & Jack'), gun: s.f.gun, kisi: s.f.kisi, menu: s.f.menu, ek: { ...s.f.ek }, hal: 'gezi', odenen: 0, gezi: [+v.g, v.t], siz: true, yeni: true });
      s.pay = Math.floor(s.f.gun / 100) - 1; s.layer = { name: 'gezi', ok: true, g: +v.g, t: v.t };
      return { toast: L('Randevunuz alındı', 'Your visit is booked'), panel: true };
    },
    pay(s, a) { s.pay = +a; },
    teklif(s, id) { const x = s.is.find(i => i.id === +id); x.hal = 'teklif'; x.yeni = false; return { toast: L(`${x.ad} için ${money(topla(x))} teklif gönderildi`, `Quote of ${money(topla(x))} sent to ${x.ad}`) }; },
    kapora(s, id) { const x = s.is.find(i => i.id === +id); x.hal = 'kesin'; x.odenen = 1; return { toast: L(`${trhYaz(x.gun)} kesinleşti`, `${trhYaz(x.gun)} is confirmed`) }; },
    tahsil(s, id) { const x = s.is.find(i => i.id === +id); x.odenen++; return { toast: L(`${money(topla(x) * [.2, .4, .4][x.odenen - 1])} tahsil edildi`, `${money(topla(x) * [.2, .4, .4][x.odenen - 1])} received`) }; }
  },

  panel: {
    name: ['Düğün takvimi', 'Wedding diary'], hint: ['Günde bir düğün. Sezon mayıs – ekim.', 'One wedding a day. Season May – October.'],
    tabs: [['talep', ['Görüşmeler', 'Enquiries'], s => s.is.filter(x => x.hal === 'gezi').length], ['takvim', ['Takvim', 'Calendar']], ['odeme', ['Ödemeler', 'Payments']]],
    view: {
      talep: s => `<div class="p-bas"><div><h1>${L('Görüşmeler', 'Enquiries')}</h1><p>${L('Randevu alanlar, teklif bekleyenler, kapora verenler', 'Visits booked, quotes sent, deposits paid')}</p></div></div><div class="nb-cift">${s.is.map(x => `<article class="kutu ${x.yeni ? 'yeni-kart' : ''}"><header><h2>${esc(x.ad)}</h2>${tag(L(...HAL[x.hal][0]), HAL[x.hal][1])}</header><p class="nb-ptarih">${trhYaz(x.gun)}</p><p>${L(`${x.kisi} kişi, ${L(...mn(x.menu).ad)}`, `${x.kisi} guests, ${L(...mn(x.menu).ad)}`)}${EKLER.filter(e => x.ek[e[0]]).map(e => `, ${L(e[1], e[2]).toLocaleLowerCase(L('tr', 'en'))}`).join('')}</p>${x.gezi ? `<p>${L(`Görüşme: ${day(x.gezi[0], { weekday: 'long' })} ${x.gezi[1]}`, `Visit: ${day(x.gezi[0], { weekday: 'long' })} ${x.gezi[1]}`)}</p>` : ''}<footer><strong>${money(topla(x))}</strong>${x.hal === 'gezi' ? btn('teklif', x.id, L('Teklif gönder', 'Send quote'), 'p-dugme ana') : x.hal === 'teklif' ? btn('kapora', x.id, L('Kapora alındı', 'Deposit received'), 'p-dugme ana') : ''}</footer></article>`).join('')}</div>`,
      takvim: s => { const a = s.pay ?? 5, g = gunler(a), n = g.filter(k => !bosMu(s, k)).length; return `<div class="p-bas"><div><h1>${new Date(YIL, a, 1).toLocaleDateString(L('tr-TR', 'en-GB'), { month: 'long', year: 'numeric' })}</h1><p>${L(`Hafta sonları: ${n} gün dolu, ${g.length - n} gün boş`, `Weekends: ${n} days booked, ${g.length - n} free`)}</p></div><div class="nb-pay">${AYLAR.map(x => btn('pay', x, new Date(YIL, x, 1).toLocaleDateString(L('tr-TR', 'en-GB'), { month: 'short' }), 'p-dugme', `aria-pressed="${a === x}"`)).join('')}</div></div>
        <div class="nb-pgun">${g.map((k, i) => { const x = s.is.find(z => z.gun === k); return `<div class="${x ? x.hal : DOLU.includes(k) ? 'kesin' : ''} ${x?.yeni ? 'yeni-kart' : ''}" ${i ? '' : `style="grid-column:${[5, 6, 0].indexOf(trh(k).getDay()) + 1}"`}><b>${k % 100}</b><small>${trhYaz(k, { weekday: 'short' })}</small><p>${x ? `${esc(x.ad)}<br>${x.kisi} ${L('kişi', 'guests')}` : DOLU.includes(k) ? L('Düğün var', 'Wedding') : L('Boş', 'Free')}</p></div>`; }).join('')}</div>`; },
      odeme: s => { const l = s.is.filter(x => x.hal === 'kesin'); return `<div class="p-bas"><div><h1>${L('Ödemeler', 'Payments')}</h1><p>${L('%20 kapora, düğünden 60 gün önce %40, kalanı düğün haftası', '20% deposit, 40% sixty days before, the rest in the week of the wedding')}</p></div></div>${kpi([[L('Kesinleşen düğün', 'Confirmed weddings'), DOLU.length + l.length], [L('Sezon cirosu', 'Season revenue'), money(11840000 + l.reduce((t, x) => t + topla(x), 0))], [L('Siteden gelen', 'From the website'), L('%64', '64%')]])}<div class="p-izgara"><div class="kutu s7"><ul class="liste nb-od">${l.map(x => `<li><div><b>${esc(x.ad)}</b><small>${trhYaz(x.gun)}, ${money(topla(x))}</small><span class="nb-dilim">${[20, 40, 40].map((y, i) => `<i style="flex:${y}" class="${i < x.odenen ? 'odendi' : ''}">${L(`%${y}`, `${y}%`)}</i>`).join('')}</span></div>${x.odenen < 3 ? btn('tahsil', x.id, L('Ödeme alındı', 'Payment received'), 'p-dugme ana') : tag(L('Borcu yok', 'Paid in full'), 'iyi')}</li>`).join('')}</ul></div><div class="s5">${ranks(L('En çok seçilen menü', 'Most chosen menu'), MENU.map((m, i) => [L(...m.ad), [22, 51, 27][i]]), n => L(`%${n}`, `${n}%`))}</div></div>`; }
    }
  },
  film: {
    title: ['Narlıbağ tanıtım videosu', 'Narlıbağ promo video'], text: ['Instagram’da, İzmir’de yaşayan yeni nişanlı çiftlere gösteriliyor. Tıklayan müsait tarihlere gidiyor.', 'Shown on Instagram to newly engaged couples in İzmir. Tapping it opens the available dates.'],
    muzik: 'There is Romance',
    ses: ['Urla’da, bağın içinde kır düğünü yapıyoruz. Yüz kişilik de olur, dört yüz kişilik de. Günde tek düğün alıyoruz, mekân bütün gece sizin. Müsait tarihler ve fiyatlar sitemizde, bir bakın.', 'We do vineyard weddings in Urla, for anything from a hundred to four hundred guests. We only take one wedding a day, so the place is yours all night. Have a look at our website for available dates and prices.'],
    post: [`${YIL} tarihlerimiz açıldı. Haziran ve eylül cumartesileri çabuk doluyor, kalan günler ve fiyatlar profildeki linkte. #urladüğün #kırdüğünü #izmirdüğünmekanları`, `Our ${YIL} dates are open. Saturdays in June and September go fast. Remaining dates and prices at the link in bio. #urla #vineyardwedding`],
    scenes: [{ text: ['Urla’da kır düğünü', 'Vineyard weddings in Urla'], shot: ['Bahçe', 'The garden'] }, { text: ['100 ile 400 kişi arası', '100 to 400 guests'], shot: ['Yemek', 'Dinner'] }, { text: ['Günde tek düğün', 'One wedding a day'], shot: ['Yüzük', 'The ring'] }, { text: ['Yemekli ya da kokteyl', 'Seated dinner or cocktail'], shot: ['Gece', 'The evening'] }, { text: ['Bahçede müzik 24.00’e kadar', 'Music outside until midnight'], shot: ['İlk dans', 'First dance'] }, { text: [`${YIL} tarihleri açıldı`, `${YIL} dates are open`], small: ['Müsait günler ve fiyatlar sitemizde', 'Available days and prices on our website'], cta: ['Fiyat al', 'Get a price'], shot: ['Işıklar altında', 'Under the lights'] }]
  }
});
