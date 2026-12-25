// Narlıbağ: Urla'da bağın içinde düğün mekânı. Çift boş bir gün seçer, davetli sayısı ve menüyle fiyatını görür, masaların
// nereye dizileceğini mantarlarla bakar. Gün batımı seçilen güne göre hesaplanır, düğünün saatleri de ona göre kayar.

// Yemekler: bölüm başlığı ve satırları. Gece menüsü yemekli menünün üstüne ekleniyor
const KARSILAMA = [['Karşılama', 'On arrival'], [['Koruk şerbeti, limonata', 'Sherbet from our unripe grapes, lemonade'], ['Taş fırından ekmek, zeytinyağı, tulum peyniri', 'Stone-oven bread, olive oil, tulum cheese']]];
const YEMEK = [
  KARSILAMA,
  [['Masada hazır', 'On the table'], [['Yaprak sarma, yaprağı bağdan', 'Stuffed vine leaves, picked here'], ['Zeytinyağlı enginar', 'Artichokes in olive oil'], ['Deniz börülcesi, fava', 'Samphire with garlic, broad bean purée'], ['Haydari, közlenmiş patlıcan', 'Thick yoghurt with mint, charred aubergine']]],
  [['Ara sıcak', 'Hot starters'], [['Paçanga böreği', 'Paçanga pastry with pastırma and cheese'], ['Kabak çiçeği dolması', 'Stuffed courgette flowers']]],
  [['Ana yemek', 'Main course'], [['Fırında kuzu tandır, iç pilav', 'Slow-roast lamb with spiced rice'], ['ya da ızgara levrek, roka', 'or grilled sea bass with rocket'], ['Et yemeyene enginarlı güveç', 'Artichoke casserole for anyone not eating meat']]],
  [['Tatlı', 'Dessert'], [['Düğün pastası, mevsim meyvesi', 'Wedding cake, seasonal fruit'], ['Çay, kahve', 'Tea and coffee']]]
];
const MENU = [
  { id: 'kokteyl', ad: ['Kokteyl menü', 'Cocktail menu'], kisa: ['Kokteyl', 'Cocktail'], p: 1950, not: ['Ayakta, tepsiyle. 14 çeşit çıkıyor. Büyükler için altmış kişilik oturma yeri kuruyoruz.', 'Served standing, from trays, 14 kinds in all. We set up sixty seats for the older guests.'],
    bolum: [KARSILAMA, [['Soğuk tepsiler', 'Cold trays'], [['Yaprak sarma, enginarlı ekmek', 'Stuffed vine leaves, artichoke toast'], ['Füme patlıcan, fava', 'Smoked aubergine, broad bean purée'], ['Keçi peynirli incir, deniz börülcesi', 'Figs with goat’s cheese, samphire']]], [['Sıcak tepsiler', 'Hot trays'], [['Minik köfte, paçanga böreği', 'Small köfte, paçanga pastry'], ['Kabak çiçeği, mantar', 'Courgette flowers, mushrooms'], ['Karides, sigara böreği', 'Prawns, cheese rolls']]], [['Tatlı', 'Dessert'], [['Sıcak lokma, tezgâhı bahçeye kuruluyor', 'Hot lokma, İzmir’s syrupy doughnuts, fried in the garden'], ['Meyve', 'Fruit']]]] },
  { id: 'yemekli', ad: ['Yemekli menü', 'Dinner menu'], kisa: ['Yemekli', 'Dinner'], p: 2750, not: ['Mezeler siz oturmadan masaya geliyor. En çok bunu seçiyorlar.', 'The meze is on the table before you sit down. Most couples pick this one.'], bolum: YEMEK },
  { id: 'gece', ad: ['Yemekli menü ve gece ikramı', 'Dinner menu with late-night food'], kisa: ['Yemekli + gece', 'Dinner + late food'], p: 3600, not: ['Yemekli menünün hepsi, üstüne gece 23.30’da çorba ve köfte ekmek.', 'Everything on the dinner menu, plus soup and köfte sandwiches at 23:30.'],
    bolum: [...YEMEK, [['Gece 23.30', 'At 23:30'], [['Mercimek çorbası, köfte ekmek', 'Lentil soup, köfte sandwiches'], ['Sıcak lokma', 'Hot lokma, İzmir’s syrupy doughnuts']]]] }
];
const EKLER = [['muzik', 'Canlı müzik, dört kişilik grup', 'Live band, four people', 68000], ['foto', 'Fotoğraf ve video çekimi', 'Photo and video', 54000], ['cicek', 'Çiçekli nikâh takı', 'Flower arch for the ceremony', 32000], ['oda', 'Gece kalacağınız oda', 'A room for the two of you', 9500]];

const YIL = new Date().getFullYear() + (new Date().getMonth() > 6 ? 1 : 0);
const AYLAR = [4, 5, 6, 7, 8, 9]; // mayıs – ekim
// Meteoroloji, İzmir 1938–2025: ayda ortalama yağışlı gün (5,31 2,28 0,45 0,56 1,94 5,31) ve gecenin en düşük sıcaklığı
const HAVA = { 4: [5, 16], 5: [2, 20], 6: [0, 23], 7: [0, 23], 8: [2, 19], 9: [5, 15] };
const BAYRAM = { 2027: { 515: ['Kurban Bayramı arefesi', 'the eve of Kurban Bayramı'], 516: ['Kurban Bayramı’nın ilk günü', 'the first day of Kurban Bayramı'] } }[YIL] || {};
const trh = k => new Date(YIL, Math.floor(k / 100) - 1, k % 100, 12);
const trhYaz = (k, o = { weekday: 'long', day: 'numeric', month: 'long' }) => trh(k).toLocaleDateString(ORI_DIL.yerel, o).replace(' г.', ' года');
const gunAy = k => trhYaz(k, { day: 'numeric', month: 'long' });
const ayAd = (a, o = 'long') => new Date(YIL, a, 1, 12).toLocaleDateString(ORI_DIL.yerel, { month: o });
const ayEki = k => gunAy(k).replace(/\d+/, '').trim(); // günün yanındaki ay adı; Rusçada çekimli (12 июня)
const kisiYaz = n => L(`${n} kişi`, `${n} guests`);
const kacta = (a, b) => L(`${a} / ${b}`, `${a} / ${b}`);
const kucuk = t => t.toLocaleLowerCase(ORI_DIL.kod);
// '12 Haziran’da', '4 Eylül’de'
const gunde = k => `${gunAy(k)}’${['ta', 'ta', 'ta', 'da', 'ta', 'da', 'da', 'ta', 'de', 'de', 'da', 'ta'][trh(k).getMonth()]}`;
// Ayın cuma, cumartesi ve pazar günleri; anahtar 612 = 12 Haziran
const gunler = ay => Array.from({ length: new Date(YIL, ay + 1, 0).getDate() }, (_, i) => i + 1).filter(g => [5, 6, 0].includes(new Date(YIL, ay, g).getDay())).map(g => (ay + 1) * 100 + g);
const sutun = k => [5, 6, 0].indexOf(trh(k).getDay()) + 1;
const cmt = k => trh(k).getDay() === 6;
const DOLU = AYLAR.flatMap(a => gunler(a).filter((k, i) => !BAYRAM[k] && (cmt(k) && a > 4 && a < 9 ? i % 4 !== 1 || a === 7 : (k * 7) % 5 === 0)));
const cmts = AYLAR.flatMap(gunler).filter(k => cmt(k) && !DOLU.includes(k) && !BAYRAM[k]);
const ILK_BOS = cmts.find(k => k > 600);
const mn = id => MENU.find(m => m.id === id);
const HAL = { gezi: [['Gezmeye geliyor', 'Coming to visit'], 'yeni'], teklif: [['Teklif verildi', 'Quote sent'], 'dikkat'], kesin: [['Kapora alındı', 'Deposit paid'], 'iyi'] };
const kisiBasi = f => Math.round(mn(f.menu).p * (cmt(f.gun) ? 1 : .85) / 10) * 10;
const ekTop = f => EKLER.reduce((t, e) => t + (f.ek[e[0]] ? e[3] : 0), 0);
const topla = f => kisiBasi(f) * f.kisi + ekTop(f);
const bosMu = (s, k) => !DOLU.includes(k) && !s.is.some(x => x.gun === k);
const masaSay = n => Math.ceil(n / 10);

// Yağcılar'da güneşin battığı dakika, Türkiye saatiyle (NOAA'nın kısa hesabı, bir iki dakika oynar)
const batis = k => {
  const d = trh(k), g = 2 * Math.PI / 365 * (Math.round((d - new Date(YIL, 0, 1, 12)) / 864e5) + .25), { sin, cos, tan, acos, PI } = Math;
  const denklem = 229.18 * (.000075 + .001868 * cos(g) - .032077 * sin(g) - .014615 * cos(2 * g) - .040849 * sin(2 * g));
  const egim = .006918 - .399912 * cos(g) + .070257 * sin(g) - .006758 * cos(2 * g) + .000907 * sin(2 * g) - .002697 * cos(3 * g) + .00148 * sin(3 * g);
  const en = 38.28 * PI / 180, aci = acos(cos(90.833 * PI / 180) / (cos(en) * cos(egim)) - tan(en) * tan(egim)) * 180 / PI;
  return Math.round(720 - 4 * (26.7 - aci) - denklem + 180);
};
const ayEvre = k => ((trh(k) / 864e5 + 2440587.5 + .33 - 2451550.1) / 29.530588853 % 1 + 1) % 1; // 0 yeni ay, .5 dolunay
const dolunay = k => Math.abs(ayEvre(k) - .5) < .05;
const saat = dk => `${String(Math.floor(dk / 60) % 24).padStart(2, '0')}.${String(dk % 60).padStart(2, '0')}`;
// '20.37’de', '15.00’te': ek, okunurken en son söylenen sayıya uyuyor
const saatte = t => { const [a, b] = t.split('.').map(Number), n = b || a; return `${t}’${n % 10 ? ['de', 'de', 'te', 'te', 'te', 'da', 'de', 'de', 'da'][n % 10 - 1] : ['da', 'da', 'de', 'da', 'ta', 'de'][n / 10]}`; };
const yuvar = (dk, k = 15) => Math.round(dk / k) * k;
// Nikâh güneş batmadan yaklaşık 75 dakika önce; gerisi ona göre
const vakitler = k => { const b = batis(k), n = yuvar(b - 75); return { batis: b, gelis: n - 60, nikah: n, yemek: yuvar(b + 15), taki: yuvar(b + 105) }; };
const ayYaz = f => f < .06 || f > .94 ? ['ay görünmüyor, bahçeye fazladan fener koyuyoruz', 'there’s no moon, so we put out extra lanterns'] : f < .2 ? ['ince bir hilal var, erken batıyor', 'there’s a thin crescent that sets early'] : f < .36 ? ['yarım ay var', 'there’s a half moon'] : f < .6 ? ['ay dolunaya yakın, bahçe aydınlık oluyor', 'the moon is close to full and the garden is bright'] : ['ay geç doğuyor', 'the moon rises late'];

