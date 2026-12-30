// Raf: Karaköy'de küçük bir seramik dükkânı, atölyesi Kütahya'da. Parçalar fotoğraflarından ayrılıp rafa tek tek dizilir.
// Site, mağaza kasası ve fırından çıkan yeni parti aynı stoktan yürür; fırın panelde ilerledikçe sitedeki vazo da değişir.

const TUR = [['tabak', 'Tabak', 'Plates'], ['kase', 'Kâse', 'Bowls'], ['kupa', 'Kupa ve sürahi', 'Mugs and jugs'], ['vazo', 'Vazo', 'Vases']];
// cm: parçanın boyu, rafta birbirine göre doğru büyüklükte dursunlar diye. parca: takımın kaç parça sayıldığı. stok: [Kütahya, Karaköy]
const URUN = [
  { id: 'oluklu', tur: 'tabak', tr: 'Oluklu tabak', en: 'Ribbed plate', p: 700, stok: [9, 5], cm: 26, ol: 'Ø 26 cm', foto: 'u-oluklu', trD: 'Kenarındaki olukları çamur yaşken tek tek çekiyoruz. Sosu en iyi tutan tabağımız.', enD: 'We cut the ribs one by one while the clay is still wet. Of all our plates, this one holds sauce best.' },
  { id: 'surahi', tur: 'kupa', tr: 'Gri sürahi', en: 'Grey jug', p: 1100, stok: [3, 2], cm: 20, ol: ['1,2 litre', '1.2 litres'], foto: 'u-surahi', trD: 'Kulpunu kalın yapıyoruz, doluyken de rahat kalkıyor.', enD: 'We make the handle thick, so it’s easy to lift even when it’s full.' },
  { id: 'dokulu', tur: 'vazo', tr: 'Noktalı vazo', en: 'Dotted vase', p: 1350, stok: [4, 2], cm: 26, ol: '26 cm', foto: 'dokulu', trD: 'Noktaları kalemin arkasıyla tek tek basıyoruz. Bir vazoda altı yüzden fazla nokta var, yarısında sayıyı şaşırıyoruz.', enD: 'We press the dots in one by one with the end of a pencil. There are more than six hundred on each vase, and we lose count halfway.' },
  { id: 'deniz', tur: 'kase', tr: 'Deniz kâse', en: 'Sea bowl', p: 550, stok: [6, 3], cm: 15, ol: 'Ø 15 cm', foto: 'u-deniz', trD: 'Sırı fırında akıyor. Rengi nasıl çıktı, kapağı açana kadar biz de bilmiyoruz.', enD: 'The glaze runs in the kiln. Until we open the door, we don’t know what colour we got either.' },
  { id: 'kupa', tur: 'kupa', tr: 'Köşeli kupa', en: 'Faceted mug', p: 550, stok: [10, 5], cm: 10, ol: '300 ml', foto: 'u-sise', trD: 'Köşelerini bıçakla kesiyoruz. İçi pembe.', enD: 'We cut the facets with a knife. It’s pink inside.' },
  { id: 'lahana', tur: 'tabak', tr: 'Lahana tabak', en: 'Cabbage-leaf plate', p: 750, stok: [0, 0], cm: 24, ol: 'Ø 24 cm', foto: 'u-lahana', trD: 'Nazlı’nın anneannesinde böyle bir tabak vardı, kalıbını ondan aldık.', enD: 'Nazlı’s grandmother had a plate like this. We took the mould from hers.' },
  { id: 'takim', tur: 'kupa', tr: 'İki kişilik kahve seti', en: 'Coffee set for two', p: 1600, stok: [5, 4], cm: 24, parca: 4, ol: ['4 parça', '4 pieces'], foto: 'tepsi', trD: 'İki fincan, bir sütlük, bir de sarı tepsi. Fincanlar 120 ml, latte sığmaz.', enD: 'Two cups, a milk jug and a yellow tray. The cups hold 120 ml, so they’re too small for a latte.' },
  { id: 'nar', tur: 'vazo', tr: 'Nar vazo', en: 'Pomegranate vase', p: 1150, stok: [1, 0], cm: 20, ol: '20 cm', foto: 'seramik', trD: 'Bu kırmızı zor çıkıyor, dört fırından birinde tutuyor. Tuttuğunda da çabuk bitiyor.', enD: 'This red is hard to get. It works in one firing out of four, and then it sells out fast.' },
  { id: 'gri', tur: 'tabak', tr: 'Yamuk tabak', en: 'Wonky plate', p: 600, stok: [14, 8], cm: 25, ol: 'Ø 25 cm', foto: 'u-gri', trD: 'Bilerek tam yuvarlak yapmıyoruz. Üst üste dizince hafif sallanıyor.', enD: 'We leave it not quite round on purpose. It rocks a little when you stack it.' },
  { id: 'cizgili', tur: 'kupa', tr: 'Akıtma sürahi', en: 'Drip-glaze jug', p: 1500, stok: [1, 1], cm: 21, ol: ['1,5 litre', '1.5 litres'], foto: 'u-cizgili', trD: 'Sırı ağzından döküyoruz, nereye akarsa orası çizgili oluyor.', enD: 'We pour the glaze over the rim and let it run wherever it wants.' },
  { id: 'sari', tur: 'kase', tr: 'Sarı benekli kâse', en: 'Yellow spotted bowl', p: 750, stok: [4, 2], cm: 11, ol: 'Ø 16 cm', foto: 'u-sari', trD: 'Nazlı fırçayla boyuyor, benekler hiçbirinde aynı yere gelmiyor.', enD: 'Nazlı paints these with a brush, and the spots never land in the same place twice.' },
  { id: 'sise', tur: 'vazo', tr: 'Uzun vazo', en: 'Tall vase', p: 1250, stok: [2, 1], cm: 32, ol: '32 cm', foto: 'u-sise', trD: 'Ağzı dar, tek dal sığıyor. Devrilmesin diye dibini ağır yapıyoruz.', enD: 'The neck is narrow, with room for one stem. We make the base heavy so it won’t tip over.' },
  { id: 'turkuaz', tur: 'tabak', tr: 'Turkuaz tabak', en: 'Turquoise plate', p: 650, stok: [12, 6], cm: 25, ol: 'Ø 25 cm', foto: 'u-turkuaz', trD: 'Kenarını sırsız bırakıyoruz, orası çamurun kendi rengi. Benekler de çamurdan geliyor.', enD: 'We leave the rim bare, so you see the colour of the clay. The speckles come from the clay too.' },
  { id: 'bardak', tur: 'kupa', tr: 'Kulpsuz bardak', en: 'Cup without a handle', p: 350, stok: [16, 9], cm: 9, ol: '200 ml', foto: 'u-surahi', trD: 'Su ve ayran için. Çay koyarsanız eliniz yanar.', enD: 'For water or ayran. Put tea in it and you’ll burn your fingers.' },
  { id: 'toprak', tur: 'vazo', tr: 'Toprak vazo', en: 'Bare clay vase', p: 1300, stok: [5, 3], cm: 24, ol: '24 cm', foto: 'u-toprak', elde: true, trD: 'Dışında sır yok, elinize toprak gibi geliyor. İçi sırlı olduğu için su sızdırmıyor.', enD: 'No glaze on the outside, so it feels like earth in your hand. The inside is glazed and holds water.' },
  { id: 'mermer', tur: 'kase', tr: 'Mermer kâse', en: 'Marbled bowl', p: 450, stok: [11, 6], cm: 13, ol: 'Ø 13 cm', foto: 'mermer', trD: 'İki renk çamuru karıştırıp çarka koyuyoruz, deseni çark yapıyor.', enD: 'We put two colours of clay on the wheel together, and the wheel makes the pattern.' },
  { id: 'renkli', tur: 'tabak', tr: 'Sekiz renk seti', en: 'Eight-colour set', p: 3600, stok: [2, 1], cm: 15, parca: 8, ol: ['8 parça', '8 pieces'], foto: 'renkli', trD: 'Altı tabak, iki kâse. Fırından hangi renk çıktıysa onu diziyoruz, setler birbirini tutmuyor.', enD: 'Six plates and two bowls. We stack whichever colours came out of the kiln, so no two sets match.' },
  { id: 'fincan', tur: 'kupa', tr: 'Yeşil fincan', en: 'Green cup', p: 650, stok: [6, 3], cm: 9, ol: '120 ml', foto: 'mavi', trD: 'Altında iki tabak var, biri kurabiye için.', enD: 'It comes with two saucers. One is for the biscuit.' },
  { id: 'girdap', tur: 'kase', tr: 'Girdap kâse', en: 'Swirl bowl', p: 500, stok: [8, 4], cm: 14, ol: 'Ø 14 cm', foto: 'u-girdap', trD: 'Dibindeki halkalar Sıla’nın parmak izi.', enD: 'The rings at the bottom are Sıla’s fingertips.' },
  { id: 'mini', tur: 'vazo', tr: 'Küçük vazo', en: 'Small vase', p: 400, stok: [22, 11], cm: 9, ol: '9 cm', foto: 'mini', trD: 'Bir papatya ya da bir dal lavanta için. Fazlasını koyunca devriliyor.', enD: 'For a daisy or a sprig of lavender. Put in any more and it falls over.' },
  { id: 'salata', tur: 'kase', tr: 'Salata kâsesi', en: 'Salad bowl', p: 950, stok: [5, 2], cm: 28, ol: 'Ø 28 cm', foto: 'u-salata', trD: 'Dört kişilik salata alıyor. Ağır, iki elle kaldırın.', enD: 'Holds enough salad for four. It’s heavy, so use both hands.' },
  { id: 'matara', tur: 'vazo', tr: 'Matara vazo', en: 'Flask vase', p: 1400, stok: [2, 1], cm: 22, ol: '22 cm', foto: 'u-matara', trD: 'İki tabağı ağız ağza yapıştırıp boynunu sonradan ekliyoruz. Yapması en uzun süren parça bu.', enD: 'We join two plates rim to rim and add the neck afterwards. Nothing else takes us this long.' }
];
const ESIK = 2000, KARGO = 150, HEDIYE = 100, COK = 12; // COK: bu kadar parçadan sonra %10 indirim
const ur = id => URUN.find(u => u.id === id);
const uAd = u => L(u.tr, u.en);
const olcu = u => L(...[u.ol, u.ol].flat().slice(0, 2)); // '26 cm' ya da ['1,2 litre', '1.2 litres']
const kes = (id, cls = '', alt = '', eager) => img(`perakende/kes-${id}`, alt, cls, eager);
const kalan = (s, id) => s.stok[id][0] + s.stok[id][1];
const sepette = (s, id) => s.sepet[id] || 0;
const kusur = (s, no) => s.kusur.find(k => k.no === +no);
const kalemler = s => Object.entries(s.sepet);
const adet = s => kalemler(s).reduce((t, [, n]) => t + n, 0) + s.sepetKusur.length;
// Sofradan eksik kalıp fırındaki partiden ayrılanlar: [parti, [ad, adet, true]]. Sipariş verilince işareti kalkar
const bekleyen = s => s.parti.flatMap(p => p.ayir.filter(a => a[2]).map(a => [p, a]));
const parca = s => kalemler(s).reduce((t, [id, n]) => t + n * (ur(id).parca || 1), 0) + bekleyen(s).reduce((t, [, a]) => t + a[1], 0);
const hesap = s => {
  const mal = kalemler(s).reduce((t, [id, n]) => t + ur(id).p * n, 0), kus = s.sepetKusur.reduce((t, k) => t + kusur(s, k).p, 0);
  const ind = parca(s) >= COK ? mal * .1 : 0, ara = mal + kus - ind, kargo = s.teslim === 'gel' || ara >= ESIK ? 0 : KARGO, paket = s.hediye ? HEDIYE : 0;
  return { mal: mal + kus, ind, ara, kargo, paket, top: ara + kargo + paket };
};
const sonFirin = () => L(`${day(-2, { weekday: 'long' }).toLocaleLowerCase('tr')} günü`, `on ${day(-2, { weekday: 'long' })}`);

