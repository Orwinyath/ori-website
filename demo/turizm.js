// Koyak: Koyunbaba'da altı odalı taş otel. Her odanın eski bir anahtarı var; tarih seçilince yalnız boş odaların anahtarı duvarda kalır.
// Siteden ayrılan oda paneldeki oda takvimine düşer. Annenin haftasında (pazar, akşam yemeği) bugünün satırı işaretlenir.

// iyi / bil: odanın iyi yanı ve gelmeden bilinmesi gereken. foto: ilki büyük basılır
const ODA = [
  { id: 'avlu', ad: ['Avlu Odası', 'Courtyard Room'], no: ['101', '102', '103'], kisi: 2, m2: 22, kat: ['Giriş katı', 'Ground floor'], foto: ['avlu1', 'avlu2', 'avlu3'],
    alt: [['Eski depo kapısından yapılmış yatak başı, iki yanında yeşil ayna', 'A headboard made from the old store door, with a green mirror on each side'], ['Kapıdan görünen yatak ve komodin', 'The bed and bedside table seen through the door'], ['Demir menteşeli eski dolap', 'An old wardrobe with iron hinges']],
    tr: 'Kapısı avluya açılıyor. Yatağın başındaki ahşap, deponun eski kapısı.', en: 'It opens onto the courtyard. The panel behind the bed is the old door of the store.',
    iyi: ['Duvarlar 60 santim taş, temmuzda öğle vakti bile serin.', 'The stone walls are 60 cm thick, so it stays cool even at noon in July.'], bil: ['Kahvaltı önünüzde kuruluyor, 08.30’dan sonra çatal sesi geliyor.', 'Breakfast is laid right outside. From 08:30 you’ll hear the cutlery.'],
    oz: [['çift kişilik yatak', 'double bed'], ['duş', 'shower'], ['klima', 'air conditioning']] },
  { id: 'mavi', ad: ['Mavi Oda', 'Blue Room'], no: ['201', '202'], kisi: 3, m2: 30, kat: ['Birinci kat', 'First floor'], foto: ['mavi1', 'mavi3', 'mavi2'],
    alt: [['Taş duvarlı, ahşap tavanlı oda', 'A room with a stone wall and a wooden ceiling'], ['Mavi panjurlardan yapılmış yatak başı', 'A headboard made from blue shutters'], ['Yatağın üstünde katlanmış havlular', 'Folded towels on the bed']],
    tr: 'Balkonu denize bakıyor. Başucundaki mavi kapaklar dedemin evinin panjurlarıydı.', en: 'The balcony faces the sea. The blue panels behind the bed were the shutters of my grandfather’s house.',
    iyi: ['Güneş balkonun tam karşısından batıyor.', 'The sun sets right in front of the balcony.'], bil: ['Tavan ahşap, öğleden sonra ısınıyor. Klimayı dörtte açın. Üçüncü kişiye açılır yatak koyuyoruz.', 'The wooden ceiling warms up in the afternoon, so turn the air conditioning on around four. The third bed is a fold-out.'],
    oz: [['çift kişilik yatak', 'double bed'], ['balkon', 'balcony'], ['küvet', 'bathtub'], ['klima', 'air conditioning']] },
  { id: 'cini', ad: ['Çinili Oda', 'Tile Room'], no: ['301'], kisi: 4, m2: 38, kat: ['Çatı katı', 'Top floor'], foto: ['cini1', 'cini2', 'cini3'],
    alt: [['Mavi kapılı, ahşap avizeli beyaz oda', 'A white room with a blue door and a wooden chandelier'], ['Çiniden yatak başı ve taş duvar', 'A tiled headboard beside a stone wall'], ['Boy aynası ve mavi masa', 'A tall mirror and a blue table']],
    tr: 'Çatı katının tamamı bu oda, 20 metrekare terası var. Başucundaki çinileri teyzem Kütahya’dan yolladı, ikisi yolda kırıldı.', en: 'It has the whole top floor and a 20 m² terrace. My aunt sent the tiles behind the bed from Kütahya. Two of them broke on the way.',
    iyi: ['Terasa sizden başka kimse çıkmıyor. Çocuklu aileler genelde burayı istiyor.', 'Nobody else uses the terrace. Families with children usually ask for this one.'], bil: ['Asansör yok, 34 basamak. Bavulunuzu biz çıkarıyoruz.', 'There’s no lift and it’s 34 steps up. We’ll carry your bags.'],
    oz: [['2 çift kişilik yatak', '2 double beds'], ['teras', 'terrace'], ['duş', 'shower'], ['klima', 'air conditioning']] }
];
const ODALAR = ODA.flatMap(o => o.no.map(n => [n, o]));
// Anahtarın asıldığı deliğin yeri, resmin eni ve boyuna oranla
const DELIK = { 101: [.4, .02], 102: [.46, .055], 103: [.655, .045], 201: [.46, .022], 202: [.53, .036], 301: [.505, .03] };

// Ay ay: p gecelik fiyatlar (Avlu, Mavi, Çinili), deniz ve gündüz sıcaklığı, kalabalık 1-5
const AY = [
  { p: [4000, 5500, 6750], deniz: 17, hava: 15, kisi: 1, not: ['Mandalina zamanı. Lokantaların yarısı kapalı, salonda şömine yanıyor. Fırtınada elektrik gidebiliyor, jeneratörümüz var.', 'Tangerine season. Half the restaurants are shut and we light the fire in the lounge. The power can go in a storm, so we keep a generator.'] },
  { p: [4000, 5500, 6750], deniz: 17, hava: 15, kisi: 1, not: ['Badem ağaçları çiçek açıyor. Yağmur çok yağıyor, su geçirmeyen bir ayakkabı getirin.', 'The almond trees are in blossom. It rains a lot, so bring shoes that can take it.'] },
  { p: [4500, 6000, 7750], deniz: 16, hava: 18, kisi: 1, not: ['Yürüyüş için en iyi ay. Akşam hâlâ mont istiyor, havuz kapalı.', 'The best month for walking. You’ll still want a coat in the evening, and the pool is closed.'] },
  { p: [5500, 7500, 9250], deniz: 17, hava: 21, kisi: 2, not: ['Her yer yeşil, tarlalarda gelincik var. Denize giren oluyor ama bağırarak giriyor.', 'Everything is green and the fields are full of poppies. Some people do get in the sea. You can hear them.'] },
  { p: [7000, 9500, 12000], deniz: 20, hava: 26, kisi: 2, not: ['Bana sorarsanız en güzel ay. Sahil boş, su serin ama giriliyor. Hafta içi yer bulmak kolay.', 'If you ask me, the best month. The beach is empty and the water is cool but fine. Weekdays are easy to book.'] },
  { p: [8500, 11500, 14500], deniz: 24, hava: 31, kisi: 4, not: ['Okullar kapanana kadar sakin, ayın yirmisinden sonra doluyoruz.', 'Quiet until the schools break up. After the twentieth we’re full.'] },
  { p: [9500, 12750, 16250], deniz: 26, hava: 34, kisi: 5, not: ['Sıcak ve kalabalık. Gümüşlük’te akşam masası için bir gün önceden arayın. Odaların çoğu mayısta doluyor.', 'Hot and busy. If you want a table in Gümüşlük in the evening, call the day before. Most of our rooms go in May.'] },
  { p: [9500, 12750, 16250], deniz: 27, hava: 34, kisi: 5, not: ['En pahalı, en kalabalık ay. Meltem öğleden sonra sert esiyor, tekne bazı günler çıkamıyor.', 'The dearest and busiest month. The wind picks up in the afternoon and some days the boat can’t go out.'] },
  { p: [8500, 11500, 14500], deniz: 25, hava: 30, kisi: 3, not: ['Deniz hâlâ sıcak, çocuklu aileler dönmüş oluyor. Her yıl eylülde gelen misafirlerimiz var.', 'The sea is still warm and the families have gone home. We have guests who come back every September.'] },
  { p: [6500, 8750, 11000], deniz: 23, hava: 25, kisi: 2, not: ['Gündüz denize giriliyor, akşam hırka lazım. Ayın sonunda havuzu kapatıyoruz.', 'You can swim in the daytime and need a jumper at night. We close the pool at the end of the month.'] },
  { p: [4500, 6000, 7750], deniz: 21, hava: 20, kisi: 1, not: ['Zeytin topluyoruz. İsteyen gelip yardım ediyor, öğle yemeği bizden.', 'We pick the olives. Guests who feel like it lend a hand, and lunch is on us.'] },
  { p: [4000, 5500, 6750], deniz: 19, hava: 16, kisi: 1, not: ['Sakin. Kitabını alıp şömine başına oturan çok oluyor. Yılbaşında en az iki gece istiyoruz.', 'Quiet. A lot of people settle by the fire with a book. Over New Year we ask for at least two nights.'] }
];
const SICAK = [['çok sakin', 'very quiet'], ['sakin', 'quiet'], ['hareketli', 'lively'], ['dolu', 'busy'], ['çok kalabalık', 'packed']];

