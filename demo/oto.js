// Rölanti: üç ustalı mahalle servisi. Fiyat araç sınıfına göre baştan yazılır; ek iş çıkarsa
// müşteri fotoğrafı ve fiyatı telefonunda görüp onaylar, onay ustanın iş emrine düşer.

const SINIF = [['kucuk', 'Küçük', 'Small', 'Clio, i20, Egea', 1], ['orta', 'Orta', 'Medium', 'Corolla, Megane, Civic', 1.2], ['buyuk', 'SUV ve büyük', 'SUV and large', 'Tucson, Passat, Duster', 1.45]];
const IS = [
  { id: 'bakim', ad: ['Periyodik bakım', 'Regular service'], p: 4800, dk: 120, foto: 'oto/yag', tr: 'Motor yağı, yağ filtresi, hava ve polen filtresi değişir. 24 nokta kontrol edilir.', en: 'Engine oil, oil filter, air and cabin filters replaced, plus a 24-point check.' },
  { id: 'fren', ad: ['Ön fren balatası', 'Front brake pads'], p: 3600, dk: 90, foto: 'oto/fren', tr: 'Balatalar değişir, diskler ölçülür, fren hidroliği kontrol edilir.', en: 'New pads, discs measured, brake fluid checked.' },
  { id: 'lastik', ad: ['Lastik değişimi ve balans', 'Tyre change and balancing'], p: 1600, dk: 45, foto: 'oto/lastik', tr: 'Dört lastik sökülür, takılır, balansı yapılır. Lastiklerinizi saklayabiliriz.', en: 'Four tyres swapped and balanced. We can store your other set.' },
  { id: 'aku', ad: ['Akü değişimi', 'Battery replacement'], p: 4200, dk: 30, foto: 'oto/motor', tr: 'Yeni akü takılır, şarj sistemi ölçülür. Eski akünüzü biz geri dönüşüme veririz.', en: 'New battery fitted, charging system tested. We recycle the old one.' },
  { id: 'klima', ad: ['Klima bakımı', 'Air-con service'], p: 1900, dk: 60, foto: 'oto/detay', tr: 'Gaz tamamlanır, kaçak aranır, kanallar temizlenir.', en: 'Gas topped up, leaks checked, vents cleaned.' }
];
const ASAMA = [['Randevulu', 'Booked'], ['Sırada', 'Waiting'], ['Liftte', 'On the lift'], ['Hazır', 'Ready']];
const SAATLER = ['09.00', '10.30', '12.00', '14.00', '15.30'];
// Önümüzdeki dört çalışma günü; pazar kapalı, cumartesi 15.00’te kapanıyor
const haftaGun = g => new Date(Date.now() + g * 864e5).getDay();
const GUNLER = [1, 2, 3, 4, 5].filter(haftaGun).slice(0, 4);
const kapali = (s, t) => (haftaGun(s.f.gun) === 6 && t > '14.00') || s.arac.some(a => a.gun === s.f.gun && a.saat === t);
const isi = id => IS.find(i => i.id === id);
const kat = id => SINIF.find(x => x[0] === id)[4];
const tutar = (s, id) => Math.round(isi(id).p * kat(s.f.sinif) / 50) * 50;
const toplamF = s => s.f.isler.reduce((t, id) => t + tutar(s, id), 0);
const sure = dk => (dk < 60 ? L(`${dk} dk`, `${dk} min`) : L(`${num(dk / 60)} saat`, `${num(dk / 60)} h`));
const isTop = a => a.tutar + (a.ek?.durum === 'onay' ? a.ek.p : 0);
const plaka = (p, cls = '') => `<span class="rl-plaka ${cls}"><i>TR</i>${esc(p)}</span>`;
const sen = s => s.arac.find(a => a.no === s.izle);