// Çarktan fırına beş durak: [kaçıncı gün, adı]. Panelde parti ilerledikçe sitedeki parçanın rengi de değişir (perakende.css, .hal-*)
const ASAMA = [[1, ['Çarkta', 'On the wheel']], [3, ['Rötuşta', 'Being trimmed']], [5, ['İlk pişirimde', 'First firing']], [7, ['Sırlanıyor', 'Being glazed']], [9, ['Son pişirimde', 'Last firing']]];
const gelir = p => 10 - ASAMA[p.asama][0]; // kaç gün sonra Karaköy'de
const gunu = p => day(gelir(p), { day: 'numeric', month: 'long' });
const ayrilan = p => p.ayir.reduce((t, a) => t + a[1], 0);
// Bir vazonun dokuz günü: [başlık, atölyeden anlatım]
const GUN = [
  [['Çark', 'The wheel'], ['Çamuru çarkta çekiyoruz. Bir vazo on dakika sürüyor, üçte biri bozulup yeniden topak oluyor.', 'We throw it on the wheel. One vase takes ten minutes, and a third of them collapse and go back to being a lump.']],
  [['Bekliyor', 'Waiting'], ['Üstünü naylonla örtüyoruz. Hızlı kurursa çatlıyor.', 'We cover it with plastic. If it dries too fast, it cracks.']],
  [['Rötuş', 'Trimming'], ['Deri gibi sertleşti. Ters çevirip dibini inceltiyoruz, altına “raf” yazıyoruz.', 'It’s as firm as leather now. We turn it over, thin the base and write “raf” underneath.']],
  [['Kuruyor', 'Drying'], ['Rengi açıldı. En kolay bugün kırılıyor, atölyede kimse arkasına bakmadan yürümüyor.', 'It has gone pale. This is when it breaks most easily, so we all walk carefully today.']],
  [['İlk pişirim', 'First firing'], ['900 derecede on saat yanıyor.', 'Ten hours at 900 degrees.']],
  [['Soğuyor', 'Cooling'], ['Turuncu çıktı. Kapağı soğumadan açmıyoruz, beklemesi zor oluyor.', 'It comes out orange. We don’t open the door until it’s cool, and the waiting is hard.']],
  [['Sır', 'Glazing'], ['Nazlı sıra daldırıp çıkarıyor. Şu an tebeşir gibi, mavi olacağı belli olmuyor.', 'Nazlı dips it in the glaze. It looks like chalk now, you’d never guess it’s going to be blue.']],
  [['Son pişirim', 'Last firing'], ['1.200 derece. Bütün gece yanıyor, iki saatte bir kalkıp bakıyoruz.', '1,200 degrees, all night. We get up every two hours to check on it.']],
  [['Fırını açıyoruz', 'Opening the kiln'], ['Mavi çıktı. On parçadan biri bugün çatlak ya da yamuk çıkıyor.', 'It came out blue. About one piece in ten comes out cracked or crooked.']]
];
const SOFRA_TABAK = ['oluklu', 'lahana', 'turkuaz', 'gri'], SOFRA_KASE = ['mermer', 'deniz', 'girdap', ''];
const sofraListe = s => { const { n, tabak, kase, salata } = s.sofra; return [[tabak, n], ...(kase ? [[kase, n]] : []), ...(salata ? [['salata', 1]] : [])]; };
const ACIK = { 1: ['10.00', '19.30'], 2: ['10.00', '19.30'], 3: ['10.00', '19.30'], 4: ['10.00', '19.30'], 5: ['10.00', '19.30'], 6: ['10.00', '19.30'], 0: ['11.00', '18.00'] };

