// Kor Burger: online sipariş sitesi, mutfak ekranı ve satış paneli.
// Stok, sepet ve siparişler tek durumda tutulur; menüden kapatılan ürün sitede de tükenir.

const URUNLER = [
  { id: 'kor', kat: 'burger', tr: 'Kor Klasik', en: 'Kor Classic', p: 350, gr: 620, trD: 'Közde 150 g dana, eritilmiş cheddar, kor sosu, brioche ekmek', enD: '150 g flame-grilled beef, melted cheddar, kor sauce, brioche bun', yeni: ['En çok satan', 'Best seller'] },
  { id: 'uclu', kat: 'burger', tr: 'Üç Kat', en: 'Triple Stack', p: 500, gr: 940, trD: 'Üç köfte, üç cheddar, karamelize soğan, turşu', enD: 'Three patties, three cheddars, caramelised onion, pickles' },
  { id: 'acili', kat: 'burger', tr: 'Acı Kor', en: 'Hot Ember', p: 400, gr: 710, trD: 'Közlenmiş biberli acı sos, çift köfte, kaşar', enD: 'Roasted chilli sauce, double patty, kashar cheese', yeni: ['Acı', 'Hot'] },
  { id: 'klasik', kat: 'burger', tr: 'Bahçe Klasik', en: 'Garden Classic', p: 350, gr: 640, trD: 'Dana köfte, kıvırcık, domates, turşu, ev mayonezi', enD: 'Beef patty, lettuce, tomato, pickles, house mayo' },
  { id: 'brios', kat: 'burger', tr: 'Brioche Cheddar', en: 'Brioche Cheddar', p: 400, gr: 680, trD: 'Tereyağlı brioche, çift cheddar, köz soğanı', enD: 'Buttered brioche, double cheddar, charred onion' },
  { id: 'citir', kat: 'tavuk', tr: 'Çıtır Tavuk', en: 'Crispy Chicken', p: 300, gr: 590, trD: 'Ayranda dinlenmiş tavuk but, çıtır kaplama, kıvırcık', enD: 'Buttermilk-style marinated thigh, crisp coating, lettuce' },
  { id: 'bahce', kat: 'tavuk', tr: 'Tohumlu Tavuk', en: 'Seeded Chicken', p: 350, gr: 560, trD: 'Izgara tavuk, ıspanak, domates, tohumlu ekmek', enD: 'Grilled chicken, spinach, tomato, seeded bun' },
  { id: 'patates', kat: 'yan', tr: 'Baharatlı Patates', en: 'Spiced Fries', p: 150, gr: 380, trD: 'İki kez kızarmış, isli tuz', enD: 'Twice-fried, smoked salt', foto: 'restoran-patates' },
  { id: 'sogan', kat: 'yan', tr: 'Soğan Halkası', en: 'Onion Rings', p: 150, gr: 410, trD: 'Sekiz adet, üç sosla', enD: 'Eight pieces, three dips' },
  { id: 'cikolata', kat: 'icecek', tr: 'Fındıklı Shake', en: 'Hazelnut Shake', p: 200, gr: 520, trD: 'Çikolata, fındık kırığı, krema', enD: 'Chocolate, crushed hazelnut, cream', yeni: ['Yeni', 'New'] },
  { id: 'vanilya', kat: 'icecek', tr: 'Vanilyalı Shake', en: 'Vanilla Shake', p: 150, gr: 430, trD: 'Gerçek vanilya, süt', enD: 'Real vanilla, milk' },
  { id: 'limonata', kat: 'icecek', tr: 'Naneli Limonata', en: 'Mint Lemonade', p: 100, gr: 140, trD: 'Her sabah sıkılır', enD: 'Squeezed every morning' }
];
const KATEGORILER = [['burger', 'Burger', 'Burgers'], ['tavuk', 'Tavuk', 'Chicken'], ['yan', 'Yanına', 'Sides'], ['icecek', 'İçecek', 'Drinks']];
const EKLER = [['cheddar', 'Ekstra cheddar', 'Extra cheddar', 50], ['kofte', 'Ekstra köfte', 'Extra patty', 100], ['sogan', 'Karamelize soğan', 'Caramelised onion', 50], ['sos', 'Kor sosu', 'Kor sauce', 0]];
const SUBELER = [['alsancak', 'Alsancak', 'Kıbrıs Şehitleri', 14], ['bornova', 'Bornova', 'Küçükpark', 17], ['karsiyaka', 'Karşıyaka', 'Çarşı', 20], ['bodrum', 'Bodrum', 'Marina', 16]];
const MENU_FARKI = 150; // patates + içecek
const urun = id => URUNLER.find(u => u.id === id);
const ad = u => L(u.tr, u.en);
const foto = (u, cls = '', eager) => img(u.foto || `restoran/${u.id}`, ad(u), cls, eager);
const sube = s => SUBELER.find(x => x[0] === s.sube);
const satirTutar = r => (urun(r.id).p + (r.menu ? MENU_FARKI : 0) + r.ek.reduce((t, e) => t + EKLER.find(x => x[0] === e)[3], 0)) * r.n;
const toplam = s => s.sepet.reduce((t, r) => t + satirTutar(r), 0);
const adet = s => s.sepet.reduce((t, r) => t + r.n, 0);
const ADIMLAR = () => [L('Sipariş alındı', 'Order received'), L('Ateşte', 'On the grill'), L('Paketlendi', 'Packed'), L('Teslim edildi', 'Delivered')];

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
      <nav>${go('kb-menu', L('Menü', 'Menu'))}${go('kb-ates', L('Ateş', 'The fire'))}${go('kb-subeler', L('Şubeler', 'Locations'))}</nav>
      ${part('sepetDugme', 'div', 'kb-sag')}</header>
    <main>
    <section class="kb-giris" id="kb-giris">
      <div class="kb-alev">${loop('restoran/ates', '', true)}</div>
      <div class="kap"><h1>${words(L('Ateşi gördün, geri dönüş yok.', 'You saw the fire. No way back.'))}</h1>
        <p>${L('Köfte sipariş gelince ateşe girer. Ortalama 14 dakikada kapında.', 'Patties hit the flame when you order. At your door in about 14 minutes.')}</p>
        <div class="kb-eylem">${go('kb-menu', L('Sipariş ver', 'Order now'), 'kb-dugme')}${go('kb-subeler', `${icon('konum')}${L('Şube seç', 'Choose a location')}`, 'kb-ikinci')}</div></div>
    </section>
    <div class="kb-bant" aria-hidden="true"><p>${Array(2).fill([L('Közde pişer', 'Flame-grilled'), L('%100 dana', '100% beef'), L('Her gün taze ekmek', 'Bread baked daily'), L('Dondurulmuş köfte yok', 'Never frozen')].map(x => `<span>${x}</span><i></i>`).join('').repeat(2)).join('')}</p></div>

    <section class="kap kb-menu" id="kb-menu"><div class="kb-menubas"><h2 data-gel>${L('Menü', 'Menu')}</h2>
        <nav class="kb-kat serit" aria-label="${L('Menü kategorileri', 'Menu categories')}">${KATEGORILER.map(([id, tr, en]) => go(`kat-${id}`, L(tr, en))).join('')}</nav></div>
      ${part('menu')}</section>

    <section class="kb-ates" id="kb-ates"><div class="kb-tamvideo"><div data-kay="-.08">${loop('restoran/izgara', 'dolu')}</div></div>
      <div class="kap"><h2 data-gel>${L('Izgara hiç soğumaz.', 'The grill never cools down.')}</h2>
        <ol>${[['280°', L('Döküm ızgara', 'Cast-iron grill'), L('Yüzey mühürlenir, suyu içinde kalır.', 'The surface sears, the juice stays in.')], ['90 sn', L('Her yüz', 'Each side'), L('Zamanlayıcı mutfak ekranında sayar.', 'The timer counts down on the kitchen screen.')], ['0', L('Dondurucu', 'Freezers'), L('Köfte her sabah çekilir.', 'Beef is ground every morning.')]].map(([b, t, d], i) => `<li data-gel style="--i:${i}"><b>${b === '90 sn' ? L('90 sn', '90 s') : b}</b><strong>${t}</strong><span>${d}</span></li>`).join('')}</ol></div></section>

    <section class="kap kb-kutu"><figure data-gel="perde">${img('restoran/ikili', L('İkiye bölünmüş cheddarlı burger', 'Cheddar burger cut in half'))}</figure>
      <div data-gel><h2>${L('Kor Kutu, iki kişilik', 'The Kor Box, for two')}</h2><p>${L('İki Kor Klasik, büyük patates, soğan halkası ve iki limonata. Ayrı ayrı alsan 1.200 TL.', 'Two Kor Classics, large fries, onion rings and two lemonades. €24 if ordered separately.')}</p>
      <p class="kb-fiyat"><b>${money(950)}</b><s>${money(1200)}</s></p>${btn('kutu', '', L('Kutuyu sepete ekle', 'Add the box'), 'kb-dugme')}</div></section>

    <section class="kb-sos"><div class="kap"><figure data-gel="perde"><div data-kay=".05">${loop('restoran/sos')}</div></figure>
      <div><h2 data-gel>${L('Sosun tarifi duvarda yazmaz.', 'The sauce recipe isn’t on the wall.')}</h2>
      <p data-gel>${L('Kor sosu közlenmiş kapya, tütsülenmiş sarımsak ve üç günlük beklemeyle olur. Şişesini satmıyoruz, burgerin üstünde cömertiz.', 'Kor sauce takes charred kapya peppers, smoked garlic and three days of waiting. We don’t sell the bottle, but we’re generous on the burger.')}</p>
      <ul class="kb-yorum">${[['Selin K.', L('Paketten sıcak çıktı, patates bile çıtırdı. Takip ekranı çok net.', 'Came out of the bag hot, even the fries were crisp. The tracking screen is very clear.')], ['Onur B.', L('Üç Kat gerçekten üç kat. Öğle arasında 11 dakikada geldi.', 'Triple Stack means triple. Arrived in 11 minutes on my lunch break.')]].map(([k, t], i) => `<li data-gel style="--i:${i}"><p>${t}</p><b>${k}</b></li>`).join('')}</ul></div></div></section>

    <section class="kap kb-subeler" id="kb-subeler"><h2 data-gel>${L('Sana en yakın ateş', 'Your nearest fire')}</h2>${part('subeler', 'ul')}</section>
    </main>
    <footer class="kb-alt"><div class="kap"><p class="kb-dev" data-gel>KOR BURGER</p><div><span>${L('Her gün 11.00–02.00', 'Every day 11:00–02:00')}</span><span>${L('Alerjen bilgisi ürün sayfalarında', 'Allergen details on product pages')}</span><span>@korburger</span></div></div></footer>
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
    subeler: s => SUBELER.map(([id, n, adr, dk], i) => `<li data-gel style="--i:${i}">${btn('sube', id, `<strong>${n}</strong><span>${adr}</span><small>${L(`Kapında: ${dk} dk`, `At your door in ${dk} min`)}</small><em>${s.sube === id ? L('Seçili şube', 'Selected') : L('Bu şubeyi seç', 'Choose')}</em>`, '', `aria-pressed="${s.sube === id}"`)}</li>`).join('')
  },

  layers: {
    urun: (s, k) => {
      const u = urun(k.id), sec = k.sec;
      return { type: 'pencere', label: ad(u), html: `<div class="kb-detay"><figure>${foto(u, '', true)}</figure><div><h2>${ad(u)}</h2><p>${L(u.trD, u.enD)}</p><small>${u.gr} kcal · ${L('Alerjen: gluten, süt', 'Allergens: gluten, dairy')}</small>
        ${u.kat === 'burger' || u.kat === 'tavuk' ? `<fieldset><legend>${L('Nasıl olsun?', 'How would you like it?')}</legend><div class="kb-ikili">${btn('menuSec', '0', `${L('Tek', 'On its own')}<small>${money(u.p)}</small>`, '', `aria-pressed="${!sec.menu}"`)}${btn('menuSec', '1', `${L('Menü', 'Meal')}<small>+${money(MENU_FARKI)} ${L('patates, içecek', 'fries, drink')}</small>`, '', `aria-pressed="${sec.menu}"`)}</div></fieldset>
        <fieldset><legend>${L('Ekle', 'Add')}</legend>${EKLER.map(([id, tr, en, f]) => btn('ek', id, `<span>${L(tr, en)}</span><b>${f ? `+${money(f)}` : L('ücretsiz', 'free')}</b>`, 'kb-ek', `aria-pressed="${sec.ek.includes(id)}"`)).join('')}</fieldset>` : ''}
        <div class="kb-ekle"><span class="adet">${btn('adet', '-1', '−', '', `aria-label="${L('Azalt', 'Fewer')}" ${sec.n < 2 ? 'disabled' : ''}`)}<output>${sec.n}</output>${btn('adet', '1', '+', '', `aria-label="${L('Artır', 'More')}"`)}</span>${btn('ekle', '', `${L('Sepete ekle', 'Add to basket')} · ${money(satirTutar(sec))}`, 'kb-dugme')}</div></div></div>` };
    },
    sepet: s => ({ type: 'cekmece', label: L('Sepet', 'Basket'), html: `<h2>${L('Sepetin', 'Your basket')}</h2>${s.sepet.length ? `
      <ul class="kb-satirlar">${s.sepet.map((r, i) => { const u = urun(r.id); return `<li>${foto(u)}<div><b>${ad(u)}${r.menu ? L(' menü', ' meal') : ''}</b><small>${r.ek.map(e => { const x = EKLER.find(y => y[0] === e); return L(x[1], x[2]); }).join(', ')}</small><span class="adet">${btn('satir', `${i},-1`, '−', '', `aria-label="${ad(u)}: ${L('azalt', 'fewer')}"`)}<output>${r.n}</output>${btn('satir', `${i},1`, '+', '', `aria-label="${ad(u)}: ${L('artır', 'more')}"`)}</span></div><strong>${money(satirTutar(r))}</strong></li>`; }).join('')}</ul>
      ${s.sepet.some(r => r.id === 'sogan') || s.kapali.sogan ? '' : `<div class="kb-oneri">${foto(urun('sogan'))}<span>${L('Yanına soğan halkası?', 'Onion rings on the side?')}</span>${btn('hizli', 'sogan', `+${money(150)}`)}</div>`}
      <div class="kb-ikili uc">${[['paket', L('Paket', 'Delivery')], ['gel', L('Gel al', 'Pick up')], ['masa', L('Masada', 'At the table')]].map(([id, n]) => btn('tip', id, n, '', `aria-pressed="${s.tip === id}"`)).join('')}</div>
      <p class="kb-bilgi">${icon('saat')}${sube(s)[1]} · ${s.tip === 'paket' ? L(`yaklaşık ${sube(s)[3]} dk`, `about ${sube(s)[3]} min`) : L(`${sube(s)[3] - 6} dk içinde hazır`, `ready in ${sube(s)[3] - 6} min`)}</p>
      <dl class="kb-toplam"><div><dt>${L('Toplam', 'Total')}</dt><dd>${money(toplam(s))}</dd></div></dl>${btn('gonder', '', L('Siparişi onayla', 'Place order'), 'kb-dugme genis')}`
      : `<p class="bos">${L('Henüz boş. Ateş seni bekliyor.', 'Nothing here yet. The fire is waiting.')}</p>${go('kb-menu', L('Menüye bak', 'See the menu'), 'kb-dugme genis')}`}` }),
    takip: s => {
      const o = s.siparisler.find(x => x.no === s.benim), adim = o ? o.adim : 3;
      return { type: 'cekmece', label: L('Sipariş takibi', 'Order tracking'), html: `<h2>${L('Sipariş', 'Order')} #${s.benim}</h2>
        <div class="kb-takipfoto">${loop(adim < 2 ? 'restoran/izgara' : 'restoran/ates', 'dolu')}<p>${adim > 2 ? L('Afiyet olsun', 'Enjoy') : adim > 1 ? L('Yola çıkıyor', 'Heading out') : L(`${sube(s)[3] - adim * 5} dk`, `${sube(s)[3] - adim * 5} min`)}</p></div>
        <ol class="kb-takip">${ADIMLAR().map((x, i) => `<li class="${i < adim || adim === 3 ? 'bitti' : i === adim ? 'simdi' : ''}">${x}</li>`).join('')}</ol>
        <p class="kb-bilgi">${L('Bu ekran mutfaktan yönetilir. Yönetim panelinde siparişi ilerletin, burası anında değişsin.', 'This screen is driven by the kitchen. Move the order along in the back office and watch it change here.')}</p>
        <a href="#panel" data-view="panel" class="kb-dugme genis">${L('Mutfak ekranına geç', 'Go to the kitchen screen')}</a>` };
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
      if (!s.layer) return { toast: `${ad(urun(id))} ${L('sepette', 'added')}` };
    },
    kutu(s) { s.sepet.push({ id: 'kor', menu: true, ek: [], n: 2 }); s.layer = { name: 'sepet' }; },
    satir(s, a) { const [i, v] = a.split(',').map(Number); s.sepet[i].n += v; if (!s.sepet[i].n) s.sepet.splice(i, 1); },
    sepetAc(s) { s.layer = { name: 'sepet' }; }, takip(s) { s.layer = { name: 'takip' }; }, tip(s, v) { s.tip = v; },
    sube(s, id) { s.sube = id; return { toast: L(`${sube(s)[1]} şubesi seçildi`, `${sube(s)[1]} selected`) }; },
    gonder(s) {
      const tutar = toplam(s);
      s.siparisler.push({ no: s.no, ad: ['Siz', 'You'], tip: s.tip, dk: 0, adim: 0, satir: s.sepet.map(r => [r.id, r.n, r.menu, r.ek]), tutar, yeni: true });
      s.sepet.forEach(r => { s.satilan[r.id] = (s.satilan[r.id] || 0) + r.n; });
      s.ciro += tutar; s.siparisSayi++; s.benim = s.no++; s.sepet = []; s.layer = { name: 'takip' };
      return { toast: L('Sipariş mutfağa düştü', 'The kitchen has your order'), panel: true };
    },
    ilerlet(s, no) { const o = s.siparisler.find(x => x.no === +no); o.adim++; o.yeni = false; if (o.adim > 2) s.siparisler = s.siparisler.filter(x => x !== o); },
    kapat(s, id) { s.kapali[id] = !s.kapali[id]; return { toast: s.kapali[id] ? L(`${ad(urun(id))} sitede tükendi göründü`, `${ad(urun(id))} now shows as sold out`) : L(`${ad(urun(id))} yeniden satışta`, `${ad(urun(id))} is back on sale`) }; }
  },

  panel: {
    name: ['Şube yönetimi', 'Store management'],
    hint: ['Sitede sipariş verin, burada mutfağa düşsün.', 'Order on the website and it lands in this kitchen.'],
    tabs: [['mutfak', ['Mutfak', 'Kitchen'], s => s.siparisler.length], ['satis', ['Satış', 'Sales']], ['menu', ['Menü ve stok', 'Menu and stock']]],
    view: {
      mutfak: s => `<div class="p-bas"><div><h1>${L('Mutfak ekranı', 'Kitchen screen')}</h1><p>${sube(s)[1]} · ${L('site, masa ve gel al siparişleri tek sırada', 'web, table and pick-up orders in one queue')}</p></div></div>
        <div class="kb-tahta">${[[L('Yeni', 'New'), L('Ateşe ver', 'Start')], [L('Ateşte', 'On the grill'), L('Paketle', 'Pack')], [L('Hazır', 'Ready'), L('Teslim et', 'Hand over')]].map(([b, d], a) => { const l = s.siparisler.filter(o => o.adim === a); return `<section><h2>${b}<span>${l.length}</span></h2>${l.map(o => `<article class="${o.yeni ? 'yeni-kart' : ''}"><header><b>#${o.no}</b><span>${o.dk ? L(`${o.dk} dk`, `${o.dk} min`) : L('şimdi', 'now')}</span></header><p>${isim(o.ad)} · ${{ paket: L('Paket', 'Delivery'), gel: L('Gel al', 'Pick up'), masa: L('Masa', 'Table') }[o.tip]}</p>
          <ul>${o.satir.map(([id, n, m, ek]) => `<li><b>${n}</b> ${ad(urun(id))}${m ? L(' menü', ' meal') : ''}${ek?.length ? `<small>+ ${ek.map(e => { const x = EKLER.find(y => y[0] === e); return L(x[1], x[2]); }).join(', ')}</small>` : ''}</li>`).join('')}</ul>${btn('ilerlet', o.no, d, `p-dugme ${a === 0 ? 'ana' : ''}`)}</article>`).join('') || `<p class="bos">${L('Boş', 'Empty')}</p>`}</section>`; }).join('')}</div>`,
      satis: s => `<div class="p-bas"><div><h1>${L('Bugünkü satış', 'Sales today')}</h1><p>${day(0, { weekday: 'long', day: 'numeric', month: 'long' })}</p></div></div>
        ${kpi([[L('Ciro', 'Revenue'), money(s.ciro), L('dünden %12 fazla', '12% above yesterday')], [L('Sipariş', 'Orders'), num(s.siparisSayi)], [L('Ortalama sepet', 'Average basket'), money(s.ciro / s.siparisSayi)], [L('Hazırlama süresi', 'Prep time'), L('7 dk', '7 min')]])}
        <div class="p-izgara"><div class="s7">${bars(L('Saatlik sipariş', 'Orders per hour'), [['11', 6], ['12', 14], ['13', 22], ['14', 12], ['15', 7], ['16', 6], ['17', 9], ['18', s.siparisSayi - 76]])}</div>
        <div class="s5">${ranks(L('En çok satanlar', 'Best sellers'), Object.entries(s.satilan).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([id, n]) => [ad(urun(id)), n]))}</div></div>`,
      menu: s => `<div class="p-bas"><div><h1>${L('Menü ve stok', 'Menu and stock')}</h1><p>${L('Kapattığınız ürün sitede aynı anda tükendi görünür.', 'Switch an item off and it shows as sold out on the site at once.')}</p></div></div>
        <div class="kutu tablo"><table><thead><tr><th>${L('Ürün', 'Item')}</th><th>${L('Fiyat', 'Price')}</th><th>${L('Durum', 'Status')}</th><th></th></tr></thead><tbody>${URUNLER.map(u => `<tr><td><span class="kb-pu">${foto(u)}${ad(u)}</span></td><td>${money(u.p)}</td><td>${s.kapali[u.id] ? tag(L('Tükendi', 'Sold out'), 'kotu') : tag(L('Satışta', 'On sale'), 'iyi')}</td><td class="sag">${btn('kapat', u.id, s.kapali[u.id] ? L('Satışa aç', 'Switch on') : L('Tükendi yap', 'Switch off'), 'p-dugme', `aria-label="${ad(u)}: ${s.kapali[u.id] ? L('satışa aç', 'switch on') : L('tükendi yap', 'switch off')}"`)}</td></tr>`).join('')}</tbody></table></div>`
    }
  },

  film: {
    title: ['Ateşten kapına, 15 saniyede.', 'From flame to front door in 15 seconds.'],
    text: ['Akşam saatlerinde Reels ve TikTok’ta gösterilecek iştah filmi. Her sahnede tek fikir, son karede tek çağrı var.', 'An appetite film for evening Reels and TikTok slots. One idea per shot, one call at the end.'],
    post: ['Köfte sipariş gelince ateşe girer. Bu akşam ne yiyeceğin belli. 🔥 İlk online siparişte patates bizden. #korburger', 'The patty hits the flame when you order. Tonight’s dinner is sorted. 🔥 Fries on us with your first online order. #korburger'],
    scenes: [
      { text: ['Önce ateş.', 'First, fire.'], shot: ['Izgaraya ilk köfte', 'First patty on the grill'] },
      { text: ['Sonra cheddar.', 'Then cheddar.'], shot: ['Cheddar erirken', 'Cheddar melting'] },
      { text: ['Bir kat daha.', 'And one more.'], at: 'alt', shot: ['Peynir akışı', 'Cheese pour'] },
      { text: ['Sos mu? Kor sosu.', 'Sauce? Kor sauce.'], shot: ['Sos dökülür', 'Sauce goes on'] },
      { text: ['14 dakikada kapında.', 'At your door in 14 minutes.'], shot: ['Paketten çıkış', 'Out of the bag'] },
      { text: ['Ateşi gördün.', 'You saw the fire.'], small: ['İlk siparişte patates bizden', 'Fries on us with your first order'], cta: ['Hemen sipariş ver', 'Order now'], shot: ['Alevler ve çağrı', 'Flames and the call'] }
    ]
  }
});
