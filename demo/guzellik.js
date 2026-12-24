// Ayna: üç salonlu kuaför. "Boya kaça çıkar?" hesabı saçın boyuna ve geçmişine göre fiyat söyler;
// alınan randevu panelde üç salonun ortak takvimine, sorulan soru Mesajlar sekmesine düşer.

// boy: fiyat ve süre saçın boyuna göre değişir (bkz. BOY). dk tam saat olmalı, takvim saat saat çiziliyor
const HIZMET = [
  { id: 'gorusme', tr: 'Ön görüşme', en: 'Consultation', dk: 60, p: 0, foto: 'guzellik/gorusme' },
  { id: 'kesim', tr: 'Kesim ve fön', en: 'Cut and blow-dry', dk: 60, p: 1500, foto: 'guzellik/is-kesim' },
  { id: 'fon', tr: 'Fön', en: 'Blow-dry', dk: 60, p: 800, foto: 'guzellik/fon' },
  { id: 'dip', tr: 'Dip boyası', en: 'Root touch-up', dk: 120, p: 2200, foto: 'guzellik/boya' },
  { id: 'renk', tr: 'Tek renk boya', en: 'Full colour', dk: 120, p: 3500, boy: true, foto: 'guzellik/bakir' },
  { id: 'isik', tr: 'Röfle ve balyaj', en: 'Highlights and balayage', dk: 180, p: 5500, boy: true, foto: 'guzellik/folyo' },
  { id: 'bakim', tr: 'Saç bakımı', en: 'Hair treatment', dk: 60, p: 2000, foto: 'guzellik/tarak' }
];
// Her salonun başında bir kişi var; internetten alınan randevular onun takvimine yazılır
const UZMAN = adlar([
  { id: 'defne', ad: 'Defne', foto: 'guzellik/defne', kose: 'guzellik/makas', salon: 'Nişantaşı', sokak: 'Atiye Sokak', tel: '0212 000 00 00', harita: 'Atiye Sokak, Nişantaşı, İstanbul', isi: ['kesim', 'cutting'],
    kim: ['Ayna’nın sahibi. Küt ve kısa kesim isteyenler genelde Defne’ye geliyor. Çarşambaları eğitim verdiği için az randevu alıyor.', 'Owns Ayna. People who want a bob or a short cut usually end up in this chair. Fewer slots on Wednesdays because of teaching.'],
    yol: ['Osmanbey metrosunun Rumeli Caddesi çıkışından yürüyerek 10 dakika. Sokakta park yeri yok, köşede otopark var.', 'Ten minutes on foot from Osmanbey metro, Rumeli Caddesi exit. No parking on the street, but there’s a car park on the corner.'] },
  { id: 'bahar', ad: 'Bahar', foto: 'guzellik/bahar', kose: 'guzellik/moda', salon: 'Moda', sokak: 'Caferağa', tel: '0216 000 00 00', harita: 'Caferağa Mahallesi, Moda, Kadıköy, İstanbul', isi: ['röfle, balyaj', 'highlights'],
    kim: ['Röfle, balyaj ve platine bakıyor. Uzun sürdüğü için günde en fazla iki kişi alıyor. Çocuk da kesiyoruz, at koltuğumuz var.', 'Highlights, balayage and platinum. They take hours, so only two bookings a day. Children are welcome too, we have a horse chair.'],
    yol: ['Kadıköy iskelesinden yürüyerek 15 dakika, Moda Caddesi’nin bir arka sokağındayız. Alt katta kapılı ayrı bir oda var.', 'Fifteen minutes on foot from the Kadıköy ferry, one street behind Moda Caddesi. There’s a separate room with a door downstairs.'] },
  { id: 'ilgin', ad: 'Ilgın', foto: 'guzellik/ilgin', kose: 'guzellik/boya', salon: 'Urla', sokak: 'Sanat Sokağı', tel: '0232 000 00 00', harita: 'Sanat Sokağı, Urla, İzmir', isi: ['boya', 'colour'],
    kim: ['Boyacımız. En sevdiği tonlar bakır ve kızıl. Urla iki koltuklu küçük bir yer, hafta sonu bir hafta önceden doluyor.', 'Our colourist, with a soft spot for copper and red. Urla is a small place with two chairs, and weekends fill up a week ahead.'],
    yol: ['Sanat Sokağı’na araba girmiyor. Meydana park edin, oradan iki dakika.', 'Cars can’t enter Sanat Sokağı. Park at the square, it’s two minutes from there.'] }
], 'ad', 'salon');
// Saç boyu fiyatı katlar, uzun saçta süre bir saat artar. y: çizimde saçın bittiği yer
const BOY = [
  { id: 'kisa', ad: ['Kısa', 'Short'], cumle: ['kısa', 'short'], kat: .9, dk: 0, y: 43 },
  { id: 'omuz', ad: ['Omuz hizası', 'Shoulder length'], cumle: ['omuz hizasında', 'shoulder length'], kat: 1, dk: 0, y: 58 },
  { id: 'uzun', ad: ['Uzun', 'Long'], cumle: ['uzun', 'long'], kat: 1.2, dk: 60, y: 76 },
  { id: 'bel', ad: ['Belime kadar', 'To my waist'], cumle: ['belime kadar', 'down to my waist'], kat: 1.4, dk: 60, y: 97 }
];
// Boya hesabındaki işler. hic: saç hiç boyanmamışsa, var: üstünde eski boya varsa söylediğimiz, kim: işe bakan kişi ve yeri
const BOYA = [
  { id: 'dip', hizmet: 'dip', ad: ['Diplerimi kapatmak', 'Cover my roots'], kim: ['defne', ['Üç salonda da yapıyoruz. Hafta içi en kolay Nişantaşı’nda yer bulunuyor.', 'All three salons do this. On weekdays it’s easiest to get a slot in Nişantaşı.']], istek: ['Diplerimi kapattırmak istiyorum.', 'I’d like my roots covered.'],
    hic: ['Çoğunlukla beyaz kapatmak için geliyorlar, beş altı haftada bir yenilemek gerekiyor. Saçın boyu fiyatı değiştirmiyor.', 'Mostly people covering grey. It needs redoing every five or six weeks. Hair length doesn’t change the price.'],
    var: ['Eski boyanızın markasını ve numarasını biliyorsanız getirin, tonu tutturmak kolaylaşıyor. Saçın boyu fiyatı değiştirmiyor.', 'If you know the brand and number of your old colour, bring it along. It makes matching easier. Hair length doesn’t change the price.'] },
  { id: 'tek', hizmet: 'renk', ad: ['Baştan sona tek renk', 'One colour all over'], kim: ['ilgin', ['Boyaya en çok Ilgın bakıyor, Urla’da. Öbür iki salonda da yapıyoruz.', 'Ilgın in Urla does the most colour. The other two salons do it as well.']], istek: ['Baştan sona tek renk istiyorum.', 'I’d like one colour all over.'],
    hic: ['İlk kez boyatacaksanız iki gün önce uğrayın, kulağınızın arkasında alerji denemesi yapalım. On dakika sürüyor, ücretsiz.', 'If it’s your first time, drop in two days before for a patch test behind the ear. It takes ten minutes and it’s free.'],
    var: ['Boyalı saçta renk kataloğa göre daha koyu çıkabiliyor. Önce alttan bir tutamda deneyip size gösteriyoruz.', 'On coloured hair the shade can come out darker than on the chart. We test one strand underneath and show you first.'] },
  { id: 'rofle', hizmet: 'isik', ad: ['Röfle, balyaj', 'Highlights, balayage'], kim: ['bahar', ['Röfleye en çok Bahar bakıyor, Moda’da. Öbür iki salonda da yapıyoruz.', 'Bahar in Moda does the most highlights. The other two salons do them as well.']], istek: ['Röfle ya da balyaj düşünüyorum.', 'I’m thinking of highlights or balayage.'],
    hic: ['Kendi renginizden iki üç ton açıyoruz, tonlama ve fön fiyatın içinde. Üç dört ay dip belli etmeden uzuyor.', 'We go two or three shades lighter than your own colour. Toner and blow-dry are included. It grows out for three or four months without an obvious line.'],
    var: ['Eski boya açılırken turuncuya dönebiliyor, o yüzden bir kat fazladan tonlama yapıyoruz. Onun için ayrıca para almıyoruz.', 'Old colour can turn orange when it’s lifted, so we do an extra round of toner. We don’t charge extra for that.'] },
  { id: 'acma', hizmet: 'gorusme', p: 9000, ad: ['Koyudan platine', 'Dark to platinum'], kim: ['bahar', ['Platini yalnız Bahar yapıyor, Moda’da. Ön görüşmeye öbür salonlara da gelebilirsiniz.', 'Only Bahar does platinum, in Moda. You can come to any salon for the consultation.']], istek: ['Koyudan platine geçmek istiyorum.', 'I want to go from dark to platinum.'],
    hic: ['Koyu saçı bir günde platine çıkarmıyoruz, kırılıyor. Genelde iki seans oluyor, arada üç hafta bekliyoruz. Önce gelin, saçınıza bakalım.', 'We don’t take dark hair to platinum in one day, because it breaks. It’s usually two sessions, three weeks apart. Come in first and let us look at it.'],
    var: ['Altta kaç kat boya olduğunu görmeden söz veremiyoruz, “bu saç kaldırmaz” dediğimiz de oluyor. Önce gelin, saçınıza bakalım.', 'We can’t promise anything until we see how many layers of colour there are, and sometimes we do say no. Come in first and let us look at it.'] }
];
// Fiyat listesi: [ad, not, fiyat (0 ise görmeden söylenmiyor), başlangıç fiyatı mı, internetten alınabilen hizmet]
const LISTE = [
  [['Kesim ve fön', 'Cuts and blow-dries'], [
    [['Kesim ve fön', 'Cut and blow-dry'], ['Yıkama dahil, uzun saçta fark almıyoruz', 'Wash included, no extra for long hair'], 1500, 0, 'kesim'],
    [['Kâkül, uç düzeltme', 'Fringe or ends only'], ['Kuru saça, 15 dakika', 'On dry hair, 15 minutes'], 500],
    [['Çocuk kesimi', 'Children’s cut'], ['10 yaşına kadar', 'Up to age 10'], 900],
    [['Fön', 'Blow-dry'], ['Düz ya da dalgalı, yıkama dahil', 'Straight or wavy, wash included'], 800, 0, 'fon'],
    [['10’lu fön kartı', 'Ten blow-dry card'], ['Altı ay geçerli, üç salonda da kullanılıyor', 'Valid for six months in all three salons'], 6500]]],
  [['Bakım', 'Treatments'], [
    [['Protein ve nem bakımı', 'Protein and moisture'], ['Boyadan, maşadan yıpranmış saça', 'For hair worn out by colour and heat'], 2000, 0, 'bakim'],
    [['Boya sonrası kısa bakım', 'Quick mask after colour'], ['20 dakika', '20 minutes'], 600]]],
  [['Boya', 'Colour'], [
    [['Dip boyası', 'Root touch-up'], ['Üç parmağa kadar, fön dahil', 'Up to 5 cm of regrowth, blow-dry included'], 2200, 0, 'dip'],
    [['Tek renk boya', 'Full colour'], ['Omuz hizasına kadar, fön dahil', 'Up to shoulder length, blow-dry included'], 3500, 0, 'renk'],
    [['Röfle ve balyaj', 'Highlights and balayage'], ['Açma, tonlama ve fön dahil', 'Lightening, toner and blow-dry included'], 5500, 1, 'isik'],
    [['Platin', 'Platinum'], ['Çoğunlukla iki seans', 'Usually two sessions'], 9000, 1, 'gorusme'],
    [['Tutmamış boyayı düzeltme', 'Colour correction'], ['Görmeden fiyat söylemiyoruz', 'We need to see it before we quote'], 0]]],
  [['Gelin ve davet', 'Weddings and events'], [
    [['Gelin saçı', 'Bridal hair'], ['Prova dahil. Gerekirse sabah 05.00’te açıyoruz', 'Trial included. We’ll open at 05:00 if you need us to'], 12000],
    [['Topuz, davet saçı', 'Updo'], ['Bir saat kadar sürüyor', 'About an hour'], 2500]]]
];
// Yaptığımız saçlar: [foto, iş, not, saat, fiyat, kim]
const ISLER = [
  ['kizil', ['Bakır kızıl', 'Copper red'], ['Kendi rengi kumraldı, önce bir ton açtık.', 'Started out light brown, so we lifted it one shade first.'], 3, 4200, 'ilgin'],
  ['bukle', ['Dip boyası ve maşa', 'Roots and curls'], ['Dipte iki parmak beyaz vardı.', 'About three centimetres of grey at the roots.'], 2, 3000, 'defne'],
  ['platin', ['Küllü balyaj', 'Ash balayage'], ['Eski boyanın üstüne yaptık, uzun sürdü.', 'Done over old colour, so it took a while.'], 5, 7700, 'bahar'],
  ['duz', ['Uç alma ve düz fön', 'Trim and straight blow-dry'], ['Boyu dursun istedi, iki santim aldık.', 'Wanted to keep the length, so we took two centimetres.'], 1, 1300, 'defne']
];
const YORUM = [
  [['Beş saat sürdü, sonlara doğru sıkıldım açıkçası. Ama saçım yanmadı, renk de istediğim gibi oldu.', 'It took five hours and honestly I got bored towards the end. But my hair didn’t burn and the colour is what I wanted.'], 'Pelin G.', 'bahar'],
  [['İlk gün fazla kızıl geldi. Salı uğradım, yarım saatte düzeltti, para almadı.', 'It looked too red on the first day. I went back on Tuesday, half an hour and it was sorted. No charge.'], 'Beste Ö.', 'ilgin'],
  [['Küt kestirdim, üç ay oldu hâlâ şekli duruyor.', 'Had it cut into a bob three months ago and it still holds its shape.'], 'Ceren A.', 'defne'],
  [['Ucuz bir yer değil ama ne söylediyse o tuttu, sonradan bir şey eklenmedi.', 'It isn’t cheap, but the price was exactly what they’d said. Nothing added later.'], 'Melis Y.', 'ilgin'],
  [['Fön kartı aldım, işten çıkınca uğruyorum. Cumaları kalabalık oluyor.', 'I got the blow-dry card and stop by after work. Fridays are busy.'], 'Nil K.', 'defne']
];
const SAATLER = [10, 11, 12, 13, 14, 15, 16, 17, 18];
const pazartesi = g => new Date(Date.now() + g * 864e5).getDay() === 1;
// Pazartesi kapalı: randevulardaki gun, açık günler listesindeki sıradır (0 en yakın açık gün)
const ACIK = [0, 1, 2, 3, 4, 5, 6, 7].filter(g => !pazartesi(g));
const ILK = ACIK[0] ? 0 : 1; // aynı gün için internetten randevu alınmıyor, telefonla bakılıyor
const gunYaz = (g, opts) => day(ACIK[g], opts);
const hz = id => HIZMET.find(h => h.id === id);
const uz = id => UZMAN.find(u => u.id === id);
const boy = id => BOY.find(b => b.id === id);
const hAd = h => L(h.tr, h.en);
const saatYaz = n => vakit(`${String(n).padStart(2, '0')}.00`);
const tutar = (h, b = 'omuz') => Math.round(h.p * (h.boy ? boy(b).kat : 1) / 100) * 100;
const uzunluk = (h, b) => (h.dk + (h.boy ? boy(b).dk : 0)) / 60;
const kacPara = p => (p ? money(p) : L('Ücretsiz', 'Free'));
const kacSaat = n => L(`${n} saat`, n === 1 ? '1 hour' : `${n} hours`);
const dolu = (s, uzman, gun, saat, len) => s.randevular.some(r => r.uzman === uzman && r.gun === gun && saat < r.saat + r.len && r.saat < saat + len);
// Bahar’ın işleri uzun sürüyor, günde en fazla iki kişi
const bosMu = (s, uzman, gun, saat, len) => saat + len <= 19 && !dolu(s, uzman, gun, saat, len) && !(uzman === 'bahar' && s.randevular.filter(r => r.uzman === uzman && r.gun === gun).length > 1);
const ara = u => `<a href="tel:+9${u.tel.replace(/\D/g, '')}">${icon('tel')}<span><bdi>${u.tel}</bdi></span></a>`;
const yolu = (u, cls = '') => `<a class="${cls}" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(u.harita)}" target="_blank" rel="noopener">${icon('yol')}<span>${L('Yol tarifi', 'Directions')}</span></a>`;
// Arkadan görünen saç boyu
const sac = y => `<svg viewBox="0 0 80 100" aria-hidden="true"><path class="omuz" d="M9 100V79c0-13 8-17 20-20h22c12 3 20 7 20 20v21zM34 44h12v17H34z"/><path class="sac" d="M23 29a17 18 0 0 1 34 0c0 5 1 9 2 13V${y - 4}c0 4-8 5-19 5s-19-1-19-5V42c1-4 2-8 2-13z"/><path class="tel" d="M40 12v${y - 14}M31 17c-3 7-3 14-3 21v${y - 42}M49 17c3 7 3 14 3 21v${y - 42}"/></svg>`;

