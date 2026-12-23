// Narlıbağ: Urla'da bağ içinde düğün mekânı. Çift boş tarihleri takvimden görür, kişi sayısı ve menüyle
// fiyatını hesaplar, gezi randevusu ister; tarih mekânın takviminde "gezecek" olarak ayrılır.

const MENU = [
  { id: 'kokteyl', ad: ['Kokteyl', 'Cocktail'], p: 1950, foto: 'dugun/sandalye', tr: 'Ayakta ikram, 14 çeşit küçük tabak, limonata ve kahve köşesi.', en: 'Standing reception with 14 small plates, lemonade and a coffee corner.' },
  { id: 'sofra', ad: ['Uzun sofra', 'Long table'], p: 2750, foto: 'dugun/tabak', tr: 'Paylaşmalı Ege mezeleri, kuzu tandır ya da levrek, düğün pastası.', en: 'Aegean meze to share, slow-roast lamb or sea bass, and the wedding cake.' },
  { id: 'gece', ad: ['Uzun gece', 'Long night'], p: 3600, foto: 'dugun/masa2', tr: 'Uzun sofranın tamamı, gece yarısı sıcakları ve açık mangal.', en: 'Everything in Long table, plus midnight bites and an open grill.' }
];
const EKLER = [['muzik', 'Canlı müzik, 4 kişi', 'Live band of four', 68000], ['foto', 'Fotoğraf ve video', 'Photo and video', 54000], ['cicek', 'Çiçekli tören kemeri', 'Floral ceremony arch', 32000], ['oda', 'Gelin ve damat için gece konaklaması', 'Overnight stay for the couple', 9500]];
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
const HAL = { gezi: [['Gezecek', 'Visiting'], 'yeni'], teklif: [['Teklif gönderildi', 'Quote sent'], 'dikkat'], kesin: [['Kapora alındı', 'Deposit paid'], 'iyi'] };
const kisiBasi = f => Math.round(mn(f.menu).p * (cmt(f.gun) ? 1 : .85) / 10) * 10;
const ekTop = f => EKLER.reduce((t, e) => t + (f.ek[e[0]] ? e[3] : 0), 0);
const topla = f => kisiBasi(f) * f.kisi + ekTop(f);
const bosMu = (s, k) => !DOLU.includes(k) && !s.is.some(x => x.gun === k && x.hal !== 'iptal');

