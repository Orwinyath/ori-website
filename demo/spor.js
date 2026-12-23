// Esne: altı kişilik derslerle çalışan pilates ve yoga stüdyosu. Üye dersini ve salondaki yerini seçer;
// eğitmen aynı dersin yoklamasını panelden alır, dersi azalan üyeye tek dokunuşla hatırlatma gider.

const DERS = {
  reformer: { ad: ['Reformer pilates', 'Reformer Pilates'], dk: 50, foto: 'spor/reformer', tr: 'Yaylı yatakta, bel ve karın ağırlıklı çalışma. Yeni başlayanlar için de uygun.', en: 'Spring-loaded bed work for your back and core. Fine for beginners too.' },
  mat: { ad: ['Mat pilates', 'Mat Pilates'], dk: 45, foto: 'spor/egitmen2', tr: 'Yerde, kendi vücut ağırlığınızla. Duruş ve denge için.', en: 'On the floor with your own body weight. Good for posture and balance.' },
  yoga: { ad: ['Vinyasa yoga', 'Vinyasa yoga'], dk: 60, foto: 'spor/yoga', tr: 'Nefesle akan hareketler. Orta tempolu, sonunda dinlenme var.', en: 'Movement that follows the breath. Medium pace, with a rest at the end.' },
  ozel: { ad: ['Birebir ders', 'One-to-one'], dk: 50, foto: 'spor/salon5', tr: 'Eğitmen yalnızca sizinle çalışır. Program size göre hazırlanır.', en: 'The trainer works only with you, on a plan made for you.' }
};
const HOCA = { derya: 'Derya', emir: 'Emir', nehir: 'Nehir' };
const PAKET = [['tek', 'Tek ders', 'Single class', 1, 650], ['sekiz', '8 ders', '8 classes', 8, 4400], ['on2', '12 ders', '12 classes', 12, 6000]];
// [gün, saat, ders, hoca, dolu yerler]
const PROGRAM = [
  [0, '19.00', 'reformer', 'derya', [1, 2, 4, 5]], [0, '20.00', 'yoga', 'nehir', [1, 3, 6]],
  [1, '08.00', 'reformer', 'derya', [2, 3]], [1, '12.30', 'mat', 'emir', [1, 2, 3, 5]], [1, '18.30', 'reformer', 'emir', [1, 2, 3, 4, 5, 6]], [1, '19.30', 'yoga', 'nehir', [2, 4]],
  [2, '09.00', 'mat', 'emir', [1]], [2, '18.00', 'reformer', 'derya', [1, 3, 4, 5, 6]], [2, '19.00', 'reformer', 'derya', [2, 5]],
  [3, '08.00', 'yoga', 'nehir', [4, 5]], [3, '12.30', 'reformer', 'emir', [1, 2, 6]], [3, '19.00', 'mat', 'emir', [1, 2, 3, 4]],
  [4, '10.00', 'reformer', 'derya', [3]], [4, '11.30', 'yoga', 'nehir', [1, 2, 3, 6]], [4, '17.00', 'reformer', 'emir', [2, 3, 4]],
  [5, '10.00', 'reformer', 'derya', [1, 2, 3, 4, 5]], [5, '11.00', 'mat', 'nehir', [2, 3]]
];
const UYELER = ['Aslı K.', 'Berk T.', 'Ceyda M.', 'Defne A.', 'Eren S.', 'Figen Y.'];
const dr = d => DERS[d.tur];
const bosYer = d => 6 - Object.keys(d.yer).length;
const gunAd = (g, uzun) => (g === 0 ? L('Bugün', 'Today') : g === 1 ? L('Yarın', 'Tomorrow') : day(g, { weekday: uzun ? 'long' : 'short' }));
const sayi = n => L(`${n} ders`, `${n} ${n === 1 ? 'class' : 'classes'}`);

