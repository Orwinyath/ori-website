// Duru Diş: beş adımlı online randevu, hatırlatma ve bekleme listesi.
// Sağlık tanıtımında fiyat, öncesi/sonrası görseli ve hasta yorumu kullanılmaz; metinler bilgilendirme amaçlıdır.

const KLINIK = [['nilufer', 'Nilüfer', 'Bursa'], ['bostanli', 'Bostanlı', 'İzmir'], ['cayyolu', 'Çayyolu', 'Ankara']];
const HEKIM = [
  { id: 'arslan', ad: 'Dt. Elif Arslan', foto: 'klinik/hekim1', tr: 'Genel diş hekimliği', en: 'General dentistry', gun: ['Pazartesi–Cuma', 'Monday to Friday'], dil: ['Türkçe, İngilizce', 'Turkish, English'] },
  { id: 'soylu', ad: 'Uzm. Dt. Ada Soylu', foto: 'klinik/hekim2', tr: 'Ortodonti', en: 'Orthodontics', gun: ['Salı–Cumartesi', 'Tuesday to Saturday'], dil: ['Türkçe, Almanca', 'Turkish, German'] },
  { id: 'tuna', ad: 'Uzm. Dt. İpek Tuna', foto: 'klinik/hekim3', tr: 'Çocuk diş hekimliği', en: 'Paediatric dentistry', gun: ['Pazartesi–Perşembe', 'Monday to Thursday'], dil: ['Türkçe, İngilizce', 'Turkish, English'] }
];
const SEBEP = [
  { id: 'kontrol', tr: 'Kontrol ve temizlik', en: 'Check-up and cleaning', dk: 40, hekim: 'arslan' }, { id: 'agri', tr: 'Ağrı ya da hassasiyet', en: 'Pain or sensitivity', dk: 30, hekim: 'arslan' },
  { id: 'tel', tr: 'Diş teli, şeffaf plak', en: 'Braces, clear aligners', dk: 45, hekim: 'soylu' }, { id: 'cocuk', tr: 'Çocuk muayenesi', en: 'Child’s check-up', dk: 30, hekim: 'tuna' }
];
const TEDAVI = [
  ['klinik/firca', 'Kontrol ve diş taşı temizliği', 'Check-up and cleaning', 'Altı ayda bir yapılması önerilir. Yaklaşık 40 dakika sürer.', 'Recommended every six months. Takes about 40 minutes.', 'kontrol'],
  ['klinik/muayene', 'Dolgu ve kanal', 'Fillings and root canal', 'Çürük ve diş ağrısı için. Muayenede röntgen çekilir, uygun tedavi belirlenir.', 'For cavities and toothache. We take an X-ray and agree on the right treatment.', 'agri'],
  ['klinik/kahkaha', 'Diş teli ve şeffaf plak', 'Braces and clear aligners', 'Çocuk ve yetişkinler için. Hangisinin uygun olduğuna muayeneden sonra karar verilir.', 'For children and adults. The right option is decided after an exam.', 'tel'],
  ['klinik/cocuk', 'Çocuk diş hekimliği', 'Children’s dentistry', '0–12 yaş. İlk randevuda çocuğunuz hekimle ve muayenehaneyle tanışır.', 'Ages 0–12. On the first visit your child meets the dentist and sees the room.', 'cocuk']
];
const SAAT = ['09.00', '09.40', '10.20', '11.00', '13.30', '14.10', '14.50', '15.30', '16.10', '16.50'];
const hk = id => HEKIM.find(h => h.id === id);
const sb = id => SEBEP.find(x => x.id === id);
const doluMu = (s, hekim, gun, saat) => s.randevu.some(r => r.hekim === hekim && r.gun === gun && r.saat === saat && r.durum !== 'iptal');
const DURUM = { bekliyor: ['Yanıt bekleniyor', 'Awaiting reply', 'dikkat'], onay: ['Onayladı', 'Confirmed', 'iyi'], iptal: ['İptal etti', 'Cancelled', 'kotu'], yeni: ['İnternetten aldı', 'Booked online', 'yeni'] };

