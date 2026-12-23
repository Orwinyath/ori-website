// Köprü Dil: Kadıköy'de İngilizce kursu. Ziyaretçi beş soruluk testle seviyesini görür, o seviyenin
// sınıflarından birinin deneme dersine yazılır; kurs aynı kişiyi aday listesinde bulur ve arar.

const SEVIYE = [['A1', 'Başlangıç', 'Beginner', 'Kendinizi tanıtır, basit sorular sorarsınız.', 'You introduce yourself and ask simple questions.'], ['A2', 'Temel', 'Elementary', 'Alışverişte, yolda, restoranda derdinizi anlatırsınız.', 'You get by in shops, on the road and in restaurants.'], ['B1', 'Orta', 'Intermediate', 'İşinizi anlatır, telefonla randevu alırsınız.', 'You can explain what you do and make an appointment by phone.'], ['B2', 'İyi', 'Upper intermediate', 'Toplantıda fikrinizi söyler, dizileri altyazısız izlersiniz.', 'You can say what you think in a meeting and watch shows without subtitles.']];
const SORU = [
  ['She ___ from Izmir.', ['is', 'are', 'be'], 0],
  ['We ___ to the cinema last night.', ['go', 'went', 'gone'], 1],
  ['I’ve lived here ___ 2019.', ['for', 'from', 'since'], 2],
  ['If I ___ more time, I’d learn Italian.', ['had', 'have', 'would have'], 0],
  ['By the time we arrived, the film ___.', ['started', 'has started', 'had started'], 2]
];
const HOCA = { ece: 'Ece', james: 'James', pelin: 'Pelin' };
const SINIF = [
  { id: 1, sv: 'A1', gun: ['Pazartesi, çarşamba', 'Mon and Wed'], saat: '19.00–21.30', bas: 6, hoca: 'ece', dolu: 6 }, { id: 2, sv: 'A1', gun: ['Cumartesi, pazar', 'Sat and Sun'], saat: '10.00–12.30', bas: 11, hoca: 'pelin', dolu: 8 },
  { id: 3, sv: 'A2', gun: ['Salı, perşembe', 'Tue and Thu'], saat: '19.00–21.30', bas: 7, hoca: 'pelin', dolu: 9 }, { id: 4, sv: 'A2', gun: ['Cumartesi, pazar', 'Sat and Sun'], saat: '13.30–16.00', bas: 11, hoca: 'ece', dolu: 4 },
  { id: 5, sv: 'B1', gun: ['Pazartesi, çarşamba', 'Mon and Wed'], saat: '19.00–21.30', bas: 13, hoca: 'james', dolu: 7 }, { id: 6, sv: 'B1', gun: ['Hafta içi her gün', 'Every weekday'], saat: '10.00–12.00', bas: 6, hoca: 'james', dolu: 5 },
  { id: 7, sv: 'B2', gun: ['Salı, perşembe', 'Tue and Thu'], saat: '19.00–21.30', bas: 14, hoca: 'james', dolu: 6 }, { id: 8, sv: 'B2', gun: ['Cumartesi', 'Saturday'], saat: '10.00–14.00', bas: 18, hoca: 'james', dolu: 3 }
];
// Açılış, dersin olduğu ilk güne denk gelir
const ILK = [1, 6, 2, 6, 1, 1, 2, 6];
SINIF.forEach((x, i) => { while (new Date(Date.now() + x.bas * 864e5).getDay() !== ILK[i]) x.bas++; });
const UCRET = 13800;
const snf = id => SINIF.find(x => x.id === +id);
const sv = k => SEVIYE.find(x => x[0] === k);
const HAL = [['Yeni', 'New'], ['Denemeye gelecek', 'Coming to a trial'], ['Kayıt oldu', 'Signed up']];