ORI.basla({
  id: 'dugun', brand: 'Narlıbağ', sector: ['Düğün ve davet mekânı', 'Wedding and event venue'],
  init: () => ({
    ay: Math.floor(ILK_BOS / 100) - 1, f: { gun: ILK_BOS, kisi: 180, menu: 'sofra', ek: {} }, sonNo: 50, foto: 0, hatir: {},
    is: [
      { id: 1, ad: 'Ece & Kerem', gun: cmts[0], kisi: 220, menu: 'gece', ek: { muzik: true }, hal: 'kesin', odenen: 2 }, { id: 2, ad: 'Lara & Tuna', gun: cmts[1], kisi: 140, menu: 'sofra', ek: { cicek: true, foto: true }, hal: 'teklif', odenen: 0 },
      { id: 3, ad: 'Melis & Arda', gun: cmts.at(-1), kisi: 300, menu: 'sofra', ek: { muzik: true, foto: true }, hal: 'kesin', odenen: 1 }
    ]
  }),

  site: () => `
    <header class="nb-ust">${menu([go('nb-tarih', L('Boş tarihler', 'Free dates')), go('nb-yer', L('Mekân', 'The venue')), go('nb-menu', L('Menüler', 'Menus')), go('nb-gun', L('Düğün günü', 'The day'))], go('nb-tarih', L('Tarih ve fiyat', 'Dates and prices'), 'nb-dugme'), `0232 000 00 00<br>${L('Yağcılar, Urla', 'Yağcılar, Urla')}`)}<a href="#nb-giris" data-go="nb-giris" class="nb-logo">Narlıbağ</a>${go('nb-tarih', L('Tarih ve fiyat', 'Dates and prices'), 'nb-sag')}${menuBtn()}</header>
    <main>
    <section class="nb-giris" id="nb-giris">${loop('dugun/acilis', 'dolu', true)}<div><h1>${words(L('Düğününüz bağda olsun', 'Get married in the vineyard'))}</h1><p>${L('Urla’da, asırlık ağaçların altında. 100 ile 400 kişi arası.', 'Under old trees in Urla, for 100 to 400 guests.')}</p>${go('nb-tarih', L('Boş tarihlere bak', 'See free dates'), 'nb-dugme')}</div></section>

    <section class="nb-tarih kap" id="nb-tarih"><div class="nb-tbas"><h2 data-gel>${L(`${YIL} yazında hangi gün?`, `Which day in summer ${YIL}?`)}</h2><p data-gel>${L('Bir gün seçin, kişi sayısını ayarlayın. Fiyat hemen değişir, gizli kalem çıkmaz.', 'Pick a day and set your guest count. The price updates as you go, with nothing hidden.')}</p></div><div class="nb-hesap">${part('takvim')}${part('fiyat')}</div></section>

    <section class="nb-yer" id="nb-yer"><figure class="nb-genis"><div data-kay="-.07">${img('dugun/salon', L('Çimenlikte, ışıkların altında kurulmuş uzun düğün masası', 'Long wedding table on the lawn under string lights'))}</div></figure><div class="kap nb-iki"><h2 data-gel>${L('Çimenlik, taş avlu ve yağmur için kapalı salon', 'A lawn, a stone courtyard and a hall for rainy days')}</h2><p data-gel>${L('Aynı gün ikinci bir düğün almıyoruz. Saat 14.00’ten gece 01.00’e kadar bütün bahçe sizin. Hava bozarsa karar saat 12.00’de verilir, masalar salona kurulur, ek ücret yok.', 'We never take a second wedding on the same day. From 14:00 until 01:00 the whole garden is yours. If the weather turns, we decide by noon and set the tables in the hall at no extra cost.')}</p></div>
      <div class="nb-dizi kap"><figure data-gel="perde">${img('dugun/bahce', L('Tuğla duvarlı taş avluda uzun masalar', 'Long tables in the brick courtyard'))}</figure><figure data-gel="perde">${loop('dugun/masa-v')}</figure><figure data-gel="perde">${img('dugun/uzun2', L('Ağaçların altında kurulmuş masa', 'Table set under the trees'))}</figure></div>
      <dl class="kap nb-bilgi" data-gel>${[['120 araç', '120 cars', 'Otopark, vale dahil', 'Parking, valet included'], ['2 oda', '2 rooms', 'Hazırlık için, klimalı', 'For getting ready, air-conditioned'], ['01.00', '01:00', 'Müzik bitiş saati', 'Music ends'], ['35 dk', '35 min', 'İzmir merkezden', 'From central İzmir']].map(([a, b, c, d]) => `<div><dt>${L(c, d)}</dt><dd>${L(a, b)}</dd></div>`).join('')}</dl></section>

    <section class="nb-menu" id="nb-menu"><div class="kap"><h2 data-gel>${L('Sofrada ne var?', 'What’s on the table?')}</h2>${MENU.map(m => `<article data-gel><figure>${img(m.foto, L(...m.ad))}</figure><h3>${L(...m.ad)}</h3><p>${L(m.tr, m.en)}</p><p class="nb-kb"><b>${money(m.p)}</b>${L('kişi başı, cumartesi', 'per person, Saturday')}</p>${btn('menuSec', m.id, L('Bununla hesapla', 'Use in my quote'), 'nb-bag')}</article>`).join('')}<p class="nb-tat">${L('Kesin karardan önce iki kişilik tadım yemeği bizden. Vejetaryen, vegan ve glutensiz tabak ek ücretsiz.', 'We’ll host a tasting dinner for two before you decide. Vegetarian, vegan and gluten-free plates cost nothing extra.')}</p></div></section>

    <section class="nb-gun kap" id="nb-gun"><figure>${loop('dugun/dans-v')}</figure><div><h2 data-gel>${L('Düğün günü nasıl geçer?', 'How the day goes')}</h2><ol>${[['14.00', 'Hazırlık', 'Getting ready', 'Odalarınız açılır, hafif bir öğle yemeği hazır olur.', 'Your rooms open and a light lunch is waiting.'], ['18.30', 'Karşılama', 'Welcome', 'Misafirler avluda limonata ve küçük tabaklarla karşılanır.', 'Guests arrive in the courtyard to lemonade and small plates.'], ['19.30', 'Tören', 'Ceremony', 'Gün batımına yakın, bağın önünde.', 'Close to sunset, in front of the vines.'], ['20.30', 'Yemek', 'Dinner', 'Masalara servis başlar, ilk dans yemekten sonra.', 'Dinner is served, with the first dance after.'], ['01.00', 'Kapanış', 'Last song', 'Misafir servisleri İzmir’e kalkar.', 'Shuttles leave for İzmir.']].map(([t, a, b, c, d]) => `<li data-gel><time>${L(t, t.replace('.', ':'))}</time><div><h3>${L(a, b)}</h3><p>${L(c, d)}</p></div></li>`).join('')}</ol></div></section>

    <section class="nb-soz"><div class="kap"><blockquote data-gel><p>${L('Sabah yağmur yağdı, saat 12’de bizi arayıp salona geçiyoruz dediler. Misafirler geldiğinde sanki hep öyle planlanmış gibiydi.', 'It rained in the morning. They called at noon to say we were moving inside. When the guests arrived it looked as if it had been planned that way all along.')}</p><footer>${L('Ece ve Mert, eylül düğünü, 210 kişi', 'Ece and Mert, September wedding, 210 guests')}</footer></blockquote></div></section>
    <section class="nb-son">${img('dugun/pasta', '', 'dolu')}<div><h2 data-gel>${L('Gelin, birlikte gezelim', 'Come and walk around with us')}</h2><p>${L('Gezi yaklaşık kırk dakika sürer, kahvesi bizden.', 'A visit takes about forty minutes, coffee included.')}</p>${go('nb-tarih', L('Tarih seçip randevu alın', 'Pick a date and book a visit'), 'nb-dugme')}</div></section>
    </main>
    <footer class="nb-alt"><div class="kap"><span class="nb-logo">Narlıbağ</span><span>Yağcılar, Urla, İzmir</span><span>0232 000 00 00</span></div></footer>`,

  parts: {
    takvim: s => `<div class="nb-takvim"><div class="nb-aylar">${AYLAR.map(a => btn('ay', a, new Date(YIL, a, 1).toLocaleDateString(L('tr-TR', 'en-GB'), { month: 'long' }), '', `aria-pressed="${s.ay === a}"`)).join('')}</div>
      <div class="nb-gunler"><small>${L('Cuma', 'Friday')}</small><small>${L('Cumartesi', 'Saturday')}</small><small>${L('Pazar', 'Sunday')}</small>${gunler(s.ay).map((k, i) => { const bos = bosMu(s, k), siz = s.is.some(x => x.siz && x.gun === k); return btn('gun', k, `<b>${k % 100}</b><small>${siz ? L('Sizin için ayrıldı', 'Held for you') : bos ? cmt(k) ? L('Boş', 'Free') : L('Boş, %15 indirimli', 'Free, 15% less') : L('Dolu', 'Booked')}</small>`, siz ? 'siz' : '', `aria-pressed="${s.f.gun === k}" aria-label="${trhYaz(k)}" ${i ? '' : `style="grid-column:${[5, 6, 0].indexOf(trh(k).getDay()) + 1}"`} ${bos ? '' : 'disabled'}`); }).join('')}</div></div>`,
    fiyat: s => {
      const f = s.f;
      return `<div class="nb-fiyat"><p class="nb-secili">${trhYaz(f.gun)}</p>
        <label for="nbKisi">${L('Kaç kişi?', 'How many guests?')}<output>${f.kisi}</output></label><input id="nbKisi" type="range" min="100" max="400" step="10" value="${f.kisi}" data-bind="kisi" style="--d:${(f.kisi - 100) / 3}%">
        <div class="nb-msec" role="group" aria-label="${L('Menü', 'Menu')}">${MENU.map(m => btn('menu_', m.id, L(...m.ad), '', `aria-pressed="${f.menu === m.id}"`)).join('')}</div>
        <ul>${EKLER.map(([id, tr, en, p]) => `<li>${btn('ek', id, `<i>${icon('onay')}</i><span>${L(tr, en)}</span><b>${money(p)}</b>`, '', `aria-pressed="${!!f.ek[id]}"`)}</li>`).join('')}</ul>
        <dl><div><dt>${L(`${f.kisi} kişi × ${money(kisiBasi(f))}`, `${f.kisi} guests × ${money(kisiBasi(f))}`)}</dt><dd>${money(kisiBasi(f) * f.kisi)}</dd></div>${ekTop(f) ? `<div><dt>${L('Ekler', 'Extras')}</dt><dd>${money(ekTop(f))}</dd></div>` : ''}<div class="nb-top"><dt>${L('Toplam', 'Total')}</dt><dd>${money(topla(f))}</dd></div></dl>
        ${bosMu(s, f.gun) ? btn('geziAc', '', L('Gezi randevusu al', 'Book a visit'), 'nb-dugme') : `<p class="nb-ayrildi">${icon('onay')}${L('Bu tarih 7 gün sizin için ayrıldı', 'This date is held for you for 7 days')}</p>`}<small>${L('Bahçe, masa, sandalye, servis ekibi ve ses sistemi dahil. KDV dahildir.', 'Garden, tables, chairs, service team and sound system included. VAT included.')}</small></div>`;
    }
  },

  layers: {
    gezi: s => (s.layer.ok
      ? { type: 'pencere nb-pencere', label: L('Tarihiniz ayrıldı', 'Your date is held'), html: `<div class="nb-oldu">${img('dugun/cift')}<div><h2>${L('Tarihiniz ayrıldı', 'Your date is held')}</h2><p>${L(`${trhYaz(s.f.gun)} gününü 7 gün boyunca kimseye vermiyoruz. ${day(s.layer.g, { weekday: 'long', day: 'numeric', month: 'long' })} saat ${s.layer.t}’te görüşmek üzere.`, `We’ll keep ${trhYaz(s.f.gun)} for you for 7 days. See you on ${day(s.layer.g, { weekday: 'long', day: 'numeric', month: 'long' })} at ${s.layer.t}.`)}</p>${btn('close', '', L('Tamam', 'Done'), 'nb-dugme')}</div></div>` }
      : { type: 'pencere nb-pencere', label: L('Gezi randevusu', 'Book a visit'), html: `<form class="nb-form" data-submit="gezi"><h2>${L('Ne zaman gezmek istersiniz?', 'When would you like to visit?')}</h2><p>${L(`${trhYaz(s.f.gun)}, ${s.f.kisi} kişi, ${money(topla(s.f))}`, `${trhYaz(s.f.gun)}, ${s.f.kisi} guests, ${money(topla(s.f))}`)}</p>
        <fieldset><legend>${L('Gün', 'Day')}</legend>${[2, 3, 5].map((g, i) => `<label><input type="radio" name="g" value="${g}" ${i ? '' : 'checked'}><span>${day(g, { weekday: 'short', day: 'numeric', month: 'short' })}</span></label>`).join('')}</fieldset><fieldset><legend>${L('Saat', 'Time')}</legend>${['11.00', '15.00', '18.00'].map((t, i) => `<label><input type="radio" name="t" value="${L(t, t.replace('.', ':'))}" ${i ? '' : 'checked'}><span>${L(t, t.replace('.', ':'))}</span></label>`).join('')}</fieldset>
        <label class="nb-alan">${L('Adlarınız', 'Your names')}<input name="ad" maxlength="40" autocomplete="off" placeholder="${L('Ayşe & Can', 'Emma & Jack')}"></label><label class="nb-alan">${L('Telefon', 'Phone')}<input name="tel" maxlength="20" inputmode="tel" autocomplete="off" placeholder="05xx xxx xx xx"></label><button class="nb-dugme">${L('Randevuyu onayla', 'Confirm visit')}</button><small>${L('Örnek sitedir, randevu oluşturulmaz.', 'Sample site, no visit is booked.')}</small></form>` })
  },

  act: {
    ay(s, a) { s.ay = +a; }, gun(s, k) { s.f.gun = +k; }, kisi(s, v) { s.f.kisi = +v; }, menu_(s, id) { s.f.menu = id; }, ek(s, id) { s.f.ek[id] = !s.f.ek[id]; }, geziAc(s) { s.layer = { name: 'gezi' }; },
    menuSec(s, id) { s.f.menu = id; document.getElementById('nb-tarih').scrollIntoView(); },
    gezi(s, v) {
      s.is.unshift({ id: s.sonNo++, ad: v.ad.trim() || L('Ayşe & Can', 'Emma & Jack'), gun: s.f.gun, kisi: s.f.kisi, menu: s.f.menu, ek: { ...s.f.ek }, hal: 'gezi', odenen: 0, gezi: [+v.g, v.t], siz: true, yeni: true });
      s.pay = Math.floor(s.f.gun / 100) - 1; s.layer = { name: 'gezi', ok: true, g: +v.g, t: v.t };
      return { toast: L('Randevunuz alındı, tarih ayrıldı', 'Visit booked, date held'), panel: true };
    },
    pay(s, a) { s.pay = +a; },
    teklif(s, id) { const x = s.is.find(i => i.id === +id); x.hal = 'teklif'; x.yeni = false; return { toast: L(`${x.ad} için ${money(topla(x))} teklif gönderildi`, `Quote of ${money(topla(x))} sent to ${x.ad}`) }; },
    kapora(s, id) { const x = s.is.find(i => i.id === +id); x.hal = 'kesin'; x.odenen = 1; return { toast: L(`${trhYaz(x.gun)} kesinleşti`, `${trhYaz(x.gun)} is confirmed`) }; },
    tahsil(s, id) { const x = s.is.find(i => i.id === +id); x.odenen++; return { toast: L(`${money(topla(x) * [.2, .4, .4][x.odenen - 1])} tahsil edildi`, `${money(topla(x) * [.2, .4, .4][x.odenen - 1])} received`) }; }
  },

  panel: {
    name: ['Davet yönetimi', 'Event management'], hint: ['Günde tek davet. Sezon mayıs – ekim.', 'One event a day. Season May – October.'],
    tabs: [['talep', ['Çiftler', 'Couples'], s => s.is.filter(x => x.hal === 'gezi').length], ['takvim', ['Takvim', 'Calendar']], ['odeme', ['Ödemeler', 'Payments']]],
    view: {
      talep: s => `<div class="p-bas"><div><h1>${L('Çiftler', 'Couples')}</h1><p>${L('Geziden kaporaya kadar herkes burada', 'Everyone from first visit to deposit')}</p></div></div><div class="nb-cift">${s.is.map(x => `<article class="kutu ${x.yeni ? 'yeni-kart' : ''}"><header><h2>${esc(x.ad)}</h2>${tag(L(...HAL[x.hal][0]), HAL[x.hal][1])}</header><p class="nb-ptarih">${trhYaz(x.gun)}</p><p>${L(`${x.kisi} kişi, ${L(...mn(x.menu).ad)}`, `${x.kisi} guests, ${L(...mn(x.menu).ad)}`)}${EKLER.filter(e => x.ek[e[0]]).map(e => `, ${L(e[1], e[2]).toLocaleLowerCase(L('tr', 'en'))}`).join('')}</p>${x.gezi ? `<p>${L(`Gezi: ${day(x.gezi[0], { weekday: 'long' })} ${x.gezi[1]}`, `Visit: ${day(x.gezi[0], { weekday: 'long' })} ${x.gezi[1]}`)}</p>` : ''}<footer><strong>${money(topla(x))}</strong>${x.hal === 'gezi' ? btn('teklif', x.id, L('Teklif gönder', 'Send quote'), 'p-dugme ana') : x.hal === 'teklif' ? btn('kapora', x.id, L('Kapora alındı', 'Deposit received'), 'p-dugme ana') : ''}</footer></article>`).join('')}</div>`,
      takvim: s => { const a = s.pay ?? 5, g = gunler(a), n = g.filter(k => !bosMu(s, k)).length; return `<div class="p-bas"><div><h1>${new Date(YIL, a, 1).toLocaleDateString(L('tr-TR', 'en-GB'), { month: 'long', year: 'numeric' })}</h1><p>${L(`${g.length} hafta sonu gününün ${n} tanesi dolu`, `${n} of ${g.length} weekend days booked`)}</p></div><div class="nb-pay">${AYLAR.map(x => btn('pay', x, new Date(YIL, x, 1).toLocaleDateString(L('tr-TR', 'en-GB'), { month: 'short' }), 'p-dugme', `aria-pressed="${a === x}"`)).join('')}</div></div>
        <div class="nb-pgun">${g.map((k, i) => { const x = s.is.find(z => z.gun === k); return `<div class="${x ? x.hal : DOLU.includes(k) ? 'kesin' : ''} ${x?.yeni ? 'yeni-kart' : ''}" ${i ? '' : `style="grid-column:${[5, 6, 0].indexOf(trh(k).getDay()) + 1}"`}><b>${k % 100}</b><small>${trhYaz(k, { weekday: 'short' })}</small><p>${x ? `${esc(x.ad)}<br>${x.kisi} ${L('kişi', 'guests')}` : DOLU.includes(k) ? L('Davet var', 'Event booked') : L('Boş', 'Free')}</p></div>`; }).join('')}</div>`; },
      odeme: s => { const l = s.is.filter(x => x.hal === 'kesin'); return `<div class="p-bas"><div><h1>${L('Ödemeler', 'Payments')}</h1><p>${L('Kapora %20, davetten 60 gün önce %40, davet haftası %40', '20% deposit, 40% sixty days before, 40% in the week of the event')}</p></div></div>${kpi([[L('Kesinleşen davet', 'Confirmed events'), DOLU.length + l.length], [L('Sezon cirosu', 'Season revenue'), money(11840000 + l.reduce((t, x) => t + topla(x), 0))], [L('Kendi sitesinden gelen', 'From the website'), L('%64', '64%')]])}<div class="p-izgara"><div class="kutu s7"><ul class="liste nb-od">${l.map(x => `<li><div><b>${esc(x.ad)}</b><small>${trhYaz(x.gun)}, ${money(topla(x))}</small><span class="nb-dilim">${[20, 40, 40].map((y, i) => `<i style="flex:${y}" class="${i < x.odenen ? 'odendi' : ''}">${L(`%${y}`, `${y}%`)}</i>`).join('')}</span></div>${x.odenen < 3 ? btn('tahsil', x.id, L('Sıradaki ödendi', 'Mark next as paid'), 'p-dugme ana') : tag(L('Tamamı ödendi', 'Paid in full'), 'iyi')}</li>`).join('')}</ul></div><div class="s5">${ranks(L('En çok seçilen menü', 'Most chosen menu'), MENU.map((m, i) => [L(...m.ad), [22, 51, 27][i]]), n => L(`%${n}`, `${n}%`))}</div></div>`; }
    }
  },
  film: {
    title: ['Narlıbağ: düğününüz bağda', 'Narlıbağ: a vineyard wedding'], text: ['Kış aylarında, İzmir ve çevresinde nişanlanan çiftlere gösterilir. Son ekrandan boş tarihlere geçilir.', 'Runs in winter for newly engaged couples in and around İzmir. The last screen leads to the free dates.'],
    muzik: 'There is Romance',
    ses: ['Asırlık ağaçların altında uzun bir sofra, sevdikleriniz ve ilk dansınız. Narlıbağ, Urla’da yüz ile dört yüz kişilik düğünler için hazır. Boş tarihleri internetten görün, gelin birlikte gezelim.', 'A long table under old trees, the people you love, and your first dance. Narlıbağ, in Urla, hosts weddings for one hundred to four hundred guests. See the free dates online, then come and walk around with us.'],
    post: [`${YIL} yazı için tarihler açıldı. Boş günleri ve fiyatı profildeki linkten görün, gelin birlikte gezelim. #narlıbağ #urladüğün #kırdüğünü`, `Summer ${YIL} dates are open. See free days and prices at the link in bio, then come and visit. #narlibag #vineyardwedding`],
    scenes: [{ text: ['Uzun bir sofra', 'A long table'], shot: ['Bahçe', 'The garden'] }, { text: ['Sevdikleriniz', 'The people you love'], shot: ['Yemek', 'Dinner'] }, { text: ['Ve siz', 'And you two'], shot: ['Yüzük', 'The ring'] }, { text: ['Urla’da, ağaçların altında', 'Under the trees in Urla'], shot: ['Gece', 'The evening'] }, { text: ['100 ile 400 kişi arası', '100 to 400 guests'], shot: ['İlk dans', 'First dance'] }, { text: ['Gelin, birlikte gezelim', 'Come and visit'], small: ['Boş tarihler sitemizde', 'Free dates on our website'], cta: ['Tarihlere bak', 'See dates'], shot: ['Işıklar altında', 'Under the lights'] }]
  }
});
