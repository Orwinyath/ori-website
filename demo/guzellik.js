// Ayna: kuaför zinciri. Randevu akışı şube, hizmet, uzman ve saat seçtirir;
// alınan randevu yönetim panelindeki günlük takvimde aynı anda görünür.

const HIZMET = [
  { id: 'kesim', tr: 'Kesim ve fön', en: 'Cut and blow-dry', dk: 60, p: 1500, foto: 'guzellik/kesim', trD: 'Yüz hattına göre kesim, yıkama ve fön.', enD: 'A cut shaped to your face, with wash and blow-dry.' },
  { id: 'renk', tr: 'Bütün renk', en: 'Full colour', dk: 120, p: 3500, foto: 'guzellik/bakir', trD: 'Bakırdan kestaneye, dipten uca tek ton.', enD: 'Copper to chestnut, one tone from root to tip.' },
  { id: 'isik', tr: 'Işıltı ve balyaj', en: 'Highlights and balayage', dk: 180, p: 5500, foto: 'guzellik/platin', trD: 'Elle boyanan, uzarken çizgi bırakmayan ışık.', enD: 'Hand-painted light that grows out softly.' },
  { id: 'bakim', tr: 'Onarıcı bakım', en: 'Repair treatment', dk: 60, p: 2000, foto: 'guzellik/tarak', trD: 'Yıpranmış saça protein ve nem.', enD: 'Protein and moisture for tired hair.' },
  { id: 'fon', tr: 'Fön ve şekillendirme', en: 'Blow-dry and styling', dk: 60, p: 800, foto: 'guzellik/fon', trD: 'Hacimli, düz ya da dalgalı.', enD: 'Volume, sleek or waves.' }
];
const UZMAN = [
  { id: 'defne', ad: 'Defne', tr: 'Kesim', en: 'Cutting', foto: 'guzellik/duz', trD: '14 yıldır makas elinde. Küt ve kısa kesimleriyle bilinir.', enD: '14 years with scissors in hand. Known for bobs and short cuts.' },
  { id: 'ilgin', ad: 'Ilgın', tr: 'Renk', en: 'Colour', foto: 'guzellik/ilgin', trD: 'Bakır ve kızıl tonların uzmanı.', enD: 'Specialist in copper and red tones.' },
  { id: 'bahar', ad: 'Bahar', tr: 'Işıltı', en: 'Highlights', foto: 'guzellik/platin', trD: 'Balyajı serbest elle çalışır.', enD: 'Works balayage freehand.' }
];
const SALON = [['nisantasi', 'Nişantaşı', 'Atiye Sokak'], ['moda', 'Moda', 'Caferağa'], ['urla', 'Urla', 'Sanat Sokağı']];
const SAATLER = [10, 11, 12, 13, 14, 15, 16, 17];
const hz = id => HIZMET.find(h => h.id === id);
const uz = id => UZMAN.find(u => u.id === id);
const hAd = h => L(h.tr, h.en);
const saatYaz = n => `${String(n).padStart(2, '0')}.00`;
const sure = h => L(`${h.dk} dk`, `${h.dk} min`);
const dolu = (s, uzman, gun, saat, len = 1) => s.randevular.some(r => r.uzman === uzman && r.gun === gun && saat < r.saat + r.len && r.saat < saat + len);

