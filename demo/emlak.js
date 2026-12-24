// Eşik: Alsancak'ta yeşil doğramalı bir emlak dükkânı, Karaköy'de de küçük bir ofisi var. İlanlar vitrine asılı kâğıtlar gibi durur.
// Siteden istenen yer gösterme paneldeki müşteri takibine düşer; gezenlerin ne dediği her cuma ev sahibine yazılan rapora işlenir.

// enerji: enerji kimliğindeki harf, bankanın verebileceği en yüksek krediyi belirler. not: kâğıda keçeli kalemle yazılan. aci: ilanın altına yazdığımız kusuru
const ILAN = [
  { id: 'a', no: 'E-214', tip: 'satilik', semt: 'Mavişehir', il: 'İzmir', oda: '3+1', yat: 3, m2: 142, kat: '7 / 12', yil: 2021, enerji: 'B', aidat: 4250, p: 18500000, kisi: 'selim', video: 'gezinti', tr: 'Sitede köşe daire', en: 'Corner flat with parking',
    trD: 'Mutfağı salona açık, güneybatıya bakıyor. Sitede kapalı otopark ve gece gündüz güvenlik var. Krediye uygun, takas düşünülmüyor.', enD: 'The kitchen opens onto the living room and the flat faces south-west. There’s covered parking and security around the clock. Mortgage eligible.',
    aci: ['Öğleden sonra salona güneş vuruyor, yazın klimasız durulmuyor. Karşı parsel boş, ileride oraya da bina yapılabilir.', 'The living room gets the full afternoon sun, so you’ll need the air conditioning in summer. The plot opposite is empty and could be built on.'],
    not: ['Cumartesi 14.00’te evdeyiz', 'Open house, Sat 14:00'], foto: ['a1', 'a2', 'a3', 'dis1'], yakin: [[['Tramvay', 'Tram'], 4], [['Okul', 'School'], 6], [['Vapur iskelesi', 'Ferry pier'], 9]], sahip: ['Neşe T.', 'Neşe T.'], anahtar: ['Ofiste, 2 numaralı çivide', 'At the office, hook 2'], gun: 34 },
  { id: 'b', no: 'E-198', tip: 'satilik', semt: 'Alsancak', il: 'İzmir', oda: '3+1', yat: 3, m2: 165, kat: '2 / 5', yil: 1968, enerji: 'D', aidat: 1250, p: 22000000, kisi: 'nehir', tr: 'Şömineli, yüksek tavanlı daire', en: 'High-ceilinged flat with a fireplace',
    trD: 'İçi 2023’te baştan yapıldı, elektrik ve su tesisatı da değişti. Doğalgaz kombili. Yatak odaları arka tarafa bakıyor.', enD: 'Fully redone in 2023, wiring and plumbing included. Gas boiler. The bedrooms are at the back.',
    aci: ['Asansör yok, kapıdan daireye 41 basamak saydık. Cuma ve cumartesi gecesi salona sokağın sesi geliyor.', 'There’s no lift. We counted 41 steps from the street to the door. On Friday and Saturday nights you can hear the street from the living room.'],
    not: ['Asansör yok, 41 basamak', 'No lift, 41 steps'], foto: ['b1', 'b2', 'b3', 'dis2'], yakin: [[['Pazar', 'Market'], 3], [['Kordon', 'Waterfront'], 5], [['Metro', 'Metro'], 7]], sahip: ['Ferhan K.', 'Ferhan K.'], anahtar: ['Alt kattaki terzide', 'With the tailor downstairs'], gun: 71 },
  { id: 'c', no: 'E-221', tip: 'satilik', semt: 'Urla', il: 'İzmir', oda: '4+1', yat: 4, m2: 310, kat: ['2 katlı', '2 floors'], yil: 2019, enerji: 'B', aidat: 0, p: 48000000, kisi: 'nehir', video: 'salon', tr: 'Bahçeli müstakil ev', en: 'Detached house with a garden',
    trD: '900 m² bahçe içinde, üç banyolu. Yerden ısıtmalı, çatıda güneş paneli var. Bahçeye iki araba giriyor.', enD: 'Set in a 900 m² garden, with three bathrooms. Underfloor heating and solar panels on the roof. There’s room for two cars.',
    aci: ['Kışın yolu karanlık, markete arabayla altı dakika. Bahçe kendi kendine durmuyor, haftada bir bahçıvan geliyor.', 'The road is dark in winter and the shop is six minutes by car. The garden won’t look after itself. A gardener comes once a week.'],
    not: ['İncir, nar, limon var', 'Fig, pomegranate, lemon'], foto: ['c3', 'c1', 'c2'], yakin: [[['Otoyol', 'Motorway'], 6], [['Sanat Sokağı', 'Art Street'], 8], [['Sahil', 'Beach'], 11]], araba: true, sahip: ['Uğur ve Pelin S.', 'Uğur and Pelin S.'], anahtar: ['Bahçe kapısındaki kutuda', 'In the box on the garden gate'], gun: 20 },
  { id: 'e', no: 'E-230', tip: 'kiralik', semt: 'Moda', il: 'İstanbul', oda: '2+1', yat: 2, m2: 110, kat: '4 / 6', yil: 2016, enerji: 'C', aidat: 3500, p: 65000, kisi: 'arda', tr: 'Eşyalı daire', en: 'Furnished flat',
    trD: 'Mobilyası ve beyaz eşyası içinde. Aidata ısınma dahil. İki kira depozito. Ev sahibi kedi köpek için sorun çıkarmıyor.', enD: 'It comes with furniture and appliances, and the service charge covers heating. Two months’ deposit. The owner is fine with cats and dogs.',
    aci: ['Ev sahibi yurt dışında, sözleşmeyi vekili imzalıyor. En az bir yıllık kiracı istiyor.', 'The owner lives abroad, so a representative signs the lease. They want a tenant for at least a year.'],
    not: ['Kedi köpek olur', 'Pets are fine'], foto: ['e1', 'e2', 'e3'], yakin: [[['Park', 'Park'], 3], [['Moda sahili', 'Moda shore'], 5], [['Metro', 'Metro'], 10]], sahip: ['Demir A.', 'Demir A.'], anahtar: ['Kapıcı Hasan’da', 'With Hasan, the caretaker'], gun: 6 },
  { id: 'f', no: 'E-233', tip: 'kiralik', semt: 'Bostanlı', il: 'İzmir', oda: '2+1', yat: 2, m2: 95, kat: '5 / 8', yil: 2022, enerji: 'B', aidat: 2750, p: 40000, kisi: 'selim', tr: 'Balkonlu, sıfır daire', en: 'New flat with a balcony',
    trD: 'Bina yeni bitti, dairede oturan olmadı. Asansör ve kapalı otopark var. İki kira depozito.', enD: 'The building has just been finished and nobody has lived here yet. Lift and covered parking. Two months’ deposit.',
    aci: ['Üst katta hâlâ tadilat var, hafta içi gündüz matkap sesi geliyor.', 'They’re still working on the flat above, so expect some drilling on weekdays.'],
    not: ['Sıfır, oturan olmadı', 'Never lived in'], foto: ['f2', 'f1', 'f3'], yakin: [[['Tramvay', 'Tram'], 3], [['Sahil', 'Shore'], 4], [['Çarşamba pazarı', 'Wednesday market'], 8]], sahip: ['Gülay B.', 'Gülay B.'], anahtar: ['Ofiste, 5 numaralı çivide', 'At the office, hook 5'], gun: 3 },
  { id: 'd', no: 'E-207', tip: 'satilik', semt: 'Balat', il: 'İstanbul', oda: '2+1', yat: 2, m2: 98, kat: '3 / 4', yil: 1932, enerji: 'D', aidat: 900, p: 16250000, kisi: 'arda', tr: 'Büyük pencereli loft', en: 'Loft with big windows',
    trD: 'Duvarları tuğla, tavanı dört metre. Doğuya bakıyor, sabah güneşi alıyor. Bina 2018’de güçlendirildi, raporu ofiste.', enD: 'Brick walls and four-metre ceilings. It faces east and gets the morning sun. The building was reinforced in 2018 and we have the report at the office.',
    aci: ['Yokuşta. Nakliye kamyonu kapıya kadar giremiyor, arabayı da aşağıdaki otoparka bırakıyorsunuz.', 'It’s on a steep street. A moving truck can’t reach the door, and you park in the car park at the bottom.'],
    not: ['Tavan 4 metre', '4-metre ceilings'], foto: ['d1', 'd2', 'd3'], yakin: [[['Haliç', 'Golden Horn'], 4], [['Tramvay', 'Tram'], 6], [['Vapur', 'Ferry'], 9]], sahip: ['Rana Ö.', 'Rana Ö.'], anahtar: ['Karşıdaki bakkalda', 'At the grocer’s opposite'], gun: 52 }
];
// Karttaki sıra: ofisin sahibi, Karşıyaka tarafı, İstanbul. bos: önümüzdeki günlerde boş saatleri [kaç gün sonra, saatler]
const EKIP = {
  nehir: { ad: 'Nehir', soyad: 'Tuna', sor: 'Nehir’e', dahili: 11, yer: ['Alsancak, Urla', 'Alsancak, Urla'], not: ['Kredi evrakına da Nehir bakıyor, bankadan gelme.', 'Looks after the mortgage paperwork too, after years at a bank.'], bos: [[1, ['10.30', '15.00']], [2, ['11.00']], [3, ['10.00', '13.30', '17.00']], [5, ['14.00', '16.00']]] },
  selim: { ad: 'Selim', soyad: 'Karaca', sor: 'Selim’e', dahili: 12, yer: ['Mavişehir, Bostanlı', 'Mavişehir, Bostanlı'], not: ['Kendisi de Mavişehir’de oturuyor. Hangi blok rüzgâr alıyor, sorun.', 'Lives in Mavişehir too. Ask which blocks get the wind.'], bos: [[1, ['11.00', '17.30']], [2, ['12.00', '14.00', '16.30']], [3, ['10.00']], [4, ['13.00', '18.00']]] },
  arda: { ad: 'Arda', soyad: 'Yalın', sor: 'Arda’ya', dahili: 21, yer: ['Balat, Moda', 'Balat, Moda'], not: ['Karaköy ofisinde. Buluşmaya hep beş dakika erken geliyor.', 'At the Karaköy office. Always turns up five minutes early.'], bos: [[1, ['12.00']], [2, ['10.00', '11.30', '15.30']], [3, ['16.00', '18.00']], [4, ['11.00', '14.30']]] }
};
adlar(Object.values(EKIP), 'ad', 'soyad');
const ev = id => ILAN.find(x => x.id === id);
const kisi = x => EKIP[x.kisi].ad;
const baslik = x => L(x.tr, x.en);
// Oda sayısı İngilizcede yatak odasıyla, öbür dillerde Türkiye'deki gibi 3+1 yazılır; Arapçada soldan sağa kalır
const odasi = x => (ORI_DIL.kod === 'en' ? `${x.yat}-bed` : ORI_DIL.sagdan ? `\u2066${x.oda}\u2069` : x.oda);
const alan = n => L(`${n} m²`, `${n} m²`);
const adi = x => virgullu([x.no, isim(x.semt)]);
const kati = x => (Array.isArray(x.kat) ? isim(x.kat) : L(`${x.kat.split(' ')[0]}. kat`, `floor ${x.kat.split(' ')[0]}`));
const fiyat = x => `${money(x.p)}${x.tip === 'kiralik' ? L(' / ay', ' / month') : ''}`;
const ef = n => `emlak/${n}`;
const suz = s => ILAN.filter(x => (!s.tip || x.tip === s.tip) && (!s.il || x.il === s.il));
const tam = (n, opts = { weekday: 'long', day: 'numeric', month: 'long' }) => day(n, opts);
const anYaz = an => { const [g, t] = an.split('|'); return virgullu([tam(+g), vakit(t)]); };
const TIP = { satilik: ['Satılık', 'For sale'], kiralik: ['Kiralık', 'To rent'] };