// Annemin haftası, pazartesiden: [gün, pazar, akşam yemeği]
const HAFTA = [
  [['Pazartesi', 'Monday'], ['Güvercinlik', 'Güvercinlik'], ['Kabak çiçeği dolması', 'Stuffed courgette flowers']],
  [['Salı', 'Tuesday'], ['Bodrum, giyim', 'Bodrum, clothes'], ['Mutfak kapalı', 'Kitchen closed']],
  [['Çarşamba', 'Wednesday'], ['Gümüşlük', 'Gümüşlük'], ['Pazardan ne geldiyse', 'Whatever came back from the market']],
  [['Perşembe', 'Thursday'], ['Yalıkavak, tekstil', 'Yalıkavak, textiles'], ['Fırında oğlak', 'Roast kid goat']],
  [['Cuma', 'Friday'], ['Bodrum, sebze', 'Bodrum, vegetables'], ['Balık, Yusuf Kaptan ne tuttuysa', 'Fish, whatever Captain Yusuf caught']],
  [['Cumartesi', 'Saturday'], ['Turgutreis', 'Turgutreis'], ['Çökertme kebabı', 'Çökertme kebab, a Bodrum dish']],
  [['Pazar', 'Sunday'], ['Bitez', 'Bitez'], ['Mantı', 'Mantı, tiny dumplings with yoghurt']]
];
// Kahvaltı masasındaki tabaklar: [dosya, ne, kimden, masadaki yeri: sol %, üst %, çap cqw, yazının yönü]
const TABAK = [
  ['peynir', ['Peynir, domates, biber', 'Cheese, tomatoes, peppers'], ['Peyniri Karakaya’dan Sevim Abla yapıyor', 'Sevim in Karakaya makes the cheese'], 61, 44, 25, 'alt'],
  ['menemen', ['Menemen', 'Menemen'], ['Siz oturunca pişiyor', 'Cooked when you sit down'], 89, 31, 17, 'alt'],
  ['zeytin', ['Kırma zeytin', 'Cracked olives'], ['Bahçeden, dedem kırıyor', 'From the garden, cracked by my grandfather'], 43, 16, 11, 'alt'],
  ['bal', ['Çam balı, kaymak', 'Pine honey and clotted cream'], ['Balı Muğla’dan', 'The honey is from Muğla'], 89, 76, 12, 'alt'],
  ['cokelek', ['Çökelek', 'Çökelek'], ['Üstündeki yağ kendi zeytinimizden', 'With our own olive oil'], 44, 61, 12, 'alt'],
  ['karadut', ['Karadut reçeli', 'Black mulberry jam'], ['Haziranda elimiz mosmor', 'Our hands are purple all June'], 57, 86, 10, 'yan'],
  ['biber', ['Acı biber', 'Hot pepper paste'], ['Dedem için. Gerçekten acı', 'My grandfather’s. It really is hot'], 63, 9, 9, 'yan'],
  ['borek', ['Cevizli çörek', 'Walnut plait'], ['Hafta sonu çıkıyor, erken bitiyor', 'Weekends only, gone by ten'], 11, 79, 17, 'yan'],
  ['cay', ['Çay', 'Tea'], ['Sabahtan akşama', 'All day'], 76, 58, 7.5, 'yan']
];
const EK = [['tekne', 'Yusuf Kaptan’la tekne, 2 kişi', 'A day on Captain Yusuf’s boat, for 2', 3600], ['masa', 'İlk akşam yemeği, 2 kişi', 'Dinner on your first night, for 2', 2400], ['transfer', 'Havalimanından alma', 'Pick-up from the airport', 2750]];

// Misafir defteri: her sayfa çifti iki ya da üç yazı. el: hangi el yazısı, cevap: Melike'nin sayfanın kenarına yazdığı
const DEFTER = [
  [
    { el: 1, t: ['Keçi çanına uyandık, saat altıydı. Söylemişlerdi, inanmamıştık. Kahvaltıda affettik.', 'We woke up to goat bells at six in the morning. They’d warned us and we didn’t believe them. By breakfast we’d forgiven the goats.'], kim: ['Gökçe ve Onur, 202', 'Gökçe and Onur, 202'], ay: 3, cevap: ['Keçiler komşunun, söz geçiremiyoruz.', 'They’re the neighbour’s. They don’t listen to us either.'] },
    { el: 2, t: ['İki gece ayırtmıştık, beş gece kaldık. Salı rüzgârdan tekne çıkmadı, Halil Dede’yle okey oynadık. Kaybettik.', 'We booked two nights and stayed five. On Tuesday the boat couldn’t go out, so we played okey with Halil. We lost.'], kim: ['Mark ve Isla, 201', 'Mark and Isla, 201'], ay: 4 }
  ],
  [
    { el: 3, t: ['301’in merdiveni dizime fazla geldi. İki gün inmedim, terasta oturdum. Seneye 101’i isterim.', 'The stairs to 301 were too much for my knee. I stayed up on the terrace for two days. Next year I’d like 101.'], kim: ['Nermin T., 301', 'Nermin T., 301'], ay: 5, cevap: ['101’i yazdık. Haziran, ilk hafta.', '101 is yours. First week of June.'] },
    { el: 1, t: ['İncir reçeli bitmişti. Çıkarken elime bir kavanoz tutuşturdular, meğer o sabah kaynamış.', 'They’d run out of fig jam. When we were leaving someone handed me a jar. It had been made that morning.'], kim: ['Emre, 103', 'Emre, 103'], ay: 3 }
  ],
  [
    { el: 4, t: ['Kedilerin adını yazıyorum, unutmayın: Zeytin, Tuz, Müdür. Müdür en şişmanı.', 'I’m writing down the cats’ names so nobody forgets: Olive, Salt and the Manager. The Manager is the fat one.'], kim: ['Ela, 9 yaşında', 'Ela, aged 9'], ay: 6, kedi: true },
    { el: 2, t: ['Şubatta geldik, üç gün yağmur yağdı. Şömine başında iki kitap bitirdim. Şikâyetçi değilim.', 'We came in February and it rained for three days. I finished two books by the fire. No complaints.'], kim: ['Burcu E., 102', 'Burcu E., 102'], ay: 10 }
  ]
];

const oda = id => ODA.find(o => o.id === id);
const oAd = o => L(...o.ad);
const tf = n => `turizm/${n}`;
const cakis = (r, g, c) => r.g < c && r.c > g;
const engel = (s, no, g = s.giris, c = s.cikis) => s.rez.filter(r => r.no === no && cakis(r, g, c)).sort((a, b) => b.c - a.c)[0];
const bosNo = (s, id, g, c) => oda(id).no.find(n => !engel(s, n, g, c));
const gece = s => s.cikis - s.giris;
const geceYaz = n => L(`${n} gece`, `${n} ${n > 1 ? 'nights' : 'night'}`);
const kisiYaz = n => L(`${n} kişi`, `${n} ${n > 1 ? 'guests' : 'guest'}`);
const tarih = g => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + +g); return d; };
const fiyat = (id, g) => AY[tarih(g).getMonth()].p[ODA.findIndex(o => o.id === id)];
const odaTutar = (s, id) => Array.from({ length: gece(s) }, (_, i) => fiyat(id, s.giris + i)).reduce((a, b) => a + b, 0);
const tekneVar = s => { const m = tarih(s.giris).getMonth(); return m > 3 && m < 10; }; // tekne mayıstan ekim sonuna kadar çıkıyor
const ekler = s => EK.filter(e => e[0] !== 'tekne' || tekneVar(s));
const tutar = s => odaTutar(s, s.oda) + ekler(s).filter(e => s.ek[e[0]]).reduce((t, e) => t + e[3], 0);
const uzun = g => day(g, { day: 'numeric', month: 'long' });
// '29 Aralık’ta', '3 Eylül’de'
const gunde = g => `${uzun(g)}’${['ta', 'ta', 'ta', 'da', 'ta', 'da', 'da', 'ta', 'de', 'de', 'da', 'ta'][tarih(g).getMonth()]}`;
const arasi = (g, c) => (tarih(g).getMonth() === tarih(c).getMonth() ? `${tarih(g).getDate()}\u2060–\u2060${uzun(c)}` : `${uzun(g)} – ${uzun(c)}`);
const ayAdi = (i, opts = 'long') => new Date(2024, i, 1, 12).toLocaleDateString(ORI_DIL.yerel, { month: opts });
const ayKisa = i => (ORI_DIL.kod === 'ru' ? ayAdi(i).slice(0, 3) : ayAdi(i, 'short')); // Rusçanın kısaltmaları noktalı ve uzun, sütunlara sığmıyor
const bugun = (new Date().getDay() + 6) % 7; // pazartesi 0
const yuzde = n => L(`%${n}`, `${n}%`);
const altida = n => L(`${n} / 6`, `${n} / 6`);
const SON = 330; // takvimde seçilebilen son gün
// Resepsiyonun takvimi 14 gün gösterir; daha ileriye oda ayrılınca o günlere gider
const panoyuAc = (s, g) => { s.bas = g > 10 ? g - 2 : 0; };
const KISA = { tekne: ['tekne', 'boat trip'], masa: ['ilk akşam yemek', 'dinner on the first night'], transfer: ['havalimanından alınacak', 'airport pick-up'] };
const notu = r => (r.not ? L(...r.not) : `${virgullu([kisiYaz(r.kisi), ...r.ek.map(id => L(...KISA[id]))])}.`);
const misafir = r => `<li><b>${r.no}</b><div><strong>${isim(r.ad)}</strong><p>${notu(r)}</p></div><small>${arasi(r.g, r.c)}</small></li>`;