ORI.basla({
  id: 'guzellik', brand: 'Ayna', sector: ['Güzellik', 'Beauty'],
  init: () => ({
    form: { salon: 'nisantasi', hizmet: 'kesim', uzman: 'defne', gun: 1, saat: null }, adim: 0, gun: 1, hatirlat: {},
    randevular: [
      { ad: 'Ceren A.', hizmet: 'kesim', uzman: 'defne', gun: 0, saat: 10, len: 1 }, { ad: 'Nil K.', hizmet: 'fon', uzman: 'defne', gun: 0, saat: 13, len: 1 }, { ad: 'Beste Ö.', hizmet: 'renk', uzman: 'ilgin', gun: 0, saat: 11, len: 2 }, { ad: 'Lara D.', hizmet: 'isik', uzman: 'bahar', gun: 0, saat: 13, len: 3 },
      { ad: 'Sude M.', hizmet: 'kesim', uzman: 'defne', gun: 1, saat: 10, len: 1 }, { ad: 'Aslı T.', hizmet: 'bakim', uzman: 'defne', gun: 1, saat: 14, len: 1 }, { ad: 'Melis Y.', hizmet: 'renk', uzman: 'ilgin', gun: 1, saat: 10, len: 2 }, { ad: 'Deniz S.', hizmet: 'renk', uzman: 'ilgin', gun: 1, saat: 14, len: 2 }, { ad: 'Pelin G.', hizmet: 'isik', uzman: 'bahar', gun: 1, saat: 11, len: 3 },
      { ad: 'Ada V.', hizmet: 'isik', uzman: 'bahar', gun: 2, saat: 10, len: 3 }, { ad: 'Irmak F.', hizmet: 'kesim', uzman: 'defne', gun: 2, saat: 12, len: 1 }, { ad: 'Yaren B.', hizmet: 'renk', uzman: 'ilgin', gun: 2, saat: 15, len: 2 }
    ]
  }),

  site: () => `
    <header class="ay-ust"><nav>${go('ay-hizmet', L('Hizmetler', 'Services'))}${go('ay-ekip', L('Ekip', 'Team'))}</nav><a href="#ay-giris" data-go="ay-giris" class="ay-logo">Ayna</a>${btn('randevu', '', L('Randevu al', 'Book'), 'ay-cizgili')}</header>
    <main>
    <section class="ay-giris" id="ay-giris">${loop('guzellik/savurma', 'dolu', true)}<h1 aria-label="${L('Aynadaki sen.', 'You, in the mirror.')}"><span>${words(L('Aynadaki', 'You, in the'))}</span><span><i>${words(L('sen.', 'mirror.'))}</i></span></h1>
      <div class="ay-girisalt"><p>${L('Kesim, renk ve bakım. Nişantaşı, Moda ve Urla’da, acele etmeden.', 'Cut, colour and care. In Nişantaşı, Moda and Urla, without the rush.')}</p>${btn('randevu', '', L('Randevu al', 'Book an appointment'), 'ay-dugme')}</div></section>

    <section class="kap ay-soz"><p data-gel>${L('Önce konuşuruz. Saçını nasıl kuruttuğunu, sabah kaç dakikan olduğunu, neyi bir daha asla istemediğini. <em>Makas sonra gelir.</em>', 'We talk first. How you dry your hair, how many minutes you have in the morning, what you never want again. <em>The scissors come later.</em>')}</p></section>

    <section class="ay-hizmet" id="ay-hizmet"><div class="kap"><h2 data-gel>${L('Hizmetler', 'Services')}</h2>
      <ul>${HIZMET.map(h => `<li data-gel><button type="button" data-act="randevu" data-arg="${h.id}"><strong>${hAd(h)}</strong><span>${L(h.trD, h.enD)}</span><small>${sure(h)}</small><b>${money(h.p)}</b><figure aria-hidden="true">${img(h.foto)}</figure></button></li>`).join('')}</ul></div></section>

    <section class="ay-galeri" aria-label="${L('Son işler', 'Recent work')}"><div class="ay-g1"><div data-gel="perde">${img('guzellik/kizil', L('Kızıl saçlı bir kadın saçını tarıyor', 'A woman with red hair combing it'))}</div></div><div class="ay-g2"><div data-kay=".08">${img('guzellik/bukle', L('Dalgalı kahverengi saç', 'Wavy brown hair'))}</div></div><div class="ay-g3"><div data-gel="perde">${loop('guzellik/kesim')}</div></div><div class="ay-g4"><div data-kay="-.06">${img('guzellik/dalga', L('Uzun, doğal dalgalı saç', 'Long, natural waves'))}</div></div>
      <p data-gel>${L('Fotoğraftaki gibi değil, <em>kendin gibi.</em>', 'Not like the photo. <em>Like yourself.</em>')}</p></section>

    <section class="kap ay-ekip" id="ay-ekip"><h2 data-gel>${L('Koltuğun arkasında', 'Behind the chair')}</h2><ul>${UZMAN.map((u, i) => `<li data-gel style="--i:${i}"><figure>${img(u.foto, u.ad)}</figure><h3>${u.ad}</h3><p>${L(u.trD, u.enD)}</p>${btn('uzmanla', u.id, L(`${u.ad} ile randevu`, `Book with ${u.ad}`), 'ay-alti')}</li>`).join('')}</ul></section>

    <section class="ay-isik">${loop('guzellik/isik', 'dolu')}<div><h2 data-gel>${L('Gün ışığında da güzel.', 'Beautiful in daylight too.')}</h2><p data-gel>${L('Rengi salon ışığında değil, pencerenin önünde onaylarız.', 'We sign off colour at the window, not under salon lights.')}</p></div></section>

    <section class="kap ay-salon"><figure data-gel="perde">${img('guzellik/salon', L('Ayna Nişantaşı salonunun içi', 'Inside the Ayna Nişantaşı salon'))}</figure><ul>${SALON.map(([id, n, a], i) => `<li data-gel style="--i:${i}"><h3>${n}</h3><p>${a}<br>${L('Salı–Pazar 10.00–19.00', 'Tuesday to Sunday 10:00–19:00')}</p>${btn('salonda', id, L('Bu salonda randevu al', 'Book at this salon'), 'ay-alti')}</li>`).join('')}</ul></section>
    </main>
    <footer class="ay-alt"><p>Ayna</p><div class="kap"><span>@aynasalon</span><span>0850 000 00 00</span><span>${L('Randevu değişikliği 24 saat öncesine kadar ücretsiz', 'Free changes up to 24 hours before')}</span></div></footer>`,

  parts: {},
  layers: {
    randevu: s => {
      const f = s.form, h = hz(f.hizmet), len = h.dk / 60;
      const bas = [L('Hizmet', 'Service'), L('Uzman ve saat', 'Stylist and time'), L('Bilgiler', 'Details')];
      const govde = [
        () => `<div class="ay-secim">${HIZMET.map(x => btn('sec', `hizmet:${x.id}`, `${img(x.foto)}<span><strong>${hAd(x)}</strong><small>${sure(x)}</small></span><b>${money(x.p)}</b>`, '', `aria-pressed="${f.hizmet === x.id}"`)).join('')}</div>`,
        () => `<div class="ay-uzman">${UZMAN.map(u => btn('sec', `uzman:${u.id}`, `${img(u.foto)}<strong>${u.ad}</strong><small>${L(u.tr, u.en)}</small>`, '', `aria-pressed="${f.uzman === u.id}"`)).join('')}</div>
          <div class="ay-gunler">${[1, 2, 3, 4, 5].map(g => btn('sec', `gun:${g}`, `<small>${day(g, { weekday: 'short' })}</small><strong>${day(g, { day: 'numeric' })}</strong>`, '', `aria-pressed="${f.gun === g}"`)).join('')}</div>
          <div class="ay-saatler">${SAATLER.map(t => btn('sec', `saat:${t}`, saatYaz(t), '', `aria-pressed="${f.saat === t}" ${t + len > 18 || dolu(s, f.uzman, f.gun, t, len) ? 'disabled' : ''}`)).join('')}</div>`,
        () => `<form class="ay-form" data-submit="kaydet"><label>${L('Adınız', 'Your name')}<input name="ad" required maxlength="40" autocomplete="off" value="${L('Zeynep A.', 'Emma W.')}"></label><label>${L('Telefon', 'Phone')}<input name="tel" required inputmode="tel" maxlength="20" autocomplete="off" value="05xx 000 00 00"></label><p>${L('Bu bir demo, bilgiler hiçbir yere gönderilmez.', 'This is a demo; nothing is sent anywhere.')}</p><button class="ay-dugme">${L('Randevuyu onayla', 'Confirm booking')}</button></form>`,
        () => `<div class="ay-tamam"><h2>${L('Görüşmek üzere', 'See you soon')}, <i>${esc(f.ad)}</i></h2><p>${L('Bir gün önce mesajla hatırlatırız. Saati değiştirmek için mesajdaki bağlantı yeterli.', 'We’ll text you a reminder the day before. Use its link to change the time.')}</p><a class="ay-dugme" href="#panel" data-view="panel">${L('Salonun takviminde gör', 'See it in the salon’s calendar')}</a></div>`
      ][s.adim]();
      return { type: 'pencere', label: L('Randevu', 'Booking'), html: `<div class="ay-randevu"><aside>${img(s.adim === 1 ? uz(f.uzman).foto : h.foto)}<div><strong>${hAd(h)}</strong><span>${s.adim ? `${uz(f.uzman).ad} · ` : ''}${SALON.find(x => x[0] === f.salon)[1]}</span><span>${f.saat ? `${day(f.gun, { weekday: 'long', day: 'numeric', month: 'long' })}, ${saatYaz(f.saat)}` : sure(h)}</span><b>${money(h.p)}</b></div></aside>
        <div class="ay-adimlar">${s.adim < 3 ? `<ol>${bas.map((b, i) => `<li ${i === s.adim ? 'aria-current="step"' : ''}>${b}</li>`).join('')}</ol><div class="ay-salonsec">${SALON.map(([id, n]) => btn('sec', `salon:${id}`, n, '', `aria-pressed="${f.salon === id}"`)).join('')}</div>` : ''}${govde}
        ${s.adim < 2 ? `<div class="ay-ileri">${s.adim ? btn('geri', '', L('Geri', 'Back'), 'ay-alti') : ''}${btn('ileri', '', L('Devam', 'Continue'), 'ay-dugme', s.adim === 1 && !f.saat ? 'disabled' : '')}</div>` : s.adim === 2 ? `<div class="ay-ileri">${btn('geri', '', L('Geri', 'Back'), 'ay-alti')}</div>` : ''}</div></div>` };
    }
  },

  act: {
    randevu(s, id) { if (id) s.form.hizmet = id; s.form.saat = null; s.adim = id ? 1 : 0; s.layer = { name: 'randevu' }; },
    uzmanla(s, id) { s.form.uzman = id; s.form.saat = null; s.adim = 0; s.layer = { name: 'randevu' }; },
    salonda(s, id) { s.form.salon = id; s.form.saat = null; s.adim = 0; s.layer = { name: 'randevu' }; },
    sec(s, a) { const [k, v] = a.split(':'); s.form[k] = k === 'gun' || k === 'saat' ? +v : v; if (k !== 'saat' && k !== 'salon') s.form.saat = null; },
    ileri(s) { s.adim++; }, geri(s) { s.adim--; },
    kaydet(s, v) {
      const f = s.form; f.ad = v.ad.trim() || L('Misafir', 'Guest');
      s.randevular.push({ ad: f.ad, hizmet: f.hizmet, uzman: f.uzman, gun: f.gun, saat: f.saat, len: hz(f.hizmet).dk / 60, yeni: true });
      s.gun = f.gun; s.adim = 3;
      return { toast: L('Randevu takvime işlendi', 'Added to the calendar'), panel: true };
    },
    gunSec(s, g) { s.gun = +g; },
    hatirlat(s, ad) { s.hatirlat[ad] = true; return { toast: L(`${ad} için hatırlatma hazır`, `Reminder queued for ${ad}`) }; }
  },

  panel: {
    name: ['Salon yönetimi', 'Salon management'], hint: ['Siteden randevu alın, takvimde yerini alsın.', 'Book on the website and it takes its slot here.'],
    tabs: [['takvim', ['Takvim', 'Calendar']], ['musteri', ['Müşteriler', 'Clients']], ['rapor', ['Rapor', 'Report']]],
    view: {
      takvim: s => { const l = s.randevular.filter(r => r.gun === s.gun); return `<div class="p-bas"><div><h1>${day(s.gun, { weekday: 'long', day: 'numeric', month: 'long' })}</h1><p>${L(`${l.length} randevu, beklenen ciro`, `${l.length} bookings, expected revenue`)} ${money(l.reduce((t, r) => t + hz(r.hizmet).p, 0))}</p></div><div class="ay-pgun">${[0, 1, 2, 3, 4, 5].map(g => btn('gunSec', g, g ? day(g, { weekday: 'short', day: 'numeric' }) : L('Bugün', 'Today'), 'p-dugme', `aria-pressed="${s.gun === g}"`)).join('')}</div></div>
        <div class="kutu ay-takvim"><div class="ay-tsaat">${SAATLER.map((t, i) => `<span style="grid-row:${i + 2}">${saatYaz(t)}</span>`).join('')}</div>${UZMAN.map(u => `<div class="ay-tkol"><h2>${img(u.foto)}${u.ad}</h2>${SAATLER.map((t, i) => `<i style="grid-row:${i + 2}"></i>`).join('')}${l.filter(r => r.uzman === u.id).map(r => `<article class="h-${r.hizmet} ${r.yeni ? 'yeni-kart' : ''}" style="grid-row:${r.saat - 8}/span ${r.len}"><b>${esc(r.ad)}</b><span>${hAd(hz(r.hizmet))}</span></article>`).join('')}</div>`).join('')}</div>`; },
      musteri: s => `<div class="p-bas"><div><h1>${L('Müşteriler', 'Clients')}</h1><p>${L('Yaklaşan randevular ve hatırlatmalar', 'Upcoming bookings and reminders')}</p></div></div><div class="kutu tablo"><table><thead><tr><th>${L('Müşteri', 'Client')}</th><th>${L('Randevu', 'Booking')}</th><th>${L('Durum', 'Status')}</th><th></th></tr></thead><tbody>${s.randevular.filter(r => r.gun > 0).sort((a, b) => a.gun - b.gun || a.saat - b.saat).map(r => `<tr><td><b>${esc(r.ad)}</b><small>${uz(r.uzman).ad}</small></td><td>${hAd(hz(r.hizmet))}<small>${day(r.gun)}, ${saatYaz(r.saat)}</small></td><td>${r.yeni ? tag(L('Siteden geldi', 'From website'), 'yeni') : s.hatirlat[r.ad] ? tag(L('Hatırlatıldı', 'Reminded'), 'iyi') : tag(L('Onaylı', 'Confirmed'))}</td><td class="sag">${btn('hatirlat', esc(r.ad), L('Hatırlat', 'Remind'), 'p-dugme', s.hatirlat[r.ad] ? 'disabled' : '')}</td></tr>`).join('')}</tbody></table></div>`,
      rapor: s => { const n = s.randevular.length - 12; return `<div class="p-bas"><div><h1>${L('Bu hafta', 'This week')}</h1><p>${L('Üç salonun toplamı', 'All three salons')}</p></div></div>${kpi([[L('Randevu', 'Bookings'), num(184 + n)], [L('Online oranı', 'Booked online'), L('%68', '68%')], [L('Gelmeyen', 'No-shows'), L('%3', '3%'), L('hatırlatmadan önce %11', '11% before reminders')], [L('Koltuk doluluğu', 'Chair occupancy'), L('%82', '82%')]])}
        <div class="p-izgara"><div class="s7">${bars(L('Günlük randevu', 'Bookings per day'), [-5, -4, -3, -2, -1, 0].map((g, i) => [day(g, { weekday: 'short' }), [22, 26, 31, 38, 41, 26 + n][i]]))}</div><div class="s5">${ranks(L('Hizmete göre', 'By service'), [[hAd(HIZMET[0]), 64], [hAd(HIZMET[4]), 48], [hAd(HIZMET[1]), 37], [hAd(HIZMET[2]), 22], [hAd(HIZMET[3]), 13]])}</div></div>`; }
    }
  },
  film: {
    title: ['Koltuğa oturmadan önceki o an.', 'That moment before the chair.'], text: ['Salonun sakin ritmini gösteren, yeni müşteri getirmek için kurgulanmış dikey film.', 'A vertical film built to bring in new clients, at the salon’s own calm pace.'],
    post: ['Önce konuşuruz, makas sonra gelir. Bu ayın randevuları açık, bağlantı profilde. #aynasalon', 'We talk first, the scissors come later. This month’s bookings are open, link in bio. #aynasalon'],
    scenes: [{ text: ['Önce konuşuruz.', 'First, we talk.'], shot: ['Makas ve ışıklar', 'Scissors and lights'] }, { text: ['Sonra makas.', 'Then we cut.'], shot: ['Yakın plan kesim', 'Close-up cut'] }, { text: ['Biraz ısı,', 'A little heat,'], shot: ['Fön', 'Blow-dry'] }, { text: ['biraz sabır.', 'a little patience.'], shot: ['Uçlara son dokunuş', 'Last touch on the ends'] }, { text: ['Ve gün ışığı.', 'And daylight.'], shot: ['Pencere önünde', 'By the window'] }, { text: ['Aynadaki sen.', 'You, in the mirror.'], small: ['Nişantaşı, Moda, Urla', 'Nişantaşı, Moda, Urla'], cta: ['Randevu al', 'Book now'], shot: ['Saç savrulur, çağrı', 'Hair flip and the call'] }]
  }
});