// Kroki 1000 × 720 birim. Masalar piste yakın olandan başlayarak diziliyor
const dizi = (xs, ys, cx, cy, olmaz = () => false) => ys.flatMap(y => xs.map(x => [x, y])).filter(([x, y]) => !olmaz(x, y)).sort((a, b) => Math.hypot(a[0] - cx, a[1] - cy) - Math.hypot(b[0] - cx, b[1] - cy)).map(([x, y], i) => [x + (i * 37 % 11 - 5) * .9, y + (i * 53 % 9 - 4) * .8]);
const arali = (bas, son, ad) => Array.from({ length: ad }, (_, i) => bas + (son - bas) * i / (ad - 1));
const DIZ = {
  bahce: dizi(arali(384, 930, 11), [112, 158, 254, 300, 346, 392], 655, 178, (x, y) => (y < 200 && Math.abs(x - 655) < 112) || (y > 280 && x > 850)),
  avlu: dizi([86, 128, 228, 270], [404, 450, 496, 542, 588, 634], 178, 520),
  salon: dizi(arali(500, 818, 8), [536, 572, 608, 644, 680], 420, 606)
};
const CIFT = { bahce: [655, 214], avlu: [178, 598], salon: [452, 612] };
const mantarlar = (alan, kisi) => {
  const nokta = ([x, y]) => `--x:${(x / 10).toFixed(2)}%;--y:${(y / 7.2).toFixed(2)}%;z-index:${Math.round(y)}`;
  return `<div class="nb-diz ${alan}">${DIZ[alan].slice(0, masaSay(kisi)).map((p, i) => `<i style="${nokta(p)};--i:${i}">${img(`dugun/mantar-${i < 4 ? [1, 3][i % 2] : [2, 4, 5][i * 7 % 3]}`)}</i>`).join('')}<i class="cift" style="${nokta(CIFT[alan])};--i:0">${img('dugun/mantar-cift')}</i></div>`;
};
// Leyla'nın elle çizdiği kroki: solda taş avlu, ortada çim, altta salon, etrafı bağ
// Site ve panel aynı sayfada durduğu için desenlerin kimliği ayrı (k)
const kroki = (k = 's') => `<svg viewBox="0 0 1000 720" aria-hidden="true"><defs>
  <pattern id="nbAsma-${k}" class="asma" width="38" height="29" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)"><path d="M0 21h38M5 21c-4-10 4-15 9-7 2-8 11-5 8 7M27 21c-2-8 5-10 8-4M12 21v5M31 21v4"/></pattern>
  <pattern id="nbTas-${k}" class="dosem" width="30" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(2)"><path d="M0 1h30M0 12h30M9 1v11M24 12v10"/></pattern>
  <pattern id="nbParke-${k}" class="parke" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M0 0h16M0 8h16M8 0v8M2 8v8"/></pattern>
  <filter id="nbKalem-${k}" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="6"/></filter></defs>
  <g filter="url(#nbKalem-${k})"><g class="boya"><path fill="#cfdda4" d="M352 44c120-18 420-22 600-2 22 60 24 300 6 388-190 14-420 12-604 2-20-120-18-300-2-388z"/><path fill="#ecdcbf" d="M56 340c90-8 170-8 246 0v354c-80 6-170 6-246 0z"/><path fill="#e2d8e6" d="M348 486h500v206H348z"/><path fill="#ead3bf" d="M62 262h112v62H62z"/></g>
    <g class="bag"><path fill="url(#nbAsma-${k})" d="M14 58h316l-3 168H14zM866 452h122v70H866z"/></g>
    <g class="tas"><path fill="url(#nbTas-${k})" d="M56 340h246v354H56z"/><path fill="url(#nbParke-${k})" d="M596 82h118v88H596zM150 624h58v52h-58zM384 566h52v86h-52z"/></g>
    <g class="cizgi"><path d="M352 44c120-18 420-22 600-2 22 60 24 300 6 388M954 432c-190 12-420 10-600 0M354 430c-20-120-18-300-2-386"/><path d="M56 340h246v110M302 520v174H56V340"/><path d="M348 486h210M640 486h208v206H348V486M554 492H354v194h488V492H646"/><path d="M310 500h30v22h-30zM310 590h30v22h-30zM310 672h30v18h-30zM304 486h44M304 694h44"/><path d="M62 262h112v62H62zM150 286c10-14 24-14 24 0v18h-24zM162 262c-6-14 8-18 2-34"/><path d="M596 82h118v88H596zM606 46h98v24h-98zM150 624h58v52h-58zM384 566h52v86h-52zM360 580h14v58h-14z"/><path d="M148 474h62v58h-62zM162 487h34v32h-34zM179 496v14M172 503h14"/><path d="M905 316c-34 8-42-26-20-40-10-30 34-42 48-20 26-10 44 22 26 40 12 26-22 42-40 24-4 4-8 4-14-4zM908 318v34M922 318v36"/><path d="M842 372h64M842 386h64" stroke-dasharray="5 6"/><path d="${[[882, 566], [930, 566], [882, 600], [930, 600], [882, 634]].map(([x, y]) => `M${x + 5} ${y}h28q5 0 5 5v9q0 5-5 5h-28q-5 0-5-5v-9q0-5 5-5zM${x + 11} ${y + 1}q-3 8 0 17M${x + 28} ${y + 1}q4 8 0 17`).join('')}"/><path d="M302 250c14 30 12 60 4 92" stroke-dasharray="7 8"/><path d="M866 700c30-14 60-20 104-22" stroke-dasharray="7 8"/></g>
    <g class="ruzgar"><path d="M332 118c26-12 40 12 66 0M334 142c22-10 36 10 58 0M388 108l12 9-12 10"/></g><g class="yagmur"><path d="${Array.from({ length: 46 }, (_, i) => `M${372 + i * 83 % 570} ${62 + i * 137 % 340}l-9 26`).join('')}"/></g></g>
  <g class="yazi"><text x="60" y="42" class="b">${L('bağ, 1974', 'vines, 1974')}</text><text x="368" y="66" class="c">${L('imbat, yediye kadar', 'sea breeze till seven')}</text><text x="655" y="65" text-anchor="middle" class="c">${L('orkestra', 'band')}</text><text x="726" y="136" class="c">${L('pist', 'dance floor')}</text><text x="876" y="410" text-anchor="middle" class="c">${L('nikâh çınarın altı', 'ceremony here')}</text><text x="368" y="424" class="c">${L('büyükler bu tarafa, hoparlörden uzak', 'older guests this side, away from the speakers')}</text><text x="70" y="254">${L('mutfak, taş fırın', 'kitchen, stone oven')}</text><text x="70" y="367" class="b a">${L('taş avlu, 180', 'stone courtyard, 180')}</text><text x="362" y="517" class="b s">${L('salon, 400', 'hall, 400')}</text><text x="878" y="552">${L('120 araba', '120 cars')}</text><text x="742" y="425" class="b c" text-anchor="middle">${L('çim, 400', 'lawn, 400')}</text></g></svg>`;

// Düğünün ertesi günü gelen mesajlar; cevap Leyla'nın
const ERTESI = [
  { ad: 'Gizem', ne: ['eylül, 210 kişi', 'September, 210 guests'], gun: ['Pazar 11.42', 'Sunday 11:42'], t: ['Leyla günaydın, yeni kalktık 🙂 Annem enginarı nasıl yaptığınızı soruyor, peşimi bırakmıyor.', 'Morning Leyla, we’ve only just got up 🙂 My mum wants to know how you do the artichokes and won’t let it go.'], c: ['Kadir Usta’ya sordum, sırrı portakal suyuymuş.', 'I asked Kadir in the kitchen. The secret is orange juice.'] },
  { ad: 'Zeynep', ne: ['ekim, 160 kişi', 'October, 160 guests'], gun: ['Pazar 13.05', 'Sunday 13:05'], t: ['Öğlen salona geçiyoruz diye arayınca ağladım, itiraf ediyorum. Akşam herkes piste o kadar yakındı ki oturan kalmadı.', 'I’ll admit I cried when you rang at noon to say we were moving indoors. In the evening everyone was so close to the floor that nobody stayed in their seat.'] },
  { ad: 'Tolga', ne: ['haziran, 300 kişi', 'June, 300 guests'], gun: ['Cumartesi 10.18', 'Saturday 10:18'], t: ['Dayımın ceketi sizde kalmış olabilir mi? Lacivert, cebinde gözlük var.', 'Could my uncle have left a jacket with you? Navy, with glasses in the pocket.'], c: ['Bizde. Üç ceket, bir de tek ayakkabı var.', 'It’s here. So are two other jackets and one shoe.'] },
  { ad: 'Sibel', ne: ['temmuz, 240 kişi', 'July, 240 guests'], gun: ['Pazartesi 09.30', 'Monday 09:30'], t: ['Her şey güzeldi, yolu saymazsak. İki araba yan bağa girmiş, traktörle çıkarmışlar.', 'It was all lovely apart from the road. Two cars ended up in the next vineyard and had to be pulled out by tractor.'], c: ['Haklısın. O ayrıma ışıklı tabela koyduk.', 'Fair point. There’s a lit sign at that turning now.'] },
  { ad: 'Onur', ne: ['mayıs, 120 kişi', 'May, 120 guests'], gun: ['Pazar 16.50', 'Sunday 16:50'], t: ['Babaannem Nuri Dede’yi sorup duruyor. Zeybekten sonra çay içmişler.', 'My grandmother keeps asking about your grandfather. Apparently they had tea after the zeybek.'] }
];
// Panelde düğün dosyasının sabit işleri: [ne, düğüne kaç gün kala]
// Panelin ilk ekranı: önümüzdeki günlerin gezileri ve telefon edilecekler. Siteden gelen randevu aynı listeye düşüyor
const GEZI = [[1, '11.00', 'Pınar & Emre', 180, ['İki anne de geliyor, avludaki rampayı gösterin', 'Both mothers are coming, show them the courtyard ramp']], [3, '13.00', 'Seda & Umut', 250, ['Orkestrayı soracaklar, Sinan’ın numarası yanınızda olsun', 'They’ll ask about the band, have Sinan’s number ready']], [4, '11.00', 'Derya & Cem', 120, ['Kokteyl düşünüyorlar, önce avluyu gezdirin', 'Thinking of a cocktail evening, start with the courtyard']]];
const ARA = [[['Lara & Tuna, teklife bir şey demediler', 'Lara & Tuna, nothing back on the quote yet'], ['4 gün oldu', '4 days']], [['Fırıncı Halil, sezonun un siparişi', 'Halil the baker, flour for the season'], ['bugün', 'today']], [['Urla nikâh memurluğu, mayıs günleri', 'Urla registry office, the May dates'], ['cumaya', 'by Friday']], [['Çadırcı, salonun naylon perdeleri', 'The tent people, clear curtains for the hall'], ['ocak', 'January']]];
const ISLER = [[['Menü tadımı', 'Menu tasting'], 60], [['Kesin davetli sayısı', 'Final guest count'], 10], [['Masa planı onayı', 'Table plan approved'], 7], [['Servis listesi, kim nereden biniyor', 'Shuttle list, who gets on where'], 5]];
const once = (k, n) => { const d = trh(k); d.setDate(d.getDate() - n); return d.toLocaleDateString(ORI_DIL.yerel, { day: 'numeric', month: 'long' }); };
const cizArti = '<svg viewBox="0 0 40 34" aria-hidden="true"><path pathLength="1" d="M7 6c8 8 16 15 27 23"/><path pathLength="1" d="M33 5C24 13 15 21 6 29"/></svg>';
const cizHalka = '<svg viewBox="0 0 56 46" aria-hidden="true"><path pathLength="1" d="M35 5C18 1 4 11 5 25c1 13 17 18 30 15 13-3 19-14 14-24C45 8 34 4 22 7"/></svg>';