ORI.basla({
  id: 'guzellik', brand: 'Ayna', sector: ['Güzellik', 'Beauty'],
  init: () => ({
    form: { hizmet: 'kesim', uzman: 'defne', gun: ILK, saat: null }, boy: 'omuz', boya: 'rofle', eski: true, adim: 0, gun: ILK, hatirlat: {},
    randevular: [
      { ad: 'Ceren A.', hizmet: 'kesim', uzman: 'defne', gun: 0, saat: 10, len: 1 }, { ad: 'Nil K.', hizmet: 'fon', uzman: 'defne', gun: 0, saat: 13, len: 1 }, { ad: 'Beste Ö.', hizmet: 'renk', uzman: 'ilgin', gun: 0, saat: 11, len: 2 }, { ad: 'Lara D.', hizmet: 'isik', uzman: 'bahar', gun: 0, saat: 13, len: 3 },
      { ad: 'Sude M.', hizmet: 'kesim', uzman: 'defne', gun: 1, saat: 10, len: 1 }, { ad: 'Aslı T.', hizmet: 'bakim', uzman: 'defne', gun: 1, saat: 14, len: 1 }, { ad: 'Melis Y.', hizmet: 'renk', uzman: 'ilgin', gun: 1, saat: 10, len: 2 }, { ad: 'Deniz S.', hizmet: 'dip', uzman: 'ilgin', gun: 1, saat: 14, len: 2, not: ['Beyaz çok, iki tüp hazırla', 'Lots of grey, have two tubes ready'] }, { ad: 'Pelin G.', hizmet: 'isik', uzman: 'bahar', gun: 1, saat: 11, len: 3 },
      { ad: 'Ada V.', hizmet: 'isik', uzman: 'bahar', gun: 2, saat: 10, len: 3 }, { ad: 'Irmak F.', hizmet: 'kesim', uzman: 'defne', gun: 2, saat: 12, len: 1 }, { ad: 'Yaren B.', hizmet: 'dip', uzman: 'ilgin', gun: 2, saat: 15, len: 2 }
    ]
  }),

  yer: {
    tel: '0212 000 00 00', adres: ['Atiye Sokak, Nişantaşı', 'Atiye Sokak, Nişantaşı'], harita: 'Atiye Sokak, Nişantaşı, İstanbul',
    saat: { 2: ['10.00', '19.00'], 3: ['10.00', '19.00'], 4: ['10.00', '19.00'], 5: ['10.00', '19.00'], 6: ['10.00', '19.00'], 0: ['10.00', '19.00'] }
  },
  mesaj: {
    asil: ['randevu', ['Randevu', 'Book'], true],
    merhaba: ['Merhaba, Ayna’ya hoş geldiniz. Saçınızın gün ışığında çekilmiş bir fotoğrafını atarsanız daha doğru fiyat söyleriz.', 'Hi, welcome to Ayna. If you send a photo of your hair taken in daylight, we can give you a better price.'],
    sorular: [['Röfle için saçımın fotoğrafını atsam fiyat söyler misiniz?', 'If I send a photo, can you quote for highlights?'], ['Bugün fön için boş yeriniz var mı?', 'Any free slots for a blow-dry today?'], ['Haziranda düğünüm var, gelin saçı yapıyor musunuz?', 'I’m getting married in June. Do you do bridal hair?']],
    cevaplar: [['Fotoğrafı aldık, 5.500 civarı tutar. Uygunsa yazayım.', 'Got the photo. It’ll be around €110. Shall I book you in?'], ['Bugün 16.00 boş, geliyor musunuz?', 'We have 16:00 free today. Does that work?'], ['Daha önce kına yaktınız mı?', 'Have you ever used henna?']],
    is: {
      ad: ['Ön görüşme yaz', 'Book a consultation'], oldu: ['Takvime yazıldı', 'Added to the calendar'],
      yap(s, y) {
        const saat = SAATLER.find(t => bosMu(s, 'defne', ILK, t, 1));
        s.randevular.push({ ad: isim(y.ad), hizmet: 'gorusme', uzman: 'defne', gun: ILK, saat, len: 1, yeni: true }); s.gun = ILK;
        return { toast: L(`Defne’nin takvimine yazıldı: ${gunYaz(ILK, { weekday: 'long' })} ${saatYaz(saat)}`, `Added to Defne’s calendar: ${gunYaz(ILK, { weekday: 'long' })} ${saatYaz(saat)}`) };
      }
    },
    gelen: () => [
      { no: 'g1', ad: 'Zehra T.', saat: '09.37', m: [], form: [[['Telefon', 'Phone'], '0533 000 00 00'], [['Saçı', 'Hair'], ['Belime kadar, hiç boyanmadı', 'Down to my waist, never coloured']], [['İsteği', 'Wants'], ['20 Haziran’da düğünüm var, gelin saçı ve prova için arar mısınız?', 'My wedding is on 20 June. Could you call me about bridal hair and a trial?']]] },
      { no: 'g2', ad: 'Nil K.', saat: '09.12', m: [{ t: ['Fön kartımda kaç tane kalmıştı?', 'How many do I have left on my blow-dry card?'], saat: '09.12' }] },
      { no: 'g3', ad: 'Beste Ö.', saat: '08.55', okundu: true, m: [{ t: ['Rengi herkes sordu, annem de gelmek istiyor.', 'Everyone asked about the colour. My mum wants to come now.'], saat: '08.40' }, { b: 1, t: ['Gelsin tabii, cumartesi 11.00 boş.', 'She’s welcome. Saturday at 11:00 is free.'], saat: '08.55' }] }
    ]
  },
  geriara: {
    alan: [['ad', ['Adınız', 'Your name'], 'Zeynep A.'], ['tel', ['Telefonunuz', 'Your phone'], '0532 000 00 00', 'tel', ['Telefon', 'Phone']], ['sac', ['Saçınız nasıl?', 'What’s your hair like?'], ['Omuz hizasında, boyalı', 'Shoulder length, coloured'], 'text', ['Saçı', 'Hair']], ['istek', ['Ne yaptırmak istiyorsunuz?', 'What would you like done?'], ['Kızıldan kendi rengime dönmek istiyorum.', 'I want to go from red back to my own colour.'], 'uzun', ['İsteği', 'Wants']]],
    dugme: ['Beni arayın', 'Call me back'], acik: ['Bir saat içinde arıyoruz. Elimiz boyalıysa biraz sürebilir.', 'We’ll call within the hour. It may take a little longer if we’re in the middle of a colour.'], kapali: ['Şu an kapalıyız, salon açılınca ilk sizi arıyoruz.', 'We’re closed right now. We’ll call you first when we open.']
  },
  sorular: [
    [['Randevusuz gelsem bakar mısınız?', 'Can I come without an appointment?'], ['Fön, kâkül ve uç için çoğunlukla evet. Boyada randevu gerekiyor, en az iki saat sürüyor ve arada başka müşteri alamıyoruz.', 'For a blow-dry, a fringe or a quick trim, usually yes. For colour you need to book. It takes at least two hours and we can’t fit anyone else in.']],
    [['Başörtülüyüm, ayrı bir oda var mı?', 'I wear a headscarf. Do you have a private room?'], ['Moda’da alt katta kapılı bir odamız var, orada Bahar bakıyor. Randevu alırken not düşmeniz yeterli. Nişantaşı ve Urla tek salon, ayrı oda yok.', 'In Moda there’s a room with a door downstairs, and Bahar does your hair there. Just mention it when you book. Nişantaşı and Urla are open-plan, so there’s no private room.']],
    [['Hamileyken saç boyatabilir miyim?', 'Can I colour my hair while pregnant?'], ['Önce doktorunuza sorun. Olur derse saç derisine değmeyen röfle ya da balyaj yapabiliyoruz. Hamile olduğunuzu söyleyin, sizi kapıya yakın koltuğa alalım, orada koku az oluyor.', 'Please ask your doctor first. If they say it’s fine, we can do highlights or balayage that don’t touch the scalp. Tell us when you arrive and we’ll seat you by the door, where the smell is lighter.']],
    [['Kendi boyamı getirebilir miyim?', 'Can I bring my own colour?'], ['Getirmeyin lütfen. İçinde ne olduğunu bilmediğimiz boya tutmazsa düzeltmesi size daha pahalıya geliyor.', 'We’d rather you didn’t. If a product we don’t know goes wrong, putting it right costs you more.']],
    [['Erkek saçı kesiyor musunuz?', 'Do you cut men’s hair?'], ['Urla’da Ilgın kesiyor, 900 lira. Nişantaşı ve Moda’da kesmiyoruz.', 'Ilgın does in Urla, for €18. We don’t in Nişantaşı or Moda.']],
    [['Gelemeyeceğim, ne yapayım?', 'I can’t make it. What should I do?'], ['Bir gün önceden haber verin, başka güne alalım. Haber vermeden iki kere gelmeyenden sonraki boya randevusunda kapora istiyoruz.', 'Let us know a day before and we’ll move it. If someone misses two bookings without telling us, we ask for a deposit on the next colour appointment.']]
  ],

  site: () => `
    ${yer.serit(go('ay-salon', L('Moda ve Urla salonları', 'Moda and Urla salons')))}
    <header class="ay-ust"><a href="#ay-giris" data-go="ay-giris" class="ay-logo">Ayna</a>${menu([go('ay-hesap', L('Boya kaça çıkar?', 'What will colour cost?')), go('ay-liste', L('Fiyat listesi', 'Price list')), go('ay-salon', L('Salonlar', 'Salons')), go('ay-soru', L('Sorular', 'Questions'))], btn('randevu', '', L('Randevu al', 'Book an appointment'), 'ay-dugme'), `${yer.ara('ay-tel')}<br>${L('Salı–Pazar 10.00–19.00, pazartesi kapalı', 'Tue–Sun 10:00–19:00, closed Monday')}`)}${yer.ara('ay-tel')}${btn('randevu', '', L('Randevu al', 'Book'), 'ay-dugme')}${menuBtn()}</header>
    <main>
    <section class="ay-giris" id="ay-giris"><div class="ay-gyazi"><h1>${words(L('Nişantaşı, Moda\nve Urla’da\nkadın kuaförü', 'Hair salons in\nNişantaşı, Moda\nand Urla'))}</h1><p>${L('Boya ve röfle için önce ücretsiz görüşüyoruz. Saçınıza bakıp ne kadar süreceğini, kaça çıkacağını söylüyoruz. Aklınıza yatmazsa kahvenizi içip gidiyorsunuz.', 'For colour, come in for a free chat first. We look at your hair and tell you how long it will take and what it will cost. If you’re not convinced, finish your coffee and off you go.')}</p><div class="y-dugmeler">${btn('randevu', '', `${icon('takvim')}${L('Randevu al', 'Book an appointment')}`, 'ay-dugme')}${yer.yaz('ay-dugme cizgi', L('Fotoğraf atıp sorun', 'Send a photo and ask'))}</div>${part('yakin', 'div', 'ay-yakin')}</div>
      <figure>${img('guzellik/defne-ayna', L('Defne salonda, aynanın karşısında gülümsüyor', 'Defne smiling into the salon mirror'), '', true)}<figcaption>${L('Defne, Nişantaşı salonunda', 'Defne at the Nişantaşı salon')}</figcaption></figure></section>

    <section class="ay-hesap" id="ay-hesap"><div class="kap"><h2 data-gel>${L('Boya kaça çıkar?', 'What will colour cost?')}</h2><p class="ay-altyazi" data-gel>${L('Telefonda sorduğumuz üç şeyi buraya koyduk. Çıkan rakam salonda söyleyeceğimize yakın oluyor.', 'These are the three things we ask on the phone. The number you get is close to what we’d quote in the salon.')}</p>${part('hesap', 'div', 'ay-kart')}</div></section>

    <section class="ay-liste kap" id="ay-liste"><div class="ay-lyazi"><h2 data-gel>${L('Fiyat listesi', 'Price list')}</h2><p class="ay-altyazi" data-gel>${L('Üç salonda da aynı. KDV dahil, kart geçiyor.', 'The same in all three salons. VAT included, cards accepted.')}</p><figure data-gel>${img('guzellik/folyo', L('Ilgın, bir müşterinin saçına folyoyla boya sürüyor', 'Ilgın applying colour with foils'))}<figcaption>${L('Urla salonu, Ilgın folyo sararken', 'Ilgın wrapping foils in Urla')}</figcaption></figure></div>
      <div class="ay-tablo">${LISTE.map(([baslik, satirlar]) => `<section data-gel><h3>${L(...baslik)}</h3><ul>${satirlar.map(([ad, not, p, den, id]) => `<li><b>${L(...ad)}</b><i></i><strong>${p ? den ? L(`${money(p)}’den`, `from ${money(p)}`) : money(p) : L('Sorun', 'Ask us')}</strong><small>${L(...not)}</small>${id ? btn('randevu', id, id === 'gorusme' ? L('Görüşmeye gelin', 'Come in first') : L('Randevu', 'Book')) : yer.yaz('', L('Yazın', 'Message us'), L(`${ad[0]} için yazıyorum, `, `I’m writing about: ${ad[1]}. `))}</li>`).join('')}</ul></section>`).join('')}</div></section>

    <section class="ay-once"><figure>${img('guzellik/gorusme', L('Bahar, koltukta oturan müşteriyle konuşuyor', 'Bahar talking with a customer in the chair'))}<figcaption>${L('Moda salonu. Bahar ilk kez gelen bir müşteriyle ne yapacaklarını konuşuyor.', 'The Moda salon. Bahar and a first-time customer working out what to do.')}</figcaption></figure>
      <div><h2 data-gel>${L('Boyaya gelmeden önce', 'Before you come for colour')}</h2><ul>${[[L('Saçınızı bir gün önce yıkayın.', 'Wash your hair the day before.'), L('Aynı gün yıkanan saç derisi boyada daha çok yanıyor.', 'A freshly washed scalp stings more.')], [L('Kına yaktıysanız söyleyin.', 'Tell us if you’ve used henna.'), L('Üstüne açıcı gelince saç kopabiliyor. Bir yıl önce yaktıysanız da söyleyin.', 'Bleach on top of henna can snap the hair, even a year later.')], [L('Beğenmediğiniz rengin de fotoğrafını getirin.', 'Bring photos of colours you don’t like, too.'), L('“Sarı olsun” diyen on kişi on ayrı renk istiyor.', 'Ten people asking for “blonde” want ten different colours.')], [L('Telefon şarjınızı yanınıza alın.', 'Bring your phone charger.'), L('Röfle üç saatten kısa sürmüyor. Çay, kahve ve priz var.', 'Highlights never take less than three hours. We have tea, coffee and sockets.')], [L('İki gün yıkamayın.', 'Don’t wash it for two days after.'), L('Boya otursun. Sonrasında ılık su yeter, özel şampuan almanız şart değil.', 'Let the colour settle. After that lukewarm water is fine, and you don’t need a special shampoo.')]].map(([b, k]) => `<li data-gel><p><b>${b}</b> ${k}</p></li>`).join('')}</ul></div></section>

    <section class="ay-isler kap"><h2 data-gel>${L('Son yaptıklarımızdan', 'Some recent work')}</h2><p class="ay-altyazi" data-gel>${L('Altına ne yaptığımızı, kaç saat sürdüğünü ve kaça çıktığını yazdık.', 'With what we did, how long it took and what it cost.')}</p><ul>${ISLER.map(([f, ad, ne, sa, p, kim], i) => `<li data-gel style="--i:${i}">${img(`guzellik/${f}`, L(...ad), f)}<p class="ay-tutar"><b>${money(p)}</b>${kacSaat(sa)}</p><h3>${L(...ad)}</h3><p>${L(...ne)}</p><small>${virgullu([uz(kim).ad, uz(kim).salon])}</small></li>`).join('')}</ul></section>

    <section class="ay-isik">${loop('guzellik/isik', 'dolu')}<div class="kap"><h2 data-gel>${L('Rengi beğenmezseniz yedi gün içinde uğrayın', 'Not happy with the colour? Come back within seven days')}</h2><p data-gel>${L('Evde, gün ışığında farklı görünebiliyor. Tonu ücretsiz düzeltiyoruz. Bambaşka bir renge geçmek isterseniz o yeni boya sayılıyor.', 'It can look different at home in daylight. We’ll adjust the tone for free. Changing to a completely different colour counts as a new job.')}</p></div></section>

    <section class="ay-salon kap" id="ay-salon"><h2 data-gel>${L('Üç salonda dokuz kişiyiz', 'Three salons, nine of us')}</h2><p class="ay-altyazi" data-gel>${L('Her salonun başında biri var. İnternetten aldığınız randevu onun takvimine yazılıyor.', 'Each salon has someone in charge, and online bookings go straight into their calendar.')}</p><ul>${UZMAN.map((u, i) => `<li data-gel style="--i:${i}"><figure>${img(u.foto, L(`${u.ad}, ${u.salon} salonunda`, `${u.ad} at the ${u.salon} salon`))}${img(u.kose, '', 'kose')}</figure><h3>${u.salon}</h3><p class="ay-kim">${virgullu([`<b>${u.ad}</b>`, L(...u.isi)])}</p><p>${L(...u.kim)}</p><p class="ay-adres"><b>${u.sokak}.</b> ${L(...u.yol)}</p><div class="ay-ulas">${ara(u)}${yolu(u)}</div>${btn('uzmanla', u.id, L(`${u.ad} ile randevu al`, `Book with ${u.ad}`), 'ay-dugme')}</li>`).join('')}</ul></section>

    <section class="ay-defne"><div class="kap"><figure data-gel>${img('guzellik/defne-salon', L('Defne, Nişantaşı salonunda koltuğun yanında', 'Defne by the chair in the Nişantaşı salon'))}</figure><div><h2 data-gel>${L('2012’de iki koltukla başladım', 'I started with two chairs in 2012')}</h2><blockquote data-gel><p>${L('Atiye Sokak’taki dükkânı tuttuğumda içinden eski bir ayna çıktı, camı çatlaktı. Yenisine param yetmedi, bir yıl onunla çalıştım. Salonun adı oradan geliyor.', 'When I rented the shop on Atiye Sokak there was an old mirror inside, with a crack in it. I couldn’t afford a new one, so I worked with it for a year. That’s where the name comes from. Ayna means mirror.')}</p><p>${L('Bahar yanımda çırak olarak başladı, şimdi Moda’ya bakıyor. Ilgın Urlalı, memleketine dönmek isteyince orada da bir salon açtık. “Saçınız gayet güzel, bu ay boyatmayın” deyip geri gönderdiğimiz müşteri de oluyor.', 'Bahar started here as an apprentice and now runs Moda. Ilgın is from Urla and wanted to move back, so we opened a salon there too. Sometimes we tell people their hair looks fine and send them home without colouring it.')}</p><footer>${L('Defne, 14 yıldır kuaför', 'Defne, a hairdresser for 14 years')}</footer></blockquote></div></div></section>

    <section class="ay-yorum kap"><h2 data-gel>${L('Müşteri yorumları', 'From our customers')}</h2><ul>${YORUM.map(([m, ad, kim], i) => `<li data-gel style="--i:${i}"><p>${L(...m)}</p><footer><b>${isim(ad)}</b> ${uz(kim).salon}</footer></li>`).join('')}</ul></section>

    <section class="ay-soru kap" id="ay-soru"><div><h2 data-gel>${L('Sık sorulanlar', 'Common questions')}</h2>${loop('guzellik/kesim')}</div>${part('sorular')}</section>
    ${yer.bolum({
      id: 'ay-iletisim', dugme: ['ay-dugme', 'ay-dugme cizgi'], baslik: L('Nişantaşı salonu', 'The Nişantaşı salon'), yazi: L('Atiye Sokak, zemin kat. Vitrinde yuvarlak bir ayna var.', 'Atiye Sokak, ground floor. Look for the round mirror in the window.'),
      yollar: [['M', L('<b>Metro:</b> Osmanbey, Rumeli Caddesi çıkışı, yürüyerek 10 dakika', '<b>Metro:</b> Osmanbey, Rumeli Caddesi exit, 10 minutes on foot')], ['P', L('<b>Araba:</b> Köşedeki otopark, iki saati 250 lira. Boyaya geldiyseniz fişi getirin, biz ödüyoruz', '<b>Car:</b> the car park on the corner, €5 for two hours. If you’re having colour, bring the ticket and we’ll pay it')]],
      form: [L('Biz sizi arayalım', 'We’ll call you'), L('Numaranızı bırakın, saçınızı iki cümleyle anlatın. Salondan arayıp fiyatı ve boş günleri söyleyelim.', 'Leave your number and describe your hair in a sentence or two. Someone from the salon will call with a price and free days.')]
    })}
    </main>
    ${yer.alt(L('Nişantaşı, Moda ve Urla’da kadın kuaförü. Kesim, boya, röfle, bakım ve gelin saçı.', 'Hair salons in Nişantaşı, Moda and Urla. Cuts, colour, highlights, treatments and bridal hair.'), [[L('Salonlar', 'Salons'), UZMAN.map(u => `<a href="tel:+9${u.tel.replace(/\D/g, '')}"><span>${u.salon}<br><bdi>${u.tel}</bdi></span></a>`)], [L('Bu sayfada', 'On this page'), [go('ay-hesap', L('Boya kaça çıkar?', 'What will colour cost?')), go('ay-liste', L('Fiyat listesi', 'Price list')), go('ay-soru', L('Sık sorulanlar', 'Common questions')), btn('randevu', '', L('Randevu al', 'Book an appointment'))]], [L('Saatler', 'Hours'), [L('Salı–Pazar 10.00–19.00', 'Tue–Sun 10:00–19:00'), L('Pazartesi kapalı', 'Closed on Mondays'), '<bdi>@aynasalon</bdi>']]])}`,

  parts: {
    // İlk açık gün için her salondan bir boş saat
    yakin: s => {
      const bos = UZMAN.map(u => [u, SAATLER.find((t, i) => i > 1 && bosMu(s, u.id, ILK, t, 1))]).filter(x => x[1]);
      return bos.length ? `<p>${L(`${gunYaz(ILK, { weekday: 'long' })} için boş saatler`, `Free on ${gunYaz(ILK, { weekday: 'long' })}`)}</p><div>${bos.map(([u, t]) => btn('saatte', `${u.id}:${t}`, `<b>${saatYaz(t)}</b><span>${u.salon}<small>${u.ad}</small></span>`)).join('')}</div>` : '';
    },
    hesap: s => {
      const is = BOYA.find(b => b.id === s.boya), h = hz(is.hizmet), b = boy(s.boy), p = is.p || tutar(h, s.boy);
      const konu = L(`Merhaba, saçım ${b.cumle[0]}, ${s.eski ? 'üstünde eski boya var' : 'hiç boyanmadı'}. ${is.istek[0]}`, `Hi, my hair is ${b.cumle[1]} and ${s.eski ? 'has old colour on it' : 'has never been coloured'}. ${is.istek[1]}`);
      return `<div class="ay-uc"><fieldset><legend>${L('Saçınız ne kadar uzun?', 'How long is your hair?')}</legend><div class="ay-boylar">${BOY.map(x => btn('hesap', `boy:${x.id}`, `${sac(x.y)}<span>${L(...x.ad)}</span>`, '', `aria-pressed="${s.boy === x.id}"`)).join('')}</div></fieldset>
          <fieldset><legend>${L('Daha önce boyandı mı?', 'Has it been coloured before?')}</legend><div class="ay-cipler">${[[true, L('Evet, üstünde boya var', 'Yes, there’s colour on it')], [false, L('Hiç boyanmadı', 'Never')]].map(([v, ad]) => btn('hesap', `eski:${v ? 1 : ''}`, ad, '', `aria-pressed="${s.eski === v}"`)).join('')}</div></fieldset>
          <fieldset><legend>${L('Ne istiyorsunuz?', 'What would you like?')}</legend><div class="ay-cipler">${BOYA.map(x => btn('hesap', `boya:${x.id}`, L(...x.ad), '', `aria-pressed="${s.boya === x.id}"`)).join('')}</div></fieldset></div>
        <div class="ay-sonuc" aria-live="polite"><h3>${L(...is.ad)}</h3><p class="ay-rakam">${is.p ? L(`${money(p)} <small>ve üstü</small>`, `<small>from</small> ${money(p)}`) : L(`${money(p)} <small>civarı</small>`, `<small>around</small> ${money(p)}`)}</p><p class="ay-sure">${icon('saat')}${is.p ? L('İki seans, her biri dört beş saat', 'Two sessions of four or five hours') : L(`Yaklaşık ${uzunluk(h, s.boy)} saat`, `About ${kacSaat(uzunluk(h, s.boy))}`)}</p><p class="ay-soz">${L(...(s.eski ? is.var : is.hic))}</p><p class="ay-bakan">${img(uz(is.kim[0]).foto, uz(is.kim[0]).ad)}<span>${L(...is.kim[1])}</span></p>
          <div class="y-dugmeler">${btn('randevu', is.hizmet, is.p ? L('Ücretsiz görüşmeye gel', 'Book a free consultation') : L('Bu iş için randevu al', 'Book this'), 'ay-dugme acik')}${yer.yaz('ay-dugme cizgi', L('Fotoğrafla sorun', 'Ask with a photo'), konu)}</div></div>`;
    }
  },
  layers: {
    randevu: s => {
      const f = s.form, h = hz(f.hizmet), u = uz(f.uzman), len = uzunluk(h, s.boy);
      const bas = [L('Hizmet', 'Service'), L('Salon ve saat', 'Salon and time'), L('Bilgileriniz', 'Your details')];
      const govde = [
        () => `<div class="ay-secim">${HIZMET.map(x => btn('sec', `hizmet:${x.id}`, `${img(x.foto)}<span><strong>${hAd(x)}</strong><small>${kacSaat(uzunluk(x, s.boy))}</small></span><b>${kacPara(tutar(x, s.boy))}</b>`, '', `aria-pressed="${f.hizmet === x.id}"`)
          + (x === h && x.boy ? `<div class="ay-cipler" role="group" aria-label="${L('Saçınızın boyu', 'Hair length')}">${BOY.map(b => btn('hesap', `boy:${b.id}`, L(...b.ad), '', `aria-pressed="${s.boy === b.id}"`)).join('')}</div>` : '')).join('')}</div>`,
        () => { const acik = SAATLER.filter(t => bosMu(s, f.uzman, f.gun, t, len)); return `<div class="ay-uzman">${UZMAN.map(x => btn('sec', `uzman:${x.id}`, `${img(x.foto)}<strong>${x.salon}</strong><small>${virgullu([x.ad, L(...x.isi)])}</small>`, '', `aria-pressed="${f.uzman === x.id}"`)).join('')}</div>
          <div class="ay-gunler">${[0, 1, 2, 3, 4].map(i => i + ILK).map(g => btn('sec', `gun:${g}`, `<small>${gunYaz(g, { weekday: 'short' })}</small><strong>${gunYaz(g, { day: 'numeric' })}</strong>`, '', `aria-pressed="${f.gun === g}"`)).join('')}</div>
          <div class="ay-saatler">${SAATLER.map(t => btn('sec', `saat:${t}`, saatYaz(t), '', `aria-pressed="${f.saat === t}" ${acik.includes(t) ? '' : 'disabled'}`)).join('')}</div>
          <p class="ay-dipnot">${acik.length ? L(`Bugün gelmek isterseniz arayın: ${u.tel}`, `Want to come in today? Call ${u.tel}`) : L(`${u.ad} o gün dolu. Başka güne bakın ya da ${u.tel} numarasını arayın.`, `${u.ad} is fully booked that day. Try another day or call ${u.tel}.`)}</p>`; },
        () => `<form class="ay-form" data-submit="kaydet"><label>${L('Adınız', 'Your name')}<input name="ad" maxlength="40" autocomplete="off" placeholder="${L('Zeynep A.', 'Emma W.')}"></label><label>${L('Telefonunuz', 'Your phone')}<input name="tel" inputmode="tel" maxlength="20" autocomplete="off" placeholder="0532 000 00 00"></label><label>${L('Bize bir notunuz var mı? (isteğe bağlı)', 'Anything we should know? (optional)')}<input name="not" maxlength="80" autocomplete="off" placeholder="${L('Örneğin ayrı oda istiyorum', 'For example, I’d like the private room')}"></label><p>${L('Örnek sitedir, bilgileriniz kaydedilmez.', 'Sample site. Your details aren’t saved.')}</p><button class="ay-dugme">${L('Randevuyu onayla', 'Confirm booking')}</button></form>`,
        () => `<div class="ay-tamam"><h2>${virgullu([L('Randevunuz alındı', 'You’re booked'), isim(f.ad)])}</h2><p>${L(`${u.salon}, ${u.sokak}. ${u.ad} sizi bekliyor olacak. Bir gün önce mesaj atıp hatırlatıyoruz, gelemeyecekseniz o mesaja yazmanız yeterli.`, `${u.salon}, ${u.sokak}, with ${u.ad}. We’ll text you the day before. If you can’t make it, just reply to that message.`)}</p><div class="y-dugmeler">${btn('close', '', L('Tamam', 'Done'), 'ay-dugme')}${yolu(u, 'ay-dugme cizgi')}</div></div>`
      ][s.adim]();
      return { type: 'pencere', label: L('Randevu', 'Booking'), html: `<div class="ay-randevu"><aside>${img(s.adim ? u.foto : h.foto)}<div><strong>${hAd(h)}</strong><span>${s.adim ? virgullu([u.salon, u.ad]) : kacSaat(len)}</span>${f.saat ? `<span>${virgullu([gunYaz(f.gun, { weekday: 'long', day: 'numeric', month: 'long' }), saatYaz(f.saat)])}</span>` : ''}<b>${kacPara(tutar(h, s.boy))}</b></div></aside>
        <div class="ay-adimlar">${s.adim < 3 ? `<ol>${bas.map((b, i) => `<li ${i === s.adim ? 'aria-current="step"' : ''}>${b}</li>`).join('')}</ol>` : ''}${govde}
        ${s.adim < 3 ? `<div class="ay-ileri">${s.adim ? btn('geri', '', L('Geri', 'Back'), 'ay-alti') : ''}${s.adim < 2 ? btn('ileri', '', L('Devam', 'Continue'), 'ay-dugme', s.adim === 1 && !f.saat ? 'disabled' : '') : ''}</div>` : ''}</div></div>` };
    }
  },

  act: {
    hesap(s, a) { const [k, v] = a.split(':'); s[k] = k === 'eski' ? !!v : v; if (k === 'boy') s.form.saat = null; },
    randevu(s, id) { if (id) s.form.hizmet = id; s.form.saat = null; s.adim = id ? 1 : 0; s.layer = { name: 'randevu' }; },
    uzmanla(s, id) { s.form.uzman = id; s.form.saat = null; s.adim = 0; s.layer = { name: 'randevu' }; },
    // Baştaki boş saat düğmesi: salon ve saat hazır gelir, hizmet seçilir
    saatte(s, a) { const [uzman, saat] = a.split(':'); Object.assign(s.form, { hizmet: 'kesim', uzman, gun: ILK, saat: +saat }); s.adim = 0; s.layer = { name: 'randevu' }; },
    sec(s, a) {
      const [k, v] = a.split(':'), f = s.form;
      f[k] = k === 'gun' || k === 'saat' ? +v : v;
      if (f.saat && !bosMu(s, f.uzman, f.gun, f.saat, uzunluk(hz(f.hizmet), s.boy))) f.saat = null;
    },
    ileri(s) { s.adim++; }, geri(s) { s.adim--; },
    kaydet(s, v) {
      const f = s.form; f.ad = v.ad.trim() || L('Zeynep A.', 'Emma W.');
      s.randevular.push({ ad: f.ad, hizmet: f.hizmet, uzman: f.uzman, gun: f.gun, saat: f.saat, len: uzunluk(hz(f.hizmet), s.boy), boy: s.boy, not: v.not.trim(), yeni: true });
      s.gun = f.gun; s.adim = 3;
      return { toast: L('Randevunuz alındı', 'Your appointment is booked'), panel: true };
    },
    gunSec(s, g) { s.gun = +g; },
    hatirlat(s, ad) { s.hatirlat[ad] = true; return { toast: L(`${ad} için hatırlatma mesajı gönderildi`, `Reminder sent to ${ad}`) }; }
  },

  panel: {
    name: ['Randevu defteri', 'Appointment book'], hint: ['Üç salonun randevuları tek takvimde. Pazartesileri kapalı.', 'All three salons in one calendar. Closed on Mondays.'],
    tabs: [['takvim', ['Takvim', 'Calendar']], ['musteri', ['Müşteriler', 'Clients']], ['rapor', ['Raporlar', 'Reports']]],
    view: {
      takvim: s => { const l = s.randevular.filter(r => r.gun === s.gun); return `<div class="p-bas"><div><h1>${gunYaz(s.gun, { weekday: 'long', day: 'numeric', month: 'long' })}</h1><p>${L(`${l.length} randevu, beklenen ciro`, `${l.length} bookings, expected revenue`)} ${money(l.reduce((t, r) => t + tutar(hz(r.hizmet), r.boy), 0))}</p></div><div class="ay-pgun">${[0, 1, 2, 3, 4, 5].map(g => btn('gunSec', g, ACIK[g] ? gunYaz(g, { weekday: 'short', day: 'numeric' }) : L('Bugün', 'Today'), 'p-dugme', `aria-pressed="${s.gun === g}"`)).join('')}</div></div>
        <div class="kutu ay-takvim"><div class="ay-tsaat">${SAATLER.map((t, i) => `<span style="grid-row:${i + 2}">${saatYaz(t)}</span>`).join('')}</div>${UZMAN.map(u => `<div class="ay-tkol"><h2>${img(u.foto)}<span>${u.salon}<small>${u.ad}</small></span></h2>${SAATLER.map((t, i) => `<i style="grid-row:${i + 2}"></i>`).join('')}${l.filter(r => r.uzman === u.id).map(r => `<article class="${r.yeni ? 'yeni-kart' : ''}" style="grid-row:${r.saat - 8}/span ${r.len}"><b>${isim(r.ad)}</b><span>${hAd(hz(r.hizmet))}</span>${r.not ? `<em>${isim(r.not)}</em>` : ''}</article>`).join('')}</div>`).join('')}</div>`; },
      musteri: s => `<div class="p-bas"><div><h1>${L('Müşteriler', 'Clients')}</h1><p>${L('Yaklaşan randevular ve hatırlatmalar', 'Upcoming bookings and reminders')}</p></div></div><div class="kutu tablo"><table><thead><tr><th>${L('Müşteri', 'Client')}</th><th>${L('Randevu', 'Booking')}</th><th>${L('Durum', 'Status')}</th><th></th></tr></thead><tbody>${s.randevular.filter(r => ACIK[r.gun] > 0).sort((a, b) => a.gun - b.gun || a.saat - b.saat).map(r => `<tr><td><b>${isim(r.ad)}</b><small>${virgullu([uz(r.uzman).salon, uz(r.uzman).ad])}</small></td><td>${hAd(hz(r.hizmet))}<small>${virgullu([gunYaz(r.gun), saatYaz(r.saat)])}</small></td><td>${s.hatirlat[r.ad] ? tag(L('Hatırlatıldı', 'Reminded'), 'iyi') : r.yeni ? tag(L('İnternetten aldı', 'Booked online'), 'yeni') : tag(L('Onaylı', 'Confirmed'))}</td><td class="sag">${btn('hatirlat', esc(r.ad), L('Hatırlat', 'Remind'), 'p-dugme', s.hatirlat[r.ad] ? 'disabled' : '')}</td></tr>`).join('')}</tbody></table></div>`,
      rapor: s => { const n = s.randevular.length - 12, son = [0, -1, -2, -3, -4, -5, -6].filter(g => !pazartesi(g)).slice(0, 6).reverse(); return `<div class="p-bas"><div><h1>${L('Bu hafta', 'This week')}</h1><p>${L('Nişantaşı, Moda ve Urla toplamı', 'Nişantaşı, Moda and Urla combined')}</p></div></div>${kpi([[L('Randevu', 'Bookings'), num(184 + n)], [L('İnternetten alınan', 'Booked online'), L('%68', '68%')], [L('Randevusuna gelmeyen', 'No-shows'), L('%3', '3%'), L('geçen ay %11', '11% last month')], [L('Koltuk doluluğu', 'Chair occupancy'), L('%82', '82%')]])}
        <div class="p-izgara"><div class="s7">${bars(L('Günlük randevu', 'Bookings per day'), son.map((g, i) => [day(g, { weekday: 'short' }), [22, 26, 31, 38, 41, 26 + n][i]]))}</div><div class="s5">${ranks(L('Hizmete göre', 'By service'), [['kesim', 64], ['fon', 48], ['dip', 31], ['renk', 14], ['isik', 14], ['bakim', 9], ['gorusme', 4]].map(([id, x]) => [hAd(hz(id)), x]))}</div></div>`; }
    }
  },
  film: {
    sesler: ['tr', 'en', 'ru', 'ar'],
    title: ['Ayna Instagram reklamı', 'Ayna Instagram ad'], text: ['Nişantaşı, Moda ve Urla’da oturanlara gösteriliyor. Tıklayan randevu sayfasına gidiyor.', 'Shown to people who live in Nişantaşı, Moda and Urla. Tapping it opens the booking page.'],
    muzik: 'Beauty Flow',
    ses: ['Saçınızı boyatmak istiyorsunuz ama kaça çıkacağını bilmiyor musunuz? Ayna’da önce saçınıza bakıyor, fiyatı söylüyoruz. Aklınıza yatmazsa yaptırmazsınız, ön görüşme ücretsiz. Nişantaşı, Moda ve Urla’dayız.', 'Want to colour your hair, but not sure what it’ll cost? At Ayna we look at your hair first and give you a price. The consultation is free, and if you change your mind, that’s fine. We’re in Nişantaşı, Moda and Urla.'],
    post: ['Hafta sonu saatleri hemen doluyor. Boya ya da balyaj düşünüyorsanız hafta içi daha rahat oluyor 😊 Boş saatler profildeki linkte. #aynasalon #nişantaşıkuaför', 'Weekends book up quickly. If you’re thinking of colour or balayage, weekdays are easier 😊 Free slots at the link in bio. #aynasalon'],
    scenes: [{ text: ['Boya kaça çıkar?', 'What will colour cost?'], shot: ['Salonda hazırlık', 'Getting ready'] }, { text: ['Önce saçınıza bakıyoruz', 'We look at your hair first'], shot: ['Saç kesimi', 'Haircut'] }, { text: ['Ön görüşme ücretsiz', 'Free consultation'], shot: ['Fön', 'Blow-dry'] }, { text: ['Kesim ve fön 1.500 TL', 'Cut and blow-dry €30'], shot: ['Uçlara şekil', 'Styling the ends'] }, { text: ['Tek renk boya 3.500 TL', 'Full colour €70'], shot: ['Sonuç', 'The result'] }, { text: ['Randevular sitemizde', 'Book on our website'], small: ['Nişantaşı, Moda, Urla', 'Nişantaşı, Moda, Urla'], cta: ['Randevu al', 'Book now'], shot: ['Randevu ekranı', 'Booking screen'] }]
  }
});
