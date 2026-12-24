// Esne: altı kişilik derslerle çalışan pilates ve yoga stüdyosu. Gelen, durumunu yazıp uygun dersi bulur, salondaki yerini seçer;
// hoca aynı dersin yoklamasını ve kişinin bıraktığı notu panelde görür.

const DERS = {
  reformer: { ad: ['Reformer pilates', 'Reformer Pilates'], dk: 50, foto: 'spor/ders-ilk', tr: 'Yaylı yatakta çalışıyoruz. Yayı hoca sana göre ayarlıyor, o yüzden ilk kez gelenle iki yıldır gelen aynı derste olabiliyor.', en: 'We work on a sprung bed. The trainer sets the springs for you, so a first-timer and someone two years in can share a class.' },
  mat: { ad: ['Mat pilates', 'Mat Pilates'], dk: 45, foto: 'spor/matlar', tr: 'Yerde, aletsiz. Kolay görünüyor ama ertesi gün karnını hissediyorsun.', en: 'On the floor, no machine. It looks easy, but you’ll feel your stomach the next day.' },
  yoga: { ad: ['Yoga', 'Yoga'], dk: 60, foto: 'spor/yoga', tr: 'Orta tempolu, biraz terletiyor. Son on dakika uzanıp dinleniyoruz, uyuyakalan oluyor.', en: 'Medium pace, and you will sweat a little. We lie down for the last ten minutes, and people do fall asleep.' },
  altmis: { ad: ['60 yaş üstü', 'Over-60s'], dk: 45, foto: 'spor/altmis', tr: 'Denge ve esneklik çalışıyoruz. Yere oturup kalkmak zorsa sandalyede yapıyorsun. Dersten sonra çay var.', en: 'Balance and flexibility. If getting down to the floor is hard, you do it on a chair. There’s tea afterwards.' },
  ozel: { ad: ['Birebir ders', 'One-to-one'], dk: 50, foto: 'spor/birebir', tr: 'Ameliyattan çıktıysan, fıtığın varsa ya da hamileysen önce doktoruna sor. Sonra Derya’yla birebir başlıyorsun.', en: 'If you’ve had surgery, have a slipped disc or are pregnant, ask your doctor first. Then you start one-to-one with Derya.' }
};
const HOCA = {
  derya: { ad: 'Derya', soyad: 'Akın', is: ['Reformer ve birebir', 'Reformer and one-to-one'], kim: ['Fizyoterapist. Stüdyoyu 2018’de açtı. Derste en çok “omuzlarını indir” diyor.', 'Physiotherapist. Opened the studio in 2018. Says “shoulders down” more than anything else.'] },
  emir: { ad: 'Emir', soyad: 'Tan', is: ['Mat, reformer ve 60 yaş üstü', 'Mat, reformer and over-60s'], kim: ['Voleybol oynuyordu, dizinden sakatlanınca pilatese başladı. Sabah insanı ama akşam derslerine de giriyor.', 'Played volleyball until a knee injury, then found Pilates. A morning person who teaches evenings too.'] },
  nehir: { ad: 'Nehir', soyad: 'Su', is: ['Yoga ve mat', 'Yoga and mat'], kim: ['Sesi çok yumuşak. Dersin sonunda uyuyanları uyandırmak da ona düşüyor.', 'Has a very soft voice, and the job of waking people up at the end.'] }
};
adlar(Object.values(HOCA), 'ad', 'soyad');
const PAKET = [['tek', 'Tek ders', 'Single class', 1, 650], ['sekiz', '8 ders', '8 classes', 8, 4400], ['on2', '12 ders', '12 classes', 12, 6000]];
const BIREBIR = 1400;
// [gün, saat, ders, hoca, dolu yerler]
const PROGRAM = [
  [0, '19.00', 'reformer', 'derya', [1, 2, 4, 5]], [0, '20.00', 'yoga', 'nehir', [1, 3, 6]],
  [1, '08.00', 'reformer', 'derya', [2, 3]], [1, '10.30', 'altmis', 'emir', [1, 2, 4]], [1, '12.30', 'mat', 'emir', [1, 2, 3, 5]], [1, '18.30', 'reformer', 'emir', [1, 2, 3, 4, 5, 6]], [1, '19.30', 'yoga', 'nehir', [2, 4]],
  [2, '09.00', 'mat', 'emir', [1]], [2, '18.00', 'reformer', 'derya', [1, 3, 4, 5, 6]], [2, '19.00', 'reformer', 'derya', [2, 5]],
  [3, '08.00', 'yoga', 'nehir', [4, 5]], [3, '10.30', 'altmis', 'emir', [1, 3, 5, 6]], [3, '12.30', 'reformer', 'emir', [1, 2, 6]], [3, '19.00', 'mat', 'emir', [1, 2, 3, 4]],
  [4, '10.00', 'reformer', 'derya', [3]], [4, '11.30', 'yoga', 'nehir', [1, 2, 3, 6]], [4, '17.00', 'reformer', 'emir', [2, 3, 4]],
  [5, '10.00', 'reformer', 'derya', [1, 2, 3, 4, 5]], [5, '11.00', 'mat', 'nehir', [2, 3]]
];
const UYELER = ['Aslı K.', 'Berk T.', 'Ceyda M.', 'Defne A.', 'Eren S.', 'Figen Y.'];
const UYENOT = { 'Figen Y.': ['Sağ dizi ameliyatlı', 'Had right knee surgery'], 'Eren S.': ['Boynu tutuluyor', 'Stiff neck'] };
const dr = d => DERS[d.tur];
const bosYer = d => 6 - Object.keys(d.yer).length;
const gecti = d => d.gun === 0 && d.saat <= yer.simdi();
// Rusçada gün adları küçük harfle yazılır; başlıkta büyük harfle başlasın.
const basHarf = x => x[0].toLocaleUpperCase(ORI_DIL.yerel) + x.slice(1);
const UZUN_GUN = { en: [1], ru: [0, 1] }; // o dilde kutuya sığmayan “bugün” ve “yarın” yerine günün kısaltması
const gunAd = (g, uzun) => (g === 0 ? L('Bugün', 'Today') : g === 1 ? L('Yarın', 'Tomorrow') : day(g, { weekday: uzun ? 'long' : 'short' }));
const sayi = n => L(`${n} ders`, `${n} ${n === 1 ? 'class' : 'classes'}`);
const yerYazi = n => L(`${n} yer var`, `${n} ${n === 1 ? 'spot' : 'spots'} left`);