// Ev gezerken bakılacak yerler, fotoğraftaki yeriyle: [sol %, üst %, ad, ne yapılır, ne sorulur, E-198'de nasıl]
const NOKTA = [
  [41, 21, ['Tavanın köşesi', 'The ceiling corner'], ['Sararma, kabarma ya da yalnız o köşede taze boya var mı, bakın. Üst kattan su gelmiş olabilir.', 'Look for yellow stains, blisters, or fresh paint in just that corner. It could be a leak from upstairs.'], ['Üst kattan hiç su geldi mi?', 'Has there ever been a leak from upstairs?'], ['2021’de gelmiş. Üst katın gideri değişti, faturası bizde duruyor.', 'Yes, in 2021. The pipe upstairs was replaced and we have the invoice.']],
  [70, 8, ['Klima', 'The air conditioning'], ['Açtırın, on dakika çalışsın. Sesi ve kokusu o arada çıkıyor.', 'Ask them to turn it on and leave it for ten minutes. That’s when you hear the noise and notice the smell.'], ['Dış ünitesi nerede?', 'Where’s the outdoor unit?'], ['Arka cephede. Kanallar 2023’te çekildi.', 'At the back of the building. The ducts went in in 2023.']],
  [44.5, 47, ['Şömine', 'The fireplace'], ['Yanıyor mu, süs mü, sorun. Baca ortak duvardaysa yönetimin izni gerekiyor.', 'Find out if it works or it’s just for show. If the chimney runs through a shared wall, you need the building’s permission.'], ['Bacası en son ne zaman temizlendi?', 'When was the chimney last swept?'], ['Yanıyor. Bacası geçen sonbaharda temizlendi.', 'It works. The chimney was swept last autumn.']],
  [77, 44, ['Kaplama duvar', 'The panelled wall'], ['Elinizle vurun. Boş ses geliyorsa arkasında ne olduğunu sorun, çoğu zaman eski tesisat çıkıyor.', 'Knock on it. If it sounds hollow, ask what’s behind it. It’s often old pipes.'], ['Bu duvarı neden kapladınız?', 'Why was this wall covered?'], ['Eski kalorifer borusu vardı, söktürdük. Önceki halinin fotoğrafı var.', 'There was an old heating pipe. It’s gone now, and we have a photo of how it was.']],
  [88.4, 69.5, ['Priz', 'The sockets'], ['Şarj aletinizi yanınızda getirin, her odada bir prizi deneyin.', 'Bring your phone charger and try one socket in every room.'], ['Elektrik tesisatı ne zaman değişti?', 'When was the wiring replaced?'], ['2023’te. Panoda kaçak akım rölesi de var.', 'In 2023. There’s a residual-current breaker on the panel too.']],
  [72, 85, ['Halının altı', 'Under the rug'], ['Halıyı kaldırın. Parke kabarmışsa altına su girmiştir. Rengi farklıysa güneştendir, o kadar önemli değil.', 'Lift the rug. If the floor has swollen, water got under it. If it’s only a different colour, that’s from the sun and matters less.'], ['Halıyı kaldırabilir miyim?', 'Can I lift the rug?'], ['Altı sağlam. Sehpanın orada iki çizik var.', 'It’s sound underneath. There are two scratches by the coffee table.']],
  [94.5, 30, ['Perdenin arkası', 'Behind the curtain'], ['Camı kapatıp bir dakika susun, sokağı dinleyin. Mümkünse bir de akşam gelin.', 'Shut the window, stay quiet for a minute and listen to the street. Come back in the evening if you can.'], ['Yatak odasına ses geliyor mu?', 'Can you hear the street in the bedrooms?'], ['Yatak odaları arkada, orası sakin. Salona hafta sonu gecesi ses geliyor.', 'The bedrooms are at the back and quiet. The living room gets noise on weekend nights.']],
  [10, 47, ['Banyo', 'The bathroom'], ['Duşu ve lavaboyu aynı anda açın. Su azalıyorsa borular eskidir.', 'Run the shower and the basin at the same time. If the flow drops, the pipes are old.'], ['Sıcak su ne kadar sürede geliyor?', 'How long does hot water take?'], ['On iki saniyede geliyor, saydık. Kombi mutfakta, banyo koridorun sonunda.', 'Twelve seconds, we timed it. The boiler is in the kitchen and the bathroom is at the end of the hall.']]
];

// Konutun değerine ve enerji sınıfına göre bankanın verebileceği en yüksek kredi oranı (BDDK, 29.01.2026): [üst sınır, A-B, C, öbürleri]
const KREDI = [[5e6, .9, .8, .7], [7e6, .8, .7, .6], [1e7, .7, .6, .5], [2e7, .5, .4, .3], [Infinity, .4, .3, .2]];
const enCok = x => Math.round(KREDI.find(k => x.p <= k[0])[x.enerji < 'C' ? 1 : x.enerji === 'C' ? 2 : 3] * 100);
const DONER = 6700; // tapuda ödenen döner sermaye, büyük ilçelerde yaklaşık
// Eşit taksitli kredi: P · r / (1 − (1 + r)^−n)
const taksit = (tutar, oran, ay) => (oran ? tutar * oran / (1 - (1 + oran) ** -ay) : tutar / ay);
const hesapla = ({ id, kredi, vade, oran, harc }) => {
  const x = ev(id), p = x.p;
  if (x.tip === 'kiralik') { const s = [p, p * 2, x.aidat, p * .6]; return { x, s, top: s.reduce((a, b) => a + b, 0) }; } // bizim ücretin yarısı kiracıdan: yarım kira + %20 KDV
  const bank = p * Math.min(kredi, enCok(x)) / 100, s = [p - bank, p * harc / 100, DONER, p * .02 * 1.2, bank ? (x.m2 > 250 ? 24500 : 21500) : 0];
  return { x, bank, s, top: s.reduce((a, b) => a + b, 0), ay: bank ? taksit(bank, oran / 100, vade) : 0 };
};

// Tapu günü ve kira sözleşmesi günü. getir: yanınızda olacaklar [belge, açıklaması], saat: günün akışı
const KIMLIK = [['Çipli kimlik kartı', 'ID card or passport'], ['Telefondaki fotoğrafı geçmiyor.', 'A photo on your phone won’t do.']];
const TAPU_SAAT = [['09.30', ['Ofiste çay. Tapu kaydına bir daha bakıyoruz, gece haciz gelmiş olabiliyor.', 'Tea at the office. We check the deed once more, because a lien can appear overnight.']], ['10.30', ['Tapu müdürlüğündeyiz, randevudan on beş dakika önce.', 'At the land registry, fifteen minutes before our slot.']], ['10.45', ['Harç için SMS geliyor, telefondan ödeniyor. Evin parası güvenli ödeme hesabında bekliyor.', 'A text arrives and the tax is paid by phone. The money for the home is waiting in the secure account.']], ['11.15', ['Memur okuyor, iki taraf imzalıyor. Para satıcıya geçiyor.', 'The clerk reads the deed out and both sides sign. The money goes to the seller.']], ['12.00', ['Eve gidip sayaçları okuyoruz, anahtarları veriyoruz.', 'We go to the home, read the meters and hand over the keys.']]];
const TAPU = {
  al: { ad: ['Alıyorum', 'I’m buying'], saat: TAPU_SAAT, getir: [KIMLIK,
    [['DASK poliçesi', 'Earthquake insurance (DASK)'], ['Bir gün önce sizin adınıza yaptırıyoruz.', 'We arrange it in your name the day before.']],
    [['Krediliyse bankanın şubesi', 'Your bank branch, if there’s a mortgage'], ['İpotek evrakını banka kendisi gönderiyor, bize şubeyi söylemeniz yetiyor.', 'The bank sends the papers itself. We only need to know which branch.']],
    [['Vekille geliyorsanız vekâletname', 'Power of attorney, if someone signs for you'], ['Aslı lazım. İçinde “satın almaya” yazmıyorsa memur işlem yapmıyor.', 'The original, and it has to say “to purchase”. Without that the clerk can’t go ahead.']]] },
  sat: { ad: ['Satıyorum', 'I’m selling'], saat: TAPU_SAAT, getir: [KIMLIK,
    [['Tapu senedi', 'The title deed'], ['Kaybolduysa sorun olmuyor, ada ve parselden buluyoruz.', 'If it’s lost, that’s fine. We can look it up by plot number.']],
    [['Belediyeden borcu yoktur yazısı', 'Proof the property tax is paid'], ['Emlak vergisi borcu varsa devir o gün yapılmıyor.', 'From the council. If anything is owed, the transfer can’t happen that day.']],
    [['Enerji kimlik belgesi', 'Energy certificate'], ['Yoksa çıkarması bir hafta sürüyor, erken söyleyin.', 'If you don’t have one it takes a week, so tell us early.']],
    [['İpotek için bankanın yazısı', 'The bank’s release letter'], ['Krediniz bitmiş olsa da ipotek tapuda duruyor olabilir.', 'Even if your loan is paid off, the mortgage can still show on the deed.']],
    [['Bütün anahtarlar', 'All the keys'], ['Posta kutusu ve depo dahil.', 'Mailbox and storage room included.']]] },
  kira: { ad: ['Kiralıyorum', 'I’m renting'], getir: [[['Kimlik', 'ID card or passport'], ['Evde oturacak herkesinki.', 'For everyone who’ll be living there.']],
    [['Son üç maaş bordrosu', 'Your last three payslips'], ['Kendi işiniz varsa vergi levhası.', 'If you’re self-employed, your tax certificate.']],
    [['Depozito', 'The deposit'], ['İki kira. Havaleyle yollayın, açıklamasına “depozito” yazın.', 'Two months’ rent. Send it by bank transfer and mark it “deposit”.']],
    [['DASK poliçe numarası', 'The DASK policy number'], ['Elektrikle su açtırırken soruyorlar, ev sahibinden biz alıyoruz.', 'You’ll need it for electricity and water. We get it from the owner.']]],
    saat: [['10.00', ['Ofiste sözleşme. Maddeleri tek tek okuyoruz, yarım saat sürüyor.', 'The lease, at the office. We read it clause by clause, which takes half an hour.']], ['10.45', ['Evde oda oda fotoğraf çekiyoruz. Çıkarken tartışma olmuyor.', 'We photograph every room, so there’s no argument when you move out.']], ['11.30', ['Sayaçları okuyoruz, aboneliği telefondan açtırıyorsunuz.', 'We read the meters and you open the accounts by phone.']], ['12.00', ['Anahtar sizde. Kilidi değiştirecekseniz çilingirin numarasını veriyoruz.', 'The keys are yours. If you want the lock changed, we know a locksmith.']]] }
};

