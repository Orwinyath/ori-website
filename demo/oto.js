// Rölanti: üç ustalı mahalle servisi. Fiyat araç sınıfına göre baştan yazılır; ek iş çıkarsa
// müşteri fotoğrafı ve fiyatı telefonunda görüp onaylar, onay ustanın iş emrine düşer.

const SINIF = [['kucuk', 'Küçük', 'Small', 'Clio, i20, Egea', 1], ['orta', 'Orta', 'Medium', 'Corolla, Megane, Civic', 1.2], ['buyuk', 'SUV ve büyük', 'SUV and large', 'Tucson, Passat, Duster', 1.45]];
// Fiyat listesindeki işler. sabit: araç sınıfına göre değişmez
const IS = [
  { id: 'bakim', ad: ['Periyodik bakım', 'Regular service'], p: 4800, dk: 120, tr: 'Motor yağı, yağ, hava ve polen filtresi', en: 'Engine oil, plus oil, air and cabin filters' },
  { id: 'fren', ad: ['Ön fren balatası', 'Front brake pads'], p: 3600, dk: 90, tr: 'İki ön teker. Diskler incelmişse haber veriyoruz', en: 'Both front wheels. If the discs are thin we let you know' },
  { id: 'lastik', ad: ['Lastik değişimi ve balans', 'Tyre change and balancing'], p: 1600, dk: 45, tr: 'Dört lastik. Diğer takımı bizde bırakabilirsiniz', en: 'Four tyres. You can leave your other set with us' },
  { id: 'aku', ad: ['Akü değişimi', 'Battery replacement'], p: 4200, dk: 30, tr: 'Dinamoyu da ölçüyoruz. Eski akü bizde kalırsa bu fiyat', en: 'We test the alternator too. Price assumes you leave the old one' },
  { id: 'klima', ad: ['Klima bakımı', 'Air-con service'], p: 1900, dk: 60, tr: 'Kaçak kontrolü, gaz tamamlama, polen filtresi', en: 'Leak check, gas top-up, cabin filter' },
  { id: 'ariza', ad: ['Arıza tespiti', 'Fault finding'], p: 900, dk: 30, sabit: true, tr: 'İşi bize yaptırırsanız bu parayı almıyoruz', en: 'Free if we do the repair' }
];
// Sitedeki iş kartları: sürücünün anlattığı derde göre yazılır. is boşsa fiyat listesinde yok, önce arabaya bakılır
const HIZMET = [
  { foto: 'bakim', is: 'bakim', ad: ['Periyodik bakım', 'Regular service'], tr: 'Yağı ve filtreleri değiştiriyoruz. Araba liftteyken frenine, lastiğine, altına da bakıp ne gördüysek söylüyoruz.', en: 'Oil and filters. While it’s up on the lift we also look at the brakes, the tyres and underneath, and tell you what we saw.' },
  { foto: 'fren', is: 'fren', ad: ['Fren', 'Brakes'], tr: 'Frene basınca ötüyorsa ya da direksiyon titriyorsa bekletmeyin. Balatanın kaç milim kaldığını ölçüp söylüyoruz.', en: 'If it squeals or the wheel shakes when you brake, don’t leave it. We measure the pads and tell you how many millimetres are left.' },
  { foto: 'ariza', is: 'ariza', ad: ['Arıza tespiti', 'Fault finding'], tr: 'Arıza lambası yanınca cihaza bağlıyoruz. Çıkan kodu ekranda size de gösterip ne demek olduğunu anlatıyoruz.', en: 'When a warning light comes on we plug in the scanner, show you the code on the screen and explain what it means.' },
  { foto: 'aku', is: 'aku', ad: ['Akü, marş, şarj', 'Battery, starter, charging'], tr: 'Sabah marş basmıyorsa suç her zaman aküde olmuyor. Akü satmadan önce dinamoyu ölçüyoruz.', en: 'If it won’t start in the morning, it isn’t always the battery. We test the alternator before we sell you one.' },
  { foto: 'alt', is: '', ad: ['Alt takım', 'Suspension and steering'], tr: 'Kasiste tık tık ses, virajda uğultu, bir tarafa çekme. Rotil, salıncak, amortisör ve rulman değiştiriyoruz.', en: 'Knocking over bumps, humming in corners, pulling to one side. We replace ball joints, control arms, shocks and bearings.' },
  { foto: 'lastik', is: 'lastik', ad: ['Lastik ve balans', 'Tyres and balancing'], tr: 'Yazlık kışlık değişimi, balans, patlak tamiri. Rot cihazımız yok, gerekirse arabayı iki sokak ötedeki rotçuya biz götürüyoruz.', en: 'Seasonal changeovers, balancing, punctures. We don’t have an alignment rig. If you need one, we take the car two streets over ourselves.' },
  { foto: 'klima', is: 'klima', ad: ['Klima', 'Air conditioning'], tr: 'Soğutmuyorsa ya da koku yapıyorsa getirin. Önce kaçağa bakıyoruz, kaçak varken gaz basmak para çöpe demek.', en: 'Bring it in if it won’t cool or it smells. We look for leaks first, because gas in a leaking system is money down the drain.' },
  { foto: 'egzoz', is: '', ad: ['Egzoz', 'Exhaust'], tr: 'Araba traktör gibi ses çıkarmaya başladıysa çoğunlukla susturucu delinmiştir. Kaynak tutuyorsa yenisini satmıyoruz.', en: 'If it’s started to sound like a tractor, the silencer probably has a hole in it. If a weld will hold, we won’t sell you a new one.' },
  { foto: 'motor', is: '', ad: ['Motor ve debriyaj', 'Engine and clutch'], tr: 'Hararet, yağ yakma, triger, kaçıran debriyaj. Otomatik şanzıman açmıyoruz, iyi bir ustası var, sizi ona yolluyoruz.', en: 'Overheating, burning oil, timing belts, slipping clutches. We don’t open automatic gearboxes, but we know someone good and we’ll send you there.' }
];
// Göstergede yanan ışıklar. renk: kırmızı durdurur, sarı bekletmez
const ISIK = [
  { id: 'motor', renk: 'sari', ad: ['Arıza lambası', 'Engine warning'], ne: ['Gidebilirsiniz, uzatmayın', 'You can drive, but don’t put it off'], tr: 'Sabit yanıyorsa bir ara getirin, cihaza bağlayıp bakalım. Yanıp sönüyorsa motor tekliyor demektir, gaza yüklenmeyin ve bizi arayın.', en: 'If it stays on, bring it in when you can and we’ll plug in the scanner. If it’s flashing, the engine is misfiring. Go easy on the throttle and call us.' },
  { id: 'yag', renk: 'kirmizi', ad: ['Yağ basıncı', 'Oil pressure'], ne: ['Sağa çekin, motoru kapatın', 'Pull over and switch off'], tr: 'Beş dakika bekleyip yağ çubuğuna bakın, eksikse tamamlayın. Işık yine sönmüyorsa çalıştırmayın, çekici gönderelim.', en: 'Wait five minutes, check the dipstick and top it up if it’s low. If the light stays on, don’t start it again. We’ll send a tow truck.' },
  { id: 'hararet', renk: 'kirmizi', ad: ['Hararet', 'Engine temperature'], ne: ['Sağa çekin, motoru kapatın', 'Pull over and switch off'], tr: 'Kaputu açıp yarım saat bekleyin. Su kapağını sıcakken açmayın, fena haşlar. Soğuyunca suyu eksikse ekleyip bizi arayın.', en: 'Open the bonnet and wait half an hour. Never open the coolant cap while it’s hot, it will scald you. Once it’s cool, top it up if it’s low and call us.' },
  { id: 'aku', renk: 'kirmizi', ad: ['Şarj', 'Battery charge'], ne: ['Stop etmeden bize gelin', 'Keep it running and come to us'], tr: 'Akü şarj olmuyor, genelde dinamo ya da kayıştır. Klimayı, radyoyu kapatın. Stop ederseniz bir daha basmayabilir.', en: 'The battery isn’t charging. It’s usually the alternator or the belt. Turn off the air-con and radio. If you switch off, it may not start again.' },
  { id: 'fren', renk: 'kirmizi', ad: ['Fren', 'Brakes'], ne: ['Önce el frenine bakın', 'Check the handbrake first'], tr: 'El freni inikken de yanıyorsa hidrolik azalmıştır, balata bitmiş olabilir. Pedal yumuşadıysa arabayı kullanmayın, bizi arayın.', en: 'If it’s on with the handbrake off, the fluid is low and the pads may be worn out. If the pedal feels soft, don’t drive it. Call us.' },
  { id: 'basinc', renk: 'sari', ad: ['Lastik basıncı', 'Tyre pressure'], ne: ['Benzinciye kadar gidin', 'Drive to the nearest petrol station'], tr: 'Dört lastiği de ölçüp eksik olana hava basın. Ertesi gün yine yanıyorsa çivi yemiştir, tamiri on beş dakika sürüyor.', en: 'Check all four and add air where it’s low. If it’s back on the next day you’ve picked up a nail. Fixing it takes fifteen minutes.' }
];
const ASAMA = [['Randevulu', 'Booked'], ['Sırada', 'Waiting'], ['Liftte', 'On the lift'], ['Hazır', 'Ready']];
const SAATLER = ['09.00', '10.30', '12.00', '14.00', '15.30'];
// Önümüzdeki dört çalışma günü; pazar kapalı, cumartesi 15.00’te kapanıyor
const haftaGun = g => new Date(Date.now() + g * 864e5).getDay();
const GUNLER = [1, 2, 3, 4, 5].filter(haftaGun).slice(0, 4);
const kapali = (s, t) => (haftaGun(s.f.gun) === 6 && t > '14.00') || s.arac.some(a => a.gun === s.f.gun && a.saat === t);
const isi = id => IS.find(i => i.id === id);
const kat = id => SINIF.find(x => x[0] === id)[4];
const tutar = (s, id) => (isi(id).sabit ? isi(id).p : Math.round(isi(id).p * kat(s.f.sinif) / 50) * 50);
const toplamF = s => s.f.isler.reduce((t, id) => t + tutar(s, id), 0);
const sure = dk => (dk < 60 ? L(`${dk} dk`, `${dk} min`) : L(`${num(dk / 60)} saat`, `${num(dk / 60)} h`));
const isTop = a => a.tutar + (a.ek?.durum === 'onay' ? a.ek.p : 0);
const plaka = (p, cls = '') => `<span class="rl-plaka ${cls}"><i>TR</i>${esc(p)}</span>`;
const kac = h => (!h.is ? L('Bakınca söylüyoruz', 'Priced after a look') : isi(h.is).sabit ? money(isi(h.is).p) : L(`${money(isi(h.is).p)}’den başlıyor`, `from ${money(isi(h.is).p)}`));
const git = id => document.getElementById(id)?.scrollIntoView();
// Rölanti devrinde duran bir devir saati
const LOGO = '<svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="20"/><path d="M10.5 31a14.5 14.5 0 1 1 23 0"/><path class="ibre" d="M22 23L13.6 17.4"/><circle class="gobek" cx="22" cy="23" r="3"/></svg>';
const sen = s => s.arac.find(a => a.no === s.izle);