// "Hangi ders bana göre?" cümlesindeki seçenekler
const CUMLE = {
  once: [['hic', 'hiç yapmadım', 'never done it'], ['az', 'birkaç kere denedim', 'tried it a few times'], ['cok', 'epey yaptım', 'done it for years']],
  durum: [['yok', 'Bir ağrım yok', 'Nothing hurts'], ['bel', 'Belim ağrıyor', 'My back hurts'], ['boyun', 'Boynum tutuluyor', 'My neck gets stiff'], ['altmis', '60 yaşın üstündeyim', 'I’m over 60'], ['hamile', 'Hamileyim', 'I’m pregnant'], ['fitik', 'Fıtığım var', 'I have a slipped disc'], ['protez', 'Protezim var', 'I have a prosthetic leg']],
  vakit: [['sabah', 'Sabahları', 'in the mornings'], ['ogle', 'Öğle arası', 'at lunchtime'], ['aksam', 'Akşamları', 'in the evenings']]
};
const uygun = { sabah: t => t < '12.00', ogle: t => t >= '12.00' && t < '14.00', aksam: t => t >= '17.00' };
function oneri({ once, durum }) {
  if (durum === 'hamile') return ['ozel', 'Doktorun izin verdiyse Derya’yla birebir başlıyorsun. Hareketleri kaçıncı ayda olduğuna göre değiştiriyor.', 'If your doctor says yes, you start one-to-one with Derya, who changes the moves to suit how far along you are.'];
  if (durum === 'fitik') return ['ozel', 'Önce doktorunun onayını al. Derya’yla birebir birkaç ders yapıyoruz, grup dersine ondan sonra geçiyorsun.', 'Get your doctor’s OK first. We do a few one-to-ones with Derya, then you move on to a group class.'];
  if (durum === 'protez') return ['ozel', 'Derya’yla birebir başla. Onur da öyle başladı, iki yıldır salı sabahları geliyor.', 'Start one-to-one with Derya. That’s how Onur began, and it’s been Tuesday mornings for two years now.'];
  if (durum === 'altmis') return ['altmis', 'Emir’in dersi. Yere oturup kalkmak zorsa sandalyede yapıyorsun, yarısını atlasan da olur.', 'Emir’s class. If the floor is hard work you use a chair, and it’s fine to skip half of it.'];
  if (durum === 'bel') return ['reformer', 'Sırtın yatağa yaslı çalışıyorsun, belinden şikâyeti olana bunu öneriyoruz. Ağrı bacağına vuruyorsa önce doktora git.', 'Your back is supported by the bed, so this is what we suggest for a sore back. If the pain runs down your leg, see a doctor first.'];
  if (durum === 'boyun') return ['mat', 'Hocana derse girmeden söyle, başını kaldırdığın hareketleri atlarsınız. Omuzları gevşetmek boynuna da iyi geliyor.', 'Tell your trainer before class and you’ll skip the moves where you lift your head. Loosening your shoulders helps the neck too.'];
  if (once === 'az') return ['mat', 'Birkaç kere denediysen yerde çalışmaya hazırsın. Zor gelirse yarısını yap, kimse saymıyor.', 'If you’ve tried it a few times you’re ready for the floor. If it gets hard, do half. Nobody’s counting.'];
  if (once === 'cok') return ['yoga', 'Pilatesi biliyorsan bir de Nehir’in yogasını dene. Orta tempolu, terletiyor.', 'If you know your Pilates, try Nehir’s yoga for a change. Medium pace, and you’ll sweat.'];
  return ['reformer', 'Hiç yapmayan için en kolay başlangıç bu. Yatak seni destekliyor, hoca da yanında duruyor.', 'The easiest place to start. The bed supports you and the trainer stays close.'];
}
// Önerilen dersin istenen saatteki ilk boş hâli; o saatte yoksa en yakın boş ders
function bul(s, tur) {
  const l = s.ders.filter(d => d.tur === tur && bosYer(d) && !gecti(d) && !s.benim.some(b => b.ders === d.id));
  const tam = l.find(d => uygun[s.c.vakit](d.saat));
  return { d: tam || l[0], tam: !!tam };
}

