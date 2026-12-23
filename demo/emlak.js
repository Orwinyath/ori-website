// Eşik: emlak ofisi. Arama, ilan detayı, kredi hesabı ve talep formu; talep, danışmanın müşteri takibine düşer.

const ILAN = [
  { id: 'a', no: 'E-214', tip: 'satilik', semt: 'Mavişehir', il: 'İzmir', oda: '3+1', m2: 142, kat: '7 / 12', yil: 2021, p: 18500000, tr: 'Gün batımına bakan köşe daire', en: 'Corner flat facing the sunset', trD: 'Salon ve mutfak tek hacim, iki cepheden ışık alır. Yatak odaları sessiz tarafta.', enD: 'Living room and kitchen in one volume, lit from two sides. Bedrooms are on the quiet side.', foto: ['a1', 'a2', 'a3', 'dis1'], yer: [[['Vapur iskelesi', 'Ferry pier'], 9], [['Tramvay', 'Tram'], 4], [['Okul', 'School'], 6]], danisman: 'Selim' },
  { id: 'b', no: 'E-198', tip: 'satilik', semt: 'Alsancak', il: 'İzmir', oda: '3+1', m2: 165, kat: '2 / 5', yil: 1968, p: 22000000, tr: 'Yüksek tavanlı, şömineli daire', en: 'High ceilings and a fireplace', trD: '2023’te yenilendi. Orijinal kapılar korundu, tesisat baştan çekildi.', enD: 'Renovated in 2023. The original doors were kept and all services replaced.', foto: ['b1', 'b2', 'b3', 'dis2'], yer: [[['Kordon', 'Waterfront'], 5], [['Metro', 'Metro'], 7], [['Pazar', 'Market'], 3]], danisman: 'Nehir' },
  { id: 'c', no: 'E-221', tip: 'satilik', semt: 'Urla', il: 'İzmir', oda: '4+1', m2: 310, kat: ['2 katlı', '2 floors'], yil: 2019, p: 48000000, tr: 'Zeytinlik içinde açık planlı ev', en: 'Open-plan house in an olive grove', trD: 'Çift yükseklikte salon, 900 m² bahçe, güneş paneli.', enD: 'Double-height living room, 900 m² garden, solar panels.', foto: ['c1', 'c3', 'c2'], yer: [[['Sahil', 'Beach'], 11], [['Sanat Sokağı', 'Art Street'], 8], [['Otoyol', 'Motorway'], 6]], danisman: 'Nehir' },
  { id: 'd', no: 'E-207', tip: 'satilik', semt: 'Balat', il: 'İstanbul', oda: '2+1', m2: 98, kat: '3 / 4', yil: 1932, p: 16250000, tr: 'Dört metre pencereli loft', en: 'Loft with four-metre windows', trD: 'Eski atölye binası. Tuğla duvar, döküm radyatör, sabah ışığı.', enD: 'A former workshop. Brick walls, cast-iron radiators, morning light.', foto: ['d1', 'd2', 'd3'], yer: [[['Haliç', 'Golden Horn'], 4], [['Tramvay', 'Tram'], 6], [['Vapur', 'Ferry'], 9]], danisman: 'Arda' },
  { id: 'e', no: 'E-230', tip: 'kiralik', semt: 'Moda', il: 'İstanbul', oda: '2+1', m2: 110, kat: '4 / 6', yil: 2016, p: 65000, tr: 'Adalı mutfaklı, eşyalı daire', en: 'Furnished flat with island kitchen', trD: 'Eşyalı. Aidata ısınma dâhil, evcil hayvan kabul edilir.', enD: 'Furnished. Heating included in the service charge, pets welcome.', foto: ['e1', 'e2', 'e3'], yer: [[['Moda sahili', 'Moda shore'], 5], [['Metro', 'Metro'], 10], [['Park', 'Park'], 3]], danisman: 'Arda' },
  { id: 'f', no: 'E-233', tip: 'kiralik', semt: 'Bostanlı', il: 'İzmir', oda: '2+1', m2: 95, kat: '5 / 8', yil: 2022, p: 40000, tr: 'Balkonlu, ilk kullanım daire', en: 'Brand-new flat with balcony', trD: 'Geniş yatak odası, kapalı otopark, bisiklet yoluna bir sokak.', enD: 'Large bedroom, covered parking, one street from the bike path.', foto: ['f1', 'f2', 'f3'], yer: [[['Sahil', 'Shore'], 4], [['Tramvay', 'Tram'], 3], [['Pazar', 'Market'], 8]], danisman: 'Selim' }
];
const il = id => ILAN.find(x => x.id === id);
const baslik = x => L(x.tr, x.en);
const fiyat = x => `${money(x.p)}${x.tip === 'kiralik' ? L(' / ay', ' / month') : ''}`;
const ef = n => `emlak/${n}`;
const suz = s => ILAN.filter(x => x.tip === s.tip && (!s.il || x.il === s.il) && (!s.oda || x.oda === s.oda));
// Eşit taksitli kredi: P · r / (1 − (1 + r)^−n)
const taksit = (tutar, oran, ay) => tutar * oran / (1 - (1 + oran) ** -ay);
const ASAMA = () => [L('Yeni', 'New'), L('Arandı', 'Called'), L('Gezecek', 'Viewing'), L('Teklif', 'Offer')];
const uyan = (s, t) => ILAN.filter(x => x.tip === t.tip && x.p <= t.butce && (!t.il || x.il === t.il) && x.id !== t.ilan);

