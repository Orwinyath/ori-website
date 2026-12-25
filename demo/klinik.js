// Duru Diş: iki şubeli diş kliniği. Hasta derdini seçip gelene kadar ne yapacağını okur, randevusunu alır;
// randevu, hekime bıraktığı not ve mesajları panele düşer.
// Sağlık kuruluşunun sitesinde ücret, indirim ve hasta yorumu yer alamaz (12.11.2025 tarihli tanıtım yönetmeliği).
// "Gelene kadar" metinleri nhs.uk, mayoclinic.org ve clevelandclinic.org ilk yardım sayfalarıyla karşılaştırıldı.

const KLINIK = {
  nilufer: { ad: 'Nilüfer', tel: '0224 000 00 00', harita: 'Özlüce, Nilüfer, Bursa', yer: ['Özlüce. Zemin kat, tekerlekli sandalyeyle girilebiliyor.', 'Özlüce. Ground floor, step-free.'],
    yol: [['M', ['<b>Metro:</b> BursaRay Özlüce durağından yürüyerek 5 dakika', '<b>Metro:</b> five minutes on foot from the Özlüce stop on BursaRay']], ['P', ['<b>Araba:</b> Binanın arkasında altı araçlık yerimiz var', '<b>Car:</b> we have six spaces behind the building']]] },
  mudanya: { ad: 'Mudanya', tel: '0224 000 00 01', harita: 'Güzelyalı, Mudanya, Bursa', yer: ['Güzelyalı, feribot iskelesine yakın. Birinci kat, asansör dar.', 'Güzelyalı, near the ferry. First floor, and the lift is small.'],
    yol: [['P', ['<b>Araba:</b> Yazın sahilde yer bulmak zor, on dakika erken çıkın', '<b>Car:</b> parking by the sea is hard in summer, so leave ten minutes early']]] }
};
adlar(Object.values(KLINIK), 'ad');
// gun: hekimin haftanın hangi günü hangi klinikte olduğu (1 pazartesi)
const HEKIM = [
  { id: 'arslan', ad: 'Dt. Elif Arslan', foto: 'klinik/elif', is: ['Genel diş hekimi', 'General dentist'], gun: { 1: 'nilufer', 2: 'nilufer', 3: 'mudanya', 4: 'nilufer', 5: 'mudanya', 6: 'nilufer' }, dil: ['Türkçe, İngilizce', 'Turkish, English'],
    kim: ['Kliniği 2019’da açtı. Dolgu, kanal ve çekime bakıyor. Diş hekiminden korkanlara da genelde o bakıyor.', 'Opened the clinic in 2019. Fillings, root canals and extractions. Usually sees the nervous patients too.'] },
  { id: 'soylu', ad: 'Uzm. Dt. Deniz Soylu', foto: 'klinik/deniz', is: ['Ortodonti uzmanı', 'Orthodontist'], gun: { 1: 'mudanya', 2: 'nilufer', 3: 'nilufer', 4: 'mudanya', 5: 'nilufer', 6: 'nilufer' }, dil: ['Türkçe, Almanca', 'Turkish, German'],
    kim: ['Diş teli ve şeffaf plak. Yetişkinlere de takıyor, şu an en yaşlı hastası 61 yaşında.', 'Braces and clear aligners, for adults too. The oldest patient in braces right now is 61.'] },
  { id: 'tuna', ad: 'Uzm. Dt. İpek Tuna', foto: 'klinik/ipek', is: ['Çocuk diş hekimi', 'Paediatric dentist'], gun: { 1: 'nilufer', 2: 'mudanya', 3: 'nilufer', 4: 'nilufer', 5: 'nilufer' }, dil: ['Türkçe, İngilizce', 'Turkish, English'],
    kim: ['0–14 yaş. Odasında büyük bir diş maketi var, çocuklar önce onun dişlerini fırçalıyor.', 'Ages 0–14. There’s a giant set of model teeth in the room, and children get to brush those first.'] }
];
// simdi: gelene kadar yapılacaklar, gelince: klinikte yapılanlar, ara: ne zaman beklememeli
// acil: randevu yerine telefon öne çıkar, soz: WhatsApp kutusuna hazır gelen cümle (yoksa ad’dan kurulur)
const DERT = [
  { id: 'agri', simge: 'agri', hekim: 'arslan', dk: 30, ad: ['Dişim ağrıyor', 'I have toothache'], sebep: ['Diş ağrısı', 'Toothache'],
    simdi: ['O tarafla çiğnemeyin, çok sıcak, çok soğuk ve tatlı şeyler yemeyin. Ilık tuzlu suyla çalkalamak rahatlatıyor. Hangi ağrı kesiciyi alabileceğinizi eczacınıza sorun. Dişin üstüne aspirin koymayın, diş etini yakıyor.', 'Don’t chew on that side, and skip anything very hot, very cold or sweet. Rinsing with warm salt water helps. Ask your pharmacist which painkiller you can take. Don’t put aspirin on the gum, it burns.'],
    gelince: ['Röntgen çekip nedenine bakıyoruz. Dolgu yetiyorsa kanal tedavisi yapmıyoruz.', 'We take an X-ray to find the cause. If a filling will do, we don’t do a root canal.'],
    ara: ['Yüzünüz şiştiyse ya da ateşiniz varsa randevu beklemeyin, arayın. Nefes almak ya da yutkunmak zorlaştıysa 112.', 'If your face is swollen or you have a fever, don’t wait for a slot, call us. If it’s hard to breathe or swallow, call 112.'] },
  { id: 'dolgu', simge: 'dolgu', hekim: 'arslan', dk: 30, ad: ['Dolgum ya da kaplamam düştü', 'My filling or crown came out'], sebep: ['Düşen dolgu, kaplama', 'Lost filling or crown'],
    simdi: ['Kaplamayı atmayın, bir kutuya koyup getirin. O dişle sert şey ısırmayın. Japon yapıştırıcısıyla yapıştırmayı denemeyin, deneyip gelenler oluyor.', 'Keep the crown and bring it in a small box. Don’t bite anything hard with that tooth. Please don’t try super glue. People do.'],
    gelince: ['Kaplama sağlamsa çoğu zaman aynısını yeniden takıyoruz. Altı çürüdüyse önce orayı temizliyoruz.', 'If the crown is sound we can usually put the same one back. If there’s decay underneath, we clean that first.'],
    ara: ['Ağrımıyorsa birkaç gün bekleyebilir. Kırık kenar dilinizi kesiyorsa arayın, o gün düzeltelim.', 'If it doesn’t hurt it can wait a few days. If a sharp edge is cutting your tongue, call and we’ll smooth it that day.'] },
  { id: 'kanama', simge: 'damla', hekim: 'arslan', dk: 40, ad: ['Diş etim kanıyor', 'My gums bleed'], sebep: ['Diş eti kanaması', 'Bleeding gums'],
    simdi: ['Kanıyor diye fırçalamayı bırakmayın. Yumuşak fırçayla günde iki kez fırçalayın, dişlerin arasını da temizleyin.', 'Don’t stop brushing because of it. Use a soft brush twice a day and clean between your teeth.'],
    gelince: ['Diş taşını temizliyor, diş etinizi ölçüyoruz. Nasıl fırçaladığınıza da bakıyoruz, çoğunda düzeltilecek bir şey çıkıyor.', 'We clean off the tartar and measure your gums. We also look at how you brush, and there’s usually something to fix.'],
    ara: ['Kan sulandırıcı kullanıyorsanız ya da kanama durmuyorsa arayın. İlacınızı kendiniz kesmeyin.', 'Call us if you take blood thinners or the bleeding won’t stop. Don’t stop your medicine on your own.'] },
  { id: 'yirmilik', simge: 'yirmilik', hekim: 'arslan', dk: 30, ad: ['Yirmilik dişim rahatsız ediyor', 'My wisdom tooth is bothering me'], sebep: ['Yirmilik diş', 'Wisdom tooth'],
    simdi: ['Ilık tuzlu suyla çalkalayın, çevresini yumuşak fırçayla temiz tutun. En çok arasına yemek kaçtığı için rahatsız ediyor.', 'Rinse with warm salt water and keep the area clean with a soft brush. Food getting stuck there is the usual reason.'],
    gelince: ['Röntgenine bakıyoruz. Sorun çıkarmayan yirmiliği çekmiyoruz, kontrollerde takip ediyoruz.', 'We look at the X-ray. If a wisdom tooth isn’t causing trouble we leave it in and keep an eye on it.'],
    ara: ['Ağzınızı açmakta ya da yutkunmakta zorlanıyorsanız aynı gün arayın.', 'If it’s hard to open your mouth or swallow, call us the same day.'] },
  { id: 'cikan', simge: 'kirik', hekim: 'arslan', dk: 30, acil: true, ad: ['Dişim kırıldı ya da çıktı', 'I broke or lost a tooth'], sebep: ['Kırılan, çıkan diş', 'Broken or knocked-out tooth'],
    simdi: ['Çıkan kalıcı dişi köküne dokunmadan, üst kısmından tutun. Kirliyse sütle çalkalayın. Kolayca giriyorsa yerine oturtup temiz bir beze hafifçe ısırın, girmiyorsa sütün içinde getirin. Süt dişini yerine koymayın.', 'Hold an adult tooth by the top and don’t touch the root. Rinse it in milk if it’s dirty. If it slides back in easily, bite gently on a clean cloth. If not, bring it in a cup of milk. Never put a baby tooth back in.'],
    gelince: ['Çıkan dişi yerine sabitlemeye çalışıyoruz. Küçük kırıkları çoğunlukla aynı gün dolguyla kapatıyoruz.', 'We try to fix the tooth back in place. Small chips we can usually fill the same day.'],
    ara: ['Çıkan dişte ilk bir saat çok önemli. Randevu almayın, yola çıkarken arayın.', 'With a knocked-out tooth the first hour matters most. Skip the booking and call us on your way.'] },
  { id: 'tel', simge: 'braket', hekim: 'soylu', dk: 45, ad: ['Dişlerim çarpık', 'My teeth are crooked'], soz: ['Merhaba, diş teli için yazıyorum. ', 'Hi, I’m asking about braces. '], sebep: ['Diş teli, şeffaf plak', 'Braces, clear aligners'],
    simdi: ['Yapmanız gereken bir şey yok. Daha önce tel taktıysanız o günlerden kalan röntgenleri getirin.', 'Nothing to do. If you’ve had braces before, bring any X-rays from back then.'],
    gelince: ['Dişlerinizi tarıyor, fotoğraf çekiyoruz. Tel mi plak mı uygun, ne kadar sürer, yazılı veriyoruz.', 'We scan your teeth and take photos. You get in writing whether braces or aligners suit you, and how long it would take.'],
    ara: ['Teliniz varsa ve batıyorsa arayın, ucunu kesmek beş dakika sürüyor.', 'If you already have braces and a wire is poking you, call. Trimming it takes five minutes.'] },
  { id: 'cocuk', simge: 'cocuk', hekim: 'tuna', dk: 30, ad: ['Çocuğumu getireceğim', 'It’s for my child'], soz: ['Merhaba, çocuğumu getirmek istiyorum. ', 'Hi, I’d like to bring my child in. '], sebep: ['Çocuk muayenesi', 'Child’s check-up'],
    simdi: ['Karnı tok, uykusunu almış olsun. “Acımayacak” ya da “iğne” demeyin, akılları oraya takılıyor. “Dişlerini sayacaklar” deyin.', 'Make sure they’ve eaten and slept. Don’t say “it won’t hurt” or “needle”, that’s all they’ll think about. Say “they’re going to count your teeth”.'],
    gelince: ['İlk gelişte genelde işlem yapmıyoruz. Koltuğa biniyor, aynayı tutuyor, dişlerini sayıyoruz.', 'We usually don’t treat anything on the first visit. They ride the chair, hold the mirror, and we count their teeth.'],
    ara: ['Düşüp dişini çıkardıysa ya da ağrıdan uyuyamıyorsa beklemeyin, arayın.', 'If they’ve fallen and lost a tooth, or can’t sleep from the pain, don’t wait. Call us.'] },
  { id: 'kontrol', simge: 'ayna', hekim: 'arslan', dk: 40, ad: ['Kontrole geleceğim', 'I want a check-up'], soz: ['Merhaba, kontrole gelmek istiyorum. ', 'Hi, I’d like a check-up. '], sebep: ['Kontrol ve temizlik', 'Check-up and cleaning'],
    simdi: ['Dişlerinizi fırçalayıp gelin, aç gelmenize gerek yok. Kullandığınız ilaçların adını not alın.', 'Brush your teeth before you come, and there’s no need to skip a meal. Write down the names of any medicines you take.'],
    gelince: ['Dişlerinize ve diş etinize bakıyor, diş taşını temizliyoruz. Bir şey çıkarsa o gün işlem yapmıyoruz, önce planı veriyoruz.', 'We check your teeth and gums and clean off tartar. If we find something we don’t start on it that day. You get the plan first.'],
    ara: ['Son kontrolünüzün üstünden bir yıl geçtiyse çok beklemeyin.', 'If your last check-up was over a year ago, don’t leave it much longer.'] }
];
// Randevu alırken hekime bırakılan notlar, panelde adın yanında görünür
const NOT = [['korku', 'Diş hekiminden korkuyorum', 'I’m scared of the dentist', 'Korkuyor', 'Nervous'], ['hamile', 'Hamileyim', 'I’m pregnant', 'Hamile', 'Pregnant'], ['kan', 'Kan sulandırıcı kullanıyorum', 'I take blood thinners', 'Kan sulandırıcı', 'Blood thinners'], ['alerji', 'İlaca alerjim var', 'I’m allergic to a medicine', 'İlaç alerjisi', 'Medicine allergy']];
const SAAT = ['09.00', '09.40', '10.20', '11.00', '11.40', '13.30', '14.10', '14.50', '15.30', '16.10', '16.50'];
const DURUM = { bekliyor: ['Cevap bekleniyor', 'Awaiting reply', 'dikkat'], onay: ['Geliyor', 'Coming', 'iyi'], iptal: ['Gelemiyor', 'Can’t come', 'kotu'], yeni: ['İnternetten aldı', 'Booked online', 'yeni'] };
const haftaGunu = g => new Date(Date.now() + g * 864e5).getDay();
const gunAdi = g => day((g - haftaGunu(0) + 7) % 7, { weekday: 'short' }); // g: haftanın günü
const ILK = [1, 2, 3].find(g => haftaGunu(g) % 6); // paneldeki liste: sıradaki hafta içi gün
const hk = id => HEKIM.find(h => h.id === id);
const hAd = h => L(h.ad, h.ad.replace(/^(Uzm\. )?Dt\./, 'Dr'));
const dr = id => DERT.find(x => x.id === id);
const nerede = (hekim, g) => hk(hekim).gun[haftaGunu(g)];
const saatler = g => (haftaGunu(g) === 6 ? SAAT.slice(0, 5) : SAAT); // cumartesi 14.00’te kapanıyor
const doluMu = (s, hekim, gun, saat) => s.randevu.some(r => r.hekim === hekim && r.gun === gun && r.saat === saat && r.durum !== 'iptal');
// Seçilen derde bakan hekimin, istenen klinikteki ilk beş günü
const gunler = s => Array.from({ length: 16 }, (_, i) => i + 1).filter(g => { const k = nerede(dr(s.f.dert).hekim, g); return k && (s.f.klinik === 'hepsi' || s.f.klinik === k); }).slice(0, 5);
const telefon = (k, cls = '', yazi) => `<a class="${cls}" href="tel:+9${k.tel.replace(/\D/g, '')}">${icon('tel')}<span>${yazi || `<bdi dir="ltr">${k.tel}</bdi>`}</span></a>`;