ORI.basla({
  id: 'klinik', brand: 'Duru Diş', sector: ['Klinik', 'Clinic'], filmAdi: ['Tanıtım videosu', 'Info video'],
  init: () => ({
    f: { klinik: 'nilufer', sebep: 'kontrol', hekim: 'arslan', gun: 1, saat: null }, adim: 0, gonderildi: false, soru: 0,
    randevu: [
      { id: 1, ad: 'Kerem Y.', hekim: 'arslan', sebep: 'kontrol', gun: 1, saat: '09.00', durum: 'bekliyor' }, { id: 2, ad: 'Naz E.', hekim: 'tuna', sebep: 'cocuk', gun: 1, saat: '09.40', durum: 'bekliyor' }, { id: 3, ad: 'Burak S.', hekim: 'soylu', sebep: 'tel', gun: 1, saat: '10.20', durum: 'bekliyor' },
      { id: 4, ad: 'Sevgi A.', hekim: 'arslan', sebep: 'agri', gun: 1, saat: '11.00', durum: 'bekliyor' }, { id: 5, ad: 'Emre K.', hekim: 'arslan', sebep: 'kontrol', gun: 1, saat: '14.10', durum: 'bekliyor' }, { id: 6, ad: 'Derya M.', hekim: 'soylu', sebep: 'tel', gun: 1, saat: '15.30', durum: 'bekliyor' }
    ],
    bekleyen: [{ ad: 'Hakan T.', sebep: 'agri', not: ['Öğleden sonra uygun', 'Free in the afternoon'] }, { ad: 'Ece B.', sebep: 'tel', not: ['Her saat uygun', 'Any time'] }, { ad: 'Rana Ç.', sebep: 'kontrol', not: ['Sabah tercih ediyor', 'Prefers mornings'] }], sonId: 7
  }),

  site: () => `
    <header class="du-ust"><a href="#du-giris" data-go="du-giris" class="du-logo"><i></i>duru</a>${menu([go('du-tedavi', L('Tedaviler', 'Treatments')), go('du-hekim', L('Hekimler', 'Dentists')), go('du-ilk', L('İlk randevu', 'First visit')), go('du-soru', L('Sorular', 'Questions'))], go('du-randevu', L('Randevu al', 'Book now'), 'du-dugme'), '0850 000 00 00')}<span class="du-tel">${icon('tel')}0850 000 00 00</span>${go('du-randevu', L('Randevu al', 'Book now'), 'du-dugme ufak')}${menuBtn()}</header>
    <main>
    <section class="du-giris" id="du-giris"><div class="du-foto">${loop('klinik/oda', 'dolu', true)}</div><div class="kap"><h1>${words(L('Diş randevunuzu online alın.', 'Book your dentist online.'))}</h1><p>${L('Bursa, İzmir ve Ankara’daki kliniklerimizde size uygun günü ve hekimi seçin.', 'Choose the day and dentist that suit you at our clinics in Bursa, İzmir and Ankara.')}</p></div></section>
    <section class="du-randevu kap" id="du-randevu" aria-label="${L('Online randevu', 'Online booking')}">${part('randevu')}</section>

    <section class="kap du-ilk" id="du-ilk"><h2 data-gel>${L('İlk muayenede neler olur?', 'What happens at your first visit?')}</h2><ol>${[['0', L('Kayıt', 'Check-in'), L('Kimliğinizi yanınızda getirmeniz yeterli. Varsa eski röntgenlerinizi de getirin.', 'Just bring your ID, and any old X-rays you have.')], ['5', L('Görüşme', 'Talk'), L('Hekiminize şikâyetinizi, kullandığınız ilaçları ve alerjilerinizi anlatırsınız.', 'You tell your dentist about your concern, medication and allergies.')], ['15', L('Muayene', 'Exam'), L('Ağız içi muayene yapılır, gerekiyorsa röntgen çekilir.', 'We examine your teeth and take an X-ray if needed.')], ['30', L('Tedavi planı', 'Treatment plan'), L('Tedavi seçeneklerini, süresini ve ücretini yazılı olarak alırsınız. Hemen karar vermeniz gerekmez.', 'You get the options, timing and cost in writing. There’s no need to decide on the spot.')]].map(([d, b, t], i) => `<li data-gel style="--i:${i}"><b>${d}′</b><h3>${b}</h3><p>${t}</p></li>`).join('')}</ol></section>

    <section class="du-tedavi" id="du-tedavi"><div class="kap"><h2 data-gel>${L('Tedavilerimiz', 'Our treatments')}</h2><ul>${TEDAVI.map(([f, tr, en, dtr, den, id], i) => `<li data-gel style="--i:${i % 2}"><figure>${img(f, L(tr, en))}</figure><div><h3>${L(tr, en)}</h3><p>${L(dtr, den)}</p>${btn('sebepten', id, `${L('Randevu al', 'Book now')}${icon('ok')}`, 'du-bag')}</div></li>`).join('')}</ul></div></section>

    <section class="du-anlat"><div class="du-anlatv">${loop('klinik/muayene', 'dolu')}</div><div class="kap"><div data-gel><h2>${L('Röntgeninizi hekiminizle birlikte inceleyin.', 'Go through your X-ray with your dentist.')}</h2><p>${L('Görüntüleriniz birkaç dakika içinde ekrana gelir. Hekiminiz hangi dişte ne olduğunu gösterir, sorularınızı yanıtlar.', 'Your images are on screen in a few minutes. Your dentist shows you what is going on and answers your questions.')}</p></div></div></section>

    <section class="kap du-hekim" id="du-hekim"><h2 data-gel>${L('Hekimlerimiz', 'Our dentists')}</h2><ul>${HEKIM.map((h, i) => `<li data-gel style="--i:${i}"><figure>${img(h.foto, h.ad)}</figure><h3>${h.ad}</h3><p>${L(h.tr, h.en)}</p><small>${L(...h.gun)}<br>${L(...h.dil)}</small>${btn('hekimden', h.id, `${L('Uygun saatleri gör', 'See available times')}${icon('ok')}`, 'du-bag')}</li>`).join('')}</ul></section>

    <section class="kap du-soru" id="du-soru"><h2 data-gel>${L('Sık sorulan sorular', 'Frequently asked questions')}</h2>${part('sorular')}</section>
    <section class="du-son"><div class="kap"><h2 data-gel>${L('Size en yakın klinikte randevu alın.', 'Book at your nearest clinic.')}</h2>${go('du-randevu', L('Randevu al', 'Book a visit'), 'du-dugme')}</div></section>
    </main>
    <footer class="du-alt"><div class="kap"><span class="du-logo"><i></i>duru</span><ul>${KLINIK.map(([, n, il]) => `<li><b>${n}</b>${il}</li>`).join('')}</ul><p>${L('Bu sitedeki bilgiler tanı ve tedavi yerine geçmez. Tanı için hekiminize başvurun.', 'The information on this site does not replace a diagnosis. Please see your dentist.')}</p></div></footer>`,

  parts: {
    randevu: s => {
      const f = s.f, bas = [L('Klinik', 'Clinic'), L('Randevu nedeni', 'Reason'), L('Hekim', 'Dentist'), L('Gün ve saat', 'Day and time'), L('İletişim', 'Your details')];
      if (s.adim === 5) return `<div class="du-kart tamam"><div><span class="du-onay">${icon('onay')}</span><h2>${L('Randevunuz alındı', 'You’re booked')}</h2><p>${hk(f.hekim).ad}, ${KLINIK.find(k => k[0] === f.klinik)[1]}<br><b>${day(f.gun, { weekday: 'long', day: 'numeric', month: 'long' })}, ${f.saat}</b></p><p>${L('Bir gün önce mesajla hatırlatacağız. Gelemeyecekseniz mesajdaki bağlantıdan iptal edebilirsiniz.', 'We’ll text you a reminder the day before. If you can’t come, you can cancel from the link in the message.')}</p></div><div class="du-eylem">${btn('bastan', '', L('Başka bir randevu al', 'Book another visit'), 'du-dugme')}</div></div>`;
      const adim = [
        () => `<div class="du-sec uc">${KLINIK.map(([id, n, il]) => btn('sec', `klinik:${id}`, `<b>${n}</b><small>${il}</small>`, '', `aria-pressed="${f.klinik === id}"`)).join('')}</div>`,
        () => `<div class="du-sec dort">${SEBEP.map(x => btn('sec', `sebep:${x.id}`, `<b>${L(x.tr, x.en)}</b><small>${L(`${x.dk} dakika`, `${x.dk} minutes`)}</small>`, '', `aria-pressed="${f.sebep === x.id}"`)).join('')}</div>`,
        () => `<div class="du-sec uc hekim">${HEKIM.map(h => btn('sec', `hekim:${h.id}`, `${img(h.foto)}<span><b>${h.ad}</b><small>${L(h.tr, h.en)}</small></span>`, '', `aria-pressed="${f.hekim === h.id}"`)).join('')}</div>`,
        () => `<div class="du-gun">${[1, 2, 3, 4, 5, 6, 7].map(g => btn('sec', `gun:${g}`, `<small>${day(g, { weekday: 'short' })}</small><b>${day(g, { day: 'numeric', month: 'short' })}</b>`, '', `aria-pressed="${f.gun === g}"`)).join('')}</div><div class="du-saat">${SAAT.map(t => btn('sec', `saat:${t}`, t, '', `aria-pressed="${f.saat === t}" ${doluMu(s, f.hekim, f.gun, t) ? 'disabled' : ''}`)).join('')}</div>`,
        () => `<form data-submit="kaydet" id="duForm" class="du-form"><label>${L('Ad soyad', 'Full name')}<input name="ad" maxlength="40" autocomplete="off" placeholder="${L('Adınız ve soyadınız', 'Your full name')}"></label><label>${L('Telefon', 'Phone')}<input name="tel" maxlength="20" inputmode="tel" autocomplete="off" placeholder="05xx xxx xx xx"></label><label class="du-kvkk"><input type="checkbox" required checked><span>${L('Aydınlatma metnini okudum. (Örnek sitedir, bilgileriniz kaydedilmez.)', 'I have read the privacy notice. (Sample site, your details aren’t saved.)')}</span></label></form>`
      ][s.adim]();
      return `<div class="du-kart"><ol>${bas.map((b, i) => `<li class="${i < s.adim ? 'bitti' : ''}" ${i === s.adim ? 'aria-current="step"' : ''}>${i < s.adim ? btn('adimGit', i, `<i>${icon('onay')}</i>${b}`) : `<i>${i + 1}</i>${b}`}</li>`).join('')}</ol><div class="du-adim">${adim}</div>
        <div class="du-kartalt"><p>${s.adim ? `${KLINIK.find(k => k[0] === f.klinik)[1]} · ${L(sb(f.sebep).tr, sb(f.sebep).en)}${s.adim > 2 ? ` · ${hk(f.hekim).ad}` : ''}${f.saat ? ` · ${day(f.gun)} ${f.saat}` : ''}` : L('Üyelik gerekmez.', 'No account needed.')}</p>${s.adim === 4 ? `<button class="du-dugme" form="duForm">${L('Randevuyu onayla', 'Confirm visit')}</button>` : btn('ileri', '', `${L('Devam', 'Continue')}${icon('ok')}`, 'du-dugme', s.adim === 3 && !f.saat ? 'disabled' : '')}</div></div>`;
    },
    sorular: s => `<ul>${[[L('Diş hekiminden çekiniyorum, ne yapabilirim?', 'I’m nervous about dentists. What can I do?'), L('Randevu alırken ya da telefonda bize söyleyin, hekiminize iletelim. İlk randevuda yalnızca görüşme de yapabilirsiniz.', 'Let us know when you book and we’ll tell your dentist. Your first visit can be just a conversation.')], [L('Randevumu nasıl iptal ederim ya da değiştiririm?', 'How do I cancel or change my visit?'), L('Hatırlatma mesajındaki bağlantıdan ya da 0850 000 00 00’ı arayarak ücretsiz değiştirebilirsiniz.', 'Use the link in your reminder or call 0850 000 00 00. There is no charge.')], [L('Çocuğumu ne zaman getirmeliyim?', 'When should I bring my child?'), L('Hekimler genellikle ilk dişle birlikte, en geç bir yaş civarında ilk ziyareti önerir.', 'Dentists usually suggest a first visit with the first tooth, by around age one.')], [L('Acil durumda ne yapmalıyım?', 'What should I do in an emergency?'), L('Mesai içinde arayın, aynı gün yer açmaya çalışırız. Durdurulamayan kanama ya da nefes güçlüğünde 112’yi arayın.', 'Call us in working hours and we’ll try to see you that day. For bleeding that won’t stop or trouble breathing, call 112.')]].map(([q, a], i) => `<li class="${s.soru === i ? 'acik' : ''}">${btn('soru', i, `${q}<i></i>`, '', `aria-expanded="${s.soru === i}"`)}<div><p>${a}</p></div></li>`).join('')}</ul>`
  },
  layers: {},

  act: {
    sec(s, a) { const [k, v] = a.split(':'); s.f[k] = k === 'gun' ? +v : v; if (k === 'sebep') s.f.hekim = sb(v).hekim; if (k !== 'saat') s.f.saat = null; },
    ileri(s) { s.adim++; }, adimGit(s, i) { s.adim = +i; }, bastan(s) { s.adim = 0; s.f.saat = null; }, soru(s, i) { s.soru = s.soru === +i ? -1 : +i; },
    sebepten(s, id) { s.f.sebep = id; s.f.hekim = sb(id).hekim; s.f.saat = null; s.adim = 3; document.getElementById('du-randevu').scrollIntoView(); },
    hekimden(s, id) { s.f.hekim = id; s.f.sebep = SEBEP.find(x => x.hekim === id).id; s.f.saat = null; s.adim = 3; document.getElementById('du-randevu').scrollIntoView(); },
    kaydet(s, v) { s.randevu.push({ id: s.sonId++, ad: v.ad.trim() || L('Zeynep A.', 'Emma W.'), hekim: s.f.hekim, sebep: s.f.sebep, gun: s.f.gun, saat: s.f.saat, durum: 'yeni', yeni: true }); s.adim = 5; return { toast: L('Randevunuz alındı', 'Your visit is booked'), panel: true }; },
    gonder(s) {
      s.gonderildi = true;
      s.randevu.forEach(r => { if (r.durum === 'bekliyor') r.durum = r.id === 5 ? 'iptal' : 'onay'; });
      return { toast: L('5 kişi onayladı, 1 kişi iptal etti', '5 confirmed, 1 cancelled') };
    },
    doldur(s, i) { const k = s.bekleyen.splice(+i, 1)[0], bos = s.randevu.find(r => r.durum === 'iptal'); Object.assign(bos, { ad: k.ad, sebep: k.sebep, durum: 'onay', yeni: true }); return { toast: L(`${k.ad} için ${bos.saat} randevusu oluşturuldu`, `${k.ad} is booked at ${bos.saat}`) }; }
  },

  panel: {
    name: ['Randevu yönetimi', 'Appointments'], hint: ['Nilüfer, Bostanlı, Çayyolu. Mesai 09.00–18.00.', 'Nilüfer, Bostanlı, Çayyolu. Open 09:00–18:00.'],
    tabs: [['yarin', ['Randevular', 'Visits'], s => s.randevu.filter(r => r.durum === 'bekliyor').length], ['liste', ['Bekleme listesi', 'Waiting list'], s => s.bekleyen.length], ['rapor', ['Raporlar', 'Reports']]],
    view: {
      yarin: s => `<div class="p-bas"><div><h1>${day(1, { weekday: 'long', day: 'numeric', month: 'long' })}</h1><p>${L('Tüm klinikler', 'All clinics')}</p></div>${btn('gonder', '', s.gonderildi ? L('Hatırlatmalar gönderildi', 'Reminders sent') : L('Hatırlatma mesajlarını gönder', 'Send reminders'), 'p-dugme ana', s.gonderildi ? 'disabled' : '')}</div>
        <div class="kutu"><ul class="liste">${[...s.randevu].sort((a, b) => a.gun - b.gun || a.saat.localeCompare(b.saat)).map(r => `<li class="${r.yeni ? 'yeni-kart' : ''}"><b class="du-psaat">${r.saat}${r.gun > 1 ? `<small>${day(r.gun)}</small>` : ''}</b><div><b>${esc(r.ad)}</b><small>${L(sb(r.sebep).tr, sb(r.sebep).en)} · ${hk(r.hekim).ad}</small></div>${r.durum === 'iptal' && s.bekleyen.length ? btn('doldur', 0, L('Bekleme listesinden ata', 'Assign from waiting list'), 'p-dugme ana') : ''}${tag(L(DURUM[r.durum][0], DURUM[r.durum][1]), DURUM[r.durum][2])}</li>`).join('')}</ul></div>`,
      liste: s => { const bos = s.randevu.find(r => r.durum === 'iptal'); return `<div class="p-bas"><div><h1>${L('Bekleme listesi', 'Waiting list')}</h1><p>${bos ? L(`Yarın saat ${bos.saat} boş`, `${bos.saat} tomorrow is free`) : L(`${s.bekleyen.length} kişi erken randevu bekliyor`, `${s.bekleyen.length} people waiting for an earlier visit`)}</p></div></div><div class="kutu"><ul class="liste">${s.bekleyen.map((k, i) => `<li><div><b>${k.ad}</b><small>${L(sb(k.sebep).tr, sb(k.sebep).en)} · ${L(...k.not)}</small></div>${btn('doldur', i, bos ? L(`${bos.saat} için ata`, `Assign to ${bos.saat}`) : L('Boş saat yok', 'No free slot'), 'p-dugme ana', bos ? '' : 'disabled')}</li>`).join('') || `<li class="bos">${L('Liste boş', 'The list is empty')}</li>`}</ul></div>`; },
      rapor: s => `<div class="p-bas"><div><h1>${L('Bu ay', 'This month')}</h1></div></div>${kpi([[L('Randevu', 'Visits'), num(612 + s.sonId - 7)], [L('Online alınan', 'Booked online'), L('%57', '57%')], [L('Gelmeyen', 'No-shows'), L('%4', '4%'), L('geçen ay %13', '13% last month')], [L('Doldurulan boş saat', 'Free slots filled'), num(28), L('bekleme listesinden', 'from the waiting list')]])}<div class="p-izgara"><div class="s7">${bars(L('Haftalık gelmeyen hasta', 'No-shows per week'), [[L('1. hf', 'Wk 1'), 19], [L('2. hf', 'Wk 2'), 17], [L('3. hf', 'Wk 3'), 11], [L('4. hf', 'Wk 4'), 8], [L('5. hf', 'Wk 5'), 7], [L('6. hf', 'Wk 6'), 5]])}</div><div class="s5">${ranks(L('Randevu nedeni', 'Reason for visit'), SEBEP.map((x, i) => [L(x.tr, x.en), [268, 141, 118, 85][i]]))}</div></div>`
    }
  },
  film: {
    title: ['Duru Diş: ilk muayene', 'Duru Diş: your first visit'], text: ['İlk muayenede neler olduğunu anlatan kısa bilgilendirme videosu. Klinik sitesinde ve sosyal medya hesaplarında yayınlanır.', 'An information video about what happens at a first visit. Shown on the clinic’s website and social media accounts.'],
    muzik: 'Energizing',
    ses: ['İlk muayenede hekiminiz önce sizi dinler. Röntgen görüntülerinizi birlikte inceler, tedavi seçeneklerini anlatır. Bursa, İzmir ve Ankara’daki kliniklerimiz için randevunuzu internetten alabilirsiniz.', 'At your first visit, your dentist listens to you first. You look at your X-rays together and go through the options. You can book online at our clinics in Bursa, Izmir and Ankara.'],
    post: ['İlk muayenede neler oluyor, 15 saniyede anlattık. Randevu ve bilgi için web sitemizi ziyaret edebilirsiniz. #durudis', 'What happens at a first visit, in 15 seconds. For information and booking, visit our website. #durudis'],
    scenes: [{ text: ['İlk muayenede neler olur?', 'What happens at a first visit?'], shot: ['Muayene odası', 'Exam room'] }, { text: ['Hekiminiz sizi dinler', 'Your dentist listens'], shot: ['Görüşme', 'Talking it through'] }, { text: ['Seçenekleri anlatır', 'Explains your options'], shot: ['Tedavi seçenekleri', 'Treatment options'] }, { text: ['Sorularınızı yanıtlar', 'Answers your questions'], shot: ['Model üzerinde anlatım', 'Explaining on a model'] }, { text: ['Tedavi planınızı yazılı alırsınız', 'You get a written plan'], shot: ['Muayene', 'The exam'] }, { text: ['Randevunuzu internetten alın', 'Book your visit online'], small: ['Bursa, İzmir, Ankara', 'Bursa, İzmir, Ankara'], cta: ['Randevu al', 'Book now'], shot: ['Randevu bilgisi', 'Booking details'] }]
  }
});