// Çalıştığımız semtler. m2: metrekare satış aralığı, kira: 2+1 aylık. satis: son sattıklarımız [kaç ay önce, oda, yatak, m², istenen, satılan, kaç günde]
const SEMT = [
  { ad: 'Alsancak', foto: 'kordon', kim: 'nehir', m2: [100000, 140000], kira: [35000, 55000], alt: ['Kordon’da dalgalı kaldırım, yürüyenler ve vapur', 'The wave-patterned pavement on the Kordon, with people walking'], tr: 'Kordon’a yürüyorsunuz, metro ve hastane yakın. Binaların çoğu 1960’lardan, asansörünü ve deprem raporunu sorun. Akşam arabaya yer bulmak yirmi dakikayı buluyor.', en: 'You can walk to the waterfront, and the metro and hospital are close. Most buildings are from the 1960s, so ask about the lift and the earthquake report. Parking in the evening can take twenty minutes.',
    satis: [[2, '3+1', 3, 140, 18900000, 17600000, 47], [4, '2+1', 2, 88, 11200000, 10750000, 33], [5, '4+1', 4, 190, 26500000, 23500000, 94]] },
  { ad: 'Mavişehir', foto: 'tramvay', kim: 'selim', m2: [90000, 135000], kira: [45000, 70000], alt: ['Raylarda yaklaşan İzmir tramvayı', 'An İzmir tram coming down the line'], tr: 'Geniş siteler, kapalı otopark, tramvay. Çocuklu aile çok. Rüzgârlı, balkonda hafif sandalye durmuyor. Aidat siteden siteye çok değişiyor, baştan sorun.', en: 'Big gated blocks, covered parking and the tram. Lots of families. It’s windy, and light chairs don’t stay put on the balcony. Service charges vary a lot, so ask first.',
    satis: [[1, '3+1', 3, 135, 17900000, 17100000, 29], [3, '4+1', 4, 178, 24000000, 21900000, 62], [5, '2+1', 2, 98, 12400000, 12400000, 9]] },
  { ad: 'Bostanlı', foto: 'vapur', kim: 'selim', m2: [95000, 125000], kira: [35000, 50000], alt: ['Körfezde bir vapur', 'A ferry crossing the bay'], tr: 'İskele, sahil, çarşamba pazarı. İyi daire bir haftada gidiyor, gezdiğiniz gün karar vermeniz gerekebiliyor.', en: 'The pier, the shore and the Wednesday market. Good flats go in a week, so you may have to decide the day you see one.',
    satis: [[1, '2+1', 2, 92, 10400000, 10100000, 12], [2, '3+1', 3, 126, 14500000, 13600000, 38], [6, '3+1', 3, 118, 13200000, 12900000, 21]] },
  { ad: 'Urla', foto: 'c3', kim: 'nehir', m2: [110000, 160000], kira: [60000, 110000], alt: ['Urla’da bahçeli evler', 'Houses with gardens in Urla'], tr: 'Çoğu bahçeli müstakil ev. Konak’a arabayla 45 dakika, yazın hafta sonu bir buçuk saat. Kışın okul servisini ve su basıncını sorun.', en: 'Mostly houses with gardens. Konak is 45 minutes by car, an hour and a half on summer weekends. Ask about the school bus in winter, and the water pressure.',
    satis: [[1, '4+1', 4, 260, 41000000, 38500000, 71], [4, '3+1', 3, 180, 27500000, 26750000, 44], [7, '5+1', 5, 340, 58000000, 51000000, 118]] },
  { ad: 'Balat', foto: 'balat', kim: 'arda', m2: [90000, 170000], kira: [30000, 50000], alt: ['Balat’ta yokuş ve renkli evler', 'Painted houses on a steep street in Balat'], tr: 'Eski binalar, yokuşlar. Güçlendirme raporu olmayan binada ev almıyoruz, göstermiyoruz da. Hafta sonu kapınızın önünde fotoğraf çekenler oluyor.', en: 'Old buildings and steep streets. We don’t take on homes in buildings without a reinforcement report. On weekends people take photos on your doorstep.',
    satis: [[2, '2+1', 2, 85, 13900000, 13250000, 36], [3, '1+1', 1, 54, 8900000, 8750000, 15], [6, '3+1', 3, 124, 21000000, 19000000, 81]] },
  { ad: 'Moda', foto: 'moda', kim: 'arda', m2: [160000, 220000], kira: [55000, 85000], alt: ['Akşamüstü Moda İskelesi’ne yürüyenler', 'People walking to Moda Pier in the evening'], tr: 'Sahil, park, çay bahçesi. Kiralık daire üç günde gidiyor. Eski binaların çoğunda asansör yok, yenilerin kirası yüksek.', en: 'The shore, the park and the tea garden. Rentals go in three days. Most old buildings have no lift, and the new ones aren’t cheap.',
    satis: [[1, '2+1', 2, 94, 18500000, 18250000, 11], [3, '3+1', 3, 131, 27000000, 25500000, 40], [5, '1+1', 1, 58, 11750000, 11500000, 8]] }
];
const semt = ad => SEMT.find(x => x.ad === ad);
const yuvar = n => Math.round(n / 250000) * 250000;
// Görmeden verilen fiyat aralığı: o semtte son sattığımız üç evin metrekaresinden
const deger = ({ semt: ad, m2, yeni, asansor }) => {
  const b = semt(ad).satis.map(r => r[5] / r[3]), k = (yeni ? 1.06 : 1) * (asansor ? 1 : .93);
  return [Math.min(...b) * m2 * k * .95, Math.max(...b) * m2 * k * 1.04].map(yuvar);
};
// Ev arayan müşterilerimiz: [semt, ne arıyor, kim]
const ARANAN = [
  ['Bostanlı', () => L('Asansörlü 2+1, 11 milyona kadar', `Two-bed with a lift, up to ${money(11000000)}`), ['Nisanda evleniyorlar.', 'They’re getting married in April.']],
  ['Alsancak', () => L('Zemin ya da birinci kat, 80–100 m²', 'Ground or first floor, 80–100 m²'), ['Diş hekimi, muayenehane açacak.', 'A dentist opening a practice.']],
  ['Urla', () => L('Bahçeli kiralık, ayda 70 bine kadar', `House with a garden to rent, up to ${money(70000)} a month`), ['İki köpekleri var, en az üç yıl kalacaklar.', 'They have two dogs and plan to stay three years.']],
  ['Moda', () => L('1+1, 12 milyona kadar', `One-bed, up to ${money(12000000)}`), ['Üniversiteyi kazanan kızları için, eylülden önce.', 'For their daughter who’s starting university, before September.']]
];
const ASAMA = () => [L('Yeni', 'New'), L('Arandı', 'Called'), L('Yer gösterme', 'Viewing'), L('Teklif', 'Offer')];
const uyan = (s, t) => ILAN.filter(x => x.tip === t.tip && x.p <= t.butce && (!t.il || x.il === t.il) && x.id !== t.ilan);
// Gezenlerin söyledikleri, ev sahibine giden rapora sayıyla girer
const GORUS = [['begendi', ['Beğendi', 'Liked it']], ['pahali', ['Pahalı buldu', 'Too expensive']], ['kucuk', ['Küçük buldu', 'Too small']], ['bina', ['Binayı beğenmedi', 'Didn’t like the building']]];
const topla = o => Object.values(o).reduce((a, b) => a + b, 0);
// Son satışların ortalama süresi, gün
const SURE = Math.round(topla(SEMT.flatMap(x => x.satis.map(r => r[6]))) / SEMT.flatMap(x => x.satis).length);
// Her cuma ev sahibine giden mesaj
const raporu = (s, x) => {
  const g = s.gorus[x.id], n = k => g[k] || 0, bakan = num(s.goruntu[x.id]), arayan = s.sayi[x.id], gezen = s.gezen[x.id];
  return [
    L(`Merhaba, ${x.no} için son 30 günü yazıyorum.`, `Hi, here’s the last 30 days for ${x.no}.`),
    gezen ? L(`İlana ${bakan} kişi baktı, ${arayan} kişi aradı, ${gezen} kişi gezdi.`, `${bakan} people looked at the listing, ${arayan} got in touch and ${gezen} came to see it.`) : L(`İlana ${bakan} kişi baktı, ${arayan} kişi aradı, gezen olmadı.`, `${bakan} people looked at the listing, ${arayan} got in touch and nobody came to see it.`),
    n('begendi') && L(`${n('begendi')} kişi beğendi.`, `${n('begendi')} liked it.`), n('pahali') && L(`${n('pahali')} kişi fiyatı yüksek buldu.`, `${n('pahali')} thought the price was too high.`), n('kucuk') && L(`${n('kucuk')} kişi evi küçük buldu.`, `${n('kucuk')} found it too small.`), n('bina') && L(`${n('bina')} kişi binayı beğenmedi.`, `${n('bina')} didn’t like the building.`),
    n('pahali') > 1 ? L('Pazartesi arayayım, fiyatı konuşalım.', 'I’ll call you on Monday to talk about the price.') : L('Yeni bir şey olursa cumayı beklemeden yazarım.', 'If anything comes up, I won’t wait until Friday to write.'),
    kisi(x)
  ].filter(Boolean).join(' ');
};
const yuzde = n => L(`%${num(n)}`, `${num(n)}%`);
const aralik = ([a, b]) => L(`${num(a / 1000)} – ${num(b / 1000)} bin TL`, `${money(a)} – ${money(b)}`);