ORI.basla({
  id: 'oto', brand: 'Rölanti', sector: ['Oto servis', 'Car service'],
  init: () => ({
    f: { sinif: 'orta', isler: ['bakim'], gun: GUNLER[0], saat: '10.30' }, tamam: null, izle: 412, sonNo: 415, soru: 0, ciro: 318400,
    arac: [
      { no: 412, plaka: '34 RLN 07', araba: 'Renault Megane', kim: ['Selin A.', 'Selin A.'], isler: ['bakim'], tutar: 5750, asama: 2, usta: 'Hakan', gun: 0, saat: '09.00', ek: { ad: ['Ön fren balatası bitmek üzere', 'Front brake pads nearly worn out'], p: 4300, durum: 'soruldu', foto: 'oto/filtre' } },
      { no: 409, plaka: '34 KTM 218', araba: 'Hyundai i20', kim: ['Orhan T.', 'Orhan T.'], isler: ['aku'], tutar: 4200, asama: 3, usta: 'Murat', gun: 0, saat: '09.00' },
      { no: 413, plaka: '06 ANK 54', araba: 'VW Passat', kim: ['Deniz K.', 'Deniz K.'], isler: ['fren', 'klima'], tutar: 7950, asama: 2, usta: 'Murat', gun: 0, saat: '10.30' },
      { no: 414, plaka: '34 PZR 90', araba: 'Dacia Duster', kim: ['Ferhat Y.', 'Ferhat Y.'], isler: ['lastik'], tutar: 2300, asama: 1, usta: '', gun: 0, saat: '12.00' }
    ],
    parca: [['Yağ filtresi', 'Oil filters', 14, 6], ['5W-30 motor yağı (4 L)', '5W-30 oil (4 L)', 5, 8], ['Ön balata takımı', 'Front brake pad sets', 7, 4], ['60 Ah akü', '60 Ah batteries', 2, 3], ['Polen filtresi', 'Cabin filters', 19, 6]], istendi: {}
  }),

  site: () => `
    <header class="rl-ust"><a href="#rl-giris" data-go="rl-giris" class="rl-logo">Rölanti</a>${menu([go('rl-fiyat', L('Fiyatlar', 'Prices')), go('rl-aracim', L('Aracım nerede?', 'Where’s my car?')), go('rl-servis', L('Servisimiz', 'Our garage')), go('rl-soru', L('Sorular', 'Questions'))], go('rl-fiyat', L('Randevu al', 'Book a slot'), 'rl-dugme'), `0216 000 00 00<br>${L('Hafta içi 08.30–18.30, cumartesi 09.00–15.00', 'Mon–Fri 08:30–18:30, Sat 09:00–15:00')}`)}<a class="rl-tel" href="#rl-soru" data-go="rl-soru">${icon('tel')}0216 000 00 00</a>${go('rl-fiyat', L('Randevu al', 'Book a slot'), 'rl-dugme')}${menuBtn()}</header>
    <main>
    <section class="rl-giris" id="rl-giris"><div class="rl-gorsel">${loop('oto/acilis', 'dolu', true)}</div><div class="rl-baslik"><h1>${words(L('Fiyatı baştan bilin, işi siz onaylayın.', 'Know the price first. Approve every job.'))}</h1><p>${L('Kadıköy’de bakım, fren, lastik ve akü. Aynı gün teslim.', 'Servicing, brakes, tyres and batteries in Kadıköy. Same-day return.')}</p></div></section>

    <section class="rl-fiyat kap" id="rl-fiyat">${part('fiyat')}</section>

    <section class="rl-aracim" id="rl-aracim"><div class="kap"><div class="rl-ayazi"><h2 data-gel>${L('Aracınız serviste mi? Buradan bakın.', 'Is your car with us? Check on it here.')}</h2><p data-gel>${L('Usta ek bir sorun görürse fotoğrafını çekip size gönderir. Fiyatı görürsünüz, onaylamadığınız işe başlanmaz.', 'If the mechanic finds something else, you get a photo and a price. Nothing starts until you approve it.')}</p></div>${part('aracim')}</div></section>

    <section class="rl-servis" id="rl-servis"><figure class="genis" data-gel="perde">${img('oto/lift', L('Liftte beyaz bir araç, geniş ve temiz atölye', 'White car on a lift in a wide, clean workshop'))}</figure><div class="kap"><h2 data-gel>${L('İki lift, üç usta, 2009’dan beri Hasanpaşa’dayız.', 'Two lifts, three mechanics, in Hasanpaşa since 2009.')}</h2><div class="rl-uclu"><figure data-gel>${loop('oto/fren-v')}<figcaption>${L('Eski parçayı saklarız, teslimde görürsünüz.', 'We keep the old part so you can see it.')}</figcaption></figure><figure data-gel style="--i:1">${img('oto/usta', L('Elinde iş emriyle gülümseyen usta', 'Smiling mechanic holding a job sheet'))}<figcaption>${L('Hakan Usta, 22 yıldır bu işte.', 'Hakan has been doing this for 22 years.')}</figcaption></figure><figure data-gel style="--i:2">${loop('oto/el')}<figcaption>${L('Yaptığımız işe ve takılan parçaya 1 yıl garanti.', 'One-year warranty on parts and labour.')}</figcaption></figure></div></div></section>

    <section class="rl-yorum kap"><h2 data-gel>${L('Müşterilerimiz ne diyor?', 'What customers say')}</h2><ul>${[['Selin A.', 'Renault Megane', L('Balatanın fotoğrafını gönderdiler, gerçekten bitmiş. Telefondan onayladım, akşam aldım.', 'They sent me a photo of the pads and they really were gone. Approved it on my phone and picked it up that evening.')], ['Orhan T.', 'Hyundai i20', L('Sitede yazan fiyatla ödediğim fiyat aynıydı.', 'I paid exactly the price on the website.')], ['Merve D.', 'Honda Civic', L('Cumartesi açık olmaları çok işime yaradı. Bekleme yeri küçük ama çayı güzel.', 'Being open on Saturdays really helps. The waiting area is small but the tea is good.')]].map(([n, a, t], i) => `<li data-gel style="--i:${i}"><p>${t}</p><b>${n}</b><small>${a}</small></li>`).join('')}</ul></section>

    <section class="rl-soru kap" id="rl-soru"><div><h2 data-gel>${L('Sık sorulanlar', 'Common questions')}</h2><p>${L('Hasanpaşa, Kurbağalıdere Cd. Kadıköy', 'Kurbağalıdere Cd., Hasanpaşa, Kadıköy')}<br>${L('Hafta içi 08.30–18.30', 'Mon–Fri 08:30–18:30')}<br>${L('Cumartesi 09.00–15.00', 'Sat 09:00–15:00')}</p><p class="rl-buyuktel">0216 000 00 00</p></div>${part('sorular')}</section>
    <section class="rl-son">${img('oto/gece', '', 'dolu')}<div class="kap"><h2 data-gel>${L('Sabah bırakın, akşam alın.', 'Drop it off in the morning, drive home tonight.')}</h2>${go('rl-fiyat', L('Randevu al', 'Book a slot'), 'rl-dugme')}</div></section>
    </main>
    <footer class="rl-alt"><div class="kap"><span class="rl-logo">Rölanti</span><span>Hasanpaşa, Kadıköy</span><span>0216 000 00 00</span></div></footer>`,

  parts: {
    fiyat: s => {
      const f = s.f;
      if (s.tamam) return `<div class="rl-kart rl-oldu"><div><h2>${L('Randevunuz alındı', 'You’re booked in')}</h2><p>${day(s.tamam.gun, { weekday: 'long', day: 'numeric', month: 'long' })}, ${s.tamam.saat}</p>${plaka(s.tamam.plaka, 'buyuk')}<p>${L('Aracınızın durumunu aşağıdan izleyebilirsiniz.', 'You can follow your car’s progress below.')}</p></div><div>${go('rl-aracim', L('Aracımı izle', 'Follow my car'), 'rl-dugme')}${btn('yeniden', '', L('Yeni randevu', 'New booking'), 'rl-bag')}</div></div>`;
      return `<div class="rl-kart"><div class="rl-sec"><h2>${L('Aracınız hangi boyda?', 'What size is your car?')}</h2><div class="rl-sinif">${SINIF.map(([id, tr, en, ornek]) => btn('sinif', id, `<b>${L(tr, en)}</b><small>${ornek}</small>`, '', `aria-pressed="${f.sinif === id}"`)).join('')}</div>
        <h2>${L('Ne yaptırmak istiyorsunuz?', 'What do you need done?')}</h2><ul class="rl-isler">${IS.map(i => `<li>${btn('is', i.id, `${img(i.foto)}<span><b>${L(...i.ad)}</b><small>${L(i.tr, i.en)}</small></span><em>${money(tutar(s, i.id))}<small>${sure(i.dk)}</small></em><i>${icon('onay')}</i>`, '', `aria-pressed="${f.isler.includes(i.id)}"`)}</li>`).join('')}</ul></div>
        <aside><h2>${L('Ne zaman getirirsiniz?', 'When can you bring it?')}</h2><div class="rl-gun">${GUNLER.map(g => btn('gun', g, `<small>${day(g, { weekday: 'short' })}</small>${day(g, { day: 'numeric' })}`, '', `aria-pressed="${f.gun === g}" aria-label="${day(g, { weekday: 'long', day: 'numeric', month: 'long' })}"`)).join('')}</div><div class="rl-saat">${SAATLER.map(t => btn('saat', t, t, '', `aria-pressed="${f.saat === t}" ${kapali(s, t) ? 'disabled' : ''}`)).join('')}</div>
          <form data-submit="ayirt"><label for="rlPlaka">${L('Plakanız', 'Your number plate')}</label><span class="rl-plaka giris"><i>TR</i><input id="rlPlaka" name="plaka" maxlength="11" placeholder="34 ABC 123" autocomplete="off" autocapitalize="characters"></span>
          <dl><div><dt>${L('Toplam, parça dahil', 'Total, parts included')}</dt><dd>${money(toplamF(s))}</dd></div><div><dt>${L('Tahmini süre', 'Estimated time')}</dt><dd>${sure(f.isler.reduce((t, id) => t + isi(id).dk, 0))}</dd></div></dl>
          <button class="rl-dugme" ${f.isler.length && f.saat ? '' : 'disabled'}>${!f.saat ? L('Başka bir gün seçin', 'Choose another day') : f.isler.length ? L('Randevuyu onayla', 'Confirm booking') : L('Bir iş seçin', 'Choose a job')}</button><small>${L('Ödeme teslimde. (Örnek sitedir, randevu oluşturulmaz.)', 'Pay on collection. (Sample site, no booking is made.)')}</small></form></aside></div>`;
    },
    aracim: s => {
      const a = sen(s), ek = a.ek;
      return `<div class="rl-takip"><div class="rl-tust">${plaka(a.plaka, 'buyuk')}<p><b>${a.araba}</b>${a.isler.map(i => L(...isi(i).ad)).join(', ')}</p></div>
        <ol>${ASAMA.map((x, i) => `<li class="${i < a.asama ? 'bitti' : ''}" ${i === a.asama ? 'aria-current="step"' : ''}><i>${i < a.asama ? icon('onay') : i + 1}</i>${L(...x)}</li>`).join('')}</ol>
        ${ek ? `<article class="rl-ek ${ek.durum}">${img(ek.foto, L('Ustanın gönderdiği fotoğraf', 'Photo sent by the mechanic'))}<div><h3>${L(...ek.ad)}</h3><p>${ek.durum === 'soruldu' ? L('Balata 2 mm kalmış. 3–4 bin kilometre daha gider, sonra diske zarar verir. Bugün değiştirirsek araç yine akşama hazır olur.', 'The pads are down to 2 mm. They’ll last another 3,000–4,000 km, then start damaging the disc. If we do it today your car is still ready this evening.') : ek.durum === 'onay' ? L('Onayladınız. Hakan Usta bugün değiştiriyor.', 'You approved this. Hakan is doing it today.') : L('Şimdi yapılmayacak. Bir sonraki bakımda yeniden bakarız.', 'We’ll leave it for now and check again at your next service.')}</p>${ek.durum === 'soruldu' ? `<div class="rl-ekbtn">${btn('ekOnay', '', L(`${money(ek.p)} onayla`, `Approve ${money(ek.p)}`), 'rl-dugme')}${btn('ekRed', '', L('Şimdi değil', 'Not now'), 'rl-bag')}</div>` : ''}</div></article>` : ''}
        <p class="rl-ttop"><span>${a.asama === 3 ? L('Hazır, 18.30’a kadar alabilirsiniz', 'Ready to collect until 18:30') : a.gun ? `${day(a.gun, { weekday: 'long', day: 'numeric', month: 'long' })}, ${a.saat}` : L('Bugün 17.30 gibi hazır olur', 'Should be ready around 17:30 today')}</span><b>${money(isTop(a))}</b></p></div>`;
    },
    sorular: s => `<ul class="rl-sorular">${[[L('Kendi parçamı getirebilir miyim?', 'Can I bring my own parts?'), L('Getirebilirsiniz. O durumda yalnızca işçilik alırız, garanti de yalnızca işçiliği kapsar.', 'Yes. We’ll only charge labour, and the warranty covers labour only.')], [L('Aracımın garantisi bozulur mu?', 'Will this affect my car’s warranty?'), L('Üreticinin istediği yağı ve parçayı kullanırız, yaptığımız işi faturada tek tek yazarız. Aracınızın garanti şartlarını yine de kontrol edin.', 'We use the oil and parts your manufacturer asks for and list every job on the invoice. Do check your car’s own warranty terms too.')], [L('Beklerken ne yapabilirim?', 'What can I do while I wait?'), L('İçeride oturabilir ya da anahtarı bırakıp gidebilirsiniz. Araç hazır olunca mesaj göndeririz.', 'Sit inside, or leave the key and go. We’ll message you when it’s ready.')], [L('Taksit var mı?', 'Can I pay in instalments?'), L('Kredi kartına üç taksit yapıyoruz.', 'Yes, three instalments on a credit card.')]].map(([q, c], i) => `<li class="${s.soru === i ? 'acik' : ''}">${btn('soru', i, `${q}<i></i>`, '', `aria-expanded="${s.soru === i}"`)}<div><p>${c}</p></div></li>`).join('')}</ul>`
  },
  layers: {},

  act: {
    sinif(s, id) { s.f.sinif = id; }, gun(s, g) { s.f.gun = +g; if (!s.f.saat || kapali(s, s.f.saat)) s.f.saat = SAATLER.find(t => !kapali(s, t)) || ''; }, saat(s, t) { s.f.saat = t; }, yeniden(s) { s.tamam = null; }, soru(s, i) { s.soru = s.soru === +i ? -1 : +i; },
    is(s, id) { const l = s.f.isler; if (l.includes(id)) l.splice(l.indexOf(id), 1); else l.push(id); },
    ayirt(s, v) {
      const p = v.plaka.trim().toUpperCase() || '34 ABC 123';
      const a = { no: s.sonNo++, plaka: p, araba: { kucuk: 'Fiat Egea', orta: 'Toyota Corolla', buyuk: 'Hyundai Tucson' }[s.f.sinif], kim: ['Yeni müşteri', 'New customer'], isler: [...s.f.isler], tutar: toplamF(s), asama: 0, usta: '', gun: s.f.gun, saat: s.f.saat, yeni: true };
      s.arac.unshift(a); s.izle = a.no; s.tamam = a;
      s.f.saat = SAATLER.find(t => !kapali(s, t)) || '';
      return { toast: L('Randevunuz alındı', 'You’re booked in'), panel: true };
    },
    ekOnay(s) { const a = sen(s); a.ek.durum = 'onay'; a.yeni = true; return { toast: L('Onayınız ustaya iletildi', 'Your approval was sent to the mechanic'), panel: true }; },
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
        <div class="rl-pano">${ASAMA.map((x, n) => `<section><h2>${L(...x)}<b>${l.filter(a => a.asama === n).length}</b></h2>${l.filter(a => a.asama === n).map(a => `<article class="${a.yeni ? 'yeni-kart' : ''}">${plaka(a.plaka)}<b>${a.araba}</b><p>${a.isler.map(i => L(...isi(i).ad)).join(', ')}</p>${a.ek ? `<p class="rl-pek">${L(...a.ek.ad)}<br>${a.ek.durum === 'soruldu' ? tag(L('Müşteriye soruldu', 'Asked the customer'), 'dikkat') : a.ek.durum === 'onay' ? tag(L(`Onaylandı, +${money(a.ek.p)}`, `Approved, +${money(a.ek.p)}`), 'iyi') : tag(L('Müşteri istemedi', 'Customer said no'), 'kotu')}</p>` : ''}<footer><span>${a.gun ? `${day(a.gun)} ${a.saat}` : a.usta || L('Usta atanmadı', 'No mechanic yet')}</span><strong>${money(isTop(a))}</strong></footer>${n < 3 ? btn('ilerlet', a.no, [L('Araç geldi', 'Car arrived'), L('Lifte al', 'Put on lift'), L('Hazır işaretle', 'Mark ready')][n], 'p-dugme ana') : btn('teslim', a.no, L('Tahsil et, teslim et', 'Take payment, hand over'), 'p-dugme ana')}${n === 2 && !a.ek ? btn('ekSor', a.no, L('Ek iş için fotoğraf gönder', 'Send photo of extra work'), 'p-dugme') : ''}</article>`).join('') || `<p class="bos">${L('Araç yok', 'No cars')}</p>`}</section>`).join('')}</div>`; },
      parca: s => `<div class="p-bas"><div><h1>${L('Parçalar', 'Parts')}</h1><p>${L('Azalan parçaları tek dokunuşla sipariş edin', 'Reorder what’s running low with one tap')}</p></div></div><div class="kutu"><ul class="liste">${s.parca.map(([tr, en, n, en_az], i) => `<li><div><b>${L(tr, en)}</b><small>${L(`Rafta ${n}, en az ${en_az} olmalı`, `${n} on the shelf, minimum ${en_az}`)}</small></div>${n >= en_az ? tag(L('Yeterli', 'Enough'), 'iyi') : s.istendi[i] ? tag(L('Sipariş verildi, yarın gelir', 'Ordered, arrives tomorrow'), 'yeni') : `${tag(L('Azaldı', 'Low'), 'dikkat')}${btn('iste', i, L('Sipariş ver', 'Order'), 'p-dugme ana')}`}</li>`).join('')}</ul></div>`,
      kasa: s => `<div class="p-bas"><div><h1>${L('Bu ay', 'This month')}</h1></div></div>${kpi([[L('Ciro', 'Takings'), money(s.ciro)], [L('Teslim edilen araç', 'Cars handed over'), 64], [L('Telefondan onaylanan ek iş', 'Extra work approved by phone'), L('%71', '71%'), L('ortalama 6 dakikada', 'in 6 minutes on average')]])}<div class="p-izgara"><div class="s7">${bars(L('Haftalık ciro', 'Takings per week'), [61200, 74800, 69500, 82300, 77900, 88400].map((v, i) => [L(`${i + 1}. hf`, `Wk ${i + 1}`), v]), money)}</div><div class="s5">${ranks(L('En çok yapılan işler', 'Most common jobs'), IS.map((x, i) => [L(...x.ad), [27, 14, 12, 7, 4][i]]))}</div></div>`
    }
  },
  film: {
    title: ['Rölanti: fiyat baştan belli', 'Rölanti: the price is clear'], text: ['Kadıköy ve çevresinde araç sahiplerine Instagram’da gösterilir. Son ekrandan randevu sayfasına geçilir.', 'Shown on Instagram to car owners in and around Kadıköy. The last screen leads to the booking page.'],
    muzik: 'Funkorama',
    ses: ['Arabanız serviste, aklınız orada kalmasın. Rölanti’de fiyatı baştan bilirsiniz. Ek bir iş çıkarsa fotoğrafını göndeririz, siz onaylamadan başlamayız. Randevunuzu internetten alın, aynı gün teslim edelim.', 'Don’t worry about your car while it’s in the garage. At Rölanti, you know the price up front. If we find something else, we send you a photo, and nothing starts until you say yes. Book online, and drive home the same day.'],
    post: ['Bakım, fren, lastik, akü. Fiyatlar sitede yazıyor, ödediğiniz de o. 🔧 Randevu için link profilde. #rolanti #kadıköy #otoservis', 'Servicing, brakes, tyres, batteries. The price on the site is the price you pay. 🔧 Book at the link in bio. #rolanti #kadikoy #carservice'],
    scenes: [{ text: ['Arabanız emin ellerde', 'Your car is in good hands'], shot: ['Araç liftte', 'Car on the lift'] }, { text: ['Fiyatı baştan bilin', 'Know the price first'], shot: ['Hakan Usta', 'Hakan, mechanic'] }, { text: ['Ek iş mi çıktı?', 'Something else came up?'], shot: ['Motor', 'The engine'] }, { text: ['Fotoğrafı size gelir', 'You get a photo'], shot: ['Fren', 'The brakes'] }, { text: ['Onaylamadan başlamayız', 'Nothing starts without your yes'], shot: ['Lastik', 'The tyre'] }, { text: ['Aynı gün teslim', 'Back the same day'], small: ['Hasanpaşa, Kadıköy', 'Hasanpaşa, Kadıköy'], cta: ['Randevu al', 'Book a slot'], shot: ['Teslim', 'Collection'] }]
  }
});