ORI.basla({
  id: 'klinik', brand: 'Duru Diş', sector: ['Klinik', 'Clinic'], filmAdi: ['Tanıtım videosu', 'Info video'],
  simge: {
    agri: 'M8.5 6c-2.8 0-4.2 1.9-4.2 4.4 0 2.3 1 3.4 1.5 5.6.5 2 .7 5 2.2 5 1.6 0 1.4-4.6 4-4.6s2.400 4.600 4 4.600c1.500 0 1.700-3 2.200-5 .500-2.200 1.500-3.300 1.500-5.600 0-1.600-.600-3-1.800-3.800M13.600 2l-2.600 4.200h3.400l-2.600 4.200',
    dolgu: 'M8.500 4.500C5.700 4.500 4.300 6.400 4.300 9c0 2.500 1 3.700 1.500 6 .500 2 .700 5.500 2.200 5.500 1.600 0 1.400-5 4-5s2.400 5 4 5c1.500 0 1.700-3.500 2.200-5.500.500-2.300 1.500-3.500 1.500-6 0-2.600-1.400-4.500-4.200-4.500-.300 2.300-1.700 3.500-3.500 3.500S8.800 6.800 8.500 4.500z',
    damla: 'M12 3.500s6 6.600 6 11a6 6 0 0 1-12 0c0-4.400 6-11 6-11zM9.200 14.800a2.900 2.900 0 0 0 2.600 2.900',
    yirmilik: 'M3.500 19.500h17M6.200 19c-1.500-1.400-1.900-3.600-1.200-6 .700-2.500 2.700-3.900 5-3.300 1.400.400 2 1.300 3.300 1 1.400-.300 2.200-1.800 4-1.600 2.600.300 3.500 3 2.600 5.700-.500 1.600-1.500 3-2.800 4.200M9 6l1.500-2.500M14.500 5.500L16 3',
    kirik: 'M8.500 4.500C5.700 4.500 4.300 6.400 4.300 9c0 2.500 1 3.700 1.500 6 .500 2 .700 5.500 2.200 5.500 1.600 0 1.400-5 4-5s2.400 5 4 5c1.500 0 1.700-3.500 2.200-5.500.500-2.300 1.500-3.500 1.500-6 0-2.600-1.400-4.500-4.200-4.500-1.400 0-2.200.800-3.500.800s-2.100-.800-3.500-.800zM12.500 5.300l-2.300 3.200 3 1.600-1.800 2.900',
    braket: 'M2.500 12h19M5 8.500h4v7H5zM15 8.500h4v7h-4zM10.500 9.500h3v5h-3z',
    cocuk: 'M12 20.500a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM8.300 13.500c.700 2 2 3 3.700 3s3-1 3.700-3zM9 10h.010M15 10h.010M12 4.500c0-1.200.900-2 2-2',
    ayna: 'M14.500 14.500a6 6 0 1 0-8.500-8.500 6 6 0 0 0 8.500 8.500zM14.600 14.600l6 6M7.300 9.300a3.200 3.200 0 0 1 2.300-2.200'
  },
  init: () => ({
    dert: 'agri', f: { dert: 'kontrol', klinik: 'hepsi', gun: null, saat: null }, adim: 0, gonderildi: false, kimin: 'hepsi',
    randevu: [
      { id: 1, ad: 'Kerem Y.', hekim: 'arslan', dert: 'kontrol', gun: ILK, saat: '09.00', durum: 'bekliyor', not: [] }, { id: 2, ad: 'Naz E.', hekim: 'tuna', dert: 'cocuk', gun: ILK, saat: '09.40', durum: 'bekliyor', not: ['alerji'] }, { id: 3, ad: 'Burak S.', hekim: 'soylu', dert: 'tel', gun: ILK, saat: '10.20', durum: 'bekliyor', not: [] },
      { id: 4, ad: 'Sevgi A.', hekim: 'arslan', dert: 'agri', gun: ILK, saat: '11.00', durum: 'bekliyor', not: ['korku'] }, { id: 5, ad: 'Emre K.', hekim: 'arslan', dert: 'yirmilik', gun: ILK, saat: '14.10', durum: 'bekliyor', not: ['kan'] }, { id: 6, ad: 'Derya M.', hekim: 'soylu', dert: 'tel', gun: ILK, saat: '15.30', durum: 'bekliyor', not: [] }
    ],
    bekleyen: [{ ad: 'Hakan T.', dert: 'agri', not: ['Öğleden sonra uygun', 'Free in the afternoon'] }, { ad: 'Ece B.', dert: 'dolgu', not: ['Her saat uygun', 'Any time'] }, { ad: 'Rana Ç.', dert: 'kontrol', not: ['Sabah tercih ediyor', 'Prefers mornings'] }], sonId: 7
  }),

  yer: { tel: KLINIK.nilufer.tel, adres: ['Özlüce, Nilüfer', 'Özlüce, Nilüfer'], harita: KLINIK.nilufer.harita, saat: { 1: ['09.00', '18.00'], 2: ['09.00', '18.00'], 3: ['09.00', '18.00'], 4: ['09.00', '18.00'], 5: ['09.00', '18.00'], 6: ['09.00', '14.00'] } },
  mesaj: {
    asil: ['du-randevu', ['Randevu', 'Book']],
    merhaba: ['Merhaba, Duru Diş’e hoş geldiniz. Buradan teşhis koyamıyoruz ama randevunuzu ayarlarız. Ağrınız varsa aramanız daha hızlı oluyor.', 'Hi, this is Duru Diş. We can’t diagnose over chat, but we can sort out an appointment. If you’re in pain, calling is quicker.'],
    sorular: [['Dişim ağrıyor, bugün araya alabilir misiniz?', 'I have toothache. Can you fit me in today?'], ['Randevumu başka güne alabilir miyim?', 'Can I move my appointment?'], ['Kaplamam düştü, ne yapmalıyım?', 'My crown came off. What should I do?']],
    cevaplar: [['Bugün 16.10 boşaldı, gelebilir misiniz?', 'We’ve had a cancellation at 16:10 today. Can you come?'], ['Tabii, hangi gün size uyuyor?', 'Of course. Which day suits you?'], ['Kaplamayı bir kutuya koyup getirin, o dişle sert şey ısırmayın.', 'Keep the crown in a small box and bring it. Don’t bite on that tooth.']],
    is: {
      ad: ['Randevu yaz', 'Book an appointment'], oldu: ['Randevusu yazıldı', 'Booked in'],
      yap(s, y) { const saat = SAAT.find(t => !doluMu(s, 'arslan', ILK, t)); s.randevu.push({ id: s.sonId++, ad: isim(y.ad), hekim: 'arslan', dert: 'agri', gun: ILK, saat, durum: 'onay', not: [], yeni: true }); return { toast: L(`Dt. Elif Arslan’a yazıldı: ${day(ILK, { weekday: 'long' })} ${vakit(saat)}`, `Booked with Dr Elif Arslan: ${day(ILK, { weekday: 'long' })} ${vakit(saat)}`) }; }
    },
    gelen: () => [
      { no: 'd1', ad: 'Nurten K.', saat: '09.41', m: [], form: [[['Telefon', 'Phone'], '0535 000 00 00'], [['Şikâyeti', 'Complaint'], ['Üst arka dişim iki gündür ağrıyor, gece uyutmadı', 'A back tooth has been hurting for two days and kept me up']], [['Ne zaman arayalım', 'When to call'], ['Öğlene kadar her saat', 'Any time before noon']]] },
      { no: 'd2', ad: 'Kerem Y.', saat: '09.18', m: [{ t: ['Yarın 10 dakika gecikebilirim, sorun olur mu?', 'I might be ten minutes late tomorrow. Is that OK?'], saat: '09.18' }] },
      { no: 'd3', ad: 'Derya M.', saat: '08.52', okundu: true, m: [{ t: ['Plağım çatladı, takmaya devam edeyim mi?', 'My aligner has cracked. Should I keep wearing it?'], saat: '08.36' }, { b: 1, t: ['Kenarı batmıyorsa takın, yenisini hazırlatıyoruz. Batıyorsa bir önceki plağa dönün.', 'If the edge isn’t sharp, keep it in and we’ll order a new one. If it is, go back to the previous one.'], saat: '08.52' }] }
    ]
  },
  geriara: {
    alan: [['ad', ['Adınız', 'Your name'], 'Selin A.'], ['tel', ['Telefonunuz', 'Your phone'], '0532 000 00 00', 'tel', ['Telefon', 'Phone']], ['dert', ['Şikâyetiniz ne?', 'What’s wrong?'], ['Sol alt dişim soğukta sızlıyor.', 'A lower left tooth is sensitive to cold.'], 'uzun', ['Şikâyeti', 'Complaint']], ['zaman', ['Ne zaman arayalım?', 'When should we call?'], ['Öğle arasında', 'At lunchtime'], 'text', ['Ne zaman arayalım', 'When to call']]],
    dugme: ['Beni arayın', 'Call me back'], acik: ['Danışmadan bir saat içinde arıyoruz.', 'Reception will call you within the hour.'], kapali: ['Şu an kapalıyız. Açılınca ilk sizi arıyoruz. Ağrınız dayanılmazsa beklemeyin, nöbetçi hastanenin acil servisine gidin.', 'We’re closed right now and will call you first when we open. If the pain is unbearable, don’t wait. Go to a hospital emergency department.']
  },
  sorular: [
    [['Hamileyim, gelebilir miyim?', 'I’m pregnant. Can I come?'], ['Evet, hamile olduğunuzu randevu alırken işaretleyin. Röntgeni çoğunlukla doğum sonrasına bırakıyoruz. Ağrınız varsa ertelemeyin.', 'Yes. Tick the box when you book. We usually leave X-rays until after the birth. If you’re in pain, don’t put it off.']],
    [['Kan sulandırıcı kullanıyorum, diş çektirebilir miyim?', 'I take blood thinners. Can I have a tooth out?'], ['Çoğunlukla evet. İlacınızı kendiniz kesmeyin. Adını ve dozunu söyleyin, gerekirse sizi takip eden hekimle biz görüşüyoruz.', 'Usually, yes. Don’t stop your medicine on your own. Tell us its name and dose, and if needed we’ll speak to your doctor.']],
    [['Çocuğumu ilk ne zaman getirmeliyim?', 'When should I first bring my child?'], ['İlk dişi çıkınca, en geç bir yaş civarında. O yaşta kucağınızda bakıyoruz, beş dakika sürüyor.', 'When the first tooth comes through, or by around age one. We look while they sit on your lap. It takes five minutes.']],
    [['Uyuşturulduktan sonra ne zaman yemek yiyebilirim?', 'When can I eat after an injection?'], ['Uyuşukluk geçince, genelde iki üç saat. Öncesinde yerseniz fark etmeden yanağınızı ısırabilirsiniz. Çocuklarda buna özellikle dikkat edin.', 'Once the numbness wears off, usually two or three hours. Eat before that and you may bite your cheek without noticing. Watch children especially.']],
    [['Randevumu değiştirebilir miyim?', 'Can I change my appointment?'], ['Bir gün önce gelen mesaja yazmanız ya da aramanız yeterli, ücreti yok. Erken haber verirseniz saati bekleyen birine veriyoruz.', 'Just reply to the reminder the day before, or call. There’s no fee. If we know early, we can give the slot to someone who’s waiting.']],
    [['Cumartesi açık mısınız?', 'Are you open on Saturdays?'], ['Nilüfer 14.00’e kadar açık, Mudanya kapalı. Cumartesi saatleri iki hafta önceden doluyor.', 'Nilüfer is open until 14:00, Mudanya is closed. Saturday slots fill up two weeks ahead.']]
  ],

  site: () => `
    ${yer.serit(telefon(KLINIK.mudanya, '', `${KLINIK.mudanya.ad}: <bdi dir="ltr">${KLINIK.mudanya.tel}</bdi>`))}
    <header class="du-ust"><a href="#du-giris" data-go="du-giris" class="du-logo"><i></i>duru</a>${menu([go('du-dert', L('Neyiniz var?', 'What’s wrong?')), go('du-hekim', L('Hekimler', 'Dentists')), go('du-ilk', L('İlk muayene', 'First visit')), go('du-ucret', L('Ücret ve sigorta', 'Fees and insurance')), go('du-soru', L('Sorular', 'Questions'))], go('du-randevu', L('Randevu al', 'Book an appointment'), 'du-dugme'), `${yer.ara('du-tel')}<br>${L('Hafta içi 09.00–18.00, cumartesi 14.00’e kadar', 'Mon–Fri 09:00–18:00, Sat until 14:00')}`)}${yer.ara('du-tel')}${go('du-randevu', L('Randevu al', 'Book'), 'du-dugme ufak')}${menuBtn()}</header>
    <main>
    <section class="du-giris" id="du-giris"><div class="du-gyazi"><h1>${words(L('Nilüfer ve\nMudanya’da\ndiş kliniği', 'Dentists in\nNilüfer and\nMudanya'))}</h1><p>${L('Ağrınız varsa arayın, aynı gün araya almaya çalışıyoruz. Ücreti tedaviye başlamadan yazılı veriyoruz.', 'If you’re in pain, call us and we’ll try to fit you in the same day. You get the cost in writing before we start.')}</p><div class="y-dugmeler">${yer.ara('du-dugme', L('Ara: 0224 000 00 00', 'Call 0224 000 00 00'))}${go('du-randevu', `${icon('takvim')}${L('Randevu al', 'Book a visit')}`, 'du-dugme cizgi')}</div></div>
      <figure>${img('klinik/elif-ayna', L('Dt. Elif Arslan, aynaya bakan hastasıyla gülümsüyor', 'Dr Elif Arslan smiling with a patient holding a mirror'), '', true)}<figcaption>${L('Dt. Elif Arslan, Nilüfer kliniğinde', 'Dr Elif Arslan at the Nilüfer clinic')}</figcaption></figure></section>

    <section class="du-dert" id="du-dert">${part('dert', 'div', 'kap')}</section>

    <section class="du-randevu kap" id="du-randevu">${part('hekimKart', 'div', 'du-secili')}${part('randevu')}</section>

    <section class="du-korku"><figure>${img('klinik/sohbet', L('Elif Arslan, koltukta su içen hastasıyla konuşuyor', 'Elif Arslan talking with a patient who is having a sip of water'))}</figure><div><h2 data-gel>${L('Diş hekiminden korkuyorsanız söyleyin', 'If you’re scared of the dentist, tell us')}</h2><p data-gel>${L('Randevu alırken işaretleyin, hekiminiz baştan bilsin. Korkarak gelen çok hastamız var.', 'Tick the box when you book, so your dentist knows. A lot of the people we see feel the same.')}</p><ul>${[L('Elinizi kaldırdığınız an duruyoruz.', 'The moment you raise your hand, we stop.'), L('İğneden önce diş etine uyuşturucu jel sürüyoruz, iğneyi daha az hissediyorsunuz.', 'We put numbing gel on the gum before the injection, so you feel it less.'), L('Ne yapacağımızı önce söylüyoruz. Duymak istemezseniz onu da söyleyin, susarız.', 'We tell you what we’re about to do. If you’d rather not know, say so and we’ll keep quiet.'), L('Kulaklıkla müzik dinleyebilirsiniz.', 'You can listen to music on your headphones.'), L('İlk gelişte koltuğa oturmadan konuşup gidebilirsiniz.', 'On your first visit you can just talk to us and go home.')].map(t => `<li data-gel>${icon('onay')}<span>${t}</span></li>`).join('')}</ul></div></section>

    <section class="kap du-hekim" id="du-hekim"><h2 data-gel>${L('Hekimlerimiz', 'Our dentists')}</h2><p class="du-altyazi" data-gel>${L('Haftanın bazı günleri Nilüfer’de, bazı günleri Mudanya’dalar.', 'They spend some days in Nilüfer and some in Mudanya.')}</p><ul>${HEKIM.map((h, i) => `<li data-gel style="--i:${i}"><figure>${img(h.foto, hAd(h))}</figure><div><h3>${hAd(h)}</h3><p class="du-is">${L(...h.is)}</p><p>${L(...h.kim)}</p><small>${L(...h.dil)}</small><ol aria-label="${L('Hangi gün hangi klinikte', 'Which clinic on which day')}">${[1, 2, 3, 4, 5, 6].map(g => { const k = h.gun[g]; return `<li class="${k || 'yok'}" ${haftaGunu(0) === g ? 'aria-current="date"' : ''}><b>${gunAdi(g)}</b>${k ? KLINIK[k].ad : L('izinli', 'off')}</li>`; }).join('')}</ol>${btn('hekimden', h.id, L('Boş saatlerine bak', 'See free times'), 'du-dugme cizgi')}</div></li>`).join('')}</ul></section>

    <section class="du-ilk" id="du-ilk"><div class="kap"><div class="du-ilkyazi"><h2 data-gel>${L('İlk muayene yarım saat sürüyor', 'Your first visit takes half an hour')}</h2><ol>${[['0', L('Kayıt', 'Check-in'), L('Kimliğiniz yeterli. Varsa eski röntgenlerinizi de getirin.', 'Your ID is enough. Bring any old X-rays you have.')], ['5', L('Konuşma', 'Talk'), L('Hekiminiz şikâyetinizi, kullandığınız ilaçları ve alerjinizi soruyor.', 'Your dentist asks what’s wrong, what medicines you take and about any allergies.')], ['15', L('Muayene', 'Exam'), L('Dişlerinize bakıyoruz, gerekirse röntgen çekiyoruz. Görüntü birkaç dakikada ekranda.', 'We look at your teeth and take an X-ray if needed. It’s on the screen in a few minutes.')], ['30', L('Yazılı plan', 'Plan in writing'), L('Ne yapılacağı, kaç kere geleceğiniz ve ücreti kâğıtta yazıyor. Eve gidip düşünebilirsiniz.', 'What needs doing, how many visits it takes and what it costs, on paper. Go home and think about it.')]].map(([d, b, t]) => `<li data-gel><b>${d}<small>${L('dk', 'min')}</small></b><div><h3>${b}</h3><p>${t}</p></div></li>`).join('')}</ol></div>
      <figure>${loop('klinik/muayene')}<figcaption>${L('Röntgen çekildi, hekim ekrana bakarak muayene ediyor.', 'X-ray on the screen while the dentist works.')}</figcaption></figure></div></section>

    <section class="kap du-ucret" id="du-ucret"><div><h2 data-gel>${L('Ücret ve sigorta', 'Fees and insurance')}</h2><dl>${[[L('Sitede neden fiyat yok?', 'Why are there no prices here?'), L('Yönetmelik diş kliniklerinin sitesinde ücret yazmasına izin vermiyor. Muayeneden sonra kâğıda döküp veriyoruz, kabul etmek zorunda değilsiniz.', 'Turkish rules don’t allow clinics to publish fees online. You get them on paper after the exam, and you’re free to say no.')], [L('SGK geçiyor mu?', 'Do you take state insurance?'), L('Geçmiyor, özel kliniğiz. Özel sağlık sigortanız dişi karşılıyorsa fatura ve raporu hazırlıyoruz, siz sigortaya gönderiyorsunuz.', 'No, we’re a private clinic. If your private insurance covers dental, we prepare the invoice and report for you to send in.')], [L('İş yerime kâğıt alabilir miyim?', 'Can I get a note for work?'), L('Geliş ve çıkış saatinizi yazan bir belgeyi danışmadan isteyin.', 'Ask reception for a note with the time you arrived and left.')]].map(([b, t]) => `<div data-gel><dt>${b}</dt><dd>${t}</dd></div>`).join('')}</dl></div><figure data-gel>${img('klinik/rontgen-anlat', L('İpek Tuna röntgeni hastasına gösteriyor', 'İpek Tuna showing a patient their X-ray'))}<figcaption>${L('İpek Tuna röntgeni gösteriyor. Anlamadığınız yeri sorun, bir daha anlatırız.', 'İpek Tuna going through an X-ray. If something isn’t clear, ask and we’ll explain it again.')}</figcaption></figure></section>

    <section class="du-soru" id="du-soru"><div class="kap"><div><h2 data-gel>${L('Sık sorulan sorular', 'Common questions')}</h2>${img('klinik/cocuk-muayene', L('Muayeneden çıkan bir çocuk hekimiyle başparmağını kaldırıyor', 'A child giving a thumbs up with the dentist after a check-up'))}</div>${part('sorular')}</div></section>

    <section class="y-iletisim" id="du-iletisim"><div class="kap"><div class="y-nerede"><h2 data-gel>${L('İki kliniğimiz var', 'We have two clinics')}</h2>${Object.values(KLINIK).map(k => `<article class="du-adres"><h3>${k.ad}</h3><p>${L(...k.yer)}</p>${yer.yollar(k.yol.map(([i, t]) => [i, L(...t)]))}<div>${telefon(k)}<a href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(k.harita)}" target="_blank" rel="noopener">${icon('yol')}<span>${L('Yol tarifi', 'Directions')}</span></a></div></article>`).join('')}${yer.saatler()}<p class="du-cmt">${L('Cumartesi yalnız Nilüfer açık.', 'On Saturdays only Nilüfer is open.')}</p></div>
      <div class="y-arayin" id="du-iletisim-form"><h2>${L('Biz sizi arayalım', 'We’ll call you')}</h2><p>${L('Numaranızı bırakın, danışmadan arayıp uygun bir saat bulalım.', 'Leave your number and reception will call to find a time that suits you.')}</p>${yer.geriara()}</div></div></section>
    </main>
    ${yer.alt(L('Bursa’da iki klinik, üç hekim. Bu sayfadaki bilgiler muayenenin yerini tutmaz.', 'Two clinics and three dentists in Bursa. Nothing on this page replaces an examination.'), [[L('Klinikler', 'Clinics'), Object.values(KLINIK).map(k => `<a href="tel:+9${k.tel.replace(/\D/g, '')}"><span>${k.ad}<br><bdi dir="ltr">${k.tel}</bdi></span></a>`)], [L('Bu sayfada', 'On this page'), [go('du-dert', L('Neyiniz var?', 'What’s wrong?')), go('du-randevu', L('Randevu al', 'Book an appointment')), go('du-ucret', L('Ücret ve sigorta', 'Fees and insurance')), go('du-soru', L('Sorular', 'Questions'))]], [L('Saatler', 'Hours'), [L('Hafta içi 18.00’e kadar', 'Weekdays until 18:00'), L('Cumartesi 14.00’e kadar', 'Saturdays until 14:00'), L('Pazar kapalı', 'Closed on Sundays')]]], L(`Son güncelleme: ${day(-12, { day: 'numeric', month: 'long', year: 'numeric' })}, Dt. Elif Arslan`, `Last updated ${day(-12, { day: 'numeric', month: 'long', year: 'numeric' })} by Dr Elif Arslan`))}`,

  parts: {
    dert: s => {
      const d = dr(s.dert), h = hk(d.hekim);
      return `<div class="du-dertler"><h2>${L('Neyiniz var?', 'What’s wrong?')}</h2><div>${DERT.map(x => btn('dertSec', x.id, `${icon(x.simge)}<span>${L(...x.ad)}</span>`, '', `aria-pressed="${s.dert === x.id}"`)).join('')}</div></div>
        <div class="du-cevap" aria-live="polite"><div class="simdi"><h3>${L('Gelene kadar', 'Until you come')}</h3><p>${L(...d.simdi)}</p></div><div class="gelince"><h3>${L('Geldiğinizde', 'When you’re here')}</h3><p>${L(...d.gelince)}</p></div><div class="ara ${d.acil ? 'acil' : ''}"><h3>${L('Ne zaman aramalı?', 'When to call')}</h3><p>${L(...d.ara)}</p></div>
        <div class="du-dertalt"><p>${img(h.foto)}<span>${d.acil ? L(`Arayın, <b>${hAd(h)}</b> sizi araya alsın.`, `Call, and <b>${hAd(h)}</b> will see you between patients.`) : L(`Buna <b>${hAd(h)}</b> bakıyor, ${d.dk} dakika ayırıyoruz.`, `<b>${hAd(h)}</b> looks after this. We set aside ${d.dk} minutes.`)}</span></p><div class="y-dugmeler">${d.acil ? `${yer.ara('du-dugme', L('Hemen ara', 'Call now'))}` : btn('dertten', d.id, L('Randevu al', 'Book a visit'), 'du-dugme')}${yer.yaz('du-dugme cizgi', L('WhatsApp’tan sorun', 'Ask on WhatsApp'), L(...(d.soz || [`Merhaba, ${d.ad[0].toLocaleLowerCase('tr')}. `, `Hi, ${d.ad[1].replace(/^My/, 'my')}. `])))}</div></div></div>`;
    },
    // Randevu kartının yanında seçilen derde bakan hekim durur
    hekimKart: s => { const h = hk(dr(s.f.dert).hekim); return `<h2>${L('Randevu alın', 'Book an appointment')}</h2><p>${L('Üyelik yok, bir dakika sürüyor. Bugün gelmeniz gerekiyorsa arayın.', 'No account needed, it takes a minute. If you need to come today, call us.')}</p><figure>${img(h.foto, hAd(h))}<figcaption><b>${hAd(h)}</b>${L(...h.is)}</figcaption></figure>`; },
    randevu: s => {
      const f = s.f, d = dr(f.dert), h = hk(d.hekim), k = f.gun && KLINIK[nerede(d.hekim, f.gun)];
      if (s.adim === 3) return `<div class="du-kart tamam"><span class="du-onay">${icon('onay')}</span><h2>${L('Randevunuz alındı', 'You’re booked')}</h2><p><b>${virgullu([day(f.gun, { weekday: 'long', day: 'numeric', month: 'long' }), vakit(f.saat)])}</b><br>${k.ad} · ${hAd(h)}</p><p>${L('Kimliğinizi getirin. Bir gün önce mesaj atıyoruz, gelemeyecekseniz ona yazın ki saatinizi bekleyen birine verelim.', 'Bring your ID. We’ll text you the day before. If you can’t come, reply so we can give the time to someone who’s waiting.')}</p><div class="y-dugmeler">${telefon(k, 'du-dugme')}${btn('bastan', '', L('Başka bir randevu al', 'Book another'), 'du-dugme cizgi')}</div></div>`;
      const bas = [L('Şikâyetiniz', 'What’s wrong'), L('Gün ve saat', 'Day and time'), L('Adınız', 'Your name')];
      const adim = [
        () => `<div class="du-sec">${DERT.filter(x => !x.acil).map(x => btn('sec', `dert:${x.id}`, `${icon(x.simge)}<b>${L(...x.sebep)}</b><small>${L(`${x.dk} dk`, `${x.dk} min`)}</small>`, '', `aria-pressed="${f.dert === x.id}"`)).join('')}${telefon(KLINIK.nilufer, 'acil', `<b>${L('Diş kırıldı, çıktı', 'Broken or lost tooth')}</b><small>${L('Randevu almayın, arayın', 'Don’t book, call us')}</small>`)}</div>`,
        () => `<div class="du-suz" role="group" aria-label="${L('Klinik', 'Clinic')}">${[['hepsi', L('İkisi de olur', 'Either clinic')], ...Object.entries(KLINIK).map(([id, x]) => [id, x.ad])].map(([id, ad]) => btn('sec', `klinik:${id}`, ad, '', `aria-pressed="${f.klinik === id}"`)).join('')}</div>
          <div class="du-gun">${gunler(s).map(g => btn('sec', `gun:${g}`, `<small>${day(g, { weekday: 'long' })}</small><b>${day(g, { day: 'numeric', month: 'short' })}</b><span>${KLINIK[nerede(d.hekim, g)].ad}</span>`, '', `aria-pressed="${f.gun === g}"`)).join('')}</div>
          ${f.gun ? `<div class="du-saat">${saatler(f.gun).map(t => btn('sec', `saat:${t}`, vakit(t), '', `aria-pressed="${f.saat === t}" ${doluMu(s, d.hekim, f.gun, t) ? 'disabled' : ''}`)).join('')}</div>` : `<p class="du-bos">${L('Önce bir gün seçin.', 'Pick a day first.')}</p>`}`,
        () => `<form data-submit="kaydet" id="duForm" class="du-form"><label>${L('Ad soyad', 'Full name')}<input name="ad" maxlength="40" autocomplete="off" placeholder="${L('Zeynep A.', 'Emma W.')}"></label><label>${L('Telefon', 'Phone')}<input name="tel" maxlength="20" inputmode="tel" autocomplete="off" placeholder="0532 000 00 00"></label><fieldset><legend>${L('Hekiminiz bilsin (isteğe bağlı)', 'Let your dentist know (optional)')}</legend>${NOT.map(([id, tr, en]) => `<label><input type="checkbox" name="${id}">${L(tr, en)}</label>`).join('')}</fieldset><label class="du-kvkk"><input type="checkbox" required checked><span>${L('Aydınlatma metnini okudum. (Örnek sitedir, bilgileriniz kaydedilmez.)', 'I have read the privacy notice. (Sample site, your details aren’t saved.)')}</span></label></form>`
      ][s.adim]();
      return `<div class="du-kart"><ol>${bas.map((b, i) => `<li class="${i < s.adim ? 'bitti' : ''}" ${i === s.adim ? 'aria-current="step"' : ''}>${i < s.adim ? btn('adimGit', i, `<i>${icon('onay')}</i>${b}`) : `<i>${i + 1}</i>${b}`}</li>`).join('')}</ol><div class="du-adim">${adim}</div>
        <div class="du-kartalt"><p>${s.adim ? `${L(...d.sebep)}${k ? `<br><b>${virgullu([day(f.gun, { weekday: 'long', day: 'numeric', month: 'long' }), f.saat && vakit(f.saat), k.ad].filter(Boolean))}</b>` : ''}` : L('Emin değilseniz “Kontrol ve temizlik”i seçin, gerisine muayenede bakarız.', 'Not sure? Pick “Check-up and cleaning” and we’ll take it from there.')}</p>${s.adim === 2 ? `<button class="du-dugme" form="duForm">${L('Randevuyu onayla', 'Confirm')}</button>` : btn('ileri', '', L('Devam', 'Continue'), 'du-dugme', s.adim === 1 && !f.saat ? 'disabled' : '')}</div></div>`;
    }
  },
  layers: {},

  act: {
    dertSec(s, id) { s.dert = id; },
    sec(s, a) { const [k, v] = a.split(':'), f = s.f; f[k] = k === 'gun' ? +v : v; if (k !== 'saat') f.saat = null; if (k === 'dert' || k === 'klinik') f.gun = null; },
    ileri(s) { s.adim++; }, adimGit(s, i) { s.adim = +i; }, bastan(s) { s.adim = 0; Object.assign(s.f, { gun: null, saat: null }); },
    dertten(s, id) { Object.assign(s.f, { dert: id, gun: null, saat: null }); s.adim = 1; document.getElementById('du-randevu').scrollIntoView(); },
    hekimden(s, id) { Object.assign(s.f, { dert: [...DERT].reverse().find(x => x.hekim === id).id, gun: null, saat: null }); s.adim = 1; document.getElementById('du-randevu').scrollIntoView(); },
    kaydet(s, v) { const f = s.f; s.randevu.push({ id: s.sonId++, ad: v.ad.trim() || L('Zeynep A.', 'Emma W.'), hekim: dr(f.dert).hekim, dert: f.dert, gun: f.gun, saat: f.saat, durum: 'yeni', not: NOT.map(n => n[0]).filter(n => v[n]), yeni: true }); s.adim = 3; s.kimin = 'hepsi'; return { toast: L('Randevunuz alındı', 'Your visit is booked'), panel: true }; },
    kimin(s, id) { s.kimin = id; },
    gonder(s) {
      s.gonderildi = true;
      s.randevu.forEach(r => { if (r.durum === 'bekliyor') r.durum = r.id === 5 ? 'iptal' : 'onay'; });
      return { toast: L('Mesajlar gitti. 5 kişi geliyor, 1 kişi gelemiyor', 'Messages sent. 5 are coming, 1 can’t make it') };
    },
    doldur(s, i) { const k = s.bekleyen.splice(+i, 1)[0], bos = s.randevu.find(r => r.durum === 'iptal'); Object.assign(bos, { ad: k.ad, dert: k.dert, durum: 'onay', not: [], yeni: true }); return { toast: L(`${k.ad}, ${vakit(bos.saat)} randevusuna yazıldı`, `${k.ad} now has the ${vakit(bos.saat)} slot`) }; }
  },

  panel: {
    name: ['Klinik randevuları', 'Clinic appointments'], hint: ['Nilüfer ve Mudanya aynı listede. Cumartesi yalnız Nilüfer açık.', 'Nilüfer and Mudanya in one list. Only Nilüfer opens on Saturdays.'],
    tabs: [['yarin', ['Randevular', 'Visits'], s => s.randevu.filter(r => r.durum === 'bekliyor').length], ['liste', ['Bekleme listesi', 'Waiting list'], s => s.bekleyen.length], ['rapor', ['Raporlar', 'Reports']]],
    view: {
      yarin: s => {
        const l = s.randevu.filter(r => s.kimin === 'hepsi' || r.hekim === s.kimin).sort((a, b) => a.gun - b.gun || a.saat.localeCompare(b.saat));
        return `<div class="p-bas"><div><h1>${day(ILK, { weekday: 'long', day: 'numeric', month: 'long' })}</h1><p>${s.gonderildi ? L('Hatırlatma mesajları gitti, cevaplar geldi', 'Reminders sent, replies are in') : L('Hatırlatma mesajları henüz gitmedi', 'Reminders haven’t gone out yet')}</p></div>${btn('gonder', '', s.gonderildi ? L('Mesajlar gönderildi', 'Messages sent') : L('Hatırlatma mesajlarını gönder', 'Send reminders'), 'p-dugme ana', s.gonderildi ? 'disabled' : '')}</div>
        <div class="du-kimin">${[['hepsi', L('Hepsi', 'Everyone')], ...HEKIM.map(h => [h.id, hAd(h)])].map(([id, ad]) => btn('kimin', id, ad, 'p-dugme', `aria-pressed="${s.kimin === id}"`)).join('')}</div>
        <div class="kutu"><ul class="liste">${l.map(r => `<li class="${r.yeni ? 'yeni-kart' : ''}"><b class="du-psaat">${vakit(r.saat)}${r.gun !== ILK ? `<small>${day(r.gun, { weekday: 'short', day: 'numeric' })}</small>` : ''}</b><div><b>${isim(r.ad)}</b>${r.not.map(n => { const x = NOT.find(y => y[0] === n); return `<em>${L(x[3], x[4])}</em>`; }).join('')}<small>${L(...dr(r.dert).sebep)} · ${hAd(hk(r.hekim))} · ${KLINIK[nerede(r.hekim, r.gun)].ad}</small></div>${r.durum === 'iptal' && s.bekleyen.length ? btn('doldur', 0, L('Bekleyen hastaya ver', 'Offer to waiting list'), 'p-dugme ana') : ''}${tag(L(DURUM[r.durum][0], DURUM[r.durum][1]), DURUM[r.durum][2])}</li>`).join('') || `<li class="bos">${L('Randevu yok', 'No visits')}</li>`}</ul></div>`;
      },
      liste: s => { const bos = s.randevu.find(r => r.durum === 'iptal'); return `<div class="p-bas"><div><h1>${L('Bekleme listesi', 'Waiting list')}</h1><p>${bos ? L(`${day(ILK, { weekday: 'long' })} ${vakit(bos.saat)} boş`, `${day(ILK, { weekday: 'long' })} ${vakit(bos.saat)} is free`) : L(`${s.bekleyen.length} kişi erken randevu bekliyor`, `${s.bekleyen.length} people waiting for an earlier visit`)}</p></div></div><div class="kutu"><ul class="liste">${s.bekleyen.map((k, i) => `<li><div><b>${isim(k.ad)}</b><small>${L(...dr(k.dert).sebep)} · ${L(...k.not)}</small></div>${btn('doldur', i, bos ? L(`${vakit(bos.saat)} randevusunu ver`, `Give the ${vakit(bos.saat)} slot`) : L('Boş saat yok', 'No free slot'), 'p-dugme ana', bos ? '' : 'disabled')}</li>`).join('') || `<li class="bos">${L('Liste boş', 'The list is empty')}</li>`}</ul></div>`; },
      rapor: s => `<div class="p-bas"><div><h1>${L('Bu ay', 'This month')}</h1><p>${L('İki kliniğin toplamı', 'Both clinics combined')}</p></div></div>${kpi([[L('Randevu', 'Visits'), num(612 + s.sonId - 7)], [L('İnternetten alınan', 'Booked online'), L('%57', '57%')], [L('Gelmeyen', 'No-shows'), L('%4', '4%'), L('geçen ay %13', '13% last month')], [L('Doldurulan boş saat', 'Free slots filled'), num(28), L('bekleme listesinden', 'from the waiting list')]])}<div class="p-izgara"><div class="s7">${bars(L('Haftalık gelmeyen hasta', 'No-shows per week'), [[L('1. hf', 'Wk 1'), 19], [L('2. hf', 'Wk 2'), 17], [L('3. hf', 'Wk 3'), 11], [L('4. hf', 'Wk 4'), 8], [L('5. hf', 'Wk 5'), 7], [L('6. hf', 'Wk 6'), 5]])}</div><div class="s5">${ranks(L('Neden geliyorlar?', 'Why they come'), [['kontrol', 231], ['agri', 118], ['tel', 97], ['cocuk', 74], ['dolgu', 41], ['kanama', 29], ['yirmilik', 22]].map(([id, n]) => [L(...dr(id).sebep), n]))}</div></div>`
    }
  },
  film: {
    sesler: ['tr', 'en', 'ru', 'ar'],
    title: ['Duru Diş: ilk muayene', 'Duru Diş: your first visit'], text: ['İlk kez gelecek hastalar için bilgilendirme videosu. Sitede duruyor, soran hastaya mesajla da gönderiliyor.', 'An information video for new patients. It sits on the website, and the front desk sends it to anyone who asks.'],
    muzik: 'Energizing',
    ses: ['İlk muayeneye gelirken kimliğiniz yeterli, varsa eski röntgenlerinizi de getirin. Muayene yarım saat kadar sürüyor. Tedavi planını yazılı veriyoruz, evde düşünebilirsiniz. Gecikecek olursanız bir arayın, yeter.', 'For your first visit, just bring your ID, and any old X-rays you have. The check-up takes about half an hour. You get the treatment plan in writing, so you can think it over at home. If you’re running late, just give us a call.'],
    post: ['İlk kez gelecek hastalarımızın en çok sorduklarını kısaca anlattık. Randevu için sitemize bakabilir ya da 0224 000 00 00’ı arayabilirsiniz. #durudiş', 'The questions new patients ask us most, answered. To book, see our website or call 0224 000 00 00. #durudis'],
    scenes: [{ text: ['İlk kez mi geliyorsunuz?', 'First time here?'], shot: ['Muayene odası', 'Exam room'] }, { text: ['Kimliğinizi getirmeniz yeterli', 'Just bring your ID'], shot: ['Görüşme', 'Talking it through'] }, { text: ['Eski röntgeniniz varsa getirin', 'And any old X-rays'], shot: ['Tedavi seçenekleri', 'Treatment options'] }, { text: ['Yarım saat kadar sürüyor', 'It takes about half an hour'], shot: ['Model üzerinde anlatım', 'Explaining on a model'] }, { text: ['Tedavi planını yazılı veriyoruz', 'You get the plan in writing'], shot: ['Muayene', 'The exam'] }, { text: ['Randevu sitemizden alınıyor', 'Book on our website'], small: ['Nilüfer ve Mudanya', 'Nilüfer and Mudanya'], cta: ['Randevu al', 'Book now'], shot: ['Randevu bilgisi', 'Booking details'] }]
  }
});