// Tabelalarındaki nar
const nar = '<svg class="nb-nar" viewBox="0 0 48 56" aria-hidden="true"><path d="M17.5 15 14 3c3 1 5 3 6.5 6L24 1l3.5 8c1.5-3 3.5-5 6.5-6l-3.5 12z"/><path d="M24 13C11 13 3 22 3 33.5S12 55 24 55s21-9.5 21-21.5S37 13 24 13z"/><path class="ic" d="M27 23c9 0 14 8 11.5 17-8 4-17.5 0-18.5-7.5-.5-5 2.5-9 7-9.5z"/><g class="tane"><ellipse cx="27" cy="28.5" rx="2.3" ry="3"/><ellipse cx="33" cy="28.5" rx="2.3" ry="3"/><ellipse cx="24.5" cy="34" rx="2.2" ry="2.8"/><ellipse cx="30" cy="34.5" rx="2.3" ry="3"/><ellipse cx="35.5" cy="34.5" rx="2.2" ry="2.9"/><ellipse cx="27.5" cy="39.5" rx="2.1" ry="2.4"/><ellipse cx="33" cy="40" rx="2.1" ry="2.4"/></g></svg>';

ORI.basla({
  id: 'dugun', brand: 'Narlıbağ', sector: ['Düğün ve davet mekânı', 'Wedding and event venue'],
  init: () => ({
    f: { gun: ILK_BOS, kisi: 180, menu: 'yemekli', ek: {} }, alan: 'bahce', yagmur: false, kart: 'yemekli', isimler: ['', ''], sonNo: 50, dosya: 1, tik: { '1-0': true }, pay: Math.floor(ILK_BOS / 100) - 1,
    is: [
      { id: 1, ad: 'Ece & Kerem', gun: cmts[0], kisi: 220, menu: 'gece', ek: { muzik: true }, hal: 'kesin', odenen: 2, tel: '0532 000 00 00', ozel: [6, 2, 14], not: [['Damadın amcasıyla dayısı aynı masada oturmayacak.', 'The groom’s two uncles must not share a table.'], ['İlk dans “Sarı Gelin”, orkestra biliyor.', 'First dance is “Sarı Gelin”, the band knows.'], ['Gelinin anneannesi tekerlekli sandalyede, masası rampanın yanında.', 'The bride’s grandmother uses a wheelchair, so that table is by the ramp.']] },
      { id: 2, ad: 'Lara & Tuna', gun: cmts[1], kisi: 140, menu: 'yemekli', ek: { cicek: true, foto: true }, hal: 'teklif', odenen: 0, alan: 'avlu', tel: '0535 000 00 00', ozel: [11, 0, 6], not: [['Avluyu istiyorlar. Kalabalık 180’i geçerse çime alacağız, konuştuk.', 'They want the courtyard. If it goes over 180 we move to the lawn, they know.'], ['Lara’nın arkadaşları İngilizce konuşuyor, menü iki dilde basılacak.', 'Lara’s friends speak English, so print the menu in both languages.']] },
      { id: 3, ad: 'Melis & Arda', gun: cmts.at(-1), kisi: 300, menu: 'yemekli', ek: { muzik: true, foto: true }, hal: 'kesin', odenen: 1, tel: '0541 000 00 00', ozel: [9, 4, 22], not: [['Ekim serin oluyor, 150 şal ayrıldı.', 'October nights are cool, 150 shawls set aside.'], ['Arda’nın halayı uzun sürüyor, pastayı 23.00’e alın.', 'Arda’s family dances a long halay, so move the cake to 23:00.']] }
    ]
  }),

  simge: { damla: 'M12 3.5s6 6.6 6 10.8a6 6 0 0 1-12 0C6 10.1 12 3.5 12 3.5z' },
  yer: { tel: '0232 000 00 00', adres: ['Bağ Yolu 7, Yağcılar, Urla', 'Bağ Yolu 7, Yağcılar, Urla'], harita: 'Yağcılar, Urla, İzmir', saat: { 0: ['10.00', '19.00'], 1: ['10.00', '19.00'], 2: ['10.00', '19.00'], 3: ['10.00', '19.00'], 4: ['10.00', '19.00'], 5: ['10.00', '19.00'], 6: ['10.00', '19.00'] } },
  mesaj: {
    asil: ['nb-tarih', ['Boş tarihler', 'Free dates'], false, 'takvim'],
    merhaba: ['Merhaba, ben Leyla. Aklınızdaki ayı ve aşağı yukarı kaç kişi olacağınızı yazın, boş günleri söyleyeyim. Hafta sonu düğün varsa geç dönebiliyorum.', 'Hi, I’m Leyla. Tell me which month you have in mind and roughly how many guests, and I’ll tell you what’s free. If there’s a wedding on I may be slow to reply.'],
    sorular: [['Kendi orkestramızı getirebilir miyiz?', 'Can we bring our own band?'], ['Kapora ne kadar?', 'How much is the deposit?'], ['Yağmur yağarsa ne oluyor?', 'What happens if it rains?']],
    cevaplar: [['Getirebilirsiniz, ek ücret almıyoruz. Saat 16.00’da ses kontrolüne gelsinler yeter.', 'You can, at no extra charge. They just need to be here at 16:00 for a sound check.'], ['Toplamın yüzde 20’si. Düğüne 31 günden fazla varken vazgeçerseniz iade ediyoruz.', 'It’s 20% of the total. If you change your mind more than 31 days before, you get it back.'], ['Saat 12.00’de karar verip salona geçiyoruz, fark almıyoruz. Geçen sezon 52 düğünün 3’ünde oldu.', 'We decide at noon and move into the hall at no extra cost. It happened at 3 of our 52 weddings last season.']],
    is: {
      ad: ['Tarihi 7 gün tut', 'Hold the date for 7 days'], oldu: ['Tarih tutuldu', 'Date held'],
      yap(s, y) {
        const gun = y.gunu && bosMu(s, y.gunu) ? y.gunu : cmts.find(k => bosMu(s, k));
        if (!gun) return { toast: L('Bu sezon boş cumartesi kalmadı', 'No free Saturdays left this season') };
        s.is.unshift({ id: s.sonNo++, ad: y.ad, gun, kisi: y.kac || 200, menu: 'yemekli', ek: {}, hal: 'gezi', odenen: 0, tel: '0535 000 00 00', ozel: [0, 0, 0], not: [['Mesajdan geldi, tarih 7 gün tutuluyor.', 'Came in by message, date held for 7 days.']], yeni: true });
        s.dosya = s.sonNo - 1;
        return { toast: L(`${gunAy(gun)} 7 gün tutuluyor`, `${gunAy(gun)} is on hold for 7 days`) };
      }
    },
    gelen: () => [
      { no: 'd1', ad: 'Derya K.', saat: '12.20', m: [], gunu: cmts.at(-2), kac: 260, form: [[['Telefon', 'Phone'], '0535 000 00 00'], [['Hangi ay', 'Which month'], [`${ayAd(Math.floor(cmts.at(-2) / 100) - 1)}, cumartesi olsun`, `${ayAd(Math.floor(cmts.at(-2) / 100) - 1)}, on a Saturday`]], [['Kaç kişi', 'How many guests'], ['250–260 kişi, yemekli', '250 to 260, seated dinner']]] },
      { no: 'd2', ad: 'Ece A.', saat: '10.41', m: [{ t: ['Leyla merhaba, davetli sayısı 220’den 228’e çıktı, masa planı bozulur mu?', 'Hi Leyla, we’ve gone from 220 guests to 228. Does that upset the table plan?'], saat: '10.38' }, { b: 1, t: ['Bozulmaz, arkaya bir masa daha koyuyorum. Kesin sayıyı on gün kala alıyoruz.', 'Not at all, I’ll add one more table at the back. We need the final number ten days before.'], saat: '10.41' }], okundu: true },
      { no: 'd3', ad: 'Hakan T.', saat: '18.02', m: [{ t: ['Kız kardeşimin kınası için avlu hafta içi oluyor mu? 70 kişi civarındayız.', 'Do you do henna nights in the courtyard on a weekday? It’s for my sister, about 70 people.'], saat: '18.02' }] }
    ]
  },
  geriara: {
    alan: [['ad', ['Adınız', 'Your name'], 'Derya K.'], ['tel', ['Telefonunuz', 'Your phone'], '0535 000 00 00', 'tel', ['Telefon', 'Phone']], ['ay', ['Hangi ayı düşünüyorsunuz?', 'Which month are you thinking of?'], ['Eylül', 'September'], 'text', ['Hangi ay', 'Which month']], ['kac', ['Aşağı yukarı kaç kişi?', 'Roughly how many guests?'], ['200–220', '200 to 220'], 'text', ['Kaç kişi', 'How many guests']]],
    dugme: ['Beni arayın', 'Call me'], acik: ['Bugün 19.00’a kadar arıyoruz.', 'We’ll call before 19:00 today.'], kapali: ['Yarın 10.00’dan sonra arıyoruz.', 'We’ll call after 10:00 tomorrow.']
  },
  sorular: [
    [['Kaporamız yanar mı?', 'Would we lose our deposit?'], ['Düğüne 31 günden fazla varsa kaporayı olduğu gibi geri veriyoruz. Daha az kaldıysa günü başka bir çifte verebilirsek yine iade ediyoruz. İkisi de sözleşmede yazıyor.', 'If it’s more than 31 days before the wedding, you get all of it back. If it’s closer than that, we return it if another couple takes the date. Both are written in the contract.']],
    [['Davetli sayısı ne zaman kesinleşiyor?', 'When do you need the final guest count?'], ['On gün kala. O güne kadar artırıp azaltabiliyorsunuz. Son hafta gelen beş altı kişiye mutfak yetişiyor.', 'Ten days before. Until then it can go up or down. If five or six more people turn up in the last week, the kitchen can manage.']],
    [['Kendi fotoğrafçımızı, orkestramızı getirebilir miyiz?', 'Can we bring our own photographer or band?'], ['Getirebilirsiniz, ek ücret almıyoruz. Orkestra 16.00’da ses kontrolünde olsun. Elektrik giderse jeneratör yarım dakikada giriyor.', 'You can, at no extra charge. The band should be here at 16:00 for a sound check. If the power goes, the generator starts within half a minute.']],
    [['İçkili mi yapıyorsunuz?', 'Do you serve alcohol?'], ['İkisi de oluyor. İçkiyi siz getirirseniz mantar parası almıyoruz, soğutması ve servisi bizden.', 'Either way is fine. If you bring your own, we don’t charge corkage, and we chill it and serve it.']],
    [['Topuklu ayakkabı çime batıyor mu?', 'Do heels sink into the lawn?'], ['Batıyor. Nikâh yolunu ve pisti ahşap döşüyoruz. Girişteki sepette topuk kapağı ve düz terlik var, gece on birden sonra terlik kalmıyor.', 'They do. The aisle and the dance floor are laid with wood. There’s a basket at the entrance with heel caps and flat slippers. By eleven the slippers are gone.']],
    [['Sivrisinek oluyor mu?', 'Are there mosquitoes?'], ['Haziranda ve eylülde oluyor. Bahçeyi gün batmadan ilaçlıyoruz, masalara da sprey bırakıyoruz.', 'In June and September there are. We treat the garden before sunset and leave spray on the tables.']],
    [['Nikâh memurunu kim ayarlıyor?', 'Who arranges the registrar?'], ['Başvuruyu siz belediyeye yapıyorsunuz, evrak listesini biz veriyoruz. Dışarıda kıyılan nikâh için belediye ayrıca ücret alıyor. Memuru Urla’dan biz getirip götürüyoruz.', 'You apply to the municipality and we give you the list of papers. They charge extra for ceremonies away from the town hall. We drive the registrar here from Urla and back.']],
    [['Çocuklar için ne alıyorsunuz?', 'What do children cost?'], ['6 yaşına kadar ücret yok, 7–12 yaş yarı fiyat. Onlara köfte ve patates çıkıyor, saat 21.00’e kadar başlarında bir ablaları var.', 'Up to six they’re free, from seven to twelve they’re half price. They get köfte and chips, and someone looks after them until 21:00.']]
  ],

  site: () => `
    ${yer.serit(`<span class="nb-serit">${L('Kışın da geziyorsunuz, randevu alın yeter', 'Visits all year round, by appointment')}</span>`)}
    <header class="nb-ust"><a href="#nb-giris" data-go="nb-giris" class="nb-logo">${nar}Narlıbağ</a>${menu([go('nb-tarih', L('Tarihler ve fiyat', 'Dates and prices')), go('nb-masa', L('Masa planı', 'Table plan')), go('nb-yemek', L('Yemek', 'Food')), go('nb-gun', L('Düğün günü', 'The day')), go('nb-yol', L('Yol ve servis', 'Getting here')), go('nb-soru', L('Sorular', 'Questions'))], btn('geziAc', '', L('Gezmek için randevu', 'Book a visit'), 'nb-dugme'), `${yer.ara('nb-tel')}<br>${L('Her gün 10.00–19.00', 'Every day, 10:00–19:00')}`)}${btn('geziAc', '', L('Gezmek için randevu', 'Book a visit'), 'nb-dugme')}${menuBtn()}</header>
    <main>
    <section class="nb-giris" id="nb-giris">
      <figure class="nb-parti">${img('dugun/giris', L('Bahçede ampullerin altında şampanya patlatan gelin, damat ve arkadaşları', 'Bride, groom and friends opening champagne under string lights in the garden'), '', true)}</figure>
      <div class="kap"><div class="nb-soz"><h1>${words(L('Urla’da, bağın içinde\nkır düğünü', 'Vineyard weddings\nin Urla, near İzmir'))}</h1><p>${L('Merhaba, ben Leyla. Bağ dedemin, düğünlere ben bakıyorum. 100 ile 400 kişi arasında, cuma, cumartesi ve pazar günleri. Aynı güne ikinci düğün almıyoruz.', 'Hello, I’m Leyla. The vineyard is my grandfather’s and I run the weddings: 100 to 400 guests, on Fridays, Saturdays and Sundays. We never take two on the same day.')}</p><div class="nb-cagri">${btn('geziAc', '', L('Gezmek için randevu', 'Book a visit'), 'nb-dugme')}${yer.ara('nb-tel')}</div>${part('bosgun', 'div', 'nb-bos')}</div>
      <figure class="nb-dede">${img('dugun/dede', L('Yeşil kasketli, beyaz bıyıklı dede, omzunda çapa sapıyla gülümsüyor', 'Leyla’s grandfather, in a green cap with a white moustache, a hoe over one shoulder'), '', true)}<figcaption>${L('Dedem Nuri, 79. Her düğünde bir zeybek oynuyor.', 'My grandfather Nuri, 79. There’s a zeybek at every wedding.')}</figcaption></figure></div>
    </section>

    <section class="nb-hikaye">${img('dugun/bag', L('Bağ, arkasında ova ve tepeler', 'The vineyard, with fields and hills behind it'), 'nb-ova')}<div class="kap">
      <div class="nb-anlat"><h2 data-gel>${L('İlk düğün ablamındı', 'The first wedding was my sister’s')}</h2><p>${L('Dedem bu bağı 1974’te dikti. 2011’de ablam Yasemin salon istemedi, bağda evleneceğim diye tutturdu. Masaları komşulardan topladık, ışıkları traktörün aküsüne bağladık.', 'My grandfather planted these vines in 1974. In 2011 my sister Yasemin turned down every wedding hall in İzmir. It had to be out here. We borrowed tables from the neighbours and ran the lights off the tractor battery.')}</p><p>${L('Ertesi hafta iki çift aradı, siz düğün yapıyor musunuz diye. O yaz üç düğün yaptık. Geçen sezon 52 oldu.', 'The week after, two couples rang to ask if we did weddings. We did three that summer. Last season it was 52.')}</p></div><div class="nb-anlat"><p>${L('Burası hâlâ bir bağ. Ağustosta üzüm topluyoruz, eylülde pekmez kaynıyor. Eylülde evlenirseniz kokusu bahçeye geliyor, baştan söyleyelim.', 'It’s still a working vineyard. We pick in August and boil the molasses in September. If you marry in September you’ll smell it in the garden. We thought you should know.')}</p></div>
      <figure class="nb-f2" data-gel="perde">${img('dugun/dede2', L('Nuri Dede omzunda çapasıyla bağa bakıyor', 'Nuri looking out over the vines, hoe on one shoulder'))}<figcaption>${L('Çapaya hâlâ kendisi çıkıyor, sabah altıda.', 'Still out hoeing every morning.')}</figcaption></figure>
      <figure class="nb-f1" data-gel="perde">${img('dugun/uzum', L('Avuçlarında siyah üzüm salkımı tutan bağcı', 'A grower holding a bunch of dark grapes'))}</figure>
    </div></section>

    <section class="nb-tarih" id="nb-tarih"><div class="kap"><div class="nb-bas"><h2 data-gel>${L(`${YIL} takvimi ve fiyatlar`, `${YIL} dates and prices`)}</h2><p>${L('Üstü çizili günler dolu. Boş bir güne dokunun, davetli sayısını ayarlayın, toplam yanında çıkıyor. Cuma ve pazar yüzde 15 daha uygun.', 'Crossed-out days are taken. Tap a free one, set the number of guests and the total appears beside it. Fridays and Sundays are 15% cheaper.')}</p></div><div class="nb-hesap">${part('takvim', 'div', 'nb-duvar')}${part('fiyat', 'div', 'nb-kagit')}</div></div></section>

    <section class="nb-masa" id="nb-masa"><div class="kap"><div class="nb-bas"><h2 data-gel>${L('Masa planını mantarlarla kuruyoruz', 'We plan the tables with wine corks')}</h2><p>${L('Görüşmeye geldiğinizde bu kâğıdı masaya yayıyorum. Her mantar on kişilik bir masa, kırmızı tepeliler aileler için. Şampanya mantarı da sizsiniz.', 'When you come to see us I spread this sheet on the table. Every cork is a table for ten, and the ones with red tops are for family. The champagne cork is you.')}</p></div>
      <div class="nb-plan"><div class="nb-kroki"><div class="nb-harita">${kroki()}${part('mantarlar', 'div', 'nb-mantarlar')}</div></div>${part('masalar', 'div', 'nb-kumanda')}</div>
      <div class="nb-yagmur"><div><h3>${L('Yağmur yağarsa', 'If it rains')}</h3><p>${L('2018 haziranında akşam altıda dolu yağdı, 240 kişi sundurmanın altına sığamadı. O kış salonu yaptık. Geçen sezon 52 düğünün 3’ünde salona geçtik.', 'In June 2018 it hailed at six in the evening and 240 guests didn’t fit under the veranda. That winter we built the hall. Last season we moved indoors for 3 weddings out of 52.')}</p>
        <ol>${[[L('Çarşamba', 'Wednesday'), L('Hava tahminine bakıp size yazıyorum.', 'I check the forecast and message you.')], [L('Bir gün önce', 'The day before'), L('Salonun örtüleri ve ışıkları her ihtimale karşı hazırlanıyor.', 'We set up the cloths and lights in the hall, just in case.')], [L('Düğün günü 12.00', 'On the day, 12:00'), L('Karar saati. Masaları taşımak kırk dakika sürüyor, sizden fark almıyoruz.', 'Decision time. Moving the tables takes forty minutes and costs you nothing.')]].map(([a, b]) => `<li><b>${a}</b>${b}</li>`).join('')}</ol></div>
        <figure class="nb-s1" data-gel="perde">${img('dugun/sundurma', L('Ahşap tavanlı sundurmada kurulmuş uzun masa, arkada taş avlu', 'A long table set under the wooden roof of the veranda, with the courtyard behind'))}<figcaption>${L('Sundurma. Avludaki düğünlerde ilk buraya çekiliyoruz.', 'The veranda. For courtyard weddings this is the first place we move to.')}</figcaption></figure><figure class="nb-s2" data-gel="perde">${img('dugun/salon', L('Salonun açık kapısı, içeride ahşap kirişler ve beyaz çiçekler', 'The open door of the hall, with wooden beams and white flowers inside'))}<figcaption>${L('Salonun kapısı. İçeriden bağ görünmüyor.', 'The hall. You can’t see the vines from inside.')}</figcaption></figure></div></div></section>

    <section class="nb-yemek" id="nb-yemek"><div class="kap">${part('yemek', 'div', 'nb-menukart')}
      <div class="nb-mutfak"><h2 data-gel>${L('Yemek kendi mutfağımızdan', 'We cook it here')}</h2><p>${L('Dışarıdan yemek almıyoruz. Mutfakta Kadir Usta var, on dört yıldır burada. Enginar mayısta ve haziranda taze, sonrasında kendi dondurduğumuz.', 'Nothing is bought in. Kadir has run the kitchen for fourteen years. The artichokes are fresh in May and June, and from our own freezer after that.')}</p>
        <figure class="nb-y1" data-gel="perde">${img('dugun/ekmek', L('Taş fırının önünde uzun ekmeği çıkaran başörtülü kadın', 'A woman in a headscarf lifting a long flatbread out of a stone oven'))}<figcaption>${L('Hatice Teyze. 200 kişiye 60 ekmek, hepsi aynı öğleden sonra.', 'Hatice bakes 60 loaves for 200 guests, all in one afternoon.')}</figcaption></figure>
        <figure class="nb-y2" data-gel="perde">${img('dugun/meze', L('Beyaz kayık tabaklarda mezeler', 'Meze in white oval dishes'))}</figure>
        <div class="nb-tadim"><figure data-gel="perde">${img('dugun/tadim', L('Zeytin ağacının altında iki kişilik beyaz örtülü masa', 'A small white table for two under an olive tree'))}</figure><p><b>${L('Tadım masası', 'The tasting table')}</b>${L('Sözleşmeden sonra ikiniz bütün menüyü burada yiyorsunuz, ücreti yok. Tuzu, acısı o gün belli oluyor.', 'After you sign, the two of you come and eat the whole menu here, free of charge. That’s the day to tell us if it needs salt.')}</p></div></div></div></section>

    <section class="nb-gun" id="nb-gun">${part('gunluk')}</section>

    <section class="nb-yol" id="nb-yol"><div class="kap"><div class="nb-bas"><h2 data-gel>${L('Davetiyenin arkası için yol tarifi', 'Directions for the back of the invitation')}</h2><p>${L('Matbaaya giderken en çok bu unutuluyor. İsimlerinizi yazın, arkasını biz doldurduk. Servis saatleri seçtiğiniz güne göre.', 'It’s the part people forget to send to the printer. Type in your names and we’ve filled in the back. Shuttle times follow the date you picked.')}</p></div>${part('davetiye')}</div></section>

    <section class="nb-ertesi"><div class="kap"><div class="nb-bas"><h2 data-gel>${L('Ertesi gün gelen mesajlar', 'Messages from the day after')}</h2><p>${L('Çiftlere sorup koyduk. Şikâyet eden de var, silmedik.', 'We asked the couples first. Some of these are complaints and we’ve left them in.')}</p></div>
      <div class="nb-balonlar">${ERTESI.map(m => `<div class="nb-konu" data-gel><small>${virgullu([`<b>${isim(m.ad)}</b>`, L(...m.ne)])}</small><p>${L(...m.t)}<time>${L(...m.gun)}</time></p>${m.c ? `<p class="biz">${L(...m.c)}<time>${isim('Leyla')}</time></p>` : ''}</div>`).join('')}</div></div></section>

    <section class="nb-soru kap" id="nb-soru"><div class="nb-sol"><h2 data-gel>${L('Gezmeye gelenlerin sorduğu', 'What couples ask on a visit')}</h2><p>${L('Burada olmayanı telefonda sorun, ben açıyorum.', 'If yours isn’t here, ring and ask. I’m the one who picks up.')}</p>${yer.ara('nb-tel')}</div>${part('sorular')}</section>

    ${yer.bolum({ id: 'nb-iletisim', baslik: L('Bağı gezmek kırk dakika sürüyor', 'A visit takes forty minutes'), yazi: L('Haftanın her günü, randevuyla. Düğün olan günlerde öğlene kadar geziyoruz, sonra bahçe kuruluyor. Ben gezdiriyorum, dedem çayı koyuyor.', 'Any day of the week, by appointment. On wedding days we stop at noon, when the garden is being set up. I’ll show you round and my grandfather will make the tea.'), yollar: [['P', L('<b>Araba:</b> Konak’tan 45 dakika, Urla çıkışından 7 kilometre', '<b>Car:</b> 45 minutes from Konak, 7 kilometres from the Urla exit')], ['S', L('<b>Servis:</b> düğün günü Konak ve Üçkuyular’dan', '<b>Shuttle:</b> from Konak and Üçkuyular on the wedding day')], ['U', L('<b>Havalimanı:</b> Adnan Menderes, bir saat', '<b>Airport:</b> Adnan Menderes, one hour')]], dugme: ['nb-dugme', 'nb-dugme cizgi'], form: [L('Sizi arayayım', 'I’ll call you'), L('Tarih belli değilse de yazın. Hangi aylar boş, kaça geliyor, telefonda konuşuruz.', 'You don’t need a date yet. We can go through free months and prices on the phone.')], foto: `<figure class="nb-leyla">${img('dugun/leyla', L('Leyla, taş duvarın önünde kır çiçeklerinin yanında gülüyor', 'Leyla laughing beside wild flowers in front of a stone wall'))}</figure>` })}
    </main>
    ${yer.alt(L('Urla’da bağın içinde düğün mekânı. Bağ 1974’ten, düğünler 2011’den beri.', 'A wedding venue in a vineyard in Urla. Vines since 1974, weddings since 2011.'), [[L('İletişim', 'Contact'), [yer.ara(), yer.yaz(), yer.yol()]], [L('Düğün', 'Weddings'), [go('nb-tarih', L('Boş tarihler ve fiyat', 'Free dates and prices')), go('nb-masa', L('Masa planı', 'Table plan')), go('nb-yemek', L('Menüler', 'Menus')), go('nb-gun', L('Düğün günü', 'The day'))]], [L('Pratik', 'Practical'), [go('nb-yol', L('Yol tarifi ve servis', 'Directions and shuttle')), go('nb-soru', L('Sık sorulanlar', 'Common questions')), L('Kına ve nişan, hafta içi', 'Henna nights and engagements, weekdays')]]])}`,

  parts: {
    bosgun: s => `<small>${L('Sıradaki boş cumartesiler', 'Next free Saturdays')}</small>${cmts.filter(k => bosMu(s, k)).slice(0, 4).map(k => btn('gunGit', k, `<b>${k % 100}</b>${ayEki(k)}`, '', `aria-pressed="${s.f.gun === k}"`)).join('')}`,
    // Bütün sezon tek bakışta: dolu günün üstü çizili, seçilen gün daire içinde
    takvim: s => {
      const k = s.f.gun, a = trh(k).getMonth(), [yag, gece] = HAVA[a], siz = s.is.some(x => x.siz && x.gun === k);
      return `<div class="nb-sezon">${AYLAR.map(m => `<section><h3>${ayAd(m)}</h3><div>${[['Cu', 'Fr'], ['Ct', 'Sa'], ['Pz', 'Su']].map(g => `<small>${L(...g)}</small>`).join('')}${gunler(m).map((g, i) => { const bos = bosMu(s, g), benim = s.is.some(x => x.siz && x.gun === g), sec = k === g; return btn('gun', g, `<b>${g % 100}</b>${dolunay(g) ? '<em></em>' : ''}${bos || benim ? '' : cizArti}${sec ? cizHalka : ''}`, `${benim ? 'siz' : ''} ${cmt(g) ? 'cmt' : ''}`, `aria-pressed="${sec}" aria-label="${virgullu([trhYaz(g), benim ? L('size ayrıldı', 'held for you') : bos ? L('boş', 'free') : L('dolu', 'taken')])}" ${i ? '' : `style="grid-column:${sutun(g)}"`} ${bos || benim ? '' : 'disabled'}`); }).join('')}</div></section>`).join('')}</div>
      <p class="nb-hava"><b>${trhYaz(k)}</b>${siz ? L('Bu günü sizin için tutuyoruz. ', 'We’re holding this day for you. ') : ''}${BAYRAM[k] ? L(`${BAYRAM[k][0]}, misafirin çoğu memlekette oluyor. `, `It’s ${BAYRAM[k][1]}, when many guests will be away with family. `) : ''}${L(`Güneş ${saatte(saat(batis(k)))} batıyor, hava gece ${gece} dereceye kadar iniyor.`, `The sun sets at ${vakit(saat(batis(k)))} and it gets down to about ${gece}° at night.`)} ${L(`${ayAd(a)} ayında`, `In ${ayAd(a)}`)} ${yag ? L(`ortalama ${yag} gün yağmur yağıyor.`, `it rains ${yag} days on average.`) : L('yağmur neredeyse hiç yağmıyor.', 'it hardly rains at all.')} ${L(`O gece ${ayYaz(ayEvre(k))[0]}.`, `That night ${ayYaz(ayEvre(k))[1]}.`)}<small><i></i>${L('Dolunay geceleri', 'Full moon nights')}</small></p>`;
    },
    fiyat: s => {
      const f = s.f;
      return `<header><h3>${L('Teklif', 'Quote')}</h3><span>${trhYaz(f.gun, { day: 'numeric', month: 'long', weekday: 'short' })}</span></header>
        <label for="nbKisi">${L('Davetli', 'Guests')}<output>${f.kisi}</output></label><input id="nbKisi" type="range" min="100" max="400" step="10" value="${f.kisi}" data-bind="kisi" style="--d:${(f.kisi - 100) / 3}%">
        <div class="nb-msec" role="group" aria-label="${L('Menü', 'Menu')}">${MENU.map(m => btn('menu_', m.id, L(...m.kisa), '', `aria-pressed="${f.menu === m.id}"`)).join('')}</div>
        <ul>${EKLER.map(([id, tr, en, p]) => `<li>${btn('ek', id, `<i>${icon('onay')}</i><span>${L(tr, en)}</span><b>${money(p)}</b>`, '', `role="checkbox" aria-checked="${!!f.ek[id]}"`)}</li>`).join('')}</ul>
        <dl><div><dt>${L(`${f.kisi} kişi × ${money(kisiBasi(f))}`, `${f.kisi} guests × ${money(kisiBasi(f))}`)}</dt><dd>${money(kisiBasi(f) * f.kisi)}</dd></div>${ekTop(f) ? `<div><dt>${L('Ekler', 'Extras')}</dt><dd>${money(ekTop(f))}</dd></div>` : ''}<div class="nb-top"><dt>${L('Toplam', 'Total')}</dt><dd>${money(topla(f))}</dd></div></dl>
        ${bosMu(s, f.gun) ? btn('geziAc', '', L('Gezmeye gelin, günü 7 gün tutalım', 'Book a visit, we’ll hold the date'), 'nb-dugme') : `<p class="nb-ayrildi">${icon('onay')}${L('Bu günü 7 gün sizin için tutuyoruz', 'We’re holding this date for you for 7 days')}</p>`}
        <p class="nb-dahil"><b>${L('İçinde:', 'Included:')}</b> ${L('masa, sandalye, örtü, servis ekibi, ses ve ışık, vale, jeneratör, KDV.', 'tables, chairs, linen, waiting staff, sound and lights, valet parking, generator, VAT.')}</p><p class="nb-dahil"><b>${L('Bizde yok:', 'We don’t do:')}</b> ${L('kuaför, davetiye, gelin arabası, nikâh şekeri. İyi bildiğimiz birkaç kişinin numarasını veriyoruz.', 'hair, invitations, the car or favours. We can pass on a few good numbers.')}</p>`;
    },
    mantarlar: s => mantarlar(s.yagmur ? 'salon' : s.alan, s.f.kisi),
    masalar: s => {
      const n = s.f.kisi, m = masaSay(n), av = n <= 180;
      return `<label for="nbKisi2">${L('Davetli', 'Guests')}<output>${n}</output></label><input id="nbKisi2" type="range" min="100" max="400" step="10" value="${n}" data-bind="kisi" style="--d:${(n - 100) / 3}%">
        <div class="nb-alan">${btn('alan', 'bahce', L('Çim bahçe', 'Lawn'), '', `aria-pressed="${!s.yagmur && s.alan === 'bahce'}"`)}${btn('alan', 'avlu', L('Taş avlu', 'Stone courtyard'), '', `aria-pressed="${!s.yagmur && s.alan === 'avlu'}" ${av ? '' : 'disabled'}`)}${btn('alan', 'salon', `${icon('damla')}${L('Yağmur yağarsa', 'If it rains')}`, 'yag', `aria-pressed="${s.yagmur}"`)}</div>
        <p class="nb-kac" aria-live="polite"><b>${L(`${m} masa`, `${m} tables`)}</b>${s.yagmur ? L('Hepsi salona geçiyor. Kırk dakika sürüyor, piste uzak masa kalmıyor.', 'They all move into the hall. It takes forty minutes, and no table ends up far from the dance floor.') : s.alan === 'avlu' ? (m > 14 ? L('Avlu neredeyse doluyor, dans için fıskiyenin önü kalıyor.', 'The courtyard is nearly full. You dance in front of the fountain.') : L('Avluda rahat oturuyorsunuz. Zemin taş, topuklular batmıyor.', 'Plenty of room in the courtyard, and heels are safe on the stone.')) : m > 32 ? L('Bahçe doluyor. Nikâh sandalyelerini yemekten önce kaldırıyoruz.', 'The lawn is full. We clear the ceremony chairs before dinner.') : L('Pistin etrafı doluyor, arkada çocuklara koşacak yer kalıyor.', 'The tables fill up around the dance floor and the children still have room to run at the back.')}</p>
        ${av ? '' : `<p class="nb-dip">${L('Avlu 180 kişiye kadar.', 'The courtyard takes up to 180.')}</p>`}<p class="nb-dip">${L('Aileleri piste yakın, gençleri orkestranın önüne, büyükleri hoparlörden uzağa oturtun. Yirmi kişilik uzun masa isterseniz iki mantarı birleştiriyoruz.', 'Put families near the dance floor, friends in front of the band and older guests away from the speakers. For a long table of twenty we push two corks together.')}</p>`;
    },
    yemek: s => {
      const m = mn(s.kart);
      return `<div class="nb-msec" role="group" aria-label="${L('Menüler', 'Menus')}">${MENU.map(x => btn('kart', x.id, L(...x.kisa), '', `aria-pressed="${s.kart === x.id}"`)).join('')}</div><article><h3>${L(...m.ad)}</h3><p class="nb-not">${L(...m.not)}</p>${m.bolum.map(([b, l]) => `<section><h4>${L(...b)}</h4>${l.map(x => `<p>${L(...x)}</p>`).join('')}</section>`).join('')}<footer><b>${money(m.p)}</b>${L('kişi başı, cumartesi', 'per person, Saturdays')}<small>${L(`Cuma ve pazar ${money(Math.round(m.p * .085) * 10)}`, `${money(Math.round(m.p * .085) * 10)} on Fridays and Sundays`)}</small></footer></article>${btn('menuSec', m.id, L('Bu menüyle fiyatı görün', 'See the price with this menu'), 'nb-dugme')}`;
    },
    // Fotoğraflar ampullü ipe asılı; gökyüzü soldan sağa öğleden geceye dönüyor
    gunluk: s => {
      const k = s.f.gun, v = vakitler(k), e = ayEvre(k);
      const olay = [
        ['14.00', L('Kapılar açılıyor', 'We open the gates'), L('Biz masaları kurarken siz odalarda hazırlanıyorsunuz. Kuaförünüz buraya geliyor, priz bol.', 'You get ready in the rooms while we lay the tables. Your hairdresser can come here. There are plenty of sockets.'), img('dugun/kurulum', L('Yukarıdan taş avlu, iki kişi yuvarlak masaları hazırlıyor', 'The stone courtyard from above, two people laying the round tables'))],
        [saat(v.gelis), L('İlk misafirler', 'First guests'), L('Avluda koruk şerbeti ve sıcak ekmek. Yarım saat erken gelen mutlaka oluyor.', 'Grape sherbet and hot bread in the courtyard. Someone always turns up half an hour early.'), img('dugun/avlu', L('Taş avluda fıskiyenin etrafında kurulmuş masalar', 'Tables around the fountain in the stone courtyard'))],
        [saat(v.nikah), L('Nikâh', 'The ceremony'), L('Çınarın altında. Memur Urla’dan geliyor, trafiğe göre on dakika oynuyor.', 'Under the plane tree. The registrar comes from Urla, give or take ten minutes.'), img('dugun/nikah', L('Büyük ağacın altında nikâh için beyaz tüllü çerçeve ve ahşap sandalyeler', 'A white draped frame and wooden chairs under a big tree'))],
        [saat(v.yemek), L('Yemek', 'Dinner'), L('Mezeler masada bekliyor, tandır güneş batınca çıkıyor.', 'The meze is waiting on the table. The lamb comes out once the sun is down.'), img('dugun/masa', L('Söğüdün altında uzun düğün masası', 'A long wedding table under a willow'))],
        [saat(v.taki), L('Takı ve ilk dans', 'Gold and first dance'), L('Takı 200 kişide kırk dakika sürüyor. Bitince dedem zeybeğe kalkıyor, pist açılıyor.', 'Guests queue to pin gold on the couple. With 200 people that takes forty minutes. Then my grandfather gets up for the zeybek.'), loop('dugun/dans-v')],
        ['24.00', L('Bahçede müzik bitiyor', 'Music outside ends'), L('Kalanlar salonda devam ediyor. İzmir servisi 00.30’da ve 01.30’da.', 'Whoever’s left carries on in the hall. Shuttles to İzmir leave at 00:30 and 01:30.'), img('dugun/gece', L('Gelinle damat havai kıvılcımlar tutan misafirlerin arasından geçiyor', 'The couple walking between guests holding sparklers'))]
      ];
      return `<div class="kap nb-bas"><h2 data-gel>${L('Düğün günü güneşe göre kuruluyor', 'We plan the day around the sun')}</h2><p>${L(`${gunde(k)} güneş ${saatte(saat(v.batis))} batıyor. Nikâhı bir saat kadar önceye koyuyoruz, fotoğraflar o ışıkta güzel çıkıyor. `, `On ${gunAy(k)} the sun sets at ${vakit(saat(v.batis))}. We put the ceremony about an hour before, when the light is best for photos. `)}${go('nb-tarih', L('Başka gün seçin, saatler değişsin', 'Pick another date and the times change'), 'nb-bag')}</p></div>
      <div class="nb-gok"><i class="gunes"></i><svg class="nb-ay" viewBox="-24 -24 48 48" role="img" aria-label="${L(`O gece ${ayYaz(e)[0]}`, `That night ${ayYaz(e)[1]}`)}"><circle r="20"/><path d="${ayCiz(e)}"/></svg><ol>${olay.map(([t, ad, yazi, foto], i) => `<li style="--i:${i}"><span class="nb-ip">${[1, 2, 3, 4, 5].map(j => `<i style="--t:${j / 6}"></i>`).join('')}</span><figure>${foto}</figure><time>${vakit(t)}</time><h3>${ad}</h3><p>${yazi}</p></li>`).join('')}</ol></div>`;
    },
    davetiye: s => {
      const k = s.f.gun, v = vakitler(k), [a, b] = s.isimler, soguk = HAVA[trh(k).getMonth()][1] < 20;
      return `<div class="nb-isimler"><label>${L('Birinizin adı', 'One name')}<input data-bind="isimYaz" data-arg="0" maxlength="18" autocomplete="off" value="${esc(a)}" placeholder="${L('Ayşe', 'Emma')}"></label><label>${L('Öbürünün adı', 'The other')}<input data-bind="isimYaz" data-arg="1" maxlength="18" autocomplete="off" value="${esc(b)}" placeholder="${L('Can', 'Jack')}"></label>${btn('kopya', '', L('Arka yüzün metnini kopyala', 'Copy the text for the back'), 'nb-dugme cizgi')}</div>
      <div class="nb-kartlar"><article class="on">${nar}<p>${L('Evleniyoruz, sizi de bekliyoruz', 'We’re getting married and we’d love you to be there')}</p><h3>${esc(a) || L('Ayşe', 'Emma')}<span>&amp;</span>${esc(b) || L('Can', 'Jack')}</h3><p><b>${trhYaz(k, { day: 'numeric', month: 'long', year: 'numeric' })}</b>${virgullu([trhYaz(k, { weekday: 'long' }), L(`nikâh ${saat(v.nikah)}`, `ceremony at ${vakit(saat(v.nikah))}`)])}</p><p>Narlıbağ<br>Yağcılar, Urla</p></article>
      <article class="arka"><h4>${L('Nasıl gelinir', 'How to find us')}</h4><p>${L('İzmir–Çeşme otoyolunda Urla çıkışından sapın, Yağcılar tabelalarını izleyin. Çıkıştan bağa 7 kilometre. Son 2 kilometrede sokak lambası yok, yol kenarındaki fenerleri takip edin.', 'Take the Urla exit on the İzmir–Çeşme motorway and follow the signs for Yağcılar. It’s 7 kilometres from the exit. There are no street lights on the last 2 kilometres, so follow the lanterns by the road.')}</p><h4>${L('Servis', 'Shuttle')}</h4><table><tbody>${servis(v).map(([y, t]) => `<tr><th scope="row">${y}</th><td>${t}</td></tr>`).join('')}</tbody></table><p>${L(`Yemek çimde, topuklu giyecekler için girişte topuk kapağı var.${soguk ? ' Gece serin oluyor, yanınıza hırka alın.' : ''}`, `Dinner is on the lawn, so there are heel caps at the entrance.${soguk ? ' It gets cool at night. Bring a jumper.' : ''}`)}</p></article></div>`;
    }
  },

  layers: {
    gezi: s => (s.layer.ok
      ? { type: 'pencere nb-pencere', label: L('Randevunuz alındı', 'Your visit is booked'), html: `<div class="nb-oldu">${img('dugun/leyla')}<div><h2>${L('Görüşmek üzere', 'See you then')}</h2><p>${L(`${day(s.layer.g, { weekday: 'long', day: 'numeric', month: 'long' })} saat ${s.layer.t}, bağın kapısında. Konumu mesajla yolladım.`, `${day(s.layer.g, { weekday: 'long', day: 'numeric', month: 'long' })} at ${vakit(s.layer.t)}, at the vineyard gate. I’ve texted you the location.`)}</p><p>${L(`${gunAy(s.f.gun)} gününü 7 gün sizin için tutuyorum, bu sürede başka çifte vermiyoruz.`, `I’m holding ${gunAy(s.f.gun)} for you for 7 days. Nobody else can have it until then.`)}</p>${btn('close', '', L('Tamam', 'Done'), 'nb-dugme')}</div></div>` }
      : { type: 'pencere nb-pencere', label: L('Gezmek için randevu', 'Book a visit'), html: `<form class="nb-form" data-submit="gezi"><h2>${L('Ne zaman gelirsiniz?', 'When can you come?')}</h2><p>${L(`${trhYaz(s.f.gun)}, ${s.f.kisi} kişi, ${money(topla(s.f))}. Bu günü 7 gün tutuyoruz.`, `${trhYaz(s.f.gun)}, ${s.f.kisi} guests, ${money(topla(s.f))}. We’ll hold the date for 7 days.`)}</p>
        <fieldset><legend>${L('Gün', 'Day')}</legend>${[2, 3, 5].map((g, i) => `<label><input type="radio" name="g" value="${g}" ${i ? '' : 'checked'}><span>${day(g, { weekday: 'short', day: 'numeric', month: 'short' })}</span></label>`).join('')}</fieldset><fieldset><legend>${L('Saat', 'Time')}</legend>${['11.00', '15.00', '18.00'].map((t, i) => `<label><input type="radio" name="t" value="${t}" ${i ? '' : 'checked'}><span>${vakit(t)}</span></label>`).join('')}</fieldset>
        <label class="nb-alanlar">${L('İsimleriniz', 'Your names')}<input name="ad" maxlength="40" autocomplete="off" value="${esc(s.isimler.filter(Boolean).join(' & '))}" placeholder="${L('Ayşe & Can', 'Emma & Jack')}"></label><label class="nb-alanlar">${L('Telefon', 'Phone')}<input name="tel" maxlength="20" inputmode="tel" autocomplete="off" placeholder="05xx xxx xx xx"></label><button class="nb-dugme">${L('Randevuyu al', 'Book the visit')}</button><small>${L('Örnek sitedir, randevu oluşturulmaz.', 'Sample site, no visit is booked.')}</small></form>` })
  },

  act: {
    gun(s, k) { s.f.gun = +k; }, gunGit(s, k) { s.f.gun = +k; document.getElementById('nb-tarih').scrollIntoView({ behavior: 'smooth' }); },
    kisi(s, v) { s.f.kisi = +v; if (+v > 180) s.alan = 'bahce'; }, menu_(s, id) { s.f.menu = id; }, ek(s, id) { s.f.ek[id] = !s.f.ek[id]; },
    alan(s, a) { s.yagmur = a === 'salon'; if (a !== 'salon') s.alan = a; }, kart(s, id) { s.kart = id; }, isimYaz(s, v, el) { s.isimler[+el.dataset.arg] = v; },
    kopya(s) {
      const v = vakitler(s.f.gun), t = document.createElement('textarea'), odak = document.activeElement;
      t.value = [L('Narlıbağ, Bağ Yolu 7, Yağcılar, Urla', 'Narlıbağ, Bağ Yolu 7, Yağcılar, Urla'), ...document.querySelectorAll('.nb-kartlar .arka > p')].map(x => x.textContent ?? x).concat(servis(v).map(x => x.join(': '))).join('\n');
      t.style.cssText = 'position:fixed;opacity:0'; document.body.append(t); t.select(); let ok = false; try { ok = document.execCommand('copy'); } catch { /* izin yok */ } t.remove(); odak?.focus({ preventScroll: true });
      return { toast: ok ? L('Metin kopyalandı', 'Text copied') : L('Kopyalanamadı, metni kartın üstünden seçin', 'Couldn’t copy. Select the text on the card instead.') };
    },
    geziAc(s) { if (!bosMu(s, s.f.gun)) s.f.gun = cmts.find(k => bosMu(s, k)) || s.f.gun; s.layer = { name: 'gezi' }; },
    menuSec(s, id) { s.f.menu = id; document.getElementById('nb-tarih').scrollIntoView({ behavior: 'smooth' }); },
    gezi(s, v) {
      s.is.unshift({ id: s.sonNo++, ad: v.ad.trim() || ['Ayşe & Can', 'Emma & Jack'], gun: s.f.gun, kisi: s.f.kisi, menu: s.f.menu, ek: { ...s.f.ek }, hal: 'gezi', odenen: 0, gezi: [+v.g, v.t], alan: s.alan, tel: v.tel.trim() || '0535 000 00 00', ozel: [0, 0, 0], not: [['Siteden geldi. Masa planını da orada denemiş.', 'Came from the website and tried the table plan there.']], siz: true, yeni: true });
      s.dosya = s.sonNo - 1; s.pay = Math.floor(s.f.gun / 100) - 1; s.layer = { name: 'gezi', ok: true, g: +v.g, t: v.t };
      return { toast: L('Randevunuz alındı', 'Your visit is booked'), panel: true };
    },
    pay(s, a) { s.pay = +a; }, dosyaSec(s, id) { s.dosya = +id; }, tik(s, a) { s.tik[a] = !s.tik[a]; },
    dosyaAc(s, id) { s.dosya = +id; return { panel: 'dosya' }; },
    hava(s, a) { const x = s.is.find(i => i.id === s.dosya); if (!!x.salon === (a === 'salon')) return; x.salon = a === 'salon'; return { toast: x.salon ? L('Çifte, mutfağa ve servis şoförüne haber gitti', 'The couple, the kitchen and the drivers have been told') : L('Bahçede kalıyoruz, herkese haber gitti', 'Staying in the garden, everyone has been told') }; },
    teklif(s, id) { const x = s.is.find(i => i.id === +id); x.hal = 'teklif'; x.yeni = false; return { toast: L(`${isim(x.ad)} için ${money(topla(x))} teklif gönderildi`, `Quote of ${money(topla(x))} sent to ${isim(x.ad)}`) }; },
    kapora(s, id) { const x = s.is.find(i => i.id === +id); x.hal = 'kesin'; x.odenen = 1; return { toast: L(`${gunAy(x.gun)} kesinleşti`, `${gunAy(x.gun)} is confirmed`) }; },
    tahsil(s, id) { const x = s.is.find(i => i.id === +id); x.odenen++; const t = money(topla(x) * [.2, .4, .4][x.odenen - 1]); return { toast: L(`${t} tahsil edildi`, `${t} received`) }; }
  },

  panel: {
    name: ['Düğün defteri', 'Wedding diary'], hint: ['Günde bir düğün. Sezon mayıs – ekim.', 'One wedding a day. Season May to October.'],
    tabs: [['talep', ['Görüşmeler', 'Enquiries'], s => s.is.filter(x => x.hal === 'gezi').length], ['dosya', ['Düğün dosyası', 'Wedding file']], ['takvim', ['Takvim', 'Calendar']], ['odeme', ['Ödemeler', 'Payments']]],
    view: {
      talep: s => `<div class="p-bas"><div><h1>${L('Görüşmeler', 'Enquiries')}</h1><p>${L('Gezmeye gelecekler, teklif bekleyenler, kaporasını verenler', 'Visits to come, quotes sent, deposits paid')}</p></div></div><div class="nb-cift">${s.is.map(x => `<article class="kutu ${x.yeni ? 'yeni-kart' : ''}"><header><h2>${isim(x.ad)}</h2>${tag(L(...HAL[x.hal][0]), HAL[x.hal][1])}</header><p class="nb-ptarih">${trhYaz(x.gun)}</p><p>${virgullu([kisiYaz(x.kisi), kucuk(L(...mn(x.menu).ad)), ...EKLER.filter(e => x.ek[e[0]]).map(e => kucuk(L(e[1], e[2]).split(/[,،]/)[0]))])}</p>${x.gezi ? `<p class="nb-gelis">${icon('saat')}${L(`${day(x.gezi[0], { weekday: 'long' })} ${saatte(x.gezi[1])} gezmeye geliyorlar`, `Visiting on ${day(x.gezi[0], { weekday: 'long' })} at ${vakit(x.gezi[1])}`)}</p>` : ''}<footer><strong>${money(topla(x))}</strong>${x.hal === 'gezi' ? btn('teklif', x.id, L('Teklifi gönder', 'Send the quote'), 'p-dugme ana') : x.hal === 'teklif' ? btn('kapora', x.id, L('Kapora geldi', 'Deposit received'), 'p-dugme ana') : btn('dosyaAc', x.id, L('Dosyayı aç', 'Open the file'), 'p-dugme')}</footer></article>`).join('')}</div>
        <div class="p-izgara nb-alt2"><div class="kutu s7"><h2>${L('Gezmeye gelecekler', 'Coming to visit')}</h2><ul class="nb-gezen">${[...s.is.filter(x => x.gezi).map(x => [...x.gezi, x.ad, x.kisi, x.not[0]]), ...GEZI].sort((a, b) => a[0] - b[0] || a[1].localeCompare(b[1])).map(([g, t, ad, kisi, not]) => `<li><time><b>${day(g, { weekday: 'long' })}</b>${vakit(t)}</time><p>${virgullu([`<b>${isim(ad)}</b>`, kisiYaz(kisi)])}<small>${L(...not)}</small></p></li>`).join('')}</ul></div>
          <div class="kutu s5"><h2>${L('Aranacaklar', 'Phone calls')}</h2><ul class="nb-isler">${ARA.map(([ad, ne], i) => `<li>${btn('tik', `ara-${i}`, `<i>${icon('onay')}</i><span>${L(...ad)}</span><small>${L(...ne)}</small>`, '', `role="checkbox" aria-checked="${!!s.tik[`ara-${i}`]}"`)}</li>`).join('')}</ul></div></div>`,
      dosya: s => {
        const x = s.is.find(i => i.id === s.dosya) || s.is[0], v = vakitler(x.gun), [vej, glu, coc] = x.ozel, yeri = x.salon ? 'salon' : x.alan === 'avlu' && x.kisi <= 180 ? 'avlu' : 'bahce';
        return `<div class="p-bas"><div><h1>${isim(x.ad)}</h1><p>${virgullu([trhYaz(x.gun), kisiYaz(x.kisi), `<bdi dir="ltr">${esc(x.tel)}</bdi>`])}</p></div><div class="nb-pay">${s.is.map(i => btn('dosyaSec', i.id, isim(i.ad), 'p-dugme', `aria-pressed="${i.id === x.id}"`)).join('')}</div></div>
        <div class="p-izgara"><div class="kutu s8 nb-pplan"><header><h2>${L(`Masa planı, ${masaSay(x.kisi)} masa`, `Table plan, ${masaSay(x.kisi)} tables`)}</h2><div class="nb-karar" role="group" aria-label="${L('Hava kararı', 'Weather decision')}">${btn('hava', 'bahce', yeri === 'avlu' || (x.salon && x.alan === 'avlu') ? L('Avluda', 'Courtyard') : L('Bahçede', 'Garden'), 'p-dugme', `aria-pressed="${!x.salon}"`)}${btn('hava', 'salon', `${icon('damla')}${L('Salona geç', 'Move to the hall')}`, 'p-dugme', `aria-pressed="${!!x.salon}"`)}</div></header><div class="nb-kroki"><div class="nb-harita">${kroki('p')}<div class="nb-mantarlar">${mantarlar(yeri, x.kisi)}</div></div></div></div>
          <div class="s4 nb-yan"><div class="kutu"><h2>${L('Günün akışı', 'Running order')}</h2><ol class="nb-akis">${[['12.00', L('Hava kararı', 'Weather decision')], ['16.00', L('Ses kontrolü, ekmek fırında', 'Sound check, bread in the oven')], [saat(v.gelis - 45), L('Servis Konak’tan kalkıyor', 'Shuttle leaves Konak')], [saat(v.nikah), L('Nikâh', 'Ceremony')], [saat(v.yemek), L('Yemek', 'Dinner')], [saat(v.taki), L('Takı, ilk dans', 'Gold, first dance')], ['24.00', L('Bahçede müzik bitiyor', 'Music outside ends')]].map(([t, a]) => `<li><time>${vakit(t)}</time>${a}</li>`).join('')}</ol></div>
          <div class="kutu"><h2>${L('Mutfak', 'Kitchen')}</h2><ul class="nb-tabak">${[[x.kisi - vej - glu - coc, L(...mn(x.menu).kisa)], [vej, L('etsiz', 'no meat')], [glu, L('glutensiz', 'gluten-free')], [coc, L('çocuk', 'children')]].filter(y => y[0]).map(([a, b]) => `<li><b>${a}</b>${b}</li>`).join('')}</ul></div></div>
          <div class="kutu s6"><h2>${L('Yapılacaklar', 'To do')}</h2><ul class="nb-isler">${ISLER.map(([ad, g], i) => `<li>${btn('tik', `${x.id}-${i}`, `<i>${icon('onay')}</i><span>${L(...ad)}</span><small>${once(x.gun, g)}</small>`, '', `role="checkbox" aria-checked="${!!s.tik[`${x.id}-${i}`]}"`)}</li>`).join('')}</ul></div>
          <div class="kutu s6"><h2>${L('Unutma', 'Don’t forget')}</h2><ul class="nb-notlar">${x.not.map(n => `<li>${L(...n)}</li>`).join('')}</ul></div></div>`;
      },
      takvim: s => { const a = s.pay, g = gunler(a), dolu = m => gunler(m).filter(k => !bosMu(s, k)).length; return `<div class="p-bas"><div><h1>${new Date(YIL, a, 1).toLocaleDateString(ORI_DIL.yerel, { month: 'long', year: 'numeric' }).replace(' г.', '')}</h1><p>${L(`${dolu(a)} gün dolu, ${g.length - dolu(a)} gün boş`, `${dolu(a)} days booked, ${g.length - dolu(a)} free`)}</p></div></div>
        <div class="nb-aylar">${AYLAR.map(m => btn('pay', m, `<b>${ayAd(m)}</b><span><i style="width:${dolu(m) / gunler(m).length * 100}%"></i></span><small>${kacta(dolu(m), gunler(m).length)}</small>`, 'kutu', `aria-pressed="${a === m}"`)).join('')}</div>
        <div class="nb-pgun">${g.map((k, i) => { const x = s.is.find(z => z.gun === k); return `<div class="${x ? x.hal : DOLU.includes(k) ? 'kesin' : ''} ${x?.yeni ? 'yeni-kart' : ''}" ${i ? '' : `style="grid-column:${sutun(k)}"`}><b>${k % 100}</b><small>${trhYaz(k, { weekday: 'short' })}</small><p>${x ? `${isim(x.ad)}<br>${kisiYaz(x.kisi)}` : DOLU.includes(k) ? L('Düğün var', 'Wedding') : L('Boş', 'Free')}</p></div>`; }).join('')}</div>`; },
      odeme: s => { const l = s.is.filter(x => x.hal === 'kesin'); return `<div class="p-bas"><div><h1>${L('Ödemeler', 'Payments')}</h1><p>${L('%20 kapora, düğünden 60 gün önce %40, kalanı düğün haftası', '20% deposit, 40% sixty days before, the rest in the week of the wedding')}</p></div></div>${kpi([[L('Kesinleşen düğün', 'Confirmed weddings'), DOLU.length + l.length], [L('Sezon cirosu', 'Season revenue'), money(DOLU.length * 512000 + l.reduce((t, x) => t + topla(x), 0))], [L('Siteden gelen', 'From the website'), L('%64', '64%')]])}<div class="p-izgara"><div class="kutu s7"><ul class="liste nb-od">${l.map(x => `<li><div><b>${isim(x.ad)}</b><small>${virgullu([trhYaz(x.gun), money(topla(x))])}</small><span class="nb-dilim">${[20, 40, 40].map((y, i) => `<i style="flex:${y}" class="${i < x.odenen ? 'odendi' : ''}">${L(`%${y}`, `${y}%`)}</i>`).join('')}</span></div>${x.odenen < 3 ? btn('tahsil', x.id, L('Ödeme alındı', 'Payment received'), 'p-dugme ana') : tag(L('Borcu yok', 'Paid in full'), 'iyi')}</li>`).join('')}</ul></div><div class="s5">${ranks(L('En çok seçilen menü', 'Most chosen menu'), MENU.map((m, i) => [L(...m.ad), [22, 51, 27][i]]), n => L(`%${n}`, `${n}%`))}</div></div>`; }
    }
  },
  film: {
    title: ['Narlıbağ tanıtım videosu', 'Narlıbağ promo video'], text: ['Instagram’da, İzmir’de yaşayan yeni nişanlı çiftlere gösteriliyor. Tıklayan müsait tarihlere gidiyor.', 'Shown on Instagram to newly engaged couples in İzmir. Tapping it opens the available dates.'],
    muzik: 'There is Romance', sesler: ['tr', 'en', 'ru', 'ar'],
    ses: ['Urla’da, bağın içinde kır düğünü yapıyoruz. Yüz kişilik de olur, dört yüz kişilik de. Günde tek düğün alıyoruz, mekân bütün gece sizin. Müsait tarihler ve fiyatlar sitemizde, bir bakın.', 'We do vineyard weddings in Urla, for anything from a hundred to four hundred guests. We only take one wedding a day, so the place is yours all night. Have a look at our website for available dates and prices.'],
    post: [`${YIL} tarihlerimiz açıldı. Haziran ve eylül cumartesileri çabuk doluyor, kalan günler ve fiyatlar profildeki linkte. #urladüğün #kırdüğünü #izmirdüğünmekanları`, `Our ${YIL} dates are open. Saturdays in June and September go fast. Remaining dates and prices at the link in bio. #urla #vineyardwedding`],
    scenes: [{ text: ['Urla’da kır düğünü', 'Vineyard weddings in Urla'], shot: ['Bahçe', 'The garden'] }, { text: ['100 ile 400 kişi arası', '100 to 400 guests'], shot: ['Yemek', 'Dinner'] }, { text: ['Günde tek düğün', 'One wedding a day'], shot: ['Yüzük', 'The ring'] }, { text: ['Yemekli ya da kokteyl', 'Seated dinner or cocktail'], shot: ['Gece', 'The evening'] }, { text: ['Bahçede müzik 24.00’e kadar', 'Music outside until midnight'], shot: ['İlk dans', 'First dance'] }, { text: [`${YIL} tarihleri açıldı`, `${YIL} dates are open`], small: ['Müsait günler ve fiyatlar sitemizde', 'Available days and prices on our website'], cta: ['Fiyat al', 'Get a price'], shot: ['Işıklar altında', 'Under the lights'] }]
  }
});
// Servis saatleri nikâh saatine göre: misafir karşılama başlarken bağda oluyor
function servis(v) {
  return [[L('Konak, iskele önü', 'Konak, by the pier'), vakit(saat(v.gelis - 45))], [L('Üçkuyular', 'Üçkuyular'), vakit(saat(v.gelis - 30))], [L('Urla meydanı', 'Urla square'), vakit(saat(v.gelis - 10))], [L('Dönüş', 'Back to İzmir'), L('00.30 ve 01.30', '00:30 and 01:30')]];
}
// Ayın aydınlık yüzü: büyürken sağdan, küçülürken soldan
function ayCiz(e) {
  const buyur = e < .5, f = buyur ? e : 1 - e, rx = Math.abs(Math.cos(2 * Math.PI * f)) * 20, y = buyur ? 1 : 0;
  return `M0-20A20 20 0 0 ${y} 0 20A${rx.toFixed(1)} 20 0 0 ${f < .25 ? 1 - y : y} 0-20z`;
}