ORI.basla({
  id: 'oto', brand: 'Rölanti', sector: ['Oto servis', 'Car service'],
  init: () => ({
    f: { sinif: 'orta', isler: ['bakim'], gun: GUNLER[0], saat: '10.30' }, tamam: null, izle: 412, sonNo: 415, isik: 'motor', ciro: 318400,
    arac: [
      { no: 412, plaka: '34 RLN 07', araba: 'Renault Megane', kim: ['Selin A.', 'Selin A.'], isler: ['bakim'], tutar: 5750, asama: 2, usta: 'Hakan', gun: 0, saat: '09.00', ek: { ad: ['Ön fren balatası bitmek üzere', 'Front brake pads nearly worn out'], p: 4300, durum: 'soruldu', foto: 'oto/is-fren' } },
      { no: 409, plaka: '34 KTM 218', araba: 'Hyundai i20', kim: ['Orhan T.', 'Orhan T.'], isler: ['aku'], tutar: 4200, asama: 3, usta: 'Murat', gun: 0, saat: '09.00' },
      { no: 413, plaka: '06 ANK 54', araba: 'VW Passat', kim: ['Deniz K.', 'Deniz K.'], isler: ['fren', 'klima'], tutar: 7950, asama: 2, usta: 'Murat', gun: 0, saat: '10.30' },
      { no: 414, plaka: '34 PZR 90', araba: 'Dacia Duster', kim: ['Ferhat Y.', 'Ferhat Y.'], isler: ['lastik'], tutar: 2300, asama: 1, usta: '', gun: 0, saat: '12.00' }
    ],
    parca: [['Yağ filtresi', 'Oil filters', 14, 6], ['5W-30 motor yağı (4 L)', '5W-30 oil (4 L)', 5, 8], ['Ön balata takımı', 'Front brake pad sets', 7, 4], ['60 Ah akü', '60 Ah batteries', 2, 3], ['Polen filtresi', 'Cabin filters', 19, 6]], istendi: {}
  }),

  // Dükkânın bilgileri: üst şerit, iletişim, alt bilgi ve panel buradan okur
  yer: {
    tel: '0216 000 00 00', adres: ['Kurbağalıdere Cd., Hasanpaşa, Kadıköy', 'Kurbağalıdere Cd., Hasanpaşa, Kadıköy'], harita: 'Kurbağalıdere Caddesi, Hasanpaşa, Kadıköy, İstanbul',
    saat: { 1: ['08.30', '18.30'], 2: ['08.30', '18.30'], 3: ['08.30', '18.30'], 4: ['08.30', '18.30'], 5: ['08.30', '18.30'], 6: ['09.00', '15.00'] }
  },
  simge: {
    motor: 'M7 9.5h2.5L11 8h5l2 2v1.5h1.5v-1.5h2v7.5h-2V16H18l-2 2.5H9.5L7 16H5v2H3v-7h2v1.5h2zM10.5 5h5M13 5v3', yag: 'M2.5 10.5l3-1.5 3.5 3h5.5l5.5-3.5 1 1.3-5.5 8.2H8L6 15.5zM10 12V9.5M8 9.5h4M21 14.5c.8 1 1.2 1.7 1.2 2.2a1.2 1.2 0 0 1-2.4 0c0-.5.4-1.2 1.2-2.2z',
    hararet: 'M11 14.5V5a1.5 1.5 0 0 1 3 0v9.5M14 6.5h3M14 9.5h3M12.5 14a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM2.5 16.5c1.2 1.2 2.4 1.2 3.6 0M18.5 16.5c1.2 1.2 2.4 1.2 3.6 0M2.5 20.5c1.2 1.2 2.4 1.2 3.6 0s2.4-1.2 3.6 0 2.4 1.2 3.6 0 2.4-1.2 3.6 0 2.4 1.2 3.6 0', aku: 'M3.5 8.5h17v10h-17zM6 8.5V6h3.5v2.5M14.5 8.5V6H18v2.5M6.5 13.5H10M14.5 13.5H18M16.25 11.75v3.5',
    fren: 'M12 6.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11zM12 9v3.8M12 15v.1M5 5.8a9.3 9.3 0 0 0 0 12.4M19 5.8a9.3 9.3 0 0 1 0 12.4', basinc: 'M6.5 4.5c-3 4-3 9 .5 13h10c3.5-4 3.5-9 .5-13M8 20.5v-3M12 20.5v-3M16 20.5v-3M12 7.5v5M12 14.8v.1'
  },
  mesaj: {
    asil: ['rl-fiyat', ['Randevu', 'Book']],
    merhaba: ['Merhaba, buyurun. Arabanın markasını, yılını ve derdini yazarsanız bakalım.', 'Hi there. Tell us the make, the year and what’s wrong with it, and we’ll take a look.'],
    sorular: [['Bugün frene baktırabilir miyim?', 'Can you look at my brakes today?'], ['2017 Clio’nun bakımı ne tutar?', 'How much is a service on a 2017 Clio?'], ['Arabam çalışmıyor, çekici var mı?', 'My car won’t start. Can you send a tow truck?']],
    cevaplar: [['Bugün 15.30 boş, yazayım mı?', '15:30 is free today. Shall I put you down?'], ['Motoru dizel mi, benzinli mi?', 'Is it diesel or petrol?'], ['Getirin, bakmadan fiyat söylemeyeyim.', 'Bring it over. I’d rather not guess a price.']],
    is: {
      ad: ['İş emri aç', 'Open a job sheet'], oldu: ['İş emri açıldı', 'Job sheet opened'],
      yap(s, y) { s.arac.unshift({ no: s.sonNo++, plaka: '34 … …', araba: L('Plaka gelince yazılacak', 'Plate to follow'), kim: y.ad, isler: ['ariza'], tutar: 900, asama: 0, usta: '', gun: GUNLER[0], saat: '09.00', yeni: true }); return { toast: L('İş emri açıldı, Atölye sekmesinde', 'Job sheet opened, see the Workshop tab') }; }
    },
    gelen: () => [
      { no: 'g1', ad: 'Gamze Ö.', saat: '09.41', m: [], form: [[['Telefon', 'Phone'], '0532 000 00 00'], [['Araba', 'Car'], ['2016 Fiat Linea, dizel', '2016 Fiat Linea, diesel']], [['Derdi', 'Problem'], ['Sabah ilk çalıştırınca beyaz duman atıyor, beş dakikaya geçiyor.', 'White smoke when I first start it in the morning, gone in five minutes.']]] },
      { no: 'g2', ad: 'Ferhat Y.', saat: '09.18', m: [{ t: ['Selam, Duster’ın kışlıklarını taktıracağım. Öğlen getirsem olur mu?', 'Hi, I need the winter tyres put on my Duster. Would noon work?'], saat: '09.16' }, { t: ['Lastikler bagajda', 'The tyres are in the boot'], saat: '09.18' }] },
      { no: 'g3', ad: 'Levent S.', saat: '08.52', okundu: true, m: [{ t: ['Dün klimaya bakmıştınız, koku gitti. Elinize sağlık.', 'You looked at my air-con yesterday. The smell’s gone, thank you.'], saat: '08.47' }, { b: 1, t: ['Sağ olun, iyi günlerde kullanın.', 'Glad to hear it. Safe driving.'], saat: '08.52' }] }
    ]
  },
  // Alanlar: [ad, etiket, örnek, tür, paneldeki adı]
  geriara: {
    alan: [['ad', ['Adınız', 'Your name'], 'Selin A.'], ['tel', ['Telefonunuz', 'Your phone'], '0532 000 00 00', 'tel', ['Telefon', 'Phone']], ['arac', ['Arabanız', 'Your car'], ['2018 Renault Clio, dizel', '2018 Renault Clio, diesel'], 'text', ['Araba', 'Car']], ['dert', ['Derdi ne?', 'What’s it doing?'], ['Frene basınca önden ses geliyor, iki gündür var.', 'There’s a noise from the front when I brake. It started two days ago.'], 'uzun', ['Derdi', 'Problem']]],
    dugme: ['Beni arayın', 'Call me back'], acik: ['Genelde yarım saat içinde arıyoruz.', 'We usually call within half an hour.'], kapali: ['Dükkân şu an kapalı, açınca ilk iş sizi arıyoruz.', 'The garage is closed right now. We’ll call you as soon as we open.']
  },

  sorular: [
    [['Telefonda fiyat verir misiniz?', 'Can you give me a price over the phone?'], ['Bakım, balata, akü, lastik için evet. Marka ve yılı söylemeniz yetiyor. Ses, titreme, arıza lambası gibi şeylerde arabayı görmeden söylediğimiz fiyat tutmuyor, o yüzden önce bakmak istiyoruz.', 'For servicing, pads, batteries and tyres, yes. We just need the make and year. With noises, vibrations or warning lights, any price we guess turns out wrong, so we’d rather look first.']],
    [['Randevusuz gelebilir miyim?', 'Can I come without booking?'], ['Gelebilirsiniz. Akü, lastik gibi kısa işleri araya alıyoruz. Bakım için randevu alın, yoksa öğleden sonraya kalabiliyor.', 'You can. We fit short jobs like batteries and tyres in between. For a service it’s better to book, otherwise it may slip to the afternoon.']],
    [['Arabam yolda kaldı, ne yapayım?', 'My car has broken down. What should I do?'], ['Önce sigortanıza bakın, çoğu kaskoda yol yardım var, çekici bedava geliyor. Yoksa bizi arayın, anlaştığımız çekici var. Kadıköy içi 1.500 lira civarında, akşamları biraz artıyor.', 'Check your insurance first. Most policies include roadside help and the tow is free. If not, call us, we have a tow truck we work with. Within Kadıköy it’s around €30, a bit more in the evening.']],
    [['Kendi parçamı getirebilir miyim?', 'Can I bring my own parts?'], ['Getirebilirsiniz. O zaman sadece işçilik alıyoruz, garanti de sadece işçiliği kapsıyor.', 'You can. We’ll just charge for labour, and the guarantee covers labour only.']],
    [['Aracımın garantisi bozulur mu?', 'Will this affect my car’s warranty?'], ['Üreticinin istediği yağı ve parçayı kullanıyoruz, ne yaptıysak faturaya tek tek yazıyoruz. Yine de garanti kitapçığınıza bir bakın.', 'We use the oil and parts your manufacturer asks for and list everything we did on the invoice. Still, have a look at your warranty booklet.']],
    [['Elektrikli arabaya bakıyor musunuz?', 'Do you work on electric cars?'], ['Fren, lastik, klima ve alt takımına bakıyoruz. Bataryasına ve motoruna dokunmuyoruz, onun için yetkili servise gitmeniz gerekiyor.', 'We do brakes, tyres, air-con and suspension. We don’t touch the battery or the motor. For those you’ll need the dealer.']],
    [['Beklemem gerekiyor mu?', 'Do I have to wait?'], ['Gerekmiyor, anahtarı bırakıp gidebilirsiniz. Araba bitince mesaj atıyoruz. Beklemek isterseniz iki koltuk, bir televizyon ve çay var.', 'No, just leave the key. We’ll message you when it’s done. If you’d rather wait, there are two armchairs, a TV and tea.']]
  ],

  site: () => `
    ${yer.serit(go('rl-aracim', L('Aracım serviste, ne durumda?', 'My car’s with you. How’s it going?')))}
    <header class="rl-ust"><a href="#rl-giris" data-go="rl-giris" class="rl-logo">${LOGO}<span>Rölanti<small>${L('Oto servis', 'Car service')}</small></span></a>${menu([go('rl-hizmet', L('Yaptığımız işler', 'What we do')), go('rl-fiyat', L('Fiyatlar', 'Prices')), go('rl-aracim', L('Aracım ne durumda?', 'How’s my car?')), go('rl-servis', L('Dükkân', 'The garage')), go('rl-iletisim', L('İletişim', 'Contact'))], go('rl-fiyat', L('Randevu al', 'Book a slot'), 'rl-dugme'), `${yer.ara('rl-buyuktel')}<br>${L('Hafta içi 08.30–18.30, cumartesi 09.00–15.00', 'Mon–Fri 08:30–18:30, Sat 09:00–15:00')}`)}${yer.ara('rl-tel')}${go('rl-fiyat', L('Randevu al', 'Book a slot'), 'rl-dugme')}${menuBtn()}</header>
    <main>
    <section class="rl-giris" id="rl-giris"><div class="rl-tabela"><h1>${words(L('Kadıköy’de\noto servis', 'Car service\nin Kadıköy'))}</h1><p>${L('Hasanpaşa’da iki liftli bir dükkânız, 2009’dan beri aynı yerdeyiz. Bakım, fren, akü, lastik, klima ve arıza tespiti yapıyoruz.', 'We’re a two-lift garage in Hasanpaşa and we’ve been here since 2009. Servicing, brakes, batteries, tyres, air-con and fault finding.')}</p><div class="rl-cagri">${yer.ara('rl-dugme sari')}${yer.yaz('rl-dugme beyaz')}</div><ul><li>${icon('onay')}${L('Fiyatı işe başlamadan yazıyoruz', 'You get the price in writing before we start')}</li><li>${icon('onay')}${L('Randevusuz da gelebilirsiniz, sıra varsa biraz bekletiriz', 'You can just turn up, though you may have to wait')}</li></ul></div>
      <figure>${img('oto/kapak', L('Hakan Usta fren diskini ölçerken kameraya gülümsüyor', 'Hakan smiling at the camera while measuring a brake disc'), '', true)}<figcaption>${L('Hakan Usta, disk kalınlığını ölçerken', 'Hakan, measuring a brake disc')}</figcaption></figure></section>

    <section class="rl-bilgi"><dl class="kap">${[[L('Bir yıl garanti', 'One-year guarantee'), L('Parçaya da işçiliğe de', 'On both parts and labour')], [L(`Arıza tespiti ${money(900)}`, `Fault finding ${money(900)}`), L('Tamiri bize yaptırırsanız almıyoruz', 'Free if we do the repair')], [L('Karta üç taksit', 'Three card instalments'), L('Nakit, havale de olur', 'Cash and bank transfer are fine too')], [L('Cumartesi açığız', 'Open on Saturdays'), L('15.00’e kadar', 'Until 15:00')]].map(([b, k]) => `<div><dt>${b}</dt><dd>${k}</dd></div>`).join('')}</dl></section>

    <section class="rl-hizmet kap" id="rl-hizmet"><h2 data-gel>${L('Yaptığımız işler', 'What we do')}</h2><p class="rl-alt-yazi" data-gel>${L('Neyin bozulduğunu bilmeniz gerekmiyor. Sesi, kokuyu, ne zaman yaptığını anlatın, biz buluruz.', 'You don’t need to know what’s broken. Describe the noise, the smell and when it happens, and we’ll find it.')}</p>
      <ul>${HIZMET.map((h, i) => `<li data-gel style="--i:${i % 3}">${btn('hizmet', i, `<figure>${img(`oto/is-${h.foto}`)}<em>${kac(h)}</em></figure><div><h3>${L(...h.ad)}</h3><p>${L(h.tr, h.en)}</p><span>${h.is ? L('Randevu al', 'Book a slot') : L('Derdini yazın', 'Tell us about it')}${icon('ok')}</span></div>`)}</li>`).join('')}</ul></section>

    <section class="rl-isik" id="rl-isik"><div class="kap"><div class="rl-iyazi"><h2 data-gel>${L('Hangi ışık yandı?', 'Which light is on?')}</h2><p data-gel>${L('Telefonda ilk bunu soruyoruz. Işığa dokunun, ne yapmanız gerektiğini yazdık.', 'It’s the first thing we ask on the phone. Pick the light and we’ll tell you what to do.')}</p>${img('oto/isik', L('Göstergedeki uyarı ışığını gösteren el', 'A hand pointing at a warning light on the dashboard'))}</div>${part('isik')}</div></section>

    <section class="rl-fiyat kap" id="rl-fiyat"><h2 data-gel>${L('Fiyatlar ve randevu', 'Prices and booking')}</h2><p class="rl-alt-yazi" data-gel>${L('Parça, işçilik ve KDV dahil. Bugün gelmek isterseniz arayın, kısa işleri araya alıyoruz.', 'Parts, labour and VAT included. If you need to come today, call us. We squeeze short jobs in.')}</p>${part('fiyat')}</section>

    <section class="rl-kural"><div class="kap"><figure data-gel>${img('oto/murat', L('Murat, telefondan müşteriye fotoğraf gönderiyor', 'Murat sending a photo to a customer from his phone'))}<figcaption>${L('Murat, bulduğu arızanın fotoğrafını atarken', 'Murat sending a customer a photo of what he found')}</figcaption></figure>
      <div><h2 data-gel>${L('Dükkânda asılı duran liste', 'The list on our wall')}</h2><ol>${[[L('Fiyat baştan yazılır.', 'The price is written down first.'), L('Parça ayrı, işçilik ayrı. Akşam başka rakam çıkmaz.', 'Parts and labour listed separately. It won’t be a different number by evening.')], [L('Ek iş çıkarsa sorulur.', 'We ask before doing extra work.'), L('Fotoğrafını ve fiyatını telefonunuza atıyoruz, cevabınızı bekliyoruz.', 'We send a photo and the price to your phone and wait for your answer.')], [L('Eski parça sizindir.', 'The old part is yours.'), L('Poşete koyup bagaja bırakıyoruz. İstemezseniz hurdaya ayırıyoruz.', 'We bag it and leave it in the boot. If you don’t want it, we scrap it.')], [L('Parçanın markası söylenir.', 'You know whose part you’re getting.'), L('Orijinali de muadili de takıyoruz, iki fiyatı da yazıyoruz. Frene ucuz parça takmıyoruz.', 'We fit original and aftermarket and quote both. We don’t put cheap parts on brakes.')], [L('Bekleyebilecek iş söylenir.', 'If it can wait, we say so.'), L('Balata 10 bin kilometre daha gidiyorsa bugün değiştirmiyoruz.', 'If the pads have another 10,000 km in them, we’re not changing them today.')], [L('Aynı ses geri gelirse ücret yok.', 'Same noise back again? No charge.'), L('Bir yıl içinde getirin, bakıp düzeltiyoruz.', 'Bring it back within a year and we’ll put it right.')]].map(([b, k], i) => `<li data-gel style="--i:${i % 2}"><b>${b}</b> ${k}</li>`).join('')}</ol></div></div></section>

    <section class="rl-aracim" id="rl-aracim"><div class="kap"><div class="rl-ayazi"><h2 data-gel>${L('Arabanız bizdeyken', 'While your car is with us')}</h2><p data-gel>${L('Teslim ederken plakanıza bir takip sayfası açıyoruz. Araba lifte mi çıktı, bitti mi, oradan bakabilirsiniz.', 'When you drop the car off we open a page for your number plate. You can check whether it’s on the lift or finished.')}</p><p data-gel>${L('Bu örnekte Hakan Usta bakım yaparken balatanın bittiğini görmüş, değiştirelim mi diye soruyor.', 'In this example Hakan was doing a service, noticed the pads were worn and is asking about them.')}</p></div>${part('aracim')}</div></section>

    <section class="rl-servis" id="rl-servis"><div class="kap"><div class="rl-hikaye"><figure data-gel>${img('oto/usta', L('Hakan Usta telefonda, elinde iş emri var', 'Hakan on the phone with a job sheet in his hand'))}</figure><div><h2 data-gel>${L('2009’dan beri Hasanpaşa’dayız', 'In Hasanpaşa since 2009')}</h2><blockquote data-gel><p>${L('Dükkânı tek liftle açtım, şimdi iki liftimiz var. Üç kişiyiz. Fren ve alt takım Murat’ın işi. Emre yanımızda öğreniyor, kamerayı görünce kaçtı, o yüzden fotoğrafı yok.', 'I opened the place with one lift. Now we have two, and there are three of us. Brakes and suspension are Murat’s job. Emre is still learning the trade and ran off at the sight of the camera, so no photo.')}</p><p>${L('Telefonu çoğu zaman ben açıyorum. Elim yağlıysa biraz çalar, kapatmayın.', 'I usually answer the phone myself. If my hands are oily it rings for a bit, so hang on.')}</p><footer>${L('Hakan Usta, 22 yıldır tamirci', 'Hakan, a mechanic for 22 years')}</footer></blockquote></div></div>
      <div class="rl-dukkan"><figure data-gel>${loop('oto/acilis')}<figcaption>${L('Büyük işler arka tarafta. Motor indirildiyse araba iki üç gün bizde kalıyor.', 'Bigger jobs happen at the back. If the engine is out, we keep the car for two or three days.')}</figcaption></figure><figure data-gel style="--i:1">${loop('oto/fren-v')}<figcaption>${L('Ön balata değişimi bir buçuk saat sürüyor. Beklerken çay var.', 'Front pads take an hour and a half. There’s tea while you wait.')}</figcaption></figure></div></div></section>

    <section class="rl-yorum"><div class="kap"><h2 data-gel>${L('Müşterilerden gelen mesajlar', 'Messages from customers')}</h2><p class="rl-alt-yazi" data-gel>${L('Arabayı teslim ettikten üç gün sonra “nasıl gidiyor?” diye soruyoruz. Gelen cevaplardan birkaçı.', 'Three days after you pick up the car we ask how it’s going. These are some of the answers.')}</p><ul>${[['Selin A.', 'Renault Megane', L('Balatanın fotoğrafını göndermiştiniz, gerçekten bitmiş. Telefondan onayladım, akşam aldım.', 'You’d sent me a photo of the pads and they really were gone. Approved it on my phone and picked the car up that evening.')], ['Tolga B.', 'Fiat Egea', L('Başka yerde dört amortisör dediler, sizde burç çıktı. 600 lira verdim, ses kesildi.', 'Another place told me four new shocks. You found it was a bushing. I paid a fraction of that and the noise is gone.')], ['Ece K.', 'Peugeot 208', L('Cuma öğleden sonra randevusuz geldim, iki saat bekledim. İşçilikten memnunum ama randevu alın.', 'Came on a Friday afternoon without booking and waited two hours. Happy with the work, but do book.')], ['Orhan T.', 'Hyundai i20', L('Akü için geldim, yirmi dakika sürdü. Sitede ne yazıyorsa onu ödedim.', 'Came in for a battery and it took twenty minutes. Paid what it said on the website.')], ['Levent S.', 'VW Passat', L('Klimanın kokusu polen filtresindenmiş. Gaz basıp para alabilirlerdi, almadılar.', 'The smell from the air-con was just the cabin filter. They could have charged me for gas and didn’t.')], ['Merve D.', 'Honda Civic', L('Cumartesi açık olmanız çok işime yarıyor. Bekleme yeri küçük ama çayı güzel.', 'Being open on Saturdays really helps. The waiting area is small but the tea is good.')]].map(([n, a, m], i) => `<li data-gel style="--i:${i % 3}"><p>${m}</p><footer><b>${isim(n)}</b> ${a}</footer></li>`).join('')}</ul></div></section>

    <section class="rl-soru kap" id="rl-soru"><div><h2 data-gel>${L('Telefonda en çok sorulanlar', 'What people ask us on the phone')}</h2><p>${L('Burada yoksa arayın ya da yazın.', 'If it’s not here, call or message us.')}</p>${yer.ara('rl-buyuktel')}</div>${part('sorular')}</section>

    ${yer.bolum({
      id: 'rl-iletisim', dugme: ['rl-dugme', 'rl-dugme cizgi'], baslik: L('Müze Gazhane ile aynı caddedeyiz', 'On the same street as Müze Gazhane'), yazi: 'Kurbağalıdere Caddesi, Hasanpaşa, Kadıköy',
      yollar: [['M', L('<b>Metrobüs ve Marmaray:</b> Söğütlüçeşme’de inin, yürüyerek 15 dakika', '<b>Metrobus and Marmaray:</b> get off at Söğütlüçeşme, 15 minutes on foot')], ['P', L('<b>Park:</b> Sokakta yer bulmak zor. Dükkânın önüne çekin, içeri biz alırız', '<b>Parking:</b> hard to find on the street. Pull up outside and we’ll take it in')]],
      form: [L('Biz sizi arayalım', 'We’ll call you'), L('Numaranızı ve arabanın derdini yazın. Dükkân açıkken genelde yarım saat içinde arıyoruz.', 'Leave your number and tell us what the car is doing. When we’re open we usually call within half an hour.')]
    })}
    </main>
    ${yer.alt(L('Hasanpaşa’da iki liftli mahalle servisi. Bakım, fren, akü, lastik, klima, arıza tespiti.', 'A two-lift neighbourhood garage in Hasanpaşa. Servicing, brakes, batteries, tyres, air-con and fault finding.'), [[L('İşler', 'Jobs'), HIZMET.slice(0, 6).map((h, i) => btn('hizmet', i, L(...h.ad)))], [L('Bu sayfada', 'On this page'), [go('rl-fiyat', L('Fiyatlar ve randevu', 'Prices and booking')), go('rl-isik', L('Hangi ışık yandı?', 'Which light is on?')), go('rl-aracim', L('Aracım ne durumda?', 'How’s my car?')), go('rl-soru', L('Sorular', 'Questions'))]], [L('Dükkân', 'The garage'), [yer.ara(), yer.yaz('', 'WhatsApp'), yer.yol(), L('Hafta içi 08.30–18.30', 'Mon–Fri 08:30–18:30'), L('Cumartesi 09.00–15.00', 'Sat 09:00–15:00')]]], 'Kurbağalıdere Cd., Hasanpaşa, Kadıköy')}`,

  parts: {
    isik: s => {
      const x = ISIK.find(i => i.id === s.isik);
      return `<div class="rl-gosterge"><div class="rl-isiklar" role="group" aria-label="${L('Uyarı ışıkları', 'Warning lights')}">${ISIK.map(i => btn('isik', i.id, `${icon(i.id)}<span>${L(...i.ad)}</span>`, i.renk, `aria-pressed="${i.id === x.id}"`)).join('')}</div>
        <div class="rl-icevap ${x.renk}"><h3>${L(...x.ne)}</h3><p>${L(x.tr, x.en)}</p>${x.renk === 'sari' ? btn('isikRandevu', x.id, L('Baktırmak için randevu al', 'Book it in for a look'), 'rl-dugme beyaz') : yer.ara('rl-dugme sari', L('Hemen arayın', 'Call us now'))}</div></div>`;
    },
    fiyat: s => {
      const f = s.f, b = s.tamam, l = b || f;
      return `<div class="rl-kart"><div class="rl-sec"><h3>${L('Arabanız hangisine yakın?', 'Which is closest to your car?')}</h3><div class="rl-sinif">${SINIF.map(([id, tr, en, ornek]) => btn('sinif', id, `<b>${L(tr, en)}</b><small>${ornek}</small>`, '', `aria-pressed="${f.sinif === id}"`)).join('')}</div>
        <ul class="rl-isler">${IS.map(i => `<li>${btn('is', i.id, `<i>${icon('onay')}</i><span><b>${L(...i.ad)}</b><small>${L(i.tr, i.en)}</small></span><small>${sure(i.dk)}</small><em>${money(tutar(s, i.id))}</em>`, '', `aria-pressed="${f.isler.includes(i.id)}"`)}</li>`).join('')}</ul><p class="rl-dipnot">${L('Listede olmayan iş için arayın. Alt takım, egzoz ve motorda arabayı görmeden fiyat söylemiyoruz.', 'For anything not on the list, call us. We don’t quote for suspension, exhaust or engine work without seeing the car.')}</p></div>
        <form class="rl-emir" data-submit="ayirt"><header><b>${L('İş emri', 'Job sheet')}</b><span>${L(`No ${b ? b.no : s.sonNo}`, `No ${b ? b.no : s.sonNo}`)}</span></header>
          <dl><div><dt>${L('Araç', 'Car')}</dt><dd>${L(...SINIF.find(x => x[0] === f.sinif).slice(1, 3))}</dd></div>${l.isler.map(id => `<div><dt>${L(...isi(id).ad)}</dt><dd>${money(b && b.fiyat ? b.fiyat[id] : tutar(s, id))}</dd></div>`).join('') || `<div class="bosluk"><dt>${L('Soldan yapılacak işi seçin', 'Pick a job from the list')}</dt></div>`}</dl>
          ${b ? `<div class="rl-damga"><p>${L('Randevu alındı', 'Booked')}</p></div><p class="rl-ne">${virgullu([day(b.gun, { weekday: 'long', day: 'numeric', month: 'long' }), vakit(b.saat)])}</p>${plaka(b.plaka, 'buyuk')}` : `<fieldset><legend>${L('Ne zaman getirirsiniz?', 'When will you bring it?')}</legend><div class="rl-gun">${GUNLER.map(g => btn('gun', g, `<small>${day(g, { weekday: 'short' })}</small>${day(g, { day: 'numeric' })}`, '', `aria-pressed="${f.gun === g}" aria-label="${day(g, { weekday: 'long', day: 'numeric', month: 'long' })}"`)).join('')}</div><div class="rl-saat">${SAATLER.map(t => btn('saat', t, vakit(t), '', `aria-pressed="${f.saat === t}" ${kapali(s, t) ? 'disabled' : ''}`)).join('')}</div></fieldset>
          <label for="rlPlaka">${L('Plakanız', 'Your number plate')}</label><span class="rl-plaka giris"><i>TR</i><input id="rlPlaka" name="plaka" maxlength="11" placeholder="34 ABC 123" autocomplete="off" autocapitalize="characters"></span>`}
          <p class="rl-toplam"><span>${L('Toplam', 'Total')}<small>${sure(l.isler.reduce((t, id) => t + isi(id).dk, 0))}</small></span><b>${money(b ? b.tutar : toplamF(s))}</b></p>
          ${b ? `${go('rl-aracim', L('Arabamı takip et', 'Follow my car'), 'rl-dugme')}${btn('yeniden', '', L('Yeni randevu', 'New booking'), 'rl-bag')}` : `<button class="rl-dugme" ${f.isler.length && f.saat ? '' : 'disabled'}>${!f.saat ? L('Başka bir gün seçin', 'Choose another day') : f.isler.length ? L('Randevu al', 'Book it in') : L('Bir iş seçin', 'Choose a job')}</button><small>${L('Ödeme teslimde. (Örnek sitedir, randevu oluşturulmaz.)', 'Pay on collection. (Sample site, no booking is made.)')}</small>`}</form></div>`;
    },
    aracim: s => {
      const a = sen(s), ek = a.ek;
      return `<div class="rl-takip"><div class="rl-tust">${plaka(a.plaka, 'buyuk')}<p><b>${a.araba}</b>${virgullu(a.isler.map(i => L(...isi(i).ad)))}</p></div>
        <ol>${ASAMA.map((x, i) => `<li class="${i < a.asama ? 'bitti' : ''}" ${i === a.asama ? 'aria-current="step"' : ''}><i>${i < a.asama ? icon('onay') : i + 1}</i>${L(...x)}</li>`).join('')}</ol>
        ${ek ? `<article class="rl-ek ${ek.durum}">${img(ek.foto, L('Ustanın gönderdiği fotoğraf', 'Photo sent by the mechanic'))}<div><h3>${L(...ek.ad)}</h3><p>${ek.durum === 'soruldu' ? L('Balata 2 mm kalmış. 3–4 bin kilometre daha gider, sonra diske zarar verir. Bugün değiştirirsek araba yine akşama hazır olur.', 'The pads are down to 2 mm. They’ll last another 3,000–4,000 km, then start damaging the disc. If we do it today your car is still ready this evening.') : ek.durum === 'onay' ? L('Onayladınız. Hakan Usta bugün değiştiriyor.', 'You approved this. Hakan is doing it today.') : L('Peki, şimdilik dokunmuyoruz. Bir sonraki bakımda yine bakarız.', 'Okay, we’ll leave it for now and look again at your next service.')}</p>${ek.durum === 'soruldu' ? `<div class="rl-ekbtn">${btn('ekOnay', '', L(`${money(ek.p)}, tamam yapın`, `${money(ek.p)}, go ahead`), 'rl-dugme')}${btn('ekRed', '', L('Şimdi değil', 'Not now'), 'rl-bag')}</div>` : ''}</div></article>` : ''}
        <p class="rl-ttop"><span>${a.asama === 3 ? L('Hazır, 18.30’a kadar alabilirsiniz', 'Ready to collect until 18:30') : a.gun ? virgullu([day(a.gun, { weekday: 'long', day: 'numeric', month: 'long' }), vakit(a.saat)]) : L('Bugün 17.30 gibi hazır olur', 'Should be ready around 17:30 today')}</span><b>${money(isTop(a))}</b></p></div>`;
    }
  },
  layers: {},

  act: {
    sinif(s, id) { s.f.sinif = id; s.tamam = null; }, gun(s, g) { s.f.gun = +g; if (!s.f.saat || kapali(s, s.f.saat)) s.f.saat = SAATLER.find(t => !kapali(s, t)) || ''; }, saat(s, t) { s.f.saat = t; }, yeniden(s) { s.tamam = null; },
    isik(s, id) { s.isik = id; },
    isikRandevu(s, id) { s.tamam = null; s.f.isler = [id === 'basinc' ? 'lastik' : 'ariza']; git('rl-fiyat'); },
    // Fiyatı belli iş randevu bölümüne, ötekiler geri arama formuna gider
    hizmet(s, i) {
      const h = HIZMET[i];
      if (h.is) { s.tamam = null; s.f.isler = [h.is]; git('rl-fiyat'); return; }
      s.arasin = false; git('rl-iletisim-form');
      setTimeout(() => { const kutu = document.querySelector('.y-form [name=dert]'); if (kutu && !kutu.value) kutu.value = `${L(...h.ad)}: `; kutu?.focus({ preventScroll: true }); }, 700);
    },
    is(s, id) { const l = s.f.isler; s.tamam = null; if (l.includes(id)) l.splice(l.indexOf(id), 1); else l.push(id); },
    ayirt(s, v) {
      const p = v.plaka.trim().toUpperCase() || '34 ABC 123';
      const a = { no: s.sonNo++, plaka: p, araba: { kucuk: 'Fiat Egea', orta: 'Toyota Corolla', buyuk: 'Hyundai Tucson' }[s.f.sinif], kim: ['Yeni müşteri', 'New customer'], isler: [...s.f.isler], tutar: toplamF(s), fiyat: Object.fromEntries(s.f.isler.map(id => [id, tutar(s, id)])), asama: 0, usta: '', gun: s.f.gun, saat: s.f.saat, yeni: true };
      s.arac.unshift(a); s.izle = a.no; s.tamam = a;
      s.f.saat = SAATLER.find(t => !kapali(s, t)) || '';
      return { toast: L('Randevunuz alındı', 'You’re booked in'), panel: true };
    },
    ekOnay(s) { const a = sen(s); a.ek.durum = 'onay'; a.yeni = true; return { toast: L('Tamam, ustaya söyledik', 'Okay, we’ve told the mechanic'), panel: true }; },
    ekRed(s) { const a = sen(s); a.ek.durum = 'red'; a.yeni = true; return { toast: L('Tamam, bu işi yapmıyoruz', 'Okay, we won’t do this one'), panel: true }; },
    ilerlet(s, no) { const a = s.arac.find(x => x.no === +no); a.yeni = false; a.gun = 0; a.asama++; if (!a.usta) a.usta = 'Hakan'; if (a.asama === 3) return { toast: L(`${a.plaka} sahibine “aracınız hazır” mesajı gitti`, `“Your car is ready” sent to the owner of ${a.plaka}`) }; },
    teslim(s, no) { const i = s.arac.findIndex(x => x.no === +no), a = s.arac[i]; s.ciro += isTop(a); if (a.no !== s.izle) s.arac.splice(i, 1); else a.verildi = true; return { toast: L(`${money(isTop(a))} tahsil edildi, araç teslim edildi`, `${money(isTop(a))} paid, car handed over`) }; },
    ekSor(s, no) { const a = s.arac.find(x => x.no === +no); a.ek = { ad: ['Hava filtresi çok kirli', 'Air filter is very dirty'], p: 850, durum: 'soruldu', foto: 'oto/motor' }; s.izle = a.no; return { toast: L('Fotoğraf ve fiyat müşteriye gönderildi', 'Photo and price sent to the customer') }; },
    iste(s, i) { s.istendi[i] = true; return { toast: L('Sipariş parçacıya gönderildi', 'Order sent to the parts supplier') }; }
  },

  panel: {
    name: ['İş emirleri', 'Job sheets'], hint: ['2 lift, 3 usta. Hafta içi 08.30–18.30.', '2 lifts, 3 mechanics. Mon–Fri 08:30–18:30.'],
    tabs: [['atolye', ['Atölye', 'Workshop'], s => s.arac.filter(a => !a.verildi).length], ['parca', ['Parçalar', 'Parts'], s => s.parca.filter((p, i) => p[2] < p[3] && !s.istendi[i]).length], ['kasa', ['Kasa', 'Takings']]],
    view: {
      atolye: s => { const l = s.arac.filter(a => !a.verildi); return `<div class="p-bas"><div><h1>${L('Atölye', 'Workshop')}</h1><p>${day(0, { weekday: 'long', day: 'numeric', month: 'long' })}</p></div></div>${kpi([[L('Serviste', 'In the garage'), l.filter(a => a.asama > 0).length], [L('Müşteri onayı beklenen', 'Waiting for approval'), l.filter(a => a.ek?.durum === 'soruldu').length], [L('Teslime hazır', 'Ready to collect'), l.filter(a => a.asama === 3).length]])}
        <div class="rl-pano">${ASAMA.map((x, n) => `<section><h2>${L(...x)}<b>${l.filter(a => a.asama === n).length}</b></h2>${l.filter(a => a.asama === n).map(a => `<article class="${a.yeni ? 'yeni-kart' : ''}">${plaka(a.plaka)}<b>${a.araba}</b><p>${virgullu(a.isler.map(i => L(...isi(i).ad)))}</p>${a.ek ? `<p class="rl-pek">${L(...a.ek.ad)}<br>${a.ek.durum === 'soruldu' ? tag(L('Müşteriye soruldu', 'Asked the customer'), 'dikkat') : a.ek.durum === 'onay' ? tag(L(`Onaylandı, +${money(a.ek.p)}`, `Approved, +${money(a.ek.p)}`), 'iyi') : tag(L('Müşteri istemedi', 'Customer said no'), 'kotu')}</p>` : ''}<footer><span>${a.gun ? `${day(a.gun)} ${vakit(a.saat)}` : isim(a.usta) || L('Usta atanmadı', 'No mechanic yet')}</span><strong>${money(isTop(a))}</strong></footer>${n < 3 ? btn('ilerlet', a.no, [L('Araç geldi', 'Car arrived'), L('Lifte al', 'Put on lift'), L('İş bitti', 'Job done')][n], 'p-dugme ana') : btn('teslim', a.no, L('Tahsil et, teslim et', 'Take payment, hand over'), 'p-dugme ana')}${n === 2 && !a.ek ? btn('ekSor', a.no, L('Ek iş için fotoğraf gönder', 'Send photo of extra work'), 'p-dugme') : ''}</article>`).join('') || `<p class="bos">${L('Araç yok', 'No cars')}</p>`}</section>`).join('')}</div>`; },
      parca: s => `<div class="p-bas"><div><h1>${L('Parçalar', 'Parts')}</h1><p>${L('Rafta ne var, ne azaldı, ne sipariş edildi', 'What’s on the shelf, what’s low, what’s on order')}</p></div></div><div class="kutu"><ul class="liste">${s.parca.map(([tr, en, n, en_az], i) => `<li><div><b>${L(tr, en)}</b><small>${L(`Rafta ${n}, en az ${en_az} olmalı`, `${n} on the shelf, minimum ${en_az}`)}</small></div>${n >= en_az ? tag(L('Yeterli', 'Enough'), 'iyi') : s.istendi[i] ? tag(L('Sipariş verildi, yarın gelir', 'Ordered, arrives tomorrow'), 'yeni') : `${tag(L('Azaldı', 'Low'), 'dikkat')}${btn('iste', i, L('Sipariş ver', 'Order'), 'p-dugme ana')}`}</li>`).join('')}</ul></div>`,
      kasa: s => `<div class="p-bas"><div><h1>${L('Bu ay', 'This month')}</h1></div></div>${kpi([[L('Ciro', 'Takings'), money(s.ciro)], [L('Teslim edilen araç', 'Cars handed over'), 64], [L('Telefondan onaylanan ek iş', 'Extra work approved by phone'), L('%71', '71%'), L('ortalama 6 dakikada', 'in 6 minutes on average')]])}<div class="p-izgara"><div class="s7">${bars(L('Haftalık ciro', 'Takings per week'), [61200, 74800, 69500, 82300, 77900, 88400].map((v, i) => [L(`${i + 1}. hf`, `Wk ${i + 1}`), v]), money)}</div><div class="s5">${ranks(L('En çok yapılan işler', 'Most common jobs'), IS.slice(0, 5).map((x, i) => [L(...x.ad), [27, 14, 12, 7, 4][i]]))}</div></div>`
    }
  },
  film: {
    sesler: ['tr', 'en', 'ru', 'ar'],
    title: ['Rölanti Instagram reklamı', 'Rölanti Instagram ad'], text: ['Kadıköy ve çevresinde arabası olanlara çıkıyor. Tıklayan fiyat listesine gidiyor.', 'Shown to car owners in and around Kadıköy. Tapping it opens the price list.'],
    muzik: 'Funkorama',
    ses: ['Arabayı yağ bakımına bırakıyorsunuz, akşam fatura iki katı çıkıyor. Bizde öyle olmuyor. Ek iş çıkarsa fotoğrafını atıyoruz, siz tamam demeden dokunmuyoruz. Rölanti, Hasanpaşa’da. Fiyatlar sitede yazıyor.', 'You drop the car off for an oil change, and by evening the bill has doubled. Not here. If something else comes up, we send you a photo, and we don’t touch it until you say okay. Rölanti, in Kadıköy. Our prices are on the website.'],
    post: ['Cumartesi 15.00’e kadar buradayız 🔧 Bakım, fren, lastik, akü. Fiyatlar ve boş saatler profildeki linkte. #rolanti #kadıköy #otoservis', 'We’re here until 15:00 on Saturdays 🔧 Servicing, brakes, tyres, batteries. Prices and free slots at the link in bio. #rolanti #kadikoy #carservice'],
    scenes: [{ text: ['Yağ bakımına bıraktınız', 'You came for an oil change'], shot: ['Araç liftte', 'Car on the lift'] }, { text: ['Başka bir şey daha çıktı', 'Something else came up'], shot: ['Hakan Usta', 'Hakan, mechanic'] }, { text: ['Fotoğrafını atıyoruz', 'We send you a photo'], shot: ['Motor', 'The engine'] }, { text: ['Fiyatını da yazıyoruz', 'With the price'], shot: ['Fren', 'The brakes'] }, { text: ['Tamam derseniz yapıyoruz', 'We do it only if you say okay'], shot: ['Lastik', 'The tyre'] }, { text: ['Fiyatlar sitede yazıyor', 'Our prices are online'], small: ['Hasanpaşa, Kadıköy', 'Hasanpaşa, Kadıköy'], cta: ['Randevu al', 'Book a slot'], shot: ['Teslim', 'Collection'] }]
  }
});
