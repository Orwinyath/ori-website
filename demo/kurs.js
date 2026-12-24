// Köprü Dil: Moda'da küçük bir İngilizce kursu. Ziyaretçi seviye kâğıdını çözer, yanlışları kırmızı kalemle işaretlenir;
// seviyesine uyan grubun deneme dersine yazılınca kurs onu kâğıdıyla birlikte aday listesinde görür.

// [cümle, şıklar, doğrusu, öğretmenin notu]
const SORU = [
  ['She ___ from İzmir.', ['is', 'are', 'be'], 0, ['He, she, it: is', 'He, she, it: is']],
  ['We ___ to the cinema last night.', ['go', 'went', 'gone'], 1, ['Dün akşam bitti gitti, went', 'Last night is over: went']],
  ['I’ve lived here ___ 2019.', ['for', 'from', 'since'], 2, ['Başladığı yılı söylüyorsak since', 'We say when it started: since']],
  ['If I ___ more time, I’d learn Italian.', ['had', 'have', 'would have'], 0, ['“Vaktim olsa” demek, had', 'I don’t have the time, so: had']],
  ['By the time we arrived, the film ___.', ['started', 'has started', 'had started'], 2, ['Biz varmadan önce başlamış, had started', 'It started before we got there: had started']]
];
const SEVIYE = {
  A1: { ad: ['Başlangıç', 'Beginner'], not: ['Baştan başlayalım. A1’de herkes sizin gibi, kimse kimseye gülmüyor.', 'Let’s start from the beginning. Everyone in A1 is in the same boat and nobody laughs.'], is: ['Sonunda kendinizi tanıtıyor, basit sorular soruyorsunuz.', 'By the end you can introduce yourself and ask simple questions.'] },
  A2: { ad: ['Temel', 'Elementary'], not: ['Temeliniz var, zamanlar biraz karışmış. A2’de toparlarız.', 'You have the basics, the tenses are a bit muddled. We’ll sort that out in A2.'], is: ['Sonunda yolda, otelde, restoranda derdinizi anlatıyorsunuz.', 'By the end you can get by on the road, in hotels and in restaurants.'] },
  B1: { ad: ['Orta', 'Intermediate'], not: ['İyi! B1’den başlayın, if’li cümlelere orada uzun uzun bakıyoruz.', 'Good! Start with B1, that’s where we spend time on the “if” sentences.'], is: ['Sonunda işinizi anlatıyor, telefonla randevu alıyorsunuz.', 'By the end you can explain your job and make an appointment by phone.'] },
  B2: { ad: ['İyi', 'Upper intermediate'], not: ['Beşte beş, aferin! Yine de gelince on dakika konuşalım. Kâğıtta iyi olup konuşurken takılan çok.', 'Five out of five, well done! Let’s still talk for ten minutes when you come. Plenty of people are good on paper and get stuck when they speak.'], is: ['Sonunda toplantıda fikrinizi söylüyor, dizileri altyazısız izliyorsunuz.', 'By the end you can give your opinion in a meeting and watch shows without subtitles.'] }
};
const KUR = Object.keys(SEVIYE);
const HOCA = {
  pelin: { ad: 'Pelin Ersoy', is: ['Kursu 2014’te açtı. A1 ve A2', 'Opened the school in 2014. A1 and A2'], kim: ['Önceki işi lise öğretmenliğiydi, sınıflar kırk kişiydi. Burada onu geçirmiyor.', 'Used to teach at a high school with forty to a class. Here it’s ten and no more.'], yanlis: ['I am agree', 'I agree'] },
  naomi: { ad: 'Naomi Clarke', is: ['Birmingham’dan geldi. B1 ve B2', 'From Birmingham. B1 and B2'], kim: ['2017’den beri Moda’da. Türkçesi hâlâ kötü, simitçiyle el kol hareketleriyle anlaşıyor.', 'In Moda since 2017. Still speaks terrible Turkish and buys simit with hand signals.'], yanlis: ['Open the TV', 'Turn on the TV'] },
  emre: { ad: 'Emre Tunç', is: ['Hafta içi sabah ve hafta sonu öğleden sonra', 'Weekday mornings and weekend afternoons'], kim: ['Sekiz yıl otel resepsiyonunda çalıştı. Derste canlandırdığınız şikâyetlerin hepsi başına gelmiş.', 'Worked at a hotel front desk for eight years. Every complaint you act out in class really happened.'], yanlis: ['Explain me', 'Explain to me'] }
};
adlar(Object.values(HOCA), 'ad');
const SINIF = [
  { id: 1, hafta: 14, sv: 'A1', gun: ['Pazartesi ve çarşamba', 'Mon and Wed'], saat: '19.00–21.30', bas: 6, hoca: 'pelin', dolu: 6, kim: ['Üç üniversiteli, iki yazılımcı, bir hemşire', 'three university students, two developers, a nurse'] },
  { id: 2, hafta: 14, sv: 'A1', gun: ['Cumartesi ve pazar', 'Sat and Sun'], saat: '10.00–12.30', bas: 11, hoca: 'pelin', dolu: 8, kim: ['Dört üniversiteli, iki öğretmen, bir garson, bir emekli', 'four university students, two teachers, a waiter, a pensioner'] },
  { id: 3, hafta: 14, sv: 'A2', gun: ['Salı ve perşembe', 'Tue and Thu'], saat: '19.00–21.30', bas: 7, hoca: 'pelin', dolu: 9, kim: ['Üç mühendis, iki hemşire, iki üniversiteli, bir barista, bir emekli', 'three engineers, two nurses, two university students, a barista, a pensioner'] },
  { id: 4, hafta: 14, sv: 'A2', gun: ['Cumartesi ve pazar', 'Sat and Sun'], saat: '13.30–16.00', bas: 11, hoca: 'emre', dolu: 4, kim: ['İki yazılımcı, bir berber, bir eczacı', 'two developers, a barber, a pharmacist'] },
  { id: 5, hafta: 14, sv: 'B1', gun: ['Pazartesi ve çarşamba', 'Mon and Wed'], saat: '19.00–21.30', bas: 13, hoca: 'naomi', dolu: 7, kim: ['Üç muhasebeci, iki yazılımcı, bir mimar, bir polis', 'three accountants, two developers, an architect, a police officer'] },
  { id: 6, hafta: 7, sv: 'B1', gun: ['Hafta içi her sabah', 'Every weekday morning'], saat: '10.00–12.00', bas: 6, hoca: 'emre', dolu: 5, kim: ['İki üniversiteli, iki yeni mezun, bir emekli', 'two university students, two recent graduates, a pensioner'] },
  { id: 7, hafta: 14, sv: 'B2', gun: ['Salı ve perşembe', 'Tue and Thu'], saat: '19.00–21.30', bas: 14, hoca: 'naomi', dolu: 6, kim: ['İki turist rehberi, iki akademisyen, bir mimar, bir diş hekimi', 'two tour guides, two academics, an architect, a dentist'] },
  { id: 8, hafta: 18, sv: 'B2', gun: ['Cumartesi', 'Saturday'], saat: '10.00–14.00', bas: 18, hoca: 'naomi', dolu: 3, kim: ['Bir gazeteci, bir mühendis, bir hostes', 'a journalist, an engineer, a flight attendant'] }
];
// Açılış, dersin olduğu ilk güne denk gelir
[1, 6, 2, 6, 1, 1, 2, 6].forEach((g, i) => { while (new Date(Date.now() + SINIF[i].bas * 864e5).getDay() !== g) SINIF[i].bas++; });
const UCRET = 13800;
const snf = id => SINIF.find(x => x.id === +id);
const bos = (s, x) => 10 - x.dolu - (s.ek[x.id] || 0);
const dogru = s => SORU.filter((q, i) => s.kagit[i] === q[2]).length;
const seviye = s => { const n = dogru(s); return n < 2 ? 'A1' : n < 3 ? 'A2' : n < 5 ? 'B1' : 'B2'; };
const sira = (s, x) => `<span class="kp-sira" role="img" aria-label="${L(`${10 - bos(s, x)} dolu, ${bos(s, x)} boş sandalye`, `${10 - bos(s, x)} chairs taken, ${bos(s, x)} free`)}">${Array.from({ length: 10 }, (_, i) => `<i class="${i < 10 - bos(s, x) ? 'var' : ''}"></i>`).join('')}</span>`;
// Bir dersin içinden: [saat, dakika, başlık, açıklama, [[kim, İngilizcesi, Türkçesi]…]]; kim başında * varsa öğretmen
const DERS = [
  ['19.00', 15, ['Isınma', 'Warm-up'], ['Herkes haftasını bir iki cümleyle anlatıyor.', 'Everyone says a sentence or two about their week.'], [['*Pelin', 'How was your week?', 'Haftan nasıl geçti?'], ['Cenk', 'Busy. I worked six days and I burned my hand.', 'Yoğundu. Altı gün çalıştım, elimi de yaktım.']]],
  ['19.15', 15, ['Ödev', 'Homework'], ['Yapmayana kızmıyoruz ama soruyoruz.', 'We don’t get cross if you haven’t done it, but we do ask.'], [['*Pelin', 'Who did number four?', 'Dördüncüyü kim yaptı?'], ['Nermin', 'Me. My grandson helped.', 'Ben. Torunum yardım etti.']]],
  ['19.30', 15, ['Yeni konu', 'Something new'], ['Tahtada “have been to” var. Gramer bu kadar.', '“Have been to”, on the board. That’s all the grammar.'], [['*Pelin', 'Tom has been to Paris. He isn’t there now. He came back.', 'Tom Paris’e gitmiş, dönmüş. Şu an orada değil.']]],
  ['19.45', 30, ['İkişer ikişer', 'In pairs'], ['On dakikada bir eş değiştiriyorsunuz.', 'You change partners every ten minutes.'], [['Mert', 'Have you ever lost your passport?', 'Hiç pasaportunu kaybettin mi?'], ['Irmak', 'Yes, in Rome. It was in my other jacket.', 'Evet, Roma’da. Öbür ceketimdeymiş.']]],
  ['20.15', 15, ['Çay', 'Tea'], ['Mutfakta Türkçe serbest.', 'Turkish is allowed in the kitchen.'], []],
  ['20.30', 40, ['Canlandırma', 'Role play'], ['Otelde oda soğuk. Resepsiyonda Cenk var.', 'The hotel room is cold. Cenk is at the front desk.'], [['Nermin', 'My room is very cold.', 'Odam çok soğuk.'], ['Cenk', 'I’m sorry. I can bring you a blanket.', 'Özür dilerim. Battaniye getirebilirim.'], ['Nermin', 'I don’t want a blanket. I want another room.', 'Battaniye istemiyorum. Başka oda istiyorum.']]],
  ['21.10', 20, ['Yanlışlar', 'Mistakes'], ['Pelin ders boyunca not ettiklerini tahtaya yazıyor, kimin söylediğini söylemiyor.', 'Pelin puts the mistakes from the lesson on the board, without saying whose they were.'], [['*Pelin', '<del>I am agree</del> <ins>I agree</ins> <del>Explain me</del> <ins>Explain to me</ins>', '“Katılıyorum” ve “bana açıkla” böyle söyleniyor.']]]
];
const yerli = (tr, en) => (ORI_DIL.kod === 'en' ? '' : L(tr, en)); // İngilizce cümlenin sayfa dilindeki karşılığı
const SIZ = 85; // öğrencilerin konuştuğu dakika: 19.00, 19.45 ve 20.30
// Öğrenci yazıları: {yanlış|doğru}
const duzelt = t => t.replace(/\{([^|]*)\|([^}]*)\}/g, (_, y, d) => `<span class="kp-d"><ins>${d}</ins><del>${y}</del></span>`);
const YAZI = [
  ['cenk', 'Cenk', ['barista, A2', 'barista, A2'], 'Tourists come to our cafe. Before, I {was run|ran} away to the kitchen. Now I ask {“What do you want|“What would you like}?”', ['Kafemize turistler geliyor. Eskiden mutfağa kaçardım. Şimdi “Ne alırsınız?” diye soruyorum.', 'Tourists come to our cafe. I used to run away to the kitchen. Now I ask “What would you like?”'], ['“What do you want?” biraz “ne istiyon” gibi oluyor :)', '“What do you want?” sounds a bit rude :)']],
  ['nermin', 'Nermin', ['emekli, A2', 'pensioner, A2'], 'My grandson {live|lives} in Berlin. He {don’t|doesn’t} speak Turkish well. Now we speak English on the phone. He {correct|corrects} me.', ['Torunum Berlin’de yaşıyor. Türkçesi pek iyi değil. Artık telefonda İngilizce konuşuyoruz. Beni düzeltiyor.', 'My grandson lives in Berlin. He doesn’t speak Turkish well. Now we speak English on the phone. He corrects me.'], ['He, she, it: -s! Torununuz haklı.', 'He, she, it: -s! Your grandson is right.']],
  ['buse', 'Buse', ['muhasebeci, B1', 'accountant, B1'], 'My boss {said me|told me} “you will talk in the meeting.” I {didn’t slept|didn’t sleep} that night. I made {too many|a lot of} mistakes, but they understood.', ['Müdürüm “toplantıda sen konuşacaksın” dedi. O gece uyuyamadım. Bir sürü hata yaptım ama anladılar.', 'My boss told me “you will talk in the meeting.” I didn’t sleep that night. I made a lot of mistakes, but they understood.'], ['Said me yok! Bunu geçen hafta da konuştuk.', 'No “said me”! We talked about this last week too.']]
];
const HAL = [['Yeni', 'New'], ['Denemeye gelecek', 'Coming to a trial'], ['Kayıt oldu', 'Signed up']];
const KALEM = [['#1b2f8f', ['Mavi kalem', 'Blue pen']], ['#d3222a', ['Kırmızı kalem', 'Red pen']], ['#12794a', ['Yeşil kalem', 'Green pen']], ['sil', ['Silgi', 'Eraser']]];

