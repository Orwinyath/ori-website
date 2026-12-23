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
  { id: 'tel', tr: 'Diş teli, şeffaf plak', en: 'Braces, clear aligners', dk: 45, hekim: 'soylu' }, { id: 'cocuk', tr: 'Çocuk muayenesi', en: 'Child’s visit', dk: 30, hekim: 'tuna' }
];
const TEDAVI = [
  ['klinik/firca', 'Koruyucu bakım', 'Preventive care', 'Altı ayda bir kontrol, temizlik ve kişisel bakım planı.', 'A check every six months, cleaning and a personal care plan.', 'kontrol'],
  ['klinik/muayene', 'Dolgu ve kanal', 'Fillings and root canal', 'Tedaviden önce ne yapılacağı ekranda adım adım anlatılır.', 'Every step is explained on screen before treatment.', 'agri'],
  ['klinik/kahkaha', 'Ortodonti', 'Orthodontics', 'Tel ya da şeffaf plak; seçenekler muayene sonrası konuşulur.', 'Braces or clear aligners; options are discussed after an exam.', 'tel'],
  ['klinik/cocuk', 'Çocuklar için', 'For children', 'İlk randevu yalnızca tanışma. Koltuğa oturmak zorunlu değil.', 'The first visit is only to say hello. Sitting in the chair is optional.', 'cocuk']
];
const SAAT = ['09.00', '09.40', '10.20', '11.00', '13.30', '14.10', '14.50', '15.30', '16.10', '16.50'];
const hk = id => HEKIM.find(h => h.id === id);
const sb = id => SEBEP.find(x => x.id === id);
const doluMu = (s, hekim, gun, saat) => s.randevu.some(r => r.hekim === hekim && r.gun === gun && r.saat === saat && r.durum !== 'iptal');
const DURUM = { bekliyor: ['Yanıt bekleniyor', 'Awaiting reply', 'dikkat'], onay: ['Onayladı', 'Confirmed', 'iyi'], iptal: ['İptal etti', 'Cancelled', 'kotu'], yeni: ['Siteden geldi', 'From website', 'yeni'] };

