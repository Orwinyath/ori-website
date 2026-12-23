// Kor Burger: online sipariş sitesi, mutfak ekranı ve satış paneli.
// Stok, sepet ve siparişler tek durumda tutulur; menüden kapatılan ürün sitede de tükenir.

const URUNLER = [
  { id: 'kor', kat: 'burger', tr: 'Kor Klasik', en: 'Kor Classic', p: 350, gr: 620, trD: '150 g dana köfte, cheddar, Kor sosu, brioche ekmek', enD: '150 g beef patty, cheddar, Kor sauce, brioche bun', yeni: ['En çok satan', 'Best seller'] },
  { id: 'uclu', kat: 'burger', tr: 'Üç Kat', en: 'Triple Stack', p: 500, gr: 940, trD: 'Üç köfte, üç dilim cheddar, karamelize soğan, turşu', enD: 'Three patties, three slices of cheddar, caramelised onion, pickles' },
  { id: 'acili', kat: 'burger', tr: 'Acılı Kor', en: 'Spicy Kor', p: 400, gr: 710, trD: 'Çift köfte, kaşar, köz biberli acı sos', enD: 'Double patty, kashar cheese, roasted pepper hot sauce', yeni: ['Acı', 'Hot'] },
  { id: 'klasik', kat: 'burger', tr: 'Bahçe Burger', en: 'Garden Burger', p: 350, gr: 640, trD: '150 g dana köfte, marul, domates, turşu, mayonez', enD: '150 g beef patty, lettuce, tomato, pickles, mayo' },
  { id: 'brios', kat: 'burger', tr: 'Brioche Cheddar', en: 'Brioche Cheddar', p: 400, gr: 680, trD: '150 g dana köfte, çift cheddar, köz soğan, tereyağlı ekmek', enD: '150 g beef patty, double cheddar, grilled onion, buttered bun' },
  { id: 'citir', kat: 'tavuk', tr: 'Çıtır Tavuk Burger', en: 'Crispy Chicken Burger', p: 300, gr: 590, trD: 'Çıtır tavuk but, marul, turşu, mayonez', enD: 'Crispy chicken thigh, lettuce, pickles, mayo' },
  { id: 'bahce', kat: 'tavuk', tr: 'Izgara Tavuk Burger', en: 'Grilled Chicken Burger', p: 350, gr: 560, trD: 'Izgara tavuk göğsü, ıspanak, domates, çekirdekli ekmek', enD: 'Grilled chicken breast, spinach, tomato, seeded bun' },
  { id: 'patates', kat: 'yan', tr: 'Baharatlı Patates', en: 'Spiced Fries', p: 150, gr: 380, trD: 'Büyük boy, ketçap ve mayonezle', enD: 'Large portion, with ketchup and mayo', foto: 'restoran-patates' },
  { id: 'sogan', kat: 'yan', tr: 'Soğan Halkası', en: 'Onion Rings', p: 150, gr: 410, trD: '8 adet, yanında 3 sos', enD: '8 pieces with 3 dips' },
  { id: 'cikolata', kat: 'icecek', tr: 'Fındıklı Shake', en: 'Hazelnut Shake', p: 200, gr: 520, trD: 'Çikolatalı dondurma, süt, kavrulmuş fındık', enD: 'Chocolate ice cream, milk, roasted hazelnuts', yeni: ['Yeni', 'New'] },
  { id: 'vanilya', kat: 'icecek', tr: 'Vanilyalı Shake', en: 'Vanilla Shake', p: 150, gr: 430, trD: 'Vanilyalı dondurma, süt', enD: 'Vanilla ice cream, milk' },
  { id: 'limonata', kat: 'icecek', tr: 'Naneli Limonata', en: 'Mint Lemonade', p: 100, gr: 140, trD: 'Taze sıkılmış, 400 ml', enD: 'Freshly squeezed, 400 ml' }
];
const KATEGORILER = [['burger', 'Burger', 'Burgers'], ['tavuk', 'Tavuk', 'Chicken'], ['yan', 'Yan ürünler', 'Sides'], ['icecek', 'İçecek', 'Drinks']];
const EKLER = [['cheddar', 'Ekstra cheddar', 'Extra cheddar', 50], ['kofte', 'Ekstra köfte', 'Extra patty', 100], ['sogan', 'Karamelize soğan', 'Caramelised onion', 50], ['sos', 'Kor sosu', 'Kor sauce', 0]];
const SUBELER = [['alsancak', 'Alsancak', 'Kıbrıs Şehitleri', 14], ['bornova', 'Bornova', 'Küçükpark', 17], ['karsiyaka', 'Karşıyaka', 'Çarşı', 20], ['bodrum', 'Bodrum', 'Marina', 16]];
const MENU_FARKI = 150; // patates + içecek
const urun = id => URUNLER.find(u => u.id === id);
const ad = u => L(u.tr, u.en);
const foto = (u, cls = '', eager) => img(u.foto || `restoran/${u.id}`, ad(u), cls, eager);
const sube = s => SUBELER.find(x => x[0] === s.sube);
const KUTU = 950; // iki kişilik kutu, adet değişince tek tek fiyata döner
const satirTutar = r => r.kutu ? KUTU : (urun(r.id).p + (r.menu ? MENU_FARKI : 0) + r.ek.reduce((t, e) => t + EKLER.find(x => x[0] === e)[3], 0)) * r.n;
const toplam = s => s.sepet.reduce((t, r) => t + satirTutar(r), 0);
const adet = s => s.sepet.reduce((t, r) => t + r.n, 0);
const ADIMLAR = () => [L('Sipariş alındı', 'Order received'), L('Hazırlanıyor', 'Being prepared'), L('Yolda', 'On its way'), L('Teslim edildi', 'Delivered')];