ORI.basla({
  id: 'kurs', brand: 'Köprü Dil', sector: ['Kurs merkezi', 'Course centre'],
  init: () => ({
    kagit: Array(SORU.length).fill(null), verildi: false, bak: 'A2', oldu: null, nereden: 'A1', nereye: 'B1', ceviri: false, sonNo: 20, ciro: 386400, ek: {}, mesaj: false, uyari: {},
    aday: [{ id: 1, ad: 'Umut Ö.', sinif: 5, hal: 0, not: ['Kâğıdı 3/5, akşam grubu istiyor', '3/5 on the paper, wants an evening group'] }, { id: 2, ad: 'Zeynep B.', sinif: 2, hal: 0, not: ['Kâğıdı çözmeden yazılmış', 'Signed up without doing the paper'] }, { id: 3, ad: 'Kaan D.', sinif: 3, hal: 1, not: ['Vapurla geliyor, on dakika gecikebilir', 'Comes by ferry, could be ten minutes late'] }, { id: 4, ad: 'Hande S.', sinif: 4, hal: 2, not: ['Üç taksitle kaydoldu', 'Signed up, three instalments'] }],
    yok: { 'Ozan P.': true },
    odeme: [['Buse K.', 'B1', 4600, -4], ['Ozan P.', 'A2', 4600, -2], ['Irmak T.', 'A2', 4600, 3], ['Cenk A.', 'A2', 4600, 6]]
  }),

  yer: { tel: '0216 000 00 00', adres: ['Moda Caddesi 64, kat 3, Kadıköy', '64 Moda Caddesi, 3rd floor, Kadıköy'], harita: 'Moda Caddesi 64, Kadıköy, İstanbul', saat: { 1: ['09.30', '21.30'], 2: ['09.30', '21.30'], 3: ['09.30', '21.30'], 4: ['09.30', '21.30'], 5: ['09.30', '21.30'], 6: ['09.30', '17.00'], 0: ['09.30', '17.00'] } },
  mesaj: {
    asil: ['kp-sinif', ['Gruplar', 'Groups']],
    merhaba: ['Merhaba, Köprü Dil. Seviye, saat, ücret, ne merak ediyorsanız yazın. Dersteysek ders arasında cevap veriyoruz.', 'Hi, this is Köprü Dil. Ask about levels, times, fees, anything. If we’re teaching, we’ll reply in the break.'],
    sorular: [['Hafta sonu grubunda yer var mı?', 'Any places in the weekend group?'], ['Hiç İngilizcem yok, yapabilir miyim?', 'I don’t speak any English. Can I do this?'], ['Taksit yapıyor musunuz?', 'Can I pay in instalments?']],
    cevaplar: [['Var. Önce bir deneme dersine girin, sonra karar verin.', 'Yes. Come to a trial lesson first, then decide.'], ['Notları akşam yolluyoruz.', 'We’ll send the notes tonight.'], ['Üç taksit yapıyoruz, vade farkı yok.', 'Three instalments, no extra charge.']],
    is: {
      ad: ['Deneme dersine yaz', 'Book a trial lesson'], oldu: ['Deneme dersine yazıldı', 'Booked for a trial'],
      yap(s, y) { s.aday.unshift({ id: s.sonNo++, ad: isim(y.ad), sinif: 1, hal: 1, not: y.form[1][1], yeni: true }); return { toast: L(`${isim(y.ad)} A1 deneme dersine yazıldı`, `${isim(y.ad)} booked for the A1 trial`) }; }
    },
    gelen: () => [
      { no: 'k1', ad: 'Hakan B.', saat: '09.52', m: [], form: [[['Telefon', 'Phone'], '0533 000 00 00'], [['Neden', 'Why'], ['Altı ay sonra iş için Hollanda’ya taşınıyoruz. Eşim biliyor, ben hiç bilmiyorum.', 'We’re moving to the Netherlands for work in six months. My partner speaks it, I don’t speak a word.']], [['Ne zaman arayalım', 'When to call'], ['Öğle arasında', 'Lunch break']]] },
      { no: 'k2', ad: 'Irmak T.', saat: '09.20', m: [{ t: ['Bu akşam gelemiyorum, aynı ders cumartesi de var mı?', 'I can’t come tonight. Is the same lesson on Saturday too?'], saat: '09.20' }] },
      { no: 'k3', ad: 'Nermin S.', saat: '21.48', okundu: true, m: [{ t: ['Ödevde dördüncüyü yapamadım. Torunum da bilemedi.', 'I couldn’t do number four in the homework. Neither could my grandson.'], saat: '21.40' }, { b: 1, t: ['Perşembe derste bakarız. Zor olan oydu zaten.', 'We’ll look at it on Thursday. That was the hard one anyway.'], saat: '21.48' }] }
    ]
  },
  geriara: {
    alan: [['ad', ['Adınız', 'Your name'], 'Hakan B.'], ['tel', ['Telefonunuz', 'Your phone'], '0532 000 00 00', 'tel', ['Telefon', 'Phone']], ['neden', ['İngilizce ne için lazım?', 'What do you need English for?'], ['İşte yazışmam var, telefon gelince kaçıyorum.', 'I write emails at work and hide when the phone rings.'], 'uzun', ['Neden', 'Why']], ['zaman', ['Ne zaman arayalım?', 'When should we call?'], ['18.00’den sonra', 'After 18:00'], 'text', ['Ne zaman arayalım', 'When to call']]],
    dugme: ['Beni arayın', 'Call me'], acik: ['Dersteysek ders arasında arıyoruz, en geç bir buçuk saat sürüyor.', 'If we’re teaching, we’ll call in the break, an hour and a half at the latest.'], kapali: ['Şu an kapalıyız, sabah 10.00 gibi arıyoruz.', 'We’re closed right now. We’ll call around 10:00.']
  },
  sorular: [
    [['Kaç ayda konuşurum?', 'How long until I can speak?'], ['A1’den başlayıp haftada iki akşam gelenler altı yedi ayda derdini anlatıyor. Rahat konuşmak bir buçuk yılı buluyor.', 'If you start from A1 and come twice a week, you’ll get by after six or seven months. Speaking comfortably takes about a year and a half.']],
    [['Hiç bilmiyorum, sınıfta utanır mıyım?', 'I don’t know any English. Will I be embarrassed?'], ['A1’de herkes sizin gibi. İlk iki hafta kimseyi tahtaya kaldırmıyoruz.', 'Everyone in A1 is starting from zero. Nobody gets called to the board for the first two weeks.']],
    [['Derse gelemezsem ne oluyor?', 'What if I miss a lesson?'], ['Aynı konu hafta sonu grubunda da işleniyor, oraya girebilirsiniz. O grup doluysa notları yolluyoruz.', 'The weekend group covers the same topic, so you can join them. If that group is full, we send you the notes.']],
    [['Yaş sınırı var mı?', 'Is there an age limit?'], ['18 yaşından büyüklere ders veriyoruz. En büyük öğrencimiz Nermin, 67 yaşında.', 'We teach adults, 18 and over. Our oldest student is Nermin, who is 67.']],
    [['Belgeniz IELTS yerine geçiyor mu?', 'Does your certificate count as IELTS?'], ['Geçmiyor. Kur sonunda sınav yapıp katılım belgesi veriyoruz. IELTS’e girecekseniz B2’den sonra ayrıca çalışmanız gerekiyor.', 'No. There’s an exam at the end of each level and you get a certificate of attendance. For IELTS, you’d need separate practice after B2.']],
    [['Online ders var mı?', 'Do you teach online?'], ['Yok. Denedik, kameralar kapanınca kimse konuşmadı. Kar yağarsa o günkü dersi ekrandan yapıyoruz.', 'No. We tried it, but once the cameras went off nobody said a word. If it snows, we do that day’s lesson on screen.']]
  ],

  site: () => `
    ${yer.serit(go('kp-sinif', L('İlk ders ücretsiz', 'First lesson is free')))}
    <header class="kp-ust"><a href="#kp-giris" data-go="kp-giris" class="kp-logo">Köprü Dil</a>${menu([go('kp-test', L('Seviyem ne?', 'What’s my level?')), go('kp-sinif', L('Gruplar', 'Groups')), go('kp-ders', L('Dersin içi', 'Inside a lesson')), go('kp-hoca', L('Öğretmenler', 'Teachers')), go('kp-ucret', L('Ücret', 'Fees')), go('kp-soru', L('Sorular', 'Questions'))], go('kp-sinif', L('Deneme dersi', 'Trial lesson'), 'kp-dugme'), `${yer.ara('kp-tel')}<br>${L('Hafta içi 21.30’a kadar', 'Until 21:30 on weekdays')}`)}${yer.ara('kp-tel')}${go('kp-sinif', L('Deneme dersi', 'Trial lesson'), 'kp-dugme')}${menuBtn()}</header>
    <main>
    <section class="kp-giris" id="kp-giris"><div class="kp-tahta"><canvas class="kp-cizim" aria-hidden="true"></canvas>
        <div class="kp-soz"><h1>${words(L('Kadıköy’de\nİngilizce kursu', 'English classes\nin Kadıköy'))}</h1><p>${L('Moda’dayız, üçüncü katta. Sınıflar en fazla on kişi. Akşam ve hafta sonu grupları var, önce bir derse ücretsiz girebilirsiniz.', 'We’re on the third floor in Moda. Ten people to a class at most, with evening and weekend groups. You can sit in on one lesson for free first.')}</p><div class="y-dugmeler">${go('kp-test', L('Seviyeme bakayım', 'Check my level'), 'kp-dugme')}${yer.yaz('kp-dugme cizgi')}</div></div>
        <figure class="kp-foto bir">${img('kurs/ders', L('Pelin tahtanın başında gülümsüyor, elinde kırmızı kalem', 'Pelin smiling at the whiteboard, red pen in hand'), '', true)}<figcaption>${L('Pelin, küçük sınıfta', 'Pelin in the small room')}</figcaption></figure>
        <figure class="kp-foto iki">${img('kurs/naomi', L('Naomi tahtanın önünde gülüyor', 'Naomi laughing in front of the board'), '', true)}<figcaption>${L('Naomi, tilkili gömleğiyle', 'Naomi and the fox shirt')}</figcaption></figure>
        <p class="kp-silme"><b>${L('SİLMEYİN!', 'DON’T WIPE!')}</b>${L('Cuma 18.00 kahve,<br>herkes gelsin', 'Coffee on Friday, 18:00.<br>Everyone’s welcome')}</p></div>
      <div class="kp-tepsi" role="group" aria-label="${L('Tahta kalemleri', 'Board pens')}">${KALEM.map(([r, n]) => `<button type="button" data-kalem="${r}" style="--r:${r === 'sil' ? '#4a5470' : r}" class="${r === 'sil' ? 'silgi' : ''}" aria-pressed="false" aria-label="${L(...n)}"></button>`).join('')}<span>${L('Kalemi alın, tahta sizin', 'Take a pen, the board’s yours')}</span></div></section>

    <section class="kp-test" id="kp-test">${part('test', 'div', 'kap')}</section>

    <section class="kp-sinif kap" id="kp-sinif">${part('siniflar')}</section>

    <section class="kp-ders" id="kp-ders"><div class="kap"><div class="kp-dsol"><h2 data-gel>${L('Geçen salının dersi', 'Last Tuesday’s lesson')}</h2><p>${L(`A2 grubu, 19.00–21.30. İki buçuk saatin ${SIZ} dakikasında öğrenciler konuştu.`, `The A2 group, 19:00–21:30. In two and a half hours, the students did the talking for ${SIZ} minutes.`)}</p><div class="kp-pay" data-gel><i style="flex:${SIZ}"><b>${SIZ}</b>${L('öğrenciler', 'students')}</i><i style="flex:50"><b>50</b>${L('öğretmen', 'teacher')}</i><i style="flex:15"><b>15</b>${L('çay', 'tea')}</i></div><figure data-gel="perde">${img('kurs/nermin', L('Nermin parmak kaldırmış, heyecanla konuşuyor', 'Nermin with one hand up, in the middle of saying something'))}<figcaption>${L('Nermin 67 yaşında, en çok konuşan o', 'Nermin is 67 and talks the most')}</figcaption></figure></div>
      ${part('ders', 'div', 'kp-akis')}</div></section>

    <section class="kp-hoca kap" id="kp-hoca"><h2 data-gel>${L('Öğretmenler', 'Teachers')}</h2><ul>${Object.entries(HOCA).map(([id, h], i) => `<li data-gel style="--i:${i}">${img(`kurs/${id === 'naomi' ? 'naomi-ders' : id}`, h.ad)}<h3>${h.ad}</h3><p class="kp-is">${L(...h.is)}</p><p>${L(...h.kim)}</p><p class="kp-cok"><small>${L('En çok düzelttiği', 'Corrects most often')}</small><span lang="en" dir="ltr"><del>${h.yanlis[0]}</del> <ins>${h.yanlis[1]}</ins></span></p></li>`).join('')}</ul>
      <div class="kp-kahve" data-gel><figure>${img('kurs/ogretmen1', L('Bir masanın çevresinde kahve içip gülen beş kişi', 'Five people laughing over coffee around a table'))}</figure><div><h3>${L('Cuma kahvesi', 'Friday coffee')}</h3><p>${L('Cuma 18.00’de Moda’da bir kafeye oturup İngilizce konuşuyoruz. Kursa yazılmadan da gelebilirsiniz. Herkes kendi kahvesini ödüyor.', 'On Fridays at 18:00 we sit in a café in Moda and speak English. You can come even if you haven’t signed up. Everyone pays for their own coffee.')}</p>${yer.yaz('kp-bag', L('Bu cuma neredesiniz?', 'Where are you this Friday?'), L('Bu cuma kahve nerede?', 'Where is coffee this Friday?'))}</div></div></section>

    <section class="kp-yazi"><div class="kap"><h2 data-gel>${L('Öğrenciler yazdı, Pelin düzeltti', 'The students wrote it, Pelin corrected it')}</h2><p>${L('Kur ortasında herkes neden geldiğini İngilizce yazıyor. Üçünden izin aldık.', 'Halfway through a level, everyone writes about why they’re here. Three of them said we could show you.')}</p><ul>${YAZI.map(([id, ad, is, t, tr, not], i) => `<li class="${id}" data-gel style="--i:${i}"><div class="kp-kareli"><p lang="en" dir="ltr">${duzelt(t)}</p><em>${L(...not)}</em></div>${yerli(...tr) ? `<p>${yerli(...tr)}</p>` : ''}<b>${isim(ad)}</b> ${L(...is)}</li>`).join('')}</ul></div></section>

    <section class="kp-ucret" id="kp-ucret"><div class="kap">${part('sure', 'div', 'kp-sure')}<div class="kp-dahil" data-gel><h3>${L('Ücretle ilgili', 'About the fee')}</h3><ul>${[L(`Kur başına üç taksit yapıyoruz, taksidi ${money(UCRET / 3)}. Vade farkı yok.`, `You can pay each level in three instalments of ${money(UCRET / 3)}. No extra charge.`), L('Kitap içinde, defteri siz getiriyorsunuz.', 'The book is included. Bring your own notebook.'), L('İlk hafta vazgeçerseniz paranın tamamını iade ediyoruz.', 'Change your mind in the first week and you get all your money back.'), L('On kişiden üçü bir kuru tekrar ediyor. Tekrar yarı fiyatına.', 'Three in ten people repeat a level. The repeat is half price.')].map(t => `<li>${t}</li>`).join('')}</ul></div></div></section>

    <section class="kp-soru kap" id="kp-soru"><div><h2 data-gel>${L('Telefonda sorulanlar', 'What people ask on the phone')}</h2>${img('kurs/sinif', L('Üç öğrenci sandalyelerinde gülüyor', 'Three students laughing on their chairs'))}</div>${part('sorular')}</section>

    ${yer.bolum({ id: 'kp-iletisim', baslik: L('Moda Caddesi’nde, üçüncü kat', 'Moda Caddesi, third floor'), yazi: L('64 numara, zilde “Köprü” yazıyor. Asansör yok, yukarıda çay var.', 'Number 64, the bell says “Köprü”. There’s no lift, but there’s tea at the top.'), yollar: [['M', L('<b>Metro:</b> Kadıköy durağından yürüyerek 12 dakika', '<b>Metro:</b> twelve minutes on foot from Kadıköy station')], ['T', L('<b>Tramvay:</b> Moda Caddesi durağının karşısı', '<b>Tram:</b> across from the Moda Caddesi stop')], ['P', L('<b>Araba:</b> Moda’da yer bulmak zor, akşam dersine arabayla gelmeyin', '<b>Car:</b> parking in Moda is hard, don’t drive to an evening lesson')]], dugme: ['kp-dugme', 'kp-dugme cizgi'], form: [L('Sizi arayalım', 'We’ll call you'), L('Hangi gruba gireceğinizi telefonda konuşuruz.', 'We can work out the right group on the phone.')] })}
    </main>
    ${yer.alt(L('Moda’da yetişkinler için İngilizce kursu. 2014’ten beri aynı kattayız.', 'English classes for adults in Moda. On the same floor since 2014.'), [[L('İletişim', 'Contact'), [yer.ara(), yer.yaz(), yer.yol()]], [L('Kurs', 'Courses'), [go('kp-test', L('Seviye kâğıdı', 'Level paper')), go('kp-sinif', L('Açılacak gruplar', 'Groups starting soon')), go('kp-ucret', L('Ücret', 'Fees')), go('kp-soru', L('Sorular', 'Questions'))]], [L('Saatler', 'Hours'), [L('Hafta içi 09.30–21.30', 'Weekdays 09:30–21:30'), L('Hafta sonu 09.30–17.00', 'Weekends 09:30–17:00')]]])}`,

  parts: {
    // Seviye kâğıdı: verilince öğretmen gibi kırmızıyla işaretlenir
    test: s => {
      const n = dogru(s), sv = seviye(s), v = s.verildi, x = SINIF.filter(k => k.sv === sv && bos(s, k) > 0).sort((a, b) => a.bas - b.bas)[0];
      return `<div class="kp-tbas"><h2>${L('Seviyenize bir bakalım', 'Let’s see your level')}</h2><p>${L('Beş soru, bir dakika. Kâğıdı verin, yanlışları kırmızıyla işaretleyelim.', 'Five questions, one minute. Hand it in and we’ll mark it in red.')}</p></div>
        <div class="kp-kagit ${v ? 'okundu' : ''}"><header><b>${L('Seviye kâğıdı', 'Level paper')}</b><span>${day(0, { day: '2-digit', month: '2-digit', year: 'numeric' })}</span></header><p>${L('Boşluğa geleni yuvarlak içine alın. Bilmediğinizi boş bırakın, tutturmaya çalışmayın.', 'Circle the one that fits. Leave it blank if you don’t know, no guessing.')}</p>
        <ol dir="ltr">${SORU.map(([q, o, d, not], i) => { const c = s.kagit[i], ok = c === d; return `<li class="${v ? (ok ? 'iyi' : 'kotu') : ''}"><p lang="en">${q.replace('___', '<u></u>')}</p><div role="group" aria-label="${i + 1}" lang="en">${o.map((w, k) => btn('isaretle', `${i},${k}`, w, v && k === d && !ok ? 'dogrusu' : v && k === c && !ok ? 'cizik' : '', `aria-pressed="${c === k}" ${v ? 'disabled' : ''}`)).join('')}</div>${v && !ok ? `<em>${L(...not)}</em>` : ''}</li>`; }).join('')}</ol>
        ${v ? `<div class="kp-puan"><i>${n}/5</i><p>${L(...SEVIYE[sv].not)}</p></div>${btn('yeniden', '', L('Yeni kâğıt alayım', 'Give me a new paper'), 'kp-bag')}` : btn('ver', '', L('Kâğıdı verin', 'Hand it in'), 'kp-dugme')}</div>
        <ol class="kp-kur">${KUR.map(k => `<li class="${v && k === sv ? 'sizin' : ''}"><b>${k}</b><div><h3>${L(...SEVIYE[k].ad)}</h3><p>${L(...SEVIYE[k].is)}</p>${v && k === sv ? `<div class="kp-oneri">${x ? `<p><b>${L('Size uyan ilk grup:', 'The first group for you:')}</b> ${L(...x.gun)} ${vakit(x.saat)}. ${L(`${day(x.bas, { day: 'numeric', month: 'long' })} günü başlıyor, ${bos(s, x)} yer var.`, `Starts on ${day(x.bas, { day: 'numeric', month: 'long' })}, ${bos(s, x)} ${bos(s, x) === 1 ? 'place' : 'places'} left.`)}</p>${s.oldu === x.id ? `<p class="kp-tamam">${icon('onay')}${L('Deneme dersine yazıldınız', 'You’re in for a trial lesson')}</p>` : btn('dene', x.id, L('Deneme dersine yazılın', 'Book a trial lesson'), 'kp-dugme')}` : ''}<small>${L('Kâğıt kabaca fikir verir. Gelince on dakika da konuşuyoruz.', 'The paper gives a rough idea. We also talk for ten minutes when you come.')}</small></div>` : ''}</div></li>`).join('')}</ol>`;
    },
    siniflar: s => `<div class="kp-sbas"><h2>${L('Açılacak gruplar', 'Groups starting soon')}</h2><div class="kp-sv" role="group" aria-label="${L('Seviye', 'Level')}">${KUR.map(k => btn('bak', k, `<b>${k}</b> ${L(...SEVIYE[k].ad)}`, '', `aria-pressed="${s.bak === k}"`)).join('')}</div></div><p class="kp-sis">${L('Bir kur 70 saat. Grubu en az beş kişiyle başlatıyoruz.', 'Each level is 70 hours. A group needs at least five people to start.')}</p>
      <ul class="kp-liste">${SINIF.filter(x => x.sv === s.bak).map(x => { const n = bos(s, x), ben = s.oldu === x.id; return `<li><div class="kp-ne"><h3>${L(...x.gun)}</h3><p>${vakit(x.saat)}. ${L(`${day(x.bas, { day: 'numeric', month: 'long', weekday: 'long' })} günü başlıyor, ${x.hafta} hafta sürüyor.`, `Starts ${day(x.bas, { day: 'numeric', month: 'long', weekday: 'long' })} and runs for ${x.hafta} weeks.`)}</p></div><div class="kp-khoca">${img(`kurs/${x.hoca}`, '')}<span>${HOCA[x.hoca].ad.split(' ')[0]}</span></div><div class="kp-kim">${sira(s, x)}<p><b class="${n < 2 ? 'az' : ''}">${n < 1 ? L('Doldu.', 'Full.') : n < 2 ? L('Son yer.', 'Last place.') : L(`${n} yer var.`, `${n} places left.`)}</b> ${L(`Yazılanlar: ${x.kim[0].toLocaleLowerCase('tr')}${ben ? ' ve siz' : ''}.`, `In so far: ${x.kim[1]}${ben ? ' and you' : ''}.`)}${n > 5 ? ` ${L(`Başlaması için ${n - 5} kişi daha lazım.`, `Needs ${n - 5} more to start.`)}` : ''}</p></div>${ben ? `<p class="kp-tamam">${icon('onay')}${L('Yazıldınız', 'You’re in')}</p>` : n < 1 ? yer.yaz('kp-dugme cizgi', L('Yer açılırsa yazın', 'Tell me if one opens'), L(`${x.sv} grubunda yer açılırsa haber verir misiniz? `, `Could you tell me if a place opens in the ${x.sv} group? `)) : btn('dene', x.id, L('Deneme dersi', 'Trial lesson'), 'kp-dugme')}</li>`; }).join('')}</ul>`,
    ders: s => `${ORI_DIL.kod !== 'en' ? `<p class="kp-cevir">${btn('cevir', '', s.ceviri ? L('Türkçesini gizle', 'Hide the translation') : L('Türkçesini de göster', 'Show the translation too'), 'kp-bag', `aria-pressed="${s.ceviri}"`)}</p>` : ''}<ol>${DERS.map(([saat, dk, ad, not, l]) => `<li class="${l.length ? '' : 'cay'}"><div class="kp-dk"><b>${vakit(saat)}</b><span>${dk} ${L('dk', 'min')}</span></div><div><h3>${L(...ad)}</h3><p>${L(...not)}</p>${l.map(([k, en, tr]) => { const h = k[0] === '*'; return `<blockquote class="${h ? 'hoca' : ''}"><small>${isim(h ? k.slice(1) : k)}</small><p lang="en" dir="ltr">${en}</p>${s.ceviri && yerli(tr, en) ? `<p class="kp-tr">${yerli(tr, en)}</p>` : ''}</blockquote>`; }).join('')}</div></li>`).join('')}</ol>`,
    // Köprü: her kemer bir kur
    sure: s => {
      const a = KUR.indexOf(s.nereden), b = Math.max(a, KUR.indexOf(s.nereye)), n = b - a + 1, ilk = SINIF.filter(x => x.sv === s.nereden).sort((x, y) => x.bas - y.bas)[0];
      const sec = (is, secili, kapali) => KUR.map((k, i) => btn(is, k, k, '', `aria-pressed="${secili === i}" ${kapali(i) ? 'disabled' : ''}`)).join('');
      return `<h2>${L('Ne kadar sürer, ne tutar?', 'How long, how much?')}</h2><div class="kp-kemer"><svg viewBox="0 50 808 138" aria-hidden="true">${KUR.map((_, i) => `<g class="${i >= a && i <= b ? 'secik' : ''}"><path d="M${4 + i * 200} 186V58h200v128h-28C${176 + i * 200} 84 ${32 + i * 200} 84 ${32 + i * 200} 186z"/><path class="yol" d="M${4 + i * 200} 58h200"/></g>`).join('')}</svg>${KUR.map((k, i) => `<b style="--k:${i}" class="${i >= a && i <= b ? 'secik' : ''}">${k}</b>`).join('')}</div>
        <div class="kp-secim"><p>${L('Buradan başlıyorum', 'I’m starting at')}</p><div role="group" aria-label="${L('Başlangıç', 'Start')}">${sec('nereden', a, () => false)}</div><p>${L('Şunu da bitireyim', 'I want to finish')}</p><div role="group" aria-label="${L('Hedef', 'Goal')}">${sec('nereye', b, i => i < a)}</div></div>
        <div class="kp-hesap"><p><b>${L(`${n * 14} hafta`, `${n * 14} weeks`)}</b>${L(`Haftada iki ders. ${day(ilk.bas, { month: 'long' })} ayında başlarsanız ${day(ilk.bas + n * 98, { month: 'long', year: 'numeric' })} gibi bitiyor.`, `Two lessons a week. Start in ${day(ilk.bas, { month: 'long' })} and you’ll finish around ${day(ilk.bas + n * 98, { month: 'long', year: 'numeric' })}.`)}</p><p><b>${money(n * UCRET)}</b>${n > 1 ? L(`Kur başı ${money(UCRET)}. Her kuru başlarken ödüyorsunuz, hepsini baştan istemiyoruz.`, `${money(UCRET)} per level. You pay as each level starts, not all at once.`) : L('70 saat ders. Kitap içinde.', '70 hours of lessons, book included.')}</p></div>`;
    }
  },

  layers: {
    dene: s => {
      const x = snf(s.layer.id), t = day(x.bas, { weekday: 'long', day: 'numeric', month: 'long' });
      if (s.layer.ok) return { type: 'pencere kp-pencere', label: L('Yazıldınız', 'You’re in'), html: `<div class="kp-form"><h2>${L('Yazıldınız', 'You’re in')}</h2><p>${L(`${t}, ${vakit(x.saat.slice(0, 5))}. ${HOCA[x.hoca].ad.split(' ')[0]} on dakika erken bekliyor, çay içip konuşursunuz.`, `${t}, ${vakit(x.saat.slice(0, 5))}. ${HOCA[x.hoca].ad.split(' ')[0]} will be there ten minutes early, for tea and a chat.`)}</p><ul><li>${L('Moda Caddesi 64, kat 3. Asansör yok.', '64 Moda Caddesi, third floor. There’s no lift.')}</li><li>${L('Yanınıza defter alın, kalem bizde çok.', 'Bring a notebook. We have plenty of pens.')}</li><li>${L('Gelemeyecekseniz bir mesaj atın yeter.', 'If you can’t make it, just send a message.')}</li></ul><div class="y-dugmeler">${yer.yol('kp-dugme cizgi')}${btn('close', '', L('Tamam', 'Done'), 'kp-dugme')}</div></div>` };
      return { type: 'pencere kp-pencere', label: L('Ücretsiz deneme dersi', 'Free trial lesson'), html: `<form class="kp-form" data-submit="denemeYaz"><h2>${L('Ücretsiz deneme dersi', 'Free trial lesson')}</h2><div class="kp-khoca">${img(`kurs/${x.hoca}`, '')}<span><b>${virgullu([x.sv, L(...x.gun)])}</b>${virgullu([t, vakit(x.saat)])}</span></div><label>${L('Adınız', 'Your name')}<input name="ad" maxlength="40" autocomplete="off" placeholder="${L('Ad soyad', 'Full name')}"></label><label>${L('Telefonunuz', 'Your phone')}<input name="tel" maxlength="20" inputmode="tel" autocomplete="off" placeholder="0532 000 00 00"></label><button class="kp-dugme">${L('Yerimi ayırın', 'Save my place')}</button><small>${L('Örnek sitedir, bilgileriniz kaydedilmez.', 'Sample site, your details aren’t saved.')}</small></form>` };
    }
  },

  act: {
    isaretle(s, a) { const [i, k] = a.split(',').map(Number); s.kagit[i] = s.kagit[i] === k ? null : k; },
    ver(s) { s.verildi = true; s.bak = seviye(s); s.nereden = s.bak; if (KUR.indexOf(s.nereye) < KUR.indexOf(s.bak)) s.nereye = s.bak; },
    yeniden(s) { s.verildi = false; s.kagit.fill(null); },
    bak(s, k) { s.bak = k; }, cevir(s) { s.ceviri = !s.ceviri; }, dene(s, id) { s.layer = { name: 'dene', id: +id }; },
    nereden(s, k) { s.nereden = k; if (KUR.indexOf(s.nereye) < KUR.indexOf(k)) s.nereye = k; }, nereye(s, k) { s.nereye = k; },
    denemeYaz(s, v) {
      const id = s.layer.id, y = SORU.map((q, i) => (s.kagit[i] === q[2] ? 0 : i + 1)).filter(Boolean);
      s.aday.unshift({ id: s.sonNo++, ad: v.ad.trim() || L('Aylin T.', 'Emma W.'), sinif: id, hal: 0, not: s.verildi ? [`Kâğıdı ${dogru(s)}/5${y.length ? `, ${y.join(' ve ')}. soru yanlış`.replace(/ ve (?=.* ve )/g, ', ') : ''}`, `${dogru(s)}/5 on the paper${y.length ? `, missed ${virgullu(y)}` : ''}`] : ['Kâğıdı çözmeden yazılmış', 'Signed up without doing the paper'], yeni: true });
      s.oldu = id; s.ek[id] = (s.ek[id] || 0) + 1; s.layer = { name: 'dene', id, ok: true };
      return { toast: L('Deneme dersine yazıldınız', 'You’re in for a trial lesson'), panel: true };
    },
    ilerlet(s, id) { const a = s.aday.find(x => x.id === +id); a.yeni = false; a.hal++; if (a.hal === 2) { s.ciro += UCRET / 3; a.not = ['Üç taksitle kaydoldu', 'Signed up, three instalments']; return { toast: L(`${isim(a.ad)} kaydoldu, ilk taksit ${money(UCRET / 3)}`, `${isim(a.ad)} signed up, first instalment ${money(UCRET / 3)}`) }; } a.not = [`${day(snf(a.sinif).bas)} günü geliyor`, `Coming on ${day(snf(a.sinif).bas)}`]; },
    kisi(s, a) { const [id, v] = a.split(',').map(Number), x = snf(id); s.ek[id] = Math.min(10 - x.dolu, Math.max(-x.dolu, (s.ek[id] || 0) + v)); return { toast: L(`Sitede ${x.sv} grubunda ${bos(s, x)} yer görünüyor`, `The site now shows ${bos(s, x)} places in the ${x.sv} group`) }; },
    yoklama(s, ad) { s.yok[ad] = !s.yok[ad]; s.mesaj = false; }, mesaj(s) { s.mesaj = true; return { toast: L('Gelmeyenlere cumartesi grubunun saati yollandı', 'Those absent got the time of the Saturday group') }; },
    uyar(s, i) { s.uyari[i] = true; return { toast: L(`${isim(s.odeme[i][0])} için hatırlatma gönderildi`, `Reminder sent to ${isim(s.odeme[i][0])}`) }; }
  },

  panel: {
    name: ['Kurs kayıtları', 'Enrolments'], hint: ['Kontenjan sitede de anında değişiyor.', 'Places change on the site straight away.'],
    tabs: [['aday', ['Adaylar', 'New students'], s => s.aday.filter(a => a.hal === 0).length], ['grup', ['Gruplar', 'Groups']], ['yoklama', ['Yoklama', 'Attendance']], ['odeme', ['Taksitler', 'Instalments'], s => s.odeme.filter((o, i) => o[3] < 0 && !s.uyari[i]).length]],
    view: {
      aday: s => `<div class="p-bas"><div><h1>${L('Adaylar', 'New students')}</h1><p>${L('Siteden deneme dersine yazılanlar. Önce yenileri arayın.', 'People who booked a trial lesson on the site. Call the new ones first.')}</p></div></div><div class="kp-pano">${HAL.map((h, n) => `<section><h2>${L(...h)}<b>${s.aday.filter(a => a.hal === n).length}</b></h2>${s.aday.filter(a => a.hal === n).map(a => { const x = snf(a.sinif); return `<article class="${a.yeni ? 'yeni-kart' : ''}"><b>${isim(a.ad)}</b><span class="kp-psv">${x.sv}</span><p>${virgullu([L(...x.gun), vakit(x.saat)])}</p><p>${isim(a.not)}</p>${n < 2 ? btn('ilerlet', a.id, n ? L('Kaydını yap', 'Enrol') : L('Aradım, gelecek', 'Called, they’re coming'), 'p-dugme ana') : ''}</article>`; }).join('') || `<p class="bos">${L('Kimse yok', 'Nobody here')}</p>`}</section>`).join('')}</div>`,
      grup: s => `<div class="p-bas"><div><h1>${L('Gruplar', 'Groups')}</h1><p>${L('Telefonla kayıt aldıysanız buradan ekleyin, sitede yer sayısı düşsün.', 'If someone signs up by phone, add them here and the site shows one place fewer.')}</p></div></div><ul class="kp-gruplar">${SINIF.map(x => `<li><span class="kp-psv">${x.sv}</span><div><b>${virgullu([L(...x.gun), vakit(x.saat)])}</b><small>${virgullu([HOCA[x.hoca].ad.split(' ')[0], L(`${day(x.bas, { day: 'numeric', month: 'long' })} açılışlı`, `starts ${day(x.bas, { day: 'numeric', month: 'long' })}`)])}</small></div>${sira(s, x)}<div class="kp-artir">${btn('kisi', `${x.id},-1`, '−', '', `aria-label="${L('Bir kişi çıkar', 'Remove one')}" ${bos(s, x) > 9 ? 'disabled' : ''}`)}<output>${10 - bos(s, x)}/10</output>${btn('kisi', `${x.id},1`, '+', '', `aria-label="${L('Bir kişi ekle', 'Add one')}" ${bos(s, x) < 1 ? 'disabled' : ''}`)}</div></li>`).join('')}</ul>`,
      yoklama: s => { const l = ['Cenk A.', 'Nermin S.', 'Irmak T.', 'Mert Y.', 'Ozan P.', 'Tolga E.', 'Selen U.', 'Gizem Ç.', 'Kübra L.'], y = l.filter(a => s.yok[a]).length; return `<div class="p-bas"><div><h1>${L('A2, salı 19.00', 'A2, Tuesday 19:00')}</h1><p>${L(`Pelin’in grubu, ${l.length} kişiden ${l.length - y} kişi geldi`, `Pelin’s group, ${l.length - y} of ${l.length} here`)}</p></div>${btn('mesaj', '', s.mesaj ? L('Mesaj gitti', 'Message sent') : L('Gelmeyene telafi saatini yolla', 'Send the make-up time'), 'p-dugme ana', s.mesaj || !y ? 'disabled' : '')}</div><div class="kp-yoklama">${l.map(a => btn('yoklama', a, `<b>${isim(a)}</b>${s.yok[a] ? tag(L('Gelmedi', 'Absent'), 'kotu') : tag(L('Geldi', 'Here'), 'iyi')}`, s.yok[a] ? 'yok' : '', `aria-pressed="${!s.yok[a]}"`)).join('')}</div>`; },
      odeme: s => `<div class="p-bas"><div><h1>${L('Taksitler', 'Instalments')}</h1><p>${L('Günü geçenler üstte', 'Overdue first')}</p></div></div>${kpi([[L('Bu ay tahsil edilen', 'Collected this month'), money(s.ciro)], [L('Geciken', 'Overdue'), money(s.odeme.filter(o => o[3] < 0).reduce((t, o) => t + o[2], 0))], [L('Kuru bitirip devam eden', 'Moved on to the next level'), L('%74', '74%')]])}<div class="p-izgara"><div class="kutu s7"><ul class="liste">${s.odeme.map(([ad, k, t, g], i) => `<li><div><b>${isim(ad)}</b><small>${virgullu([k, money(t), g < 0 ? L(`${-g} gün gecikti`, `${-g} days late`) : L(`${day(g)} günü ödenecek`, `due ${day(g)}`)])}</small></div>${g >= 0 ? tag(L('Günü gelmedi', 'Not due yet')) : s.uyari[i] ? tag(L('Hatırlatıldı', 'Reminded'), 'yeni') : btn('uyar', i, L('Hatırlat', 'Remind'), 'p-dugme ana')}</li>`).join('')}</ul></div><div class="s5">${ranks(L('Bizi nereden buldular', 'How students found us'), [[L('Web sitesi ve seviye kâğıdı', 'Website and level paper'), 46], ['Instagram', 28], [L('Arkadaş tavsiyesi', 'A friend'), 26]], n => L(`%${n}`, `${n}%`))}</div></div>`
    }
  },
  film: {
    title: ['Köprü Dil Instagram reklamı', 'Köprü Dil Instagram ad'], text: ['Kadıköy çevresinde oturanlara çıkıyor. Tıklayan seviye kâğıdına gidiyor.', 'Shown to people who live around Kadıköy. Tapping it opens the level paper.'],
    muzik: 'Life of Riley', sesler: ['tr', 'en', 'ru', 'ar'],
    ses: ['“İngilizceyi anlıyorum ama konuşamıyorum.” En çok bunu duyuyoruz. Köprü Dil’de sınıflar on kişi, sıra mutlaka size geliyor. Akşam ve hafta sonu grupları var. Önce bir derse ücretsiz girebilirsiniz.', '“I understand English, but I can’t speak it.” We hear that one a lot. At Köprü, classes are ten people, so your turn always comes. There are evening and weekend groups. You can sit in on a lesson for free first.'],
    post: ['Yeni gruplar açılıyor 👋 A1 pazartesi, A2 salı akşamı başlıyor, A2’de tek yer kaldı. Seviye kâğıdı profildeki linkte. #köprüdil #ingilizcekursu #kadıköy', 'New groups are starting 👋 A1 on Monday evening, A2 on Tuesday with one place left. Level paper at the link in bio. #koprudil #learnenglish'],
    scenes: [{ text: ['“Anlıyorum ama konuşamıyorum”', '“I get it, but I can’t speak it”'], shot: ['Kütüphane', 'The library'] }, { text: ['En çok bunu duyuyoruz', 'We hear that a lot'], shot: ['Kahvede çalışma', 'Studying over coffee'] }, { text: ['Sınıflar on kişi', 'Classes of ten'], shot: ['Ders', 'The lesson'] }, { text: ['Sıra mutlaka size geliyor', 'Your turn always comes'], shot: ['Sınıf arkadaşları', 'Classmates'] }, { text: ['Akşam ve hafta sonu grupları', 'Evening and weekend groups'], shot: ['Cuma kahvesi', 'Friday coffee'] }, { text: ['Bir derse ücretsiz girin', 'Sit in on a lesson for free'], small: ['Moda, Kadıköy', 'Moda, Kadıköy'], cta: ['Seviye kâğıdı', 'Level paper'], shot: ['Ders çıkışı', 'After class'] }]
  }
});

