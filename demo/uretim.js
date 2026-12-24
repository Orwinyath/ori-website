// Tellak: Ayvalık'ta iki katlı bir sabunhane. Alt katta kazan kaynıyor, sabun üst katta kırk gün kuruyor.
// Sitedeki kule etiketleri ile paneldeki "Üst kat" aynı partileri gösterir; sipariş, fiyat ve damga istekleri de iki tarafta ortaktır.

// g: kuruduktan sonraki ağırlık, koli: bir kolideki adet, sif: "defneli kazan" derken kullanılan kısa ad
const MAL = [
  { id: 'zeytin', ad: ['Zeytinyağlı sabun', 'Olive oil soap'], sif: ['zeytinyağlı', 'olive oil'], g: 150, koli: 24, p: 160, stok: 1240, kisa: ['Kokusuz, boyasız. En çok bu gidiyor.', 'No scent, no colour. Our best seller.'], yz: ['İçinde dört şey var, hepsi bu. Bebek çamaşırı yıkamak için alan da çok.', 'Four ingredients and nothing else. Plenty of people buy it for washing baby clothes.'], ic: ['Zeytinyağı, su, sodyum hidroksit, tuz', 'Olive oil, water, sodium hydroxide, salt'] },
  { id: 'defne', ad: ['Defne sabunu', 'Laurel soap'], sif: ['defneli', 'laurel'], g: 150, koli: 24, p: 190, stok: 620, kisa: ['Yüzde 20 defne yağı. Saçı için alan çok.', '20% laurel oil. People buy it for their hair.'], yz: ['Kurudukça dışı kahverengiye döner, içi yeşil kalır. Saçını bununla yıkayan müşterimiz çok.', 'The outside turns brown as it dries and the inside stays green. Many of our customers wash their hair with it.'], ic: ['Zeytinyağı, defne yağı, su, sodyum hidroksit', 'Olive oil, laurel oil, water, sodium hydroxide'] },
  { id: 'lavanta', ad: ['Lavantalı sabun', 'Lavender soap'], sif: ['lavantalı', 'lavender'], g: 120, koli: 24, p: 170, stok: 480, kisa: ['Kokusu hafif. Dolaba koyan da var.', 'A light scent. Some keep one in a drawer.'], yz: ['Lavanta çiçeğini üstüne elle serpiyoruz. İlk birkaç yıkamada dökülür, lavaboda görürseniz şaşırmayın.', 'We scatter the lavender on by hand. It comes off in the first few washes, so expect some in the sink.'], ic: ['Zeytinyağı, hindistan cevizi yağı, su, sodyum hidroksit, lavanta yağı, lavanta çiçeği', 'Olive oil, coconut oil, water, sodium hydroxide, lavender oil, lavender flowers'] },
  { id: 'gul', ad: ['Güllü sabun', 'Rose soap'], sif: ['güllü', 'rose'], g: 120, koli: 24, p: 180, stok: 96, kisa: ['Gül yağı Isparta’dan geliyor.', 'The rose oil comes from Isparta.'], yz: ['Gül yağını en son, ateş sönünce katıyoruz, kokusu öyle kalıyor. Yağı pahalı olduğu için az kaynatıyoruz, sık sık bitiyor.', 'We add the rose oil last, once the fire is out, so the scent stays in. The oil is expensive, so we make small batches and often run out.'], ic: ['Zeytinyağı, hindistan cevizi yağı, su, sodyum hidroksit, gül yağı, gül kurusu', 'Olive oil, coconut oil, water, sodium hydroxide, rose oil, dried rose'] },
  { id: 'komur', ad: ['Kömürlü sabun', 'Charcoal soap'], sif: ['kömürlü', 'charcoal'], g: 120, koli: 24, p: 170, stok: 355, kisa: ['Daha çok yağlı ciltler için. Köpüğü gri.', 'Mostly for oily skin. The lather is grey.'], yz: ['En çok köpüren bu. Beyaz havluya iz bırakabilir, iyi durulanıp öyle kurulanın.', 'This one lathers the most. It can mark a white towel, so rinse well before you dry off.'], ic: ['Zeytinyağı, hindistan cevizi yağı, su, sodyum hidroksit, aktif kömür', 'Olive oil, coconut oil, water, sodium hydroxide, activated charcoal'] },
  { id: 'keci', ad: ['Keçi sütlü sabun', 'Goat milk soap'], sif: ['keçi sütlü', 'goat milk'], g: 120, koli: 24, p: 180, stok: 410, kisa: ['Kışın eli kuruyanlar alıyor.', 'For hands that get dry in winter.'], yz: ['Sütü Kozak Yaylası’ndaki bir komşumuzdan alıyoruz. Hayvansal ürün kullanmıyorsanız bu size göre değil, diğerlerinin hepsi bitkisel.', 'The milk comes from a neighbour up on the Kozak plateau. If you avoid animal products this isn’t the one for you, but all the others are plant-based.'], ic: ['Zeytinyağı, keçi sütü, hindistan cevizi yağı, sodyum hidroksit', 'Olive oil, goat milk, coconut oil, sodium hydroxide'] },
  { id: 'sivi', ad: ['Sıvı el sabunu', 'Liquid hand soap'], gr: ['300 ml şişe', '300 ml bottle'], koli: 12, p: 240, stok: 530, kisa: ['Zeytinyağlı, limon kokulu.', 'Olive oil based, with a lemon scent.'], yz: ['Bir litrelik yedeği de var, şişeyi atmayın. Üç dolum şişesinin parasını çıkarıyor.', 'There’s a one-litre refill too, so keep the bottle. It’s good for three fills.'], ic: ['Su, zeytinyağı sabunu, gliserin, limon yağı', 'Water, olive oil soap, glycerine, lemon oil'] },
  { id: 'kutu', ad: ['Hediye kutusu', 'Gift box'], gr: ['3 sabun, 1 havlu', '3 soaps, 1 towel'], koli: 6, p: 650, stok: 74, kisa: ['Üç sabun, bir peştemal havlu.', 'Three soaps and a striped hand towel.'], yz: ['Zeytinyağlı, defneli ve lavantalı birer kalıp, yanında pamuklu el havlusu. İçine not koymamızı isterseniz siparişte yazın, elle yazıyoruz.', 'One olive oil, one laurel and one lavender bar with a cotton hand towel. If you’d like a note inside, tell us when you order and we’ll write it by hand.'], ic: ['Üç sabunun içindekiler kutunun arkasında yazıyor', 'The ingredients of all three soaps are printed on the back'] }
];
const KALIP = MAL.filter(m => m.g);
const KOLI = 24, ISK = .35, ESIKT = 750, KARGOT = 80, KURUMA = 40;
const ml = id => MAL.find(m => m.id === id);
const mAd = m => L(...m.ad);
// Avroda kalıbın tanesi 3-4 €: kuruşsuz yazılırsa toplamlar tutmuyor
const para = tl => {
  if (ORI_DIL.kod === 'tr' || tl % 50 === 0) return money(tl);
  const n = (tl / 50).toLocaleString(ORI_DIL.yerel, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return { ru: `${n}\u00a0€`, ar: `\u2066€${n}\u2069` }[ORI_DIL.kod] || `€${n}`;
};
const gram = n => L(`${num(n)} gram`, `${num(n)} g`);
const olcu = m => (m.g ? gram(m.g) : L(...m.gr));
const taneYaz = (m, n) => (m.g ? L(`${num(n)} kalıp`, n === 1 ? '1 bar' : `${num(n)} bars`) : m.id === 'sivi' ? L(`${num(n)} şişe`, n === 1 ? '1 bottle' : `${num(n)} bottles`) : L(`${num(n)} kutu`, n === 1 ? '1 box' : `${num(n)} boxes`));
const kalipYaz = n => taneYaz(MAL[0], n);
const koliYaz = n => L(`${num(n)} koli`, n === 1 ? '1 case' : `${num(n)} cases`);
const ust = (id, alt = '') => img(`uretim/ust-${id}`, alt, 'te-ust-kalip'); // tepeden görünen damgalı kalıp
// Tezgâh fotoğrafı sekiz ürüne bölünmüş tek uzun taş; Arapçada ürünler sağdan dizildiği için ters sıralı çekimi kullanılır
const tas = (id, alt = '') => img(`uretim/tas-${ORI_DIL.sagdan ? 'ar-' : ''}${id}`, alt);
const buyukHarf = t => t[0].toLocaleUpperCase(ORI_DIL.yerel) + t.slice(1);
const kucukHarf = t => t[0].toLocaleLowerCase(ORI_DIL.yerel) + t.slice(1);

// Sipariş satırı: t tek tek, k aynı üründen koli, m karışık koli. Fiyat o anki listeden gelir
const koliF = p => Math.round(p * (1 - ISK));
const icindeki = l => (l.k === 't' ? { [l.id]: l.n } : l.k === 'k' ? { [l.id]: l.n * ml(l.id).koli } : Object.fromEntries(Object.entries(l.ic).map(([id, n]) => [id, n * l.n])));
const satirTutar = (f, l) => Object.entries(icindeki(l)).reduce((t, [id, n]) => t + n * (l.k === 't' ? f[id] : koliF(f[id])), 0);
const satirAd = l => (l.k === 'm' ? L('Karışık koli', 'Mixed case') : mAd(ml(l.id)));
const karisim = l => virgullu(Object.entries(l.ic).map(([id, n]) => L(...ml(id).sif.map(x => `${n} ${x}`)))); // 14 zeytinyağlı, 6 defneli
const satirMiktar = l => (l.k === 't' ? taneYaz(ml(l.id), l.n) : koliYaz(l.n));
const ara = s => s.sepet.reduce((t, l) => t + satirTutar(s.fiyat, l), 0);
const kargo = s => (s.sepet.some(l => l.k !== 't') || ara(s) >= ESIKT ? 0 : KARGOT);
const sepette = (s, id) => s.sepet.reduce((t, l) => t + (icindeki(l)[id] || 0), 0);
const yeter = (s, id, n) => s.stok[id] - sepette(s, id) >= n;
const koliDolu = s => Object.values(s.koli).reduce((a, b) => a + b, 0);

// Üst kattaki partiler: gun kesildiği günden bu yana, b ve t etiketin bilgisayar ve telefon resmindeki yeri (yüzde)
const PARTI = [
  { no: 'P-117', id: 'zeytin', n: 720, gun: 41, ayri: 0, b: [42.4, 43.6], t: [38.6, 48.4] },
  { no: 'P-118', id: 'defne', n: 720, gun: 37, ayri: 96, b: [25.7, 53], t: [17.5, 53.6] },
  { no: 'P-119', id: 'zeytin', n: 720, gun: 31, ayri: 48, b: [32.6, 48.6], t: [23.8, 50.6] },
  { no: 'P-120', id: 'komur', n: 480, gun: 28, ayri: 0, b: [58.5, 44.7], t: [62.4, 48.7] },
  { no: 'P-121', id: 'zeytin', n: 720, gun: 24, ayri: 0, b: [36.9, 47], t: [35, 50.2] },
  { no: 'P-122', id: 'keci', n: 480, gun: 18, ayri: 24, b: [39.5, 53.4], t: [33.6, 49.1] },
  { no: 'P-123', id: 'zeytin', n: 720, gun: 12, ayri: 0, b: [71.6, 50.9], t: [80.5, 53] },
  { no: 'P-124', id: 'lavanta', n: 480, gun: 9, ayri: 12, b: [62.3, 46.5], t: [63, 49.8] },
  { no: 'P-125', id: 'gul', n: 240, gun: 3, ayri: 36, b: [65.3, 54], t: [73.2, 52] },
  { no: 'P-126', id: 'zeytin', n: 960, gun: 0, ayri: 0, b: [50.4, 72], t: [50, 60.5] }
];
const ETIKET = { 'P-118': 'yakin', 'P-121': '', 'P-124': '', 'P-123': 'yakin', 'P-126': 'yer' };
// Kesildiği gün 150 gramlık kalıp 170 gram gelir, su uçtukça eğri yataylaşır
const agirlik = (m, gun) => Math.round(m.g * (.993 + .14 * Math.exp(-gun / 13.5)));
const gunYaz = n => L(`${n}. gün`, `Day ${n}`);
const uzunGun = n => day(n, { day: 'numeric', month: 'long' });
const kalanYaz = p => (p.gun >= KURUMA ? L('İndirilecek', 'Ready to come down') : p.gun ? L(`${KURUMA - p.gun} gün kaldı`, KURUMA - p.gun === 1 ? '1 day left' : `${KURUMA - p.gun} days left`) : L('Bugün kesildi', 'Cut today'));

// Işık İstanbul saatine göre: sabah, ikindi, gece
const isik = () => { const s = +yer.simdi().split('.')[0]; return s >= 6 && s < 13 ? 'sabah' : s >= 13 && s < 19 ? 'ikindi' : 'gece'; };

// Yazılan ad, boş kalıbın üstüne ışık süzgeciyle "basılır": harfin sol üst kenarı gölgede, sağ alt kenarı aydınlıkta kalır
document.body.insertAdjacentHTML('beforeend', '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="te-iz" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="2.6"/><feDiffuseLighting surfaceScale="-3.6" diffuseConstant="1.05" lighting-color="#fff"><feDistantLight azimuth="222" elevation="28.5"/></feDiffuseLighting></filter></svg>');
const tuval = document.createElement('canvas').getContext('2d');
const harfBoyu = (t, enCok, genis) => { tuval.font = '700 100px Corben,"Yeseva One","Baloo Bhaijaan 2",serif'; return Math.min(enCok, genis * 100 / (tuval.measureText(t).width || 1)).toFixed(1); };
// Yazı tipi sonradan inerse harfler genişler, boylar yeniden ölçülür
document.fonts.addEventListener('loadingdone', () => document.querySelectorAll('.te-damga text').forEach(t => t.setAttribute('font-size', harfBoyu(t.textContent, ...t.dataset.boy.split(',').map(Number)))));
// Ad yazılmadan önce kalıpta duran örnek
const ORNEK = () => [L('Zeytin Dalı', 'Olive Branch'), L('CUNDA', 'Cunda')];
const damgali = d => [d.ad.trim() || ORNEK()[0], d.ad.trim() ? d.alt.trim() : d.alt.trim() || ORNEK()[1]];
const damga = (renk, ad, alt, cls = '') => {
  const a = ad.trim(), b = alt.trim(), satir = (t, y, ...boy) => `<text x="450" y="${y}" data-boy="${boy}" font-size="${harfBoyu(t, ...boy)}">${esc(t)}</text>`, yazi = satir(a, b ? 322 : 356, 128, 590) + (b ? satir(b, 432, 50, 520) : '');
  return `<span class="te-damga ${cls}" role="img" aria-label="${esc(L(`${mAd(ml(renk))} üstünde “${a}” damgası`, `${mAd(ml(renk))} stamped “${a}”`))}">${img(`uretim/kalip-${renk}`)}<svg class="golge" viewBox="0 0 900 630" aria-hidden="true">${yazi}</svg><svg class="iz" viewBox="0 0 900 630" aria-hidden="true"><g filter="url(#te-iz)"><rect width="900" height="630" fill="none"/>${yazi}</g></svg></span>`;
};
// Kendi damgasıyla: 1.000, 3.000, 5.000 ve 10.000 adette tanesi (zeytinyağlıya göre)
const ADET = [1000, 3000, 5000, 10000];
const FASON = { tam: [88, 79, 72, 66], otel: [16, 14, 12, 10] };
const DEMIR = 2400, HAFTA = 8;
// Ocaktan aralığa kesilen kalıp: kasımda herkes zeytinde
const AYLIK = [5520, 5040, 5760, 6000, 6240, 5760, 5280, 5760, 6240, 7200, 3360, 7680];
const fasonP = (renk, boy, n) => Math.round(FASON[boy][ADET.indexOf(n)] * ml(renk).p / 160);
const boyYaz = b => (b === 'otel' ? L('Otel boyu, 20\u00A0gram', 'Hotel size, 20\u00A0g') : L('Tam boy kalıp', 'Full-size bar'));
const ASAMA = () => [L('Numune kesilecek', 'Cut a sample'), L('Numune yolda', 'Sample on its way'), L('Fiyat onaylandı', 'Price agreed'), L('Kazan sırasında', 'In the queue for the cauldron')];

ORI.basla({
  id: 'uretim', brand: 'Tellak', sector: ['Üretici', 'Manufacturer'],
  init: () => ({
    toptan: false, sepet: [], koli: { zeytin: 10, defne: 6, keci: 4 }, damga: { ad: '', alt: '', renk: 'zeytin', boy: 'tam', n: 1000 }, no: 3318, dno: 43, ciro: 41870, adet: 63, yarin: 'lavanta',
    stok: Object.fromEntries(MAL.map(m => [m.id, m.stok])), fiyat: Object.fromEntries(MAL.map(m => [m.id, m.p])), kapali: {}, parti: PARTI.map(p => ({ ...p })), sec: 'P-117', cevrildi: {}, ayirtan: [{ ad: 'Gökçe A.', no: 'P-125', n: 6 }, { ad: ['Ada Aktar', 'Ada Herbalist'], no: 'P-118', n: 48 }, { ad: 'Seda K.', no: 'P-122', n: 4 }],
    siparis: [
      { no: 3317, ad: ['Köşe Aktar', 'Köşe Herbalist'], il: 'İstanbul', satir: [{ k: 'k', id: 'zeytin', n: 4 }, { k: 'k', id: 'defne', n: 2 }], tutar: 15936, saat: '10.12', adim: 0, tik: [] },
      { no: 3316, ad: 'Seda K.', il: 'Ankara', satir: [{ k: 't', id: 'kutu', n: 1 }, { k: 't', id: 'sivi', n: 2 }], tutar: 1130, saat: '09.47', adim: 0, tik: [0], not: ['Kutuya not: “İyi ki doğdun Nihal.”', 'Note for the box: “Happy birthday, Nihal.”'] },
      { no: 3315, ad: ['Hamam Dükkânı', 'The Hamam Shop'], il: 'İstanbul', satir: [{ k: 'k', id: 'zeytin', n: 6 }], tutar: 14976, saat: '09.05', adim: 1, tik: [0] },
      { no: 3314, ad: 'Tolga B.', il: 'Bursa', satir: [{ k: 't', id: 'komur', n: 2 }, { k: 't', id: 'keci', n: 1 }], tutar: 600, saat: ['Dün', 'Yesterday'], adim: 2, tik: [0, 1] }
    ],
    talep: [
      { no: 'D-42', firma: ['Zeytin Dalı Otel', 'Zeytin Dalı Hotel'], il: 'Cunda', renk: 'zeytin', ad: 'Zeytin Dalı', alt: 'CUNDA', boy: 'otel', n: 5000, adim: 0 },
      { no: 'D-41', firma: ['Lila Kozmetik', 'Lila Cosmetics'], il: 'İzmir', renk: 'lavanta', ad: 'Lila', alt: 'lavanta', boy: 'tam', n: 3000, adim: 2 }
    ]
  }),

  yer: { tel: '0850 000 00 00', adres: ['Fevzipaşa Mah. Sabunhane Sokak 3, Ayvalık', 'Fevzipaşa Mah. Sabunhane Sokak 3, Ayvalık'], harita: 'Fevzipaşa Mahallesi, Ayvalık, Balıkesir', saat: { 1: ['08.30', '18.00'], 2: ['08.30', '18.00'], 3: ['08.30', '18.00'], 4: ['08.30', '18.00'], 5: ['08.30', '18.00'], 6: ['09.00', '16.00'] } },
  mesaj: {
    asil: ['sepetAc', ['Sepetim', 'My basket'], true, 'sepet'],
    merhaba: ['Merhaba, ben Tülin. Sipariş, kargo ya da dükkânınız için ne soracaksanız yazın. Kazan günü elim dolu oluyor, geç yazarsam kusura bakmayın.', 'Hello, Tülin here. Ask me about orders, delivery or stocking our soap. On cauldron days my hands are full, so forgive me if I’m slow.'],
    sorular: [['Siparişim ne zaman gelir?', 'When will my order arrive?'], ['Kokusuz olan hangisi?', 'Which one has no scent?'], ['Dükkânımda satmak istiyorum', 'I’d like to sell it in my shop']],
    cevaplar: [['16.00’ya kadar verilen sipariş aynı gün çıkıyor. İzmir, İstanbul ve Ankara 1–2 gün, doğu illeri 3 gün.', 'Orders placed by 16:00 leave the same day. It takes 1–2 days to İzmir, İstanbul and Ankara, and 3 to the east.'], ['Sade zeytinyağlı. İçinde parfüm de boya da yok, sadece kendi kokusu var.', 'The plain olive oil one. No perfume and no colouring, just the smell of the soap itself.'], ['Bir koliyle başlayın, 24 kalıp. Karışık da olur, kargosu bizden. İlk sipariş peşin, sonra 30 gün.', 'Start with one case of 24 bars. It can be mixed, and delivery is on us. The first order is paid up front, then you get 30 days.']],
    is: {
      ad: ['Sipariş aç', 'Open an order'], oldu: ['Sipariş açıldı', 'Order opened'],
      yap(s, y) {
        const satir = y.satir || [{ k: 'k', id: 'zeytin', n: 1 }];
        s.siparis.unshift({ no: s.no++, ad: y.firma || y.ad, il: y.il || 'Balıkesir', satir, tutar: satir.reduce((t, l) => t + satirTutar(s.fiyat, l), 0), saat: ['Şimdi', 'Now'], adim: 0, tik: [], yeni: true });
        return { toast: L('Siparişlere eklendi', 'Added to the orders') };
      }
    },
    gelen: () => [
      { no: 'k1', ad: 'Hülya Ç.', firma: ['Çarşı Aktar', 'Çarşı Herbalist'], il: 'Edremit', satir: [{ k: 'k', id: 'defne', n: 1 }, { k: 'k', id: 'zeytin', n: 1 }], saat: '10.20', m: [], form: [[['Telefon', 'Phone'], '0532 000 00 00'], [['Nerede kullanacak', 'For where'], ['Çarşı Aktar, Edremit', 'Çarşı Herbalist, Edremit']], [['Ne lazım', 'What they need'], ['1 koli defne, 1 koli zeytinyağlı', '1 case of laurel, 1 case of olive oil']]] },
      { no: 'k2', ad: 'Nihat D.', saat: '09.52', m: [{ t: ['Sabunun üstü beyazlamış, küf mü bu?', 'The soap has gone white on top. Is it mould?'], saat: '09.48' }, { b: 1, t: ['Küf değil, kuru havada olur. İlk yıkamada gider, rahat kullanın.', 'It isn’t mould, it happens in dry air. It washes off the first time, so go ahead and use it.'], saat: '09.52' }], okundu: true },
      { no: 'k3', ad: 'Ferda S.', saat: '09.16', m: [{ t: ['Cumartesi çocuklarla gelsek kazanı görebilir miyiz?', 'If we come on Saturday with the kids, can we see the cauldron?'], saat: '09.16' }] }
    ]
  },
  geriara: {
    alan: [['ad', ['Adınız', 'Your name'], 'Hülya Ç.'], ['tel', ['Telefonunuz', 'Your phone'], '0532 000 00 00', 'tel', ['Telefon', 'Phone']], ['yer', ['Eviniz için mi, dükkânınız için mi?', 'For your home or your shop?'], ['Çarşı Aktar, Edremit', 'Çarşı Herbalist, Edremit'], 'text', ['Nerede kullanacak', 'For where']], ['ne', ['Ne lazım?', 'What do you need?'], ['1 koli defne, 1 koli zeytinyağlı', '1 case of laurel, 1 case of olive oil'], 'text', ['Ne lazım', 'What they need']]],
    dugme: ['Beni arayın', 'Call me'], acik: ['Bugün arıyoruz. Arka planda kazan sesi duyarsanız şaşırmayın.', 'We’ll call today. Don’t mind the noise, that’s the cauldron.'], kapali: ['İlk iş günü 08.30’dan sonra arıyoruz.', 'We’ll call after 08:30 on the next working day.']
  },
  sorular: [
    [['Saçımı bununla yıkayabilir miyim?', 'Can I wash my hair with it?'], ['Defneliyle yıkayan çok. İlk bir iki hafta saç ağır gelir, son suya bir kaşık sirke katın, geçer. Boyalı saçta kullanmayın, boyayı çabuk akıtıyor.', 'Many people use the laurel one. Hair can feel heavy for the first week or two, and a spoon of vinegar in the last rinse helps. Don’t use it on dyed hair, it strips the colour.']],
    [['İçinde kostik var mı?', 'Does it contain lye?'], ['Kostik olmadan katı sabun olmaz. Kaynarken yağla birleşip sabuna dönüyor, bitmiş kalıpta kalmıyor. Her kazandan bir parça kesip şeritle bakıyoruz.', 'You can’t make a bar of soap without lye. As it boils it joins with the oil and turns into soap, so none is left in the finished bar. We test a piece from every batch with a strip.']],
    [['Bir kalıp ne kadar gidiyor?', 'How long does a bar last?'], ['İki kişilik evde, el ve vücut için aşağı yukarı bir ay. Islak kalırsa iki haftada biter.', 'About a month for two people, hands and body. If it stays wet it’ll be gone in two weeks.']],
    [['Kargo ne kadar?', 'How much is delivery?'], ['750 TL’ye kadar 80 TL, üstünü biz ödüyoruz. Kolilerin kargosu her zaman bizden.', 'It’s €1.60 on orders up to €15 and free above that. Cases always ship free.']],
    [['Geri alıyor musunuz?', 'Can I send it back?'], ['Kâğıdı açılmamışsa 14 gün içinde alıyoruz. Açılmış sabunu geri alamıyoruz ama kırık geldiyse fotoğrafını atın, yenisini yollayalım.', 'Yes, within 14 days if it’s still wrapped. We can’t take back an opened bar, but if it arrived broken send us a photo and we’ll post a new one.']],
    [['Hepsi bitkisel mi?', 'Are they all plant-based?'], ['Keçi sütlü hariç hepsi. Hiçbirinde hayvansal yağ yok.', 'All except the goat milk one. None of them contain animal fat.']],
    [['Yurt dışına yolluyor musunuz?', 'Do you ship abroad?'], ['Avrupa’ya 5–8 günde gidiyor, ücreti kiloya göre. Sepetinizi hazırlayıp yazın, size tutarını söyleyelim.', 'To Europe it takes 5–8 days and the price depends on the weight. Fill your basket, send us a message and we’ll tell you the cost.']],
    [['Ne kadar saklanır?', 'How long does it keep?'], ['Kuru yerde üç yıl. Bekledikçe sertleşir, daha da geç erir. Babamın zamanından kalan bir kalıp hâlâ rafta duruyor.', 'Three years somewhere dry. It gets harder with time and lasts even longer. We still have a bar on the shelf from my father’s day.']]
  ],

  site: () => `
    ${yer.serit(part('bugun', 'span', 'te-bugun'))}
    <header class="te-ust"><a href="#te-giris" data-go="te-giris" class="te-logo">${ust('zeytin')}<b>Tellak</b></a>${menu([go('te-urun', L('Sabunlar', 'Our soaps')), go('te-ev', L('Nasıl yapılıyor', 'How it’s made')), go('te-basim', L('Kendi damganız', 'Your own stamp')), go('te-dukkan', L('Dükkânlara', 'For shops')), go('te-nerede', L('Satış noktaları', 'Where to buy')), go('te-soru', L('Sorular', 'Questions'))], btn('sepetAc', '', L('Sepetime bak', 'View my basket'), 'te-dugme'), yer.ara())}${part('sepetDugme', 'div', 'te-ust-sag')}${menuBtn()}</header>
    <main>
    <section class="te-giris" id="te-giris">
      <div class="te-sahne"><picture><source media="(max-width:760px)" srcset="../gorseller/uretim/oda-tel-${isik()}.webp"><img src="../gorseller/uretim/oda-${isik()}.webp" alt="${esc(L('Sabunhanenin üst katı: mavi çerçeveli pencerelerin önünde kuruyan sabun kuleleri, ortada yeni kesilmiş sabun', 'The upper floor of the soap house: towers of drying soap by blue-framed windows, freshly cut soap in the middle'))}" fetchpriority="high" decoding="async"></picture>${part('etiketler', 'div', 'te-etiketler')}</div>
      <div class="te-soz kap"><h1>${words(L('Kırk gün kurumadan satmıyoruz', 'We dry it for forty days before we sell it'))}</h1>
        <div class="te-soz-alt"><p>${L('Burası Ayvalık’taki sabunhanemizin üst katı. Zeytinyağlı sabun altta kaynıyor, burada kuruyor. Etiketler bugünkü hali, dokunup bakın.', 'This is the upper floor of our soap house in Ayvalık. We boil olive oil soap downstairs and dry it up here. The tags are today’s, so tap one.')}</p><div>${go('te-urun', L('Kuruyanlara bak', 'See what’s ready'), 'te-dugme')}${go('te-dukkan', L('Dükkânım var', 'I have a shop'), 'te-dugme acik')}</div></div>
        <p class="te-usta">${img('uretim/sami', L('Şapkalı, gülen Sami Usta', 'Sami, our master soap maker, laughing in a cap'), '', true)}<span><b>${isim(['Sami Usta', 'Sami Usta'])}</b>${L('Kuleleri o diziyor. 1974’ten beri burada.', 'Builds the towers. Here since 1974.')}</span></p></div>
    </section>

    <section class="te-tezgah" id="te-urun"><header class="kap"><div><h2 data-gel>${L('Kuruyup inenler', 'Dry and ready to go')}</h2><p>${L('16.00’ya kadar verdiğiniz sipariş aynı gün kargoya çıkıyor.', 'Order by 16:00 and it ships the same day.')}</p></div>${part('tip', 'div', 'te-tip', `role="group" aria-label="${L('Kimin için', 'Who it’s for')}"`)}</header>${part('urunler')}</section>

    <section class="te-ev" id="te-ev"><div class="kap"><header><h2 data-gel>${L('Altta kazan, üstte rüzgâr', 'Fire downstairs, wind upstairs')}</h2><p>${L('Ayvalık’ın eski sabunhaneleri iki katlıdır. Sabun altta kaynar, üstte denize bakan pencerelerin önünde kurur. Bizimki de öyle, 1968’den beri düzeni değiştirmedik.', 'Ayvalık’s old soap houses have two floors. The soap boils below and dries above, by windows that face the sea. Ours still works that way, just as it did in 1968.')}</p></header>
      <figure class="te-alt-kat">${img('uretim/kazan', L('Buharı tüten kazanı uzun bir sopayla karıştıran eller', 'Hands stirring a steaming cauldron with a long wooden paddle'))}<figcaption><b>${L('Alt kat', 'Downstairs')}</b>${L('Yedi saat karıştırmak lazım, nöbetleşe yapıyoruz.', 'It needs stirring for seven hours, so we take turns.')}</figcaption></figure>
      <figure class="te-ust-kat">${img('uretim/kule', L('Açık pencerenin önünde, aralıklı örülmüş sabun kulesi, arkada deniz', 'A tower of soap bars stacked with gaps by an open window, the sea behind'))}<figcaption><b>${L('Üst kat', 'Upstairs')}</b>${L('Kalıpların arası boş ki hava geçsin.', 'We leave gaps between the bars for the air.')}</figcaption></figure></div>
      <ol class="te-yol kap">${[
    [vakit('06.00'), L('Kazan yanıyor', 'The fire is lit'), L('Zeytinyağı, su, kostik ve tuz. Öğlene kadar kaynıyor.', 'Olive oil, water, lye and salt. It boils until lunchtime.')],
    [vakit('13.00'), L('Yukarı taşınıyor', 'Up the stairs'), L('Kovalarla. Döşemeye serdiğimiz kâğıdın üstüne döküyoruz, sabaha donuyor.', 'By the bucket. We pour it onto paper laid on the floorboards and it sets overnight.')],
    [L('Ertesi sabah', 'Next morning'), L('Kesiliyor, damgalanıyor', 'Cut and stamped'), L('Daha yumuşakken. O gün tanesi 170 gram.', 'While it’s still soft. On that day a bar weighs 170 g.')],
    [L('40 gün', '40 days'), L('Kulede bekliyor', 'Waiting in the tower'), L('Pencereler açık. Haftada bir içteki kalıpları dışa alıyoruz.', 'With the windows open. Once a week we move the inside bars to the outside.')],
    [L('41. gün', 'Day 41'), L('Kâğıda sarılıyor', 'Wrapped in paper'), L('150 gram kalmış oluyor. Aradaki 20 gram suydu.', 'It’s down to 150 g by then. The other 20 was water.')]
  ].map(([z, b, t], i) => `<li data-gel style="--i:${i}"><time>${z}</time><h3>${b}</h3><p>${t}</p></li>`).join('')}</ol></section>

    <section class="te-not"><div class="kap"><figure>${loop('uretim/kopuk')}</figure><div><h2 data-gel>${L('Almadan önce bilin', 'Before you buy')}</h2><dl>${[
    [L('Az köpürür', 'It lathers less'), L('Zeytinyağının köpüğü krem gibi olur. Bol köpük seviyorsanız kömürlüyü alın.', 'Olive oil gives a low, creamy lather. If you like a lot of foam, get the charcoal one.')],
    [L('Suda bırakmayın', 'Don’t leave it in water'), L('Altı delikli bir sabunluk yeter. Su içinde durursa jöle gibi olur, iki haftada biter.', 'A dish with holes is enough. Left in a puddle it goes soft and is gone in two weeks.')],
    [L('Üstü beyazlayabilir', 'It may turn white'), L('İnce, un gibi bir şey. Zararı yok, ilk yıkamada gidiyor.', 'A thin, floury film. It’s harmless and washes off the first time.')],
    [L('İki kalıp bir olmaz', 'No two bars match'), L('Elde kesiyoruz. Beş gram eksiği de çıkar fazlası da, kenarı eğri olanı da var.', 'We cut by hand. One can be five grams over or under, and some have a crooked edge.')],
    [L('Sabun ilaç değil', 'It isn’t medicine'), L('Egzamaya, sivilceye iyi gelir demiyoruz. Cildinizde bir dert varsa önce hekime sorun.', 'We don’t claim it helps eczema or acne. If your skin is troubling you, see a doctor first.')]
  ].map(([b, t]) => `<div data-gel><dt>${b}</dt><dd>${t}</dd></div>`).join('')}</dl></div></div></section>

    <section class="te-basim" id="te-basim"><div class="kap"><header><h2 data-gel>${L('Kendi damganızla', 'With your own stamp')}</h2><p>${L('Oteller, butikler, kendi markasını kuranlar için de sabun yapıyoruz. Adınızı yazın, kalıbın üstünde nasıl durduğuna bakın.', 'We also make soap for hotels, boutiques and people starting their own brand. Type your name and see how it sits on the bar.')}</p></header>${part('damgaOn', 'div', 'te-on')}${part('damgaForm', 'div', 'te-ayar')}</div></section>

    <section class="te-dukkan" id="te-dukkan"><div class="kap"><header><h2 data-gel>${L('Dükkânınıza ilk koli', 'The first case for your shop')}</h2><p>${L('Bir koliye 24 kalıp giriyor, istediğiniz gibi karıştırın. Ne satacağını bilmiyorsanız bizim önerimiz kutuda duruyor.', 'A case holds 24 bars, mixed however you like. If you’re not sure what will sell, start from the mix we’ve put in.')}</p></header>${part('koli', 'div', 'te-koli')}</div>
      <div class="te-aktar kap"><figure>${img('uretim/aktar', L('Kavanozlarla dolu tezgâhının arkasında gülümseyen aktar', 'A smiling shopkeeper behind a counter full of jars'))}<figcaption>${L('Ada Aktar, Karşıyaka. 2019’dan beri alıyor, en çok defneliyi satıyor.', 'Ada Herbalist, Karşıyaka. A customer since 2019. Laurel sells best there.')}</figcaption></figure>
        <div><h3>${L('Dükkânlarla nasıl çalışıyoruz', 'How we work with shops')}</h3><ul>${[
    L('İlk sipariş peşin. Sonra 30 gün vade açıyoruz.', 'The first order is paid up front. After that you have 30 days.'),
    L('Satılmayanı üç ay içinde geri alıyoruz. Kâğıdı açılmamış olsun yeter.', 'What doesn’t sell we take back within three months, as long as it’s still wrapped.'),
    L('Her koliye bir de açık kalıp koyuyoruz. Tezgâhta dursun, müşteri ellesin, koklasın.', 'Every case comes with one open bar for the counter, so people can touch and smell it.'),
    L('Raf fiyatını biz öneriyoruz, son söz sizin.', 'We suggest a shelf price, but it’s up to you.')
  ].map(x => `<li>${x}</li>`).join('')}</ul>${yer.yaz('te-dugme cizgi', L('Dükkânınızı anlatın', 'Tell us about your shop'), L('Merhaba, bir dükkânım var. Yeri: ', 'Hello, I have a shop in '))}</div></div></section>

    <section class="te-nerede" id="te-nerede"><div class="kap"><header><h2 data-gel>${L('Elden almak isterseniz', 'If you’d rather buy in person')}</h2><p>${L('140 dükkânda varız, hepsi buraya sığmadı. İlçenizi yazın, en yakınını söyleyelim.', 'We’re in 140 shops, too many to list here. Tell us your district and we’ll find the closest.')}</p>${yer.yaz('te-dugme cizgi', L('İlçemi yazayım', 'Send my district'), L('Merhaba, bana en yakın dükkân hangisi? İlçem: ', 'Hello, which shop is closest to me? I’m in '))}</header>
      <div class="te-sehir">${[
    ['Ayvalık', [[['Sabunhanenin kendisi', 'The soap house itself'], 'Fevzipaşa']], L('Kırık kalıpları kiloyla sadece burada satıyoruz.', 'The only place we sell broken bars, by the kilo.')],
    ['İzmir', [[['Ada Aktar', 'Ada Herbalist'], 'Karşıyaka'], [['Urla Şarküteri', 'Urla Deli'], 'Urla']]],
    ['İstanbul', [[['Ev ve Bahçe', 'Home & Garden'], 'Kadıköy'], [['Köşe Aktar', 'Köşe Herbalist'], 'Beşiktaş'], [['Hamam Dükkânı', 'The Hamam Shop'], 'Sultanahmet']]],
    ['Ankara', [[['Tunalı Doğal', 'Tunalı Naturals'], 'Kavaklıdere'], [['Anne Eli', 'Mum’s Kitchen'], 'Çayyolu']]],
    ['Antalya', [[['Kaleiçi Hediyelik', 'Kaleiçi Gifts'], 'Kaleiçi'], [['Portakal Market', 'Portakal Market'], 'Konyaaltı']]],
    ['Muğla', [[['Datça Badem Evi', 'Datça Badem Evi'], 'Datça'], [['Kumsal Butik', 'Kumsal Butik'], 'Akyaka']]]
  ].map(([il, l, n]) => `<div data-gel><h3>${isim(il)}</h3><ul>${l.map(([a, b]) => `<li><b>${isim(a)}</b>${isim(b)}</li>`).join('')}</ul>${n ? `<p>${n}</p>` : ''}</div>`).join('')}</div></div></section>

    <section class="te-biz"><figure>${img('uretim/taner', L('Kareli gömlekli, önlüklü Taner Tellak sabunhanede', 'Taner Tellak in a checked shirt and apron in the soap house'))}</figure><div><h2 data-gel>${L('Adımız dedemin mesleği', 'We’re named after my grandfather’s job')}</h2>
      <p>${L('Tellak, hamamda müşteriyi keseleyip yıkayan kişidir. Dedem Edremit’te otuz yıl bu işi yaptı, sabunun iyisini elinden anlardı. Babam 1968’de bu evi alıp alt kata kazanı kurunca adını da öyle koydu.', 'A tellak is the attendant who scrubs you down in a Turkish bath. My grandfather did that in Edremit for thirty years and could tell good soap by its feel. When my father bought this house in 1968 and put a cauldron on the ground floor, that’s what he called it.')}</p>
      <p>${L('Sami Usta 1974’te çırak geldi. 2011’de babamı kaybettik, Sami Usta kaldı. O yıl İzmir’deki muhasebe işimi bırakıp döndüm, kazanı ondan öğrendim.', 'Sami came as an apprentice in 1974. We lost my father in 2011, and Sami stayed. I left my accounting job in İzmir that year, came home and learned the cauldron from scratch.')}</p>
      <p>${L('Telefonu Tülin açıyor, paketleri Nurhan yapıyor. Kasımda hepimiz zeytine gidiyoruz, o hafta kargo biraz geç çıkabilir.', 'Tülin answers the phone and Nurhan packs the parcels. In November we all go olive picking, so that week your order may leave a little late.')}</p>
      <p class="te-imza"><b>${isim('Taner Tellak')}</b></p></div><figure class="te-zeytinlik">${img('uretim/zeytinlik', L('Akşam güneşinde yaşlı zeytin ağaçları', 'Old olive trees in the evening sun'))}</figure></section>

    <section class="te-soru kap" id="te-soru"><div><h2 data-gel>${L('Bize en çok bunları soruyorlar', 'What people ask us most')}</h2><p>${L('Burada yoksa Tülin’e yazın.', 'If it isn’t here, write to Tülin.')}</p>${yer.yaz('te-dugme cizgi')}</div>${part('sorular')}</section>

    ${yer.bolum({ id: 'te-iletisim', baslik: L('Sabunhaneye uğrayın', 'Drop in at the soap house'), yazi: L('Kazan haftada bir, bazen iki kere yanıyor. Görmek isterseniz önce arayın, gününü söyleyelim. Çocukla geliyorsanız kazana iki metreden fazla yaklaştırmıyoruz.', 'We light the cauldron once a week, sometimes twice. If you’d like to see it, call first and we’ll tell you the day. With children, we keep everyone two metres back.'), yollar: [['P', L('<b>Araba:</b> Sokak dar. Sahildeki otoparka bırakın, 5 dakika yürüyün', '<b>Car:</b> The street is narrow. Park on the seafront and walk 5 minutes')], ['konum', L('<b>Kapı:</b> Pembe taş, mavi pencere. Zil yok, üst kattan sesleniriz', '<b>Door:</b> Pink stone, blue windows. There’s no bell, so call up to us')]], dugme: ['te-dugme', 'te-dugme cizgi'], foto: `<figure class="te-kapi">${img('uretim/ev', L('Alt katı pembe taş, üst katı beyaz, mavi pencereli sabunhane', 'The soap house: pink stone below, white above, with blue window frames'))}</figure>`, form: [L('Tülin sizi arasın', 'Ask Tülin to call'), L('Dükkânınız için arıyorsanız yerini de yazın, fiyat listesiyle arıyor.', 'If it’s for a shop, tell us where it is and you’ll get the price list on the call.')] })}
    </main>
    ${yer.alt(L('Ayvalık’ta zeytinyağlı sabun. 1968’den beri aynı evde, aynı kazanda.', 'Olive oil soap from Ayvalık. Same house and same cauldron since 1968.'), [[L('İletişim', 'Contact'), [yer.ara(), yer.yaz(), yer.yol(), '<bdi dir="ltr">@tellaksabun</bdi>']], [L('Alışveriş', 'Shopping'), [go('te-urun', L('Sabunlar', 'Our soaps')), go('te-nerede', L('Satış noktaları', 'Where to buy')), go('te-soru', L('Kargo ve iade', 'Delivery and returns'))]], [L('İşletmeler', 'Trade'), [go('te-dukkan', L('Koliyle alım', 'Buying by the case')), go('te-basim', L('Kendi damganız', 'Your own stamp'))]]])}`,

  parts: {
    bugun: s => L(`Bugün zeytinyağlı kestik, yarın kazanda ${L(...ml(s.yarin).sif)} var`, `We cut olive oil soap today. Tomorrow’s cauldron: ${L(...ml(s.yarin).sif)}`),
    sepetDugme: s => btn('sepetAc', '', `${icon('sepet')}<span>${L('Sepetim', 'My basket')}</span><b>${s.sepet.reduce((t, l) => t + l.n, 0)}</b>`, 'te-sepet'),
    etiketler: s => s.parti.filter(p => p.no in ETIKET).map(p => btn('partiAc', p.no, p.gun ? `<b>${gunYaz(p.gun)}</b><span>${L(...ml(p.id).sif)}</span>${ETIKET[p.no] ? `<small>${kalanYaz(p)}</small>` : ''}` : `<b>${L('Bugün kesildi', 'Cut today')}</b><span>${taneYaz(ml(p.id), p.n)}</span>`, `te-etk ${ETIKET[p.no]}`, `style="--x:${p.b[0]}%;--y:${p.b[1]}%;--tx:${p.t[0]}%;--ty:${p.t[1]}%" aria-label="${esc(virgullu([mAd(ml(p.id)), p.gun ? gunYaz(p.gun) : L('Bugün kesildi', 'Cut today')]))}"`)).join(''),
    tip: s => `${btn('tip', '0', L('Evim için', 'For home'), '', `aria-pressed="${!s.toptan}"`)}${btn('tip', '1', L('Dükkânım için', 'For my shop'), '', `aria-pressed="${s.toptan}"`)}`,
    urunler: s => `<ul class="te-taslar">${MAL.map(m => { const n = s.toptan ? m.koli : 1, p = s.toptan ? koliF(s.fiyat[m.id]) : s.fiyat[m.id], yok = s.kapali[m.id], az = s.stok[m.id] < 100; return `<li>${btn('ac', m.id, tas(m.id, mAd(m)), 'te-tas', `aria-label="${esc(L(`${mAd(m)}: ayrıntılar`, `${mAd(m)}: details`))}"`)}<div class="te-kart"><h3>${mAd(m)}</h3><p>${L(...m.kisa)}</p><div><strong>${para(p * n)}</strong><small>${s.toptan ? virgullu([taneYaz(m, n), L(`tanesi ${para(p)}`, `${para(p)} each`)]) : olcu(m)}</small></div>${yok ? `<em>${L('Bu ay kalmadı', 'Sold out this month')}</em>` : btn('ekle', m.id, s.toptan ? L('Koli ekle', 'Add a case') : L('Sepete ekle', 'Add to basket'), 'te-ekle', `aria-label="${esc(`${mAd(m)}: ${s.toptan ? L('Koli ekle', 'Add a case') : L('Sepete ekle', 'Add to basket')}`)}" ${yeter(s, m.id, n) ? '' : 'disabled'}`)}${az && !yok ? `<i>${L(`Son ${taneYaz(m, s.stok[m.id])}`, `Last ${taneYaz(m, s.stok[m.id])}`)}</i>` : ''}</div></li>`; }).join('')}</ul>`,
    damgaOn: s => { const d = s.damga; return `${damga(d.renk, ...damgali(d))}<p>${L('Damga sabun yumuşakken basılıyor. O yüzden siparişinizi hazırdan vermiyoruz, sizin için kaynatıyoruz.', 'The stamp goes in while the soap is soft, so your order isn’t taken from stock. We boil a batch just for you.')}</p>`; },
    damgaForm: s => {
      const d = s.damga, p = fasonP(d.renk, d.boy, d.n);
      return `<label>${L('Damgadaki ad', 'Name on the stamp')}<input data-bind="damgaAd" value="${esc(d.ad)}" maxlength="18" autocomplete="off" placeholder="${ORNEK()[0]}"></label><label>${L('Alt satır (boş kalabilir)', 'Second line (optional)')}<input data-bind="damgaAlt" value="${esc(d.alt)}" maxlength="20" autocomplete="off" placeholder="${ORNEK()[1]}"></label>
      <fieldset><legend>${L('Hangi sabun', 'Which soap')}</legend><div class="te-renk">${KALIP.map(m => btn('damgaRenk', m.id, img(`uretim/kalip-${m.id}`), '', `aria-pressed="${d.renk === m.id}" aria-label="${esc(mAd(m))}" title="${esc(mAd(m))}"`)).join('')}</div></fieldset>
      <fieldset><legend>${L('Boy', 'Size')}</legend><div class="te-sec">${['tam', 'otel'].map(b => btn('damgaBoy', b, boyYaz(b), '', `aria-pressed="${d.boy === b}"`)).join('')}</div></fieldset>
      <fieldset><legend>${L('Kaç adet', 'How many')}</legend><div class="te-sec dort">${ADET.map(n => btn('damgaAdet', n, num(n), '', `aria-pressed="${d.n === n}"`)).join('')}</div></fieldset>
      <dl><div><dt>${L('Tanesi', 'Each')}</dt><dd>${para(p)}</dd></div><div><dt>${L('Damga demiri, bir kerelik', 'The stamp itself, one-off')}</dt><dd>${para(DEMIR)}</dd></div><div><dt>${L('Toplam', 'Total')}</dt><dd>${para(p * d.n + DEMIR)}</dd></div></dl>
      <p>${L(`Bugün onaylarsanız ${uzunGun(HAFTA * 7)} gibi elinizde.`, `Confirm today and you’ll have them around ${uzunGun(HAFTA * 7)}.`)} ${L('Aceleniz varsa kurumuş sabunu sizin adınız basılı kâğıda sarıyoruz, o bir haftada çıkıyor.', 'In a hurry? We can wrap dry bars in paper printed with your name, and that takes a week.')}</p>${btn('numuneAc', '', L('Numune iste', 'Ask for a sample'), 'te-dugme')}`;
    },
    koli: s => {
      const n = koliDolu(s), dizi = KALIP.flatMap(m => Array(s.koli[m.id] || 0).fill(m.id)), f = KALIP.reduce((t, m) => t + (s.koli[m.id] || 0) * s.fiyat[m.id], 0), g = KALIP.reduce((t, m) => t + (s.koli[m.id] || 0) * koliF(s.fiyat[m.id]), 0);
      return `<div class="te-kutu" role="img" aria-label="${esc(L(`Kolide ${n} kalıp var, ${KOLI} tane alıyor`, `${n} bars in a case that holds ${KOLI}`))}"><div>${Array.from({ length: KOLI }, (_, i) => `<span>${dizi[i] ? ust(dizi[i]) : ''}</span>`).join('')}</div></div>
      <div class="te-doldur"><ul>${KALIP.map(m => `<li>${ust(m.id)}<b>${mAd(m)}</b><span class="adet">${btn('koliEks', m.id, '−', '', `aria-label="${esc(`${mAd(m)}: ${L('azalt', 'fewer')}`)}" ${s.koli[m.id] ? '' : 'disabled'}`)}<output>${s.koli[m.id] || 0}</output>${btn('koliArt', m.id, '+', '', `aria-label="${esc(`${mAd(m)}: ${L('artır', 'more')}`)}" ${n < KOLI && !s.kapali[m.id] ? '' : 'disabled'}`)}</span></li>`).join('')}</ul>
        <dl><div><dt>${L('Size gelişi', 'You pay')}</dt><dd>${para(g)}</dd></div><div><dt>${L('Rafta', 'On the shelf')}</dt><dd>${para(f)}</dd></div><div><dt>${L('Size kalan', 'You keep')}</dt><dd>${para(f - g)}</dd></div></dl>
        ${n < KOLI ? `<p class="te-yerr">${L(`${KOLI - n} kalıplık yer kaldı.`, KOLI - n === 1 ? 'Room for 1 more bar.' : `Room for ${KOLI - n} more bars.`)} ${btn('koliDoldur', '', L('Zeytinyağlıyla doldur', 'Fill it with olive oil soap'), 'te-bag')}</p>` : `<p class="te-yerr">${L('Koli doldu, kargosu bizden.', 'The case is full. Delivery is on us.')} ${btn('koliBos', '', L('Boşalt', 'Empty it'), 'te-bag')}</p>`}
        ${btn('koliEkle', '', L('Koliyi sepete koy', 'Put the case in my basket'), 'te-dugme', n < KOLI ? 'disabled' : '')}<small>${L('Fiyatlara KDV dahil. Rafta dediğimiz, bizim sitedeki fiyat.', 'Prices include VAT. The shelf price is what we charge on this site.')}</small></div>`;
    }
  },

  layers: {
    urun: (s, k) => {
      const m = ml(k.id), n = s.toptan ? m.koli : 1, p = s.toptan ? koliF(s.fiyat[m.id]) : s.fiyat[m.id], var_ = !s.kapali[m.id] && yeter(s, m.id, n), kule = s.parti.filter(x => x.id === m.id && x.gun < KURUMA).sort((a, b) => b.gun - a.gun)[0];
      return { type: 'pencere te-genis', label: mAd(m), html: `<div class="te-detay"><figure>${tas(m.id, mAd(m))}</figure><div><h2>${mAd(m)}</h2><p class="te-fiyat">${para(p * n)} <small>${s.toptan ? virgullu([taneYaz(m, n), L(`tanesi ${para(p)}`, `${para(p)} each`)]) : olcu(m)}</small></p><p>${L(...m.yz)}</p><dl><div><dt>${L('İçindekiler', 'Ingredients')}</dt><dd>${L(...m.ic)}</dd></div>${m.g ? `<div><dt>${L('Saklama', 'Storage')}</dt><dd>${L('Kuru yerde üç yıl', 'Three years, kept dry')}</dd></div>` : ''}<div><dt>${L('Rafta', 'In stock')}</dt><dd>${taneYaz(m, s.stok[m.id])}</dd></div>${kule ? `<div><dt>${L('Üst katta', 'Upstairs')}</dt><dd>${L(`${taneYaz(m, kule.n)} daha kuruyor, ${uzunGun(KURUMA - kule.gun)} günü iniyor`, `${taneYaz(m, kule.n)} drying, down on ${uzunGun(KURUMA - kule.gun)}`)}</dd></div>` : ''}</dl>${btn('ekle', m.id, var_ ? (s.toptan ? L('Koli ekle', 'Add a case') : L('Sepete ekle', 'Add to basket')) : L('Şu an elimizde yok', 'None left right now'), 'te-dugme', var_ ? '' : 'disabled')}</div></div>` };
    },
    parti: (s, k) => {
      const p = s.parti.find(x => x.no === k.no), m = ml(p.id), kalan = KURUMA - p.gun, bos = p.n - p.ayri;
      return { type: 'pencere te-dar', label: mAd(m), html: `<div class="te-parti">${ust(p.id)}<h2>${p.gun ? virgullu([mAd(m), kucukHarf(gunYaz(p.gun))]) : mAd(m)}</h2><p>${p.gun ? L(`${uzunGun(-p.gun)} sabahı kestik. ${uzunGun(kalan)} günü kuleden iniyor.`, `Cut on the morning of ${uzunGun(-p.gun)}. It comes down on ${uzunGun(kalan)}.`) : L(`Bu sabah kestik, öğleden sonra kuleye dizilecek. ${uzunGun(kalan)} günü iniyor.`, `Cut this morning, and it goes into a tower this afternoon. It comes down on ${uzunGun(kalan)}.`)}</p>
        <div class="te-tarti"><div><b>${gram(agirlik(m, 0))}</b>${L('kesildiği gün', 'when cut')}</div><div class="simdi"><b>${gram(agirlik(m, p.gun))}</b>${L('bugün', 'today')}</div><div><b>${gram(m.g)}</b>${L('inerken', 'when it’s ready')}</div><i><u style="width:${Math.min(100, p.gun / KURUMA * 100)}%"></u></i></div>
        <form data-submit="ayir"><p>${L(`Bu kulede ${taneYaz(m, p.n)} var, ${num(p.ayri)} tanesi ayrıldı. İsterseniz size de ayıralım, indiği gün kargoya veririz.`, `There are ${taneYaz(m, p.n)} in this batch and ${num(p.ayri)} are spoken for. We can put some aside for you and ship them the day they’re ready.`)}</p><label>${L('Adınız', 'Your name')}<input name="ad" maxlength="40" autocomplete="off" placeholder="${isim('Gökçe A.')}"></label><label>${L('Kaç kalıp', 'How many bars')}<select name="n">${[2, 4, 6, 12, 24].filter(n => n <= bos).map(n => `<option value="${n}" ${n === 4 ? 'selected' : ''}>${num(n)}</option>`).join('')}</select></label><input type="hidden" name="no" value="${p.no}"><button class="te-dugme">${L('Bana ayırın', 'Put them aside')}</button><small>${L('Şimdi ödeme yok. Örnek sitedir, bilgileriniz kaydedilmez.', 'Nothing to pay now. Sample site, your details aren’t saved.')}</small></form></div>` };
    },
    ayrildi: (s, k) => { const iner = uzunGun(KURUMA - k.gun), kac = taneYaz(ml(k.id), k.n); return { type: 'pencere te-dar', label: L('Ayırdık', 'Put aside'), html: `<div class="te-parti">${ust(k.id)}<h2>${L('Ayırdık', 'They’re yours')}</h2><p>${L(`${isim(k.ad)} adına ${kac}. ${iner} günü inince mesaj atıyoruz, onaylarsanız o gün yola çıkıyor.`, `${kac} for ${isim(k.ad)}. We’ll text you when they come down on ${iner}, and they ship that day if you say yes.`)}</p>${btn('close', '', L('Tamam', 'OK'), 'te-dugme')}</div>` }; },
    numune: s => { const d = s.damga; return { type: 'pencere te-dar', label: L('Numune iste', 'Ask for a sample'), html: `<div class="te-parti">${damga(d.renk, ...damgali(d))}<h2>${L('Beş kalıplık numune', 'A sample of five bars')}</h2><p>${L('Hazır bir kalıba adınızı elde basıp yolluyoruz, rengini ve elde duruşunu görürsünüz. 600 TL, siparişi verirseniz düşüyoruz.', 'We press your name by hand into bars we already have, so you can see the colour and feel the weight. It’s €12, and we take it off if you order.')}</p><form data-submit="numune"><label>${L('Firmanız', 'Your company')}<input name="firma" maxlength="40" autocomplete="off" value="${esc(d.ad)}" placeholder="${L('Zeytin Dalı Otel', 'Zeytin Dalı Hotel')}"></label><label>${L('Telefonunuz', 'Your phone')}<input name="tel" type="tel" maxlength="20" autocomplete="off" placeholder="0532 000 00 00"></label><button class="te-dugme">${L('Numuneyi yollayın', 'Send me the sample')}</button><small>${L('Örnek sitedir, bilgileriniz kaydedilmez.', 'Sample site. Your details aren’t saved.')}</small></form></div>` }; },
    numuneTamam: (s, k) => { const t = s.talep.find(x => x.no === k.no); return { type: 'pencere te-dar', label: L('Numune hazırlanıyor', 'We’re on it'), html: `<div class="te-parti">${damga(t.renk, t.ad, t.alt)}<h2>${L('Numune hazırlanıyor', 'We’re on it')}</h2><p>${L('Taner bu hafta basıyor. Yola çıkınca arayıp takip numarasını veriyoruz.', 'Taner will press it this week. We’ll call with the tracking number once it’s on its way.')}</p>${btn('close', '', L('Tamam', 'OK'), 'te-dugme')}</div>` }; },
    sepet: s => ({ type: 'cekmece', label: L('Sepetim', 'My basket'), html: `<h2>${L('Sepetim', 'My basket')}</h2>${s.sepet.length ? `${kargo(s) ? `<p class="te-esik">${L(`${para(ESIKT - ara(s))} daha eklerseniz kargoyu biz ödüyoruz.`, `Add ${para(ESIKT - ara(s))} more and delivery is on us.`)}</p>` : ''}<ul class="te-satir">${s.sepet.map((l, i) => { const ids = Object.keys(icindeki(l)), m = ml(ids[0]), n = l.k === 'm' ? KOLI : m.koli; return `<li><span class="te-kucuk ${ids.length > 1 ? 'cok' : ''}">${ids.slice(0, 4).map(id => (ml(id).g ? ust(id) : tas(id))).join('')}</span><div><b>${satirAd(l)}</b><small>${l.k === 't' ? olcu(m) : l.k === 'k' ? L(`Kolide ${taneYaz(m, n)}`, `${taneYaz(m, n)} in a case`) : karisim(l)}</small><span class="adet">${btn('azalt', i, '−', '', `aria-label="${esc(`${satirAd(l)}: ${L('azalt', 'fewer')}`)}"`)}<output>${l.n}</output>${btn('art', i, '+', '', `aria-label="${esc(`${satirAd(l)}: ${L('artır', 'more')}`)}" ${Object.entries(icindeki({ ...l, n: 1 })).every(([id, a]) => yeter(s, id, a)) ? '' : 'disabled'}`)}</span></div><strong>${para(satirTutar(s.fiyat, l))}</strong></li>`; }).join('')}</ul>
      <dl class="te-toplam"><div><dt>${L('Kargo', 'Delivery')}</dt><dd>${kargo(s) ? para(kargo(s)) : L('Bizden', 'On us')}</dd></div><div><dt>${L('Toplam', 'Total')}</dt><dd>${para(ara(s) + kargo(s))}</dd></div></dl>${btn('ode', '', L('Siparişi ver', 'Place the order'), 'te-dugme')}<p class="te-kucuk-yazi">${L('Örnek sitedir, ödeme alınmaz.', 'Sample site. No payment is taken.')}</p>` : `<p class="te-bosu">${L('Sepetiniz boş.', 'Your basket is empty.')}</p>${go('te-urun', L('Sabunlara bak', 'See the soaps'), 'te-dugme')}`}` }),
    tamam: (s, k) => ({ type: 'cekmece', label: L('Siparişiniz alındı', 'Order received'), html: `<div class="te-tamam"><figure>${img('uretim/nurhan', L('Karton koliyi bantlayan eller', 'Hands taping up a cardboard box'))}</figure><h2>${L('Siparişiniz alındı', 'Order received')}</h2><p>${L(`Numaranız ${k.no}. Nurhan paketliyor, 16.00 kuryesine yetişirse bugün, yetişmezse yarın çıkıyor. Takip numarası mesajla geliyor.`, `Your number is ${k.no}. Nurhan is packing it. If it makes the 16:00 courier it leaves today, otherwise tomorrow. We’ll text you the tracking number.`)}</p>${btn('close', '', L('Siteye dön', 'Back to the site'), 'te-dugme')}</div>` })
  },

  act: {
    tip(s, v) { s.toptan = v === '1'; },
    ac(s, id) { s.layer = { name: 'urun', id }; }, sepetAc(s) { s.layer = { name: 'sepet' }; }, partiAc(s, no) { s.layer = { name: 'parti', no }; }, numuneAc(s) { s.layer = { name: 'numune' }; },
    ekle(s, id) {
      const k = s.toptan ? 'k' : 't', l = s.sepet.find(x => x.k === k && x.id === id);
      if (!yeter(s, id, s.toptan ? ml(id).koli : 1)) return;
      if (l) l.n++; else s.sepet.push({ k, id, n: 1 });
      if (s.layer) { s.layer = { name: 'sepet' }; return; }
      return { toast: L(`${mAd(ml(id))} sepette`, `${mAd(ml(id))} is in your basket`), simge: 'sepet' };
    },
    art(s, i) { s.sepet[+i].n++; }, azalt(s, i) { if (!--s.sepet[+i].n) s.sepet.splice(+i, 1); },
    koliArt(s, id) { if (koliDolu(s) < KOLI) s.koli[id] = (s.koli[id] || 0) + 1; }, koliEks(s, id) { if (s.koli[id]) s.koli[id]--; },
    koliDoldur(s) { s.koli.zeytin = (s.koli.zeytin || 0) + KOLI - koliDolu(s); }, koliBos(s) { s.koli = {}; },
    koliEkle(s) {
      const ic = Object.fromEntries(KALIP.filter(m => s.koli[m.id]).map(m => [m.id, s.koli[m.id]]));
      if (!Object.entries(ic).every(([id, n]) => yeter(s, id, n))) return { toast: L('Bu karışım için sabunumuz yetmiyor, güllüyü azaltın', 'We don’t have enough for this mix. Try fewer rose bars') };
      s.sepet.push({ k: 'm', ic, n: 1 }); s.layer = { name: 'sepet' };
    },
    damgaAd(s, v) { s.damga.ad = v; }, damgaAlt(s, v) { s.damga.alt = v; }, damgaRenk(s, v) { s.damga.renk = v; }, damgaBoy(s, v) { s.damga.boy = v; }, damgaAdet(s, v) { s.damga.n = +v; },
    numune(s, v) {
      const d = s.damga, no = `D-${s.dno++}`;
      s.talep.unshift({ no, firma: v.firma.trim() || ['Zeytin Dalı Otel', 'Zeytin Dalı Hotel'], il: 'Balıkesir', renk: d.renk, ad: damgali(d)[0], alt: damgali(d)[1], boy: d.boy, n: d.n, adim: 0, yeni: true });
      s.layer = { name: 'numuneTamam', no };
      return { toast: L('Damga isteğiniz sabunhaneye düştü', 'Your stamp is with the soap house'), panel: 'damga' };
    },
    ayir(s, v) {
      const p = s.parti.find(x => x.no === v.no), ad = v.ad.trim() || 'Gökçe A.', n = +v.n;
      if (!p) { s.layer = null; return; } // panelde bu arada indirildi
      p.ayri += n; s.ayirtan.unshift({ ad, no: p.no, n, yeni: true }); s.sec = p.no; s.layer = { name: 'ayrildi', id: p.id, gun: p.gun, ad, n };
      return { toast: L('Kulede yeriniz ayrıldı', 'Your bars are put aside'), panel: 'kat' };
    },
    ode(s) {
      const tutar = ara(s) + kargo(s), koli = s.sepet.some(l => l.k !== 't');
      s.sepet.forEach(l => Object.entries(icindeki(l)).forEach(([id, n]) => { s.stok[id] -= n; }));
      s.siparis.unshift({ no: s.no, ad: koli ? ['Mavi Aktar', 'Mavi Herbalist'] : 'Zeynep A.', il: 'İzmir', satir: s.sepet, tutar, saat: ['Şimdi', 'Now'], adim: 0, tik: [], yeni: true });
      s.ciro += tutar; s.adet++; s.sepet = []; s.layer = { name: 'tamam', no: s.no++ };
      return { toast: L('Siparişiniz Nurhan’a gitti', 'Your order is with Nurhan'), panel: 'siparis' };
    },
    // Panel
    tikle(s, v) { const [no, i] = v.split(':').map(Number), o = s.siparis.find(x => x.no === no); o.tik = o.tik.includes(i) ? o.tik.filter(x => x !== i) : [...o.tik, i]; o.yeni = false; },
    sipIleri(s, no) { const o = s.siparis.find(x => x.no === +no); o.adim++; o.yeni = false; return { toast: o.adim === 1 ? L('Etiket basıldı, paket kapıya kondu', 'Label printed, parcel by the door') : L('Kuryeye verildi, müşteriye takip numarası gitti', 'With the courier. The customer has the tracking number') }; },
    partiSec(s, no) { s.sec = no; s.ayirtan.forEach(a => { if (a.no === no) a.yeni = false; }); },
    cevir(s, no) { s.cevrildi[no] = yer.simdi(); return { toast: L('Deftere yazıldı', 'Noted') }; },
    indir(s, no) {
      const p = s.parti.find(x => x.no === no), m = ml(p.id);
      s.parti = s.parti.filter(x => x !== p); s.stok[p.id] += p.n - p.ayri; s.sec = s.parti[0].no; delete s.kapali[p.id];
      return { toast: L(`${taneYaz(m, p.n)} indi, sitede satışta`, `${taneYaz(m, p.n)} are down and on sale on the site`) };
    },
    kazanSec(s, v) { s.yarin = v; return { toast: L('Sitenin üst şeridi de değişti', 'The strip on the website has changed too') }; },
    zam(s, v) { const [id, y] = v.split(':'); s.fiyat[id] = Math.max(10, s.fiyat[id] + +y * 10); },
    kapa(s, id) { if (s.kapali[id]) delete s.kapali[id]; else s.kapali[id] = true; return { toast: s.kapali[id] ? L(`${mAd(ml(id))} sitede kapandı`, `${mAd(ml(id))} is off the site`) : L(`${mAd(ml(id))} yeniden satışta`, `${mAd(ml(id))} is on sale again`) }; },
    talepIleri(s, no) { const t = s.talep.find(x => x.no === no); t.adim++; t.yeni = false; }
  },

  panel: {
    name: ['Sabunhane', 'Soap house'], hint: ['Kurye 16.00’da kapıda', 'The courier is here at 16:00'],
    tabs: [['siparis', ['Siparişler', 'Orders'], s => s.siparis.filter(o => o.adim < 2).length], ['kat', ['Üst kat', 'Upper floor'], s => s.parti.filter(p => p.gun >= KURUMA).length + s.ayirtan.filter(a => a.yeni).length], ['raf', ['Raf ve fiyat', 'Stock and prices'], s => MAL.filter(m => s.stok[m.id] < 100).length], ['damga', ['Damgalı işler', 'Stamped orders'], s => s.talep.filter(t => !t.adim).length], ['rapor', ['Rapor', 'Report']]],
    view: {
      siparis: s => {
        const bekleyen = s.siparis.filter(o => !o.adim).length, kapida = s.siparis.filter(o => o.adim === 1), son = s.siparis.find(o => o.adim === 1) || s.siparis[0];
        return `<div class="p-bas"><div><h1>${L('Siparişler', 'Orders')}</h1><p>${bekleyen ? L(`${bekleyen} paket daha hazırlanacak, kurye 16.00’da`, bekleyen === 1 ? 'One more parcel to pack. The courier comes at 16:00' : `${bekleyen} more parcels to pack. The courier comes at 16:00`) : L('Hepsi hazır, kurye bekleniyor', 'All packed and waiting for the courier')}</p></div></div>
        <div class="p-izgara"><div class="s8 te-sip">${s.siparis.map(o => `<article class="kutu ${o.yeni ? 'yeni-kart' : ''} ${o.adim === 2 ? 'gitti' : ''}"><header><div><b>${isim(o.ad)}</b><small>${virgullu([`#${o.no}`, isim(o.il), Array.isArray(o.saat) ? L(...o.saat) : vakit(o.saat)])}</small></div><strong>${para(o.tutar)}</strong></header>
          <ul>${o.satir.map((l, i) => { const ids = Object.keys(icindeki(l)), hazir = o.tik.includes(i) || o.adim; return `<li>${btn('tikle', `${o.no}:${i}`, `<i>${hazir ? icon('onay') : ''}</i><span class="te-kucuk ${ids.length > 1 ? 'cok' : ''}">${ids.slice(0, 4).map(id => (ml(id).g ? ust(id) : tas(id))).join('')}</span><span><b>${satirMiktar(l)}</b>${l.k === 'm' ? karisim(l) : mAd(ml(l.id))}</span>`, '', `aria-pressed="${!!hazir}" ${o.adim ? 'disabled' : ''}`)}</li>`; }).join('')}</ul>${o.not ? `<p>${L(...o.not)}</p>` : ''}
          <footer>${o.adim === 2 ? tag(L('Yolda', 'On its way'), 'iyi') : o.adim ? `${tag(L('Kapıda, kuryeyi bekliyor', 'By the door for the courier'), 'yeni')}${btn('sipIleri', o.no, L('Kuryeye verildi', 'Handed over'), 'p-dugme')}` : btn('sipIleri', o.no, o.tik.length === o.satir.length ? L('Etiketi bas', 'Print the label') : L(`${o.satir.length - o.tik.length} kalem daha koyun`, o.satir.length - o.tik.length === 1 ? '1 more item to add' : `${o.satir.length - o.tik.length} more items to add`), 'p-dugme ana', o.tik.length === o.satir.length ? '' : 'disabled')}</footer></article>`).join('')}</div>
        <aside class="s4"><div class="te-fis"><p><b>TELLAK</b>Fevzipaşa Mah. Sabunhane Sokak 3<br>10400 Ayvalık</p><dl><div><dt>${L('Alıcı', 'To')}</dt><dd>${isim(son.ad)}<br>${isim(son.il)}</dd></div><div><dt>${L('Sipariş', 'Order')}</dt><dd>#${son.no}</dd></div></dl><i aria-hidden="true"></i><small><bdi dir="ltr">TR 4471 ${son.no} 09</bdi></small></div><p class="te-fis-alt">${kapida.length ? L(`Kapıda ${kapida.length} paket var.`, kapida.length === 1 ? 'One parcel is by the door.' : `${kapida.length} parcels are by the door.`) : L('Kapıda paket yok.', 'No parcels by the door.')}</p></aside></div>`;
      },
      kat: s => {
        const p = s.parti.find(x => x.no === s.sec) || s.parti[0], m = ml(p.id), l = s.ayirtan.filter(a => a.no === p.no), N = [0, 10, 20, 30, 40], x = g => 40 + g * 6.6, y = a => 132 - (a - m.g * .985) / (m.g * .16) * 104;
        return `<div class="p-bas"><div><h1>${L('Üst kat', 'Upper floor')}</h1><p>${L(`${num(s.parti.reduce((t, q) => t + q.n, 0))} kalıp kuruyor. Etikete dokunun, partisi açılsın.`, `${num(s.parti.reduce((t, q) => t + q.n, 0))} bars drying. Tap a tag to open the batch.`)}</p></div><label class="te-kazan">${L('Yarınki kazan', 'Tomorrow’s cauldron')}<select data-bind="kazanSec">${KALIP.map(k => `<option value="${k.id}" ${s.yarin === k.id ? 'selected' : ''}>${buyukHarf(L(...k.sif))}</option>`).join('')}</select></label></div>
        <div class="te-kat kutu"><div><img src="../gorseller/uretim/oda-${isik()}.webp" alt="${esc(L('Üst katta kuruyan sabun kuleleri', 'Towers of soap drying on the upper floor'))}">${s.parti.map(q => btn('partiSec', q.no, `${q.gun || L('Yeni', 'New')}`, `${q.gun >= KURUMA ? 'hazir' : ''}`, `style="--x:${q.b[0]}%;--y:${q.b[1]}%" aria-pressed="${q === p}" aria-label="${esc(virgullu([mAd(ml(q.id)), q.no, q.gun ? gunYaz(q.gun) : L('Bugün kesildi', 'Cut today')]))}"`)).join('')}</div></div>
        <div class="p-izgara"><section class="kutu s5 te-pkart"><header>${ust(p.id)}<div><h2>${mAd(m)}</h2><small>${virgullu([p.no, taneYaz(m, p.n)])}</small></div>${tag(kalanYaz(p), p.gun >= KURUMA ? 'iyi' : p.gun ? '' : 'yeni')}</header>
          <svg viewBox="0 0 330 160" role="img" aria-label="${esc(L(`Kalıp ağırlığı: kesildiğinde ${gram(agirlik(m, 0))}, bugün ${gram(agirlik(m, p.gun))}`, `Bar weight: ${gram(agirlik(m, 0))} when cut, ${gram(agirlik(m, p.gun))} today`))}">${N.map(g => `<path class="cz" d="M${x(g)} 24V136"/><text x="${x(g)}" y="152">${g}</text>`).join('')}<path class="bek" d="M${Array.from({ length: 41 }, (_, g) => `${x(g)} ${y(m.g * (.993 + .14 * Math.exp(-g / 13.5))).toFixed(1)}`).join('L')}"/><path class="ol" d="M${Array.from({ length: Math.min(40, p.gun) + 1 }, (_, g) => `${x(g)} ${y(m.g * (.993 + .14 * Math.exp(-g / 13.5))).toFixed(1)}`).join('L')}"/><circle cx="${x(Math.min(40, p.gun))}" cy="${y(m.g * (.993 + .14 * Math.exp(-Math.min(40, p.gun) / 13.5))).toFixed(1)}" r="5"/></svg>
          <p>${L(`Kesildiğinde ${gram(agirlik(m, 0))}, bugün ${gram(agirlik(m, p.gun))}. Alttaki sayılar gün.`, `${gram(agirlik(m, 0))} when cut, ${gram(agirlik(m, p.gun))} today. The numbers below are days.`)}</p>
          <footer>${p.gun >= KURUMA ? btn('indir', p.no, L('İndir, satışa aç', 'Bring down and put on sale'), 'p-dugme ana') : p.gun ? (s.cevrildi[p.no] ? tag(L(`Çevrildi, ${s.cevrildi[p.no]}`, `Turned at ${vakit(s.cevrildi[p.no])}`), 'iyi') : btn('cevir', p.no, L('Kuleyi çevirdim', 'I’ve turned this tower'), 'p-dugme')) : `<span>${L('Öğleden sonra kuleye dizilecek', 'Goes into a tower this afternoon')}</span>`}</footer></section>
          <section class="kutu s7 te-ayir"><h2>${L('Bu partiden ayırtanlar', 'Put aside from this batch')}</h2>${l.length ? `<ul class="liste">${l.map(a => `<li class="${a.yeni ? 'yeni-kart' : ''}"><div><b>${isim(a.ad)}</b><small>${a.yeni ? L('Siteden, az önce', 'From the website, just now') : L('Siteden', 'From the website')}</small></div><b>${taneYaz(m, a.n)}</b></li>`).join('')}</ul>` : `<p class="bos">${L('Şimdilik ayırtan yok.', 'Nobody has asked for any yet.')}</p>`}<p>${L(`${num(p.n - p.ayri)} kalıp boşta. İndiğinde ayırtanlara kendiliğinden mesaj gidiyor.`, `${num(p.n - p.ayri)} bars are free. When the batch comes down, everyone on the list gets a message.`)}</p></section></div>`;
      },
      raf: s => `<div class="p-bas"><div><h1>${L('Raf ve fiyat', 'Stock and prices')}</h1><p>${L('Buradaki değişiklik sitede hemen görünüyor. Dükkân fiyatı kendiliğinden yüzde 35 düşük.', 'Changes show on the website straight away. The shop price is always 35% lower.')}</p></div></div><div class="kutu tablo"><table class="te-raf"><thead><tr><th>${L('Ürün', 'Product')}</th><th>${L('Rafta', 'In stock')}</th><th>${L('Üst katta', 'Upstairs')}</th><th>${L('Ev', 'Home')}</th><th>${L('Dükkân', 'Shop')}</th><th>${L('Sitede', 'On the site')}</th></tr></thead><tbody>${MAL.map(m => { const k = s.parti.filter(p => p.id === m.id), n = k.reduce((t, p) => t + p.n, 0), ilk = Math.max(...k.map(p => p.gun)), az = s.stok[m.id] < 100; return `<tr class="${s.kapali[m.id] ? 'kapali' : ''}"><td><span>${m.g ? ust(m.id) : tas(m.id)}${mAd(m)}</span></td><td><b>${num(s.stok[m.id])}</b>${az ? tag(L('Azaldı', 'Low'), 'dikkat') : ''}</td><td>${n ? `<b>${num(n)}</b><small>${ilk >= KURUMA ? L('indirilecek var', 'some ready now') : L(`ilki ${day(KURUMA - ilk)}`, `first on ${day(KURUMA - ilk)}`)}</small>` : '–'}</td><td><span class="adet">${btn('zam', `${m.id}:-1`, '−', '', `aria-label="${esc(`${mAd(m)}: ${L('fiyatı düşür', 'lower the price')}`)}"`)}<output>${para(s.fiyat[m.id])}</output>${btn('zam', `${m.id}:1`, '+', '', `aria-label="${esc(`${mAd(m)}: ${L('fiyatı artır', 'raise the price')}`)}"`)}</span></td><td>${para(koliF(s.fiyat[m.id]))}</td><td>${btn('kapa', m.id, `<i></i><span>${s.kapali[m.id] ? L('Kapalı', 'Off') : L('Açık', 'On')}</span>`, 'te-ac', `aria-pressed="${!s.kapali[m.id]}" aria-label="${esc(`${mAd(m)}: ${L('sitede göster', 'show on the site')}`)}"`)}</td></tr>`; }).join('')}</tbody></table></div>`,
      damga: s => `<div class="p-bas"><div><h1>${L('Damgalı işler', 'Stamped orders')}</h1><p>${L('Kendi adıyla sabun isteyen oteller ve markalar', 'Hotels and brands that want soap with their own name')}</p></div></div><div class="te-isler">${s.talep.map(t => { const p = fasonP(t.renk, t.boy, t.n); return `<article class="kutu ${t.yeni ? 'yeni-kart' : ''}">${damga(t.renk, t.ad, t.alt)}<div><header><div><h2>${isim(t.firma)}</h2><small>${virgullu([t.no, isim(t.il)])}</small></div></header><dl><div><dt>${L('Sabun', 'Soap')}</dt><dd>${virgullu([mAd(ml(t.renk)), kucukHarf(boyYaz(t.boy))])}</dd></div><div><dt>${L('Adet', 'Quantity')}</dt><dd>${num(t.n)}</dd></div><div><dt>${L('Tutar', 'Total')}</dt><dd>${para(p * t.n + DEMIR)} <small>${L(`tanesi ${para(p)}`, `${para(p)} each`)}</small></dd></div>${t.adim === 3 ? `<div><dt>${L('Teslim', 'Delivery')}</dt><dd>${uzunGun(HAFTA * 7)}</dd></div>` : ''}</dl>
        <ol>${ASAMA().map((a, i) => `<li class="${i < t.adim ? 'bitti' : i === t.adim ? 'simdi' : ''}">${a}</li>`).join('')}</ol>${t.adim < 3 ? btn('talepIleri', t.no, [L('Numuneyi yolladım', 'Sample sent'), L('Fiyatta anlaştık', 'Price agreed'), L('Kazana sıra ver', 'Put it in the queue')][t.adim], `p-dugme ${t.adim ? '' : 'ana'}`) : tag(L('Sırada', 'Queued'), 'iyi')}</div></article>`; }).join('')}</div>`,
      rapor: s => `<div class="p-bas"><div><h1>${L('Bu ay', 'This month')}</h1><p>${L('Kasımda hepimiz zeytinde oluyoruz, o ay kazan az yanıyor.', 'In November we’re all out picking olives, so we boil less.')}</p></div></div>${kpi([[L('Bugünkü satış', 'Sales today'), money(s.ciro)], [L('Sipariş', 'Orders'), num(s.adet)], [L('Üst katta kuruyan', 'Drying upstairs'), num(s.parti.reduce((t, p) => t + p.n, 0))], [L('Kırık, eğri', 'Broken or crooked'), L('%2,1', '2.1%'), L('kiloyla satıldı', 'sold by the kilo')]])}<div class="p-izgara"><div class="s7">${bars(L('Aylara göre kesilen kalıp', 'Bars cut per month'), [5, 4, 3, 2, 1, 0].map(n => [month(-n), AYLIK[(new Date().getMonth() - n + 12) % 12]]))}</div><div class="s5">${ranks(L('Nereye gidiyor', 'Where it goes'), [[L('Dükkânlar', 'Shops'), s.ciro * 13], [L('Damgalı işler', 'Stamped orders'), s.ciro * 6], [L('Site', 'Website'), s.ciro * 5], [L('Sabunhanenin kapısı', 'The soap house door'), s.ciro * 1.4]], money)}</div></div>`
    }
  },
  film: {
    title: ['Tellak sabun reklamı', 'Tellak soap ad'], text: ['Instagram’da hem evine alanlara hem dükkânında satacak olanlara gösteriliyor.', 'Shown on Instagram, both to people buying for home and to shops that might stock it.'],
    muzik: 'Glitter Blast', sesler: ['tr', 'en', 'ru', 'ar'],
    ses: ['Ayvalık’ta, babamdan kalan imalathanede zeytinyağlı sabun yapıyoruz. Kırk gün kurutmadan satmıyoruz, o yüzden çabuk erimiyor. Eviniz için bir kalıp da gönderiyoruz, dükkânınız için koliyle de.', 'We make olive oil soap in Ayvalık, in the workshop my father left us. We dry it for forty days before we sell it, so it doesn’t melt away in a week. Order a bar for your home, or a case for your shop.'],
    post: ['Bu haftanın zeytinyağlısını sabah kestik 🌿 Kırk gün kuruyacak. Beklemek istemeyenler için kuruyanlar sitede. #tellaksabun #ayvalık', 'We cut this week’s olive oil soap this morning 🌿 It needs forty days to dry. If you can’t wait, the dry ones are on the website. #tellaksabun'],
    scenes: [{ text: ['Zeytinyağı Ayvalık’tan', 'Olive oil from Ayvalık'], shot: ['Zeytinyağı', 'Olive oil'] }, { text: ['Kazanda kaynatıyoruz', 'Boiled in a cauldron'], shot: ['Buharı tüten kazan', 'A steaming cauldron'] }, { text: ['40 gün kurutuyoruz', 'Dried for 40 days'], shot: ['Kuruyan sabunlar', 'Soap drying'] }, { text: ['Çabuk erimiyor', 'It lasts longer'], shot: ['Köpüren sabun', 'Soap with lather'] }, { text: ['Bir kalıp 160 TL', '€3.20 a bar'], shot: ['Zeytinyağlı kalıplar', 'Olive oil soap bars'] }, { text: ['Tane de var, koli de', 'By the bar or by the case'], small: ['750 TL üzeri kargo ücretsiz', 'Free delivery over €15'], cta: ['Sipariş ver', 'Order now'], shot: ['Sabunla dolan koli', 'A case filling up with soap'] }]
  }
});
