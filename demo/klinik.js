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
  ['klinik/firca', 'Kontrol ve diş taşı temizliği', 'Check-up and cleaning', 'Altı ayda bir gelmenizi öneriyoruz. Yaklaşık 40 dakika sürüyor.', 'We suggest coming every six months. It takes about 40 minutes.', 'kontrol'],
  ['klinik/muayene', 'Dolgu ve kanal', 'Fillings and root canal', 'Dişiniz ağrıyorsa önce röntgen çekip bakıyoruz. Dolgu yeterliyse kanal tedavisine gerek kalmıyor.', 'If a tooth hurts, we take an X-ray first. When a filling is enough, there’s no need for a root canal.', 'agri'],
  ['klinik/kahkaha', 'Diş teli ve şeffaf plak', 'Braces and clear aligners', 'Çocuklara da yetişkinlere de yapıyoruz. Hangisinin uygun olduğu muayenede belli oluyor.', 'For children and adults alike. Which one suits you becomes clear at the exam.', 'tel'],
  ['klinik/cocuk', 'Çocuk diş hekimliği', 'Children’s dentistry', '0–12 yaş. İlk gelişte genelde işlem yapmıyoruz, çocuk önce koltuğa ve hekime alışsın istiyoruz.', 'Ages 0–12. We usually don’t treat anything on the first visit. We’d rather your child got used to the chair and the dentist first.', 'cocuk']
];
const SAAT = ['09.00', '09.40', '10.20', '11.00', '13.30', '14.10', '14.50', '15.30', '16.10', '16.50'];
const hk = id => HEKIM.find(h => h.id === id);
const hAd = h => L(h.ad, h.ad.replace(/^(Uzm\. )?Dt\./, 'Dr'));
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
    <section class="du-giris" id="du-giris"><div class="du-foto">${loop('klinik/oda', 'dolu', true)}</div><div class="kap"><h1>${words(L('Online diş randevusu', 'Book a dentist online'))}</h1><p>${L('Bursa, İzmir ve Ankara’da kliniğimiz var. Size yakın olanı seçin, gününüzü ve saatinizi buradan ayarlayın.', 'We have clinics in Bursa, İzmir and Ankara. Choose the nearest one and set your day and time here.')}</p></div></section>
    <section class="du-randevu kap" id="du-randevu" aria-label="${L('Online randevu', 'Online booking')}">${part('randevu')}</section>

    <section class="kap du-ilk" id="du-ilk"><h2 data-gel>${L('İlk muayenede neler olur?', 'What happens at your first visit?')}</h2><ol>${[['0', L('Kayıt', 'Check-in'), L('Kimliğinizi yanınızda getirmeniz yeterli. Varsa eski röntgenlerinizi de getirin.', 'Just bring your ID, and any old X-rays you have.')], ['5', L('Görüşme', 'Talk'), L('Hekiminiz şikâyetinizi, kullandığınız ilaçları ve alerjiniz olup olmadığını sorar.', 'Your dentist asks what’s bothering you, what medication you take and whether you have allergies.')], ['15', L('Muayene', 'Exam'), L('Ağız içi muayene yapılır, gerekiyorsa röntgen çekilir.', 'We examine your teeth and take an X-ray if needed.')], ['30', L('Tedavi planı', 'Treatment plan'), L('Ne yapılacağını, kaç seans süreceğini ve ücretini yazılı veriyoruz. Eve gidip düşünebilirsiniz.', 'We give you what needs doing, how many visits it takes and the cost in writing. You can go home and think about it.')]].map(([d, b, t], i) => `<li data-gel style="--i:${i}"><b>${d}′</b><h3>${b}</h3><p>${t}</p></li>`).join('')}</ol></section>

    <section class="du-tedavi" id="du-tedavi"><div class="kap"><h2 data-gel>${L('Tedaviler', 'Treatments')}</h2><ul>${TEDAVI.map(([f, tr, en, dtr, den, id], i) => `<li data-gel style="--i:${i % 2}"><figure>${img(f, L(tr, en))}</figure><div><h3>${L(tr, en)}</h3><p>${L(dtr, den)}</p>${btn('sebepten', id, `${L('Randevu al', 'Book now')}${icon('ok')}`, 'du-bag')}</div></li>`).join('')}</ul></div></section>

    <section class="du-anlat"><div class="du-anlatv">${loop('klinik/muayene', 'dolu')}</div><div class="kap"><div data-gel><h2>${L('Röntgeniniz birkaç dakikada ekranda', 'Your X-ray is on screen in minutes')}</h2><p>${L('Hekiminiz hangi dişte ne olduğunu ekrandan gösterir. Anlamadığınız yeri çekinmeden sorun.', 'Your dentist points to what’s going on and in which tooth. If something isn’t clear, just ask.')}</p></div></div></section>

    <section class="kap du-hekim" id="du-hekim"><h2 data-gel>${L('Hekimlerimiz', 'Our dentists')}</h2><ul>${HEKIM.map((h, i) => `<li data-gel style="--i:${i}"><figure>${img(h.foto, hAd(h))}</figure><h3>${hAd(h)}</h3><p>${L(h.tr, h.en)}</p><small>${L(...h.gun)}<br>${L(...h.dil)}</small>${btn('hekimden', h.id, `${L('Boş saatlerine bak', 'See free times')}${icon('ok')}`, 'du-bag')}</li>`).join('')}</ul></section>

    <section class="kap du-soru" id="du-soru"><h2 data-gel>${L('Sık sorulan sorular', 'Frequently asked questions')}</h2>${part('sorular')}</section>
    <section class="du-son"><div class="kap"><h2 data-gel>${L('Aramak isterseniz 0850 000 00 00', 'Or call us on 0850 000 00 00')}</h2>${go('du-randevu', L('Online randevu al', 'Book online'), 'du-dugme')}</div></section>
    </main>
    <footer class="du-alt"><div class="kap"><span class="du-logo"><i></i>duru</span><ul>${KLINIK.map(([, n, il]) => `<li><b>${n}</b>${il}</li>`).join('')}</ul><p>${L('Bu sitedeki bilgiler tanı ve tedavi yerine geçmez. Tanı için hekiminize başvurun.', 'The information on this site does not replace a diagnosis. Please see your dentist.')}</p></div></footer>`,

  parts: {
    randevu: s => {
      const f = s.f, bas = [L('Klinik', 'Clinic'), L('Randevu nedeni', 'Reason'), L('Hekim', 'Dentist'), L('Gün ve saat', 'Day and time'), L('İletişim', 'Your details')];
      if (s.adim === 5) return `<div class="du-kart tamam"><div><span class="du-onay">${icon('onay')}</span><h2>${L('Randevunuz alındı', 'You’re booked')}</h2><p>${hAd(hk(f.hekim))}, ${KLINIK.find(k => k[0] === f.klinik)[1]}<br><b>${day(f.gun, { weekday: 'long', day: 'numeric', month: 'long' })}, ${vakit(f.saat)}</b></p><p>${L('Bir gün önce mesaj atıp hatırlatacağız. Gelemeyecekseniz o mesajdan iptal edin, saati bekleyen bir hastaya verelim.', 'We’ll text you the day before. If you can’t come, please cancel from that message so we can offer the time to someone who is waiting.')}</p></div><div class="du-eylem">${btn('bastan', '', L('Başka bir randevu al', 'Book another visit'), 'du-dugme')}</div></div>`;
      const adim = [
        () => `<div class="du-sec uc">${KLINIK.map(([id, n, il]) => btn('sec', `klinik:${id}`, `<b>${n}</b><small>${il}</small>`, '', `aria-pressed="${f.klinik === id}"`)).join('')}</div>`,
        () => `<div class="du-sec dort">${SEBEP.map(x => btn('sec', `sebep:${x.id}`, `<b>${L(x.tr, x.en)}</b><small>${L(`${x.dk} dakika`, `${x.dk} minutes`)}</small>`, '', `aria-pressed="${f.sebep === x.id}"`)).join('')}</div>`,
        () => `<div class="du-sec uc hekim">${HEKIM.map(h => btn('sec', `hekim:${h.id}`, `${img(h.foto)}<span><b>${hAd(h)}</b><small>${L(h.tr, h.en)}</small></span>`, '', `aria-pressed="${f.hekim === h.id}"`)).join('')}</div>`,
        () => `<div class="du-gun">${[1, 2, 3, 4, 5, 6, 7].map(g => btn('sec', `gun:${g}`, `<small>${day(g, { weekday: 'short' })}</small><b>${day(g, { day: 'numeric', month: 'short' })}</b>`, '', `aria-pressed="${f.gun === g}"`)).join('')}</div><div class="du-saat">${SAAT.map(t => btn('sec', `saat:${t}`, vakit(t), '', `aria-pressed="${f.saat === t}" ${doluMu(s, f.hekim, f.gun, t) ? 'disabled' : ''}`)).join('')}</div>`,
        () => `<form data-submit="kaydet" id="duForm" class="du-form"><label>${L('Ad soyad', 'Full name')}<input name="ad" maxlength="40" autocomplete="off" placeholder="${L('Adınız ve soyadınız', 'Your full name')}"></label><label>${L('Telefon', 'Phone')}<input name="tel" maxlength="20" inputmode="tel" autocomplete="off" placeholder="05xx xxx xx xx"></label><label class="du-kvkk"><input type="checkbox" required checked><span>${L('Aydınlatma metnini okudum. (Örnek sitedir, bilgileriniz kaydedilmez.)', 'I have read the privacy notice. (Sample site, your details aren’t saved.)')}</span></label></form>`
      ][s.adim]();
      return `<div class="du-kart"><ol>${bas.map((b, i) => `<li class="${i < s.adim ? 'bitti' : ''}" ${i === s.adim ? 'aria-current="step"' : ''}>${i < s.adim ? btn('adimGit', i, `<i>${icon('onay')}</i>${b}`) : `<i>${i + 1}</i>${b}`}</li>`).join('')}</ol><div class="du-adim">${adim}</div>
        <div class="du-kartalt"><p>${s.adim ? `${KLINIK.find(k => k[0] === f.klinik)[1]} · ${L(sb(f.sebep).tr, sb(f.sebep).en)}${s.adim > 2 ? ` · ${hAd(hk(f.hekim))}` : ''}${f.saat ? ` · ${day(f.gun)} ${vakit(f.saat)}` : ''}` : L('Üyelik gerekmez.', 'No account needed.')}</p>${s.adim === 4 ? `<button class="du-dugme" form="duForm">${L('Randevuyu onayla', 'Confirm visit')}</button>` : btn('ileri', '', `${L('Devam', 'Continue')}${icon('ok')}`, 'du-dugme', s.adim === 3 && !f.saat ? 'disabled' : '')}</div></div>`;
    },
    sorular: s => `<ul>${[[L('Diş hekiminden korkuyorum, ne yapmalıyım?', 'I’m scared of the dentist. What should I do?'), L('Yalnız değilsiniz, çok hastamız bunu söylüyor. Randevu alırken belirtin, hekiminize not düşelim. İsterseniz ilk gelişte sadece konuşursunuz.', 'You’re not the only one, we hear it a lot. Tell us when you book and we’ll leave a note for your dentist. If you like, the first visit can be just a chat.')], [L('Randevumu nasıl iptal ederim ya da değiştiririm?', 'How do I cancel or change my visit?'), L('Hatırlatma mesajındaki linkten ya da 0850 000 00 00’ı arayarak. Ücreti yok.', 'From the link in your reminder, or by calling 0850 000 00 00. There’s no charge.')], [L('Çocuğumu ne zaman getirmeliyim?', 'When should I bring my child?'), L('İlk dişi çıkınca, en geç bir yaş civarında getirmeniz öneriliyor.', 'When the first tooth comes through, or by around age one at the latest.')], [L('Acil durumda ne yapmalıyım?', 'What should I do in an emergency?'), L('Mesai saatlerinde bizi arayın, aynı gün araya almaya çalışırız. Durmayan kanama ya da nefes darlığı varsa 112’yi arayın.', 'Call us during working hours and we’ll try to fit you in that day. For bleeding that won’t stop or trouble breathing, call 112.')]].map(([q, a], i) => `<li class="${s.soru === i ? 'acik' : ''}">${btn('soru', i, `${q}<i></i>`, '', `aria-expanded="${s.soru === i}"`)}<div><p>${a}</p></div></li>`).join('')}</ul>`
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
    doldur(s, i) { const k = s.bekleyen.splice(+i, 1)[0], bos = s.randevu.find(r => r.durum === 'iptal'); Object.assign(bos, { ad: k.ad, sebep: k.sebep, durum: 'onay', yeni: true }); return { toast: L(`${k.ad} yarın ${vakit(bos.saat)} randevusuna yazıldı`, `${k.ad} is booked in for ${vakit(bos.saat)} tomorrow`) }; }
  },

  panel: {
    name: ['Klinik randevuları', 'Clinic appointments'], hint: ['Nilüfer, Bostanlı, Çayyolu. Mesai 09.00–18.00.', 'Nilüfer, Bostanlı, Çayyolu. Open 09:00–18:00.'],
    tabs: [['yarin', ['Randevular', 'Visits'], s => s.randevu.filter(r => r.durum === 'bekliyor').length], ['liste', ['Bekleme listesi', 'Waiting list'], s => s.bekleyen.length], ['rapor', ['Raporlar', 'Reports']]],
    view: {
      yarin: s => `<div class="p-bas"><div><h1>${day(1, { weekday: 'long', day: 'numeric', month: 'long' })}</h1><p>${L('Tüm klinikler', 'All clinics')}</p></div>${btn('gonder', '', s.gonderildi ? L('Hatırlatmalar gönderildi', 'Reminders sent') : L('Hatırlatma mesajlarını gönder', 'Send reminders'), 'p-dugme ana', s.gonderildi ? 'disabled' : '')}</div>
        <div class="kutu"><ul class="liste">${[...s.randevu].sort((a, b) => a.gun - b.gun || a.saat.localeCompare(b.saat)).map(r => `<li class="${r.yeni ? 'yeni-kart' : ''}"><b class="du-psaat">${vakit(r.saat)}${r.gun > 1 ? `<small>${day(r.gun)}</small>` : ''}</b><div><b>${esc(r.ad)}</b><small>${L(sb(r.sebep).tr, sb(r.sebep).en)} · ${hAd(hk(r.hekim))}</small></div>${r.durum === 'iptal' && s.bekleyen.length ? btn('doldur', 0, L('Bekleyen hastaya ver', 'Offer to waiting list'), 'p-dugme ana') : ''}${tag(L(DURUM[r.durum][0], DURUM[r.durum][1]), DURUM[r.durum][2])}</li>`).join('')}</ul></div>`,
      liste: s => { const bos = s.randevu.find(r => r.durum === 'iptal'); return `<div class="p-bas"><div><h1>${L('Bekleme listesi', 'Waiting list')}</h1><p>${bos ? L(`Yarın saat ${vakit(bos.saat)} boş`, `${vakit(bos.saat)} tomorrow is free`) : L(`${s.bekleyen.length} kişi erken randevu bekliyor`, `${s.bekleyen.length} people waiting for an earlier visit`)}</p></div></div><div class="kutu"><ul class="liste">${s.bekleyen.map((k, i) => `<li><div><b>${k.ad}</b><small>${L(sb(k.sebep).tr, sb(k.sebep).en)} · ${L(...k.not)}</small></div>${btn('doldur', i, bos ? L(`${vakit(bos.saat)} randevusunu ver`, `Give the ${vakit(bos.saat)} slot`) : L('Boş saat yok', 'No free slot'), 'p-dugme ana', bos ? '' : 'disabled')}</li>`).join('') || `<li class="bos">${L('Liste boş', 'The list is empty')}</li>`}</ul></div>`; },
      rapor: s => `<div class="p-bas"><div><h1>${L('Bu ay', 'This month')}</h1></div></div>${kpi([[L('Randevu', 'Visits'), num(612 + s.sonId - 7)], [L('Online alınan', 'Booked online'), L('%57', '57%')], [L('Gelmeyen', 'No-shows'), L('%4', '4%'), L('geçen ay %13', '13% last month')], [L('Doldurulan boş saat', 'Free slots filled'), num(28), L('bekleme listesinden', 'from the waiting list')]])}<div class="p-izgara"><div class="s7">${bars(L('Haftalık gelmeyen hasta', 'No-shows per week'), [[L('1. hf', 'Wk 1'), 19], [L('2. hf', 'Wk 2'), 17], [L('3. hf', 'Wk 3'), 11], [L('4. hf', 'Wk 4'), 8], [L('5. hf', 'Wk 5'), 7], [L('6. hf', 'Wk 6'), 5]])}</div><div class="s5">${ranks(L('Randevu nedeni', 'Reason for visit'), SEBEP.map((x, i) => [L(x.tr, x.en), [268, 141, 118, 85][i]]))}</div></div>`
    }
  },
  film: {
    title: ['Duru Diş: ilk muayene', 'Duru Diş: your first visit'], text: ['İlk kez gelecek hastalar için bilgilendirme videosu. Sitede duruyor, soran hastaya mesajla da gönderiliyor.', 'An information video for new patients. It sits on the website, and the front desk sends it to anyone who asks.'],
    muzik: 'Energizing',
    ses: ['İlk muayeneye gelirken kimliğiniz yeterli, varsa eski röntgenlerinizi de getirin. Muayene yarım saat kadar sürüyor. Tedavi planını yazılı veriyoruz, evde düşünebilirsiniz. Gecikecek olursanız bir arayın, yeter.', 'For your first visit, just bring your ID, and any old X-rays you have. The check-up takes about half an hour. You get the treatment plan in writing, so you can think it over at home. If you’re running late, just give us a call.'],
    post: ['İlk kez gelecek hastalarımızın en çok sorduklarını kısaca anlattık. Randevu için sitemize bakabilir ya da 0850 000 00 00’ı arayabilirsiniz. #durudiş', 'The questions new patients ask us most, answered. To book, see our website or call 0850 000 00 00. #durudis'],
    scenes: [{ text: ['İlk kez mi geliyorsunuz?', 'First time here?'], shot: ['Muayene odası', 'Exam room'] }, { text: ['Kimliğinizi getirmeniz yeterli', 'Just bring your ID'], shot: ['Görüşme', 'Talking it through'] }, { text: ['Eski röntgeniniz varsa getirin', 'And any old X-rays'], shot: ['Tedavi seçenekleri', 'Treatment options'] }, { text: ['Yarım saat kadar sürüyor', 'It takes about half an hour'], shot: ['Model üzerinde anlatım', 'Explaining on a model'] }, { text: ['Tedavi planını yazılı veriyoruz', 'You get the plan in writing'], shot: ['Muayene', 'The exam'] }, { text: ['Randevu sitemizden alınıyor', 'Book on our website'], small: ['Bursa, İzmir, Ankara', 'Bursa, İzmir, Ankara'], cta: ['Randevu al', 'Book now'], shot: ['Randevu bilgisi', 'Booking details'] }]
  }
});