ORI.basla({
  id: 'emlak', brand: 'Eşik', sector: ['Emlak', 'Real estate'],
  init: () => ({
    tip: 'satilik', il: '', oda: '', fav: {}, pesinat: 50, vade: 120, oran: 2.8, ev: { m2: 110, semt: 48000 },
    goruntu: { a: 412, b: 388, c: 291, d: 530, e: 624, f: 347 }, sayi: { a: 6, b: 5, c: 2, d: 9, e: 11, f: 4 },
    talep: [
      { id: 1, ad: 'Cem Ö.', ilan: 'd', asama: 1, tip: 'satilik', butce: 19000000, il: '', saat: ['Dün', 'Yesterday'] }, { id: 2, ad: 'Aylin R.', ilan: 'a', asama: 2, tip: 'satilik', butce: 23000000, il: 'İzmir', saat: ['Dün', 'Yesterday'] },
      { id: 3, ad: 'Mina & Can', ilan: 'e', asama: 0, tip: 'kiralik', butce: 70000, il: '', saat: ['2 saat önce', '2 hours ago'] }, { id: 4, ad: 'Haluk D.', ilan: 'b', asama: 3, tip: 'satilik', butce: 21500000, il: 'İzmir', saat: ['3 gün önce', '3 days ago'] }
    ], sonId: 5, onerildi: {}
  }),

  site: () => `
    <header class="es-ust"><a href="#es-giris" data-go="es-giris" class="es-logo"><i></i>eşik</a><nav>${go('es-ilan', L('İlanlar', 'Listings'))}${go('es-gez', L('Videolu gezi', 'Video tour'))}${go('es-sat', L('Evinizi satın', 'Sell your home'))}</nav>${part('fav')}</header>
    <main>
    <section class="es-giris" id="es-giris">${loop('emlak/salon', 'dolu', true)}<div class="es-tabela"><h1>${words(L('Kapıdan girince anlarsın.', 'You’ll know at the door.'))}</h1>${part('arama')}</div></section>

    <section class="es-kap" id="es-ilan">${part('ilanlar')}</section>

    <section class="es-gez" id="es-gez"><div class="es-kap"><figure>${loop('emlak/gezinti')}</figure><div><h2 data-gel>${L('Yirmi iki saniyede bir ev', 'A home in twenty-two seconds')}</h2><p data-gel>${L('Her ilanda kesintisiz bir gezi videosu var. Koridorun ne kadar dar olduğunu da görürsünüz, ışığın nereden geldiğini de.', 'Every listing has one unbroken walkthrough. You see how narrow the hallway is and where the light comes from.')}</p><dl>${[[L('%40', '40%'), L('daha az boşa gezi', 'fewer wasted viewings')], ['4K', L('dikey ve yatay çekim', 'vertical and wide footage')], [L('48 sa', '48 h'), L('çekimden yayına', 'from shoot to live')]].map(([b, t], i) => `<div data-gel style="--i:${i}"><dt>${b}</dt><dd>${t}</dd></div>`).join('')}</dl></div></div></section>

    <section class="es-kap es-semt"><h2 data-gel>${L('Sokağı da satıyoruz', 'We sell the street, too')}</h2><div>${[['dis2', 'Alsancak', L('Kordon’a beş dakika. Akşamları gürültülü, sabahları fırın kokulu.', 'Five minutes from the waterfront. Loud at night, smells of bread in the morning.')], ['c3', 'Urla', L('Bağ, zeytin, atölye. Kışın da yaşayan bir yer.', 'Vineyards, olives, studios. Alive in winter too.')], ['f2', 'Bostanlı', L('Bisiklet yolu, tramvay, çocuk parkı. Yeni binalar burada.', 'Bike lane, tram, playgrounds. The new buildings are here.')]].map(([f, n, t], i) => `<article data-gel style="--i:${i}"><figure><div data-kay="${[.05, -.05, .04][i]}">${img(ef(f), n)}</div></figure><h3>${n}</h3><p>${t}</p></article>`).join('')}</div></section>

    <section class="es-sat" id="es-sat"><div class="es-kap"><div><h2 data-gel>${L('Eviniz ne eder?', 'What is your home worth?')}</h2><p data-gel>${L('Metrekareyi kaydırın, semti seçin. Bu kaba bir aralık; kesin değer için gelip ölçüyoruz.', 'Slide the size, pick the area. It’s a rough range; for the real figure we come and measure.')}</p></div>${part('deger')}</div></section>
    </main>
    <footer class="es-alt"><div class="es-kap"><p class="es-dev">eşik</p><ul><li>İzmir, Alsancak</li><li>İstanbul, Karaköy</li><li>0850 000 00 00</li><li>${L('Taşınmaz ticareti yetki belgesi: demo', 'Licence number: demo')}</li></ul></div></footer>`,

  parts: {
    fav: s => { const n = Object.values(s.fav).filter(Boolean).length; return btn('favAc', '', `${icon('kalp')}${L('Kaydettiklerim', 'Saved')} <b>${n}</b>`, 'es-fav'); },
    arama: s => `<div class="es-ara"><div class="es-tip" role="group">${[['satilik', L('Satılık', 'Buy')], ['kiralik', L('Kiralık', 'Rent')]].map(([id, n]) => btn('tip', id, n, '', `aria-pressed="${s.tip === id}"`)).join('')}</div>
      <label>${L('Şehir', 'City')}<select data-bind="ilSec"><option value="">${L('Tümü', 'All')}</option>${['İzmir', 'İstanbul'].map(x => `<option ${s.il === x ? 'selected' : ''}>${x}</option>`).join('')}</select></label>
      <label>${L('Oda', 'Rooms')}<select data-bind="odaSec"><option value="">${L('Farketmez', 'Any')}</option>${['2+1', '3+1', '4+1'].map(x => `<option ${s.oda === x ? 'selected' : ''}>${x}</option>`).join('')}</select></label>
      ${go('es-ilan', suz(s).length ? L(`${suz(s).length} evi göster`, `Show ${suz(s).length} homes`) : L('Uyan ev yok', 'No match'), 'es-dugme')}</div>`,
    ilanlar: s => { const l = suz(s); return `<header class="es-ibas"><h2>${s.tip === 'satilik' ? L('Satılık evler', 'Homes for sale') : L('Kiralık evler', 'Homes to rent')}</h2><div class="es-tip" role="group">${[['satilik', L('Satılık', 'Buy')], ['kiralik', L('Kiralık', 'Rent')]].map(([id, n]) => btn('tip', id, n, '', `aria-pressed="${s.tip === id}"`)).join('')}</div></header>
      ${l.length ? `<ul class="es-liste">${l.map((x, i) => `<li data-gel style="--i:${i % 2}"><button type="button" class="es-kart" data-act="ac" data-arg="${x.id}"><figure>${img(ef(x.foto[0]), baslik(x))}${img(ef(x.foto[1]), '')}</figure><span class="es-kunye"><b>${fiyat(x)}</b><strong>${baslik(x)}</strong><small>${x.semt}, ${x.il}</small><em><i>${x.oda}</i><i>${x.m2} m²</i><i>${Array.isArray(x.kat) ? isim(x.kat) : `${L('Kat', 'Floor')} ${x.kat}`}</i></em></span></button>${btn('fav', x.id, icon('kalp'), 'es-kalp', `aria-pressed="${!!s.fav[x.id]}" aria-label="${baslik(x)}: ${L('kaydet', 'save')}"`)}</li>`).join('')}</ul>` : `<p class="es-yok">${L('Bu aramaya uyan ev şu an yok.', 'No home matches this search right now.')} ${btn('temizle', '', L('Filtreleri temizle', 'Clear filters'), 'es-bag')}</p>`}`; },
    deger: s => { const v = s.ev.m2 * s.ev.semt * 2.6; return `<div class="es-deger"><label>${L('Semt', 'Area')}<select data-bind="evSemt">${[[48000, 'Mavişehir'], [52000, 'Alsancak'], [58000, 'Urla'], [64000, 'Balat'], [72000, 'Moda']].map(([d, n]) => `<option value="${d}" ${s.ev.semt === d ? 'selected' : ''}>${n}</option>`).join('')}</select></label><label>${L('Brüt alan', 'Gross size')} <b>${s.ev.m2} m²</b><input type="range" min="45" max="320" step="5" value="${s.ev.m2}" data-bind="evM2"></label><p><small>${L('Tahmini aralık', 'Estimated range')}</small>${money(Math.round(v * .92 / 250000) * 250000)}<br>${money(Math.round(v * 1.1 / 250000) * 250000)}</p>${btn('degerIste', '', L('Ücretsiz değerleme iste', 'Request a free valuation'), 'es-dugme')}</div>`; }
  },

  layers: {
    ilan: (s, k) => {
      const x = il(k.id), kredi = x.p * (1 - s.pesinat / 100);
      return { type: 'pencere', label: baslik(x), html: `<div class="es-detay"><div class="es-galeri"><figure>${img(ef(x.foto[k.f]), `${baslik(x)} ${k.f + 1}`)}</figure><div>${x.foto.map((f, i) => btn('foto', i, img(ef(f)), '', `aria-label="${L('Fotoğraf', 'Photo')} ${i + 1}" aria-pressed="${k.f === i}"`)).join('')}</div></div>
        <div class="es-bilgi"><div><small>${x.no} · ${x.semt}, ${x.il}</small><h2>${baslik(x)}</h2><p>${L(x.trD, x.enD)}</p>
          <dl class="es-olcu">${[[L('Oda', 'Rooms'), x.oda], [L('Brüt', 'Gross'), `${x.m2} m²`], [L('Kat', 'Floor'), isim(x.kat)], [L('Yapım', 'Built'), x.yil]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
          <h3>${L('Yürüyerek', 'On foot')}</h3><ul class="es-yol">${x.yer.map(([n, d]) => `<li><span>${L(...n)}</span><i style="width:${d * 6}%"></i><b>${d} ${L('dk', 'min')}</b></li>`).join('')}</ul></div>
        <aside><p class="es-fiyat">${fiyat(x)}</p>${x.tip === 'satilik' ? `<div class="es-kredi"><h3>${L('Kredi hesabı', 'Mortgage')}</h3><label>${L('Peşinat', 'Deposit')} <b>${percentYaz(s.pesinat)}</b><input type="range" min="20" max="80" step="5" value="${s.pesinat}" data-bind="pesinat"></label><label>${L('Vade', 'Term')} <b>${s.vade} ${L('ay', 'months')}</b><input type="range" min="24" max="120" step="12" value="${s.vade}" data-bind="vade"></label><label>${L('Aylık faiz', 'Monthly rate')} <b>${percentYaz(s.oran)}</b><input type="range" min="1" max="4.5" step="0.1" value="${s.oran}" data-bind="oran"></label><p><span>${L('Aylık taksit', 'Monthly payment')}</span><b>${money(taksit(kredi, s.oran / 100, s.vade))}</b></p><small>${L('Örnek hesaptır, faiz oranını siz belirlersiniz.', 'Illustrative only; you set the rate.')}</small></div>` : ''}
          ${k.ok ? `<div class="es-ok">${icon('onay')}<b>${L(`${x.danisman} bugün arayacak`, `${x.danisman} will call today`)}</b><a href="#panel" data-view="panel" class="es-bag">${L('Danışmanın ekranını gör', 'See the agent’s screen')}</a></div>` : `<form data-submit="talep"><label>${L('Adınız', 'Name')}<input name="ad" required maxlength="40" autocomplete="off" value="${L('Zeynep A.', 'Emma W.')}"></label><button class="es-dugme">${L('Evi görmek istiyorum', 'Arrange a viewing')}</button><small>${L('Demo: bilgi gönderilmez.', 'Demo: nothing is sent.')}</small></form>`}</aside></div></div>` };
    },
    fav: s => { const l = ILAN.filter(x => s.fav[x.id]); return { type: 'cekmece', label: L('Kaydettiklerim', 'Saved'), html: `<h2>${L('Kaydettikleriniz', 'Saved homes')}</h2>${l.length ? `<ul class="es-kayit">${l.map(x => `<li>${btn('ac', x.id, `${img(ef(x.foto[0]))}<span><b>${fiyat(x)}</b>${baslik(x)}<small>${x.semt} · ${x.oda} · ${x.m2} m²</small></span>`)}</li>`).join('')}</ul>` : `<p class="bos">${L('Kalp simgesine dokunduğunuz evler burada birikir.', 'Homes you tap the heart on are kept here.')}</p>`}` }; }
  },

  act: {
    tip(s, v) { s.tip = v; }, ilSec(s, v) { s.il = v; }, odaSec(s, v) { s.oda = v; }, temizle(s) { s.il = s.oda = ''; },
    ac(s, id) { s.goruntu[id]++; s.layer = { name: 'ilan', id, f: 0 }; }, foto(s, i) { s.layer.f = +i; },
    fav(s, id) { s.fav[id] = !s.fav[id]; }, favAc(s) { s.layer = { name: 'fav' }; },
    pesinat(s, v) { s.pesinat = +v; }, vade(s, v) { s.vade = +v; }, oran(s, v) { s.oran = +v; }, evM2(s, v) { s.ev.m2 = +v; }, evSemt(s, v) { s.ev.semt = +v; },
    talep(s, v) { const x = il(s.layer.id); s.talep.unshift({ id: s.sonId++, ad: v.ad.trim() || L('Misafir', 'Guest'), ilan: x.id, asama: 0, tip: x.tip, butce: x.p * 1.25, il: '', saat: ['Şimdi', 'Now'], yeni: true }); s.sayi[x.id]++; s.layer.ok = true; return { toast: L('Talep danışmana düştü', 'The agent has your request'), panel: true }; },
    degerIste(s) { s.talep.unshift({ id: s.sonId++, ad: L('Yeni mal sahibi', 'New homeowner'), ilan: null, m2: s.ev.m2, asama: 0, tip: 'satilik', butce: 0, saat: ['Şimdi', 'Now'], yeni: true }); return { toast: L('Değerleme talebi alındı', 'Valuation requested'), panel: true }; },
    ilerle(s, id) { const t = s.talep.find(x => x.id === +id); t.yeni = false; t.asama = Math.min(3, t.asama + 1); },
    oner(s, a) { s.onerildi[a] = true; return { toast: L('İlan bağlantısı mesaja hazır', 'Listing link ready to send') }; }
  },

  panel: {
    name: ['Müşteri takibi', 'Client tracking'], hint: ['Bir ilanda “Evi görmek istiyorum” deyin, talep buraya düşsün.', 'Ask to view a home and the request lands here.'],
    tabs: [['talep', ['Talepler', 'Requests'], s => s.talep.filter(t => !t.asama).length], ['esles', ['Eşleşmeler', 'Matches']], ['ilan', ['İlan başarısı', 'Listing results']]],
    view: {
      talep: s => `<div class="p-bas"><div><h1>${L('Talepler', 'Requests')}</h1><p>${L('Site, ilan portalları ve telefon tek sırada', 'Website, portals and phone in one place')}</p></div></div><div class="es-tahta">${ASAMA().map((n, a) => { const l = s.talep.filter(t => t.asama === a); return `<section><h2>${n}<span>${l.length}</span></h2>${l.map(t => { const x = t.ilan && il(t.ilan); return `<article class="${t.yeni ? 'yeni-kart' : ''}">${x ? img(ef(x.foto[0])) : ''}<b>${esc(t.ad)}</b><p>${x ? `${baslik(x)}<br>${fiyat(x)}` : L(`${t.m2} m² için değerleme`, `Valuation for ${t.m2} m²`)}</p><footer><small>${L(...t.saat)}</small>${a < 3 ? btn('ilerle', t.id, [L('Arandı', 'Called'), L('Gezi planla', 'Book viewing'), L('Teklif geldi', 'Offer in')][a], `p-dugme ${a ? '' : 'ana'}`) : tag(L('Görüşülüyor', 'Negotiating'), 'dikkat')}</footer></article>`; }).join('') || `<p class="bos">${L('Boş', 'Empty')}</p>`}</section>`; }).join('')}</div>`,
      esles: s => `<div class="p-bas"><div><h1>${L('Kime ne önerilir?', 'Who might like what?')}</h1><p>${L('Bütçe ve şehre göre otomatik eşleşen ilanlar', 'Listings matched by budget and city')}</p></div></div><div class="p-izgara">${s.talep.filter(t => t.ilan).map(t => `<div class="kutu s6"><h2>${esc(t.ad)}<small class="es-butce">${L('Bütçe', 'Budget')} ${money(t.butce)}</small></h2><ul class="liste">${uyan(s, t).map(x => `<li>${img(ef(x.foto[0]))}<div><b>${baslik(x)}</b><small>${x.semt} · ${fiyat(x)}</small></div>${btn('oner', `${t.id}-${x.id}`, s.onerildi[`${t.id}-${x.id}`] ? L('Önerildi', 'Sent') : L('Öner', 'Suggest'), 'p-dugme', s.onerildi[`${t.id}-${x.id}`] ? 'disabled' : '')}</li>`).join('') || `<li class="bos">${L('Şu an uyan başka ilan yok', 'No other match right now')}</li>`}</ul></div>`).join('')}</div>`,
      ilan: s => { const g = Object.values(s.goruntu).reduce((a, b) => a + b, 0), t = Object.values(s.sayi).reduce((a, b) => a + b, 0); return `<div class="p-bas"><div><h1>${L('İlan başarısı', 'Listing results')}</h1><p>${L('Son 30 gün', 'Last 30 days')}</p></div></div>${kpi([[L('Görüntülenme', 'Views'), num(g)], [L('Talep', 'Requests'), num(t)], [L('Talebe dönüşme', 'View to request'), L('%', '') + num(+(t / g * 100).toFixed(1)) + L('', '%')], [L('Ortalama satış süresi', 'Average time to sell'), L('41 gün', '41 days')]])}<div class="p-izgara"><div class="s7">${bars(L('İlan başına görüntülenme', 'Views per listing'), ILAN.map(x => [x.semt, s.goruntu[x.id]]))}</div><div class="s5">${ranks(L('Talep sayısı', 'Requests'), ILAN.map(x => [x.semt, s.sayi[x.id]]).sort((a, b) => b[1] - a[1]))}</div></div>`; }
    }
  },
  film: {
    title: ['Bir ev, 15 saniyelik yürüyüş.', 'One home, a 15-second walk.'], text: ['İlan fotoğrafı yerine yürüyüş hissi veren film. Aynı çekimden her ilan için ayrı bir kurgu çıkar.', 'A film that feels like walking through, not flicking through. One shoot gives every listing its own edit.'],
    post: ['Kapıdan girince anlarsın. Mavişehir’de 3+1, gün batımına bakıyor. Gezi için mesaj atın. #esikemlak', 'You’ll know at the door. Three bedrooms in Mavişehir, facing the sunset. Message us to view. #esikemlak'],
    scenes: [{ text: ['Sabah kahvesi burada.', 'Morning coffee, here.'], shot: ['Mutfak adası', 'Kitchen island'] }, { text: ['Akşam yemeği şurada.', 'Dinner, over there.'], shot: ['Yemek köşesi', 'Dining corner'] }, { text: ['Pazar uykusu,', 'Sunday lie-ins,'], shot: ['Yatak odası', 'Bedroom'] }, { text: ['kalabalık masalar.', 'crowded tables.'], shot: ['Açık mutfak', 'Open kitchen'] }, { text: ['Hepsi içeride.', 'All inside.'], shot: ['Ahşap duvar', 'Timber wall'] }, { text: ['Kapıdan girince anlarsın.', 'You’ll know at the door.'], small: ['Satılık ve kiralık evler', 'Homes to buy and rent'], cta: ['Evleri gör', 'See homes'], shot: ['Salon ve çağrı', 'Living room and the call'] }]
  }
});
function percentYaz(n) { return L(`%${num(n)}`, `${num(n)}%`); }
