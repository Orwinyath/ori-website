// Kor Burger: dört dükkânlı hamburgerci. Müşteri mahallesini ve yemediklerini seçer, siparişi mutfak rayına fiş olarak asılır;
// mutfak panelden fişi ilerlettikçe sitedeki ray ve müşterinin takip ekranı da değişir.

// icinde: a acı, o soğan, s süt, y yumurta, u susam, f fındık, g gluten. cikar: istenince konmayan malzemeler
const URUNLER = [
  { id: 'kor', kat: 'burger', buyuk: 1, tr: 'Kor Klasik', en: 'Kor Classic', p: 350, gr: 620, icinde: 'gsy', cikar: ['sos'], trD: '150 gram köfte, cheddar, kendi sosumuz, brioche ekmek. İlk gelene bunu öneriyoruz.', enD: 'A 150 g patty, cheddar, our own sauce and a brioche bun. The one we suggest if it’s your first time.', yeni: ['En çok satan', 'Best seller'] },
  { id: 'uclu', kat: 'burger', buyuk: 1, tr: 'Üç Kat', en: 'Triple Stack', p: 500, gr: 940, icinde: 'gsuo', cikar: ['sogan', 'tursu'], trD: 'Üç köfte, üç dilim cheddar, karamelize soğan, turşu. İki elle tut.', enD: 'Three patties, three slices of cheddar, caramelised onion, pickles. Use both hands.' },
  { id: 'acili', kat: 'burger', tr: 'Acılı Kor', en: 'Spicy Kor', p: 400, gr: 710, icinde: 'gsua', trD: 'Çift köfte, kaşar, közlenmiş Maraş biberi sosu. Gerçekten acı.', enD: 'Two patties, kashar cheese and roasted Maraş pepper sauce. It really is hot.', yeni: ['Acı', 'Hot'] },
  { id: 'klasik', kat: 'burger', tr: 'Bahçe Burger', en: 'Garden Burger', p: 350, gr: 640, icinde: 'gsuy', cikar: ['domates', 'tursu', 'mayonez'], trD: 'Köfte, cheddar, marul, domates, turşu, mayonez. Evde yapılanın kömürlüsü.', enD: 'Beef, cheddar, lettuce, tomato, pickles, mayo. The one you make at home, but over charcoal.' },
  { id: 'brios', kat: 'burger', tr: 'Çift Cheddar', en: 'Double Cheddar', p: 400, gr: 680, icinde: 'gsuyo', cikar: ['sogan'], trD: 'Köfte, iki dilim cheddar, közlenmiş soğan, tereyağında kızarmış ekmek.', enD: 'Beef, two slices of cheddar, charred onion, a bun toasted in butter.' },
  { id: 'citir', kat: 'tavuk', tr: 'Çıtır Tavuk Burger', en: 'Crispy Chicken Burger', p: 300, gr: 590, icinde: 'gsy', cikar: ['tursu', 'mayonez'], trD: 'But eti bir gece ayranda bekliyor. Marul, turşu, mayonez.', enD: 'Chicken thigh, left in ayran overnight. Lettuce, pickles, mayo.' },
  { id: 'bahce', kat: 'tavuk', tr: 'Izgara Tavuk Burger', en: 'Grilled Chicken Burger', p: 350, gr: 560, icinde: 'guy', cikar: ['domates', 'mayonez'], trD: 'Tavuk göğsü, ıspanak, domates, çekirdekli ekmek. Hafif bir şey isteyene.', enD: 'Chicken breast, spinach, tomato, seeded bun. For something lighter.' },
  { id: 'patates', kat: 'yan', tr: 'Baharatlı Patates', en: 'Spiced Fries', p: 150, gr: 380, icinde: 's', cikar: ['kasar'], trD: 'Elde kesiyoruz, üstüne biraz kaşar rendeliyoruz. Ketçap ve mayonez yanında.', enD: 'Cut by hand, with a little grated cheese on top. Ketchup and mayo on the side.', foto: 'restoran-patates' },
  { id: 'sogan', kat: 'yan', tr: 'Soğan Halkası', en: 'Onion Rings', p: 150, gr: 410, icinde: 'go', trD: '8 tane, yanında üç sos.', enD: 'Eight, with three dips.' },
  { id: 'cikolata', kat: 'icecek', tr: 'Fındıklı Shake', en: 'Hazelnut Shake', p: 200, gr: 520, icinde: 'sf', trD: 'Çikolatalı dondurma, süt, kavrulmuş Giresun fındığı. Kaşıkla geliyor.', enD: 'Chocolate ice cream, milk, roasted hazelnuts from Giresun. Comes with a spoon.' },
  { id: 'vanilya', kat: 'icecek', tr: 'Vanilyalı Shake', en: 'Vanilla Shake', p: 150, gr: 430, icinde: 's', trD: 'Vanilyalı dondurma, süt. Başka bir şey yok.', enD: 'Vanilla ice cream, milk. That’s it.' },
  { id: 'limonata', kat: 'icecek', tr: 'Naneli Limonata', en: 'Mint Lemonade', p: 100, gr: 140, icinde: '', trD: 'Her sabah sıkıyoruz, şekeri az. 400 ml.', enD: 'Squeezed every morning, not too sweet. 400 ml.' },
  { id: 'ayran', kat: 'dolap', tr: 'Ayran', en: 'Ayran', p: 50, icinde: 's' }, { id: 'kola', kat: 'dolap', tr: 'Kola', en: 'Cola', p: 100, icinde: '' }, { id: 'soda', kat: 'dolap', tr: 'Soda', en: 'Sparkling water', p: 50, icinde: '' }
];
const ICECEK = ['limonata', 'ayran', 'kola', 'soda']; // menünün yanında seçilebilenler
const KATEGORILER = [['burger', 'Burger', 'Burgers'], ['tavuk', 'Tavuk', 'Chicken'], ['yan', 'Yanına', 'On the side'], ['icecek', 'İçecek', 'Drinks']];
const EKLER = [['cheddar', 'Bir dilim cheddar daha', 'Another slice of cheddar', 50], ['kofte', 'Bir köfte daha', 'Another patty', 100], ['sogan', 'Karamelize soğan', 'Caramelised onion', 50], ['sos', 'Kor sosu', 'Kor sauce', 0]];
const CIKAR = { sos: ['Sossuz', 'No sauce'], sogan: ['Soğansız', 'No onion', 'o'], tursu: ['Turşusuz', 'No pickles'], domates: ['Domatessiz', 'No tomato'], mayonez: ['Mayonezsiz', 'No mayo', 'y'], kasar: ['Kaşarsız', 'No cheese', 's'] };
const YEMEZ = [['a', 'Acı', 'Hot food', 'acı', 'chilli'], ['o', 'Soğan', 'Onion', 'soğan', 'onion'], ['s', 'Süt ürünü', 'Dairy', 'süt', 'dairy'], ['y', 'Yumurta', 'Egg', 'yumurta', 'egg'], ['u', 'Susam', 'Sesame', 'susam', 'sesame'], ['f', 'Fındık', 'Hazelnut', 'fındık', 'hazelnut'], ['g', 'Gluten', 'Gluten', 'gluten', 'gluten']];
// Dükkânlar ve paket çıkardıkları mahalleler: [ad, yönelme eki, dakika]
const DUKKAN = [
  { id: 'alsancak', ad: 'Alsancak', adres: 'Kıbrıs Şehitleri Cd. 128', tel: '0232 000 00 00', yer: [['Alsancak', 'a', 14], ['Kahramanlar', 'a', 18], ['Basmane', 'ye', 19], ['Konak', 'a', 22], ['Göztepe', 'ye', 30]] },
  { id: 'bornova', ad: 'Bornova', adres: 'Süvari Cd. 41, Küçükpark', tel: '0232 000 00 01', yer: [['Erzene', 'ye', 15], ['Kazımdirik', 'e', 17], ['Ergene', 'ye', 18], ['Evka 3', 'e', 25]] },
  { id: 'karsiyaka', ad: 'Karşıyaka', adres: 'Kemalpaşa Cd. 60, Çarşı', tel: '0232 000 00 02', yer: [['Tuna', 'ya', 16], ['Donanmacı', 'ya', 17], ['Bostanlı', 'ya', 20], ['Mavişehir', 'e', 26]] },
  { id: 'bodrum', ad: 'Bodrum', adres: 'Neyzen Tevfik Cd. 174', tel: '0252 000 00 00', yer: [['Kumbahçe', 'ye', 16], ['Gümbet', 'e', 20], ['Konacık', 'a', 23], ['Bitez', 'e', 27]] }
];
const MAHALLE = DUKKAN.flatMap(d => d.yer.map(([ad, ek, dk]) => ({ ad, ek, dk, dukkan: d, en: dk > 20 ? 500 : 300, ucret: dk > 20 ? 50 : 0 })));
const MENU_FARKI = 150; // patates ve içecek
// "Ne kadar açsın?" basamakları: al = [ürün, menü mü]
const ACLIK = [
  { ad: ['Biraz', 'A bit'], al: [['citir']], yaz: ['Çıtır tavuk burger tek başına yeter.', 'A crispy chicken burger on its own will do.'] },
  { ad: ['Bayağı', 'Quite'], al: [['kor', true]], yaz: ['Kor Klasik menü. Patates ve limonata yanında geliyor.', 'A Kor Classic meal. Fries and a lemonade come with it.'] },
  { ad: ['Çok', 'Very'], al: [['uclu', true]], yaz: ['Üç Kat menü. Peçeteyi bol al.', 'A Triple Stack meal. Take extra napkins.'] },
  { ad: ['Kahvaltı da etmedim', 'I skipped breakfast'], al: [['uclu', true], ['sogan'], ['cikolata']], yaz: ['Üç Kat menü, soğan halkası, fındıklı shake. Tek başına bitireni az gördük, kalanı paketleriz.', 'A Triple Stack meal, onion rings and a hazelnut shake. Few people finish it alone, so we’ll box the rest.'] }
];
const EKIP = [
  ['ozan', 'Ozan Kılıç', ['Paketi kapatan', 'Packs the bags'], ['Patatesi ayrı sarıyor ki yolda buharlanmasın. Fişi iki kere okuyor, yine de arada bir sos unuttuğu oluyor.', 'Wraps the fries separately so they don’t steam on the way. Reads every ticket twice and still forgets a sauce now and then.']],
  ['deniz', 'Deniz Arı', ['Kurye', 'Delivers'], ['Alsancak içine scooterla, uzağa motorla geliyor. “Zile basma” yazarsan basmıyor, telefonla arıyor.', 'Rides a scooter around Alsancak and a motorbike further out. If you write “don’t ring the bell”, you’ll get a phone call instead.']],
  ['ece', 'Ece Yalın', ['Salon ve shake', 'Tables and shakes'], ['Masana o bakıyor. Shake’leri de o yapıyor, fındığı bol koyuyor.', 'Looks after your table. Makes the shakes too, and is generous with the hazelnuts.']]
];
const urun = id => URUNLER.find(u => u.id === id);
const ad = u => L(u.tr, u.en);
const foto = (u, cls = '', eager) => u.kat === 'dolap' ? '<i class="kb-kutu"></i>' : img(u.foto || `restoran/${u.id}`, ad(u), cls, eager);
const satirTutar = r => (urun(r.id).p + (r.menu ? MENU_FARKI : 0) + r.ek.reduce((t, e) => t + EKLER.find(x => x[0] === e)[3], 0)) * r.n;
const ara = s => s.sepet.reduce((t, r) => t + satirTutar(r), 0);
const adet = s => s.sepet.reduce((t, r) => t + r.n, 0);
const hedef = s => MAHALLE[s.mahalle];
const ucret = s => (s.tip === 'paket' ? hedef(s).ucret : 0);
const sure = s => (s.tip === 'paket' ? hedef(s).dk : 8) + s.yogun;
const eksik = s => (s.tip === 'paket' ? Math.max(0, hedef(s).en - ara(s)) : 0);
const yonel = m => `${m.ad}’${m.ek}`;
// Yemediği malzeme üründe varsa: koy = çıkarıp yapabildiklerimiz, kalan = çıkaramadıklarımız
function uygunMu(s, u) {
  const r = { koy: [], kalan: [] };
  s.yemez.filter(y => u.icinde.includes(y)).forEach(y => {
    const c = u.cikar?.find(k => CIKAR[k][2] === y);
    if (c) r.koy.push(c); else r.kalan.push(YEMEZ.find(x => x[0] === y));
  });
  return r;
}
// menu: yoksa false, varsa seçilen içecek
const kalem = (s, id, menu = false) => ({ id, menu: menu && ICECEK[0], ek: [], yok: uygunMu(s, urun(id)).koy, n: 1 });
const HAL = { paket: [['Sırada', 'Waiting'], ['Izgarada', 'On the grill'], ['Paketlendi', 'Packed'], ['Yolda', 'On its way']], gel: [['Sırada', 'Waiting'], ['Izgarada', 'On the grill'], ['Hazır', 'Ready']], masa: [['Sırada', 'Waiting'], ['Izgarada', 'On the grill'], ['Hazır', 'Ready']] };
// Müşterinin takip ekranı: her adımda siparişle kim ilgileniyor
const TAKIP = { // izgara bir video, ötekiler fotoğraf
  paket: [['cihan-pas', 'Siparişin mutfakta, sırada', 'Your order’s in the kitchen, waiting its turn'], ['izgara', 'Cihan Usta ızgaraya koydu', 'Cihan’s put it on the grill'], ['ozan-kutu', 'Ozan paketliyor', 'Ozan’s packing it'], ['deniz-yol', 'Deniz yola çıktı', 'Deniz is on the way'], ['deniz-kapi', 'Afiyet olsun', 'Enjoy your burger']],
  gel: [['cihan-pas', 'Siparişin mutfakta, sırada', 'Your order’s in the kitchen, waiting its turn'], ['izgara', 'Cihan Usta ızgaraya koydu', 'Cihan’s put it on the grill'], ['ver', 'Hazır, tezgâhta bekliyor', 'Ready, waiting at the counter'], ['ver', 'Afiyet olsun', 'Enjoy your burger']],
  masa: [['cihan-pas', 'Siparişin mutfakta, sırada', 'Your order’s in the kitchen, waiting its turn'], ['izgara', 'Cihan Usta ızgaraya koydu', 'Cihan’s put it on the grill'], ['ece', 'Ece masana getiriyor', 'Ece’s bringing it over'], ['ece', 'Afiyet olsun', 'Enjoy your burger']]
};
// Satış ekranındaki ikişer saatlik dilimler 11.00’de başlar; kapalıyken gelen sipariş ilk dilime yazılır
const dilim = () => { const n = Math.floor(((parseInt(yer.simdi(), 10) + 13) % 24) / 2); return n > 7 ? 0 : n; };
const fisSatir = ([id, n, m, ek = [], yok = [], hediye]) => `<li><b>${n}</b> ${ad(urun(id))}${m ? L(' menü', ' meal') : ''}${typeof m === 'string' ? `<small>${ad(urun(m))}</small>` : ''}${hediye ? `<small>${L('İlk sipariş, ücretsiz', 'First order, free')}</small>` : ''}${ek.length ? `<small>+ ${ek.map(e => { const x = EKLER.find(y => y[0] === e); return L(x[1], x[2]); }).join(', ')}</small>` : ''}${yok.length ? `<strong>${yok.map(k => L(...CIKAR[k])).join(', ')}</strong>` : ''}</li>`;
const damgalar = s => `<div class="kb-damga" role="img" aria-label="${L(`10 damganın ${s.damga} tanesi dolu`, `${s.damga} of 10 stamps`)}">${Array.from({ length: 10 }, (_, i) => `<i class="${i < s.damga ? 'vuruldu' : ''}">${i === 9 ? L('Bizden', 'Free') : i + 1}</i>`).join('')}</div>`;