ORI.basla({
  id: 'spor', brand: 'Esne', sector: ['Spor ve pilates stüdyosu', 'Fitness and Pilates studio'], sen: true,
  init: () => ({
    c: { once: 'hic', durum: 'yok', vakit: 'aksam' }, gun: 1, tur: 'hepsi', hak: 3, benim: [], sirada: [], ac: 3, sonNo: 100, ciro: 214600, hatir: {},
    ders: PROGRAM.map(([gun, saat, tur, hoca, dolu], id) => ({ id: id + 1, gun, saat, tur, hoca, sira: dolu.length === 6 ? 1 : 0, yer: Object.fromEntries(dolu.map((y, i) => { const ad = UYELER[(id + i) % 6]; return [y, { ad, geldi: false, not: UYENOT[ad] }]; })) })),
    uye: [['Aslı K.', 1, 3], ['Berk T.', 6, 21], ['Ceyda M.', 2, 5], ['Defne A.', 9, 34], ['Eren S.', 0, 2], ['Figen Y.', 4, 12]]
  }),

  yer: { tel: '0232 000 00 00', adres: ['1453. Sokak, Alsancak', '1453 Sokak, Alsancak'], harita: '1453. Sokak, Alsancak, Konak, İzmir', saat: Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map(g => [g, ['07.30', '21.30']])) },
  mesaj: {
    asil: ['es-program', ['Dersler', 'Classes']],
    merhaba: ['Selam, Esne’ye hoş geldin. Saatleri, fiyatları, aklına takılanı yaz. Derste oluyoruz, cevap bazen bir saat sürüyor.', 'Hi, welcome to Esne. Ask about times, prices, anything. We’re often in class, so a reply can take up to an hour.'],
    sorular: [['Yarın akşam yer var mı?', 'Any spots tomorrow evening?'], ['İlk ders gerçekten ücretsiz mi?', 'Is the first class really free?'], ['Belim ağrıyor, hangi derse geleyim?', 'My back hurts. Which class should I take?']],
    cevaplar: [['Yarın 19.30 yogada dört yer var. Yazayım mı?', 'Yoga at 19:30 tomorrow has four spots. Shall I add you?'], ['Evet, kart da istemiyoruz. Bir ders gel, bak.', 'Yes, and we don’t ask for a card. Come to one and see.'], ['Reformer’la başla. Derse girmeden hocana söyle, ona göre gösterir.', 'Start with reformer. Tell your trainer before class and they’ll adapt it.']],
    is: {
      ad: ['Derse yaz', 'Add to a class'], oldu: ['Derse yazıldı', 'Added to a class'],
      yap(s, y) { const d = s.ders.find(x => x.gun === 1 && bosYer(x)), n = [1, 2, 3, 4, 5, 6].find(i => !d.yer[i]); d.yer[n] = { ad: isim(y.ad), ilk: true, geldi: false, yeni: true }; s.ac = d.id; s.pgun = d.gun; return { toast: L(`${isim(y.ad)}, yarın ${d.saat} ${L(...dr(d).ad)} dersine yazıldı`, `${isim(y.ad)} added to ${L(...dr(d).ad)}, ${vakit(d.saat)} tomorrow`) }; }
    },
    gelen: () => [
      { no: 'e1', ad: 'Selin D.', saat: '09.48', m: [], form: [[['Telefon', 'Phone'], '0536 000 00 00'], [['Neden başlıyor', 'Why they’re starting'], ['İki yıl önce bıraktım, bütün gün oturuyorum. Sırtım tutuluyor.', 'I stopped two years ago and I sit all day. My back keeps seizing up.']], [['Ne zaman arayalım', 'When to call'], ['17.00’den sonra', 'After 17:00']]] },
      { no: 'e2', ad: 'Ceyda M.', saat: '09.32', m: [{ t: ['Bu akşam gelemiyorum, hakkım yanar mı?', 'I can’t make tonight. Do I lose the class?'], saat: '09.32' }] },
      { no: 'e3', ad: 'Berk T.', saat: '08.15', okundu: true, m: [{ t: ['Mavi matara sizde mi kaldı?', 'Did I leave my blue water bottle there?'], saat: '08.02' }, { b: 1, t: ['Girişte duruyor, akşam alırsın.', 'It’s at the desk. Pick it up tonight.'], saat: '08.15' }] }
    ]
  },
  geriara: {
    alan: [['ad', ['Adın', 'Your name'], 'Selin D.'], ['tel', ['Telefonun', 'Your phone'], '0532 000 00 00', 'tel', ['Telefon', 'Phone']], ['neden', ['Neden başlamak istiyorsun?', 'Why do you want to start?'], ['Bütün gün oturuyorum, sırtım tutuluyor.', 'I sit all day and my back gets stiff.'], 'uzun', ['Neden başlıyor', 'Why they’re starting']], ['zaman', ['Ne zaman arayalım?', 'When should we call?'], ['17.00’den sonra', 'After 17:00'], 'text', ['Ne zaman arayalım', 'When to call']]],
    dugme: ['Beni arayın', 'Call me'], acik: ['Ders aralarında arıyoruz, genelde bir saati bulmuyor.', 'We’ll call between classes, usually within the hour.'], kapali: ['Şu an kapalıyız. Sabah ilk dersten sonra, 09.00 gibi arıyoruz.', 'We’re closed right now. We’ll call around 09:00, after the first class.']
  },
  sorular: [
    [['Erkekler de geliyor mu?', 'Do men come too?'], ['Geliyor. Üyelerimizin dörtte biri erkek, Emir de her gün burada.', 'Yes. About a quarter of our members are men, and Emir is here every day.']],
    [['Kilo verir miyim?', 'Will I lose weight?'], ['Tek başına pilatesle zor. Güçlenir, daha dik durursun. Kilo için yediğine de bakman gerekiyor.', 'Not from Pilates alone. You’ll get stronger and stand taller. For weight, you also need to look at what you eat.']],
    [['Haftada kaç gün gelmeliyim?', 'How often should I come?'], ['İki gün yeterli. Haftada bir gelenler her seferinde biraz baştan başlıyor.', 'Twice a week is enough. If you come once a week, you start over a little each time.']],
    [['Geç kalırsam derse girebilir miyim?', 'Can I join if I’m late?'], ['On dakikaya kadar girersin. Daha geçse alamıyoruz, ısınmadan başlayan sakatlanıyor. O ders de hakkından düşüyor, baştan söyleyelim.', 'Up to ten minutes, yes. After that we can’t let you in, because people who skip the warm-up get hurt. The class still counts, so now you know.']],
    [['Regl dönemimde gelebilir miyim?', 'Can I come during my period?'], ['Gelebilirsin. Hocana söylersen ters duruşları atlarsınız.', 'You can. Tell your trainer and you’ll skip the upside-down moves.']],
    [['Derste fotoğraf çekiyor musunuz?', 'Do you take photos in class?'], ['Çekmiyoruz. Instagram’a bir şey koyacaksak önce soruyoruz.', 'No. If we want to post something on Instagram, we ask first.']]
  ],

  site: () => `
    ${yer.serit(go('es-ilk', L('İlk ders ücretsiz', 'First class is free')))}
    <header class="es-ust"><a href="#es-giris" data-go="es-giris" class="es-logo">esne</a>${menu([go('es-program', L('Ders programı', 'Timetable')), go('es-dersler', L('Dersler', 'Classes')), go('es-hoca', L('Hocalar', 'Trainers')), go('es-paket', L('Fiyatlar', 'Prices')), go('es-soru', L('Sorular', 'Questions'))], go('es-program', L('Yerini ayırt', 'Book a spot'), 'es-dugme'), `${yer.ara('es-tel')}<br>${L('Her gün 07.30–21.30', 'Every day 07:30–21:30')}`)}${yer.ara('es-tel')}${go('es-program', L('Yerini ayırt', 'Book a spot'), 'es-dugme')}${menuBtn()}</header>
    <main>
    <section class="es-giris" id="es-giris"><div class="es-gyazi"><h1>${words(L('Alsancak’ta\npilates\nve yoga', 'Pilates\nand yoga in\nAlsancak'))}</h1><p>${L('Altı kişilik dersler, üç hoca. Daha önce gelmediysen ilk dersin ücretsiz.', 'Classes of six, three trainers. If you haven’t been before, your first class is free.')}</p><div class="y-dugmeler">${go('es-hangi', L('Hangi derse geleyim?', 'Which class should I take?'), 'es-dugme')}${yer.yaz('es-dugme cizgi')}</div></div>
      <figure>${img('spor/derya-onur', L('Derya, reformer yatağında kürek çeken Onur’un arkasında duruyor', 'Derya standing behind Onur, who is rowing on the reformer'), '', true)}<figcaption>${L('Derya ve Onur, salı sabahı', 'Derya and Onur, Tuesday morning')}</figcaption></figure>${part('siradaki', 'div', 'es-siradaki')}</section>

    <section class="es-hangi" id="es-hangi">${part('hangi', 'div', 'kap')}</section>

    <section class="es-program kap" id="es-program">${part('program')}</section>

    <section class="es-dersler" id="es-dersler"><div class="kap"><h2 data-gel>${L('Dersler', 'Classes')}</h2><ul>${Object.entries(DERS).map(([id, d], i) => `<li data-gel style="--i:${i}" class="${id}"><figure>${id === 'reformer' ? loop('spor/ders') : id === 'yoga' ? loop('spor/acilis') : img(d.foto, L(...d.ad))}</figure><h3>${L(...d.ad)}</h3><p>${L(d.tr, d.en)}</p><p class="es-dk">${virgullu([`${d.dk} ${L('dakika', 'minutes')}`, id === 'ozel' ? L(`tek kişi, ${money(BIREBIR)}`, `just you, ${money(BIREBIR)}`) : L('en fazla 6 kişi', '6 people at most')])}</p>${id === 'ozel' ? yer.yaz('es-bag', L('Saatini konuşalım', 'Let’s find a time'), L('Selam, birebir ders için yazıyorum. ', 'Hi, I’m asking about one-to-ones. ')) : btn('turGit', id, L('Saatlerine bak', 'See times'), 'es-bag')}</li>`).join('')}</ul></div></section>

    <section class="es-ilk" id="es-ilk"><figure>${img('spor/nehir-sohbet', L('Nehir ders öncesi iki üyeyle konuşuyor', 'Nehir chatting with two members before class'))}</figure><div><h2 data-gel>${L('İlk dersine gelirken', 'Coming to your first class')}</h2><dl>${[[L('On dakika önce gel', 'Come ten minutes early'), L('Dolabını ve duşu gösteriyoruz, hocan bir ağrın var mı diye soruyor.', 'We’ll show you the lockers and showers, and your trainer will ask if anything hurts.')], [L('Kaymaz çorap giy', 'Wear grip socks'), L(`Yoksa girişte satıyoruz, ${money(150)}.`, `If you don’t have any, we sell them at the desk for ${money(150)}.`)], [L('Bol tişört giyme', 'Skip the baggy T-shirt'), L('Baş aşağı durunca yüzüne düşüyor.', 'It falls over your face when you’re upside down.')], [L('Tok karnına gelme', 'Don’t come on a full stomach'), L('Yemekle ders arasında iki saat olsun.', 'Leave two hours between food and class.')], [L('Telefonun dolapta kalsın', 'Leave your phone in the locker'), L('Acil bir telefon bekliyorsan girişe söyle, çağırıyoruz.', 'Expecting an urgent call? Tell the desk and we’ll come and get you.')]].map(([b, t]) => `<div data-gel><dt>${b}</dt><dd>${t}</dd></div>`).join('')}</dl><p class="es-kucuk">${L('Duş iki tane, akşam derslerinden sonra sıra oluyor.', 'There are only two showers, so expect a queue after evening classes.')}</p></div></section>

    <section class="es-hoca kap" id="es-hoca"><h2 data-gel>${L('Hocalar', 'Trainers')}</h2><ul>${Object.entries(HOCA).map(([id, h], i) => `<li data-gel style="--i:${i}"><figure>${img(`spor/${id}`, `${h.ad} ${h.soyad}`)}</figure><div><h3>${h.ad} ${h.soyad}</h3><p class="es-is">${L(...h.is)}</p><p>${L(...h.kim)}</p></div></li>`).join('')}</ul>
      <div class="es-not"><blockquote data-gel><h3>${L('“Yedinci yatağı koymuyorum”', '“I’m not adding a seventh bed”')}</h3><p>${L('Eski iş yerimde dersler on beş kişiydi. Arkadakinin belini göremiyordum, sayı sayıp geçiyordum. Burayı altı yatakla açtım. Salona yedincisi de sığar, soran da oluyor, ama koymuyorum.', 'At my old job, classes had fifteen people. I couldn’t see what the back row was doing, I just counted out loud. I opened this place with six beds. A seventh would fit, and people do ask, but I’m not adding it.')}</p><p>${L('Bir yerin ağrıyorsa derse girmeden söyle. Çekinip söylemeyen çok oluyor, biz fark edene kadar dersin yarısı geçiyor.', 'If something hurts, tell us before class. Lots of people are too shy to say, and by the time we notice, half the class is gone.')}</p><footer>${L('Derya Akın, stüdyonun sahibi', 'Derya Akın, owner of the studio')}</footer></blockquote><figure data-gel>${img('spor/derya-not', L('Derya bir üyenin ayağını tutup hareketi düzeltiyor', 'Derya holding a member’s foot and correcting the move'))}</figure></div></section>

    <section class="es-paket" id="es-paket"><div class="kap"><h2 data-gel>${L('Fiyatlar', 'Prices')}</h2>${part('paket')}<ul class="es-kural">${[L('Paketler 90 gün geçerli. Tatile çıkarsan iki haftaya kadar donduruyoruz.', 'Packs last 90 days. Going on holiday? We can freeze yours for up to two weeks.'), L('6 saat öncesine kadar iptal edersen hakkın geri geliyor, daha geç kalırsan yanıyor.', 'Cancel up to 6 hours before and you get the class back. After that it’s gone.'), L('Öğrenciye hafta içi 17.00’den önceki derslerde %20 indirim var. Kimliğini göster.', 'Students get 20% off weekday classes before 17:00. Bring your student card.'), L('Paketini başkası kullanamıyor, ama arkadaşın da ilk derse ücretsiz gelebilir.', 'Nobody else can use your pack, but your friend’s first class is free too.')].map(t => `<li>${t}</li>`).join('')}</ul></div></section>

    <section class="es-pano"><div class="kap"><h2 data-gel>${L('Girişteki panodan', 'From the noticeboard')}</h2><ul>${[
      ['kagit', L('Soldaki duşun suyu az akıyor. Usta cumartesi geliyor, kusura bakmayın.', 'The left shower is weak. The plumber is coming on Saturday, sorry.'), L('Derya', 'Derya')],
      ['sari', L('40. derste ayak parmaklarıma değdim!!!', 'Class no. 40 and I can touch my toes!!!'), isim('Ceyda')],
      ['foto', img('spor/uclu', L('Üç üye matlarına sarılmış gülüyor', 'Three members laughing, hugging their mats')), L('Salı 19.00 ekibi', 'The Tuesday 19:00 lot')],
      ['pembe', L('Park yeri ararken derse geç kalan bendim. Vapurla gelin, ciddiyim.', 'I’m the one who was late because of parking. Take the ferry, seriously.'), isim('Figen')],
      ['kagit', L('Avluya motosiklet koymayalım, bisikletlere yer kalmıyor.', 'No motorbikes in the courtyard please, the bikes don’t fit.'), L('Esne', 'Esne')],
      ['mavi', L('Mavi mataramı gören girişe bıraksın lütfen', 'If you find my blue water bottle, please leave it at the desk'), isim('Berk')],
      ['sari iki', L('Derya Hocam, masadan kalkarken artık “of” demiyorum', 'Derya, I don’t groan when I get up from my desk any more'), isim('Eren')]
    ].map(([c, t, k]) => `<li class="${c}">${c === 'foto' ? `<figure>${t}<figcaption>${k}</figcaption></figure>` : `<p>${t}</p><small>${k}</small>`}</li>`).join('')}</ul></div></section>

    <section class="es-soru kap" id="es-soru"><div><h2 data-gel>${L('Çok sorulanlar', 'Things people ask')}</h2>${img('spor/berk', L('Matını kolunun altına almış gülümseyen bir üye', 'A smiling member with a mat under one arm'))}</div>${part('sorular')}</section>

    ${yer.bolum({ id: 'es-iletisim', baslik: L('Kordon’un iki sokak arkasındayız', 'Two streets back from the waterfront'), yazi: L('1453. Sokak, Alsancak. Giriş dar, kapıdaki turuncu tabelayı ara.', '1453 Sokak, Alsancak. The entrance is narrow, look for the orange sign on the door.'), yollar: [[L('İ', 'T'), L('<b>İZBAN:</b> Alsancak durağından yürüyerek 8 dakika', '<b>Train:</b> eight minutes on foot from Alsancak İZBAN station')], [L('V', 'F'), L('<b>Vapur:</b> Alsancak iskelesinden 6 dakika', '<b>Ferry:</b> six minutes from Alsancak pier')], ['P', L('<b>Araba:</b> Otoparkımız yok, sokakta yer bulmak zor', '<b>Car:</b> we have no car park and street parking is hard')]], dugme: ['es-dugme', 'es-dugme cizgi'], form: [L('Önce bir konuşalım', 'Let’s talk first'), L('Numaranı bırak, hocalardan biri arasın.', 'Leave your number and one of the trainers will call you.')] })}
    </main>
    ${yer.alt(L('Alsancak’ta altı kişilik pilates ve yoga dersleri. 2018’den beri aynı adresteyiz.', 'Pilates and yoga classes of six in Alsancak. At the same address since 2018.'), [[L('İletişim', 'Contact'), [yer.ara(), yer.yaz(), yer.yol()]], [L('Stüdyo', 'Studio'), [go('es-program', L('Ders programı', 'Timetable')), go('es-paket', L('Fiyatlar', 'Prices')), go('es-ilk', L('İlk dersine gelirken', 'Your first class')), go('es-soru', L('Çok sorulanlar', 'Questions'))]], [L('Saatler', 'Hours'), [L('Her gün 07.30–21.30', 'Every day 07:30–21:30'), L('Bayramın ilk günü kapalı', 'Closed on the first day of Bayram')]]])}`,

  parts: {
    siradaki: s => {
      const d = s.ders.find(x => !gecti(x) && bosYer(x) && !s.benim.some(b => b.ders === x.id));
      return `<small>${L('Boş yeri olan ilk ders', 'Next class with a spot')}</small><p><b>${gunAd(d.gun)} ${vakit(d.saat)}</b>${virgullu([L(...dr(d).ad), HOCA[d.hoca].ad])}</p>${btn('dersAc', d.id, `${yerYazi(bosYer(d))}${icon('ok')}`)}`;
    },
    hangi: s => {
      const sec = id => { const x = CUMLE[id].find(o => o[0] === s.c[id]); return `<label class="es-sec"><span>${L(x[1], x[2]).replace(/\S+$/, '<i>$&</i>')}</span><select data-bind="cumle" data-arg="${id}" aria-label="${{ once: L('Daha önce yaptın mı?', 'Have you done it before?'), durum: L('Durumun', 'How you are'), vakit: L('Ne zaman gelebilirsin?', 'When can you come?') }[id]}">${CUMLE[id].map(o => `<option value="${o[0]}" ${o[0] === s.c[id] ? 'selected' : ''}>${L(o[1], o[2])}</option>`).join('')}</select></label>`; };
      const [tur, tr, en] = oneri(s.c), ders = DERS[tur], { d, tam } = tur === 'ozel' ? {} : bul(s, tur);
      return `<div class="es-cumle"><h2>${L('Hangi ders sana göre?', 'Which class is right for you?')}</h2><p>${L(`Daha önce ${sec('once')}. ${sec('durum')}. ${sec('vakit')} gelebilirim.`, `I’ve ${sec('once')}. ${sec('durum')}. I can come ${sec('vakit')}.`)}</p><small>${L('Altı çizili yerlere dokunup değiştir.', 'Tap the underlined parts to change them.')}</small></div>
        <article aria-live="polite">${img(ders.foto, L(...ders.ad))}<div><h3>${L(...ders.ad)}</h3><p>${L(tr, en)}</p>${tur === 'ozel'
          ? `<p class="es-ne">${s.c.vakit === 'aksam' ? L('Akşamları salon dolu, birebir yapamıyoruz. Hafta içi 17.00’ye kadar saatini konuşalım.', 'The studio is full in the evenings, so no one-to-ones then. Let’s find a weekday time before 17:00.') : L(`Hafta içi 17.00’ye kadar, saatini konuşup ayarlıyoruz. ${money(BIREBIR)}.`, `Weekdays until 17:00, at a time we agree together. ${money(BIREBIR)}.`)}</p>${yer.yaz('es-dugme koyu', L('Derya’ya yaz', 'Message Derya'), L('Selam, birebir ders için yazıyorum. ', 'Hi, I’m asking about one-to-ones. '))}`
          : d ? `<p class="es-ne">${tam ? '' : `${L('O saatte boş yer kalmadı, en yakını:', 'No spots left at that time. The nearest is:')} `}${virgullu([`<b>${gunAd(d.gun, true)} ${vakit(d.saat)}</b>`, HOCA[d.hoca].ad, yerYazi(bosYer(d))])}${s.c.once === 'hic' && !s.ilkBitti ? `. ${L('İlk dersin ücretsiz.', 'Your first class is free.')}` : '.'}</p>${btn('dersAc', d.id, L('Bu derse yazıl', 'Join this class'), 'es-dugme koyu')}`
          : `<p class="es-ne">${L('Bu hafta hepsi doldu, haftaya yine bak.', 'All full this week. Check again next week.')}</p>`}</div></article>`;
    },
    program: s => {
      const kart = d => {
        const n = bosYer(d), b = s.benim.some(x => x.ders === d.id), sira = s.sirada.includes(d.id), ad = `<strong>${vakit(d.saat)}</strong><b>${L(...dr(d).ad)}</b><small>${HOCA[d.hoca].ad}</small>`;
        if (gecti(d)) return `<li class="bitti"><div>${ad}<em>${L('Bitti', 'Finished')}</em></div></li>`;
        if (b) return `<li class="benim"><div>${ad}<em>${icon('onay')}${L('Yerin ayrıldı', 'You’re in')}</em></div></li>`;
        return `<li class="${n ? '' : 'dolu-ders'}">${btn(n ? 'dersAc' : 'sira', d.id, `${ad}<em>${n ? yerYazi(n) : sira ? L('Sıradasın', 'You’re on the list') : L('Dolu, sıraya gir', 'Full, join list')}</em>`)}</li>`;
      };
      const gunun = g => s.ders.filter(d => d.gun === g && (s.tur === 'hepsi' || d.tur === s.tur));
      return `<div class="es-pbas"><h2>${L('Bu haftanın dersleri', 'This week’s classes')}</h2><div class="es-filtre">${[['hepsi', L('Hepsi', 'All')], ...['reformer', 'mat', 'yoga', 'altmis'].map(t => [t, L(...DERS[t].ad)])].map(([id, n]) => btn('tur', id, n, '', `aria-pressed="${s.tur === id}"`)).join('')}</div></div>
      ${s.benim.length ? `<div class="es-benim">${s.benim.map(b => { const d = s.ders.find(x => x.id === b.ders); return `<p>${icon('onay')}<span><b>${virgullu([`${gunAd(d.gun, true)} ${vakit(d.saat)}`, L(...dr(d).ad)])}</b> ${L(`${b.yer} numaralı yer senin`, `spot ${b.yer} is yours`)}</span>${btn('iptal', b.ders, L('İptal et', 'Cancel'))}</p>`; }).join('')}</div>` : ''}
      <div class="es-gunler">${[0, 1, 2, 3, 4, 5].map(g => btn('gun', g, `${UZUN_GUN[ORI_DIL.kod]?.includes(g) ? day(g, { weekday: 'short' }) : gunAd(g)}<b>${day(g, { day: 'numeric' })}</b>`, '', `aria-pressed="${s.gun === g}"`)).join('')}</div>
      <div class="es-hafta">${[0, 1, 2, 3, 4, 5].map(g => `<section class="${s.gun === g ? 'secili' : ''}"><h3>${basHarf(gunAd(g, true))}<small>${day(g)}</small></h3><ul>${gunun(g).map(kart).join('') || `<li class="es-yok">${L('Ders yok', 'No classes')}</li>`}</ul></section>`).join('')}</div>`;
    },
    paket: s => `<div class="es-paketler"><article class="ilk"><h3>${L('İlk ders', 'First class')}</h3><p class="es-fiyat">${L('Ücretsiz', 'Free')}</p><p>${L('Kart istemiyoruz', 'No card needed')}</p>${go('es-hangi', L('Ders seç', 'Pick a class'), 'es-dugme')}</article>${PAKET.map(([id, tr, en, n, p]) => `<article><h3>${L(tr, en)}</h3><p class="es-fiyat">${money(p)}</p><p>${n > 1 ? L(`Ders başı ${money(p / n)}`, `${money(p / n)} per class`) : L('Arada bir gelen için', 'If you only drop in')}</p>${btn('paketAl', id, L('Satın al', 'Buy'), 'es-dugme')}</article>`).join('')}</div>`
  },

  layers: {
    yer: s => {
      const l = s.layer, d = s.ders.find(x => x.id === l.id), mat = d.tur !== 'reformer', h = HOCA[d.hoca], bas = virgullu([`${gunAd(d.gun, true)} ${vakit(d.saat)}`, L(...dr(d).ad)]);
      if (l.ok) return { type: 'pencere es-pencere', label: L('Yerin ayrıldı', 'You’re booked'), html: `<div class="es-tamam">${img(`spor/${d.hoca}`, h.ad)}<div><h2>${L('Yerin ayrıldı', 'You’re booked')}</h2><p><b>${bas}</b><br>${L(`${l.ok} numaralı yer, hocan ${h.ad}`, `Spot ${l.ok}, with ${h.ad}`)}</p><p>${L('On dakika önce gel, kaymaz çorabını unutma. İki saat önce mesaj atıyoruz.', 'Come ten minutes early and bring grip socks. We’ll text you two hours before.')}</p>${btn('close', '', L('Tamam', 'Done'), 'es-dugme')}</div></div>` };
      const ilk = l.nasil === 'ilk';
      return { type: 'pencere es-pencere', label: L('Yerini seç', 'Choose your spot'), html: `<div class="es-yersec"><h2>${L('Yerini seç', 'Choose your spot')}</h2><p>${bas}</p>
        <div class="es-salon ${mat ? 'mat' : ''}"><span class="es-hocayer">${h.ad}</span>${[1, 2, 3, 4, 5, 6].map(y => btn('yer', y, `<i></i><b>${y}</b>`, '', `aria-pressed="${l.yer === y}" aria-label="${L(`${y} numaralı yer`, `Spot ${y}`)}${d.yer[y] ? L(', dolu', ', taken') : ''}" ${d.yer[y] ? 'disabled' : ''}`)).join('')}<small>${L('Pencere tarafı', 'Window side')}</small></div>
        <div class="es-bilgi"><label>${L('Adın', 'Your name')}<input data-bind="ad" maxlength="40" autocomplete="off" value="${esc(l.ad || '')}" placeholder="${L('Nur A.', 'Emma W.')}"></label><label>${L('Bir ağrın varsa yaz', 'Anything that hurts?')}<input data-bind="not" maxlength="60" autocomplete="off" value="${esc(l.not || '')}" placeholder="${L('Sol omzum ağrıyor', 'My left shoulder is sore')}"></label></div>
        <div class="es-nasil">${s.ilkBitti ? '' : btn('nasil', 'ilk', L('İlk dersim, ücretsiz', 'My first class, free'), '', `aria-pressed="${ilk}"`)}${btn('nasil', 'paket', s.hak ? L(`Paketimden düş, ${s.hak} dersim var`, `Use my pack, ${s.hak} left`) : L(`Tek ders al, ${money(650)}`, `Single class, ${money(650)}`), '', `aria-pressed="${!ilk}"`)}</div>
        ${btn('ayir', '', l.yer ? L('Yerimi ayırt', 'Book my spot') : L('Önce bir yer seç', 'Choose a spot first'), 'es-dugme', l.yer ? '' : 'disabled')}</div>` };
    }
  },

  act: {
    cumle(s, v, n) { s.c[n.dataset.arg] = v; },
    gun(s, g) { s.gun = +g; }, tur(s, t) { s.tur = t; }, yer(s, y) { s.layer.yer = +y; }, nasil(s, n) { s.layer.nasil = n; }, ad(s, v) { s.layer.ad = v; }, not(s, v) { s.layer.not = v; },
    turGit(s, t) { s.tur = t; s.gun = s.ders.find(d => d.gun >= 1 && d.tur === t && bosYer(d)).gun; document.getElementById('es-program').scrollIntoView(); },
    dersAc(s, id) { s.layer = { name: 'yer', id: +id, nasil: s.ilkBitti ? 'paket' : 'ilk' }; },
    sira(s, id) { const d = s.ders.find(x => x.id === +id), i = s.sirada.indexOf(d.id); if (i < 0) { s.sirada.push(d.id); d.sira++; return { toast: L('Sıraya girdin, yer açılırsa mesaj atıyoruz', 'You’re on the list. We’ll text you if a spot opens') }; } s.sirada.splice(i, 1); d.sira--; },
    ayir(s) {
      const l = s.layer, d = s.ders.find(x => x.id === l.id), y = l.yer, ilk = l.nasil === 'ilk';
      d.yer[y] = { ad: l.ad?.trim() || L('Nur A.', 'Emma W.'), not: l.not?.trim() ? [l.not.trim(), l.not.trim()] : null, ilk, geldi: false, yeni: true };
      if (ilk) s.ilkBitti = true; else if (s.hak) s.hak--; else s.ciro += 650;
      s.benim.push({ ders: d.id, yer: y, ilk }); s.gun = d.gun; s.ac = d.id; s.pgun = d.gun; s.layer = { name: 'yer', id: d.id, ok: y };
      return { toast: L('Yerin ayrıldı', 'Your spot is booked'), panel: true };
    },
    iptal(s, id) { const i = s.benim.findIndex(b => b.ders === +id), b = s.benim.splice(i, 1)[0]; delete s.ders.find(d => d.id === b.ders).yer[b.yer]; if (b.ilk) s.ilkBitti = false; else s.hak++; return { toast: L('İptal edildi, ders hakkın duruyor', 'Cancelled, you still have the class') }; },
    paketAl(s, id) { const p = PAKET.find(x => x[0] === id); s.hak += p[3]; s.ciro += p[4]; return { toast: L(`${p[3]} ders eklendi (örnek satış)`, `${sayi(p[3])} added (sample purchase)`) }; },
    pgun(s, g) { s.pgun = +g; s.ac = s.ders.find(d => d.gun === +g).id; }, ac(s, id) { s.ac = +id; },
    geldi(s, y) { const k = s.ders.find(d => d.id === s.ac).yer[y]; k.geldi = !k.geldi; k.yeni = false; },
    hocaDegis(s, id) { const d = s.ders.find(x => x.id === +id), l = Object.keys(HOCA), n = 6 - bosYer(d); d.hoca = l[(l.indexOf(d.hoca) + 1) % 3]; return { toast: L(`Dersi ${HOCA[d.hoca].ad} veriyor, ${n} kişiye mesaj gitti`, `${HOCA[d.hoca].ad} is teaching now, ${n} people were told`) }; },
    hatirlat(s, i) { s.hatir[i] = true; return { toast: L(`${s.uye[i][0]} için mesaj gönderildi`, `Message sent to ${s.uye[i][0]}`) }; }
  },

  panel: {
    name: ['Stüdyo programı', 'Studio timetable'], hint: ['Derse yazılanın ağrısı ve notu adının altında yazar.', 'Notes about aches and injuries show under each name.'],
    tabs: [['ders', ['Dersler', 'Classes'], s => s.ders.filter(d => d.gun === 0).length], ['uye', ['Üyeler', 'Members'], s => s.uye.filter((u, i) => u[1] < 3 && !s.hatir[i]).length], ['gelir', ['Gelir', 'Income']]],
    view: {
      ders: s => { const g = s.pgun ?? 1, l = s.ders.filter(d => d.gun === g), d = s.ders.find(x => x.id === s.ac && x.gun === g) || l[0], dolu = l.reduce((t, x) => t + 6 - bosYer(x), 0); return `<div class="p-bas"><div><h1>${virgullu([gunAd(g, true), day(g, { day: 'numeric', month: 'long' })])}</h1><p>${L(`${l.length} ders, ${dolu} kişi yazılı`, `${l.length} classes, ${dolu} people booked`)}</p></div><div class="es-pgun">${[0, 1, 2, 3, 4, 5].map(x => btn('pgun', x, day(x, { weekday: 'short' }), 'p-dugme', `aria-pressed="${g === x}"`)).join('')}</div></div>
        <div class="p-izgara"><div class="kutu s5"><ul class="es-pders">${l.map(x => `<li>${btn('ac', x.id, `<b>${vakit(x.saat)}</b><span>${L(...dr(x).ad)}<small>${HOCA[x.hoca].ad}</small></span><em>${6 - bosYer(x)}/6</em><i style="width:${(6 - bosYer(x)) / 6 * 100}%"></i>`, '', `aria-pressed="${x === d}"`)}</li>`).join('')}</ul></div>
        <div class="kutu s7"><div class="es-pbaslik"><h2>${vakit(d.saat)} ${virgullu([L(...dr(d).ad), HOCA[d.hoca].ad])}</h2>${btn('hocaDegis', d.id, L('Hocayı değiştir', 'Change trainer'), 'p-dugme')}</div>${d.sira ? `<p class="es-psira">${L(`Sırada ${d.sira} kişi var, yer açılırsa mesaj gider.`, `${d.sira} on the waiting list. They get a text if a spot opens.`)}</p>` : ''}<ul class="liste">${[1, 2, 3, 4, 5, 6].map(y => { const k = d.yer[y]; return `<li class="${k?.yeni ? 'yeni-kart' : ''}"><b class="es-pyer">${y}</b><div>${k ? `<b>${isim(k.ad)}</b>${k.ilk ? `<em>${L('İlk dersi', 'First class')}</em>` : ''}${k.not ? `<small>${esc(L(...k.not))}</small>` : ''}` : `<span class="es-pbos">${L('Boş', 'Free')}</span>`}</div>${k ? btn('geldi', y, k.geldi ? L('Geldi', 'Here') : L('Geldi işaretle', 'Mark as here'), `p-dugme ${k.geldi ? 'ana' : ''}`, `aria-pressed="${k.geldi}"`) : ''}</li>`; }).join('')}</ul></div></div>`; },
      uye: s => `<div class="p-bas"><div><h1>${L('Üyeler', 'Members')}</h1><p>${L('Dersi azalanlar üstte', 'Running low first')}</p></div></div><div class="kutu"><ul class="liste">${s.uye.map((u, i) => [u, i]).sort((a, b) => a[0][1] - b[0][1]).map(([[ad, n, g], i]) => `<li><div><b>${isim(ad)}</b><small>${n ? L(`${n} dersi kaldı, ${g} gün içinde bitiyor`, `${sayi(n)} left, expires in ${g} days`) : L('Dersi bitti', 'No classes left')}</small></div>${n > 2 ? tag(L('Devam ediyor', 'Active'), 'iyi') : s.hatir[i] ? tag(L('Mesaj gönderildi', 'Message sent'), 'yeni') : `${tag(n ? L('Azaldı', 'Low') : L('Bitti', 'Finished'), n ? 'dikkat' : 'kotu')}${btn('hatirlat', i, L('Haber ver', 'Let them know'), 'p-dugme ana')}`}</li>`).join('')}</ul></div>`,
      gelir: s => `<div class="p-bas"><div><h1>${L('Bu ay', 'This month')}</h1></div></div>${kpi([[L('Gelir', 'Income'), money(s.ciro)], [L('Aktif üye', 'Active members'), 138], [L('Ortalama doluluk', 'Average occupancy'), L('%78', '78%'), L('geçen ay %71', '71% last month')]])}<div class="p-izgara"><div class="s7">${bars(L('Aylık gelir', 'Income per month'), [168000, 181500, 176200, 193800, 201400, s.ciro].map((v, i) => [month(i - 5), v]), money)}</div><div class="s5">${ranks(L('En dolu saatler', 'Busiest times'), [['19.00', 96], ['18.30', 92], ['08.00', 81], ['12.30', 68], ['10.00', 54]].map(([t, n]) => [vakit(t), n]), n => L(`%${n}`, `${n}%`))}</div></div>`
    }
  },
  film: {
    sesler: ['tr', 'en', 'ru', 'ar'],
    title: ['Esne Instagram reklamı', 'Esne Instagram ad'], text: ['Alsancak’ta oturanlara ve çalışanlara çıkıyor. Tıklayan ders programını açıyor.', 'Shown to people who live or work in Alsancak. Tapping it opens the timetable.'],
    muzik: 'Inspired',
    ses: ['Esne, Alsancak’ta küçük bir pilates stüdyosu. Dersler en fazla altı kişi, hoca herkesle tek tek ilgileniyor. Hiç yapmadıysan önce bir ders dene, ücretsiz. Seversen devam edersin, sevmezsen canın sağ olsun.', 'Esne is a small Pilates studio in Alsancak. Classes are six people at most, so the trainer has time for everyone. Never done it before? Try one class for free. If you like it, carry on. If not, no hard feelings.'],
    post: ['Yarın 12.30 dersinde iki yer var 🧡 Öğle arasına yetişiyor. Yer ayırtmak için link profilde. #esnestudyo #izmirpilates #alsancak', 'Two spots left in tomorrow’s 12:30 class 🧡 It fits in a lunch break. Book at the link in bio. #esnestudio #izmir'],
    scenes: [{ text: ['Alsancak’ta küçük bir stüdyo', 'A small studio in Alsancak'], shot: ['Stüdyo', 'The studio'] }, { text: ['Pilates ve yoga', 'Pilates and yoga'], shot: ['Yoga dersi', 'Yoga class'] }, { text: ['En fazla altı kişi', 'Six people at most'], shot: ['Reformer dersi', 'Reformer class'] }, { text: ['Hoca herkesle ilgileniyor', 'Time for everyone'], shot: ['Nefes', 'Breathing'] }, { text: ['Hiç yapmadıysan bir dene', 'Never done it? Try one'], shot: ['Esneme', 'Stretching'] }, { text: ['İlk ders ücretsiz', 'Your first class is free'], small: ['Boş saatler sitede', 'Free spots on the website'], cta: ['Yerini ayırt', 'Book a spot'], shot: ['Grup dersi', 'Group class'] }]
  }
});