ORI.basla({
  id: 'kurs', brand: 'Köprü Dil', sector: ['Kurs merkezi', 'Course centre'],
  init: () => ({
    soru: -1, dogru: 0, cevap: null, seviye: '', bak: 'A2', oldu: null, sonNo: 20, ciro: 386400, sinif: 3, ek: {}, mesaj: false, uyari: {},
    aday: [{ id: 1, ad: 'Mert Ö.', sinif: 5, hal: 0, not: ['Testte 3 doğru, akşam grubu istiyor', '3 correct in the test, wants an evening group'] }, { id: 2, ad: 'Zeynep B.', sinif: 2, hal: 0, not: ['İnternetten yazdı', 'Wrote in online'] }, { id: 3, ad: 'Kaan D.', sinif: 3, hal: 1, not: ['Salı günkü derse gelecek', 'Coming on Tuesday'] }, { id: 4, ad: 'Hande S.', sinif: 4, hal: 2, not: ['Üç taksitle kaydoldu', 'Signed up, three instalments'] }],
    yok: { 'Ozan P.': true },
    odeme: [['Buse K.', 'B1', 4600, -4], ['Ozan P.', 'A2', 4600, -2], ['Irmak T.', 'A2', 4600, 3], ['Cenk A.', 'B2', 4600, 6]]
  }),

  site: () => `
    <header class="kp-ust"><a href="#kp-giris" data-go="kp-giris" class="kp-logo">Köprü<i>Dil</i></a>${menu([go('kp-test', L('Seviye testi', 'Level test')), go('kp-sinif', L('Kur takvimi', 'Course dates')), go('kp-ders', L('Dersler', 'Lessons')), go('kp-ucret', L('Ücretler', 'Fees'))], go('kp-sinif', L('Deneme dersi', 'Trial lesson'), 'kp-dugme'), `0216 000 00 00<br>${L('Moda, Kadıköy', 'Moda, Kadıköy')}`)}${go('kp-sinif', L('Deneme dersi', 'Trial lesson'), 'kp-dugme')}${menuBtn()}</header>
    <main>
    <section class="kp-giris" id="kp-giris"><div class="kp-soz"><h1>${words(L('Kadıköy’de İngilizce kursu', 'English courses in Kadıköy'))}</h1><p>${L('Moda’dayız. Sınıflar en fazla on kişi, akşam ve hafta sonu grupları var. İsterseniz önce bir derse ücretsiz girin.', 'We’re in Moda. Classes are ten people at most, with evening and weekend groups. You can sit in on a lesson for free first.')}</p></div><figure>${loop('kurs/acilis', 'dolu', true)}</figure><div class="kp-testkutu" id="kp-test">${part('test')}</div></section>

    <section class="kp-sinif kap" id="kp-sinif">${part('siniflar')}</section>

    <section class="kp-ders" id="kp-ders"><div class="kap"><h2 data-gel>${L('Dersler nasıl geçiyor?', 'What are the lessons like?')}</h2><div class="kp-uc">${[['kurs/ders', L('Gramer', 'Grammar'), L('Gramer de anlatıyoruz ama saatlerce tahtada kalmıyoruz. On dakika konu, sonra alıştırma.', 'We do teach grammar, but we don’t spend hours at the board. Ten minutes on the topic, then practice.')], ['v:kurs/sohbet', L('İkili konuşma', 'Talking in pairs'), L('Dersin yarısında ikişerli konuşuyorsunuz. Öğretmen aranızda dolaşıp yanlışları düzeltiyor.', 'For half the lesson you talk in pairs. The teacher walks around and corrects mistakes.')], ['kurs/ogretmen1', L('Cuma kahvesi', 'Friday coffee'), L('Cuma 18.00’de Moda’da bir kafede oturup İngilizce konuşuyoruz. İsteyen geliyor, zorunlu değil.', 'On Fridays at 18:00 we sit in a café in Moda and speak English. Come if you feel like it.')]].map(([f, h, t], i) => `<article data-gel style="--i:${i}"><figure>${f.startsWith('v:') ? loop(f.slice(2)) : img(f, h)}</figure><h3>${h}</h3><p>${t}</p></article>`).join('')}</div></div></section>

    <section class="kp-yol kap"><h2 data-gel>${L('Kurlar', 'Levels')}</h2><ol>${SEVIYE.map(([k, tr, en, a, b], i) => `<li data-gel style="--i:${i}"><b>${k}</b><div><h3>${L(tr, en)}</h3><p>${L(a, b)}</p></div></li>`).join('')}</ol><p>${L('Her kur 70 saat. Haftada beş saatle üç buçuk ay kadar sürüyor.', 'Each level is 70 hours. At five hours a week, it takes about three and a half months.')}</p></section>

    <section class="kp-ucret" id="kp-ucret"><figure>${img('kurs/konusma', L('Tahtada yazan, gülümseyen öğretmen', 'Smiling teacher writing on the board'))}</figure><div><h2 data-gel>${L(`Kur ücreti ${money(UCRET)}`, `${money(UCRET)} per level`)}</h2><p>${L(`Peşin ödeyebilir ya da üç taksit yaptırabilirsiniz, taksidi ${money(UCRET / 3)}. Vade farkı yok.`, `Pay it all at once or in three instalments of ${money(UCRET / 3)}. There’s no extra charge.`)}</p><ul>${[['Kitap ücrete dahil', 'The book is included'], ['Kaçırdığınız dersi başka grupta telafi edebilirsiniz', 'If you miss a lesson, join another group for it'], ['İlk hafta vazgeçerseniz parayı iade ediyoruz', 'If you change your mind in the first week, we refund you'], ['Kur sonunda sınav yapıp katılım belgesi veriyoruz', 'There’s an exam at the end, and you get a certificate of attendance']].map(x => `<li>${icon('onay')}${L(...x)}</li>`).join('')}</ul>${go('kp-sinif', L('Kur takvimine bak', 'See course dates'), 'kp-dugme')}</div></section>

    <section class="kp-yorum kap"><h2 data-gel>${L('Öğrenci yorumları', 'What students say')}</h2><ul>${[['Buse K.', L('Muhasebeci, B1', 'Accountant, B1'), L('Üç yıl uygulamalardan çalıştım, ağzımı açamıyordum. Hâlâ hata yapıyorum ama yurt dışından arayınca artık telefonu açıyorum.', 'I used apps for three years and couldn’t say a word. I still make mistakes, but now I pick up when someone calls from abroad.')], ['Cenk A.', L('Barista, B2', 'Barista, B2'), L('Vardiya yüzünden ders kaçırınca cumartesi grubuna giriyorum, sorun olmuyor.', 'When I miss a lesson because of a shift I go to the Saturday group instead. It’s never been a problem.')], ['Irmak T.', L('Öğretmen, A2', 'Teacher, A2'), L('On kişi olunca sıra sürekli bana geliyor, kaçış yok. İlk haftalar utanıyordum, alıştım.', 'With ten people my turn keeps coming and there’s nowhere to hide. I was shy for the first few weeks, then I got used to it.')]].map(([n, i, t], k) => `<li data-gel style="--i:${k}"><p>${t}</p><b>${n}</b> ${i}</li>`).join('')}</ul></section>
    <section class="kp-son"><h2 data-gel>${L('Önce bir derse girin, sonra karar verin', 'Sit in on a lesson first, then decide')}</h2>${go('kp-sinif', L('Deneme dersine yazıl', 'Book a trial lesson'), 'kp-dugme')}</section>
    </main>
    <footer class="kp-alt"><div class="kap"><span class="kp-logo">Köprü<i>Dil</i></span><span>Moda, Kadıköy</span><span>0216 000 00 00</span><span>${L('Her gün 09.30–21.30', 'Every day 09:30–21:30')}</span></div></footer>`,

  parts: {
    test: s => {
      if (s.seviye) { const x = sv(s.seviye); return `<div class="kp-sonuc"><p>${L('Seviyeniz', 'Your level')}</p><strong>${x[0]}</strong><h2>${L(x[1], x[2])}</h2><p>${L(`5 sorudan ${s.dogru} doğru. ${x[3]}`, `${s.dogru} out of 5 correct. ${x[4]}`)}</p>${go('kp-sinif', L(`${x[0]} gruplarını göster`, `Show ${x[0]} groups`), 'kp-dugme')}${btn('testBasla', '', L('Testi yeniden çöz', 'Take the test again'), 'kp-bag')}</div>`; }
      if (s.soru < 0) return `<div><h2>${L('Ücretsiz seviye testi', 'Free level test')}</h2><p>${L('Beş kısa soru, bir dakika sürüyor. Hangi kurdan başlayacağınız aşağı yukarı belli oluyor.', 'Five short questions, about a minute. It gives you a rough idea of where to start.')}</p>${btn('testBasla', '', L('Teste başla', 'Start the test'), 'kp-dugme')}</div>`;
      const [q, o, d] = SORU[s.soru];
      return `<div><div class="kp-ilerle" aria-label="${s.soru + 1} / 5">${SORU.map((_, i) => `<i class="${i <= s.soru ? 'dolan' : ''}"></i>`).join('')}</div><h2 lang="en" class="kp-soru">${q.replace('___', `<u>${s.cevap === null ? '&nbsp;' : o[d]}</u>`)}</h2><div class="kp-secenek" lang="en">${o.map((x, i) => btn('cevapla', i, x, s.cevap === null ? '' : i === d ? 'dogru' : i === s.cevap ? 'yanlis' : '', s.cevap === null ? '' : 'disabled')).join('')}</div>${s.cevap === null ? `<p class="kp-emin">${btn('cevapla', '-1', L('Bilmiyorum', 'I don’t know'), 'kp-bag')}</p>` : btn('sonraki', '', s.soru < 4 ? L('Sonraki soru', 'Next question') : L('Seviyemi göster', 'Show my level'), 'kp-dugme')}</div>`;
    },
    siniflar: s => `<div class="kp-sbas"><h2>${L('Açılacak gruplar', 'Groups starting soon')}</h2><div class="kp-sv" role="group" aria-label="${L('Seviye', 'Level')}">${SEVIYE.map(([k, tr, en]) => btn('bak', k, `<b>${k}</b>${L(tr, en)}`, '', `aria-pressed="${s.bak === k}"`)).join('')}</div></div>
      <ul class="kp-liste">${SINIF.filter(x => x.sv === s.bak).map(x => { const n = 10 - x.dolu - (s.ek[x.id] || 0), ben = s.oldu === x.id; return `<li><div><h3>${L(...x.gun)}</h3><p>${vakit(x.saat)}</p></div><dl><div><dt>${L('Başlangıç', 'Starts')}</dt><dd>${day(x.bas, { day: 'numeric', month: 'long' })}</dd></div><div><dt>${L('Öğretmen', 'Teacher')}</dt><dd>${HOCA[x.hoca]}</dd></div><div><dt>${L('Boş yer', 'Places left')}</dt><dd class="${n < 3 ? 'az' : ''}">${n}</dd></div></dl>${ben ? `<p class="kp-tamam">${icon('onay')}${L('Deneme dersine yazıldınız', 'You’re in for a trial lesson')}</p>` : btn('dene', x.id, L('Deneme dersine yazıl', 'Book a trial lesson'), 'kp-dugme')}</li>`; }).join('')}</ul>`
  },

  layers: {
    dene: s => {
      const x = snf(s.layer.id), nerede = `${L(...x.gun)}, ${vakit(x.saat)}`;
      if (s.layer.ok) return { type: 'pencere kp-pencere', label: L('Görüşmek üzere', 'See you soon'), html: `<div class="kp-form"><h2>${L('Görüşmek üzere!', 'See you soon!')}</h2><p>${L(`${day(x.bas, { weekday: 'long', day: 'numeric', month: 'long' })} günü sizi bekliyoruz. Bugün içinde arayıp yolu tarif edeceğiz.`, `We’ll see you on ${day(x.bas, { weekday: 'long', day: 'numeric', month: 'long' })}. We’ll call today with directions.`)}</p>${btn('close', '', L('Tamam', 'Done'), 'kp-dugme')}</div>` };
      return { type: 'pencere kp-pencere', label: L('Ücretsiz deneme dersi', 'Free trial lesson'), html: `<form class="kp-form" data-submit="yaz"><h2>${L('Ücretsiz deneme dersi', 'Free trial lesson')}</h2><p><b>${x.sv}</b> ${nerede}, ${HOCA[x.hoca]}</p><label>${L('Adınız', 'Your name')}<input name="ad" maxlength="40" autocomplete="off" placeholder="${L('Ad soyad', 'Full name')}"></label><label>${L('Telefonunuz', 'Your phone')}<input name="tel" maxlength="20" inputmode="tel" autocomplete="off" placeholder="05xx xxx xx xx"></label><button class="kp-dugme">${L('Yazıl', 'Sign up')}</button><small>${L('Örnek sitedir, bilgileriniz kaydedilmez.', 'Sample site, your details aren’t saved.')}</small></form>` };
    }
  },

  act: {
    testBasla(s) { s.soru = 0; s.dogru = 0; s.cevap = null; s.seviye = ''; }, cevapla(s, i) { s.cevap = +i; if (+i === SORU[s.soru][2]) s.dogru++; },
    sonraki(s) { s.cevap = null; if (s.soru < 4) { s.soru++; return; } s.seviye = s.dogru < 2 ? 'A1' : s.dogru < 3 ? 'A2' : s.dogru < 5 ? 'B1' : 'B2'; s.bak = s.seviye; },
    bak(s, k) { s.bak = k; }, dene(s, id) { s.layer = { name: 'dene', id: +id }; },
    yaz(s, v) {
      const id = s.layer.id;
      s.aday.unshift({ id: s.sonNo++, ad: v.ad.trim() || L('Aylin T.', 'Emma W.'), sinif: id, hal: 0, not: s.seviye ? [`Testte ${s.dogru} doğru, seviyesi ${s.seviye}`, `${s.dogru} correct in the test, level ${s.seviye}`] : ['Testi çözmeden yazıldı', 'Signed up without the test'], yeni: true });
      s.oldu = id; s.ek[id] = 1; s.layer = { name: 'dene', id, ok: true };
      return { toast: L('Deneme dersine yazıldınız', 'You’re in for a trial lesson'), panel: true };
    },
    ilerlet(s, id) { const a = s.aday.find(x => x.id === +id); a.yeni = false; a.hal++; if (a.hal === 2) { s.ciro += UCRET / 3; a.not = ['Üç taksitle kaydoldu', 'Signed up, three instalments']; return { toast: L(`${a.ad} kaydoldu, ilk taksit ${money(UCRET / 3)}`, `${a.ad} signed up, first instalment ${money(UCRET / 3)}`) }; } a.not = [`${day(snf(a.sinif).bas)} dersine gelecek`, `Coming on ${day(snf(a.sinif).bas)}`]; },
    yoklama(s, ad) { s.yok[ad] = !s.yok[ad]; s.mesaj = false; }, mesaj(s) { s.mesaj = true; return { toast: L('Gelmeyenlere telafi dersi mesajı gitti', 'Make-up lesson message sent to those absent') }; },
    uyar(s, i) { s.uyari[i] = true; return { toast: L(`${s.odeme[i][0]} için hatırlatma gönderildi`, `Reminder sent to ${s.odeme[i][0]}`) }; }
  },

  panel: {
    name: ['Kurs kayıtları', 'Enrolments'], hint: ['8 sınıf, 3 öğretmen, 58 öğrenci.', '8 classes, 3 teachers, 58 students.'],
    tabs: [['aday', ['Adaylar', 'New students'], s => s.aday.filter(a => a.hal === 0).length], ['yoklama', ['Yoklama', 'Attendance']], ['odeme', ['Taksitler', 'Instalments'], s => s.odeme.filter((o, i) => o[3] < 0 && !s.uyari[i]).length]],
    view: {
      aday: s => `<div class="p-bas"><div><h1>${L('Adaylar', 'New students')}</h1><p>${L('Siteden yazılanlar burada, önce yenileri arayın', 'People who signed up on the site. Call the new ones first')}</p></div></div><div class="kp-pano">${HAL.map((h, n) => `<section><h2>${L(...h)}<b>${s.aday.filter(a => a.hal === n).length}</b></h2>${s.aday.filter(a => a.hal === n).map(a => { const x = snf(a.sinif); return `<article class="${a.yeni ? 'yeni-kart' : ''}"><b>${esc(a.ad)}</b><span class="kp-psv">${x.sv}</span><p>${L(...x.gun)}, ${vakit(x.saat)}</p><p>${L(...a.not)}</p>${n < 2 ? btn('ilerlet', a.id, n ? L('Kaydını yap', 'Enrol') : L('Aradım, gelecek', 'Called, they’re coming'), 'p-dugme ana') : ''}</article>`; }).join('') || `<p class="bos">${L('Kimse yok', 'Nobody here')}</p>`}</section>`).join('')}</div>`,
      yoklama: s => { const l = ['Kübra L.', 'Ozan P.', 'Irmak T.', 'Emre V.', 'Tolga E.', 'Selen U.', 'Barış N.', 'Gizem Ç.', 'Yağız F.'], y = l.filter(a => s.yok[a]).length; return `<div class="p-bas"><div><h1>${L('A2, salı 19.00', 'A2, Tuesday 19:00')}</h1><p>${L(`${l.length} öğrenci, ${l.length - y} kişi geldi`, `${l.length} students, ${l.length - y} here`)}</p></div>${btn('mesaj', '', s.mesaj ? L('Mesaj gönderildi', 'Message sent') : L('Gelmeyenlere telafi mesajı gönder', 'Message those absent'), 'p-dugme ana', s.mesaj || !y ? 'disabled' : '')}</div><div class="kp-yoklama">${l.map(a => btn('yoklama', a, `<b>${a}</b>${s.yok[a] ? tag(L('Gelmedi', 'Absent'), 'kotu') : tag(L('Geldi', 'Here'), 'iyi')}`, s.yok[a] ? 'yok' : '', `aria-pressed="${!s.yok[a]}"`)).join('')}</div>`; },
      odeme: s => `<div class="p-bas"><div><h1>${L('Taksitler', 'Instalments')}</h1><p>${L('Günü geçenler üstte', 'Overdue first')}</p></div></div>${kpi([[L('Bu ay tahsil edilen', 'Collected this month'), money(s.ciro)], [L('Geciken', 'Overdue'), money(s.odeme.filter(o => o[3] < 0).reduce((t, o) => t + o[2], 0))], [L('Kuru bitirip devam eden', 'Moved on to the next level'), L('%74', '74%')]])}<div class="p-izgara"><div class="kutu s7"><ul class="liste">${s.odeme.map(([ad, k, t, g], i) => `<li><div><b>${ad}</b><small>${k}, ${money(t)}, ${g < 0 ? L(`${-g} gün gecikti`, `${-g} days late`) : L(`${day(g)} günü ödenecek`, `due ${day(g)}`)}</small></div>${g >= 0 ? tag(L('Günü gelmedi', 'Not due yet')) : s.uyari[i] ? tag(L('Hatırlatıldı', 'Reminded'), 'yeni') : btn('uyar', i, L('Hatırlat', 'Remind'), 'p-dugme ana')}</li>`).join('')}</ul></div><div class="s5">${ranks(L('Öğrenciler bizi nereden buldu?', 'How students found us'), [[L('Web sitesi ve seviye testi', 'Website and level test'), 46], ['Instagram', 28], [L('Arkadaş tavsiyesi', 'A friend'), 26]], n => L(`%${n}`, `${n}%`))}</div></div>`
    }
  },
  film: {
    title: ['Köprü Dil Instagram reklamı', 'Köprü Dil Instagram ad'], text: ['Kadıköy çevresinde oturanlara çıkıyor. Tıklayan seviye testine gidiyor.', 'Shown to people who live around Kadıköy. Tapping it opens the level test.'],
    muzik: 'Life of Riley',
    ses: ['“İngilizceyi anlıyorum ama konuşamıyorum.” En çok bunu duyuyoruz. Köprü Dil’de sınıflar on kişi, sıra mutlaka size geliyor. Akşam ve hafta sonu grupları var. Önce bir derse ücretsiz girebilirsiniz.', '“I understand English, but I can’t speak it.” We hear that one a lot. At Köprü, classes are ten people, so your turn always comes. There are evening and weekend groups. You can sit in on a lesson for free first.'],
    post: ['Yeni gruplar açılıyor 👋 A1 pazartesi, A2 salı akşamı başlıyor, ikisinde de az yer kaldı. Seviye testi profildeki linkte. #köprüdil #ingilizcekursu #kadıköy', 'New groups are starting 👋 A1 on Monday evening, A2 on Tuesday, only a few places left in both. Level test at the link in bio. #koprudil #learnenglish'],
    scenes: [{ text: ['“Anlıyorum ama konuşamıyorum”', '“I get it, but I can’t speak it”'], shot: ['Kütüphane', 'The library'] }, { text: ['En çok bunu duyuyoruz', 'We hear that a lot'], shot: ['Kahvede çalışma', 'Studying over coffee'] }, { text: ['Sınıflar on kişi', 'Classes of ten'], shot: ['Ders', 'The lesson'] }, { text: ['Sıra mutlaka size geliyor', 'Your turn always comes'], shot: ['Sınıf arkadaşları', 'Classmates'] }, { text: ['Akşam ve hafta sonu grupları', 'Evening and weekend groups'], shot: ['Cuma kahvesi', 'Friday coffee'] }, { text: ['Bir derse ücretsiz girin', 'Sit in on a lesson for free'], small: ['Moda, Kadıköy', 'Moda, Kadıköy'], cta: ['Seviye testi', 'Level test'], shot: ['Ders çıkışı', 'After class'] }]
  }
});