ORI.basla({
  id: 'klinik', brand: 'Duru Diş', sector: ['Klinik', 'Clinic'], filmAdi: ['Tanıtım filmi', 'Info film'],
  init: () => ({
    f: { klinik: 'nilufer', sebep: 'kontrol', hekim: 'arslan', gun: 1, saat: null }, adim: 0, gonderildi: false, soru: 0,
    randevu: [
      { id: 1, ad: 'Kerem Y.', hekim: 'arslan', sebep: 'kontrol', gun: 1, saat: '09.00', durum: 'bekliyor' }, { id: 2, ad: 'Naz E.', hekim: 'tuna', sebep: 'cocuk', gun: 1, saat: '09.40', durum: 'bekliyor' }, { id: 3, ad: 'Burak S.', hekim: 'soylu', sebep: 'tel', gun: 1, saat: '10.20', durum: 'bekliyor' },
      { id: 4, ad: 'Sevgi A.', hekim: 'arslan', sebep: 'agri', gun: 1, saat: '11.00', durum: 'bekliyor' }, { id: 5, ad: 'Emre K.', hekim: 'arslan', sebep: 'kontrol', gun: 1, saat: '14.10', durum: 'bekliyor' }, { id: 6, ad: 'Derya M.', hekim: 'soylu', sebep: 'tel', gun: 1, saat: '15.30', durum: 'bekliyor' }
    ],
    bekleyen: [{ ad: 'Hakan T.', sebep: 'agri', not: ['Öğleden sonra uygun', 'Free in the afternoon'] }, { ad: 'Ece B.', sebep: 'tel', not: ['Her saat uygun', 'Any time'] }, { ad: 'Rana Ç.', sebep: 'kontrol', not: ['Sabah tercih ediyor', 'Prefers mornings'] }], sonId: 7
  }),

  site: () => `
    <header class="du-ust"><a href="#du-giris" data-go="du-giris" class="du-logo"><i></i>duru</a><nav>${go('du-tedavi', L('Tedaviler', 'Treatments'))}${go('du-hekim', L('Hekimler', 'Dentists'))}${go('du-ilk', L('İlk randevu', 'First visit'))}${go('du-soru', L('Sorular', 'Questions'))}</nav><span class="du-tel">${icon('tel')}0850 000 00 00</span>${go('du-randevu', L('Randevu al', 'Book a visit'), 'du-dugme ufak')}</header>
    <main>
    <section class="du-giris" id="du-giris"><div class="du-foto">${loop('klinik/oda', 'dolu', true)}</div><div class="kap"><h1>${words(L('Dişçiye gitmek bu kadar sakin olabilir.', 'The dentist can be this calm.'))}</h1><p>${L('Ne yapılacağını önce anlatır, siz hazır olunca başlarız. Bursa, İzmir ve Ankara’da.', 'We explain first and start when you’re ready. In Bursa, İzmir and Ankara.')}</p></div></section>
    <section class="du-randevu kap" id="du-randevu" aria-label="${L('Online randevu', 'Online booking')}">${part('randevu')}</section>

    <section class="kap du-ilk" id="du-ilk"><h2 data-gel>${L('İlk 40 dakikanız', 'Your first 40 minutes')}</h2><ol>${[['0', L('Tanışma', 'Hello'), L('Çay, kahve ya da sadece biraz sessizlik. Form doldurmazsınız, randevuda almıştık.', 'Tea, coffee or just some quiet. No forms, you filled them in when booking.')], ['5', L('Dinleme', 'Listening'), L('Şikâyetinizi ve önceki deneyimlerinizi hekiminiz dinler.', 'Your dentist hears your concern and past experiences.')], ['15', L('Muayene', 'Exam'), L('Görüntüler aynı anda önünüzdeki ekrana düşer.', 'Images appear on the screen in front of you as we go.')], ['30', L('Plan', 'Plan'), L('Seçenekler, süreler ve maliyet yazılı verilir. Karar sizin.', 'Options, timing and cost, in writing. The decision is yours.')]].map(([d, b, t], i) => `<li data-gel style="--i:${i}"><b>${d}′</b><h3>${b}</h3><p>${t}</p></li>`).join('')}</ol></section>

    <section class="du-tedavi" id="du-tedavi"><div class="kap"><h2 data-gel>${L('Size nasıl yardımcı olabiliriz?', 'How can we help?')}</h2><ul>${TEDAVI.map(([f, tr, en, dtr, den, id], i) => `<li data-gel style="--i:${i % 2}"><figure>${img(f, L(tr, en))}</figure><div><h3>${L(tr, en)}</h3><p>${L(dtr, den)}</p>${btn('sebepten', id, `${L('Bu konuda randevu al', 'Book for this')}${icon('ok')}`, 'du-bag')}</div></li>`).join('')}</ul></div></section>

    <section class="du-anlat"><div class="du-anlatv">${loop('klinik/muayene', 'dolu')}</div><div class="kap"><div data-gel><h2>${L('Ekrana bakın, birlikte görelim.', 'Look at the screen with us.')}</h2><p>${L('Ağız içi kamera ve röntgen görüntüsü siz koltuktayken açılır. Hekiminiz neyi neden önerdiğini görüntü üzerinde gösterir.', 'Camera and X-ray images open while you are in the chair. Your dentist points to what they suggest, and why.')}</p></div></div></section>

    <section class="kap du-hekim" id="du-hekim"><h2 data-gel>${L('Hekimleriniz', 'Your dentists')}</h2><ul>${HEKIM.map((h, i) => `<li data-gel style="--i:${i}"><figure>${img(h.foto, h.ad)}</figure><h3>${h.ad}</h3><p>${L(h.tr, h.en)}</p><small>${L(...h.gun)}<br>${L(...h.dil)}</small>${btn('hekimden', h.id, `${L('Uygun saatleri gör', 'See free times')}${icon('ok')}`, 'du-bag')}</li>`).join('')}</ul></section>

    <section class="kap du-soru" id="du-soru"><h2 data-gel>${L('Sık sorulanlar', 'Common questions')}</h2>${part('sorular')}</section>
    <section class="du-son"><div class="kap"><h2 data-gel>${L('Ertelediğiniz o randevu, iki dakika.', 'That visit you’ve been putting off takes two minutes to book.')}</h2>${go('du-randevu', L('Randevu al', 'Book a visit'), 'du-dugme')}</div></section>
    </main>
    <footer class="du-alt"><div class="kap"><span class="du-logo"><i></i>duru</span><ul>${KLINIK.map(([, n, il]) => `<li><b>${n}</b>${il}</li>`).join('')}</ul><p>${L('Bu sitedeki bilgiler tanı ve tedavi yerine geçmez. Tanı için hekiminize başvurun.', 'The information on this site does not replace a diagnosis. Please see your dentist.')}</p></div></footer>`,

  parts: {
    randevu: s => {
      const f = s.f, bas = [L('Klinik', 'Clinic'), L('Konu', 'Reason'), L('Hekim', 'Dentist'), L('Gün ve saat', 'Day and time'), L('Bilgiler', 'Details')];
      if (s.adim === 5) return `<div class="du-kart tamam"><div><span class="du-onay">${icon('onay')}</span><h2>${L('Randevunuz hazır', 'You’re booked')}</h2><p>${hk(f.hekim).ad}, ${KLINIK.find(k => k[0] === f.klinik)[1]}<br><b>${day(f.gun, { weekday: 'long', day: 'numeric', month: 'long' })}, ${f.saat}</b></p><p>${L('Bir gün önce mesaj atacağız. Gelemezseniz tek dokunuşla iptal edin, yerinizi bekleyen birine verelim.', 'We’ll text you the day before. If you can’t come, cancel with one tap and we’ll offer the slot to someone waiting.')}</p></div><div class="du-eylem"><a class="du-dugme" href="#panel" data-view="panel">${L('Kliniğin tarafını gör', 'See the clinic’s side')}</a>${btn('bastan', '', L('Yeni randevu', 'Book another'), 'du-bag')}</div></div>`;
      const adim = [
        () => `<div class="du-sec uc">${KLINIK.map(([id, n, il]) => btn('sec', `klinik:${id}`, `<b>${n}</b><small>${il}</small>`, '', `aria-pressed="${f.klinik === id}"`)).join('')}</div>`,
        () => `<div class="du-sec dort">${SEBEP.map(x => btn('sec', `sebep:${x.id}`, `<b>${L(x.tr, x.en)}</b><small>${L(`${x.dk} dakika`, `${x.dk} minutes`)}</small>`, '', `aria-pressed="${f.sebep === x.id}"`)).join('')}</div>`,
        () => `<div class="du-sec uc hekim">${HEKIM.map(h => btn('sec', `hekim:${h.id}`, `${img(h.foto)}<span><b>${h.ad}</b><small>${L(h.tr, h.en)}</small></span>`, '', `aria-pressed="${f.hekim === h.id}"`)).join('')}</div>`,
        () => `<div class="du-gun">${[1, 2, 3, 4, 5, 6, 7].map(g => btn('sec', `gun:${g}`, `<small>${day(g, { weekday: 'short' })}</small><b>${day(g, { day: 'numeric', month: 'short' })}</b>`, '', `aria-pressed="${f.gun === g}"`)).join('')}</div><div class="du-saat">${SAAT.map(t => btn('sec', `saat:${t}`, t, '', `aria-pressed="${f.saat === t}" ${doluMu(s, f.hekim, f.gun, t) ? 'disabled' : ''}`)).join('')}</div>`,
        () => `<form data-submit="kaydet" id="duForm" class="du-form"><label>${L('Ad soyad', 'Full name')}<input name="ad" required maxlength="40" autocomplete="off" value="${L('Zeynep A.', 'Emma W.')}"></label><label>${L('Telefon', 'Phone')}<input name="tel" required maxlength="20" inputmode="tel" autocomplete="off" value="05xx 000 00 00"></label><label class="du-kvkk"><input type="checkbox" required checked><span>${L('Aydınlatma metnini okudum. (Demo: bilgi gönderilmez.)', 'I have read the privacy notice. (Demo: nothing is sent.)')}</span></label></form>`
      ][s.adim]();
      return `<div class="du-kart"><ol>${bas.map((b, i) => `<li class="${i < s.adim ? 'bitti' : ''}" ${i === s.adim ? 'aria-current="step"' : ''}>${i < s.adim ? btn('adimGit', i, `<i>${icon('onay')}</i>${b}`) : `<i>${i + 1}</i>${b}`}</li>`).join('')}</ol><div class="du-adim">${adim}</div>
        <div class="du-kartalt"><p>${s.adim ? `${KLINIK.find(k => k[0] === f.klinik)[1]} · ${L(sb(f.sebep).tr, sb(f.sebep).en)}${s.adim > 2 ? ` · ${hk(f.hekim).ad}` : ''}${f.saat ? ` · ${day(f.gun)} ${f.saat}` : ''}` : L('Üyelik gerekmez, ortalama iki dakika sürer.', 'No account needed, takes about two minutes.')}</p>${s.adim === 4 ? `<button class="du-dugme" form="duForm">${L('Randevuyu onayla', 'Confirm visit')}</button>` : btn('ileri', '', `${L('Devam', 'Continue')}${icon('ok')}`, 'du-dugme', s.adim === 3 && !f.saat ? 'disabled' : '')}</div></div>`;
    },
    sorular: s => `<ul>${[[L('Diş hekiminden çekiniyorum, ne yapabilirim?', 'I’m nervous about dentists. What can I do?'), L('Randevu alırken bunu not olarak yazın. İlk görüşmeyi yalnızca konuşma olarak planlayabilir, tedaviyi istediğiniz an durdurabilirsiniz.', 'Tell us when booking. The first visit can be just a talk, and you can stop treatment at any moment.')], [L('Randevuma gelemezsem?', 'What if I can’t make it?'), L('Hatırlatma mesajındaki bağlantıdan iptal edin. Yeriniz bekleme listesindeki kişiye önerilir.', 'Cancel with the link in your reminder. Your slot is offered to the waiting list.')], [L('Çocuğumu ne zaman getirmeliyim?', 'When should I bring my child?'), L('Hekimler genellikle ilk dişle birlikte, en geç bir yaş civarında ilk ziyareti önerir.', 'Dentists usually suggest a first visit with the first tooth, by around age one.')], [L('Acil durumda ne yapmalıyım?', 'What should I do in an emergency?'), L('Mesai içinde arayın, aynı gün yer açmaya çalışırız. Durdurulamayan kanama ya da nefes güçlüğünde 112’yi arayın.', 'Call us in working hours and we’ll try to see you that day. For bleeding that won’t stop or trouble breathing, call 112.')]].map(([q, a], i) => `<li class="${s.soru === i ? 'acik' : ''}">${btn('soru', i, `${q}<i></i>`, '', `aria-expanded="${s.soru === i}"`)}<div><p>${a}</p></div></li>`).join('')}</ul>`
  },
  layers: {},

  act: {
    sec(s, a) { const [k, v] = a.split(':'); s.f[k] = k === 'gun' ? +v : v; if (k === 'sebep') s.f.hekim = sb(v).hekim; if (k !== 'saat') s.f.saat = null; },
    ileri(s) { s.adim++; }, adimGit(s, i) { s.adim = +i; }, bastan(s) { s.adim = 0; s.f.saat = null; }, soru(s, i) { s.soru = s.soru === +i ? -1 : +i; },
    sebepten(s, id) { s.f.sebep = id; s.f.hekim = sb(id).hekim; s.f.saat = null; s.adim = 3; document.getElementById('du-randevu').scrollIntoView(); },
    hekimden(s, id) { s.f.hekim = id; s.f.sebep = SEBEP.find(x => x.hekim === id).id; s.f.saat = null; s.adim = 3; document.getElementById('du-randevu').scrollIntoView(); },
    kaydet(s, v) { s.randevu.push({ id: s.sonId++, ad: v.ad.trim() || L('Misafir', 'Guest'), hekim: s.f.hekim, sebep: s.f.sebep, gun: s.f.gun, saat: s.f.saat, durum: 'yeni', yeni: true }); s.adim = 5; return { toast: L('Randevu kliniğin takvimine işlendi', 'The visit is in the clinic’s calendar'), panel: true }; },
    gonder(s) {
      s.gonderildi = true;
      s.randevu.forEach(r => { if (r.durum === 'bekliyor') r.durum = r.id === 5 ? 'iptal' : 'onay'; });
      return { toast: L('5 kişi onayladı, 1 kişi iptal etti', '5 confirmed, 1 cancelled') };
    },
    doldur(s, i) { const k = s.bekleyen.splice(+i, 1)[0], bos = s.randevu.find(r => r.durum === 'iptal'); Object.assign(bos, { ad: k.ad, sebep: k.sebep, durum: 'onay', yeni: true }); return { toast: L(`${k.ad} ${bos.saat} saatine geçti`, `${k.ad} takes the ${bos.saat} slot`) }; }
  },

  panel: {
    name: ['Randevu yönetimi', 'Appointments'], hint: ['Hatırlatmaları gönderin, boşalan saati bekleyen birine verin.', 'Send the reminders, then fill the cancelled slot.'],
    tabs: [['yarin', ['Randevular', 'Visits'], s => s.randevu.filter(r => r.durum === 'bekliyor').length], ['liste', ['Bekleme listesi', 'Waiting list'], s => s.bekleyen.length], ['rapor', ['Rapor', 'Report']]],
    view: {
      yarin: s => `<div class="p-bas"><div><h1>${day(1, { weekday: 'long', day: 'numeric', month: 'long' })}</h1><p>${L('Üç kliniğin randevuları', 'Visits across three clinics')}</p></div>${btn('gonder', '', s.gonderildi ? L('Hatırlatmalar gönderildi', 'Reminders sent') : L('Yarının hatırlatmalarını gönder', 'Send tomorrow’s reminders'), 'p-dugme ana', s.gonderildi ? 'disabled' : '')}</div>
        <div class="kutu"><ul class="liste">${[...s.randevu].sort((a, b) => a.gun - b.gun || a.saat.localeCompare(b.saat)).map(r => `<li class="${r.yeni ? 'yeni-kart' : ''}"><b class="du-psaat">${r.saat}${r.gun > 1 ? `<small>${day(r.gun)}</small>` : ''}</b><div><b>${esc(r.ad)}</b><small>${L(sb(r.sebep).tr, sb(r.sebep).en)} · ${hk(r.hekim).ad}</small></div>${r.durum === 'iptal' && s.bekleyen.length ? btn('doldur', 0, L('Bekleyenle doldur', 'Fill from waiting list'), 'p-dugme ana') : ''}${tag(L(DURUM[r.durum][0], DURUM[r.durum][1]), DURUM[r.durum][2])}</li>`).join('')}</ul></div>`,
      liste: s => { const bos = s.randevu.find(r => r.durum === 'iptal'); return `<div class="p-bas"><div><h1>${L('Bekleme listesi', 'Waiting list')}</h1><p>${bos ? L(`Yarın ${bos.saat} boşaldı. Kime önerelim?`, `${bos.saat} tomorrow is free. Who gets it?`) : L('Bir randevu iptal olunca buradan doldurulur.', 'When a visit is cancelled, fill it from here.')}</p></div></div><div class="kutu"><ul class="liste">${s.bekleyen.map((k, i) => `<li><div><b>${k.ad}</b><small>${L(sb(k.sebep).tr, sb(k.sebep).en)} · ${L(...k.not)}</small></div>${btn('doldur', i, bos ? L(`${bos.saat} saatini öner`, `Offer ${bos.saat}`) : L('Boş saat yok', 'No free slot'), 'p-dugme ana', bos ? '' : 'disabled')}</li>`).join('') || `<li class="bos">${L('Liste boş', 'The list is empty')}</li>`}</ul></div>`; },
      rapor: s => `<div class="p-bas"><div><h1>${L('Bu ay', 'This month')}</h1></div></div>${kpi([[L('Randevu', 'Visits'), num(612 + s.sonId - 7)], [L('Online alınan', 'Booked online'), L('%57', '57%')], [L('Gelmeyen', 'No-shows'), L('%4', '4%'), L('hatırlatmadan önce %13', '13% before reminders')], [L('Kurtarılan saat', 'Slots recovered'), num(28), L('bekleme listesinden', 'from the waiting list')]])}<div class="p-izgara"><div class="s7">${bars(L('Haftalık gelmeyen hasta', 'No-shows per week'), [[L('1. hf', 'Wk 1'), 19], [L('2. hf', 'Wk 2'), 17], [L('3. hf', 'Wk 3'), 11], [L('4. hf', 'Wk 4'), 8], [L('5. hf', 'Wk 5'), 7], [L('6. hf', 'Wk 6'), 5]])}</div><div class="s5">${ranks(L('Randevu nedeni', 'Reason for visit'), SEBEP.map((x, i) => [L(x.tr, x.en), [268, 141, 118, 85][i]]))}</div></div>`
    }
  },
  film: {
    title: ['Çekingen hastaya 15 saniye.', '15 seconds for the nervous patient.'], text: ['Söz vermeyen, ne olacağını anlatan bilgilendirme filmi. Öncesi/sonrası görseli ve fiyat kullanılmadı.', 'An information film that makes no promises and simply shows what happens. No before/after images, no prices.'],
    post: ['İlk randevuda önce konuşuruz. Ne yapılacağını ekranda birlikte görürüz. Bilgi ve randevu için sitemiz. #durudis', 'At your first visit we talk first, then look at the screen together. Information and booking on our site. #durudis'],
    scenes: [{ text: ['Burası bir klinik.', 'This is a clinic.'], shot: ['Boş, sakin oda', 'Calm, empty room'] }, { text: ['Önce dinleriz.', 'First, we listen.'], shot: ['Hekim ve hasta konuşuyor', 'Dentist and patient talk'] }, { text: ['Sonra gösteririz.', 'Then we show you.'], shot: ['Seçenekler elde', 'Options in hand'] }, { text: ['Her adımı anlatırız.', 'We explain each step.'], shot: ['Model üzerinde anlatım', 'Explaining on a model'] }, { text: ['Siz hazır olunca.', 'When you’re ready.'], shot: ['Koltukta', 'In the chair'] }, { text: ['O kadar.', 'That’s all.'], small: ['Bilgi ve randevu: durudis.example', 'Information and booking: durudis.example'], cta: ['Randevu al', 'Book a visit'], shot: ['Gülümseme ve çağrı', 'A smile and the call'] }]
  }
});