ORI.basla({
  id: 'emlak', brand: 'Eşik', sector: ['Emlak', 'Real estate'],
  init: () => ({
    tip: '', il: '', fav: {}, nokta: 0, hs: { id: 'a', kredi: 40, vade: 120, oran: 2.85, harc: 2 }, rol: 'al', semt: 'Alsancak', ev: { semt: 'Mavişehir', m2: 110, yeni: false, asansor: true }, gAd: '', gTel: '', sTel: '', sOk: false,
    goruntu: { a: 412, b: 388, c: 291, d: 530, e: 624, f: 347 }, sayi: { a: 6, b: 5, c: 2, d: 9, e: 11, f: 4 },
    talep: [
      { id: 1, ad: 'Cem Ö.', ilan: 'd', asama: 2, tip: 'satilik', butce: 19000000, il: '', saat: ['Dün', 'Yesterday'] }, { id: 2, ad: 'Aylin R.', ilan: 'a', asama: 2, tip: 'satilik', butce: 23000000, il: 'İzmir', saat: ['Dün', 'Yesterday'] },
      { id: 3, ad: 'Mina ve Can', en: 'Mina & Can', ilan: 'e', asama: 0, tip: 'kiralik', butce: 70000, il: '', saat: ['2 saat önce', '2 hours ago'], an: '2|11.30' }, { id: 4, ad: 'Haluk D.', ilan: 'b', asama: 3, tip: 'satilik', butce: 21500000, il: 'İzmir', saat: ['3 gün önce', '3 days ago'], teklif: 21000000 },
      { id: 5, ad: 'Tuğçe N.', ilan: 'f', asama: 1, tip: 'kiralik', butce: 45000, il: 'İzmir', saat: ['Bu sabah', 'This morning'] }
    ], sonId: 6, onerildi: {}, rapor: {},
    // Bugünün yer göstermeleri; gezen kişinin söylediği gorus'a, oradan ev sahibinin raporuna gider
    gezi: [{ id: 1, ad: 'Cem Ö.', ilan: 'd', saat: '14.00' }, { id: 2, ad: 'Aylin R.', ilan: 'a', saat: '16.30' }],
    gezen: { a: 4, b: 5, c: 1, d: 6, e: 7, f: 0 }, gorus: { a: { begendi: 1, pahali: 2, kucuk: 1 }, b: { bina: 3, pahali: 1, begendi: 1 }, c: { begendi: 1 }, d: { begendi: 2, bina: 3, kucuk: 1 }, e: { begendi: 4, kucuk: 2, pahali: 1 }, f: {} }
  }),

  yer: { tel: '0850 000 00 00', adres: ['1469 Sokak 12, Alsancak', '12, 1469 Sokak, Alsancak, İzmir'], harita: '1469 Sokak 12, Alsancak, İzmir', saat: { 1: ['09.30', '19.00'], 2: ['09.30', '19.00'], 3: ['09.30', '19.00'], 4: ['09.30', '19.00'], 5: ['09.30', '19.00'], 6: ['10.00', '18.00'] } },
  mesaj: {
    asil: ['es-giris', ['İlanlar', 'Listings'], false, 'liste'],
    merhaba: ['Merhaba, Eşik Emlak. Bir ev için yazıyorsanız ilan numarasını da ekleyin, daha çabuk bakarız. Ev gezdirirken biraz geç dönebiliyoruz.', 'Hi, this is Eşik. If it’s about a home, add the listing number and we’ll be quicker. We can be slow to reply while we’re showing homes.'],
    sorular: [['E-214 hâlâ duruyor mu?', 'Is E-214 still available?'], ['Pazar günü ev gösteriyor musunuz?', 'Do you show homes on Sundays?'], ['Evime gelip fiyat verir misiniz?', 'Could you come and value my home?']],
    cevaplar: [['Duruyor. Ne zaman görmek istersiniz?', 'It is. When would you like to see it?'], ['Gösteriyoruz, 10.00 ile 19.00 arası. Bir gün önceden yazın yeter.', 'We do, from 10:00 to 19:00. Just message us the day before.'], ['Geliriz, ücreti yok. Adresi yazar mısınız?', 'Sure, it’s free. What’s the address?']],
    is: {
      ad: ['Müşteri takibine ekle', 'Add to clients'], oldu: ['Müşteri takibinde', 'In your clients'],
      yap(s, y) { const [ad, en] = [].concat(y.ad); s.talep.unshift({ id: s.sonId++, ad, en, ilan: null, konu: y.form[1][1], asama: 0, tip: 'satilik', butce: 0, saat: ['Şimdi', 'Now'], yeni: true }); return { toast: L(`${isim(y.ad)} müşterilere eklendi`, `${isim(y.ad)} added to clients`) }; }
    },
    gelen: () => [
      { no: 'e1', ad: 'Levent A.', saat: '10.20', m: [], form: [[['Telefon', 'Phone'], '0533 000 00 00'], [['Ne için', 'What about'], ['Bostanlı’daki 3+1 dairemi satacağım, önce fiyatını öğrenmek istiyorum. Dördüncü kat, asansör var.', 'I’m selling my three-bed in Bostanlı and want to know what it’s worth first. Fourth floor, with a lift.']], [['Ne zaman arayalım', 'When to call'], ['Akşam altıdan sonra', 'After six']]] },
      { no: 'e2', ad: 'Melis K.', saat: '09.48', m: [{ t: ['E-230 için yazıyorum. İki kedim var, biri biraz yaramaz. Sorun olur mu?', 'I’m writing about E-230. I have two cats and one of them is a handful. Is that a problem?'], saat: '09.48' }] },
      { no: 'e3', ad: 'Cem Ö.', saat: '18.55', okundu: true, m: [{ t: ['Balat’taki evin yokuşu çok mu dik? Yarın annem de gelecek.', 'How steep is the street in Balat? My mother is coming along tomorrow.'], saat: '18.40' }, { b: 1, t: ['Dik. Taksi kapının önüne kadar çıkıyor. Dönüşte arka sokağı kullanırız, orası düz.', 'It’s steep. A taxi can drop you at the door. On the way out we’ll take the back street, it’s flat.'], saat: '18.55' }] }
    ]
  },
  geriara: {
    alan: [['ad', ['Adınız', 'Your name'], 'Selin A.'], ['tel', ['Telefonunuz', 'Your phone'], '0532 000 00 00', 'tel', ['Telefon', 'Phone']], ['ne', ['Ne için arayalım?', 'What’s it about?'], ['Alsancak’ta kiralık 2+1 arıyorum, asansörlü olsun.', 'I’m looking for a two-bed to rent in Alsancak, with a lift.'], 'uzun', ['Ne için', 'What about']], ['zaman', ['Ne zaman arayalım?', 'When should we call?'], ['Öğle arasında', 'At lunchtime'], 'text', ['Ne zaman arayalım', 'When to call']]],
    dugme: ['Beni arayın', 'Call me'], acik: ['Bir saat içinde arıyoruz. Ev gezdiriyorsak akşamı bulabilir.', 'We’ll call within the hour, or by the evening if we’re out showing a home.'], kapali: ['Ofis kapalı, sabah 09.30’da arıyoruz.', 'The office is closed. We’ll call at 09:30.']
  },
  sorular: [
    [['Hizmet bedeliniz ne kadar?', 'What’s your fee?'], ['Satışta alıcıdan da satıcıdan da %2 + KDV alıyoruz. Kiralamada bir aylık kira + KDV, yarısını ev sahibi, yarısını kiracı ödüyor. Bunun dışında bir şey almıyoruz.', 'For a sale, 2% plus VAT from the buyer and the same from the seller. For a rental it’s one month’s rent plus VAT, split between owner and tenant. There’s nothing else to pay.']],
    [['Fiyatta pazarlık oluyor mu?', 'Is the price negotiable?'], ['Çoğunda oluyor. Son sattığımız evler istenen fiyatın ortalama %5 altına gitti. Teklifinizi yazılı verin, ev sahibine aynı gün iletiyoruz.', 'Usually. The last homes we sold went for about 5% below the asking price. Put your offer in writing and we’ll pass it on the same day.']],
    [['Yer gösterme belgesini neden imzalıyorum?', 'Why do I sign a form before a viewing?'], ['O evi bizimle gezdiğinizi gösteriyor, sizi eve bağlamıyor. Aynı evi sonra ev sahibinden doğrudan alırsanız ücretimizi o belgeyle istiyoruz.', 'It shows you saw the home with us and doesn’t tie you to it. If you later buy the same home directly from the owner, that form is how we claim our fee.']],
    [['Kapora verdim, kredim çıkmadı. Param ne oluyor?', 'I’ve paid a deposit but the mortgage fell through. What happens?'], ['Tamamını geri veriyoruz. Kaporayı ofiste, sözleşmeyle alıyoruz, bu madde içinde yazıyor.', 'You get all of it back. We take deposits at the office, with a contract, and it says so in writing.']],
    [['Binanın depreme dayanıklı olduğunu nereden bileceğim?', 'How do I know the building can handle an earthquake?'], ['Yapım yılını ve varsa raporunu ilana yazıyoruz. Raporu yoksa onu da yazıyoruz. Karot aldırmak isterseniz yönetimin izni gerekiyor, izni biz istiyoruz.', 'We put the year and any report in the listing. If there’s no report, we say that too. If you want a core test, the building has to agree, and we’ll ask them for you.']],
    [['Yurt dışındayım, gelmeden alabilir miyim?', 'I live abroad. Can I buy without coming over?'], ['Alabilirsiniz. Evi görüntülü aramayla gezdiriyoruz, tapu için konsolosluktan vekâletname çıkarıyorsunuz. İçinde ne yazması gerektiğini size yolluyoruz.', 'You can. We show you round on a video call, and you get a power of attorney from the consulate for the deed. We’ll send you the exact wording it needs.']],
    [['Kiracıyı siz mi buluyorsunuz?', 'Do you find the tenant for us?'], ['Buluyoruz. İş yerini ve önceki ev sahibini arıyoruz. Kirayı her ay takip etmek size kalıyor, o işe girmiyoruz.', 'We do. We call their employer and their last landlord. Collecting the rent each month is up to you, we don’t do that part.']]
  ],

  site: () => `
    ${yer.serit(`<span class="es-karakoy">${L('Karaköy’de de ofisimiz var', 'We also have an office in Karaköy')}</span>`)}
    <header class="es-ust"><a href="#es-giris" data-go="es-giris" class="es-logo">Eşik Emlak</a>${menu([go('es-giris', L('Vitrin', 'Listings')), go('es-bakis', L('Ev gezerken', 'Viewing a home')), go('es-hesap', L('Masraf hesabı', 'What it costs')), go('es-tapu', L('Tapu günü', 'Deed day')), go('es-sat', L('Evinizi satın', 'Sell your home')), go('es-biz', L('Biz kimiz', 'About us'))], go('es-sat', L('Evinizi satın', 'Sell your home'), 'es-dugme'), `${yer.ara('es-tel')}<br>${L('Hafta içi 19.00’a kadar', 'Until 19:00 on weekdays')}`)}${part('fav')}${menuBtn()}</header>
    <main>
    <section class="es-cephe" id="es-giris">
      <div class="es-cam"><h1>${words(L('İzmir ve İstanbul’da\nsatılık, kiralık evler', 'Homes in İzmir\nand İstanbul'))}</h1>${part('vitrin')}<p class="es-cam-alt">${L('Vitrini her pazartesi değiştiriyoruz. İçeride birkaç ev daha oluyor, sorun.', 'We change the window every Monday. There are usually a few more inside, just ask.')}</p></div>
      <div class="es-kapi"><p class="es-levha"><span>1469 SOKAK</span><b>12</b></p><div class="es-kapi-cam">${part('kapi')}<div class="es-cam-saat">${yer.saatler()}</div></div><i class="es-kol" aria-hidden="true"></i>${yer.yaz('es-mektup', yer.durum().acik ? L('Nehir içeride, yazın', 'Nehir’s in, send a message') : L('Kapıya not bırakın', 'Leave a note at the door'))}</div>
      <i class="es-kaldirim" aria-hidden="true"></i>
    </section>

    <section class="es-gezi"><div class="kap"><figure data-gel="perde">${img(ef('selim'), L('Selim bir evin kapısında, elinde anahtarlar', 'Selim at the door of a home, holding out the keys'))}<figcaption>${L('Selim, Bostanlı’da bir evin kapısında', 'Selim at the door of a home in Bostanlı')}</figcaption></figure>
      <div><h2 data-gel>${L('Haftanın yedi günü ev gezdiriyoruz', 'We show homes seven days a week')}</h2><p>${L('Saat 10.00 ile 19.00 arası, pazar dahil. Bir ev yarım saat sürüyor. Günde en çok dört ev gösteriyoruz, beşinciden sonra hepsi birbirine karışıyor.', 'From 10:00 to 19:00, Sundays included. A home takes about half an hour. We stop at four a day, because after the fifth they all blur together.')}</p><p>${L('Kapıda yer gösterme belgesi imzalatıyoruz. O evi bizimle gezdiğinizi gösteriyor, sizi eve bağlamıyor.', 'We’ll ask you to sign a viewing form at the door. It shows you saw the home with us and doesn’t tie you to it.')}</p>
        <div class="es-video"><figure>${loop('emlak/gezinti')}</figure><p><b>${L('Videosu olan evi önce oradan izleyin', 'If a home has a video, watch it first')}</b>${L('E‑214’ünki 22 saniye. Beğenmezseniz boşuna yol yapmayın.', 'The one for E‑214 is 22 seconds long. If you don’t like it, save yourself the trip.')}${btn('ac', 'a', L('E-214’e bakın', 'See E-214'), 'es-bag')}</p></div></div></div></section>

    <section class="es-bakis" id="es-bakis"><div class="kap"><div class="es-bas"><h2 data-gel>${L('Ev gezerken bakılacak sekiz yer', 'Eight things to check at a viewing')}</h2><p>${L('Fotoğraf Alsancak’taki E‑198’den. Numaralara dokunun, ne soracağınızı yazdık. Altında o evin cevabı var.', 'The photo is from E‑198 in Alsancak. Tap a number to see what to ask. Our answer for that flat is underneath.')}</p></div>${part('bakis', 'div', 'es-oda')}</div></section>

    <section class="es-hesap" id="es-hesap"><div class="kap"><figure class="es-yazan">${img(ef('nehir-yazi'), L('Nehir elindeki kâğıda bir şey yazıyor', 'Nehir writing something on a clipboard'))}</figure>${part('hesap', 'div', 'es-masa')}</div></section>

    <section class="es-tapu" id="es-tapu"><div class="kap"><div class="es-bas"><h2 data-gel>${L('Tapu günü', 'Title-deed day')}</h2><p>${L('Tapu müdürlüğünde iş bir saat sürüyor. Uzuyorsa çoğu zaman bir belge eksik çıkmıştır, o yüzden listeyi bir gün önceden atıyoruz.', 'At the land registry it takes about an hour. When it drags on, a document is usually missing, so we send you the list the day before.')}</p></div>${part('tapu', 'div', 'es-dosya')}
      <figure class="es-el" data-gel="perde">${img(ef('el'), L('Kapıdaki çift giden Selim’e el sallıyor', 'A couple at their front door waving goodbye to Selim'))}<figcaption>${L('Urla, mayıs. Anahtarı verdik, Selim çıkıyor.', 'Urla, in May. We’ve handed over the keys and Selim is leaving.')}</figcaption></figure></div></section>

    <section class="es-semtler" id="es-semt"><div class="kap"><div class="es-bas"><h2 data-gel>${L('Çalıştığımız semtler', 'The areas we know')}</h2><p>${L('Altısında da ya oturduk ya oturuyoruz. Başka yerden ev almıyoruz, bilmediğimiz sokağı anlatamıyoruz.', 'One of us has lived in each of them. We don’t take homes anywhere else, because we couldn’t tell you about the street.')}</p></div>${part('semtler', 'div', 'es-seritler')}</div></section>

    <section class="es-sat" id="es-sat"><div class="kap"><div class="es-bas"><h2 data-gel>${L('Evinizi satacaksanız', 'If you’re selling')}</h2><p>${L('Semti ve metrekareyi girin. Orada son sattığımız üç eve bakıp yazıyoruz.', 'Enter the area and the size. We work it out from the last three homes we sold there.')}</p></div>${part('sat', 'div', 'es-defter')}
      <div class="es-sart"><h3>${L('Nasıl çalışıyoruz', 'How we work')}</h3><ul>${[L('Üç aylık sözleşme yapıyoruz. Memnun kalmazsanız uzatmıyorsunuz.', 'We sign for three months. If you’re not happy, you don’t renew.'), L('Fotoğrafı ve videoyu biz çekiyoruz, para almıyoruz.', 'We take the photos and shoot the video ourselves, free of charge.'), L('Her cuma yazıyoruz. Kaç kişi baktı, kaç kişi gezdi, ne dediler, hepsi içinde.', 'We write to you every Friday with how many people looked, how many came round and what they said.'), L('Satılınca %2 + KDV alıyoruz. Satılmazsa borcunuz yok.', 'When it sells, our fee is 2% plus VAT. If it doesn’t, you owe us nothing.'), L('İlanı açmamız için e-Devlet’ten onay vermeniz gerekiyor, iki dakika sürüyor.', 'Before we can list your home you approve us on e-Devlet, the government site. It takes two minutes.')].map(x => `<li>${x}</li>`).join('')}</ul></div>
      <div class="es-aranan"><h3>${L('Alıcısı, kiracısı bizde', 'We already have someone for')}</h3><ul>${ARANAN.map(([s, ne, kim], i) => `<li style="--d:${[-.7, .5, -.4, .8][i]}deg"><b>${isim(s)}</b><p>${ne()}</p><em>${L(...kim)}</em>${yer.yaz('es-bag', L('Benimki uyuyor', 'Mine fits'), L(`Merhaba, ${isim(s)} için aradığınız eve benimki uyuyor.`, `Hi, my place in ${isim(s)} fits what you’re looking for.`))}</li>`).join('')}</ul></div></div></section>

    <section class="es-biz" id="es-biz"><div class="kap"><figure data-gel="perde">${img(ef('nehir'), L('Nehir, elinde yazı altlığı', 'Nehir holding a clipboard'))}</figure>
      <div class="es-hikaye"><h2 data-gel>${L('Dükkânı 2009’da babam açtı', 'My father opened the shop in 2009')}</h2><p>${L('İlk ilana E‑1 yazmış, şimdi E‑233’teyiz. Babam Rıfat hâlâ her sabah uğruyor, çayı o demliyor.', 'He numbered the first listing E‑1. We’re at E‑233 now. My father, Rıfat, still comes in every morning and makes the tea.')}</p><p>${L('Ben ondan önce bankada konut kredilerine bakıyordum. Evi beğenip son gün krediden dönen çok aile gördüm, o yüzden hesabı ilk gün yapıyoruz.', 'Before this I worked on mortgages at a bank. I saw a lot of families find a home and lose it on the last day over the loan. So here we do the sums on day one.')}</p><p>${L('Aynı anda en çok on ev alıyoruz. Fazlası olunca ev sahibini arayıp haber vermeye vakit kalmıyor.', 'We take on ten homes at most. Any more and there’s no time to call the owners and tell them how it’s going.')}</p><p class="es-imza">Nehir Tuna</p></div>
      <ul class="es-kartlar">${Object.entries(EKIP).map(([id, k], i) => `<li data-gel style="--i:${i};--d:${[-1.2, .7, -.5][i]}deg">${img(ef(`${id}-kart`), k.ad)}<div><h3>${k.ad} ${k.soyad}</h3><b>${L(...k.yer)}</b><p>${L(...k.not)}</p><small>${virgullu(['<bdi dir="ltr">0850 000 00 00</bdi>', L(`dahili ${k.dahili}`, `ext. ${k.dahili}`)])}</small></div></li>`).join('')}</ul></div></section>

    <section class="es-yorum"><div class="kap"><h2 data-gel>${L('Evini satan ve bulanlar', 'From sellers and buyers')}</h2><ul>${[[L('62 gün satılmadı. Her cuma yazdılar, gelen olmadığı hafta bile. Sonunda fiyatı ben indirdim.', 'It took 62 days to sell. They wrote every Friday, even the weeks nobody came. In the end I lowered the price myself.'), L('Ferda, Mavişehir', 'Ferda, Mavişehir')], [L('Asansörün bozuk olduğunu telefonda söylediler. Gitmekten vazgeçtim, bir hafta sonra başkasını buldular.', 'They told me on the phone that the lift was broken. I didn’t go. A week later they found me another one.'), L('Cihan, Bostanlı', 'Cihan, Bostanlı')], [L('Kira sözleşmesinin gelmesi on gün sürdü. Onun dışında bir sıkıntım olmadı, kedime de laf eden yok.', 'The lease took ten days to arrive. Apart from that I’ve had no trouble, and nobody minds the cat.'), L('Ilgın, Moda', 'Ilgın, Moda')]].map(([t, k], i) => `<li data-gel style="--i:${i}"><p>${t}</p><b>${k}</b></li>`).join('')}</ul></div></section>

    <section class="es-soru kap" id="es-soru"><h2 data-gel>${L('Telefonda en çok sorulanlar', 'What people ask on the phone')}</h2>${part('sorular')}</section>

    ${yer.bolum({ id: 'es-iletisim', baslik: L('Alsancak’ta, 1469 Sokak’ta', 'On 1469 Sokak in Alsancak'), yazi: L('12 numara. Yeşil doğramalı dükkân, karşısında fırın var. Karaköy’deki ofisimiz Kemankeş Caddesi 21’de, oraya randevuyla geliniyor.', 'Number 12, the shop with the green woodwork, opposite the bakery. Our Karaköy office is at 21 Kemankeş Caddesi, by appointment.'), yollar: [['İ', L('<b>İZBAN:</b> Alsancak durağından yürüyerek 8 dakika', '<b>İZBAN train:</b> eight minutes on foot from Alsancak')], ['V', L('<b>Vapur:</b> Alsancak iskelesinden 10 dakika', '<b>Ferry:</b> ten minutes from Alsancak pier')], ['P', L('<b>Araba:</b> Sokakta yer olmuyor, katlı otoparka bırakın', '<b>Car:</b> there’s never space on the street, use the multi-storey')]], dugme: ['es-dugme', 'es-dugme cizgi'], form: [L('Sizi arayalım', 'We’ll call you'), L('Ne aradığınızı yazın, uyan ev çıkınca da haber veriyoruz.', 'Tell us what you’re after. We’ll also let you know when something suitable comes up.')] })}
    </main>
    <i class="es-dalga" aria-hidden="true"></i>
    ${yer.alt(L('Alsancak ve Karaköy’de emlak ofisi. 2009’dan beri aynı dükkândayız.', 'Estate agents in Alsancak and Karaköy. In the same shop since 2009.'), [[L('İletişim', 'Contact'), [yer.ara(), yer.yaz(), yer.yol()]], [L('Evler', 'Homes'), [btn('tipGit', 'satilik', L('Satılık', 'For sale')), btn('tipGit', 'kiralik', L('Kiralık', 'To rent')), go('es-semt', L('Semtler', 'Areas'))]], [L('Ev sahibine', 'For owners'), [go('es-sat', L('Evim kaça gider', 'What’s my home worth')), go('es-tapu', L('Satarken ne lazım', 'What you need to sell')), L('Yetki belgesi no: örnek', 'Licence number: sample')]]])}`,

  parts: {
    fav: s => { const n = Object.values(s.fav).filter(Boolean).length; return btn('favAc', '', `${icon('kalp')}<span>${L('Ayırdıklarım', 'Saved')}</span> <b>${n}</b>`, 'es-fav'); },
    // Vitrindeki ilan kâğıtları
    vitrin: s => {
      const say = t => ILAN.filter(x => (!t || x.tip === t) && (!s.il || x.il === s.il)).length;
      return `<div class="es-suz"><div role="group" aria-label="${L('İlan türü', 'Type')}">${[['', L('Hepsi', 'All')], ['satilik', L(...TIP.satilik)], ['kiralik', L(...TIP.kiralik)]].map(([id, n]) => btn('tip', id, `${n} <b>${say(id)}</b>`, '', `aria-pressed="${s.tip === id}"`)).join('')}</div><div role="group" aria-label="${L('Şehir', 'City')}">${['İzmir', 'İstanbul'].map(x => btn('sehir', x, isim(x), '', `aria-pressed="${s.il === x}"`)).join('')}</div></div>
      <ul class="es-kagitlar">${suz(s).map((x, i) => `<li class="${x.tip}" style="--i:${i};--d:${{ a: -.6, b: .5, c: -.3, d: .6, e: .4, f: -.5 }[x.id]}deg"><button type="button" class="es-kagit" data-act="ac" data-arg="${x.id}"><span class="es-ustu"><b>${L(...TIP[x.tip])}</b>${x.no}</span><i>${img(ef(x.foto[0]), baslik(x), '', true)}${x.video ? `<u>${icon('oynat')}${L('Videosu var', 'Video')}</u>` : ''}</i><strong>${virgullu([odasi(x), alan(x.m2)])}</strong><span>${virgullu([isim(x.semt), kati(x)])}</span><b class="es-fosfor">${fiyat(x)}</b><em>${L(...x.not)}</em></button>${btn('fav', x.id, icon('kalp'), 'es-kalp', `aria-pressed="${!!s.fav[x.id]}" aria-label="${x.no}: ${L('ayır', 'save')}"`)}</li>`).join('')}</ul>`;
    },
    // Kapının camı: açıkken içeride Nehir oturuyor, kapalıyken ışıklar sönük
    kapi: () => { const d = yer.durum(); return `${d.acik ? img(ef('nehir-ic'), L('Nehir ofiste, yeşil koltukta oturuyor', 'Nehir in the office, on the green sofa'), '', true) : img(ef('ofis'), L('Işıkları sönük ofis', 'The office with the lights off'), '', true)}<p class="es-asili ${d.acik ? '' : 'kapali'}"><b>${d.acik ? L('AÇIK', 'OPEN') : L('KAPALI', 'CLOSED')}</b><span>${d.ne}</span></p>`; },
    bakis: s => {
      const [, , ad, bak, sor, cevap] = NOKTA[s.nokta], n = NOKTA.length;
      return `<div class="es-oda-foto">${img('emlak/b1', L('E-198’in salonu: şömine, gri kaplama duvar, mavi koltuk', 'The living room of E-198 with a fireplace, a grey panelled wall and a blue sofa'))}${NOKTA.map(([x, y, a], i) => btn('nokta', i, i + 1, 'es-nokta', `style="left:${x}%;top:${y}%" aria-pressed="${i === s.nokta}" aria-label="${i + 1}. ${L(...a)}"`)).join('')}</div>
      <div class="es-sorgu"><p class="es-kac">${s.nokta + 1} / ${n}</p><h3>${L(...ad)}</h3><p>${L(...bak)}</p><blockquote>${L(`“${sor[0]}”`, `“${sor[1]}”`)}</blockquote><p class="es-cevap"><b>${L('E-198’de', 'In E-198')}</b>${L(...cevap)}</p><div>${btn('nokta', (s.nokta + n - 1) % n, icon('geri'), 'es-ok-dugme', `aria-label="${L('Önceki', 'Previous')}"`)}${btn('nokta', (s.nokta + 1) % n, `${L('Sıradaki', 'Next')}: ${L(...NOKTA[(s.nokta + 1) % n][2])}${icon('ok')}`, 'es-ok-dugme uzun')}</div></div>`;
    },
    // Nehir'in kareli kâğıda yazdığı hesap
    hesap: s => {
      const h = hesapla(s.hs), { x } = h, kira = x.tip === 'kiralik', tl = n => (ORI_DIL.kod === 'tr' ? num(Math.round(n / 10) * 10) : money(n)), sinir = enCok(x), kredi = Math.min(s.hs.kredi, sinir);
      const satir = kira ? [[L('İlk ay kira', 'First month’s rent'), h.s[0]], [L('Depozito, 2 kira', 'Deposit, two months'), h.s[1]], [L('Aidat', 'Service charge'), h.s[2]], [L('Bize, yarım kira + KDV', 'Our fee, half a month + VAT'), h.s[3]]]
        : [[h.bank ? L('Peşinat', 'Down payment') : L('Evin fiyatı', 'The price'), h.s[0]], [L(`Tapu harcı, %${s.hs.harc}`, `Title-deed tax, ${s.hs.harc}%`), h.s[1]], [L('Döner sermaye', 'Registry fee'), h.s[2]], [L('Bize, %2 + KDV', 'Our fee, 2% + VAT'), h.s[3]], ...(h.bank ? [[L('Bankanın ekspertizi', 'The bank’s valuation'), h.s[4]]] : [])];
      return `<div class="es-kareli"><p class="es-kagit-bas">Eşik Emlak<small dir="ltr">1469 Sokak 12, Alsancak</small></p><p class="es-yazi-bas">${adi(x)}</p><dl>${satir.map(([k, v]) => `<div><dt>${k}</dt><dd>${tl(v)}</dd></div>`).join('')}</dl><p class="es-toplam"><span>${kira ? L('Taşınırken', 'To move in') : L('Cebinizden', 'You’ll need')}</span><b>${tl(h.top)}</b></p>${h.ay ? `<p class="es-sonra">${L(`sonra ayda ${tl(h.ay)}, ${s.hs.vade} ay`, `then ${tl(h.ay)} a month for ${s.hs.vade} months`)}</p>` : kira ? `<p class="es-sonra">${L(`sonra ayda ${tl(x.p + x.aidat)}`, `then ${tl(x.p + x.aidat)} a month`)}</p>` : ''}</div>
      <div class="es-ayar"><h2>${L('Fiyatın üstüne gelenler', 'What comes on top of the price')}</h2><p>${L('Tapu harcı, bizim ücretimiz, bankanın masrafı. Nehir bunu gelen herkese bir kâğıda yazıp veriyor. Evi seçin, sizinkini yazsın.', 'Tax, our fee, the bank’s costs. Nehir writes it all down for everyone who comes in. Pick a home to see yours.')}</p>
        <div class="es-evler" role="group" aria-label="${L('Ev', 'Home')}">${ILAN.map(y => btn('hsEv', y.id, `${img(ef(y.foto[0]), isim(y.semt))}<span>${y.no}</span>`, '', `aria-pressed="${y.id === x.id}" title="${isim(y.semt)}"`)).join('')}</div>
        ${kira ? `<p class="es-dip">${L('Bizim ücretimiz bir aylık kira. Yarısını ev sahibi ödüyor.', 'Our fee is one month’s rent. The owner pays half of it.')}</p>` : `<label>${L('Bankadan', 'From the bank')} <b>${h.bank ? `${tl(h.bank)} (${yuzde(kredi)})` : L('Kredi yok', 'No mortgage')}</b><input type="range" min="0" max="${sinir}" step="5" value="${kredi}" data-bind="hsAyar" data-arg="kredi" aria-label="${L('Kredi oranı', 'Mortgage share')}"></label><p class="es-dip">${L(`Enerji kimliği ${x.enerji}. Bu fiyattaki evde banka en çok ${yuzde(sinir)} kredi verebiliyor.`, `Energy rating ${x.enerji}. By law a bank can lend at most ${yuzde(sinir)} on a home at this price.`)}</p>
        ${h.bank ? `<div class="es-ikili"><label>${L('Vade', 'Term')} <b>${L(`${s.hs.vade} ay`, `${s.hs.vade} months`)}</b><input type="range" min="24" max="120" step="12" value="${s.hs.vade}" data-bind="hsAyar" data-arg="vade"></label><label>${L('Aylık faiz', 'Monthly rate')} <b>${yuzde(s.hs.oran)}</b><input type="range" min="1.5" max="4" step="0.05" value="${s.hs.oran}" data-bind="hsAyar" data-arg="oran"></label></div>` : ''}
        <div class="es-harc"><span>${L('Tapu harcı', 'Title-deed tax')}</span><div role="group">${[[2, L('Yarısı benden', 'I pay half')], [4, L('Hepsi benden', 'I pay it all')]].map(([v, n]) => btn('hsHarc', v, n, '', `aria-pressed="${s.hs.harc === v}"`)).join('')}</div></div><p class="es-dip">${L('Kanunda yarı yarıya. Satıcı hepsini sizden isteyebiliyor, pazarlıkta konuşun.', 'By law it’s split. Sellers often ask the buyer to cover it all, so bring it up when you negotiate.')}</p>`}</div>`;
    },
    tapu: s => {
      const t = TAPU[s.rol];
      return `<div class="es-roller" role="tablist">${Object.entries(TAPU).map(([id, x]) => btn('rol', id, L(...x.ad), '', `role="tab" aria-selected="${s.rol === id}"`)).join('')}</div>
      <div class="es-getir"><h3>${L('Yanınızda olsun', 'Bring with you')}</h3><ul>${t.getir.map(([a, b]) => `<li><b>${L(...a)}</b><span>${L(...b)}</span></li>`).join('')}</ul></div>
      <div class="es-akis"><h3>${s.rol === 'kira' ? L('Sözleşme günü', 'Lease day') : L('O gün', 'On the day')}</h3><ol>${t.saat.map(([z, y]) => `<li><b>${vakit(z)}</b><span>${L(...y)}</span></li>`).join('')}</ol></div>`;
    },
    semtler: s => SEMT.map(x => {
      const acik = s.semt === x.ad, v = ILAN.filter(y => y.semt === x.ad);
      return `<article class="${acik ? 'acik' : ''}">${btn('semt', x.ad, `${img(ef(x.foto), L(...x.alt))}<span>${isim(x.ad)}</span>`, '', `aria-expanded="${acik}"`)}<div><h3>${isim(x.ad)}</h3><p>${L(x.tr, x.en)}</p><dl><div><dt>${L('Metrekaresi', 'Per m²')}</dt><dd>${aralik(x.m2)}</dd></div><div><dt>${L('2+1 kirası', 'Two-bed rent')}</dt><dd>${aralik(x.kira)}</dd></div></dl><p class="es-bilen">${L(`${EKIP[x.kim].sor} sorun. Vitrinde:`, `Ask ${EKIP[x.kim].ad}. In the window:`)} ${v.map(y => btn('ac', y.id, y.no, 'es-bag')).join(' ')}</p></div></article>`;
    }).join(''),
    // Satış defteri: o semtte son satılan üç ev ve onlardan çıkan fiyat aralığı
    sat: s => {
      const e = s.ev, [a, b] = deger(e), son = semt(e.semt).satis, orta = f => Math.round(topla(son.map(f)) / son.length), gunde = orta(r => r[6]), inis = orta(r => 100 - r[5] * 100 / r[4]);
      return `<div class="es-giris-form"><label>${L('Semt', 'Area')}<select data-bind="evAyar" data-arg="semt">${SEMT.map(x => `<option value="${x.ad}" ${e.semt === x.ad ? 'selected' : ''}>${isim(x.ad)}</option>`).join('')}</select></label><label>${L('Brüt metrekare', 'Gross size')} <b>${alan(e.m2)}</b><input type="range" min="45" max="350" step="5" value="${e.m2}" data-bind="evAyar" data-arg="m2"></label><div class="es-secim">${btn('evSec', 'yeni', `<i></i>${L('Son beş yılda tadilat gördü', 'Renovated in the last five years')}`, '', `role="checkbox" aria-checked="${e.yeni}"`)}${btn('evSec', 'asansor', `<i></i>${L('Asansör var', 'There’s a lift')}`, '', `role="checkbox" aria-checked="${e.asansor}"`)}</div>
        <p class="es-tahmin"><small>${virgullu([isim(e.semt), alan(e.m2)])}</small><span>${L(`<b>${money(a)}</b> ile`, `<b>${money(a)}</b> to`)}</span> <span>${L(`<b>${money(b)}</b> arası`, `<b>${money(b)}</b>`)}</span></p>
        ${s.sOk ? `<p class="es-ok">${icon('onay')}<span>${L(`Numaranızı aldık. ${EKIP[semt(e.semt).kim].ad} arayıp gün ayarlayacak, bakması yarım saat sürüyor.`, `Got it. ${EKIP[semt(e.semt).kim].ad} will call to set a day. The visit takes half an hour.`)}</span></p>` : `<form data-submit="degerIste"><input name="tel" type="tel" autocomplete="tel" maxlength="20" value="${esc(s.sTel)}" data-bind="sTel" placeholder="0532 000 00 00" aria-label="${L('Telefonunuz', 'Your phone')}"><button class="es-dugme">${L('Gelip bakın', 'Come and see it')}</button><small>${L('Görmeden ancak bu kadarını söyleyebiliyoruz. Bakmaya gelmemiz ücretsiz. Örnek sitedir, numaranız kaydedilmez.', 'Without seeing it, that’s as close as we can get. The visit is free. Sample site, your number isn’t saved.')}</small></form>`}</div>
      <div class="es-satis"><table><caption>${L(`${isim(e.semt)}, son sattıklarımız`, `Our last sales in ${isim(e.semt)}`)}</caption><thead><tr><th>${L('Ay', 'Month')}</th><th>${L('Ev', 'Home')}</th><th>${L('İstedik', 'Asked')}</th><th>${L('Satıldı', 'Sold')}</th><th>${L('Gün', 'Days')}</th></tr></thead><tbody>${son.map(([ay, oda, yat, m2, ist, sat, gun]) => `<tr><td>${month(-ay)}</td><td>${virgullu([odasi({ oda, yat }), alan(m2)])}</td><td>${money(ist)}</td><td><b>${money(sat)}</b></td><td>${gun}</td></tr>`).join('')}</tbody></table><p>${L(`Üçü ortalama ${gunde} günde satıldı, istenenin %${inis} altına.`, `On average: ${gunde} days, ${inis}% under the asking price.`)}</p></div>`;
    }
  },

  layers: {
    ilan: (s, k) => {
      const x = ev(k.id), kira = x.tip === 'kiralik', gor = k.f === 'v', bank = !kira && x.p * enCok(x) / 100, e = EKIP[x.kisi];
      return { type: 'pencere es-ilan', label: `${x.no} ${baslik(x)}`, html: `<div class="es-galeri"><figure>${gor ? loop(`emlak/${x.video}`) : img(ef(x.foto[k.f]), `${baslik(x)} ${k.f + 1}`)}</figure><div>${x.video ? btn('foto', 'v', `${img(ef(`${x.video}-ilk`))}${icon('oynat')}`, 'video', `aria-label="${L('Evin videosu', 'Video of the home')}" aria-pressed="${gor}"`) : ''}${x.foto.map((f, i) => btn('foto', i, img(ef(f)), '', `aria-label="${L('Fotoğraf', 'Photo')} ${i + 1}" aria-pressed="${k.f === i}"`)).join('')}</div></div>
        <div class="es-ilan-govde"><div><p class="es-ustu"><b class="${x.tip}">${L(...TIP[x.tip])}</b>${x.no} · ${virgullu([isim(x.semt), isim(x.il)])}</p><h2>${baslik(x)}</h2><p>${L(x.trD, x.enD)}</p>
          <div class="es-aci">${img(ef(`${x.kisi}-kart`), e.ad)}<p>${L(...x.aci)}<b>${e.ad}</b></p></div>
          <dl class="es-olcu">${[[L('Oda', 'Rooms'), odasi(x)], [L('Brüt', 'Gross'), alan(x.m2)], [L('Kat', 'Floor'), isim(x.kat)], [L('Yapım', 'Built'), x.yil], [L('Enerji', 'Energy'), x.enerji], [L('Aidat', 'Service charge'), x.aidat ? money(x.aidat) : L('Yok', 'None')]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
          <h3>${x.araba ? L('Arabayla kaç dakika', 'Minutes by car') : L('Yürüyerek kaç dakika', 'Minutes on foot')}</h3><ul class="es-yakin">${x.yakin.map(([n, d]) => `<li><b>${d}</b>${L(...n)}</li>`).join('')}</ul></div>
        <aside><p class="es-fiyat">${fiyat(x)}</p>${kira ? `<p class="es-dip">${L(`Aidatla ayda ${money(x.p + x.aidat)}.`, `${money(x.p + x.aidat)} a month with the service charge.`)}</p>` : `<p class="es-dip">${L(`Banka en çok ${money(bank)} verebiliyor.`, `A bank can lend up to ${money(bank)}.`)}</p>`}${btn('hsGit', x.id, L('Toplam ne tutar?', 'What’s the total?'), 'es-bag')}
          ${k.ok ? `<div class="es-ok dik">${icon('onay')}<b>${k.an ? anYaz(k.an) : L('Sizi arayıp gün bakacağız', 'We’ll call to find a day')}</b><span>${k.an ? L(`${e.ad} o sabah arayıp teyit ediyor. Gelemeyecekseniz mesaj atın yeter.`, `${e.ad} will call that morning to confirm. If you can’t make it, just send a message.`) : L(`${e.ad} bugün arıyor.`, `${e.ad} will call today.`)}</span></div>`
          : `<form data-submit="gez"><h3>${L(`${e.ad} şu saatlerde boş`, `${e.ad} is free at`)}</h3><div class="es-saatler">${e.bos.map(([g, l]) => `<div><span>${tam(g, { weekday: 'short', day: 'numeric' })}</span>${l.map(t => btn('an', `${g}|${t}`, vakit(t), '', `aria-pressed="${k.an === `${g}|${t}`}"`)).join('')}</div>`).join('')}</div>
            <label>${L('Adınız', 'Your name')}<input name="ad" maxlength="40" autocomplete="name" value="${esc(s.gAd)}" data-bind="gAd" placeholder="${isim('Zeynep A.')}"></label><label>${L('Telefonunuz', 'Your phone')}<input name="tel" type="tel" maxlength="20" autocomplete="tel" value="${esc(s.gTel)}" data-bind="gTel" placeholder="0532 000 00 00"></label><button class="es-dugme">${k.an ? L('Bu saatte gezeyim', 'Book this time') : L('Beni arayın', 'Call me')}</button><small>${L('Örnek sitedir, bilgileriniz kaydedilmez.', 'Sample site. Your details aren’t saved.')}</small></form>`}</aside></div>` };
    },
    fav: s => { const l = ILAN.filter(x => s.fav[x.id]); return { type: 'cekmece', label: L('Ayırdıklarım', 'Saved'), html: `<h2>${L('Ayırdıklarım', 'Saved homes')}</h2>${l.length ? `<ul class="es-kayit">${l.map(x => `<li>${btn('ac', x.id, `${img(ef(x.foto[0]))}<span><b>${fiyat(x)}</b>${virgullu([isim(x.semt), odasi(x)])}<small><bdi>${x.no}</bdi> · ${alan(x.m2)}</small></span>`)}</li>`).join('')}</ul>${yer.yaz('es-dugme', L('Bunları görmek istiyorum', 'I’d like to see these'), L(`Merhaba, şu evleri görmek istiyorum: ${virgullu(l.map(x => x.no))}`, `Hi, I’d like to see these homes: ${virgullu(l.map(x => x.no))}`))}` : `<p>${L('Vitrindeki kâğıtların köşesinde kalp var. Dokunduğunuz ev burada duruyor.', 'Each sheet in the window has a heart in the corner. The homes you tap are kept here.')}</p>`}` }; }
  },

  act: {
    tip(s, v) { s.tip = v; }, sehir(s, v) { s.il = s.il === v ? '' : v; },
    tipGit(s, v) { s.tip = v; s.il = ''; setTimeout(() => document.getElementById('es-giris').scrollIntoView({ behavior: 'smooth' }), 30); },
    ac(s, id) { s.goruntu[id]++; s.layer = { name: 'ilan', id, f: 0 }; }, foto(s, i) { s.layer.f = i === 'v' ? 'v' : +i; }, an(s, v) { s.layer.an = s.layer.an === v ? '' : v; },
    fav(s, id) { s.fav[id] = !s.fav[id]; }, favAc(s) { s.layer = { name: 'fav' }; },
    nokta(s, i) { s.nokta = +i; }, rol(s, v) { s.rol = v; }, semt(s, v) { s.semt = v; },
    hsEv(s, id) { s.hs.id = id; }, hsHarc(s, v) { s.hs.harc = +v; }, hsAyar(s, v, node) { s.hs[node.dataset.arg] = +v; },
    hsGit(s, id) { s.hs.id = id; s.layer = null; setTimeout(() => document.getElementById('es-hesap').scrollIntoView({ behavior: 'smooth' }), 60); },
    evAyar(s, v, node) { const k = node.dataset.arg; s.ev[k] = k === 'm2' ? +v : v; }, evSec(s, k) { s.ev[k] = !s.ev[k]; },
    gAd(s, v) { s.gAd = v; }, gTel(s, v) { s.gTel = v; }, sTel(s, v) { s.sTel = v; },
    gez(s, v) {
      const x = ev(s.layer.id), { an } = s.layer;
      s.talep.unshift({ id: s.sonId++, ad: v.ad.trim() || 'Zeynep A.', ilan: x.id, asama: 0, tip: x.tip, butce: x.p * 1.25, il: '', saat: ['Şimdi', 'Now'], an, yeni: true });
      s.sayi[x.id]++; s.layer.ok = true;
      return { toast: an ? L('Saatiniz ayrıldı', 'Your time is booked') : L('Numaranızı aldık', 'We’ve got your number'), panel: 'talep' };
    },
    degerIste(s) {
      const e = s.ev; s.sOk = true;
      s.talep.unshift({ id: s.sonId++, ad: 'Orhan P.', ilan: null, konu: [`${e.semt}, ${e.m2} m². Evini satacak, gelip bakmamızı istiyor.`, `${e.semt}, ${e.m2} m². Selling, wants us to come and see it.`], asama: 0, tip: 'satilik', butce: 0, saat: ['Şimdi', 'Now'], yeni: true });
      return { toast: L('Numaranızı aldık', 'We’ve got your number'), panel: 'talep' };
    },
    ilerle(s, id) { const t = s.talep.find(x => x.id === +id); t.yeni = false; t.asama = t.an && !t.asama ? 2 : Math.min(3, t.asama + 1); if (t.asama === 3 && t.ilan) t.teklif = Math.round(ev(t.ilan).p * .95 / 50000) * 50000; },
    oner(s, a) { s.onerildi[a] = true; return { toast: L('İlan müşteriye mesajla gitti', 'Listing sent to the client') }; },
    gorusYaz(s, a) { const [id, g] = a.split('|'), z = s.gezi.find(x => x.id === +id), t = s.gorus[z.ilan]; if (z.gorus) return; z.gorus = g; s.gezen[z.ilan]++; t[g] = (t[g] || 0) + 1; return { toast: L('Ev sahibinin raporuna yazıldı', 'Added to the owner’s report') }; },
    raporAc(s, id) { s.raporu = s.raporu === id ? '' : id; }, raporGonder(s, id) { s.rapor[id] = true; return { toast: L(`${isim(ev(id).sahip)} için rapor gönderildi`, `Report sent to ${isim(ev(id).sahip)}`) }; }
  },

  panel: {
    name: ['Müşteri takibi', 'Client tracking'], hint: ['Bugün iki yer gösterme var, 14.00 ve 16.30.', 'Two viewings today, 14:00 and 16:30.'],
    tabs: [['talep', ['Müşteriler', 'Clients'], s => s.talep.filter(t => !t.asama).length], ['esles', ['Uygun evler', 'Matches']], ['ilan', ['Ev sahipleri', 'Owners']]],
    view: {
      talep: s => `<div class="p-bas"><div><h1>${L('Müşteriler', 'Clients')}</h1><p>${L('Siteden, ilan sitelerinden ve telefonla gelenler', 'From the website, the property portals and the phone')}</p></div></div>
        <section class="kutu es-bugun"><h2>${L('Bugünkü yer göstermeler', 'Today’s viewings')}</h2><ul>${s.gezi.map(z => { const x = ev(z.ilan); return `<li><b>${vakit(z.saat)}</b>${img(ef(x.foto[0]))}<div><strong>${adi(x)}</strong><span>${isim(z.ad)} · ${kisi(x)}</span><small>${L('Anahtar', 'Keys')}: ${L(...x.anahtar)}</small></div>${z.gorus ? tag(L(...GORUS.find(g => g[0] === z.gorus)[1]), z.gorus === 'begendi' ? 'iyi' : 'dikkat') : `<div class="es-dedi"><span>${L('Ne dedi?', 'What did they say?')}</span>${GORUS.map(([id, n]) => btn('gorusYaz', `${z.id}|${id}`, L(...n), 'p-dugme')).join('')}</div>`}</li>`; }).join('')}</ul></section>
        <div class="es-tahta">${ASAMA().map((n, a) => { const l = s.talep.filter(t => t.asama === a); return `<section><h2>${n}<span>${l.length}</span></h2>${l.map(t => { const x = t.ilan && ev(t.ilan); return `<article class="${t.yeni ? 'yeni-kart' : ''}">${x ? img(ef(x.foto[0])) : ''}<b>${esc(L(t.ad, t.en || t.ad))}</b><p>${x ? `${adi(x)}<br>${t.teklif ? L(`Teklifi ${money(t.teklif)}`, `Offered ${money(t.teklif)}`) : fiyat(x)}` : isim(t.konu)}</p>${t.an ? `<p class="es-an">${icon('takvim')}${anYaz(t.an)}</p>` : ''}<footer><small>${L(...t.saat)}</small>${a < 3 ? btn('ilerle', t.id, t.an && !a ? L('Saati onayla', 'Confirm the time') : [L('Arandı', 'Called'), L('Randevu ver', 'Book viewing'), L('Teklif geldi', 'Offer in')][a], `p-dugme ${a ? '' : 'ana'}`) : tag(L('Pazarlıkta', 'Negotiating'), 'dikkat')}</footer></article>`; }).join('') || `<p class="es-bosluk">${L('Kimse yok', 'Nobody here')}</p>`}</section>`; }).join('')}</div>`,
      esles: s => `<div class="p-bas"><div><h1>${L('Müşteriye uygun evler', 'Homes that match')}</h1><p>${L('Bütçesine ve aradığı şehre göre', 'Based on budget and city')}</p></div></div><div class="p-izgara">${s.talep.filter(t => t.ilan).map(t => `<div class="kutu s6"><h2>${esc(L(t.ad, t.en || t.ad))}<small class="es-butce">${L('Bütçe', 'Budget')} ${money(t.butce)}</small></h2><ul class="liste">${uyan(s, t).map(x => `<li>${img(ef(x.foto[0]))}<div><b>${adi(x)}</b><small>${odasi(x)} · ${fiyat(x)}</small></div>${btn('oner', `${t.id}-${x.id}`, s.onerildi[`${t.id}-${x.id}`] ? L('Gitti', 'Sent') : L('Müşteriye gönder', 'Send'), 'p-dugme', s.onerildi[`${t.id}-${x.id}`] ? 'disabled' : '')}</li>`).join('') || `<li class="es-bosluk">${L('Elimizde uyan başka ev yok', 'Nothing else fits')}</li>`}</ul></div>`).join('')}</div>`,
      ilan: s => {
        return `<div class="p-bas"><div><h1>${L('Ev sahipleri', 'Owners')}</h1><p>${L('Her cuma gönderilen rapor, son 30 gün', 'The report we send every Friday, last 30 days')}</p></div></div>${kpi([[L('İlanlara bakan', 'Views'), num(topla(s.goruntu))], [L('Arayan, yazan', 'Got in touch'), num(topla(s.sayi))], [L('Evi gezen', 'Came to see'), num(topla(s.gezen))], [L('Bu yıl ortalama satış süresi', 'Average time to sell this year'), L(`${SURE} gün`, `${SURE} days`)]])}
        <ul class="es-sahipler">${ILAN.map(x => { const g = s.gorus[x.id], acik = s.raporu === x.id, dedi = GORUS.filter(([id]) => g[id]).sort((a, b) => g[b[0]] - g[a[0]]); return `<li class="kutu"><div class="es-sahip">${img(ef(x.foto[0]))}<div><b>${L(...x.sahip)}</b><small>${adi(x)} · ${L(`${x.gun} gündür vitrinde`, `listed ${x.gun} days ago`)}</small></div><dl>${[[L('bakan', 'views'), s.goruntu[x.id]], [L('arayan', 'calls'), s.sayi[x.id]], [L('gezen', 'visits'), s.gezen[x.id]]].map(([a, b]) => `<div><dd>${num(b)}</dd><dt>${a}</dt></div>`).join('')}</dl><p>${dedi.map(([id, n]) => `<span class="${id === 'begendi' ? 'iyi' : ''}">${L(...n)} <b>${g[id]}</b></span>`).join('') || `<small>${L('Henüz gezen olmadı', 'No visits yet')}</small>`}</p>${s.rapor[x.id] ? tag(L('Rapor gitti', 'Report sent'), 'iyi') : btn('raporAc', x.id, acik ? L('Kapat', 'Close') : L('Rapora bak', 'See the report'), 'p-dugme', `aria-expanded="${acik}"`)}</div>${acik && !s.rapor[x.id] ? `<div class="es-rapor"><p>${raporu(s, x)}</p>${btn('raporGonder', x.id, L('WhatsApp’tan gönder', 'Send on WhatsApp'), 'p-dugme ana')}</div>` : ''}</li>`; }).join('')}</ul>`;
      }
    }
  },
  film: {
    title: ['Mavişehir 3+1 daire videosu', 'Three-bedroom flat in Mavişehir'], text: ['İlan sayfasında ve Instagram’da duruyor, ilan portallarına da aynı video yükleniyor.', 'On the listing page and on Instagram. The same video goes on the property portals too.'],
    muzik: 'Limit 70', sesler: ['tr', 'en', 'ru', 'ar'],
    ses: ['Mavişehir’de satılık üç artı bir, yüz kırk iki metrekare. Yedinci katta, güneybatı cepheli, mutfağı salona açık. Kapalı otoparkı var, krediye uygun. Yerinde görmek isterseniz Eşik Emlak’ı arayın.', 'A three-bedroom flat for sale in Mavişehir, one hundred and forty-two square metres. It’s on the seventh floor, facing south-west, with an open kitchen. There’s covered parking. To see it, give Eşik a call.'],
    post: ['Mavişehir’de satılık 3+1. 142 m², 7. kat, güneybatı cephe, kapalı otopark. Krediye uygun. Detay için yazabilir ya da arayabilirsiniz. İlan no E-214 #mavişehirsatılık #esikemlak', 'For sale in Mavişehir: three bedrooms, 142 m², seventh floor, south-west facing, covered parking. Message or call us for details. Ref. E-214 #esikemlak'],
    scenes: [{ text: ['Mavişehir’de satılık 3+1', 'Three-bedroom flat for sale'], shot: ['Mutfak', 'Kitchen'] }, { text: ['142 m², 7. kat', '142 m², seventh floor'], shot: ['Yemek köşesi', 'Dining corner'] }, { text: ['3 oda, 1 salon', 'Three bedrooms'], shot: ['Yatak odası', 'Bedroom'] }, { text: ['Mutfak salona açık', 'Open kitchen'], shot: ['Açık mutfak', 'Open kitchen'] }, { text: ['Kapalı otopark, krediye uygun', 'Covered parking'], shot: ['Ebeveyn yatak odası', 'Main bedroom'] }, { text: ['18,5 milyon TL', '€370,000'], small: ['İlan no E-214 · 0850 000 00 00', 'Ref. E-214 · 0850 000 00 00'], cta: ['Evi görmek istiyorum', 'Book a viewing'], shot: ['Salon', 'Living room'] }]
  }
});