// Geçen ayların geliri takvim ayına göre; bu ay günü kadar işlemiş
const CIRO = [171000, 164000, 243000, 498000, 836000, 1185000, 1624000, 1738000, 1342000, 771000, 318000, 236000];
const buAy = () => { const d = new Date(); return Math.round(CIRO[d.getMonth()] * (.25 + .75 * d.getDate() / 31) / 500) * 500; };

ORI.basla({
  id: 'turizm', brand: 'Koyak', sector: ['Otel', 'Hotel'],
  init: () => ({
    giris: 3, cikis: 6, kisi: 2, oda: 'mavi', ek: {}, ay: 0, sec: false, hangi: tarih(3).getMonth(), sayfa: 0, temiz: { 103: true }, ciro: buAy(), sonNo: 318, bas: 0,
    rez: [
      { id: 1, ad: 'Aksoy', no: '101', g: 0, c: 2, not: ['2 kişi. Biri glutensiz yiyor, mutfak biliyor.', '2 guests. One eats gluten-free, the kitchen knows.'] }, { id: 2, ad: 'Müller', no: '102', g: 1, c: 6 }, { id: 3, ad: 'Demir', no: '103', g: 7, c: 11 }, { id: 4, ad: 'Rossi', no: '201', g: 0, c: 3, not: ['3 kişi. 16.40 uçağıyla geliyorlar, Tolga alacak.', '3 guests. Landing at 16:40, Tolga is picking them up.'] }, { id: 5, ad: 'Tan', no: '202', g: 8, c: 12 },
      { id: 6, ad: 'Yıldız', no: '301', g: 2, c: 5 }, { id: 7, ad: 'Laurent', no: '101', g: 7, c: 10 }, { id: 8, ad: 'Koç', no: '201', g: 9, c: 13 }, { id: 9, ad: 'Bennett', no: '301', g: 7, c: 14 }
    ]
  }),

  yer: { tel: '0850 000 00 00', adres: ['Koyunbaba Mevkii 14, Gümüşlük, Bodrum', 'Koyunbaba Mevkii 14, Gümüşlük, Bodrum'], harita: 'Koyunbaba, Gümüşlük, Bodrum', saat: { 0: ['08.00', '23.00'], 1: ['08.00', '23.00'], 2: ['08.00', '23.00'], 3: ['08.00', '23.00'], 4: ['08.00', '23.00'], 5: ['08.00', '23.00'], 6: ['08.00', '23.00'] } },
  mesaj: {
    asil: ['ko-giris', ['Boş odalar', 'Free rooms'], false, 'takvim'],
    merhaba: ['Merhaba, ben Melike. Tarihinizi ve kaç kişi olduğunuzu yazın, boş odayı söyleyeyim. Kahvaltı saatinde biraz geç dönebiliyorum.', 'Hi, I’m Melike. Send me your dates and how many you are, and I’ll tell you what’s free. I can be a bit slow during breakfast.'],
    sorular: [['Köpeğimle gelebilir miyim?', 'Can I bring my dog?'], ['Havalimanından alıyor musunuz?', 'Do you pick up from the airport?'], ['Gece on birden sonra gelirsek?', 'What if we get in after eleven at night?']],
    cevaplar: [['Gelebilirsiniz, ek ücret yok. Kapısı avluya açıldığı için 101 rahat eder.', 'Of course, at no extra charge. Room 101 is easiest, its door opens onto the courtyard.'], ['Alıyoruz, 2.750 TL. Uçuş numaranızı yazın, rötar olursa bekliyoruz.', 'We do, it’s €55. Send me the flight number and we’ll wait if you’re delayed.'], ['Olur. Yola çıkınca yazın, kapının lambasını açık bırakırım.', 'That’s fine. Message me when you set off and I’ll leave the light on.']],
    is: {
      ad: ['Boş odayı ayır', 'Hold a free room'], oldu: ['Oda ayrıldı', 'Room held'],
      yap(s, y) {
        const [g, c] = y.gun || [s.giris, s.cikis], id = ['mavi', 'avlu', 'cini'].find(x => bosNo(s, x, g, c));
        if (!id) return { toast: L('Bu tarihte boş oda kalmamış', 'Nothing is free on those dates') };
        const no = bosNo(s, id, g, c);
        s.rez.push({ id: ++s.sonNo, ad: y.ad, no, g, c, yeni: true, not: ['Mesajdan ayrıldı.', 'Booked by message.'] }); panoyuAc(s, g);
        return { toast: L(`${no} ayrıldı, ${arasi(g, c)}`, `${no} is held, ${arasi(g, c)}`) };
      }
    },
    gelen: () => { const sali = (1 - bugun + 7) % 7 || 7; return [
      { no: 'k1', ad: 'Derya K.', saat: '10.40', m: [], gun: [sali, sali + 2], form: [[['Telefon', 'Phone'], '0535 000 00 00'], [['Ne zaman', 'When'], ['Gelecek salıdan perşembeye, iki gece', 'Next Tuesday to Thursday, two nights']], [['Kaç kişi', 'How many'], ['İki kişiyiz, denize bakan oda olursa iyi olur', 'Two of us, with a sea view if possible']]] },
      { no: 'k2', ad: 'Gökçe T.', saat: '09.12', m: [{ t: ['Geçen eylül 202’deydik, keçilerin olduğu hafta. Aynı oda nisanın ilk haftası boş mu?', 'We were in 202 last September, the week of the goats. Is the same room free in the first week of April?'], saat: '09.12' }] },
      { no: 'k3', ad: 'Mark D.', saat: '18.26', okundu: true, m: [{ t: ['Uçağımız 23.40’ta iniyor. Alınmak için çok mu geç?', 'We land at 23:40. Is that too late for a pick-up?'], saat: '18.10' }, { b: 1, t: ['Geç değil. Kuzenim Tolga kapıda bekliyor olacak, elinde kocaman bir anahtar.', 'Not at all. My cousin Tolga will be at the gate, holding a very big key.'], saat: '18.26' }] }
    ]; }
  },
  geriara: {
    alan: [['ad', ['Adınız', 'Your name'], 'Derya K.'], ['tel', ['Telefonunuz', 'Your phone'], '0535 000 00 00', 'tel', ['Telefon', 'Phone']], ['zaman', ['Ne zaman gelmek istiyorsunuz?', 'When would you like to come?'], ['Haziranın ikinci haftası, üç gece', 'The second week of June, three nights'], 'text', ['Ne zaman', 'When']], ['kac', ['Kaç kişisiniz?', 'How many of you?'], ['İki yetişkin, bir çocuk (5)', 'Two adults and a five-year-old'], 'text', ['Kaç kişi', 'How many']]],
    dugme: ['Beni arayın', 'Call me'], acik: ['Bugün içinde arıyoruz, çoğunlukla bir saat sürmüyor.', 'We’ll call today, usually within the hour.'], kapali: ['Yattık, sabah 08.00’den sonra arıyoruz.', 'We’ve gone to bed. We’ll call after 08:00.']
  },
  sorular: [
    [['Kapora istiyor musunuz?', 'Do you take a deposit?'], ['Haziran ile eylül arasında bir gecelik kapora alıyoruz, öbür aylarda almıyoruz. Gerisini çıkarken ödüyorsunuz, kart da olur nakit de. Üç gün öncesine kadar iptal ederseniz kaporayı aynı gün geri yolluyoruz.', 'From June to September we ask for one night in advance, the rest of the year we don’t. You pay the balance when you leave, by card or in cash. If you cancel at least three days before, we return the deposit the same day.']],
    [['Çocuk için ücret var mı?', 'Do children pay?'], ['6 yaşına kadar yok. Bebek yatağımız bir tane, önceden söyleyin. 7 yaşından büyüklere ek yatak geceliği 1.000 TL.', 'Not up to the age of six. We have one cot, so let us know early. For ages seven and up an extra bed is €20 a night.']],
    [['Köpeğimle gelebilir miyim?', 'Can I bring my dog?'], ['Gelebilirsiniz, ek ücret almıyoruz. Bahçede üç kedi var. Köpeğiniz kediyle geçinemiyorsa önce bir konuşalım.', 'You can, and there’s no extra charge. We have three cats in the garden, so if your dog doesn’t get on with cats, call us first.']],
    [['Denize girmek kolay mı?', 'Is it easy to get into the sea?'], ['Sahil taşlık, iskelenin merdiveninden giriliyor. Deniz ayakkabısı getirin, unutana bizde var. Küçük çocuklar için Gümüşlük’ün kumu daha rahat, arabayla on dakika.', 'The shore is stony, so you go in from the ladder on the jetty. Bring water shoes. We have a few pairs if you forget. For small children the sand in Gümüşlük is easier, ten minutes by car.']],
    [['Araba şart mı?', 'Do I need a car?'], ['Şart değil, olursa rahat ediyorsunuz. Dolmuş Gümüşlük’ten geçiyor, oraya biz bırakıyoruz. Gece on birden sonra dolmuş bulmak zor, taksiyi biz çağırıyoruz.', 'Not really, though it helps. The minibus runs from Gümüşlük and we can drop you there. After eleven at night they’re hard to find, so we call you a taxi.']],
    [['Kışın açık mısınız?', 'Are you open in winter?'], ['Açığız. Havuz kapalı, salonda şömine yanıyor. Çevredeki lokantaların yarısı kapandığı için akşam yemeğini çoğunlukla burada yiyorsunuz.', 'We are. The pool is closed and there’s a fire in the lounge. Half the restaurants around here shut, so you’ll mostly be eating dinner with us.']],
    [['Yan yana iki oda olur mu?', 'Can we have two rooms next to each other?'], ['101 ile 102 yan yana, 201 ile 202 de öyle. Ayırırken yazın, anahtarları ona göre bırakalım.', '101 and 102 are next door to each other, and so are 201 and 202. Mention it when you book and we’ll keep those keys for you.']]
  ],

  site: () => `
    ${yer.serit(`<span class="ko-serit">${L('Yılın on iki ayı açığız', 'Open all twelve months')}</span>`)}
    <header class="ko-ust"><a href="#ko-giris" data-go="ko-giris" class="ko-logo">Koyak</a>${menu([go('ko-oda', L('Odalar', 'Rooms')), go('ko-sofra', L('Kahvaltı', 'Breakfast')), go('ko-ay', L('Ay ay Koyunbaba', 'Month by month')), go('ko-yol', L('Nasıl gelinir', 'Getting here')), go('ko-defter', L('Misafir defteri', 'Guestbook')), go('ko-soru', L('Sorular', 'Questions'))], btn('rezAc', '', L('Oda ayırın', 'Book a room'), 'ko-dugme'), `${yer.ara('ko-tel')}<br>${L('Her gün 08.00–23.00', 'Every day, 08:00–23:00')}`)}${menuBtn()}</header>
    <main>
    <section class="ko-giris" id="ko-giris">
      <figure>${img(tf('melike'), L('Melike avludaki masaya kırmızı beyaz kareli örtüyü seriyor', 'Melike spreading a red gingham cloth over a table in the courtyard'), '', true)}</figure>
      <div class="ko-duvar"><h1>${words(L('Gümüşlük yakınında\naltı odalı taş otel', 'A six-room stone hotel\nnear Gümüşlük, Bodrum'))}</h1><p class="ko-hos">${L('Hoş geldiniz, ben Melike. Altı odamız, altı eski anahtarımız var. Anahtar duvardaysa oda boş.', 'I’m Melike. We have six rooms and six old keys. If the key is on the wall, the room is free.')}</p>${part('pano', 'div', 'ko-pano-duvar')}</div>
      <div class="ko-masa">${part('cubuk', 'div', 'ko-pusula')}</div>
    </section>

    <section class="ko-hikaye"><div class="kap">
      <figure class="ko-depo" data-gel="perde">${img(tf('depo'), L('Yaşlı bir zeytin ağacı ve arkasında turkuaz kapılı taş bina', 'An old olive tree in front of a stone building with a turquoise door'))}<figcaption>${L('Eski deponun arka kapısı. Şimdi arkasında 101 var.', 'The back door of the old store. Room 101 is behind it now.')}</figcaption></figure>
      <div class="ko-anlat"><h2 data-gel>${L('Burası dedemin zeytin deposuydu', 'This was my grandfather’s olive store')}</h2>
        <p>${L('Kasımda çuvallar tavana kadar dizilirdi, ben aralarında saklambaç oynardım. Zeytin doğrudan fabrikaya gitmeye başlayınca depo boş kaldı, 2016 kışında da çatısı çöktü.', 'In November the sacks were stacked up to the ceiling and I played hide and seek between them. Then the olives started going straight to the factory and the place stood empty. In the winter of 2016 the roof fell in.')}</p>
        <p>${L('Yıkıp arsasını satmak kolaydı. Annemle onarmaya karar verdik, iki yıl sürdü. İlk misafirimiz 2018 mayısında geldi, o gece sıcak su akmadı.', 'It would have been easy to knock it down and sell the land. My mother and I decided to repair it, and that took two years. Our first guests came in May 2018. There was no hot water that night.')}</p>
        <p>${L('Altıdan fazla oda yapmadık. Kahvaltıyı annem hazırlıyor, altı masaya yetişiyor.', 'We stopped at six rooms. My mother makes breakfast, and six tables is about the limit.')}</p>
        <p class="ko-ad-not">${L('<b>Koyak</b>, iki tepenin arasındaki çukur yer demek. Rüzgârlı günde tepede esiyor, bizde esmiyor.', '<b>Koyak</b> means the dip between two hills. On a windy day it blows up there and it’s still down here.')}</p></div>
      <figure class="ko-dede" data-gel>${img(tf('dede'), L('Kasketli, bıyıklı dede gülümsüyor', 'Melike’s grandfather, in a flat cap, smiling'))}<figcaption>${L('Dedem Halil, 84 yaşında. Zeytinleri hâlâ o buduyor. Merdivene çıkmasına izin vermiyoruz.', 'My grandfather Halil, 84, still prunes the olives. The ladder is off limits.')}</figcaption></figure>
    </div></section>

    <section class="ko-odalar" id="ko-oda"><div class="kap"><div class="ko-bas"><h2 data-gel>${L('Üç çeşit oda var', 'Three kinds of room')}</h2><p>${L('Fiyatlar seçtiğiniz tarih için. Kahvaltı ve konaklama vergisi içinde, sonradan bir şey eklenmiyor.', 'Prices are for the dates you picked, with breakfast and tax included. Nothing gets added later.')}</p></div>${part('odalar')}</div></section>

    <section class="ko-sofra" id="ko-sofra"><div class="kap">
      <div class="ko-kart"><h2 data-gel>${L('Kahvaltı 12.00’ye kadar', 'Breakfast until noon')}</h2><p>${L('08.30’da avluda başlıyor, kışın salonda. Fiyata dahil. Reçelleri annem yapıyor, hangisinin biteceği belli olmuyor.', 'It starts at 08:30 in the courtyard, or in the lounge in winter. It’s included in the price. My mother makes the jams, and there’s no telling which one will run out.')}</p><p>${L('Vegan ya da glutensiz istiyorsanız akşamdan söyleyin, annem ayrı bir tabak hazırlıyor.', 'If you’d like it vegan or gluten-free, tell us the evening before and my mother will make you a separate plate.')}</p></div>
      <ul class="ko-tabaklar">${TABAK.map(([d, ad, kim, x, y, c, yon], i) => `<li class="${yon}" data-gel style="--i:${i};--x:${x}%;--y:${y}%;--c:${c}">${img(tf(`t-${d}`), L(...ad))}<p><b>${L(...ad)}</b>${L(...kim)}</p></li>`).join('')}</ul></div></section>

    <section class="ko-anne"><div class="kap"><figure data-gel="perde">${img(tf('anne'), L('Melike’nin annesi mutfakta oklavayla hamur açıyor', 'Melike’s mother rolling out dough in the kitchen'))}<figcaption>${L('Annem Nevin. Pazar mantısını cumartesiden açıyor.', 'My mother, Nevin, on a Saturday, making Sunday’s mantı.')}</figcaption></figure>
      <div class="ko-aksam"><h2 data-gel>${L('Akşam yemeğini annem yapıyor', 'My mother cooks dinner')}</h2><p>${L(`Her akşam tek çeşit pişiyor. Kaç kişi kalacaksınız, kahvaltıda soruyoruz. Kişi başı ${money(1200)}, şarap ayrı.`, `One dish a night. At breakfast we ask how many are staying in. It’s ${money(1200)} a person, wine not included.`)}</p><p>${L('Çarşamba sabahı 09.00’da Gümüşlük pazarına gidiyor. Siz de gitmek isterseniz kapıda olun, arabada üç kişilik yer var.', 'Every Wednesday at 09:00 my mother drives to the market in Gümüşlük. If you want to go too, be at the door. There’s room for three in the car.')}</p></div>
      <div class="ko-hafta"><table><caption>${L('Annemin haftası', 'My mother’s week')}</caption><thead><tr><th>${L('Gün', 'Day')}</th><th>${L('Pazar nerede', 'Market in')}</th><th>${L('Akşam ne var', 'For dinner')}</th></tr></thead><tbody>${HAFTA.map(([g, p, a], i) => `<tr class="${i === bugun ? 'simdi' : ''}"><th scope="row">${L(...g)}${i === bugun ? `<small>${L('bugün', 'today')}</small>` : ''}</th><td>${L(...p)}</td><td>${L(...a)}</td></tr>`).join('')}</tbody></table></div></div></section>

    <section class="ko-aylar" id="ko-ay"><div class="kap"><div class="ko-bas"><h2 data-gel>${L('Ay ay Koyunbaba', 'Koyunbaba, month by month')}</h2><p>${L('Rakamlar denizin sıcaklığı. Bir aya dokunun, o ay burası nasıl oluyor, oda kaça geliyor, yazdık.', 'The numbers are the sea temperature. Tap a month to see what it’s like here and what the rooms cost.')}</p></div>${part('aylar', 'div', 'ko-yil')}</div></section>

    <section class="ko-deniz"><figure class="ko-sahil">${img(tf('sahil'), L('Taşlık kıyıda beyaz bir sandal, arkada turkuaz deniz ve adalar', 'A white rowing boat on a stony shore, with turquoise sea and islands behind'))}</figure><div class="kap">
      <div class="ko-uc"><h2 data-gel>${L('Deniz üç dakika', 'Three minutes to the sea')}</h2><p>${L('Kapıdan çıkıp sağa, zeytinliğin kenarından iniyorsunuz. Sahil taşlık, iskelenin merdiveninden giriliyor. Büfe yok, suyunuzu yanınıza alın.', 'Turn right out of the door and walk down past the olive trees. The shore is stony, and you go in from the ladder on the jetty. There’s no kiosk, so take water.')}</p></div>
      <div class="ko-kaptan"><figure data-gel="perde">${img(tf('kaptan'), L('Mavi balıkçı teknesinde ağlarını toplayan kaptan', 'A captain sorting nets on a blue fishing boat'))}</figure><div><h3>${L('Yusuf Kaptan’ın teknesi', 'Captain Yusuf’s boat')}</h3><p>${L('Mayıstan ekim sonuna kadar her gün 10.30’da kalkıyor, 17.30’da dönüyor. En çok sekiz kişi alıyor. Öğle yemeği teknede, sabah ne tuttuysa o.', 'From May to the end of October it leaves every day at 10:30 and is back at 17:30. It takes eight at most. Lunch is on board, made from the morning’s catch.')}</p><p>${L('Rüzgâr sertse çıkmıyor, paranızı geri veriyoruz.', 'If the wind is strong it stays in, and you get your money back.')}</p><p class="ko-tarife"><b>${money(1800)}</b> ${L('kişi başı, yemek dahil', 'per person, lunch included')}</p></div></div>
      <div class="ko-havuz"><figure data-gel="perde">${img(tf('bahce'), L('Zeytinliğin önündeki küçük havuz', 'The small pool in front of the olive trees'))}</figure><p><b>${L('Havuz', 'The pool')}</b>${L('Nisan ortasından ekim sonuna kadar, 08.00–20.00 arası açık. Şezlong ve havlu ücretsiz.', 'Open from mid-April to the end of October, 08:00 to 20:00. Sunbeds and towels are free.')}</p></div>
    </div></section>

    <section class="ko-kapi"><div class="kap"><figure data-gel="perde">${img(tf('kapi'), L('Begonvillerin altında mavi, kemerli avlu kapısı', 'A blue arched courtyard door under bougainvillea'))}</figure>
      <div class="ko-liste"><h2 data-gel>${L('Bizde ne var, ne yok', 'What we have and don’t have')}</h2>
        <div><h3>${L('Var', 'Yes')}</h3><ul>${[['Wi-Fi. Avluda da çekiyor, 103’te biraz zayıf.', 'Wi-Fi. It works in the courtyard too, and it’s a bit weak in 103.'], ['Her odada klima ve kalorifer.', 'Air conditioning and heating in every room.'], ['Kapının önünde altı arabalık yer.', 'Parking for six cars at the door.'], ['Elektrik kesilince jeneratör.', 'A generator for when the power goes.'], ['Üç kedi. Zeytin, Tuz ve Müdür. Kahvaltıda masaya geliyorlar.', 'Three cats: Olive, Salt and the Manager. They come to the table at breakfast.']].map(x => `<li>${L(...x)}</li>`).join('')}</ul></div>
        <div class="yok"><h3>${L('Yok', 'No')}</h3><ul>${[['Asansör. Bavulları biz taşıyoruz.', 'Lift. We carry the bags.'], ['Açık büfe.', 'Buffet.'], ['Animasyon ve gece müziği. 23.00’ten sonra avluda alçak sesle konuşuyoruz.', 'Entertainment or late music. After 23:00 we keep our voices down in the courtyard.'], ['Mini bar. Buzdolabı koridorda, şişenize oda numaranızı yazın.', 'Minibar. There’s a fridge in the hall. Write your room number on your bottle.'], ['Spa. Yalıkavak’ta iyi bir hamam var, numarası bizde.', 'Spa. There’s a good hammam in Yalıkavak and we have the number.']].map(x => `<li>${L(...x)}</li>`).join('')}</ul></div>
        <dl>${[[L('Giriş', 'Check-in'), L('14.00’ten sonra', 'After 14:00')], [L('Çıkış', 'Check-out'), L('11.00’e kadar', 'By 11:00')], [L('İptal', 'Cancellation'), L('3 gün öncesine kadar ücretsiz', 'Free until 3 days before')], [L('Ödeme', 'Payment'), L('Çıkarken, kart ya da nakit', 'When you leave, card or cash')]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div></div></section>

    <section class="ko-yolculuk" id="ko-yol"><div class="kap"><div class="ko-bas"><h2 data-gel>${L('Havalimanından buraya', 'Getting here from the airport')}</h2><p>${L(`Milas–Bodrum Havalimanı 56 kilometre, trafik yoksa bir saat on dakika. Biz alırsak ${money(2750)}. Uçuş numaranızı yazın, rötar olursa bekliyoruz.`, `Milas–Bodrum Airport is 56 kilometres away, an hour and ten minutes without traffic. We can pick you up for ${money(2750)}. Send us your flight number and we’ll wait if it’s late.`)}</p></div>
      <ol class="ko-durak">${[[L('0 dk', '0 min'), L('Havalimanı', 'Airport'), L('Kuzenim Tolga kapıda, elinde kocaman bir anahtar tutuyor.', 'My cousin Tolga is at the gate, holding a very big key.')], [L('15 dk', '15 min'), isim('Güvercinlik'), L('Denizi ilk burada görüyorsunuz.', 'This is where you first see the sea.')], [L('40 dk', '40 min'), L('Bodrum otogarı', 'Bodrum bus station'), L('Otobüsle geldiyseniz Gümüşlük dolmuşu buradan kalkıyor.', 'If you came by coach, the minibus to Gümüşlük leaves from here.')], [L('1 saat', '1 hr'), isim('Gümüşlük'), L('Dolmuşun son durağı. Arayın, gelip alalım.', 'The last stop of the minibus. Call us and we’ll come and get you.')], [L('1 saat 10 dk', '1 hr 10 min'), 'Koyak', L('Navigasyon son dönemeçte tarlaya sokuyor. Mavi tabeladan sağa dönün, son 300 metre toprak yol.', 'Your satnav will try to send you into a field. Turn right at the blue sign. The last 300 metres are a dirt road.')]].map(([z, ad, t]) => `<li><b>${z}</b><h3>${ad}</h3><p>${t}</p></li>`).join('')}</ol></div></section>

    <section class="ko-defter" id="ko-defter"><div class="kap"><div class="ko-bas"><h2 data-gel>${L('Misafir defteri', 'The guestbook')}</h2><p>${L('Girişteki masada duruyor. Çıkarken yazan çok, şikâyetini yazan da var.', 'It’s on the table by the entrance. Most people write in it as they leave. Some of them complain.')}</p></div>${part('defter')}
      <figure class="ko-okuma" data-gel="perde">${img(tf('salon'), L('Şömineli salon, mermer masa, mavi koltuk ve kilim', 'The lounge with a fireplace, a marble table, a blue armchair and a kilim'))}<figcaption>${L('Salon. Şömineyi kasımda yakmaya başlıyoruz.', 'The lounge. We start lighting the fire in November.')}</figcaption></figure></div></section>

    <section class="ko-soru kap" id="ko-soru"><h2 data-gel>${L('Telefonda sorulanlar', 'What people ask on the phone')}</h2>${part('sorular')}</section>

    ${yer.bolum({ id: 'ko-iletisim', baslik: L('Koyunbaba’da, mavi tabeladan sağda', 'In Koyunbaba, right at the blue sign'), yazi: L('Telefonu ya ben açıyorum ya annem. Annem açarsa biraz sohbet edebilir.', 'Either I’ll pick up the phone or my mother will. My mother may want a chat.'), yollar: [['P', L('<b>Araba:</b> kapının önünde yer var, ücretsiz', '<b>Car:</b> park at the door, free of charge')], ['D', L('<b>Dolmuş:</b> Gümüşlük son durakta inin, alalım', '<b>Minibus:</b> get off at the last stop in Gümüşlük and we’ll pick you up')], ['U', L('<b>Uçak:</b> Milas–Bodrum, 56 kilometre', '<b>Plane:</b> Milas–Bodrum, 56 kilometres')]], dugme: ['ko-dugme', 'ko-dugme cizgi'], form: [L('Sizi arayalım', 'We’ll call you'), L('Tarihiniz belli değilse de yazın, hangi ay size uyar konuşalım.', 'Even if you don’t have dates yet, write to us and we’ll work out which month suits you.')] })}
    </main>
    ${yer.alt(L('Koyunbaba’da altı odalı taş otel. 2018’den beri açığız, kışın da.', 'A six-room stone hotel in Koyunbaba. Open since 2018, winters included.'), [[L('İletişim', 'Contact'), [yer.ara(), yer.yaz(), yer.yol()]], [L('Otel', 'The hotel'), [go('ko-oda', L('Odalar ve fiyatlar', 'Rooms and prices')), go('ko-sofra', L('Kahvaltı', 'Breakfast')), go('ko-ay', L('Ay ay Koyunbaba', 'Month by month')), go('ko-defter', L('Misafir defteri', 'Guestbook'))]], [L('Gelmeden', 'Before you come'), [go('ko-yol', L('Nasıl gelinir', 'Getting here')), go('ko-soru', L('Sık sorulanlar', 'Common questions')), L('Turizm belge no: örnek', 'Tourism licence: sample')]]])}`,

  parts: {
    // Duvardaki anahtarlar: seçili tarihte dolu odanın çivisi boş kalır, yanına ne zaman boşalacağı yazılır
    pano: s => {
      const bos = ODALAR.filter(([n, o]) => !engel(s, n) && o.kisi >= s.kisi).length;
      return `<ul class="ko-anahtarlar">${ODALAR.map(([n, o], i) => {
        const r = engel(s, n), dar = o.kisi < s.kisi, [x, y] = DELIK[n];
        const not = r ? (r.yeni ? L('Sizin için ayrıldı', 'Kept for you') : L(`${gunde(r.c)} boşalıyor`, `Free from ${day(r.c, { day: 'numeric', month: 'short' })}`)) : dar ? L(`En çok ${o.kisi} kişi`, `Sleeps ${o.kisi}`) : '';
        return `<li class="${r ? 'yok' : ''} ${dar ? 'dar' : ''}" style="--i:${i};--x:${x};--y:${y}"><button type="button" data-act="anahtar" data-arg="${n}" aria-label="${virgullu([n, oAd(o)])}: ${not || L(`boş, gecelik ${money(fiyat(o.id, s.giris))}`, `free, ${money(fiyat(o.id, s.giris))} a night`)}"><span class="ko-levha">${n}</span><i>${img(tf(`anahtar-${n}`), '', '', true)}</i>${not ? `<em>${not}</em>` : ''}<b>${L(o.ad[0], o.ad[1].replace(' Room', ''))}</b><small>${r ? L('Dolu', 'Taken') : `${money(fiyat(o.id, s.giris))}`}</small></button></li>`;
      }).join('')}</ul><p class="ko-kac" aria-live="polite">${virgullu([arasi(s.giris, s.cikis), kisiYaz(s.kisi)])}: <b>${bos ? L(`${bos} oda boş`, `${bos} ${bos > 1 ? 'rooms' : 'room'} free`) : L('boş oda yok', 'nothing free')}</b>. ${bos ? L('Anahtara dokunun, odayı gösterelim.', 'Tap a key to see the room.') : L('Başka bir tarih deneyin ya da bize yazın.', 'Try other dates or message us.')}</p>`;
    },
    // Örtünün üstündeki küçük kâğıt: tarih ve kişi sayısı
    cubuk: s => `<div class="ko-tarih">${[[L('Giriş', 'Check-in'), s.giris], [L('Çıkış', 'Check-out'), s.cikis]].map(([ad, g]) => btn('takvimAc', '', `<small>${ad}</small><b>${day(g, { day: 'numeric', month: ORI_DIL.kod === 'en' ? 'short' : 'long' })}</b><span>${day(g, { weekday: 'long' })}</span>`)).join('')}</div><div class="ko-misafir"><small>${L('Kaç kişi', 'Guests')}</small><span>${btn('kisi', '-1', '−', '', `aria-label="${L('Azalt', 'Fewer')}" ${s.kisi < 2 ? 'disabled' : ''}`)}<b>${s.kisi}</b>${btn('kisi', '1', '+', '', `aria-label="${L('Artır', 'More')}" ${s.kisi > 3 ? 'disabled' : ''}`)}</span></div>${btn('rezAc', '', L('Oda ayırın', 'Book a room'), 'ko-dugme')}
      <div class="ko-hazir">${[['hs', L('Bu hafta sonu', 'This weekend')], ['gh', L('Gelecek hafta sonu', 'Next weekend')], ['hi', L('Hafta içi 3 gece', '3 weeknights')]].map(([id, n]) => btn('hizli', id, n, '', `aria-pressed="${s.hazir === id}"`)).join('')}</div>`,
    odalar: s => ODA.map((o, i) => {
      const bos = bosNo(s, o.id, s.giris, s.cikis), sigar = o.kisi >= s.kisi;
      return `<article class="ko-oda ko-oda-${o.id}" id="ko-oda-${o.id}"><div class="ko-fotolar">${o.foto.map((f, k) => `<figure>${img(tf(f), L(...o.alt[k]))}</figure>`).join('')}</div>
        <div class="ko-yazi"><p class="ko-nolar">${o.no.map(n => `<span class="ko-levha">${n}</span>`).join('')}${L(...o.kat)}</p><h3>${oAd(o)}</h3><p>${L(o.tr, o.en)}</p>
          <dl><div><dt>${L('İyi yanı', 'Good to know')}</dt><dd>${L(...o.iyi)}</dd></div><div><dt>${L('Baştan söyleyelim', 'Fair warning')}</dt><dd>${L(...o.bil)}</dd></div></dl>
          <p class="ko-oz">${virgullu([L(`${o.m2} m²`, `${o.m2} m²`), L(`${o.kisi} kişi`, `sleeps ${o.kisi}`), ...o.oz.map(x => L(...x))])}</p>
          <p class="ko-fiyat"><b>${money(fiyat(o.id, s.giris))}</b> ${L('gecelik, kahvaltı dahil', 'a night with breakfast')}<small>${bos && sigar ? `${virgullu([arasi(s.giris, s.cikis), geceYaz(gece(s))])}: ${money(odaTutar(s, o.id))}` : !sigar ? L(`Bu odada en çok ${o.kisi} kişi kalıyor`, `This room sleeps ${o.kisi} at most`) : L(`${arasi(s.giris, s.cikis)} arası dolu`, `Taken ${arasi(s.giris, s.cikis)}`)}</small></p>${btn('odaSec', o.id, bos && sigar ? L('Bu odayı ayırın', 'Book this room') : L('Tarihi değiştirin', 'Change the dates'), `ko-dugme ${bos && sigar ? '' : 'cizgi'}`)}</div></article>`;
    }).join(''),
    // Deniz sıcaklığı ay ay: arkada tek su videosu, her sütunun üstü kâğıtla örtülü. Su ısındıkça örtü kalkıyor
    aylar: s => {
      const a = AY[s.hangi], buYil = tarih(0).getMonth();
      return `<div class="ko-sular" role="group" aria-label="${L('Aylar', 'Months')}">${loop(tf('su'))}${AY.map((x, i) => btn('ayGor', i, `<i style="--b:${Math.round((x.deniz - 12) / 15 * 74 + 14)}%;--i:${i}"><span>${x.deniz}°</span></i><b data-ay="${i + 1}">${ayKisa(i)}</b>`, i === buYil ? 'simdi' : '', `aria-pressed="${s.hangi === i}" aria-label="${virgullu([ayAdi(i), L(`deniz ${x.deniz} derece`, `sea ${x.deniz} degrees`)])}"`)).join('')}</div>
      <div class="ko-ayi"><div><h3>${ayAdi(s.hangi)}</h3><p class="ko-el">${L(...a.not)}</p></div><dl><div><dt>${L('Gündüz', 'Daytime')}</dt><dd>${a.hava}°</dd></div><div><dt>${L('Deniz', 'Sea')}</dt><dd>${a.deniz}°</dd></div><div><dt>${L('Havuz', 'Pool')}</dt><dd>${s.hangi > 3 && s.hangi < 10 ? L('Açık', 'Open') : s.hangi === 3 ? L('15’inden sonra', 'From the 15th') : L('Kapalı', 'Closed')}</dd></div><div><dt>${L('Burası', 'Around here')}</dt><dd>${L(...SICAK[a.kisi - 1])}</dd></div></dl>
        <table><tbody>${ODA.map((o, k) => `<tr><th scope="row">${oAd(o)}</th><td>${money(a.p[k])}</td></tr>`).join('')}</tbody></table>${btn('ayGit', s.hangi, L('Bu aydan gün seçin', 'Pick days in this month'), 'ko-bag')}</div>`;
    },
    defter: s => {
      const sayfa = DEFTER[s.sayfa], son = DEFTER.length - 1;
      return `<div class="ko-kitap" style="--s:${s.sayfa}">${sayfa.map((n, i) => `<div class="ko-yaprak"><blockquote class="el${n.el}">${L(...n.t)}<cite>${L(...n.kim)}<br>${ayAdi((tarih(0).getMonth() - n.ay + 12) % 12)}</cite></blockquote>${n.kedi ? '<svg class="ko-kedi" viewBox="0 0 150 110" aria-hidden="true"><path d="M38 92c-10-22-4-46 16-52l-6-20 15 13c6-2 12-2 18 0l14-14-3 21c9 6 12 15 9 25 18 2 27 14 24 28M54 47h.1M75 46h.1M63 55l3 2 3-2M66 57v4M46 53l-17-3M46 58l-17 3M84 52l17-4M84 57l17 2M38 92h84c12 1 20-8 18-20-1-7-9-7-9 0"/></svg>' : ''}${n.cevap ? `<p class="ko-cevap">${L(...n.cevap)}<span>${isim('Melike')}</span></p>` : ''}<small>${s.sayfa * 2 + i + 61}</small></div>`).join('')}</div>
      <div class="ko-cevir">${btn('sayfa', Math.max(0, s.sayfa - 1), icon('geri'), '', `aria-label="${L('Önceki sayfa', 'Previous page')}" ${s.sayfa ? '' : 'disabled'}`)}${btn('sayfa', s.sayfa === son ? 0 : s.sayfa + 1, `${s.sayfa === son ? L('Başa dönün', 'Back to the start') : L('Sayfayı çevirin', 'Turn the page')}${icon('ok')}`)}</div>`;
    }
  },

  layers: {
    rez: s => {
      const o = oda(s.oda), no = bosNo(s, s.oda, s.giris, s.cikis);
      if (s.layer.ok) return { type: 'pencere ko-pencere', label: L('Odanız ayrıldı', 'Your room is booked'), html: `<div class="ko-tamam"><i>${img(tf(`anahtar-${s.layer.ok}`), '', '', true)}<span class="ko-levha">${s.layer.ok}</span></i><div><h2>${L(`${s.layer.ok} sizin`, `${s.layer.ok} is yours`)}</h2><p>${L('Anahtarını duvardan indirdik, gelince elden veriyoruz.', 'We’ve taken the key off the wall. We’ll hand it to you when you arrive.')}</p><dl><div><dt>${L('Tarih', 'Dates')}</dt><dd>${arasi(s.giris, s.cikis)}</dd></div><div><dt>${L('Oda', 'Room')}</dt><dd>${oAd(o)}</dd></div><div><dt>${L('Numara', 'Booking')}</dt><dd>K‑${s.sonNo}</dd></div></dl><p>${L('Oda 14.00’te hazır oluyor. Yol tarifini gelmeden bir gün önce yolluyoruz, navigasyona güvenmeyin.', 'The room is ready at 14:00. We’ll send directions the day before. Don’t trust the satnav.')}</p>${btn('close', '', L('Tamam', 'Done'), 'ko-dugme')}</div></div>` };
      const bas = tarih(0), ay = new Date(bas.getFullYear(), bas.getMonth() + s.ay, 1, 12), sonGun = new Date(ay.getFullYear(), ay.getMonth() + 1, 0).getDate(), kay = (ay.getDay() + 6) % 7;
      const gunler = Array.from({ length: sonGun }, (_, i) => Math.round((new Date(ay.getFullYear(), ay.getMonth(), i + 1, 12) - bas) / 864e5));
      const p = AY[ay.getMonth()].p[ODA.indexOf(o)];
      return { type: 'pencere ko-pencere', label: L('Oda ayırma', 'Book a room'), html: `<div class="ko-rez"><div><h2>${s.sec ? L('Çıkış gününü seçin', 'Pick the day you leave') : L('Giriş gününü seçin', 'Pick the day you arrive')}</h2>
        <div class="ko-ayi-sec">${btn('ay', '-1', icon('geri'), '', `aria-label="${L('Önceki ay', 'Previous month')}" ${s.ay ? '' : 'disabled'}`)}<b>${ay.toLocaleDateString(ORI_DIL.yerel, { month: 'long', year: 'numeric' }).replace(' г.', '')}<small>${L(`${oAd(o)} geceliği ${money(p)}`, `${oAd(o)}, ${money(p)} a night`)}</small></b>${btn('ay', '1', icon('ok'), '', `aria-label="${L('Sonraki ay', 'Next month')}" ${s.ay > 9 ? 'disabled' : ''}`)}</div>
        <div class="ko-takvim">${[1, 2, 3, 4, 5, 6, 7].map(d => `<small>${new Date(2024, 0, d, 12).toLocaleDateString(ORI_DIL.yerel, { weekday: ORI_DIL.sagdan ? 'narrow' : 'short' }).slice(0, L(3, 2))}</small>`).join('')}${gunler.map((g, i) => { const dolu = g >= 0 && !bosNo(s, s.oda, g, g + 1); return btn('gun', g, i + 1, `${g > s.giris && g < s.cikis ? 'ara' : ''} ${g === s.giris ? 'bas' : ''} ${g === s.cikis && !s.sec ? 'son' : ''} ${dolu ? 'alinmis' : ''}`, `${i ? '' : `style="grid-column:${kay + 1}"`} aria-label="${uzun(g)}${dolu ? L(', dolu', ', taken') : ''}" ${g < 0 || g > SON || (s.sec && g <= s.giris) ? 'disabled' : ''}`); }).join('')}</div>
        <div class="ko-odasec">${ODA.map(x => { const b = bosNo(s, x.id, s.giris, s.cikis), k = x.kisi >= s.kisi; return btn('odaDeg', x.id, `${img(tf(x.foto[0]))}<span><b>${oAd(x)}</b><small>${!k ? L(`En çok ${x.kisi} kişi`, `Sleeps ${x.kisi}`) : b ? money(fiyat(x.id, s.giris)) : L('Dolu', 'Taken')}</small></span>`, '', `aria-pressed="${s.oda === x.id}" ${b && k ? '' : 'disabled'}`); }).join('')}</div></div>
        <aside><h3>${oAd(o)}${no ? `<span class="ko-levha">${no}</span>` : ''}</h3><p>${virgullu([s.sec ? `${uzun(s.giris)} – …` : arasi(s.giris, s.cikis), kisiYaz(s.kisi)])}</p><div class="ko-ekler">${ekler(s).map(([id, tr, en, f]) => btn('ek', id, `<i></i><span>${L(tr, en)}</span><b>${money(f)}</b>`, '', `role="checkbox" aria-checked="${!!s.ek[id]}"`)).join('')}${tekneVar(s) ? '' : `<p>${L('Yusuf Kaptan’ın teknesi kasımdan nisana kadar çıkmıyor.', 'Captain Yusuf’s boat doesn’t go out from November to April.')}</p>`}</div>
        <dl><div><dt>${geceYaz(gece(s))}</dt><dd>${money(odaTutar(s, s.oda))}</dd></div><div class="top"><dt>${L('Toplam', 'Total')}</dt><dd>${money(tutar(s))}</dd></div></dl>${no && o.kisi >= s.kisi && !s.sec ? btn('ayir', '', L('Odayı ayırın', 'Book the room'), 'ko-dugme') : `<p class="ko-uyari">${s.sec ? L('Takvimden çıkış gününü seçin.', 'Pick the day you leave on the calendar.') : L('Bu oda seçtiğiniz tarihte dolu.', 'This room is taken on those dates.')}</p>`}<small>${L('Ödeme çıkarken. 3 gün öncesine kadar iptal ücretsiz. Örnek sitedir, gerçek bir oda ayrılmaz.', 'You pay when you leave. Free cancellation until 3 days before. Sample site, no real room is booked.')}</small></aside></div>` };
    }
  },

  act: {
    kisi(s, v) { s.kisi += +v; }, rezAc(s) { uygunOda(s); ayaGit(s); s.layer = { name: 'rez' }; }, takvimAc(s) { ayaGit(s); s.layer = { name: 'rez' }; }, ay(s, v) { s.ay += +v; },
    hizli(s, id) {
      const g = new Date().getDay(), cuma = g === 6 ? -1 : (5 - g + 7) % 7;
      [s.giris, s.cikis] = id === 'hi' ? [(1 - g + 7) % 7 || 7, ((1 - g + 7) % 7 || 7) + 3] : [Math.max(0, cuma), cuma + 2].map(x => x + (id === 'gh' ? 7 : 0));
      s.hazir = id; s.sec = false;
    },
    anahtar(s, no) { const o = ODALAR.find(x => x[0] === no)[1]; s.oda = o.id; document.getElementById(`ko-oda-${o.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }); },
    odaSec(s, id) { s.oda = id; ayaGit(s); s.layer = { name: 'rez' }; }, odaDeg(s, id) { s.oda = id; }, ek(s, id) { s.ek[id] = !s.ek[id]; },
    gun(s, g) { s.hazir = ''; if (!s.sec) { s.giris = +g; s.cikis = +g + 1; s.sec = true; } else { s.cikis = +g; s.sec = false; uygunOda(s); } },
    ayGor(s, i) { s.hangi = +i; },
    ayGit(s, i) { const b = tarih(0).getMonth(); s.ay = Math.min(10, (+i - b + 12) % 12); s.sec = false; s.layer = { name: 'rez' }; },
    sayfa(s, i) { s.sayfa = +i; },
    ayir(s) {
      const no = bosNo(s, s.oda, s.giris, s.cikis), t = tutar(s), alinan = ekler(s).map(e => e[0]).filter(id => s.ek[id]);
      s.rez.push({ id: ++s.sonNo, ad: ['Aydın', 'Watson'], no, g: s.giris, c: s.cikis, yeni: true, kisi: s.kisi, ek: alinan });
      s.ciro += t; panoyuAc(s, s.giris); s.layer = { name: 'rez', ok: no };
      return { toast: L(`${no} ayrıldı`, `${no} is booked`), panel: true };
    },
    temizle(s, n) { s.temiz[n] = !s.temiz[n]; }, hafta(s, v) { s.bas = +v ? Math.max(0, Math.min(SON - 14, s.bas + +v)) : 0; }
  },

  panel: {
    name: ['Resepsiyon', 'Front desk'], hint: ['Giriş 14.00, çıkış 11.00.', 'Check-in 14:00, check-out 11:00.'],
    tabs: [['takvim', ['Oda takvimi', 'Room calendar']], ['kat', ['Kat hizmeti', 'Housekeeping'], s => ODALAR.filter(([n]) => !s.temiz[n]).length], ['gelir', ['Gelir', 'Revenue']]],
    view: {
      takvim: s => `<div class="p-bas"><div><h1>${L('Oda takvimi', 'Room calendar')}</h1><p>${arasi(s.bas, s.bas + 13)}</p></div><div class="ko-hafta-sec">${btn('hafta', '-7', icon('geri'), 'p-dugme', `aria-label="${L('Bir hafta geri', 'Back a week')}" ${s.bas ? '' : 'disabled'}`)}${btn('hafta', '0', L('Bugün', 'Today'), 'p-dugme', s.bas ? '' : 'disabled')}${btn('hafta', '7', icon('ok'), 'p-dugme', `aria-label="${L('Bir hafta ileri', 'Forward a week')}"`)}</div></div>${kpi([[L('Bu gece dolu', 'Occupied tonight'), altida(s.rez.filter(r => r.g <= 0 && r.c > 0).length)], [L('Bugün giriş', 'Arrivals today'), s.rez.filter(r => r.g === 0).length], [L('14 günlük doluluk', '14-day occupancy'), yuzde(Math.round(s.rez.reduce((t, r) => t + Math.max(0, Math.min(14, r.c) - r.g), 0) / 84 * 100))]])}
        <div class="kutu ko-pano"><div class="ko-izgara"><span></span>${Array.from({ length: 14 }, (_, i) => s.bas + i).map(g => `<small class="${g ? '' : 'bugun'}">${day(g, { weekday: 'short' })}<b>${day(g, { day: 'numeric' })}</b></small>`).join('')}${ODALAR.map(([n, o], k) => `<strong style="grid-row:${k + 2}">${n}<small>${oAd(o)}</small></strong><i style="grid-row:${k + 2}"></i>${s.rez.filter(r => r.no === n && r.g < s.bas + 14 && r.c > s.bas).map(r => `<article class="${r.yeni ? 'yeni-kart siz' : ''} ${r.g < s.bas ? 'basi-yok' : ''}" style="grid-row:${k + 2};grid-column:${Math.max(1, r.g - s.bas + 1) + 1}/${Math.min(16, r.c - s.bas + 2)}">${isim(r.ad)}</article>`).join('')}`).join('')}</div></div>
        <div class="p-izgara"><div class="kutu s6"><h2>${L('Bugün gelenler', 'Arriving today')}</h2><ul class="ko-gelen">${s.rez.filter(r => r.g === 0).map(misafir).join('')}</ul></div><div class="kutu s6"><h2>${L('Yeni ayrılanlar', 'New bookings')}</h2>${s.rez.some(r => r.yeni) ? `<ul class="ko-gelen">${s.rez.filter(r => r.yeni).reverse().map(misafir).join('')}</ul>` : `<p class="ko-sessiz">${L('Bugün siteden yeni oda ayrılmadı.', 'No new bookings from the website today.')}</p>`}</div></div>`,
      kat: s => `<div class="p-bas"><div><h1>${L('Kat hizmeti', 'Housekeeping')}</h1><p>${L('Bugün temizlenecek odalar', 'Rooms to clean today')}</p></div></div><div class="p-izgara">${ODALAR.map(([n, o]) => { const r = s.rez.find(x => x.no === n && x.g <= 0 && x.c > 0), gelen = s.rez.find(x => x.no === n && x.g === 0); return `<div class="kutu s4 ko-odakart">${img(tf(o.foto[o.no.indexOf(n)]))}<h2>${virgullu([n, oAd(o)])}</h2><p>${gelen ? L(`${isim(gelen.ad)} bugün geliyor, 14.00’e yetişsin`, `${isim(gelen.ad)} arrives today, needed by 14:00`) : r ? L(`Dolu, ${isim(r.ad)}`, `Occupied, ${isim(r.ad)}`) : L('Bu gece boş', 'Free tonight')}</p><footer>${s.temiz[n] ? tag(L('Hazır', 'Ready'), 'iyi') : tag(L('Temizlenecek', 'To clean'), 'dikkat')}${btn('temizle', n, s.temiz[n] ? L('Geri al', 'Undo') : L('Oda hazır', 'Room is ready'), `p-dugme ${s.temiz[n] ? '' : 'ana'}`)}</footer></div>`; }).join('')}</div>`,
      gelir: s => { const m = tarih(0).getMonth(); return `<div class="p-bas"><div><h1>${L('Gelir', 'Revenue')}</h1><p>${L('Son altı ay', 'Last six months')}</p></div></div>${kpi([[L('Bu ay', 'This month'), money(s.ciro)], [L('Oda başı gelir', 'Revenue per room'), money(s.ciro / 6)], [L('Kendi sitesinden', 'Booked direct'), yuzde(61), L('bunlara komisyon ödemediniz', 'no commission on these')]])}<div class="p-izgara"><div class="s7">${bars(L('Aylık gelir', 'Revenue per month'), [-5, -4, -3, -2, -1, 0].map(k => [month(k), k ? CIRO[(m + k + 12) % 12] : s.ciro]), money)}</div><div class="s5">${ranks(L('Rezervasyonlar nereden geliyor?', 'Where do bookings come from?'), [[L('Kendi sitesi', 'Own website'), 61], [L('Rezervasyon portalları', 'Booking portals'), 27], [L('Telefon ve mesaj', 'Phone and messages'), 12]], yuzde)}</div></div>`; }
    }
  },
  film: {
    title: ['Koyak yaz reklamı', 'Koyak summer ad'], text: ['Mart ve nisanda, Bodrum’da otel arayanlara çıkıyor. Tıklayan boş odaları görüyor.', 'Runs in March and April for people looking for a hotel in Bodrum. Tapping it shows the free rooms.'],
    muzik: 'BossaBossa', sesler: ['tr', 'en', 'ru', 'ar'],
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
// Takvim giriş gününün ayından açılsın
function ayaGit(s) { const a = tarih(0), b = tarih(s.giris); s.ay = (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth(); }