ORI.basla({
  id: 'spor', brand: 'Esne', sector: ['Spor ve pilates stüdyosu', 'Fitness and Pilates studio'],
  init: () => ({
    gun: 1, tur: 'hepsi', sec: null, hak: 3, benim: [], ac: 1, sonNo: 100, ciro: 214600, hatir: {},
    ders: PROGRAM.map(([gun, saat, tur, hoca, dolu], id) => ({ id: id + 1, gun, saat, tur, hoca, yer: Object.fromEntries(dolu.map((y, i) => [y, { ad: UYELER[(id + i) % 6], geldi: false }])) })),
    uye: [['Aslı K.', 1, 3], ['Berk T.', 6, 21], ['Ceyda M.', 2, 5], ['Defne A.', 9, 34], ['Eren S.', 0, 2], ['Figen Y.', 4, 12]]
  }),

  site: () => `
    <header class="es-ust"><a href="#es-giris" data-go="es-giris" class="es-logo">esne</a>${menu([go('es-program', L('Ders programı', 'Timetable')), go('es-dersler', L('Dersler', 'Classes')), go('es-paket', L('Fiyatlar', 'Prices')), go('es-studyo', L('Stüdyo', 'Studio'))], go('es-program', L('Yerini ayırt', 'Book a spot'), 'es-dugme'), `0232 000 00 00<br>${L('Alsancak, İzmir', 'Alsancak, İzmir')}`)}${part('hak', 'div', 'es-hak')}${go('es-program', L('Yerini ayırt', 'Book a spot'), 'es-dugme')}${menuBtn()}</header>
    <main>
    <section class="es-giris" id="es-giris"><div><h1>${words(L('Sırtın sana teşekkür edecek.', 'Your back will thank you.'))}</h1><p>${L('Alsancak’ta pilates ve yoga. Her derste en fazla altı kişi, ilk ders bizden.', 'Pilates and yoga in Alsancak. Six people at most, and your first class is free.')}</p>${go('es-program', L('Bu haftanın derslerine bak', 'See this week’s classes'), 'es-dugme')}</div><figure>${img('spor/salon2', L('Reformer üzerinde esneyen bir kadın', 'Woman stretching on a reformer'), '', true)}</figure><figure>${loop('spor/salon-v', '', true)}</figure></section>

    <section class="es-program" id="es-program"><div class="kap">${part('program')}</div></section>

    <section class="es-dersler kap" id="es-dersler"><h2 data-gel>${L('Hangi ders sana göre?', 'Which class suits you?')}</h2>${Object.entries(DERS).map(([id, d], i) => `<article data-gel><figure><div data-kay=".05">${i === 0 ? loop('spor/ders') : i === 2 ? loop('spor/acilis') : img(d.foto, L(...d.ad))}</div></figure><div><h3>${L(...d.ad)}</h3><p>${L(d.tr, d.en)}</p><p class="es-dk">${d.dk} ${L('dakika', 'minutes')}, ${id === 'ozel' ? L('tek kişi', 'just you') : L('en fazla 6 kişi', '6 people at most')}</p>${id === 'ozel' ? go('es-studyo', L('Bizi arayın', 'Give us a call'), 'es-bag') : btn('turGit', id, L('Saatlerine bak', 'See times'), 'es-bag')}</div></article>`).join('')}</section>

    <section class="es-paket" id="es-paket"><div class="kap"><h2 data-gel>${L('Fiyatlar', 'Prices')}</h2>${part('paket')}<p class="es-not">${L('Paketler 90 gün geçerli. Derse 6 saat kalana kadar iptal edersen hakkın geri gelir.', 'Packs last 90 days. Cancel up to 6 hours before and you get the class back.')}</p></div></section>

    <section class="es-studyo" id="es-studyo"><figure>${img('spor/karanlik', L('Tuğla duvarlı, büyük pencereli stüdyo', 'Studio with brick walls and tall windows'))}</figure><div><h2 data-gel>${L('Kordon’a iki sokak', 'Two streets from the Kordon')}</h2><ul data-gel>${[['Duş, havlu ve dolap var', 'Showers, towels and lockers'], ['Kaymaz çorabı içeriden alabilirsin', 'Grip socks available at the desk'], ['Bisikletini avluya bırakabilirsin', 'Leave your bike in the courtyard'], ['Hamileler ve 60 yaş üstü için ayrı saatler', 'Separate hours for pregnancy and over-60s']].map(x => `<li>${icon('onay')}${L(...x)}</li>`).join('')}</ul><p data-gel>${L('Alsancak, 1453. Sokak, İzmir', '1453 Sokak, Alsancak, İzmir')}<br>0232 000 00 00<br>${L('Her gün 07.30–21.30', 'Every day 07:30–21:30')}</p></div></section>

    <section class="es-yorum kap">${[['Ceyda M.', L('Yazılımcı', 'Software developer'), L('Altı kişi olunca hoca herkesi tek tek düzeltiyor. İki ayda bel ağrım çok azaldı.', 'With only six people the trainer corrects everyone. My back pain has eased a lot in two months.')], ['Berk T.', L('Aşçı', 'Chef'), L('Vardiyam değişince dersi telefondan başka güne alıyorum, kimseyi aramam gerekmiyor.', 'When my shift changes I move my class on my phone. No need to call anyone.')]].map(([n, i, t]) => `<blockquote data-gel><p>${t}</p><footer>${n}, ${i}</footer></blockquote>`).join('')}</section>
    <section class="es-son">${loop('spor/nefes', 'dolu')}<div><h2 data-gel>${L('İlk ders bizden.', 'Your first class is free.')}</h2>${go('es-program', L('Yerini ayırt', 'Book a spot'), 'es-dugme')}</div></section>
    </main>
    <footer class="es-alt"><div class="kap"><span class="es-logo">esne</span><span>Alsancak, İzmir</span><span>0232 000 00 00</span></div></footer>`,

  parts: {
    hak: s => `<b>${s.hak}</b> ${L('ders hakkın var', s.hak === 1 ? 'class left' : 'classes left')}`,
    program: s => {
      const l = s.ders.filter(d => d.gun === s.gun && (s.tur === 'hepsi' || d.tur === s.tur));
      return `<div class="es-pbas"><h2>${L('Ders programı', 'Timetable')}</h2><div class="es-filtre">${[['hepsi', L('Hepsi', 'All')], ...['reformer', 'mat', 'yoga'].map(t => [t, L(...DERS[t].ad)])].map(([id, n]) => btn('tur', id, n, '', `aria-pressed="${s.tur === id}"`)).join('')}</div></div>
      <div class="es-gunler">${[0, 1, 2, 3, 4, 5].map(g => btn('gun', g, `${gunAd(g)}<b>${day(g, { day: 'numeric' })}</b>`, '', `aria-pressed="${s.gun === g}"`)).join('')}</div>
      ${s.benim.length ? `<div class="es-benim">${s.benim.map(b => { const d = s.ders.find(x => x.id === b.ders); return `<p>${icon('onay')}<span><b>${gunAd(d.gun, true)} ${d.saat}, ${L(...dr(d).ad)}</b> ${L(`${b.yer} numaralı yer senin`, `spot ${b.yer} is yours`)}</span>${btn('iptal', b.ders, L('İptal et', 'Cancel'))}</p>`; }).join('')}</div>` : ''}
      <ul class="es-dliste">${l.map(d => { const n = bosYer(d), b = s.benim.some(x => x.ders === d.id); return `<li>${btn('dersAc', d.id, `<strong>${d.saat}</strong><span><b>${L(...dr(d).ad)}</b><small>${HOCA[d.hoca]}, ${dr(d).dk} ${L('dakika', 'minutes')}</small></span><span class="es-nokta" aria-hidden="true">${[1, 2, 3, 4, 5, 6].map(y => `<i class="${d.yer[y] ? 'dolu-yer' : ''}"></i>`).join('')}</span><em>${b ? L('Yerin ayrıldı', 'You’re in') : n ? L(`${n} yer var`, `${n} ${n === 1 ? 'spot' : 'spots'} left`) : L('Dolu', 'Full')}</em>`, b ? 'benim' : '', n && !b ? '' : 'disabled')}</li>`; }).join('') || `<li class="es-yok">${L('Bu gün için ders yok, başka bir gün seç.', 'No classes that day. Try another one.')}</li>`}</ul>`;
    },
    paket: s => `<div class="es-paketler">${PAKET.map(([id, tr, en, n, p]) => `<article><h3>${L(tr, en)}</h3><p class="es-fiyat">${money(p)}</p><p>${n > 1 ? L(`Ders başı ${money(p / n)}`, `${money(p / n)} per class`) : L('Denemek için', 'To try it out')}</p>${btn('paketAl', id, L('Satın al', 'Buy'), 'es-dugme')}</article>`).join('')}</div>`
  },

  layers: {
    yer: s => {
      const d = s.ders.find(x => x.id === s.layer.id), mat = d.tur !== 'reformer';
      if (s.layer.ok) return { type: 'pencere es-pencere', label: L('Yerin hazır', 'You’re booked'), html: `<div class="es-tamam">${img('spor/salon1')}<div><h2>${L('Yerin hazır!', 'You’re booked!')}</h2><p>${gunAd(d.gun, true)} ${d.saat}, ${L(...dr(d).ad)}<br>${L(`${s.layer.ok} numaralı yer`, `Spot ${s.layer.ok}`)}, ${HOCA[d.hoca]}</p><p>${L('On dakika önce gel, kaymaz çorabını unutma. Ders saatinden iki saat önce mesajla hatırlatırız.', 'Come ten minutes early and bring grip socks. We’ll text you two hours before.')}</p>${btn('close', '', L('Tamam', 'Done'), 'es-dugme')}</div></div>` };
      return { type: 'pencere es-pencere', label: L('Yerini seç', 'Choose your spot'), html: `<div class="es-yersec"><h2>${L('Nerede çalışmak istersin?', 'Where would you like to be?')}</h2><p>${gunAd(d.gun, true)} ${d.saat}, ${L(...dr(d).ad)}, ${HOCA[d.hoca]}</p>
        <div class="es-salon ${mat ? 'mat' : ''}"><span class="es-hoca">${HOCA[d.hoca]}</span>${[1, 2, 3, 4, 5, 6].map(y => btn('yer', y, `<i></i><b>${y}</b>`, '', `aria-pressed="${s.sec === y}" aria-label="${L(`${y} numaralı yer`, `Spot ${y}`)}${d.yer[y] ? L(', dolu', ', taken') : ''}" ${d.yer[y] ? 'disabled' : ''}`)).join('')}<small>${L('Pencere tarafı', 'Window side')}</small></div>
        <footer><p>${s.hak ? L(`1 ders hakkın kullanılacak, ${s.hak - 1} kalacak.`, `Uses 1 class, ${s.hak - 1} left after this.`) : L('Ders hakkın bitti. Tek ders eklenecek.', 'You’re out of classes. A single class will be added.')}</p>${btn('ayir', '', s.sec ? `${L('Yerimi ayırt', 'Book my spot')}${s.hak ? '' : `, ${money(650)}`}` : L('Bir yer seç', 'Choose a spot'), 'es-dugme', s.sec ? '' : 'disabled')}</footer></div>` };
    }
  },

  act: {
    gun(s, g) { s.gun = +g; }, tur(s, t) { s.tur = t; }, yer(s, y) { s.sec = +y; },
    turGit(s, t) { s.tur = t; s.gun = s.ders.find(d => d.gun >= 1 && d.tur === t && bosYer(d)).gun; document.getElementById('es-program').scrollIntoView(); },
    dersAc(s, id) { s.sec = null; s.layer = { name: 'yer', id: +id }; },
    ayir(s) {
      const d = s.ders.find(x => x.id === s.layer.id), y = s.sec;
      d.yer[y] = { ad: L('Nur A.', 'Emma W.'), geldi: false, yeni: true };
      if (s.hak) s.hak--; else s.ciro += 650;
      s.benim.push({ ders: d.id, yer: y }); s.ac = d.id; s.pgun = d.gun; s.layer = { name: 'yer', id: d.id, ok: y };
      return { toast: L('Yerin ayrıldı', 'Your spot is booked'), panel: true };
    },
    iptal(s, id) { const i = s.benim.findIndex(b => b.ders === +id), b = s.benim.splice(i, 1)[0]; delete s.ders.find(d => d.id === b.ders).yer[b.yer]; s.hak++; return { toast: L('İptal edildi, ders hakkın geri geldi', 'Cancelled, your class is back in your pack') }; },
    paketAl(s, id) { const p = PAKET.find(x => x[0] === id); s.hak += p[3]; s.ciro += p[4]; return { toast: L(`${p[3]} ders eklendi (örnek satış)`, `${sayi(p[3])} added (sample purchase)`) }; },
    pgun(s, g) { s.pgun = +g; s.ac = s.ders.find(d => d.gun === +g).id; }, ac(s, id) { s.ac = +id; },
    geldi(s, y) { const k = s.ders.find(d => d.id === s.ac).yer[y]; k.geldi = !k.geldi; k.yeni = false; },
    hatirlat(s, i) { s.hatir[i] = true; return { toast: L(`${s.uye[i][0]} için mesaj gönderildi`, `Message sent to ${s.uye[i][0]}`) }; }
  },

  panel: {
    name: ['Stüdyo yönetimi', 'Studio management'], hint: ['3 eğitmen, 6 reformer. Her gün 07.30–21.30.', '3 trainers, 6 reformers. Every day 07:30–21:30.'],
    tabs: [['ders', ['Dersler', 'Classes'], s => s.ders.filter(d => d.gun === 0).length], ['uye', ['Üyeler', 'Members'], s => s.uye.filter((u, i) => u[1] < 3 && !s.hatir[i]).length], ['gelir', ['Gelir', 'Income']]],
    view: {
      ders: s => { const g = s.pgun ?? 1, l = s.ders.filter(d => d.gun === g), d = s.ders.find(x => x.id === s.ac && x.gun === g) || l[0], dolu = l.reduce((t, x) => t + 6 - bosYer(x), 0); return `<div class="p-bas"><div><h1>${gunAd(g, true)}, ${day(g, { day: 'numeric', month: 'long' })}</h1><p>${L(`${l.length} ders, ${l.length * 6} yerin ${dolu} tanesi dolu`, `${l.length} classes, ${dolu} of ${l.length * 6} spots taken`)}</p></div><div class="es-pgun">${[0, 1, 2, 3, 4, 5].map(x => btn('pgun', x, day(x, { weekday: 'short' }), 'p-dugme', `aria-pressed="${g === x}"`)).join('')}</div></div>
        <div class="p-izgara"><div class="kutu s5"><ul class="es-pders">${l.map(x => `<li>${btn('ac', x.id, `<b>${x.saat}</b><span>${L(...dr(x).ad)}<small>${HOCA[x.hoca]}</small></span><em>${6 - bosYer(x)}/6</em><i style="width:${(6 - bosYer(x)) / 6 * 100}%"></i>`, '', `aria-pressed="${x === d}"`)}</li>`).join('')}</ul></div>
        <div class="kutu s7"><h2>${d.saat} ${L(...dr(d).ad)}</h2><ul class="liste">${[1, 2, 3, 4, 5, 6].map(y => { const k = d.yer[y]; return `<li class="${k?.yeni ? 'yeni-kart' : ''}"><b class="es-pyer">${y}</b><div>${k ? `<b>${esc(k.ad)}</b>${k.yeni ? `<small>${L('Az önce siteden yer ayırdı', 'Just booked on the website')}</small>` : ''}` : `<span class="es-pbos">${L('Boş', 'Free')}</span>`}</div>${k ? btn('geldi', y, k.geldi ? L('Geldi', 'Here') : L('Geldi işaretle', 'Mark as here'), `p-dugme ${k.geldi ? 'ana' : ''}`, `aria-pressed="${k.geldi}"`) : ''}</li>`; }).join('')}</ul></div></div>`; },
      uye: s => `<div class="p-bas"><div><h1>${L('Üyeler', 'Members')}</h1><p>${L('Dersi azalanlar üstte', 'Running low first')}</p></div></div><div class="kutu"><ul class="liste">${s.uye.map((u, i) => [u, i]).sort((a, b) => a[0][1] - b[0][1]).map(([[ad, n, g], i]) => `<li><div><b>${ad}</b><small>${n ? L(`${n} dersi kaldı, ${g} gün içinde bitiyor`, `${sayi(n)} left, expires in ${g} days`) : L('Dersi bitti', 'No classes left')}</small></div>${n > 2 ? tag(L('Devam ediyor', 'Active'), 'iyi') : s.hatir[i] ? tag(L('Mesaj gönderildi', 'Message sent'), 'yeni') : `${tag(n ? L('Azaldı', 'Low') : L('Bitti', 'Finished'), n ? 'dikkat' : 'kotu')}${btn('hatirlat', i, L('Yenileme mesajı gönder', 'Send renewal message'), 'p-dugme ana')}`}</li>`).join('')}</ul></div>`,
      gelir: s => `<div class="p-bas"><div><h1>${L('Bu ay', 'This month')}</h1></div></div>${kpi([[L('Gelir', 'Income'), money(s.ciro)], [L('Aktif üye', 'Active members'), 138], [L('Ortalama doluluk', 'Average occupancy'), L('%78', '78%'), L('geçen ay %71', '71% last month')]])}<div class="p-izgara"><div class="s7">${bars(L('Aylık gelir', 'Income per month'), [168000, 181500, 176200, 193800, 201400, s.ciro].map((v, i) => [month(i - 5), v]), money)}</div><div class="s5">${ranks(L('En dolu saatler', 'Busiest times'), [['19.00', 96], ['18.30', 92], ['08.00', 81], ['12.30', 68], ['10.00', 54]], n => L(`%${n}`, `${n}%`))}</div></div>`
    }
  },
  film: {
    title: ['Esne: ilk ders bizden', 'Esne: your first class is free'], text: ['Alsancak ve çevresinde masa başında çalışanlara gösterilir. Son ekrandan ders programına geçilir.', 'Shown to office workers in and around Alsancak. The last screen leads to the timetable.'],
    muzik: 'Inspired',
    ses: ['Bütün gün masa başında mısın? Sırtın bir mola istiyor. Esne’de dersler en fazla altı kişi, eğitmenin hep yanında. Telefondan yerini ayırt, matını biz hazırlayalım. İlk dersin bizden.', 'Sitting at a desk all day? Your back wants a break. At Esne, classes are six people at most, so your trainer is always close by. Book your spot on your phone, and we’ll set up the mat. Your first class is on us.'],
    post: ['Sırtın bir mola istiyor 🧡 Altı kişilik pilates ve yoga dersleri, Alsancak’ta. İlk ders bizden, yer ayırtmak için link profilde. #esnestudyo #izmirpilates', 'Your back wants a break 🧡 Pilates and yoga for six people at a time, in Alsancak. First class free, book at the link in bio. #esnestudio #izmir'],
    scenes: [{ text: ['Bütün gün masa başında mısın?', 'At a desk all day?'], shot: ['Stüdyo', 'The studio'] }, { text: ['Sırtına bir mola ver', 'Give your back a break'], shot: ['Yoga dersi', 'Yoga class'] }, { text: ['En fazla altı kişi', 'Six people at most'], shot: ['Reformer dersi', 'Reformer class'] }, { text: ['Eğitmenin hep yanında', 'Your trainer is right there'], shot: ['Nefes', 'Breathing'] }, { text: ['Yerini telefondan ayırt', 'Book on your phone'], shot: ['Esneme', 'Stretching'] }, { text: ['İlk ders bizden', 'First class free'], small: ['Alsancak, İzmir', 'Alsancak, İzmir'], cta: ['Yerini ayırt', 'Book a spot'], shot: ['Grup dersi', 'Group class'] }]
  }
});