ORI.basla({
  id: 'perakende', brand: 'Raf', sector: ['Mağaza', 'Retail'],
  init: () => ({
    sepet: {}, sepetKusur: [], tur: '', hepsi: false, stok: Object.fromEntries(URUN.map(u => [u.id, [...u.stok]])), sofra: { n: 4, tabak: 'oluklu', kase: 'mermer', salata: false }, gun: 1,
    hediye: false, not: '', teslim: 'kargo', ad: '', ayAd: '', ayTel: '', ayN: 1, no: 2087, ciro: 31250, adetler: 24,
    parti: [{ no: 41, u: 'oluklu', adet: 18, asama: 4, ayir: [['Murat K.', 4]] }, { no: 42, u: 'sise', adet: 12, asama: 3, ayir: [['Elif T.', 2]] }, { no: 43, u: 'nar', adet: 10, asama: 1, ayir: [] }, { no: 44, u: 'lahana', adet: 16, asama: 0, ayir: [] }],
    // iz: kırmızı kalemle çizilen halkanın yeri [sol, üst, en, boy] yüzde
    kusur: [{ no: 1, u: 'toprak', p: 800, not: ['Boynu hafif yatık, rafta fark ediliyor.', 'The neck leans a little. You do notice it on a shelf.'], iz: [31, -6, 38, 25], don: 3 }, { no: 2, u: 'kupa', p: 250, not: ['Kulpunda saç teli kadar çatlak var. Kahve koymayın, kalemlik olur.', 'Hairline crack in the handle. Good for pencils, not for coffee.'], iz: [72, 14, 32, 34] }, { no: 3, u: 'oluklu', p: 400, not: ['Sırı sağ altta toplanmış, parmakla hissediliyor.', 'The glaze pooled at the bottom right. You can feel it with a finger.'], iz: [62, 62, 34, 30] }, { no: 4, u: 'mini', p: 200, not: ['Dibi düz basmıyordu, altına keçe yapıştırdık.', 'The base didn’t sit flat, so we glued felt under it.'], iz: [4, 78, 92, 28], don: -2 }, { no: 5, u: 'sari', p: 450, not: ['Ağzında iki iğne deliği var, su sızdırmıyor.', 'Two pinholes on the rim. It doesn’t leak.'], iz: [54, -7, 30, 30] }],
    siparis: [{ no: 2086, ad: 'Bora Ç.', urun: { matara: 1, mini: 2 }, tutar: 2200, adim: 0, not: ['Annem 60 oldu, kutuya sığarsa bir de mum koyun :)', 'My mum’s turning 60. Pop a candle in if it fits :)'] }, { no: 2085, ad: 'Anna R.', urun: { cizgili: 1 }, tutar: 1500, adim: 0, gel: true }, { no: 2084, ad: 'Gizem U.', urun: { turkuaz: 4 }, tutar: 2600, adim: 1 }, { no: 2083, ad: ['Karaköy, kasadan', 'Karaköy, at the till'], urun: { dokulu: 1 }, tutar: 1350, adim: 2, kasa: true }]
  }),

  yer: { tel: '0212 000 00 00', adres: ['Mumhane Caddesi 38, Karaköy', '38 Mumhane Caddesi, Karaköy'], harita: 'Mumhane Caddesi 38, Karaköy, İstanbul', saat: ACIK },
  mesaj: {
    asil: ['shelf', ['Raf', 'Shelf'], false, 'sepet'],
    merhaba: ['Merhaba, Raf. Stok, kargo, özel sipariş, ne sormak isterseniz yazın. Dükkânda müşteri varsa biraz geç bakıyoruz.', 'Hi, this is Raf. Ask about stock, delivery or custom orders. If there are customers in the shop, we take a little longer.'],
    sorular: [['Oluklu tabaktan altı tane var mı?', 'Do you have six ribbed plates?'], ['Yurt dışına yolluyor musunuz?', 'Do you ship abroad?'], ['Bardağın altına isim yazılıyor mu?', 'Can you write a name under a mug?']],
    cevaplar: [['Var, ayırıyoruz. Ne zaman uğrarsınız?', 'We have it and we’ll put it aside. When can you drop by?'], ['Yolluyoruz, kutunun ağırlığına bakıp yazalım.', 'We do. Let us weigh the box and get back to you.'], ['Kusura bakmayın, yenisini yarın yolluyoruz.', 'So sorry. We’ll send a new one tomorrow.']],
    is: {
      ad: ['Toplu siparişe yaz', 'Add as a bulk order'], oldu: ['Toplu siparişlerde', 'In bulk orders'],
      yap(s, y) { s.siparis.unshift({ no: s.no++, ad: y.ad, toplu: y.form[1][1], urun: {}, tutar: 0, adim: 0, yeni: true }); return { toast: L(`${isim(y.ad)} siparişlere eklendi`, `${isim(y.ad)} added to orders`) }; }
    },
    gelen: () => [
      { no: 'r1', ad: 'Ozan K.', saat: '10.05', m: [], form: [[['Telefon', 'Phone'], '0535 000 00 00'], [['Ne lazım', 'What for'], ['Moda’da kahve dükkânı açıyoruz, kırk fincan lazım. Altı haftaya yetişir mi?', 'We’re opening a coffee shop in Moda and need forty cups. Could you do it in six weeks?']], [['Ne zaman arayalım', 'When to call'], ['Öğleden sonra', 'In the afternoon']]] },
      { no: 'r2', ad: 'Elif T.', saat: '09.41', m: [{ t: ['Uzun vazodan iki tane ayırmıştım, kırmızı kutuya koyabilir misiniz?', 'I put two tall vases aside. Could you use a red box?'], saat: '09.41' }] },
      { no: 'r3', ad: 'Derya S.', saat: '18.12', okundu: true, m: [{ t: ['Kutu geldi ama tabağın biri kırık çıktı. Fotoğrafını atıyorum.', 'The box arrived, but one plate is broken. Sending you a photo.'], saat: '17.50' }, { b: 1, t: ['Kusura bakmayın, yenisini yarın yolluyoruz. Kırığı geri göndermeyin, atın gitsin.', 'So sorry. We’ll send a new one tomorrow. No need to return the broken one, just bin it.'], saat: '18.12' }] }
    ]
  },
  geriara: {
    alan: [['ad', ['Adınız', 'Your name'], 'Selin A.'], ['tel', ['Telefonunuz', 'Your phone'], '0532 000 00 00', 'tel', ['Telefon', 'Phone']], ['ne', ['Ne lazım?', 'What do you need?'], ['Düğünde davetlilere vermek için seksen küçük vazo.', 'Eighty small vases to give to our wedding guests.'], 'uzun', ['Ne lazım', 'What for']], ['zaman', ['Ne zaman arayalım?', 'When should we call?'], ['Öğleden sonra', 'In the afternoon'], 'text', ['Ne zaman arayalım', 'When to call']]],
    dugme: ['Beni arayın', 'Call me'], acik: ['Dükkân boşalınca arıyoruz, en geç bir saat.', 'We’ll call when the shop is quiet, within the hour.'], kapali: ['Dükkân kapalı, sabah açınca arıyoruz.', 'The shop is closed. We’ll call when we open in the morning.']
  },
  sorular: [
    [['Yolda kırılırsa ne oluyor?', 'What if it breaks on the way?'], ['Kırığın fotoğrafını WhatsApp’tan atıyorsunuz, yenisini ertesi gün yolluyoruz. Kırık parçayı geri istemiyoruz.', 'Send us a photo on WhatsApp and we’ll ship a new one the next day. You don’t have to return the broken piece.']],
    [['Bulaşık makinesine girer mi?', 'Can I put it in the dishwasher?'], ['Giriyor. Bir tek toprak vazoyu elde yıkayın, onun dışında sır yok.', 'Yes. The bare clay vase is the only one to wash by hand, because the outside isn’t glazed.']],
    [['Mikrodalgada ısıtabilir miyim?', 'Is it microwave safe?'], ['Isıtabilirsiniz. Dolaptan çıkan tabağı hemen sıcak fırına koymayın ama, çatlıyor.', 'Yes. Just don’t move a plate straight from the fridge to a hot oven, or it will crack.']],
    [['Rengi fotoğraftakiyle aynı mı?', 'Will the colour match the photo?'], ['Yakın çıkıyor, aynısı olmuyor. En çok deniz kâse ile akıtma sürahi değişiyor. İsterseniz paketlemeden önce sizinkinin fotoğrafını atıyoruz.', 'It will be close, never the same. The sea bowl and the drip-glaze jug vary the most. If you like, we’ll send you a photo of yours before we pack it.']],
    [['Beğenmezsem geri alıyor musunuz?', 'Can I return it?'], ['14 gün içinde alıyoruz, kargosunu biz ödüyoruz. İsim yazdıklarımızı geri alamıyoruz.', 'Yes, within 14 days, and we pay the postage. We can’t take back pieces with a name on them.']],
    [['Altına isim yazıyor musunuz?', 'Can you write a name on it?'], ['Yazıyoruz, ek ücreti yok. Çamur yaşken yazmak gerektiği için yeni parça yapıyoruz, dokuz gün sürüyor.', 'Yes, at no extra cost. It has to be written while the clay is wet, so we make a new piece for you. That takes nine days.']],
    [['Atölyeyi gezebilir miyiz?', 'Can we visit the workshop?'], ['Kütahya’dan geçerken uğrayın, bir gün önceden yazmanız yeter. Fırın açtığımız güne denk gelirseniz ilk siz görürsünüz.', 'Drop in if you’re passing through Kütahya, just message us a day ahead. If you catch a day when we open the kiln, you’ll be the first to see it.']]
  ],

  site: () => `
    ${yer.serit(`<span class="rf-esik">${L(`${money(ESIK)} üzeri kargo bizden`, `Free delivery over ${money(ESIK)}`)}</span>`)}
    <header class="rf-ust"><a href="#home" data-go="home" class="rf-logo">raf</a>${menu([go('shelf', L('Raftakiler', 'On the shelf')), go('set-a-table', L('Sofra kurun', 'Set a table')), go('kiln', L('Fırında ne var', 'In the kiln')), go('workshop', L('Atölye', 'Workshop')), go('shops', L('Dükkânlar', 'Shops')), go('faq', L('Sorular', 'Questions'))], go('shelf', L('Rafa bakın', 'See the shelf'), 'rf-dugme'), `${yer.ara('rf-tel')}<br>${L('Hafta içi 19.30’a kadar', 'Until 19:30 on weekdays')}`)}${part('sepetDugme')}${menuBtn()}</header>
    <main>
    <section class="rf-giris" id="home"><div class="rf-soz"><h1>${words(L('Karaköy’de\nel yapımı seramik', 'Handmade ceramics\nin Karaköy'))}</h1><p>${L(`Tabaktan vazoya hepsini Kütahya’daki atölyemizde iki kişi yapıyoruz. Son fırını ${sonFirin()} açtık, yeni gelenler rafta.`, `Two of us make everything, from plates to vases, in our workshop in Kütahya. We opened the last kiln ${sonFirin()} and the new pieces are on the shelf.`)}</p><div class="y-dugmeler">${go('shelf', L('Rafa bakın', 'See the shelf'), 'rf-dugme')}${yer.yaz('rf-dugme cizgi')}</div></div>
      <div class="rf-duvar ust"><figure class="rf-cerceve">${img('perakende/sila', L('Sıla dükkânda, elinde kırmızı etiket makinesi', 'Sıla in the shop, holding a red price gun'), '', true)}<figcaption>${L('Sıla, dükkânda', 'Sıla, in the shop')}</figcaption></figure>${['sise', 'dokulu', 'matara'].map(rafta).join('')}</div>
      <div class="rf-kay"><div class="rf-duvar">${['renkli', 'kupa', 'toprak', 'cizgili', 'sari', 'nar', 'surahi', 'mini'].map(rafta).join('')}</div></div></section>

    <section class="rf-raftakiler" id="shelf"><div class="kap"><div class="rf-bas"><h2 data-gel>${L('Raftakiler', 'On the shelf')}</h2><p>${L('Elde yaptığımız için sizinki fotoğraftakinden biraz farklı çıkar.', 'We make everything by hand, so yours will look a little different from the photo.')}</p></div>${part('liste')}</div></section>

    <section class="rf-sofra" id="set-a-table"><div class="kap">${part('sofra')}</div></section>

    <section class="rf-kusurlu" id="seconds"><div class="kap"><div class="rf-bas"><h2 data-gel>${L('Kusurlular rafı', 'The seconds shelf')}</h2><p>${L('Fırından yamuk ya da lekeli çıkanları burada ucuza veriyoruz. Her birinden bir tane var.', 'Pieces that came out crooked or blotchy, for less. There’s one of each.')}</p></div>${part('kusur')}</div></section>

    <section class="rf-firin" id="kiln"><div class="kap">${part('gun', 'div', 'rf-dokuz')}${part('parti', 'div', 'rf-partiler')}</div></section>

    <section class="rf-atolye" id="workshop"><div class="kap"><div class="rf-yazi"><h2 data-gel>${L('Atölyede iki kişiyiz', 'There are two of us in the workshop')}</h2><p>${L('2016’da Kütahya’da eski bir marangoz dükkânı tuttuk, ilk kış talaş süpürmekle geçti. Fırını ikinci el aldık. İçine altmış parça sığıyor, haftada bir yakıyoruz.', 'In 2016 we rented an old carpenter’s shop in Kütahya and spent the first winter sweeping up sawdust. The kiln is second-hand. It holds sixty pieces, and we fire it once a week.')}</p><p>${L('Dükkândaki sandıklar da oradan kaldı, beyaza boyadık.', 'The crates in the shop came from there too. We painted them white.')}</p></div>
      <figure class="rf-genis" data-gel="perde">${img('perakende/carklar', L('Nazlı ve Sıla yan yana çarkta', 'Nazlı and Sıla side by side at the wheels'))}</figure>
      <figure class="rf-kisi" data-gel>${img('perakende/sila-cark', L('Sıla çarkın başında, önünde yeni çektiği bir kâse', 'Sıla at the wheel with a freshly thrown bowl'))}<figcaption><b>${isim('Sıla')}</b>${L('Çarkta. Ayın iki haftası Karaköy’de dükkânda duruyor, o zaman çark boş kalıyor.', 'On the wheel. Spends two weeks a month in the Karaköy shop, and the wheel sits idle.')}</figcaption></figure>
      <figure class="rf-kisi" data-gel style="--i:1">${img('perakende/nazli', L('Nazlı turuncu tilkili kupasını tutuyor', 'Nazlı holding an orange fox mug'))}<figcaption><b>${isim('Nazlı')}</b>${L('Sırlara bakıyor. Tilkili kupayı kendine yaptı, satmıyor. Çok soruyorlar.', 'In charge of the glazes. The fox mug is Nazlı’s own and it’s not for sale. People keep asking.')}</figcaption></figure></div></section>

    <section class="rf-kafe"><div class="kap"><figure data-gel="perde">${img('perakende/otlu', L('Üzerine ot dalları basılmış sarı bir tabak', 'A yellow plate with grasses pressed into it'))}</figure><div><h2 data-gel>${L('Kafe ve lokantalara', 'For cafés and restaurants')}</h2><p>${L('En az 24 parça yapıyoruz, yaklaşık beş hafta sürüyor. Önce bir örnek yolluyoruz, beğenirseniz başlıyoruz.', 'The minimum is 24 pieces and it takes about five weeks. We send you a sample first, and start once you’re happy with it.')}</p><p>${L('Fotoğraftaki tabak Urla’da bir lokantanın. Otları kendi bahçelerinden topladılar, çamura bastık.', 'The plate in the photo is for a restaurant in Urla. They picked the grasses in their own garden and we pressed them into the clay.')}</p>${yer.yaz('rf-dugme', L('Ne lazım, yazın', 'Tell us what you need'), L('Merhaba, mekânımız için tabak yaptırmak istiyoruz.', 'Hi, we’d like some plates made for our place.'))}</div></div></section>

    <section class="rf-yorum"><div class="kap"><h2 data-gel>${L('Kutuyu açanlar', 'From people who opened the box')}</h2><ul>${[[L('Kutuyu açmak yarım saat sürdü, her yer gazete kâğıdı. Kırık yok.', 'It took me half an hour to unpack. Newspaper everywhere, nothing broken.'), L('Gizem, Ankara', 'Gizem, Ankara'), 'turkuaz'], [L('Kupa beklediğimden ağır. İlk hafta söylendim, şimdi öbürleri oyuncak gibi geliyor.', 'The mug is heavier than I expected. I grumbled for a week. Now my other mugs feel like toys.'), L('Bora, İzmir', 'Bora, İzmir'), 'kupa'], [L('Altı tabağın ikisi başka ton geldi. Yazdım, el işi böyle dediler. Neyse, alıştım.', 'Two of the six plates came in a different shade. I wrote to them and they said that’s handmade for you. Fine, I’m used to it.'), L('Derya, Bursa', 'Derya, Bursa'), 'gri']].map(([t, k, u], i) => `<li data-gel style="--i:${i}"><p>${t}</p><b>${k}</b>${kes(u)}</li>`).join('')}</ul></div></section>

    <section class="rf-dukkan" id="shops"><div class="kap"><h2 data-gel>${L('Dükkânlarımız', 'Our shops')}</h2><article><figure data-gel="perde">${img('perakende/dukkan', L('Sıla dükkânda sarı gömlekli bir müşteriye tabak satıyor', 'Sıla selling a plate to a customer in a yellow shirt'))}</figure><h3>${isim('Karaköy')}</h3><p>${L('Mumhane Caddesi 38. Raftakilerin çoğu burada. Uçağa binecekseniz söyleyin, valize göre sarıyoruz.', '38 Mumhane Caddesi. Most of what you see here is in the shop. If you’re flying, tell us and we’ll wrap it for a suitcase.')}</p><p class="rf-durum">${yer.acik()}</p></article>
      <article><figure data-gel="perde" style="--i:1">${img('perakende/raf', L('Beyaz rafta su yeşili kâseler ve beyaz fincanlar', 'Mint bowls and white cups on a white shelf'))}</figure><h3>${isim('Alaçatı')}</h3><p>${L('Kemalpaşa Caddesi 12. Kışın yalnız cumartesi ve pazar açığız, haziranda her güne dönüyoruz. Araba girmiyor, otoparktan üç dakika yürüyorsunuz.', '12 Kemalpaşa Caddesi. Saturdays and Sundays only in winter, every day from June. No cars allowed, it’s a three-minute walk from the car park.')}</p></article></div></section>

    <section class="rf-soru kap" id="faq"><div><h2 data-gel>${L('En çok sorulanlar', 'What people ask most')}</h2>${img('perakende/cekim', L('Bir telefon, sarı örtünün üstündeki turkuaz tabağın fotoğrafını çekiyor', 'A phone taking a photo of a turquoise plate on a yellow cloth'))}</div>${part('sorular')}</section>

    ${yer.bolum({ id: 'contact', baslik: L('Karaköy’de, Mumhane Caddesi’nde', 'On Mumhane Caddesi in Karaköy'), yazi: L('38 numara. Tabelası küçük, vitrindeki lahana tabaklardan tanırsınız.', 'Number 38. The sign is small, look for the cabbage-leaf plates in the window.'), yollar: [['T', L('<b>Tramvay:</b> Karaköy durağından yürüyerek 5 dakika', '<b>Tram:</b> five minutes on foot from the Karaköy stop')], ['V', L('<b>Vapur:</b> Karaköy iskelesinden 6 dakika', '<b>Ferry:</b> six minutes from Karaköy pier')], ['P', L('<b>Araba:</b> Sokakta yer yok, Karaköy katlı otoparkına bırakın', '<b>Car:</b> no parking on the street, use the Karaköy multi-storey')]], dugme: ['rf-dugme', 'rf-dugme cizgi'], form: [L('Sizi arayalım', 'We’ll call you'), L('Toplu alım, nikâh şekeri, mekânınıza tabak. Telefonda konuşmak kolay oluyor.', 'Bulk orders, wedding gifts, plates for your place. It’s easier on the phone.')], foto: `<figure class="rf-uzan">${img('perakende/uzan', L('Sıla rafa sarı bir kupa koyuyor', 'Sıla putting a yellow mug on the shelf'))}</figure>` })}
    </main>
    <div class="rf-kumas" aria-hidden="true"></div>
    ${yer.alt(L('Kütahya’da yapıyoruz, Karaköy ve Alaçatı’da satıyoruz. Üçgenli kumaş önlüğümüzden, hediye paketini de onunla sarıyoruz.', 'Made in Kütahya, sold in Karaköy and Alaçatı. The triangles come from our aprons, and we wrap gifts in the same cloth.'), [[L('İletişim', 'Contact'), [yer.ara(), yer.yaz(), yer.yol()]], [L('Raf', 'Shelf'), [...TUR.map(([id, tr, en]) => btn('turGit', id, L(tr, en))), go('seconds', L('Kusurlular', 'Seconds'))]], [L('Alışveriş', 'Shopping'), [go('faq', L('Kargo ve iade', 'Delivery and returns')), L('2 iş gününde kargoda', 'Ships within 2 working days'), L(`${COK} parçadan sonra %10 indirim`, `10% off from ${COK} pieces`), '<bdi dir="ltr">@rafseramik</bdi>']]])}`,

  parts: {
    sepetDugme: s => btn('sepetAc', '', `${icon('sepet')}<span>${L('Sepet', 'Basket')}</span> <b>${adet(s)}</b>`, 'rf-sepet'),
    // Beyaz sandıklar: her göz bir ürün, etiketi göz kenarında
    liste: s => {
      const l = URUN.filter(u => !s.tur || u.tur === s.tur), kisa = !s.tur && !s.hepsi, g = kisa ? l.slice(0, 12) : l, p = s.parti.find(x => x.u === 'sise');
      return `<div class="rf-turler" role="group" aria-label="${L('Tür', 'Type')}">${[['', L('Hepsi', 'All')], ...TUR.map(([id, tr, en]) => [id, L(tr, en)])].map(([id, n]) => btn('tur', id, `${n} <small>${id ? URUN.filter(u => u.tur === id).length : URUN.length}</small>`, '', `aria-pressed="${s.tur === id}"`)).join('')}</div>
      <ul class="rf-sandik">${g.map(u => { const k = kalan(s, u.id), f = s.parti.find(x => x.u === u.id); return `<li class="${k ? '' : 'yok'}">${btn('ac', u.id, kes(u.id, '', uAd(u)), 'rf-goz', `style="--b:${Math.round(35 + u.cm * 1.75)}%" aria-label="${uAd(u)}, ${money(u.p)}"`)}<div class="rf-kenar"><p><b>${uAd(u)}</b><small>${!k ? (f ? L(`Bitti, yenisi ${gunu(f)} günü`, `Sold out, more on ${gunu(f)}`) : L('Bitti', 'Sold out')) : k < 4 ? L(`${k} tane kaldı`, `${k} left`) : olcu(u)}</small></p><span class="rf-fiyat">${money(u.p)}</span>${k ? btn('ekle', u.id, '+', 'rf-arti', `aria-label="${uAd(u)}: ${L('sepete ekle', 'add to basket')}" ${sepette(s, u.id) >= k ? 'disabled' : ''}`) : btn('ayirtAc', u.id, L('Ayırt', 'Reserve'), 'rf-ayir')}</div></li>`; }).join('')}
        ${s.tur || kisa ? '' : `<li class="rf-bosgoz"><p>${p ? L(`Burası ${gunu(p)} gününe kadar boş, uzun vazoların yeri.`, `Empty until ${gunu(p)}. The tall vases go here.`) : L('Buraya yeni fırından çıkanlar gelecek.', 'Saved for whatever comes out of the next kiln.')}</p>${go('kiln', L('Fırında ne var', 'What’s in the kiln'))}</li><li class="rf-bosgoz"><p>${L('Aradığınız renk yoksa yazın. Depoda duranlar oluyor.', 'Can’t see the colour you want? Ask us, there’s often more in the back.')}</p>${yer.yaz('', L('WhatsApp’tan sorun', 'Ask on WhatsApp'))}</li>`}</ul>
      ${kisa ? btn('hepsiniAc', '', L(`Kalan ${l.length - 12} parçayı da göster`, `Show the other ${l.length - 12}`), 'rf-dugme cizgi rf-devam') : ''}`;
    },
    // Masa: yukarıdan bakılan gerçek tabaklar, kişi sayısına göre dizilir
    sofra: s => {
      const { n, tabak, kase, salata } = s.sofra, k = n / 2, l = sofraListe(s), adetTop = l.reduce((t, x) => t + x[1], 0), mal = l.reduce((t, [id, x]) => t + ur(id).p * x, 0), ind = adetTop >= COK ? mal * .1 : 0;
      const eksik = l.map(([id, x]) => [id, x - Math.max(0, kalan(s, id) - sepette(s, id))]).filter(x => x[1] > 0);
      const kisi = (i, ust) => `<div class="rf-kisilik ${ust ? 'ust' : ''}" style="--x:${(i + .5) / k * 100}%">${kes('catal', 'catal')}${kes(tabak, 'tabak')}${kase ? kes(kase, 'kase') : ''}${kes('bicak', 'bicak')}</div>`;
      const sec = (alan, id, ad, resim) => btn('sofra', `${alan},${id}`, `${resim}<span>${ad}</span>`, '', `aria-pressed="${s.sofra[alan] === id}"`);
      return `<div class="rf-sbas"><h2>${L('Sofrayı kurun', 'Set your table')}</h2><p>${L('Hangi tabak hangi kâseyle durur, almadan bakın.', 'See which plate goes with which bowl before you buy.')}</p></div>
        <div class="rf-masa n${n}" role="img" aria-label="${L(`${n} kişilik masa: ${uAd(ur(tabak)).toLocaleLowerCase('tr')}${kase ? `, ${uAd(ur(kase)).toLocaleLowerCase('tr')}` : ''}`, `Table for ${n}: ${uAd(ur(tabak)).toLowerCase()}${kase ? `, ${uAd(ur(kase)).toLowerCase()}` : ''}`)}">${[true, false].map(u => Array.from({ length: k }, (_, i) => kisi(i, u)).join('')).join('')}${salata ? kes('salata', 'salata') : ''}</div>
        <div class="rf-ayar"><div class="rf-kac" role="group" aria-label="${L('Kaç kişi', 'How many people')}"><b>${L('Kaç kişisiniz?', 'How many of you?')}</b>${[2, 4, 6, 8].map(x => btn('sofra', `n,${x}`, x, '', `aria-pressed="${n === x}"`)).join('')}</div>
          <div class="rf-secim" role="group" aria-label="${L('Tabak', 'Plate')}"><b>${L('Tabak', 'Plate')}</b>${SOFRA_TABAK.map(id => sec('tabak', id, money(ur(id).p), kes(id, '', uAd(ur(id))))).join('')}</div>
          <div class="rf-secim" role="group" aria-label="${L('Kâse', 'Bowl')}"><b>${L('Kâse', 'Bowl')}</b>${SOFRA_KASE.map(id => (id ? sec('kase', id, money(ur(id).p), kes(id, '', uAd(ur(id)))) : sec('kase', '', L('Kâsesiz', 'No bowl'), '<i></i>'))).join('')}</div>
          ${btn('sofra', 'salata,', `<i>${salata ? icon('onay') : ''}</i>${L(`Ortaya salata kâsesi, ${money(950)}`, `Salad bowl in the middle, ${money(950)}`)}`, 'rf-tik', `role="checkbox" aria-checked="${salata}"`)}
          <p class="rf-tutar"><b>${money(mal - ind)}</b><span>${L(`${adetTop} parça`, `${adetTop} pieces`)}${ind ? L(`, %10 indirim düştü`, `, 10% already off`) : adetTop >= COK - 4 ? L(`. ${COK} parçada %10 düşüyoruz`, `. 10% off from ${COK} pieces`) : ''}</span></p>
          ${eksik.map(([id, x]) => { const f = s.parti.find(z => z.u === id); return `<p class="rf-eksik">${L(`${uAd(ur(id))} ${x} tane eksik. ${f ? `${gunu(f)} günü fırından çıkanlardan ayırıyoruz.` : 'Dokuz günde yapıp yolluyoruz.'}`, `We’re ${x} short on the ${uAd(ur(id)).toLowerCase()}. ${f ? `We’ll set them aside from the kiln on ${gunu(f)}.` : 'We’ll make them in nine days and send them on.'}`)}</p>`; }).join('')}
          ${btn('sofraEkle', '', L('Hepsini sepete koyun', 'Put it all in the basket'), 'rf-dugme')}</div>`;
    },
    kusur: s => `<ul class="rf-kus">${s.kusur.map(k => { const u = ur(k.u), v = s.sepetKusur.includes(k.no); return `<li class="${k.satildi ? 'satildi' : ''}"><div class="rf-parca" style="--c:${u.cm};--don:${k.don || 0}deg"><span>${kes(u.id, '', uAd(u))}<i style="left:${k.iz[0]}%;top:${k.iz[1]}%;width:${k.iz[2]}%;height:${k.iz[3]}%"></i></span></div><div class="rf-kart"><p>${L(...k.not)}</p><b>${money(k.p)} <del>${money(u.p)}</del></b>${k.satildi ? `<em>${L('Satıldı', 'Sold')}</em>` : btn('kusurAl', k.no, v ? L('Sepette', 'In your basket') : L('Bunu alayım', 'I’ll take it'), 'rf-bag', v ? 'disabled' : '')}</div></li>`; }).join('')}</ul>`,
    // Bir vazonun dokuz günü: birinci ve üçüncü gün atölyeden video, ötekilerde vazonun çamur, bisküvi ve sır hali
    gun: s => { const [ad, t] = GUN[s.gun - 1]; return `<div class="rf-ocak g${s.gun}">${loop('perakende/cark', 'cark')}${loop('perakende/oyma', 'oyma')}<div>${kes('sise', '', L(`Uzun vazo, ${s.gun}. gün`, `The tall vase on day ${s.gun}`))}</div></div><div class="rf-anlat"><h2>${L('Bir vazo dokuz günde çıkıyor', 'A vase takes nine days')}</h2><input type="range" min="1" max="9" step="1" value="${s.gun}" data-bind="gun" style="--v:${(s.gun - 1) / 8}" aria-label="${L('Gün', 'Day')}" aria-valuetext="${L(`${s.gun}. gün, ${ad[0]}`, `Day ${s.gun}, ${ad[1]}`)}"><div class="rf-metin"><b>${s.gun}</b><div><h3>${L(...ad)}</h3><p>${L(...t)}</p></div></div></div>`; },
    parti: s => `<h2>${L('Şu an atölyede', 'In the workshop now')}</h2><ul>${s.parti.map(p => { const u = ur(p.u), bos = p.adet - ayrilan(p); return `<li><div class="rf-kucuk hal-${p.asama}">${kes(u.id, '', '')}</div><div><h3>${p.adet} ${L(uAd(u).toLocaleLowerCase('tr'), `× ${uAd(u).toLowerCase()}`)}</h3><p>${L(...ASAMA[p.asama][1])}. ${L(`${gunu(p)} günü rafta.`, `On the shelf on ${gunu(p)}.`)}${ayrilan(p) ? ` ${L(`${ayrilan(p)}\u00a0tanesi ayrıldı.`, `${ayrilan(p)}\u00a0already reserved.`)}` : ''}</p><ol aria-hidden="true">${ASAMA.map((_, i) => `<li class="${i <= p.asama ? 'var' : ''}"></li>`).join('')}</ol></div>${bos > 0 ? btn('ayirtAc', u.id, p.ben ? L('Bir tane daha', 'One more') : L('Bana da ayırın', 'Save me one'), 'rf-dugme acik') : `<span>${L('Hepsi ayrıldı', 'All reserved')}</span>`}</li>`; }).join('')}</ul><p class="rf-dip">${L('Ayırtmak ücretsiz. Fırından çıkınca fotoğrafını atıyoruz, beğenmezseniz almıyorsunuz.', 'Reserving is free. We’ll send you a photo when it’s out of the kiln, and you don’t have to buy it.')}</p>`
  },

  layers: {
    urun: (s, k) => {
      const u = ur(k.id), n = kalan(s, u.id), f = s.parti.find(x => x.u === u.id), var_ = s.stok[u.id][1];
      return { type: 'pencere', label: uAd(u), html: `<div class="rf-detay"><figure>${img(`perakende/${u.foto}`, uAd(u))}</figure><div><h2>${uAd(u)}</h2><p class="rf-fiyat">${money(u.p)}</p><p>${L(u.trD, u.enD)}</p>
        <dl><div><dt>${L('Ölçü', 'Size')}</dt><dd>${olcu(u)}</dd></div><div><dt>${L('Yıkama', 'Washing')}</dt><dd>${u.elde ? L('Elde yıkayın', 'By hand') : L('Bulaşık makinesine girer', 'Dishwasher safe')}</dd></div><div><dt>${L('Karaköy dükkânı', 'Karaköy shop')}</dt><dd>${var_ ? L(`${var_} tane var`, `${var_} in the shop`) : L('Yok, Kütahya’dan gelir', 'None, comes from Kütahya')}</dd></div>${f ? `<div><dt>${L('Yeni parti', 'Next batch')}</dt><dd>${virgullu([L(...ASAMA[f.asama][1]), gunu(f)])}</dd></div>` : ''}</dl>
        ${n ? btn('ekle', u.id, sepette(s, u.id) >= n ? L('Kalanların hepsi sepetinizde', 'You have the last ones in your basket') : L('Sepete ekle', 'Add to basket'), 'rf-dugme genis', sepette(s, u.id) >= n ? 'disabled' : '') : btn('ayirtAc', u.id, L('Yeni partiden ayırtın', 'Reserve from the next batch'), 'rf-dugme genis')}
        <div class="rf-yanina">${URUN.filter(x => x.id !== u.id && x.tur !== u.tur && kalan(s, x.id)).slice(0, 4).map(x => btn('ac', x.id, kes(x.id, '', uAd(x)), '', `style="--c:${x.cm}"`)).join('')}</div></div></div>` };
    },
    ayirt: (s, k) => {
      const u = ur(k.id), p = s.parti.find(x => x.u === u.id);
      return { type: 'pencere rf-dar', label: L('Ayırtın', 'Reserve'), html: `<form class="rf-ayirt" data-submit="ayirt"><div class="rf-kucuk hal-${p ? p.asama : 0}">${kes(u.id)}</div><h2>${uAd(u)}</h2><p>${p ? L(`${ASAMA[p.asama][1][0]}, ${gunu(p)} günü rafta olur.`, `${ASAMA[p.asama][1][1]}. On the shelf on ${gunu(p)}.`) : L('Yarın çarka koyuyoruz, on gün sonra rafta olur.', 'We’ll start tomorrow. It’ll be on the shelf in ten days.')}</p>
        <div class="adet">${btn('ayN', -1, '−', '', `aria-label="${L('Azalt', 'Fewer')}" ${s.ayN < 2 ? 'disabled' : ''}`)}<output>${s.ayN}</output>${btn('ayN', 1, '+', '', `aria-label="${L('Artır', 'More')}" ${s.ayN >= 8 ? 'disabled' : ''}`)}</div>
        <label>${L('Adınız', 'Your name')}<input name="ad" autocomplete="name" placeholder="${isim('Selin A.')}"></label><label>${L('Telefonunuz', 'Your phone')}<input name="tel" type="tel" autocomplete="tel" placeholder="0532 000 00 00"></label>
        <button class="rf-dugme genis">${L('Ayırın', 'Reserve')}</button><p class="rf-demo">${L('Örnek sitedir, kimse aramaz.', 'Sample site, nobody will call.')}</p></form>` };
    },
    sepet: s => {
      const h = hesap(s), p = parca(s), b = bekleyen(s), var_ = adet(s), adi = `<label class="rf-kim">${L('Adınız', 'Your name')}<input type="text" data-bind="ad" value="${esc(s.ad)}" placeholder="${L('Zeynep A.', 'Emma W.')}" autocomplete="name"></label>`;
      return { type: 'cekmece', label: L('Sepet', 'Basket'), html: `<h2>${L('Sepetiniz', 'Your basket')}</h2>${var_ || b.length ? `
      <ul class="rf-satir">${kalemler(s).map(([id, n]) => { const u = ur(id); return `<li>${kes(id)}<div><b>${uAd(u)}</b><span class="adet">${btn('azalt', id, '−', '', `aria-label="${uAd(u)}: ${L('azalt', 'fewer')}"`)}<output>${n}</output>${btn('ekle', id, '+', '', `aria-label="${uAd(u)}: ${L('artır', 'more')}" ${n >= kalan(s, id) ? 'disabled' : ''}`)}</span></div><strong>${money(u.p * n)}</strong></li>`; }).join('')}${s.sepetKusur.map(no => { const k = kusur(s, no); return `<li>${kes(k.u)}<div><b>${virgullu([uAd(ur(k.u)), L('kusurlu', 'second')])}</b><small>${L(...k.not)}</small>${btn('kusurBirak', no, L('Geri bırakın', 'Put it back'), 'rf-bag')}</div><strong>${money(k.p)}</strong></li>`; }).join('')}${b.map(([f, a]) => { const u = ur(f.u); return `<li class="bekler"><span class="rf-kucuk hal-${f.asama}">${kes(u.id)}</span><div><b>${a[1]} ${L(uAd(u).toLocaleLowerCase('tr'), `× ${uAd(u).toLowerCase()}`)}</b><small>${L(`${gunu(f)} günü fırından çıkıyor, arkadan yolluyoruz. ${money(u.p * a[1] * (p >= COK ? .9 : 1))} tutuyor, o gün ödersiniz.`, `Out of the kiln on ${gunu(f)}, we’ll send them on. ${money(u.p * a[1] * (p >= COK ? .9 : 1))}, payable then.`)}</small>${btn('ayirBirak', f.no, L('Bunları ayırmayın', 'Don’t reserve these'), 'rf-bag')}</div></li>`; }).join('')}</ul>${var_ ? `
      ${p >= COK - 4 && p < COK ? `<p class="rf-ipucu">${L(`${COK - p} parça daha koyarsanız %10 düşüyoruz.`, `Add ${COK - p} more and you get 10% off.`)}</p>` : ''}
      <div class="rf-paket ${s.hediye ? 'acik' : ''}">${btn('hediye', '', `<i>${s.hediye ? icon('onay') : ''}</i>${L(`Hediye paketi, ${money(HEDIYE)}`, `Gift wrap, ${money(HEDIYE)}`)}`, 'rf-tik', `role="checkbox" aria-checked="${s.hediye}"`)}${s.hediye ? `<div class="rf-kutu"><p>${esc(s.not) || L('Güle güle kullan.<br>Çaya beklerim.', 'Enjoy it.<br>Tea’s on you.')}</p></div><label>${L('Karta ne yazalım?', 'What should the card say?')}<input type="text" maxlength="70" data-bind="kart" value="${esc(s.not)}" placeholder="${L('Güle güle kullan. Çaya beklerim.', 'Enjoy it. Tea’s on you.')}"></label>` : ''}</div>
      <div class="rf-teslim" role="group" aria-label="${L('Teslimat', 'Delivery')}">${btn('teslim', 'kargo', `<b>${L('Kargoyla', 'By courier')}</b><small>${L(`2 iş gününde yolda, ${h.ara >= ESIK ? 'ücretsiz' : money(KARGO)}`, `Ships in 2 working days, ${h.ara >= ESIK ? 'free' : money(KARGO)}`)}</small>`, '', `aria-pressed="${s.teslim === 'kargo'}"`)}${btn('teslim', 'gel', `<b>${L('Karaköy’den alacağım', 'I’ll collect it')}</b><small>${L('Yarın 12.00’den sonra hazır', 'Karaköy shop, tomorrow from 12:00')}</small>`, '', `aria-pressed="${s.teslim === 'gel'}"`)}</div>
      <dl class="rf-toplam"><div><dt>${L('Ara toplam', 'Subtotal')}</dt><dd>${money(h.mal)}</dd></div>${h.ind ? `<div><dt>${L(`${COK} parça indirimi`, `${COK}-piece discount`)}</dt><dd>−${money(h.ind)}</dd></div>` : ''}${h.paket ? `<div><dt>${L('Hediye paketi', 'Gift wrap')}</dt><dd>${money(h.paket)}</dd></div>` : ''}<div><dt>${L('Kargo', 'Delivery')}</dt><dd>${h.kargo ? money(h.kargo) : L('Ücretsiz', 'Free')}</dd></div><div><dt>${L('Toplam', 'Total')}</dt><dd>${money(h.top)}</dd></div></dl>
      ${h.kargo ? `<p class="rf-ipucu">${L(`${money(ESIK - h.ara)} daha alırsanız kargoyu biz ödüyoruz.`, `Spend ${money(ESIK - h.ara)} more and delivery is on us.`)}</p>` : ''}
      ${adi}${btn('ode', '', L('Siparişi verin', 'Place the order'), 'rf-dugme genis')}<p class="rf-demo">${L('Örnek sitedir, ödeme alınmaz.', 'Sample site. No payment is taken.')}</p>` : `${adi}${btn('ayirTamam', '', L('Ayırın', 'Reserve them'), 'rf-dugme genis')}<p class="rf-demo">${L('Şimdi ödeyecek bir şey yok.', 'Nothing to pay now.')}</p>`}`
        : `<p class="rf-bosyazi">${L('Sepetiniz boş.', 'Your basket is empty.')}</p>${go('shelf', L('Rafa bakın', 'See the shelf'), 'rf-dugme genis')}`}` };
    },
    tamam: (s, k) => ({ type: 'cekmece', label: L('Sipariş alındı', 'Order placed'), html: `<div class="rf-tamam"><div class="rf-kutu ${k.hediye ? '' : 'duz'}"><p>${k.hediye ? esc(k.not) || L('Güle güle kullan.<br>Çaya beklerim.', 'Enjoy it.<br>Tea’s on you.') : `raf<br>#${k.sno}`}</p></div><h2>${L('Siparişinizi aldık', 'We’ve got your order')}</h2><p>${k.gel ? L(`Sipariş numaranız ${k.sno}. Yarın 12.00’den sonra Mumhane Caddesi 38’den alabilirsiniz, adınızı söylemeniz yeter.`, `Your order number is ${k.sno}. Collect it from 38 Mumhane Caddesi tomorrow, any time after 12:00. Just tell us your name.`) : L(`Sipariş numaranız ${k.sno}. Gazete kâğıdına sarıp çift kutuya koyuyoruz, 2 iş günü içinde yola çıkıyor. Takip numarasını mesajla atıyoruz.`, `Your order number is ${k.sno}. We wrap everything in newspaper, put it in a double box and ship it within 2 working days. We’ll text you the tracking number.`)}</p>${k.bekler ? `<p>${k.bekler}</p>` : ''}${btn('close', '', L('Rafa dön', 'Back to the shelf'), 'rf-dugme')}</div>` })
  },

  act: {
    turGit(s, id) { s.tur = id; setTimeout(() => document.getElementById('shelf').scrollIntoView(), 0); },
    tur(s, id) { s.tur = id; }, hepsiniAc(s) { s.hepsi = true; },
    ac(s, id) { s.layer = { name: 'urun', id }; }, sepetAc(s) { s.layer = { name: 'sepet' }; },
    ekle(s, id) {
      if (sepette(s, id) >= kalan(s, id)) return;
      s.sepet[id] = sepette(s, id) + 1;
      if (s.layer?.name === 'urun') s.layer = { name: 'sepet' };
      else if (!s.layer) return { toast: L(`${uAd(ur(id))} sepette`, `${uAd(ur(id))} is in your basket`) };
    },
    azalt(s, id) { if (!--s.sepet[id]) delete s.sepet[id]; },
    kusurAl(s, no) { s.sepetKusur.push(+no); return { toast: L('Sepete koyduk, başkası alamaz', 'It’s in your basket, nobody else can take it') }; },
    kusurBirak(s, no) { s.sepetKusur = s.sepetKusur.filter(x => x !== +no); },
    sofra(s, a) { const [alan, v] = a.split(','); s.sofra[alan] = alan === 'n' ? +v : alan === 'salata' ? !s.sofra.salata : v; },
    // Rafta olan sepete girer, eksik kalan fırındaki partiden (yoksa yeni partiden) ayrılır
    sofraEkle(s) {
      const eksik = [];
      sofraListe(s).forEach(([id, n]) => {
        const var_ = Math.min(n, Math.max(0, kalan(s, id) - sepette(s, id)));
        if (var_) s.sepet[id] = sepette(s, id) + var_;
        if (n > var_) { const p = firindan(s, id), a = p.ayir.find(x => x[2]); if (a) a[1] += n - var_; else p.ayir.push([s.ad || ['Zeynep A.', 'Emma W.'], n - var_, true]); eksik.push(uAd(ur(id)).toLocaleLowerCase(ORI_DIL.kod)); }
      });
      s.layer = { name: 'sepet' };
      if (eksik.length) return { toast: L(`Fırından ayırdık: ${virgullu(eksik)}`, `Reserved from the kiln: ${virgullu(eksik)}`), panel: 'firin' };
    },
    ayirBirak(s, no) { const p = s.parti.find(x => x.no === +no); p.ayir = p.ayir.filter(a => !a[2]); },
    ayirTamam(s) { bekleyen(s).forEach(([, a]) => { a[0] = s.ad.trim() || ['Zeynep A.', 'Emma W.']; a[2] = false; }); s.layer = null; return { toast: L('Ayırdık, fırından çıkınca yazıyoruz', 'Reserved. We’ll message you when they’re out'), panel: 'firin' }; },
    gun(s, v) { s.gun = +v; },
    ayirtAc(s, id) { s.ayN = 1; s.layer = { name: 'ayirt', id }; }, ayN(s, d) { s.ayN = Math.min(8, Math.max(1, s.ayN + +d)); },
    ayirt(s, v) { const p = firindan(s, s.layer.id); p.ayir.push([v.ad.trim() || 'Selin A.', s.ayN]); p.ben = true; p.yeni = true; s.layer = null; return { toast: L(`${s.ayN} ${uAd(ur(p.u)).toLocaleLowerCase('tr')} ayrıldı`, `${s.ayN} × ${uAd(ur(p.u)).toLowerCase()} reserved`), panel: 'firin' }; },
    hediye(s) { s.hediye = !s.hediye; }, kart(s, v) { s.not = v; }, teslim(s, v) { s.teslim = v; }, ad(s, v) { s.ad = v; },
    ode(s) {
      const h = hesap(s), urun = { ...s.sepet }, bek = bekleyen(s);
      const bekler = bek.map(([p, a]) => L(`${a[1]} ${uAd(ur(p.u)).toLocaleLowerCase('tr')} ${gunu(p)} günü fırından çıkıyor. Çıkınca fotoğrafını atıyoruz.`, `${uAd(ur(p.u))} × ${a[1]}: out of the kiln on ${gunu(p)}. We’ll send you a photo.`)).join(' ');
      bek.forEach(([, a]) => { a[0] = s.ad.trim() || ['Zeynep A.', 'Emma W.']; a[2] = false; });
      kalemler(s).forEach(([id, n]) => { const d = Math.min(n, s.stok[id][0]); s.stok[id][0] -= d; s.stok[id][1] -= n - d; });
      s.sepetKusur.forEach(no => { kusur(s, no).satildi = true; });
      const o = { no: s.no, ad: s.ad.trim() || ['Zeynep A.', 'Emma W.'], urun, kusurlu: s.sepetKusur.map(no => kusur(s, no).u), tutar: h.top, adim: 0, yeni: true, gel: s.teslim === 'gel', not: s.hediye ? s.not || ['Güle güle kullan. Çaya beklerim.', 'Enjoy it. Tea’s on you.'] : '' };
      s.siparis.unshift(o); s.ciro += h.top; s.adetler++;
      s.layer = { name: 'tamam', sno: s.no++, gel: o.gel, hediye: s.hediye, not: s.not, bekler };
      s.sepet = {}; s.sepetKusur = []; s.hediye = false; s.not = '';
      return { toast: L('Siparişiniz dükkâna düştü', 'Your order has reached the shop'), panel: 'siparis' };
    },
    // Panel
    sevk(s, no) { const o = s.siparis.find(x => x.no === +no); o.adim++; o.yeni = false; },
    kasa(s, id) { s.stok[id][1]--; s.siparis.unshift({ no: s.no++, ad: ['Karaköy, kasadan', 'Karaköy, at the till'], urun: { [id]: 1 }, tutar: ur(id).p, adim: 2, kasa: true, yeni: true }); s.ciro += ur(id).p; s.adetler++; return { toast: L(`Satış yazıldı, sitede ${kalan(s, id)} kaldı`, `Sale recorded, ${kalan(s, id)} left on the site`) }; },
    carka(s, id) { firindan(s, id); return { toast: L(`12 ${uAd(ur(id)).toLocaleLowerCase('tr')} çarka yazıldı, sitede “çarkta” görünüyor`, `12 × ${uAd(ur(id)).toLowerCase()} on the wheel. The site now says so too`) }; },
    ilerlet(s, no) { const p = s.parti.find(x => x.no === +no); p.asama++; p.yeni = false; },
    firinAc(s, no) { const p = s.parti.find(x => x.no === +no), k = Math.round(p.adet / 10); p.say = { iyi: p.adet - k - 1, kus: k }; },
    firinSay(s, a) { const [no, alan, d] = a.split(','), p = s.parti.find(x => x.no === +no), y = p.say[alan] + +d; if (y >= 0 && p.say.iyi + p.say.kus + +d <= p.adet) p.say[alan] = y; },
    rafaKoy(s, no) {
      const p = s.parti.find(x => x.no === +no), u = ur(p.u), n = ayrilan(p), raf = Math.max(0, p.say.iyi - n);
      s.stok[p.u][0] += raf;
      p.ayir.forEach(([ad, k]) => s.siparis.unshift({ no: s.no++, ad, urun: { [p.u]: k }, tutar: u.p * k, adim: 0, firin: true, yeni: true }));
      if (p.say.kus) s.kusur.unshift({ no: 100 + p.no, u: p.u, p: Math.round(u.p * .6 / 50) * 50, not: ['Bu haftanın fırınından. Sırı bir yerde toplanmış.', 'From this week’s kiln. The glaze pooled in one spot.'], iz: [26, 34, 40, 26] });
      s.parti = s.parti.filter(x => x !== p);
      return { toast: L(`${raf} ${uAd(u).toLocaleLowerCase('tr')} rafa çıktı${p.ayir.length ? `, ${p.ayir.length} kişiye fotoğraf gitti` : ''}`, `${raf} × ${uAd(u).toLowerCase()} on the shelf${p.ayir.length ? `, photos sent to ${p.ayir.length} ${p.ayir.length === 1 ? 'person' : 'people'}` : ''}`) };
    }
  },

  panel: {
    name: ['Dükkân ve atölye', 'Shop and workshop'], hint: ['Kargo bugün 17.00’de geliyor.', 'The courier comes at 17:00 today.'],
    tabs: [['siparis', ['Siparişler', 'Orders'], s => s.siparis.filter(o => o.adim < 1).length], ['firin', ['Fırın', 'Kiln'], s => s.parti.filter(p => p.asama === 4).length], ['stok', ['Stok', 'Stock'], s => URUN.filter(u => kalan(s, u.id) < 3 && !s.parti.some(p => p.u === u.id)).length], ['rapor', ['Satış', 'Sales']]],
    view: {
      siparis: s => { const n = s.siparis.filter(o => o.adim < 1).length; return `<div class="p-bas"><div><h1>${L('Siparişler', 'Orders')}</h1><p>${L(`${n} sipariş paketlenecek`, `${n} ${n === 1 ? 'order' : 'orders'} to pack`)}</p></div></div><div class="kutu"><ul class="liste rf-sip">${s.siparis.map(o => { const ilk = Object.keys(o.urun)[0] || o.kusurlu?.[0]; return `<li class="${o.yeni ? 'yeni-kart' : ''}"><span class="rf-res">${ilk ? kes(ilk) : icon('liste')}</span><div><b>#${o.no} · ${isim(o.ad)}</b><small>${o.toplu ? isim(o.toplu) : virgullu([...Object.entries(o.urun).map(([id, k]) => L(`${k} ${uAd(ur(id)).toLocaleLowerCase('tr')}`, `${k} × ${uAd(ur(id)).toLowerCase()}`)), ...(o.kusurlu || []).map(id => L(`1 kusurlu ${uAd(ur(id)).toLocaleLowerCase('tr')}`, `1 ${uAd(ur(id)).toLowerCase()} (second)`))])}</small>${o.not ? `<q>${isim(o.not)}</q>` : ''}</div>${o.toplu ? tag(L('Toplu', 'Bulk'), 'dikkat') : o.not ? tag(L('Hediye', 'Gift'), 'dikkat') : o.firin ? tag(L('Fırından', 'From the kiln'), 'dikkat') : ''}<b>${o.tutar ? money(o.tutar) : '—'}</b>${o.kasa ? tag(L('Kasada satıldı', 'Sold at the till'), 'iyi') : o.adim === 0 ? btn('sevk', o.no, o.toplu ? L('Teklif yolla', 'Send a quote') : L('Paketlendi', 'Packed'), 'p-dugme ana') : o.adim === 1 && !o.toplu ? btn('sevk', o.no, o.gel ? L('Teslim edildi', 'Handed over') : L('Kargoya verildi', 'With the courier'), 'p-dugme') : tag(o.toplu ? L('Teklif gitti', 'Quote sent') : o.gel ? L('Teslim edildi', 'Collected') : L('Yolda', 'On its way'), 'iyi')}</li>`; }).join('')}</ul></div>`; },
      firin: s => `<div class="p-bas"><div><h1>${L('Fırın', 'Kiln')}</h1><p>${L('İşi ilerlettikçe sitedeki tarih ve görünüş de değişiyor.', 'Move a batch along and the site updates its date and its look.')}</p></div></div><ul class="rf-pfirin">${s.parti.map(p => { const u = ur(p.u), son = p.asama === 4, y = p.say; return `<li class="kutu ${p.yeni ? 'yeni-kart' : ''}"><div class="rf-kucuk hal-${p.asama}">${kes(u.id)}</div><div class="rf-pbil"><h2>${p.adet} ${L(uAd(u).toLocaleLowerCase('tr'), `× ${uAd(u).toLowerCase()}`)}</h2><ol>${ASAMA.map(([g, ad], i) => `<li class="${i < p.asama ? 'gecti' : i === p.asama ? 'simdi' : ''}">${L(...ad)}</li>`).join('')}</ol><p>${p.ayir.length ? `${L('Ayrılanlar', 'Reserved')}: ${virgullu(p.ayir.map(([ad, n]) => `${isim(ad)} (${n})`))}` : L('Ayırtan yok', 'No reservations')}</p></div>
        ${y ? `<div class="rf-sayim">${[['iyi', L('Sağlam', 'Sound')], ['kus', L('Kusurlu', 'Seconds')]].map(([a, ad]) => `<p>${ad}<span class="adet">${btn('firinSay', `${p.no},${a},-1`, '−', '', `aria-label="${ad}: ${L('azalt', 'fewer')}" ${y[a] ? '' : 'disabled'}`)}<output>${y[a]}</output>${btn('firinSay', `${p.no},${a},1`, '+', '', `aria-label="${ad}: ${L('artır', 'more')}" ${y.iyi + y.kus < p.adet ? '' : 'disabled'}`)}</span></p>`).join('')}<small>${p.adet - y.iyi - y.kus ? L(`${p.adet - y.iyi - y.kus} tanesi çatlamış, atılacak`, `${p.adet - y.iyi - y.kus} cracked, to be thrown out`) : L('Çatlayan yok', 'None cracked')}</small>${btn('rafaKoy', p.no, L('Rafa koy', 'Put on the shelf'), 'p-dugme ana')}</div>` : btn(son ? 'firinAc' : 'ilerlet', p.no, son ? L('Fırını açtık', 'Kiln opened') : L(...ASAMA[p.asama + 1][1]), `p-dugme ${son ? 'ana' : ''}`)}</li>`; }).join('')}</ul>${s.parti.length ? '' : `<p class="bos">${L('Fırın boş. Stoktan yeni parti yazın.', 'The kiln is empty. Start a batch from the stock list.')}</p>`}`,
      stok: s => `<div class="p-bas"><div><h1>${L('Stok', 'Stock')}</h1><p>${L('Site ile Karaköy kasası aynı sayıdan düşüyor.', 'The website and the till in Karaköy share the same numbers.')}</p></div></div><div class="kutu tablo"><table><thead><tr><th>${L('Ürün', 'Product')}</th><th>${isim('Kütahya')}</th><th>${isim('Karaköy')}</th><th>${L('Durum', 'Status')}</th><th></th></tr></thead><tbody>${[...URUN].sort((a, b) => (kalan(s, a.id) > 3) - (kalan(s, b.id) > 3)).map(u => { const k = kalan(s, u.id), p = s.parti.find(x => x.u === u.id); return `<tr><td><span class="rf-pu"><span class="rf-res">${kes(u.id)}</span>${uAd(u)}</span></td><td>${s.stok[u.id][0]}</td><td>${s.stok[u.id][1]}</td><td>${p ? tag(L(ASAMA[p.asama][1][0], ASAMA[p.asama][1][1]), 'dikkat') : !k ? tag(L('Bitti', 'Sold out'), 'kotu') : k < 4 ? tag(L('Azaldı', 'Low'), 'dikkat') : tag(L('Yeterli', 'Fine'), 'iyi')}</td><td class="sag">${k < 4 && !p ? btn('carka', u.id, L('Çarka yaz', 'Make 12 more'), 'p-dugme ana') : btn('kasa', u.id, L('Kasada sat', 'Sell at the till'), 'p-dugme', s.stok[u.id][1] ? '' : 'disabled')}</td></tr>`; }).join('')}</tbody></table></div>`,
      rapor: s => `<div class="p-bas"><div><h1>${L('Satış', 'Sales')}</h1><p>${L('Bugün ve son yedi gün', 'Today and the last seven days')}</p></div></div>${kpi([[L('Bugün', 'Today'), money(s.ciro)], [L('Satış sayısı', 'Number of sales'), num(s.adetler)], [L('Ortalama', 'Average sale'), money(s.ciro / s.adetler)], [L('Yarım kalan sepet', 'Unfinished baskets'), '14', L('6’sı mesaj atınca geri döndü', '6 came back after a message')]])}<div class="p-izgara"><div class="s7">${bars(L('Son yedi gün', 'Last seven days'), [-6, -5, -4, -3, -2, -1, 0].map((g, i) => [day(g, { weekday: 'short' }), [27400, 31900, 24800, 38600, 45200, 41700, s.ciro][i]]), money)}</div><div class="s5">${ranks(L('Nerede satıldı?', 'Where it sold'), [[L('Web sitesi', 'Website'), 118000], [isim('Karaköy'), 76000], [isim('Alaçatı'), 47000]], money)}</div></div>`
    }
  },
  film: {
    title: ['Raf kahve seti reklamı', 'Raf coffee set ad'], text: ['Kahve seti çıkınca Instagram’da yayınlandı. Tıklayan ürünün sayfasına gidiyor.', 'Went out on Instagram when the coffee set launched. Tapping it opens the product page.'],
    muzik: 'Almost Bliss', sesler: ['tr', 'en', 'ru', 'ar'],
    ses: ['Kütahya’da küçük bir atölyemiz var. Tabakları, vazoları çarkta elle çekiyoruz, bir vazo dokuz günde çıkıyor. Şimdi de iki kişilik kahve seti yaptık. Karaköy’de, Alaçatı’da ve sitemizde.', 'We have a small workshop in Kütahya. We throw every plate and vase by hand, and one vase takes nine days. Now we’ve made a coffee set for two. Find it in our shops, or on our website.'],
    post: ['İki kişilik kahve seti çıktı ☕ İlk fırında kırk takım yaptık, bitince bir sonrakini bekleyeceğiz. Link profilde. #rafseramik', 'Our coffee set for two is out ☕ We made forty in the first firing. Once they’re gone, it’s the next batch. Link in bio. #rafseramik'],
    scenes: [{ text: ['Raf’ın Kütahya’daki atölyesi', 'Raf’s workshop in Kütahya'], shot: ['Çarkta şekil verme', 'Shaping on the wheel'] }, { text: ['Çarkta elle çekiliyor', 'Thrown by hand'], shot: ['Rötuş', 'Finishing'] }, { text: ['Bir vazo 9 günde çıkıyor', 'One vase takes 9 days'], shot: ['Vazo yüzeyi', 'Vase surface'] }, { text: ['Yeni bir şey yaptık', 'We made something new'], shot: ['Atölyede', 'In the workshop'] }, { text: ['İki kişilik kahve seti', 'A coffee set for two'], shot: ['Kahve seti', 'Coffee set'] }, { text: ['Mağazada ve sitede', 'In store and online'], small: ['2.000 TL üzeri kargo ücretsiz', 'Free delivery over €40'], cta: ['Sete bak', 'See the set'], shot: ['Alışveriş ekranı', 'Shop screen'] }]
  }
});

// Duvardaki rafta duran bir parça ve kenardan sarkan fiyat etiketi
function rafta(id) { const u = ur(id); return btn('ac', id, `${kes(id, '', '', true)}<span>${money(u.p)}</span>`, 'rf-p', `style="--c:${u.cm}" aria-label="${uAd(u)}, ${money(u.p)}"`); }
// Üründen fırında varsa o parti, yoksa yarın çarka konacak yeni bir parti
function firindan(s, id) { let p = s.parti.find(x => x.u === id); if (!p) { p = { no: Math.max(40, ...s.parti.map(x => x.no)) + 1, u: id, adet: 12, asama: 0, ayir: [], yeni: true }; s.parti.push(p); } return p; }