ORI.basla({
  id: 'restoran', brand: 'Kor Burger', sector: ['Restoran', 'Restaurant'],
  init: () => ({
    sepet: [], sube: 'alsancak', kapali: {}, no: 1043, benim: null, tip: 'paket', ciro: 48650, siparisSayi: 96,
    siparisler: [
      { no: 1039, ad: 'Elif T.', tip: 'paket', dk: 9, adim: 1, satir: [['uclu', 1], ['patates', 2]], tutar: 800 },
      { no: 1040, ad: ['Masa 4', 'Table 4'], tip: 'masa', dk: 6, adim: 1, satir: [['kor', 2], ['limonata', 2]], tutar: 900 },
      { no: 1041, ad: 'Mert A.', tip: 'gel', dk: 3, adim: 0, satir: [['citir', 1], ['cikolata', 1]], tutar: 500 },
      { no: 1042, ad: ['Masa 11', 'Table 11'], tip: 'masa', dk: 1, adim: 0, satir: [['acili', 1], ['klasik', 1], ['sogan', 1]], tutar: 900 }
    ],
    satilan: { kor: 38, citir: 24, uclu: 19, patates: 44, acili: 16 }
  }),

  site: () => `
    <header class="kb-ust"><a href="#kb-giris" data-go="kb-giris" class="kb-logo">KOR<i></i>BURGER</a>
      ${menu([go('kb-menu', L('Menü', 'Menu')), go('kb-ates', L('Nasıl pişiriyoruz?', 'How we cook')), go('kb-subeler', L('Şubeler', 'Locations'))], go('kb-menu', L('Sipariş ver', 'Order now'), 'kb-dugme'), L('Her gün 11.00–02.00', 'Every day 11:00–02:00'))}
      ${part('sepetDugme', 'div', 'kb-sag')}${menuBtn()}</header>
    <main>
    <section class="kb-giris" id="kb-giris">
      <div class="kb-alev">${loop('restoran/ates', '', true)}</div>
      <div class="kap"><h1>${words(L('Kömür ateşinde burger', 'Charcoal-grilled burgers'))}</h1>
        <p>${L('Köfte %100 dana, ekmek günlük. Alsancak’a ortalama 14 dakikada getiriyoruz.', 'All-beef patties and buns baked that morning. About 14 minutes to your door in Alsancak.')}</p>
        <div class="kb-eylem">${go('kb-menu', L('Sipariş ver', 'Order now'), 'kb-dugme')}${go('kb-subeler', `${icon('konum')}${L('Şubeni seç', 'Choose your branch')}`, 'kb-ikinci')}</div></div>
    </section>
    <div class="kb-bant" aria-hidden="true"><p>${Array(2).fill([L('%100 dana köfte', '100% beef'), L('Her gün 11.00–02.00', 'Open 11:00–02:00'), L('Günlük ekmek', 'Fresh buns daily'), L('Kapıda kart geçer', 'Pay by card at the door')].map(x => `<span>${x}</span><i></i>`).join('').repeat(2)).join('')}</p></div>

    <section class="kap kb-menu" id="kb-menu"><div class="kb-menubas"><h2 data-gel>${L('Menü', 'Menu')}</h2>
        <nav class="kb-kat serit" aria-label="${L('Menü kategorileri', 'Menu categories')}">${KATEGORILER.map(([id, tr, en]) => go(`kat-${id}`, L(tr, en))).join('')}</nav></div>
      ${part('menu')}</section>

    <section class="kb-ates" id="kb-ates"><div class="kb-tamvideo"><div data-kay="-.08">${loop('restoran/izgara', 'dolu')}</div></div>
      <div class="kap"><h2 data-gel>${L('Burgerlerimizi nasıl yapıyoruz?', 'How we make our burgers')}</h2>
        <ol>${[[L('%100', '100%'), L('Dana eti', 'Beef'), L('Kıymayı her sabah kendimiz çekiyoruz, donmuş köfte kullanmıyoruz.', 'We mince the beef ourselves every morning. No frozen patties.')], ['150 g', L('Köfte', 'Patty'), L('Sipariş gelmeden ızgaraya koymuyoruz. O yüzden 7 dakika kadar bekletiyoruz.', 'It goes on the grill when you order, not before. That’s why it takes about 7 minutes.')], [L('Her gün', 'Daily'), L('Taze ekmek', 'Fresh buns'), L('Brioche ekmekler sabah Bornova’daki fırından geliyor, akşama kalanı satmıyoruz.', 'Brioche buns come from a bakery in Bornova each morning. We don’t sell yesterday’s.')]].map(([b, t, d], i) => `<li data-gel style="--i:${i}"><b>${b}</b><strong>${t}</strong><span>${d}</span></li>`).join('')}</ol></div></section>

    <section class="kap kb-kutu"><figure data-gel="perde">${img('restoran/ikili', L('İkiye bölünmüş cheddarlı burger', 'Cheddar burger cut in half'))}</figure>
      <div data-gel><h2>${L('İki kişilik Kor Kutu', 'Kor Box for two')}</h2><p>${L('2 Kor Klasik, 2 patates, 2 limonata.', '2 Kor Classics, 2 fries, 2 lemonades.')}</p>
      <p class="kb-fiyat"><b>${money(KUTU)}</b><s>${money(1200)}</s></p>${btn('kutu', '', L('Sepete ekle', 'Add to basket'), 'kb-dugme')}</div></section>

    <section class="kb-sos"><div class="kap"><figure data-gel="perde"><div data-kay=".05">${loop('restoran/sos')}</div></figure>
      <div><h2 data-gel>${L('Yorumlar', 'Reviews')}</h2>
      <p data-gel>${L('1.260 yorumda 4,7 puan. En çok Kor sosunun tarifini soruyorlar: hardal, közlenmiş sarımsak, mayonez. Kendimiz yapıyoruz, istersen siparişine ücretsiz ekliyoruz.', 'Rated 4.7 in 1,260 reviews. Most people ask what’s in Kor sauce: mustard, roasted garlic and mayo. We make it here and add it for free if you want it.')}</p>
      <ul class="kb-yorum">${[['Selin K.', L('Sıcak geldi, patatesler de yumuşamamıştı. Sostan bir tane daha isteyin, yetmiyor.', 'Arrived hot and the fries hadn’t gone soft. Get an extra sauce, one isn’t enough.')], ['Onur B.', L('Üç Kat’ı bitiremedim :) Öğle arası söyledim, 11 dakikada geldi. Kurye arkadaşa da teşekkürler.', 'Couldn’t finish the Triple Stack :) Ordered on my lunch break and it came in 11 minutes. Thanks to the rider too.')]].map(([k, t], i) => `<li data-gel style="--i:${i}"><p>${t}</p><b>${k}</b></li>`).join('')}</ul></div></div></section>

    <section class="kap kb-subeler" id="kb-subeler"><h2 data-gel>${L('Şubeler', 'Branches')}</h2>${part('subeler', 'ul')}</section>
    </main>
    <footer class="kb-alt"><div class="kap"><p class="kb-dev" data-gel>KOR BURGER</p><div><span>${L('Her gün 11.00–02.00', 'Every day 11:00–02:00')}</span><span>0850 000 00 00</span><span>@korburger</span></div></div></footer>
    ${part('altSepet')}`,

  parts: {
    sepetDugme: s => `<button type="button" class="kb-sube" data-go="kb-subeler">${icon('konum')}${sube(s)[1]}</button>${s.benim ? btn('takip', '', L('Siparişim', 'My order'), 'kb-siparisim') : ''}${btn('sepetAc', '', `${icon('sepet')}<b>${adet(s)}</b>`, 'kb-sepet', `aria-label="${L('Sepet', 'Basket')}, ${adet(s)} ${L('ürün', 'items')}"`)}`,
    altSepet: s => adet(s) ? btn('sepetAc', '', `<span>${L('Sepeti gör', 'View basket')} · ${adet(s)}</span><b>${money(toplam(s))}</b>`, 'kb-altsepet') : '',
    menu: s => KATEGORILER.map(([id, tr, en], k) => `<div class="kb-grup" id="kat-${id}"><h3>${L(tr, en)}</h3><ul class="kb-urunler ${k ? '' : 'one'}">${URUNLER.filter(u => u.kat === id).map((u, i) => {
      const yok = s.kapali[u.id];
      return `<li class="${yok ? 'yok' : ''}" data-gel style="--i:${i % 3}"><button type="button" class="kb-kart" data-act="urun" data-arg="${u.id}" ${yok ? 'disabled' : ''}>
        <span class="kb-foto">${foto(u)}${yok ? `<em>${L('Bugün tükendi', 'Sold out today')}</em>` : u.yeni ? `<em>${L(...u.yeni)}</em>` : ''}</span>
        <strong>${ad(u)}</strong><small>${L(u.trD, u.enD)}</small><b>${money(u.p)}</b></button>
        ${btn('hizli', u.id, '+', 'kb-arti', `aria-label="${ad(u)}: ${L('sepete ekle', 'add to basket')}" ${yok ? 'disabled' : ''}`)}</li>`;
    }).join('')}</ul></div>`).join(''),
    subeler: s => SUBELER.map(([id, n, adr, dk], i) => `<li data-gel style="--i:${i}">${btn('sube', id, `<strong>${n}</strong><span>${adr}</span><small>${L(`Ortalama teslimat ${dk} dk`, `Delivery about ${dk} min`)}</small><em>${s.sube === id ? L('Bu şubeden sipariş veriyorsun', 'You’re ordering from here') : L('Bu şubeden sipariş ver', 'Order from here')}</em>`, '', `aria-pressed="${s.sube === id}"`)}</li>`).join('')
  },

  layers: {
    urun: (s, k) => {
      const u = urun(k.id), sec = k.sec;
      return { type: 'pencere', label: ad(u), html: `<div class="kb-detay"><figure>${foto(u, '', true)}</figure><div><h2>${ad(u)}</h2><p>${L(u.trD, u.enD)}</p><small>${u.gr} kcal · ${L('Alerjen: gluten, süt', 'Allergens: gluten, dairy')}</small>
        ${u.kat === 'burger' || u.kat === 'tavuk' ? `<fieldset><legend>${L('Tek ya da menü', 'Burger or meal')}</legend><div class="kb-ikili">${btn('menuSec', '0', `${L('Sadece burger', 'Burger only')}<small>${money(u.p)}</small>`, '', `aria-pressed="${!sec.menu}"`)}${btn('menuSec', '1', `${L('Menü', 'Meal')}<small>+${money(MENU_FARKI)} ${L('patates, içecek', 'fries, drink')}</small>`, '', `aria-pressed="${sec.menu}"`)}</div></fieldset>
        <fieldset><legend>${L('Ekstra malzeme', 'Extras')}</legend>${EKLER.map(([id, tr, en, f]) => btn('ek', id, `<span>${L(tr, en)}</span><b>${f ? `+${money(f)}` : L('ücretsiz', 'free')}</b>`, 'kb-ek', `aria-pressed="${sec.ek.includes(id)}"`)).join('')}</fieldset>` : ''}
        <div class="kb-ekle"><span class="adet">${btn('adet', '-1', '−', '', `aria-label="${L('Azalt', 'Fewer')}" ${sec.n < 2 ? 'disabled' : ''}`)}<output>${sec.n}</output>${btn('adet', '1', '+', '', `aria-label="${L('Artır', 'More')}"`)}</span>${btn('ekle', '', `${L('Sepete ekle', 'Add to basket')} · ${money(satirTutar(sec))}`, 'kb-dugme')}</div></div></div>` };
    },
    sepet: s => ({ type: 'cekmece', label: L('Sepet', 'Basket'), html: `<h2>${L('Sepetim', 'My basket')}</h2>${s.sepet.length ? `
      <ul class="kb-satirlar">${s.sepet.map((r, i) => { const u = urun(r.id); return `<li>${foto(u)}<div><b>${ad(u)}${r.menu ? L(' menü', ' meal') : ''}</b><small>${r.ek.map(e => { const x = EKLER.find(y => y[0] === e); return L(x[1], x[2]); }).join(', ')}</small><span class="adet">${btn('satir', `${i},-1`, '−', '', `aria-label="${ad(u)}: ${L('azalt', 'fewer')}"`)}<output>${r.n}</output>${btn('satir', `${i},1`, '+', '', `aria-label="${ad(u)}: ${L('artır', 'more')}"`)}</span></div><strong>${money(satirTutar(r))}</strong></li>`; }).join('')}</ul>
      ${s.sepet.some(r => r.id === 'sogan') || s.kapali.sogan ? '' : `<div class="kb-oneri">${foto(urun('sogan'))}<span>${L('Yanına soğan halkası ister misin?', 'Onion rings with that?')}</span>${btn('hizli', 'sogan', `+${money(150)}`)}</div>`}
      <div class="kb-ikili uc">${[['paket', L('Adrese teslim', 'Delivery')], ['gel', L('Gel al', 'Pick up')], ['masa', L('Restoranda', 'Eat in')]].map(([id, n]) => btn('tip', id, n, '', `aria-pressed="${s.tip === id}"`)).join('')}</div>
      <p class="kb-bilgi">${icon('saat')}${sube(s)[1]} · ${s.tip === 'paket' ? L(`Tahmini teslimat ${sube(s)[3]} dk`, `Estimated delivery ${sube(s)[3]} min`) : L(`${sube(s)[3] - 6} dk içinde hazır`, `ready in ${sube(s)[3] - 6} min`)}</p>
      <dl class="kb-toplam"><div><dt>${L('Toplam', 'Total')}</dt><dd>${money(toplam(s))}</dd></div></dl>${btn('gonder', '', L('Siparişi onayla', 'Place order'), 'kb-dugme genis')}`
      : `<p class="bos">${L('Sepetin boş.', 'Your basket is empty.')}</p>${go('kb-menu', L('Menüye git', 'Go to the menu'), 'kb-dugme genis')}`}` }),
    takip: s => {
      const o = s.siparisler.find(x => x.no === s.benim), adim = o ? o.adim : 3;
      return { type: 'cekmece', label: L('Sipariş takibi', 'Order tracking'), html: `<h2>${L('Sipariş', 'Order')} #${s.benim}</h2>
        <div class="kb-takipfoto">${loop(adim < 2 ? 'restoran/izgara' : 'restoran/ates', 'dolu')}<p>${adim > 2 ? L('Afiyet olsun', 'Enjoy') : adim > 1 ? L('Kurye yolda', 'Your rider is on the way') : L(`Tahmini ${sube(s)[3] - adim * 5} dk`, `About ${sube(s)[3] - adim * 5} min`)}</p></div>
        <ol class="kb-takip">${ADIMLAR().map((x, i) => `<li class="${i < adim || adim === 3 ? 'bitti' : i === adim ? 'simdi' : ''}">${x}</li>`).join('')}</ol>
        <p class="kb-bilgi">${L('Siparişin nerede, buradan bakabilirsin. Bir sorun olursa şubeyi ara: 0850 000 00 00', 'You can check on your order here. If something’s wrong, call the branch: 0850 000 00 00')}</p>
        ${btn('close', '', L('Menüye dön', 'Back to the menu'), 'kb-dugme genis')}` };
    }
  },

  act: {
    urun(s, id) { s.layer = { name: 'urun', id, sec: { id, menu: false, ek: [], n: 1 } }; },
    menuSec(s, v) { s.layer.sec.menu = v === '1'; },
    ek(s, id) { const e = s.layer.sec.ek; s.layer.sec.ek = e.includes(id) ? e.filter(x => x !== id) : [...e, id]; },
    adet(s, v) { s.layer.sec.n = Math.min(9, s.layer.sec.n + +v); },
    ekle(s) { s.sepet.push(s.layer.sec); s.layer = { name: 'sepet' }; },
    hizli(s, id) {
      const r = s.sepet.find(x => x.id === id && !x.menu && !x.ek.length);
      if (r) r.n++; else s.sepet.push({ id, menu: false, ek: [], n: 1 });
      if (!s.layer) return { toast: `${ad(urun(id))} ${L('sepete eklendi', 'added to your basket')}` };
    },
    kutu(s) { s.sepet.push({ id: 'kor', menu: true, ek: [], n: 2, kutu: true }); s.layer = { name: 'sepet' }; },
    satir(s, a) { const [i, v] = a.split(',').map(Number); s.sepet[i].kutu = false; s.sepet[i].n += v; if (!s.sepet[i].n) s.sepet.splice(i, 1); },
    sepetAc(s) { s.layer = { name: 'sepet' }; }, takip(s) { s.layer = { name: 'takip' }; }, tip(s, v) { s.tip = v; },
    sube(s, id) { s.sube = id; return { toast: L(`${sube(s)[1]} şubesi seçildi`, `${sube(s)[1]} selected`) }; },
    gonder(s) {
      const tutar = toplam(s);
      s.siparisler.push({ no: s.no, ad: ['Zeynep A.', 'Emma W.'], tip: s.tip, dk: 0, adim: 0, satir: s.sepet.map(r => [r.id, r.n, r.menu, r.ek]), tutar, yeni: true });
      s.sepet.forEach(r => { s.satilan[r.id] = (s.satilan[r.id] || 0) + r.n; });
      s.ciro += tutar; s.siparisSayi++; s.benim = s.no++; s.sepet = []; s.layer = { name: 'takip' };
      return { toast: L('Siparişin alındı', 'We’ve got your order'), panel: true };
    },
    ilerlet(s, no) { const o = s.siparisler.find(x => x.no === +no); o.adim++; o.yeni = false; if (o.adim > 2) s.siparisler = s.siparisler.filter(x => x !== o); },
    kapat(s, id) { s.kapali[id] = !s.kapali[id]; return { toast: s.kapali[id] ? L(`${ad(urun(id))} satışa kapatıldı`, `${ad(urun(id))} is now off sale`) : L(`${ad(urun(id))} yeniden satışa açıldı`, `${ad(urun(id))} is back on sale`) }; }
  },

  panel: {
    name: ['Şube ekranı', 'Branch screen'],
    hint: ['Şube açık, gece 02.00’de kapanıyor.', 'The branch is open until 02:00.'],
    tabs: [['mutfak', ['Siparişler', 'Orders'], s => s.siparisler.length], ['satis', ['Satış', 'Sales']], ['menu', ['Menü', 'Menu']]],
    view: {
      mutfak: s => `<div class="p-bas"><div><h1>${L('Siparişler', 'Orders')}</h1><p>${sube(s)[1]} · ${L(`${s.siparisler.length} açık sipariş, ortalama hazırlama 7 dk`, `${s.siparisler.length} open orders, 7 min average prep`)}</p></div></div>
        <div class="kb-tahta">${[[L('Yeni', 'New'), L('Hazırlamaya başla', 'Start')], [L('Hazırlanıyor', 'Preparing'), L('Hazır', 'Ready')], [L('Hazır, bekliyor', 'Ready to go'), L('Teslim edildi', 'Delivered')]].map(([b, d], a) => { const l = s.siparisler.filter(o => o.adim === a); return `<section><h2>${b}<span>${l.length}</span></h2>${l.map(o => `<article class="${o.yeni ? 'yeni-kart' : ''}"><header><b>#${o.no}</b><span>${o.dk ? L(`${o.dk} dk`, `${o.dk} min`) : L('şimdi', 'now')}</span></header><p>${isim(o.ad)} · ${{ paket: L('Paket', 'Delivery'), gel: L('Gel al', 'Pick up'), masa: L('Masa', 'Table') }[o.tip]}</p>
          <ul>${o.satir.map(([id, n, m, ek]) => `<li><b>${n}</b> ${ad(urun(id))}${m ? L(' menü', ' meal') : ''}${ek?.length ? `<small>+ ${ek.map(e => { const x = EKLER.find(y => y[0] === e); return L(x[1], x[2]); }).join(', ')}</small>` : ''}</li>`).join('')}</ul>${btn('ilerlet', o.no, d, `p-dugme ${a === 0 ? 'ana' : ''}`)}</article>`).join('') || `<p class="bos">${L('Sipariş yok', 'No orders')}</p>`}</section>`; }).join('')}</div>`,
      satis: s => `<div class="p-bas"><div><h1>${L('Bugünkü satışlar', 'Sales today')}</h1><p>${day(0, { weekday: 'long', day: 'numeric', month: 'long' })}</p></div></div>
        ${kpi([[L('Ciro', 'Revenue'), money(s.ciro), L('dünden %12 fazla', '12% above yesterday')], [L('Sipariş', 'Orders'), num(s.siparisSayi)], [L('Ortalama sepet', 'Average basket'), money(s.ciro / s.siparisSayi)], [L('Hazırlama süresi', 'Prep time'), L('7 dk', '7 min')]])}
        <div class="p-izgara"><div class="s7">${bars(L('Saatlik sipariş', 'Orders per hour'), [['11', 6], ['12', 14], ['13', 22], ['14', 12], ['15', 7], ['16', 6], ['17', 9], ['18', s.siparisSayi - 76]])}</div>
        <div class="s5">${ranks(L('En çok satanlar', 'Best sellers'), Object.entries(s.satilan).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([id, n]) => [ad(urun(id)), n]))}</div></div>`,
      menu: s => `<div class="p-bas"><div><h1>${L('Menü', 'Menu')}</h1><p>${L('Biten ürünü buradan kapatın, sitede “Bugün tükendi” yazar.', 'Switch off anything that runs out and the site will say “Sold out today”.')}</p></div></div>
        <div class="kutu tablo"><table><thead><tr><th>${L('Ürün', 'Item')}</th><th>${L('Fiyat', 'Price')}</th><th>${L('Durum', 'Status')}</th><th></th></tr></thead><tbody>${URUNLER.map(u => `<tr><td><span class="kb-pu">${foto(u)}${ad(u)}</span></td><td>${money(u.p)}</td><td>${s.kapali[u.id] ? tag(L('Tükendi', 'Sold out'), 'kotu') : tag(L('Satışta', 'On sale'), 'iyi')}</td><td class="sag">${btn('kapat', u.id, s.kapali[u.id] ? L('Satışa aç', 'Put back on sale') : L('Satışa kapat', 'Mark sold out'), 'p-dugme', `aria-label="${ad(u)}: ${s.kapali[u.id] ? L('satışa aç', 'put back on sale') : L('satışa kapat', 'mark sold out')}"`)}</td></tr>`).join('')}</tbody></table></div>`
    }
  },

  film: {
    title: ['Kor Burger akşam reklamı', 'Kor Burger dinner-time ad'],
    text: ['Akşam yemeği saatinde Instagram ve TikTok’ta çıkıyor. Tıklayan doğrudan sipariş sayfasına gidiyor.', 'Runs on Instagram and TikTok around dinner time. Tapping it goes straight to the ordering page.'],
    muzik: 'Loopster',
    ses: ['Kıymayı her sabah kendimiz çekiyoruz, köfteyi kömür ateşinde pişiriyoruz. Cheddar’ı bol, sosunu da biz yapıyoruz. Alsancak’taysan ortalama on dört dakikada getiriyoruz. İlk siparişte patates bizden.', 'We mince the beef ourselves every morning and grill it over charcoal. Plenty of cheddar, and we make the sauce too. If you’re in Alsancak, it’s with you in about fourteen minutes. The fries are free with your first order.'],
    post: ['Izgara yandı 🔥 Gece 02.00’ye kadar açığız. İlk online siparişinde patates bizden, link profilde. #korburger #alsancak', 'The grill is on 🔥 We’re open until 2 am. Free fries with your first online order, link in bio. #korburger'],
    scenes: [
      { text: ['Kömür ateşinde dana köfte', 'Beef grilled over charcoal'], shot: ['Izgarada köfte', 'Patty on the grill'] },
      { text: ['Bol cheddar', 'Plenty of cheddar'], shot: ['Eriyen cheddar', 'Melting cheddar'] },
      { text: ['Üç Kat, 500 TL', 'Triple Stack, €10'], at: 'alt', shot: ['Üç katlı burger', 'Triple burger'] },
      { text: ['Sosunu da biz yapıyoruz', 'We make the sauce too'], shot: ['Kor sosu', 'Kor sauce'] },
      { text: ['Alsancak’a 14 dakika', '14 minutes to Alsancak'], shot: ['Paket servis', 'Delivery'] },
      { text: ['Acıktın mı?', 'Hungry?'], small: ['İlk online siparişte patates bizden', 'Free fries with your first online order'], cta: ['Sipariş ver', 'Order now'], shot: ['Sipariş ekranı', 'Order screen'] }
    ]
  }
});