ORI.basla({
  id: 'restoran', brand: 'Kor Burger', sector: ['Restoran', 'Restaurant'], sen: true,
  init: () => {
    const acik = yer.durum().acik; // kapalıyken gelen siparişler açılışta hazırlanmak üzere sırada bekler
    const siparis = (no, ad, tip, dk, adim, satir, tutar, ek) => ({ no, ad, tip, dk: acik ? dk : 0, adim: acik ? adim : 0, satir, tutar, ...ek });
    return {
      sepet: [], tip: 'paket', mahalle: 0, yemez: [], ac: 1, yogun: 0, ilk: true, damga: 6, odeme: 'kart', bilgi: { ad: '', adres: '', mutfak: '', kurye: '' },
      kapali: {}, no: 1043, benim: null, ciro: 48650, siparisSayi: 96, siteden: 41,
      siparisler: [
        siparis(1039, 'Elif T.', 'paket', 9, 1, [['uclu', 1], ['patates', 2]], 800, { mahalle: 'Kahramanlar', kurye: ['Zile basmayın, bebek uyuyor', 'Please don’t ring, the baby’s asleep'] }),
        siparis(1040, acik ? ['Masa 4', 'Table 4'] : 'Umut S.', acik ? 'masa' : 'gel', 6, 1, [['kor', 2], ['limonata', 2]], 900),
        siparis(1041, 'Mert A.', 'gel', 3, 0, [['citir', 1], ['cikolata', 1]], 500),
        siparis(1042, acik ? ['Masa 11', 'Table 11'] : 'Pelin D.', acik ? 'masa' : 'gel', 1, 0, [['acili', 1], ['uclu', 1, false, [], ['sogan']], ['sogan', 1]], 1050)
      ],
      saatler: [14, 22, 9, 8, 16, 14, 8, 5], satilan: { kor: 38, citir: 24, uclu: 19, patates: 44, acili: 16 }
    };
  },

  yer: { tel: '0232 000 00 00', adres: ['Kıbrıs Şehitleri Cd. 128, Alsancak', '128 Kıbrıs Şehitleri Cd., Alsancak'], harita: 'Kıbrıs Şehitleri Caddesi 128, Alsancak, Konak, İzmir', saat: Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map(g => [g, ['11.00', '02.00']])) },
  mesaj: {
    asil: ['kb-menu', ['Menü', 'Menu'], false, 'sepet'],
    merhaba: ['Selam, Kor Burger. Siparişin, adresin, aklına ne takıldıysa yaz. Izgara kalabalıkken cevap biraz gecikiyor.', 'Hi, this is Kor Burger. Ask about your order, delivery, anything. When the grill is busy we’re a bit slower to reply.'],
    sorular: [['Göztepe’ye getiriyor musunuz?', 'Do you deliver to Göztepe?'], ['Mantarlı burger hâlâ var mı?', 'Do you still do the mushroom burger?'], ['Bu akşam 8 kişi geleceğiz, yer olur mu?', 'There are 8 of us tonight. Is there a table?']],
    cevaplar: [['Notunu fişe ekledik.', 'We’ve added that to your ticket.'], ['Deniz yola çıktı, 5 dakikaya kapında.', 'Deniz is on the way, five minutes.'], ['Kusura bakma, eksiği hemen yolluyoruz.', 'Sorry about that. The missing bit is on its way.']],
    is: {
      ad: ['Siparişe çevir', 'Turn into an order'], oldu: ['Siparişi açıldı', 'Order created'],
      yap(s, y) { const v = Object.fromEntries(y.form.map(([k, d]) => [k[0], d])), n = parseInt(isim(v['Kaç kişi']), 10) || 10; s.siparisler.push({ no: s.no++, ad: y.ad, tip: 'paket', dk: 0, adim: 0, satir: [['kor', n, true]], tutar: n * 500, mahalle: ['Toplu sipariş', 'Group order'], kurye: v['Ne zaman, nereye'], yeni: true }); return { toast: L(`${isim(y.ad)} için fiş açıldı`, `Ticket created for ${isim(y.ad)}`) }; }
    },
    gelen: () => [
      { no: 'k1', ad: 'Burcu T.', saat: '11.24', m: [], form: [[['Telefon', 'Phone'], '0532 000 00 00'], [['Kaç kişi', 'How many'], ['24 kişi, üçü acı yemiyor', '24 people, three don’t eat spicy']], [['Ne zaman, nereye', 'When and where'], ['Cuma 12.30, Alsancak’taki ofise', 'Friday 12:30, our office in Alsancak']]] },
      { no: 'k2', ad: 'Mert A.', saat: '11.12', m: [{ t: ['1041 benim. Turşusuz yazmayı unuttum, olur mu?', 'I’m order 1041. I forgot to say no pickles, is that OK?'], saat: '11.12' }] },
      { no: 'k3', ad: 'Gizem O.', saat: '00.42', okundu: true, m: [{ t: ['Kapattınız mı?', 'Are you closed?'], saat: '00.40' }, { b: 1, t: ['Açığız. Paket 01.30’a kadar çıkıyor, söyle.', 'We’re open. Delivery runs until 01:30, go ahead.'], saat: '00.42' }] }
    ]
  },
  geriara: {
    alan: [['ad', ['Adın', 'Your name'], 'Burcu T.'], ['tel', ['Telefonun', 'Your phone'], '0532 000 00 00', 'tel', ['Telefon', 'Phone']], ['kac', ['Kaç kişisiniz?', 'How many of you?'], '24', 'text', ['Kaç kişi', 'How many']], ['zaman', ['Ne zaman, nereye?', 'When and where?'], ['Cuma 12.30, Alsancak’taki ofise', 'Friday 12:30, our office in Alsancak'], 'uzun', ['Ne zaman, nereye', 'When and where']]],
    dugme: ['Beni arayın', 'Call me'], acik: ['Öğle kalabalığı yoksa yarım saate arıyoruz.', 'We’ll call within half an hour, unless it’s the lunch rush.'], kapali: ['Şu an kapalıyız, 11.00’de açınca ilk seni arıyoruz.', 'We’re closed right now. You’ll be our first call at 11:00.']
  },
  sorular: [
    [['Kapıda kart geçiyor mu?', 'Can I pay by card at the door?'], ['Geçiyor, yemek kartı da geçiyor. Siparişte seç ki Deniz cihazı yanına alsın.', 'Yes, meal cards too. Choose it when you order so Deniz brings the card machine.']],
    [['Köfteyi az pişmiş yapıyor musunuz?', 'Can I have my burger rare?'], ['Yapmıyoruz. Kıyma olduğu için içini pembe bırakmıyoruz, ama kurutmuyoruz da.', 'No. It’s minced beef, so we don’t leave it pink inside. It won’t be dry either.']],
    [['Et nereden geliyor?', 'Where does the beef come from?'], ['Karabağlar’daki kasabımızdan, döş ve kaburga karışık. Köfteye dana etinden başka bir şey girmiyor.', 'From our butcher in Karabağlar, a mix of brisket and rib. Nothing but beef goes into the patty.']],
    [['Et yemeyene ne var?', 'What if I don’t eat meat?'], ['Menüde yazmıyor ama mantarlı burger yapıyoruz, 300 lira. Mantar her gün gelmiyor, söylemeden önce ara.', 'It isn’t on the menu, but we make a mushroom burger for €6. We don’t get mushrooms every day, so call first.']],
    [['Gece kaça kadar paket var?', 'How late do you deliver?'], ['01.30’a kadar. Son yarım saat kurye çıkmıyor, gelip alman gerekiyor.', 'Until 01:30. There’s no courier for the last half hour, so you’d need to come and pick it up.']],
    [['Masa ayırtabilir miyim?', 'Can I book a table?'], ['Altı kişiden kalabalıksanız ara, masaları birleştirelim. Daha azsanız gelin, en çok on dakika bekletiyoruz.', 'If there are more than six of you, call and we’ll push tables together. If not, just come. The longest wait is about ten minutes.']]
  ],

  site: () => `
    ${yer.serit(go('kb-menu', L('İlk online siparişte patates bizden', 'Free fries with your first online order')))}
    <header class="kb-ust"><a href="#kb-giris" data-go="kb-giris" class="kb-logo">Kor Burger</a>
      ${menu([go('kb-menu', L('Menü', 'Menu')), go('kb-yerler', L('Mahalleler', 'Delivery')), go('kb-ekip', L('Kim yapıyor', 'Who makes it')), go('kb-iletisim', L('Toplu sipariş', 'Group orders')), go('kb-soru', L('Sorular', 'Questions'))], go('kb-menu', L('Sipariş ver', 'Order now'), 'kb-dugme'), `${yer.ara('kb-tel')}<br>${L('Her gün 11.00–02.00', 'Every day 11:00–02:00')}`)}
      ${yer.ara('kb-tel')}${part('sepetDugme', 'div', 'kb-sag')}${menuBtn()}</header>
    <main>
    <section class="kb-giris" id="kb-giris"><div class="kb-gyazi"><h1>${words(L('Alsancak’ta\nkömürde\nburger', 'Burgers\nover\ncharcoal'))}</h1>
        <p>${L('Kıymayı her sabah kendimiz çekiyoruz. Köfteyi sen söyleyince ızgaraya koyuyoruz, o yüzden yedi dakika bekletiyoruz.', 'We’re in Alsancak, İzmir. We mince the beef every morning and put your patty on the grill when you order, so give us seven minutes.')}</p>
        ${part('nere', 'div', 'kb-nere')}</div>
      <figure>${img('restoran/cihan', L('Cihan Usta mutfak tezgâhından gülümsüyor, önünde burger tabakları', 'Cihan smiling through the kitchen hatch, burgers in front'), '', true)}<figcaption>${L('Cihan Usta, öğle kalabalığından önce', 'Cihan, just before the lunch rush')}</figcaption></figure></section>

    ${part('ray', 'section', 'kb-ray')}

    <section class="kb-aclik"><div class="kap">${part('aclik')}</div></section>

    <section class="kap kb-menu" id="kb-menu">${part('menu')}</section>

    <section class="kb-yerler" id="kb-yerler"><div class="kap"><div class="kb-ybas"><h2 data-gel>${L('Getirdiğimiz mahalleler', 'Where we deliver')}</h2><p>${L(`Mahalleni seç, süre ona göre değişsin. Yirmi dakikadan uzağa ${money(50)} alıyoruz. Patates de o yolda biraz yumuşuyor, baştan söyleyelim.`, `Pick your neighbourhood and the time changes with it. Beyond twenty minutes we charge ${money(50)}. The fries also go a little soft on a trip that long, so now you know.`)}</p></div>
      <figure data-gel="perde">${img('restoran/deniz-yol', L('Kurye Deniz kırmızı montu ve çantasıyla scooterın üstünde adrese bakıyor', 'Deniz the courier in a red coat, checking the address on a scooter'))}</figure>${part('yerler')}</div></section>

    <section class="kap kb-ekip" id="kb-ekip"><h2 data-gel>${L('Kim yapıyor, kim getiriyor', 'Who makes it, who brings it')}</h2>
      <div class="kb-usta"><figure data-gel>${img('restoran/cihan-pas', L('Cihan Usta ızgaranın arkasında gülüyor', 'Cihan laughing behind the grill'))}</figure>
        <blockquote data-gel><h3>${L('“Bir hafta donmuş köfte kullandım”', '“I used frozen patties for a week”')}</h3><p>${L('2021 yazında Bodrum’u yeni açmıştık, kıymayı yetiştiremedim. Bir hafta hazır donmuş köfte aldım. Üçüncü gün Gümbet’ten bir müşteri aradı: “Cihan, bu senin köften değil.” Ertesi hafta o mutfağa da kıyma makinesi koydum. Bir daha donmuş köfte almadım.', 'We’d just opened in Bodrum in the summer of 2021 and I couldn’t mince enough beef. I bought frozen patties for a week. On the third day a customer rang from Gümbet: “Cihan, this isn’t your patty.” The week after, I put a mincer in that kitchen too. I haven’t bought a frozen patty since.')}</p><footer>${L('Cihan Aydın, 2016’dan beri ızgaranın başında', 'Cihan Aydın, at the grill since 2016')}</footer></blockquote></div>
      <ul>${EKIP.map(([id, n, is, t], i) => `<li data-gel style="--i:${i}">${img(`restoran/${id}`, n)}<div><h3>${n}</h3><p class="kb-is">${L(...is)}</p><p>${L(...t)}</p></div></li>`).join('')}</ul></section>

    <section class="kb-soz"><div class="kap"><article data-gel><figure>${img('restoran/ozan-kutu', L('Ozan kutuları kurye çantasına yerleştiriyor', 'Ozan putting boxes into the delivery bag'))}</figure><div><h2>${L('Siparişin eksik geldiyse', 'If something’s missing')}</h2><p>${L('Oluyor, en çok da cuma akşamları. Fişin fotoğrafını at. Yakındaysan eksiği yarım saatte getiriyoruz, uzaktaysan parasını aynı gün kartına yatırıyoruz.', 'It happens, mostly on Friday nights. Send us a photo of the ticket. If you’re close, we’ll bring the missing bit within half an hour. If you’re further out, we refund your card the same day.')}</p>${yer.yaz('kb-dugme koyu', L('Fişin fotoğrafını at', 'Send the ticket'), L('Siparişim eksik geldi, fiş numaram ', 'Something was missing, my ticket number is '))}</div></article>
      <article class="kb-kart10" data-gel><h2>${L('Onuncu burger bizden', 'Your tenth burger is free')}</h2>${part('damga')}<p>${L('Buradan söylediğin her burgere bir damga vuruyoruz. Telefon numarana yazılıyor, kart taşımıyorsun. Yemek uygulamasından söylersen işlemiyor, çünkü numaran bize gelmiyor.', 'You get a stamp for every burger you order here. It’s saved to your phone number, so there’s no card to carry. Delivery app orders don’t count, because the apps don’t give us your number.')}</p></article></div></section>

    <section class="kap kb-yorum"><h2 data-gel>${L('Yorumlar', 'Reviews')}</h2><p>${L('1.260 yorumun ortalaması 4,7.', '4.7 on average, from 1,260 reviews.')}</p><ul>${[
      [5, 'Selin K.', ['Patates bile sıcak geldi. Sostan iki tane isteyin, bir tane yetmiyor.', 'Even the fries were hot. Ask for two sauces, one isn’t enough.']],
      [3, 'Tuğçe M.', ['Burger güzeldi ama patates ıslanmıştı, kutunun içi buhar olmuş.', 'Good burger, but the fries were soggy. The box was full of steam.'], ['Haklısın. Kutuyu değiştirdik, artık yanları delikli. Bir dahaki patates bizden, adını söylemen yeter.', 'You’re right. We’ve changed the box, the new one has holes in the sides. Your next fries are on us, just give your name.']],
      [5, 'Kaan D.', ['Zile basmayın yazmıştım, basmadılar. Bebek yine uyandı ama o onların suçu değil.', 'I wrote “don’t ring the bell” and they didn’t. The baby woke up anyway, but that’s not on them.']],
      [4, 'Onur B.', ['Üç Kat’ı öğlen yedim, akşam yemeğini atladım. İçerisi cumartesi çok kalabalık.', 'Had the Triple Stack for lunch and skipped dinner. It gets packed inside on Saturdays.']]
    ].map(([y, k, t, c], i) => `<li data-gel style="--i:${i}"><span role="img" aria-label="${L(`5 üzerinden ${y}`, `${y} out of 5`)}">${icon('yildiz').repeat(y)}</span><p>${L(...t)}</p><b>${k}</b>${c ? `<div><p>${L(...c)}</p><b>Cihan</b></div>` : ''}</li>`).join('')}</ul></section>

    <section class="kap kb-soru" id="kb-soru"><h2 data-gel>${L('Telefonda sorulanlar', 'What people ask on the phone')}</h2>${part('sorular')}</section>

    ${yer.bolum({ id: 'kb-iletisim', baslik: L('Alsancak dükkânı', 'The Alsancak shop'), yazi: L('Kıbrıs Şehitleri Cd. 128. İçeride on iki, kaldırımda altı masa var.', '128 Kıbrıs Şehitleri Cd. Twelve tables inside, six on the pavement.'), yollar: [[L('İ', 'T'), L('<b>İZBAN:</b> Alsancak durağından yürüyerek 6 dakika', '<b>Train:</b> six minutes on foot from Alsancak İZBAN station')], ['P', L('<b>Araba:</b> Cadde trafiğe kapalı, en yakın otopark iki sokak arkada', '<b>Car:</b> the street is closed to traffic. The nearest car park is two streets back')]], dugme: ['kb-dugme', 'kb-dugme cizgi'], form: [L('Ofise, doğum gününe toplu sipariş', 'Group orders for offices and birthdays'), L('On burger ve üstünü bir gün önceden söyle, sıcak yetişsin. Yirmiyi geçiyorsa ızgarayı oraya getirebiliyoruz.', 'For ten burgers or more, tell us a day ahead so they arrive hot. For more than twenty, we can bring the grill to you.')] })}
    </main>
    ${yer.alt(L('Alsancak, Bornova, Karşıyaka ve Bodrum’da kömürde burger. İlk dükkânı 2016’da açtık.', 'Charcoal burgers in Alsancak, Bornova, Karşıyaka and Bodrum. We opened the first shop in 2016.'), [[L('İletişim', 'Contact'), [yer.ara(), yer.yaz(), yer.yol()]], [L('Sipariş', 'Order'), [go('kb-menu', L('Menü', 'Menu')), go('kb-yerler', L('Getirdiğimiz mahalleler', 'Where we deliver')), go('kb-iletisim', L('Toplu sipariş', 'Group orders')), go('kb-soru', L('Sorular', 'Questions'))]], [L('Saatler', 'Hours'), [L('Her gün 11.00–02.00', 'Every day 11:00–02:00'), L('Paket 01.30’a kadar', 'Delivery until 01:30')]]])}
    ${part('altSepet')}`,

  parts: {
    sepetDugme: s => `${s.benim ? btn('takip', '', L('Siparişim', 'My order'), 'kb-siparisim') : ''}${btn('sepetAc', '', `${icon('sepet')}<b>${adet(s) ? money(ara(s)) : L('Sepet', 'Basket')}</b>`, 'kb-sepet', `aria-label="${L('Sepet', 'Basket')}, ${adet(s)} ${L('ürün', 'items')}"`)}`,
    altSepet: s => adet(s) ? btn('sepetAc', '', `<span>${L(`Sepeti gör, ${adet(s)} ürün`, `View basket, ${adet(s)} ${adet(s) === 1 ? 'item' : 'items'}`)}</span><b>${money(ara(s))}</b>`, 'kb-altsepet') : '',
    nere: s => {
      const m = hedef(s), { acik } = yer.durum();
      return `<label><span>${L('Nereye getirelim?', 'Where to?')}</span><select data-bind="mahalle" aria-label="${L('Mahalle', 'Neighbourhood')}">${DUKKAN.map(d => `<optgroup label="${d.ad}">${MAHALLE.map((x, i) => (x.dukkan === d ? `<option value="${i}" ${i === s.mahalle ? 'selected' : ''}>${x.ad}</option>` : '')).join('')}</optgroup>`).join('')}</select></label>
        <p><b>${acik ? L(`${m.dk + s.yogun} dakika`, `${m.dk + s.yogun} minutes`) : L(`En erken ${vakit(`11.${m.dk}`)}`, `From ${vakit(`11.${m.dk}`)}`)}</b><span>${m.ucret ? L(`getirme ${money(m.ucret)}`, `${money(m.ucret)} delivery`) : L('getirmesi ücretsiz', 'free delivery')}, ${L(`en az ${money(m.en)}`, `${money(m.en)} minimum`)}</span></p>${go('kb-menu', L('Menüye bak', 'See the menu'), 'kb-dugme koyu')}`;
    },
    // Mutfak rayı: paneldeki fişler burada isimsiz görünür
    ray: s => {
      const m = hedef(s), { acik } = yer.durum(), n = s.siparisler.length;
      return `<div class="kap"><h2>${L('Mutfakta şu an', 'In the kitchen right now')}</h2><p>${!acik ? L('Izgara sönük, 11.00’de yakıyoruz. Siparişini şimdiden bırakabilirsin.', 'The grill’s off until 11:00. You can leave your order now.') : `${L(`${n} fiş asılı.`, `${n} ${n === 1 ? 'ticket' : 'tickets'} on the rail.`)} ${s.yogun ? L(`Kalabalığız, ${yonel(m)} ${m.dk + s.yogun} dakikayı buluyor.`, `We’re busy, so ${m.ad} is taking about ${m.dk + s.yogun} minutes.`) : L(`Şimdi söylersen ${yonel(m)} ${m.dk} dakikada geliyor.`, `Order now and it’s in ${m.ad} in about ${m.dk} minutes.`)}`}</p></div>
        <div class="kb-demir"><ul class="kap">${s.siparisler.map(o => `<li class="${o.no === s.benim ? 'benim' : ''} a${o.adim}"><div><b>${o.no}</b>${o.no === s.benim ? `<i>${L('Seninki', 'Yours')}</i>` : ''}<ul>${o.satir.slice(0, 3).map(([id, x, menu]) => `<li>${x} ${ad(urun(id))}${menu ? L(' menü', ' meal') : ''}</li>`).join('')}</ul><em>${acik ? L(...HAL[o.tip][o.adim]) : L('11.00 için', 'For 11:00')}</em></div></li>`).join('')}${s.benim ? '' : `<li class="kb-bosyer">${go('kb-menu', L('Seninki buraya', 'Yours goes here'))}</li>`}</ul></div>`;
    },
    aclik: s => {
      const a = ACLIK[s.ac], tutar = a.al.reduce((t, [id, menu]) => t + urun(id).p + (menu ? MENU_FARKI : 0), 0), bitti = a.al.some(([id]) => s.kapali[id]);
      return `<div class="kb-kac"><h2 data-gel><label for="kbAc">${L('Ne kadar açsın?', 'How hungry are you?')}</label></h2><output for="kbAc">${L(...a.ad)}</output><input type="range" id="kbAc" min="0" max="3" step="1" value="${s.ac}" data-bind="ac" style="--v:${s.ac / 3}" aria-valuetext="${L(...a.ad)}"><p><span>${L('Atıştırsam yeter', 'Just a bite')}</span><span>${L('Dünden beri yemedim', 'Not since yesterday')}</span></p></div>
        <div class="kb-onu"><div class="kb-tabak n${a.al.length}">${a.al.map(([id]) => foto(urun(id))).join('')}</div><div><p>${L(...a.yaz)}</p>${btn('aclikEkle', '', bitti ? L('Bugün bitti', 'Sold out today') : `<span>${L('Sepete at', 'Add to basket')}</span><b>${money(tutar)}</b>`, 'kb-dugme', bitti ? 'disabled' : '')}</div></div>`;
    },
    menu: s => `<div class="kb-menubas"><h2>${L('Menü', 'Menu')}</h2><nav class="kb-kat" aria-label="${L('Menü bölümleri', 'Menu sections')}">${KATEGORILER.map(([id, tr, en]) => go(`kat-${id}`, L(tr, en))).join('')}</nav></div>
      <div class="kb-yemez"><p>${L('Yemediğin bir şey var mı?', 'Anything you don’t eat?')}</p><div>${YEMEZ.map(([id, tr, en]) => btn('yemez', id, L(tr, en), '', `aria-pressed="${s.yemez.includes(id)}"`)).join('')}</div>${s.yemez.length ? `<small>${L('Bunu fişe de yazıyoruz. Mutfağımız küçük, hepsi aynı tezgâhta yapılıyor. Ciddi alerjin varsa söylemeden önce ara.', 'We’ll write this on your ticket too. Our kitchen is small and everything is made on the same counter. If you have a serious allergy, call before you order.')}</small>` : ''}</div>
      ${KATEGORILER.map(([id, tr, en]) => `<div class="kb-grup" id="kat-${id}"><h3>${L(tr, en)}</h3><ul>${URUNLER.filter(u => u.kat === id).map(u => {
        const bitti = s.kapali[u.id], { koy, kalan } = uygunMu(s, u);
        const not = kalan.length ? L(`İçinde ${kalan.map(x => x[3]).join(' ve ')} var`, `Contains ${kalan.map(x => x[4]).join(' and ')}`) : koy.length ? L(`${koy.map(k => CIKAR[k][0]).join(', ')} yapıyoruz`, `We’ll make it with ${koy.map(k => CIKAR[k][1].toLowerCase()).join(', ')}`) : '';
        return `<li class="${u.buyuk ? 'buyuk' : ''} ${bitti ? 'bitti' : kalan.length ? 'olmaz' : ''}"><button type="button" class="kb-kart" data-act="urun" data-arg="${u.id}" ${bitti ? 'disabled' : ''}><span class="kb-foto">${foto(u)}</span><span class="kb-yazi"><strong>${ad(u)}</strong><small>${L(u.trD, u.enD)}</small><b>${money(u.p)}${bitti ? `<em class="son">${L('Bugün bitti', 'Sold out today')}</em>` : not ? `<em class="${kalan.length ? 'var' : 'olur'}">${not}</em>` : u.yeni ? `<em>${L(...u.yeni)}</em>` : ''}</b></span></button>${bitti ? '' : btn('hizli', u.id, '+', 'kb-arti', `aria-label="${ad(u)}: ${L('sepete at', 'add to basket')}"`)}</li>`;
      }).join('')}${id === 'burger' ? `<li class="kb-izgara">${loop('restoran/izgara')}<p>${L('Cheddar’ı köfte ızgaradayken koyuyoruz, eriyip yapışsın.', 'The cheddar goes on while the patty’s still on the grill, so it melts and sticks.')}</p></li>` : ''}${id === 'icecek' ? `<li class="kb-dolap"><h4>${L('Dolaptan', 'From the fridge')}</h4><ul>${URUNLER.filter(u => u.kat === 'dolap').map(u => `<li><span>${ad(u)}${s.kapali[u.id] ? ` <em class="son">${L('Bugün bitti', 'Sold out today')}</em>` : uygunMu(s, u).kalan.length ? ` <em class="var">${L('İçinde süt var', 'Contains dairy')}</em>` : ''}</span><b>${money(u.p)}</b>${s.kapali[u.id] ? '' : btn('hizli', u.id, '+', 'kb-arti', `aria-label="${ad(u)}: ${L('sepete at', 'add to basket')}"`)}</li>`).join('')}</ul></li>` : ''}</ul></div>`).join('')}`,
    yerler: s => `<ul class="kb-dukkan">${DUKKAN.map(d => `<li><h3>${d.ad}</h3><p>${d.adres}<br><a href="tel:+9${d.tel.replace(/\D/g, '')}">${d.tel}</a></p><div>${MAHALLE.map((m, i) => (m.dukkan === d ? btn('mahalleSec', i, `<span>${m.ad}</span><b>${L(`${m.dk + s.yogun} dk`, `${m.dk + s.yogun} min`)}</b>`, '', `aria-pressed="${s.mahalle === i}"`) : '')).join('')}</div></li>`).join('')}</ul>`,
    damga: damgalar
  },

  layers: {
    urun: (s, k) => {
      const u = urun(k.id), r = k.sec, { kalan } = uygunMu(s, u), burger = u.kat === 'burger' || u.kat === 'tavuk';
      return { type: 'pencere kb-pencere', label: ad(u), html: `<div class="kb-detay"><figure>${foto(u, '', true)}</figure><div><h2>${ad(u)}</h2><p>${L(u.trD, u.enD)}</p><small>${u.gr} kcal. ${u.icinde ? `${L('İçinde', 'Contains')} ${YEMEZ.filter(x => u.icinde.includes(x[0])).map(x => L(x[3], x[4])).join(', ')}${L(' var.', '.')}` : ''}</small>
        ${kalan.length ? `<p class="kb-uyar">${L(`${kalan.map(x => x[1]).join(', ')} yemiyorum demiştin. Bunu çıkaramıyoruz.`, `You said no ${kalan.map(x => x[4]).join(', ')}. We can’t take it out of this one.`)}</p>` : ''}
        ${burger ? `<fieldset><legend>${L('Yanında', 'On the side')}</legend><div class="kb-ikili">${btn('menuSec', '0', `${L('Sadece burger', 'Just the burger')}<small>${money(u.p)}</small>`, '', `aria-pressed="${!r.menu}"`)}${btn('menuSec', '1', `${L('Patates ve içecek', 'Fries and a drink')}<small>+${money(MENU_FARKI)}</small>`, '', `aria-pressed="${!!r.menu}"`)}</div>${r.menu ? `<div class="kb-cikar sec">${ICECEK.filter(x => !s.kapali[x]).map(x => btn('icecek', x, ad(urun(x)), '', `aria-pressed="${r.menu === x}"`)).join('')}</div>` : ''}</fieldset>` : ''}
        ${u.cikar ? `<fieldset><legend>${L('Neyi koymayalım?', 'Anything to leave out?')}</legend><div class="kb-cikar">${u.cikar.map(c => btn('yok', c, L(...CIKAR[c]), '', `aria-pressed="${r.yok.includes(c)}"`)).join('')}</div></fieldset>` : ''}
        ${burger ? `<fieldset><legend>${L('Üstüne', 'Add')}</legend>${EKLER.map(([id, tr, en, f]) => btn('ek', id, `<span>${L(tr, en)}</span><b>${f ? `+${money(f)}` : L('ücretsiz', 'free')}</b>`, 'kb-ek', `aria-pressed="${r.ek.includes(id)}"`)).join('')}</fieldset>` : ''}
        <div class="kb-ekle"><span class="adet">${btn('adet', '-1', '−', '', `aria-label="${L('Azalt', 'Fewer')}" ${r.n < 2 ? 'disabled' : ''}`)}<output>${r.n}</output>${btn('adet', '1', '+', '', `aria-label="${L('Artır', 'More')}"`)}</span>${btn('ekle', '', `<span>${L('Sepete at', 'Add to basket')}</span><b>${money(satirTutar(r))}</b>`, 'kb-dugme')}</div></div></div>` };
    },
    // Sepet, mutfağa giden fişin kendisi gibi görünür
    sepet: s => {
      const m = hedef(s), { acik } = yer.durum(), alan = (id, etiket, ornek) => `<label>${etiket}<input data-bind="alan" data-arg="${id}" maxlength="70" autocomplete="off" value="${esc(s.bilgi[id])}" placeholder="${ornek}"></label>`;
      if (!s.sepet.length) return { type: 'cekmece kb-cekmece', label: L('Sepet', 'Basket'), html: `<h2>${L('Sepetin boş', 'Your basket is empty')}</h2><p>${L('Ne yiyeceğine karar veremediysen Kor Klasik’le başla.', 'If you can’t decide, start with the Kor Classic.')}</p>${go('kb-menu', L('Menüye git', 'Go to the menu'), 'kb-dugme')}` };
      return { type: 'cekmece kb-cekmece', label: L('Sepet', 'Basket'), html: `<h2>${L('Fişin', 'Your ticket')}</h2>
      <div class="kb-fis"><header><b>Kor Burger</b><span>${m.dukkan.adres}</span><span>${day(0, { day: '2-digit', month: '2-digit', year: 'numeric' })} ${vakit(yer.simdi())}, ${L('fiş', 'no.')} ${s.no}</span></header>
        <ul>${s.sepet.map((r, i) => { const u = urun(r.id), ekler = r.ek.map(e => { const x = EKLER.find(y => y[0] === e); return `+ ${L(x[1], x[2])}`; }); return `<li><div><b>${ad(u)}${r.menu ? L(' menü', ' meal') : ''}</b>${r.menu ? `<small>${L('Patates', 'Fries')}, ${ad(urun(r.menu))}</small>` : ''}${ekler.map(e => `<small>${e}</small>`).join('')}${r.yok.map(k => `<small class="yok">${L(...CIKAR[k])}</small>`).join('')}<span class="adet">${btn('satir', `${i},-1`, '−', '', `aria-label="${ad(u)}: ${L('azalt', 'fewer')}"`)}<output>${r.n}</output>${btn('satir', `${i},1`, '+', '', `aria-label="${ad(u)}: ${L('artır', 'more')}"`)}</span></div><strong>${money(satirTutar(r))}</strong></li>`; }).join('')}
        ${s.ilk && !s.kapali.patates ? `<li class="hediye"><div><b>${ad(urun('patates'))}</b><small>${L('İlk siparişin, bizden', 'Your first order, on us')}</small></div><strong>${money(0)}</strong></li>` : ''}
        ${ucret(s) ? `<li><div>${L(`${m.ad} getirme`, `Delivery to ${m.ad}`)}</div><strong>${money(ucret(s))}</strong></li>` : ''}</ul>
        ${s.yemez.length ? `<p>${L('YEMİYOR', 'DOESN’T EAT')}: ${YEMEZ.filter(x => s.yemez.includes(x[0])).map(x => L(x[3], x[4])).join(', ')}</p>` : ''}
        <dl><dt>${L('Toplam', 'Total')}</dt><dd>${money(ara(s) + ucret(s))}</dd></dl></div>
      ${s.sepet.some(r => r.id === 'sogan') || s.kapali.sogan ? '' : `<div class="kb-oneri">${foto(urun('sogan'))}<span>${L('Soğan halkası da atalım mı?', 'Throw in some onion rings?')}</span>${btn('hizli', 'sogan', `+${money(150)}`)}</div>`}
      <div class="kb-ikili uc">${[['paket', L('Eve getirin', 'Deliver it')], ['gel', L('Gelip alacağım', 'I’ll pick up')], ...(acik ? [['masa', L('Dükkândayım', 'I’m in the shop')]] : [])].map(([id, n]) => btn('tip', id, n, '', `aria-pressed="${s.tip === id}"`)).join('')}</div>
      <div class="kb-alanlar">${alan('ad', L('Adın', 'Your name'), L('Zeynep A.', 'Emma W.'))}${s.tip === 'paket' ? `<label>${L('Mahalle', 'Neighbourhood')}<select data-bind="mahalle">${MAHALLE.map((x, i) => `<option value="${i}" ${i === s.mahalle ? 'selected' : ''}>${x.ad}</option>`).join('')}</select></label>${alan('adres', L('Sokak, kapı, kat', 'Street, door, floor'), L('1469. Sokak 12, kat 3', '1469 Sokak 12, 3rd floor'))}${alan('kurye', L('Kuryeye not', 'Note for the courier'), L('Zile basma, bebek uyuyor', 'Don’t ring, the baby’s asleep'))}` : ''}${s.tip === 'masa' ? alan('adres', L('Masa numaran', 'Your table number'), '7') : ''}${alan('mutfak', L('Mutfağa not', 'Note for the kitchen'), L('Patates iyi kızarsın', 'Make the fries extra crispy'))}</div>
      <fieldset class="kb-odeme"><legend>${L('Ödeme', 'Payment')}</legend><div class="kb-cikar sec">${[['kart', L('Kapıda kart', 'Card at the door')], ['nakit', L('Nakit', 'Cash')], ['yemek', L('Yemek kartı', 'Meal card')]].map(([id, n]) => btn('odeme', id, id === 'kart' && s.tip !== 'paket' ? L('Kart', 'Card') : n, '', `aria-pressed="${s.odeme === id}"`)).join('')}</div></fieldset>
      ${btn('gonder', '', eksik(s) ? L(`${m.ad} için en az ${money(m.en)}, ${money(eksik(s))} eksik`, `${money(m.en)} minimum for ${m.ad}, ${money(eksik(s))} to go`) : `<span>${acik ? L('Mutfağa gönder', 'Send to the kitchen') : L('Açılış için bırak', 'Leave it for 11:00')}</span><b>${acik ? L(`${sure(s)} dakika`, `${sure(s)} min`) : vakit(`11.${String(sure(s)).padStart(2, '0')}`)}</b>`, 'kb-dugme', eksik(s) ? 'disabled' : '')}` };
    },
    takip: s => {
      const o = s.siparisler.find(x => x.no === s.benim), liste = TAKIP[s.benimTip], adim = o ? o.adim : liste.length - 1, { acik } = yer.durum();
      return { type: 'cekmece kb-cekmece', label: L('Siparişim', 'My order'), html: `<h2>${L('Fiş', 'Ticket')} ${s.benim}</h2>
        <figure class="kb-takipfoto">${liste[adim][0] === 'izgara' ? loop('restoran/izgara', '', true) : img(`restoran/${liste[adim][0]}`, '', '', true)}<figcaption>${L(liste[adim][1], liste[adim][2])}</figcaption></figure>
        ${o ? `<p class="kb-kalan">${acik ? L(`Yaklaşık ${Math.max(3, o.sure - adim * 4)} dakika`, `About ${Math.max(3, o.sure - adim * 4)} minutes`) : L('11.00’de ilk bunu yapıyoruz', 'It’ll be the first one we make at 11:00')}</p>` : ''}
        <ol class="kb-takip">${liste.map(([, tr, en], i) => `<li class="${i < adim || !o ? 'bitti' : i === adim ? 'simdi' : ''}">${L(tr, en)}</li>`).join('')}</ol>
        <div class="kb-mini"><p>${L(`Damga kartın, ${10 - s.damga} burger sonra biri bizden`, `Your stamps, ${10 - s.damga} more and one’s on us`)}</p>${damgalar(s)}</div>
        <div class="y-dugmeler">${yer.ara('kb-dugme cizgi', L('Dükkânı ara', 'Call the shop'))}${btn('close', '', L('Tamam', 'Done'), 'kb-dugme')}</div>` };
    }
  },

  act: {
    mahalle(s, i) { s.mahalle = +i; },
    mahalleSec(s, i) { s.mahalle = +i; const m = hedef(s); return { toast: L(`${yonel(m)} ${m.dk + s.yogun} dakika, ${m.dukkan.ad} dükkânından çıkıyor`, `${m.ad}, ${m.dk + s.yogun} minutes from our ${m.dukkan.ad} shop`) }; },
    ac(s, v) { s.ac = +v; },
    aclikEkle(s) { ACLIK[s.ac].al.forEach(([id, menu]) => s.sepet.push(kalem(s, id, !!menu))); s.layer = { name: 'sepet' }; },
    // Sepettekiler de yeni seçime göre düzelir
    yemez(s, id) { s.yemez = s.yemez.includes(id) ? s.yemez.filter(x => x !== id) : [...s.yemez, id]; s.sepet.forEach(r => { r.yok = [...new Set([...r.yok, ...uygunMu(s, urun(r.id)).koy])]; }); },
    urun(s, id) { s.layer = { name: 'urun', id, sec: kalem(s, id) }; },
    menuSec(s, v) { s.layer.sec.menu = v === '1' && ICECEK[0]; }, icecek(s, id) { s.layer.sec.menu = id; },
    ek(s, id) { const r = s.layer.sec; r.ek = r.ek.includes(id) ? r.ek.filter(x => x !== id) : [...r.ek, id]; },
    yok(s, id) { const r = s.layer.sec; r.yok = r.yok.includes(id) ? r.yok.filter(x => x !== id) : [...r.yok, id]; },
    adet(s, v) { s.layer.sec.n = Math.min(9, s.layer.sec.n + +v); },
    ekle(s) { s.sepet.push(s.layer.sec); s.layer = { name: 'sepet' }; },
    hizli(s, id) {
      const y = kalem(s, id), r = s.sepet.find(x => x.id === id && !x.menu && !x.ek.length && x.yok.join() === y.yok.join());
      if (r) r.n++; else s.sepet.push(y);
      if (!s.layer) return { toast: L(`${ad(urun(id))} sepette`, `${ad(urun(id))} is in your basket`) };
    },
    satir(s, a) { const [i, v] = a.split(',').map(Number); s.sepet[i].n += v; if (!s.sepet[i].n) s.sepet.splice(i, 1); },
    sepetAc(s) { s.layer = { name: 'sepet' }; }, takip(s) { s.layer = { name: 'takip' }; }, tip(s, v) { s.tip = v; }, odeme(s, v) { s.odeme = v; }, alan(s, v, n) { s.bilgi[n.dataset.arg] = v; },
    gonder(s) {
      const b = s.bilgi, tutar = ara(s) + ucret(s), satir = s.sepet.map(r => [r.id, r.n, r.menu, r.ek, r.yok]);
      if (s.ilk && !s.kapali.patates) satir.push(['patates', 1, false, [], uygunMu(s, urun('patates')).koy, true]);
      s.siparisler.push({ no: s.no, ad: b.ad.trim() || ['Zeynep A.', 'Emma W.'], tip: s.tip, mahalle: s.tip === 'paket' ? hedef(s).ad : '', masa: s.tip === 'masa' ? b.adres.trim() || '7' : '', dk: 0, adim: 0, sure: sure(s), satir, tutar, yemez: [...s.yemez], mutfak: b.mutfak.trim(), kurye: s.tip === 'paket' ? b.kurye.trim() : '', yeni: true });
      s.sepet.forEach(r => { s.satilan[r.id] = (s.satilan[r.id] || 0) + r.n; });
      const burger = s.sepet.filter(r => ['burger', 'tavuk'].includes(urun(r.id).kat)).reduce((t, r) => t + r.n, 0);
      s.damga = Math.min(9, s.damga + burger); s.ciro += tutar; s.siparisSayi++; s.siteden++; s.saatler[dilim()]++; s.ilk = false;
      s.benim = s.no++; s.benimTip = s.tip; s.sepet = []; s.layer = { name: 'takip' };
      return { toast: L('Fişin mutfağa asıldı', 'Your ticket is on the rail'), panel: true };
    },
    ilerlet(s, no) {
      const o = s.siparisler.find(x => x.no === +no), son = o.tip === 'paket' ? 3 : 2;
      o.adim++; o.yeni = false;
      if (o.adim > son) s.siparisler = s.siparisler.filter(x => x !== o);
      if (o.adim === 3 && o.tip === 'paket') return { toast: L(`Deniz çıktı, ${isim(o.ad)} mesajla öğrendi`, `Deniz has left, ${isim(o.ad)} got a text`) };
    },
    yogun(s, v) { s.yogun = +v; return { toast: s.yogun ? L(`Sitede bütün süreler ${v} dakika uzadı`, `All times on the site are now ${v} minutes longer`) : L('Sitede süreler normale döndü', 'Times on the site are back to normal') }; },
    kapat(s, id) { s.kapali[id] = !s.kapali[id]; return { toast: s.kapali[id] ? L(`${ad(urun(id))} sitede “bugün bitti” oldu`, `${ad(urun(id))} now shows as sold out`) : L(`${ad(urun(id))} yeniden satışta`, `${ad(urun(id))} is back on sale`) }; }
  },

  panel: {
    name: ['Dükkân ekranı', 'Shop screen'], hint: ['Süreyi uzatırsanız site de hemen değişir.', 'Change the wait here and the site changes too.'],
    tabs: [['mutfak', ['Fişler', 'Tickets'], s => s.siparisler.length], ['satis', ['Satış', 'Sales']], ['menu', ['Menü', 'Menu']]],
    view: {
      mutfak: s => `<div class="p-bas"><div><h1>${L('Fişler', 'Tickets')}</h1><p>Alsancak, ${L(`${s.siparisler.length} açık fiş`, `${s.siparisler.length} open`)}</p></div><div class="kb-yogun" role="group" aria-label="${L('Bekleme süresi', 'Waiting time')}"><span>${L('Kalabalık mı?', 'Busy?')}</span>${[[0, L('Normal', 'Normal')], [10, L('+10 dk', '+10 min')], [20, L('+20 dk', '+20 min')]].map(([v, n]) => btn('yogun', v, n, 'p-dugme', `aria-pressed="${s.yogun === v}"`)).join('')}</div></div>
        <div class="kb-tahta">${[[L('Sırada', 'Waiting'), [0]], [L('Izgarada', 'On the grill'), [1]], [L('Hazır ve yolda', 'Ready and on the way'), [2, 3]]].map(([baslik, adimlar]) => { const l = s.siparisler.filter(o => adimlar.includes(o.adim)); return `<section><h2>${baslik}<span>${l.length}</span></h2>${l.map(o => `<article class="${o.yeni ? 'yeni-kart' : ''} ${o.dk > 7 ? 'gec' : ''}"><header><b>${o.no}</b><span>${o.dk ? L(`${o.dk} dk`, `${o.dk} min`) : L('yeni', 'new')}</span></header><p><b>${isim(o.ad)}</b>${{ paket: isim(o.mahalle || ''), gel: L('Gelip alacak', 'Pick-up'), masa: o.masa ? L(`Masa ${o.masa}`, `Table ${o.masa}`) : L('Salonda', 'Eating in') }[o.tip]}</p>
          <ul>${o.satir.map(fisSatir).join('')}</ul>${o.yemez?.length ? `<p class="kb-dikkat">${L('Yemiyor', 'Doesn’t eat')}: ${YEMEZ.filter(x => o.yemez.includes(x[0])).map(x => L(x[3], x[4])).join(', ')}</p>` : ''}${o.mutfak ? `<p class="kb-pnot">${esc(o.mutfak)}</p>` : ''}${o.kurye ? `<p class="kb-pnot">${L('Kurye', 'Courier')}: ${isim(o.kurye)}</p>` : ''}
          ${btn('ilerlet', o.no, o.adim === 0 ? L('Izgaraya koy', 'Put on the grill') : o.adim === 1 ? L('Hazır', 'Ready') : o.adim === 3 ? L('Teslim edildi', 'Delivered') : { paket: L('Deniz’e ver', 'Hand to Deniz'), gel: L('Müşteri aldı', 'Picked up'), masa: L('Masaya gitti', 'Served') }[o.tip])}</article>`).join('') || `<p class="bos">${L('Fiş yok', 'No tickets')}</p>`}</section>`; }).join('')}</div>`,
      satis: s => `<div class="p-bas"><div><h1>${L('Son 24 saat', 'Last 24 hours')}</h1><p>${L('Bütün dükkânlar', 'All shops')}</p></div></div>
        ${kpi([[L('Ciro', 'Sales'), money(s.ciro), L('önceki günden %12 fazla', '12% above the day before')], [L('Fiş', 'Tickets'), num(s.siparisSayi)], [L('Ortalama fiş', 'Average ticket'), money(s.ciro / s.siparisSayi)], [L('Uygulama komisyonu', 'App commission'), money(4930), L('siteden gelende yok', 'none on your own site')]])}
        <div class="p-izgara"><div class="s7">${bars(L('Fişler hangi saatte geldi', 'When the tickets came in'), ['11', '13', '15', '17', '19', '21', '23', '01'].map((x, i) => [x, s.saatler[i]]))}</div>
        <div class="s5">${ranks(L('Siparişler nereden geldi', 'Where orders came from'), [[L('Kendi sitemiz', 'Our own site'), s.siteden], [L('Yemek uygulamaları', 'Delivery apps'), 33], [L('Telefon ve WhatsApp', 'Phone and WhatsApp'), 14], [L('Dükkânda', 'In the shop'), 8]])}</div>
        <div class="s12">${ranks(L('En çok satanlar', 'Best sellers'), Object.entries(s.satilan).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([id, n]) => [ad(urun(id)), n]))}</div></div>`,
      menu: s => `<div class="p-bas"><div><h1>${L('Menü', 'Menu')}</h1><p>${L('Biten ürünü kapatın, sitede “bugün bitti” yazsın.', 'Switch off whatever has run out and the site will say so.')}</p></div></div>
        <ul class="kb-stok">${URUNLER.map(u => `<li class="${s.kapali[u.id] ? 'yok' : ''}">${foto(u)}<p><b>${ad(u)}</b>${money(u.p)}</p>${btn('kapat', u.id, s.kapali[u.id] ? L('Bitti', 'Sold out') : L('Satışta', 'On sale'), 'kb-anahtar', `role="switch" aria-checked="${!s.kapali[u.id]}" aria-label="${ad(u)}: ${L('satışta', 'on sale')}"`)}</li>`).join('')}</ul>`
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