// Tahta: tepsiden kalem alan ziyaretçi tahtaya yazar, silgi siler. Kalem bırakılınca sayfa yine normal kayar
{
  let renk = '', son = null;
  const tahta = () => document.querySelector('.kp-tahta');
  const hazirla = c => { const k = devicePixelRatio || 1, w = Math.round(c.clientWidth * k), h = Math.round(c.clientHeight * k); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } const x = c.getContext('2d'); x.setTransform(k, 0, 0, k, 0, 0); x.lineCap = x.lineJoin = 'round'; return x; };
  const ciz = (c, x, y) => { const g = hazirla(c), sil = renk === 'sil'; g.globalCompositeOperation = sil ? 'destination-out' : 'source-over'; g.strokeStyle = sil ? '#000' : renk; g.lineWidth = sil ? 44 : 5; g.beginPath(); g.moveTo(...(son || [x, y])); g.lineTo(x, y + .01); g.stroke(); son = [x, y]; };
  document.addEventListener('click', e => {
    const d = e.target.closest?.('[data-kalem]');
    if (!d) return;
    renk = d.getAttribute('aria-pressed') === 'true' ? '' : d.dataset.kalem;
    document.querySelectorAll('[data-kalem]').forEach(x => x.setAttribute('aria-pressed', x === d && !!renk));
    tahta().classList.toggle('yaziyor', !!renk); tahta().classList.toggle('siliyor', renk === 'sil');
  });
  document.addEventListener('pointerdown', e => { if (renk && e.target.matches?.('.kp-cizim')) { e.preventDefault(); son = null; e.target.setPointerCapture(e.pointerId); ciz(e.target, e.offsetX, e.offsetY); } });
  document.addEventListener('pointermove', e => { if (renk && son && e.target.matches?.('.kp-cizim')) ciz(e.target, e.offsetX, e.offsetY); });
  ['pointerup', 'pointercancel'].forEach(t => document.addEventListener(t, () => { son = null; }));
}
