// Pervane Kimya: Gebze'de hammadde deposu. Site alıcıya, panel satış masasına ve depoya konuşur.
// Siteden istenen teklif panelde fiyatlanır, verilen fiyat müşterinin "Tekliflerim" ekranına döner; stok iki tarafta da aynıdır.

const SEKTOR = [['gida', 'Gıda', 'Food'], ['temizlik', 'Temizlik ürünü', 'Cleaning products'], ['kozmetik', 'Kozmetik', 'Cosmetics'], ['boya', 'Boya, plastik', 'Paint, plastics']];
// amb: [ad, kg]; p: TL/kg; stok: kg; skt: ay cinsinden son kullanma; ph: %1'lik suda, kâğıt şeridin rengi buradan
const HAM = [
  { id: 'sitrik', tr: 'Sitrik asit monohidrat', en: 'Citric acid monohydrate', kisa: ['Sitrik asit', 'Citric acid'], cas: '5949-29-1', kod: 'E330', isaret: '!', sek: ['gida', 'temizlik', 'kozmetik'], kal: ['Gıda sınıfı, en az %99,5', 'Food grade, min. 99.5%'], ne: ['Reçel, gazoz, kireç çözücü', 'Jam, fizzy drinks, descaler'], ph: 2.2, amb: [['25 kg çuval', '25 kg bag', 25], ['1 tonluk palet', '1 tonne pallet', 1000]], p: 62, stok: 18400, lot: 'SA-2411', skt: 22, not: ['Nem kaparsa taşlaşır. Bozulmamıştır, kırıp kullanın.', 'It cakes if it gets damp. It hasn’t gone off, just break it up.'] },
  { id: 'kostik', tr: 'Payet kostik (sodyum hidroksit)', en: 'Caustic soda flakes (sodium hydroxide)', kisa: ['Payet kostik', 'Caustic soda flakes'], cas: '1310-73-2', un: 'UN 1823', isaret: 'asit', sek: ['temizlik', 'boya'], kal: ['En az %98', 'Min. 98%'], ne: ['Kalıp sabun, yağ çözücü', 'Bar soap, degreaser'], ph: 13.4, amb: [['25 kg çuval', '25 kg bag', 25], ['1 tonluk palet', '1 tonne pallet', 1000]], p: 34, stok: 24000, lot: 'KS-3305', skt: 20, not: ['Suya azar azar atın. Suyu kostiğin üstüne dökmeyin.', 'Add it to water a little at a time. Never pour water onto it.'] },
  { id: 'gliserin', tr: 'Bitkisel gliserin', en: 'Vegetable glycerine', kisa: ['Gliserin', 'Glycerine'], cas: '56-81-5', kod: 'E422', sivi: true, sek: ['kozmetik', 'gida'], kal: ['USP, en az %99,5', 'USP, min. 99.5%'], ne: ['Krem, sıvı sabun, pastacılık', 'Creams, liquid soap, baking'], ph: 7, amb: [['30 kg bidon', '30 kg canister', 30], ['250 kg varil', '250 kg drum', 250], ['1.250 kg IBC', '1,250 kg IBC', 1250]], p: 78, stok: 9750, lot: 'GL-0932', skt: 17, not: ['18 derecenin altında ağırlaşır. Bir gece ısıtılan odada bekletin.', 'It thickens below 18°. Leave it overnight in a heated room.'] },
  { id: 'karbonat', tr: 'Sodyum bikarbonat (karbonat)', en: 'Sodium bicarbonate', kisa: ['Karbonat', 'Bicarbonate'], cas: '144-55-8', kod: 'E500', sek: ['gida', 'temizlik'], kal: ['Gıda sınıfı, en az %99', 'Food grade, min. 99%'], ne: ['Kabartma tozu, banyo topu', 'Baking powder, bath bombs'], ph: 8.3, amb: [['25 kg çuval', '25 kg bag', 25], ['1 tonluk palet', '1 tonne pallet', 1000]], p: 22, stok: 14600, lot: 'NB-2056', skt: 18, not: ['Sitrik asitle yan yana dizmeyin, nem görürse köpürürler.', 'Don’t stack it next to citric acid. If they get damp, they fizz.'] },
  { id: 'sles', tr: 'SLES %70', en: 'SLES 70%', kisa: ['SLES %70', 'SLES 70%'], cas: '68891-38-3', sivi: true, isaret: 'asit', sek: ['temizlik', 'kozmetik'], kal: ['%70 aktif, açık sarı pasta', '70% active, pale yellow paste'], ne: ['Şampuan, sıvı sabun, deterjan', 'Shampoo, liquid soap, detergent'], ph: 8, amb: [['170 kg varil', '170 kg drum', 170]], p: 71, stok: 1360, lot: 'SL-7718', skt: 9, not: ['Soğuk suya yavaş yavaş verin, hızlı verirseniz jöle olur.', 'Feed it slowly into cold water. Rush it and it turns to jelly.'] },
  { id: 'benzoat', tr: 'Sodyum benzoat', en: 'Sodium benzoate', kisa: ['Sodyum benzoat', 'Sodium benzoate'], cas: '532-32-1', kod: 'E211', isaret: '!', sek: ['gida', 'kozmetik'], kal: ['Gıda sınıfı, en az %99', 'Food grade, min. 99%'], ne: ['Meşrubat, sos, krem', 'Soft drinks, sauces, creams'], ph: 8, amb: [['25 kg çuval', '25 kg bag', 25]], p: 96, stok: 3150, lot: 'SB-0467', skt: 14, not: ['Ekşi ortamda iş görür, pH 5’in üstünde koruması zayıflar.', 'It works in acidic recipes. Above pH 5 it protects poorly.'] },
  { id: 'titan', tr: 'Titanyum dioksit (rutil)', en: 'Titanium dioxide (rutile)', kisa: ['Titanyum dioksit', 'Titanium dioxide'], cas: '13463-67-7', sek: ['boya'], kal: ['En az %93 TiO₂', 'Min. 93% TiO₂'], ne: ['Duvar boyası, plastik. Gıdaya vermiyoruz.', 'Wall paint, plastics. We don’t sell it for food.'], ph: 7.5, amb: [['25 kg çuval', '25 kg bag', 25], ['1 tonluk palet', '1 tonne pallet', 1000]], p: 145, stok: 6200, lot: 'TD-1190', skt: 34, not: ['Çok tozar, maskesiz boşaltmayın.', 'Very dusty. Wear a mask when you empty the bag.'] },
  { id: 'kalsit', tr: 'Kalsit (kalsiyum karbonat)', en: 'Calcite (calcium carbonate)', kisa: ['Kalsit', 'Calcite'], cas: '471-34-1', kod: 'E170', sek: ['boya', 'gida'], kal: ['5 mikron, en az %98', '5 micron, min. 98%'], ne: ['Boyada, macunda, boruda dolgu', 'Filler for paint, putty and pipes'], ph: 9.5, amb: [['25 kg çuval', '25 kg bag', 25], ['1 tonluk big bag', '1 tonne big bag', 1000]], p: 9, stok: 52000, lot: 'KC-8841', skt: 36, not: ['Ucuz ama ağır. Nakliyesi malından pahalıya gelebilir, paletle alın.', 'Cheap but heavy. Delivery can cost more than the goods, so buy by the pallet.'] },
  { id: 'hint', tr: 'Hint yağı', en: 'Castor oil', kisa: ['Hint yağı', 'Castor oil'], cas: '8001-79-4', sivi: true, sek: ['kozmetik', 'boya'], kal: ['Soğuk pres, rafine', 'Cold-pressed, refined'], ne: ['Dudak balmı, krem, boya', 'Lip balm, creams, paint'], amb: [['25 kg bidon', '25 kg canister', 25], ['225 kg varil', '225 kg drum', 225]], p: 118, stok: 900, lot: 'HY-6124', skt: 5, not: ['Tarihi yaklaştığı için bu ay yüzde 15 düşük.', '15% off this month because the date is close.'] }
];
const hm = id => HAM.find(h => h.id === id);
const hAd = h => L(h.tr, h.en);
const hKisa = h => L(...h.kisa);
const hf = (h, cls = '') => img(`kimya/${h.id}`, hAd(h), cls);
const kg = n => `${num(n)}\u00a0${L('kg', 'kg')}`; // sayı ile birimi satır sonunda ayrılmasın
const satirKg = r => hm(r.id).amb[r.a][2] * r.n;
const topKg = l => l.reduce((t, r) => t + satirKg(r), 0);
const tutar = (s, l, isk = 0) => l.reduce((t, r) => t + satirKg(r) * s.fiyat[r.id], 0) * (1 - isk / 100);
const ambAd = (h, a) => L(h.amb[a][0], h.amb[a][1]);
// Ürünün tek kabı, sayısıyla birlikte: 3 çuval, 1 varil
const KAP = { çuval: n => L(`${n} çuval`, n === 1 ? '1 bag' : `${n} bags`), bidon: n => L(`${n} bidon`, n === 1 ? '1 canister' : `${n} canisters`), varil: n => L(`${n} varil`, n === 1 ? '1 drum' : `${n} drums`) };
const kap = (h, n) => KAP[h.amb[0][0].split(' ').at(-1)](n);
const kalemler = l => l.map(r => virgullu([hKisa(hm(r.id)), `${r.n} × ${ambAd(hm(r.id), r.a)}`]));
const kucuk = t => t.toLocaleLowerCase(ORI_DIL.yerel);
const buyuk = t => t.toLocaleUpperCase(ORI_DIL.yerel);
// Arama sayfanın dilindeki ada da bakar; Arapçada elifin üstündeki işareti yazmayan da bulur
const sade = t => kucuk(t).replace(/[أإآ]/g, 'ا');
const bul = q => { const k = sade(q.trim()); return HAM.filter(h => [h.tr, h.en, hAd(h), hKisa(h), h.cas, h.kod || ''].some(x => sade(x).includes(k))); };
const KRITIK = 1500;
const BELGE = () => [[L('Güvenlik bilgi formu', 'Safety data sheet'), 'SDS'], [L('Teknik föy', 'Technical data sheet'), 'TDS'], [L('Analiz sertifikası', 'Certificate of analysis'), 'CoA']];
// pH kâğıdının renkleri: asitte kırmızı, nötrde yeşil, bazda mor
const PH = [[3, '#d8432f'], [4.5, '#e98a2b'], [6.2, '#eecb3a'], [7.2, '#9dbb3c'], [8.2, '#4f9d52'], [9, '#2c8f7d'], [10, '#26808f'], [12, '#2f5fa8'], [14, '#57358c']];
const phRenk = v => PH.find(([ust]) => v <= ust)[1];
const ayYil = n => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth() + n, 1, 12).toLocaleDateString(ORI_DIL.sagdan ? 'en-GB' : ORI_DIL.yerel, { month: '2-digit', year: 'numeric' }); };

// Üç kanatlı karıştırıcı pervanesi; kanatlar pH kâğıdının üç rengi
const pervane = `<svg class="pk-pervane" viewBox="-50 -50 100 100" aria-hidden="true">${[['#d8432f', 0], ['#4f9d52', 120], ['#57358c', 240]].map(([r, a]) => `<path transform="rotate(${a})" fill="${r}" d="M-3-9C-24-14-32-34-17-45 0-51 17-36 12-9 6-13 2-12-3-9z"/>`).join('')}<circle r="9" fill="#20282b"/><circle r="3.4" fill="#fff"/></svg>`;

// Reçeteler: [ürün, yüzde]. Piyasada çok kullanılan başlangıç oranları
const RECETE = [
  { id: 'boya', ad: ['İç cephe boyası', 'Interior wall paint'], kalem: [['kalsit', 35], ['titan', 10]], not: ['Bağlayıcı ve kıvam verici bizde yok.', 'We don’t stock binders or thickeners.'] },
  { id: 'elsabunu', ad: ['Sıvı el sabunu', 'Liquid hand soap'], kalem: [['sles', 12], ['gliserin', 2], ['benzoat', .4], ['sitrik', .2]], not: ['Betain, tuz ve parfüm bizde yok. Nereden alacağınızı söyleriz.', 'We don’t stock betaine, salt or fragrance, but we can tell you who does.'] },
  { id: 'sabun', ad: ['Zeytinyağlı kalıp sabun', 'Olive oil bar soap'], kalem: [['kostik', 9], ['hint', 5]], not: ['Yağın asidi değişince kostik de değişir. Her yeni yağda baştan hesaplayın.', 'A different oil needs a different amount of caustic, so work it out again for every new batch of oil.'] },
  { id: 'recel', ad: ['Reçel', 'Jam'], kalem: [['sitrik', .3]], not: ['Vişneyle incir aynı asidi istemez. Önce küçük tencerede deneyin.', 'Sour cherries and figs don’t need the same amount of acid. Try it in a small pan first.'] },
  { id: 'gazoz', ad: ['Gazoz', 'Fizzy drinks'], kalem: [['sitrik', .25], ['benzoat', .015]], not: ['Benzoatın gıdada yasal üst sınırı var, gıda mühendisinize sorun.', 'There’s a legal limit on benzoate in food. Check it with your food engineer.'] },
  { id: 'krem', ad: ['El kremi', 'Hand cream'], kalem: [['gliserin', 5], ['hint', 3], ['benzoat', .4]], not: ['Kreme girecek her ürünün kozmetik belgesini ayrıca yolluyoruz.', 'We send the cosmetics paperwork for everything that goes into the cream.'] },
  { id: 'banyo', ad: ['Banyo topu', 'Bath bombs'], kalem: [['karbonat', 50], ['sitrik', 25]], not: ['İkisini ayrı köşede tutun. Nem görürse kutunun içinde köpürüyor.', 'Keep the two apart. If they get damp, they start fizzing in the box.'] }
];
const adim = y => (y >= 20 ? 5 : y >= 5 ? 1 : y >= 1 ? .5 : y > .1 ? .1 : .005);
const yuzde = y => L(`%${num(y)}`, `${num(y)}%`);
const artiEksi = y => `<bdi dir="ltr">${y > 0 ? '+' : '−'}${yuzde(Math.abs(y))}</bdi>`;
// Depocu çetelesi: beşte bir çizik. Kırk çuval bir palet ediyor, onu kutuyla gösteriyor
const cizik = n => `<svg viewBox="0 0 40 30" class="pk-cizik" aria-hidden="true"><path d="${Array.from({ length: Math.min(n, 4) }, (_, i) => `M${6 + i * 7.6} ${3 + (i % 2) * 1.6}c${i % 2 ? '-1 8 1 15-.6 24' : '1 9-1 16 .4 23'}`).join('')}${n > 4 ? 'M1 23C12 18 26 10 38 5' : ''}"/></svg>`;
const cetele = (n, palet) => {
  const p = palet ? Math.floor(n / palet) : 0, k = n - p * palet;
  return `${`<span class="pk-palet">${palet}</span>`.repeat(p)}${Array.from({ length: Math.ceil(k / 5) }, (_, i) => cizik(Math.min(5, k - i * 5))).join('')}`;
};
function hesap(s) {
  const r = RECETE.find(x => x.id === s.rec);
  return r.kalem.map(([id, y]) => {
    const h = hm(id), oran = s.oran[`${s.rec}-${id}`] ?? y, gerek = s.parti * oran / 100, birim = h.amb[0][2], n = Math.max(1, Math.ceil(gerek / birim - 1e-9)), kalan = n * birim - gerek, parti = Math.floor(n * birim / gerek);
    return { h, oran, gerek, n, palet: birim === 25 && !h.sivi ? 40 : 0, son: parti > 1 ? L(`${num(parti)} partiye yetiyor`, `enough for ${num(parti)} batches`) : kalan >= 1 ? L(`${kg(Math.round(kalan))} artıyor`, `${kg(Math.round(kalan))} left over`) : L('tam geliyor', 'comes out exact') };
  });
}

// Bir yükün kaç palet tuttuğu ve neyle gittiği. Kostiği kargocular almıyor
const neyle = (n, kostik) => {
  const p = Math.ceil(n / 1000);
  if (n <= 100) return kostik ? L('Kargocular kostik almıyor, bizim araç getiriyor.', 'Couriers won’t take caustic soda, so our van brings it.') : L('Kargoyla geliyor.', 'It comes by courier.');
  if (n <= 1500) return p > 1 ? L('2 palet, kamyonetle geliyor.', '2 pallets, by van.') : L('Tek palet, kamyonetle geliyor.', 'One pallet, by van.');
  return n <= 10000 ? L(`${p} palet, kamyonla geliyor.`, `${p} pallets, by lorry.`) : L(`${p} palet, TIR’la geliyor.`, `${p} pallets, on an artic.`);
};

// Analiz kâğıdı: [bakılan, istenen, çıkan]
const ANALIZ = {
  sitrik: [[['Saflık', 'Purity'], '≥ %99,5', '%99,8'], [['Nem', 'Water'], '%7,5–9,0', '%8,6'], [['Sülfat', 'Sulphate'], '≤ 150 ppm', '40 ppm'], [['Kurşun', 'Lead'], '≤ 0,5 ppm', '0,1 ppm']],
  kostik: [['NaOH', '≥ %98,0', '%98,7'], [['Karbonat', 'Carbonate'], '≤ %1,0', '%0,4'], [['Tuz', 'Salt'], '≤ %0,08', '%0,03'], [['Demir', 'Iron'], '≤ 50 ppm', '20 ppm']],
  gliserin: [[['Saflık', 'Purity'], '≥ %99,5', '%99,7'], [['Nem', 'Water'], '≤ %0,5', '%0,2'], [['Renk, APHA', 'Colour, APHA'], '≤ 10', '4'], [['Yoğunluk, 20 °C', 'Density, 20 °C'], '1,261', '1,261']],
  karbonat: [[['Saflık', 'Purity'], '≥ %99,0', '%99,4'], [['Nem', 'Water'], '≤ %0,25', '%0,1'], [['pH, %1', 'pH, 1%'], '≤ 8,6', '8,3'], [['Tane, 100 µm üstü', 'Grain over 100 µm'], '≤ %5', '%2']],
  sles: [[['Aktif madde', 'Active matter'], '%70 ± 2', '%70,4'], [['Serbest yağ', 'Free oil'], '≤ %3,5', '%1,9'], [['Sülfat', 'Sulphate'], '≤ %1,5', '%0,8'], [['pH, %1', 'pH, 1%'], '7,0–9,5', '8,1']],
  benzoat: [[['Saflık', 'Purity'], '≥ %99,0', '%99,6'], [['Nem', 'Water'], '≤ %1,5', '%0,7'], [['Ağır metal', 'Heavy metals'], '≤ 10 ppm', '3 ppm'], [['Klorlu bileşik', 'Chlorinated compounds'], '≤ %0,03', '%0,01']],
  titan: [['TiO₂', '≥ %93,0', '%94,2'], [['Beyazlık, L*', 'Whiteness, L*'], '≥ 95', '97,1'], [['Yağ emme', 'Oil absorption'], '≤ 22 g', '19 g'], [['Nem', 'Water'], '≤ %0,5', '%0,3']],
  kalsit: [['CaCO₃', '≥ %98,0', '%98,6'], [['Ortalama tane', 'Median grain'], '5 µm', '4,9 µm'], [['Beyazlık', 'Whiteness'], '≥ 95', '96,3'], [['Nem', 'Water'], '≤ %0,3', '%0,1']],
  hint: [[['Asit değeri', 'Acid value'], '≤ 2,0', '0,9'], [['İyot sayısı', 'Iodine value'], '82–90', '86'], [['Nem', 'Water'], '≤ %0,3', '%0,15'], [['Yoğunluk, 20 °C', 'Density, 20 °C'], '0,955–0,968', '0,960']]
};
// Ölçüler Türkçe yazımıyla duruyor: %99,5. Öteki dillerde yüzde işareti sona geçer, Rusçada virgül kalır
const olcu = t => {
  const { kod } = ORI_DIL;
  if (kod === 'tr') return t;
  if (kod === 'ru') return t.replace(/%([\d,–± ]+\d)/g, '$1\u00a0%').replace('µm', 'мкм').replace(' g', ' г');
  return `<bdi dir="ltr">${t.replace(/%([\d,–± ]+\d)/g, '$1%').replace(/,/g, '.')}</bdi>`;
};
// Aynı lotu alanlar: panelde lot seçilince kime ne gittiği görünür
// Araçla giden kâğıtlar; sonuncusu sadece tehlikeli maddede
const EVRAK = () => [L('İrsaliye', 'Delivery note'), L('Analiz', 'Analysis'), L('ADR evrakı', 'ADR papers')];
const ALAN = [[['Dutlu Reçel', 'Dutlu Jams'], 'Bursa'], [['Ege Temizlik', 'Ege Cleaning'], 'Manisa'], [['Alya Kozmetik', 'Alya Cosmetics'], 'İstanbul'], [['Doruk Boya', 'Doruk Paints'], 'Kocaeli'], [['Tellak Sabun', 'Tellak Soap'], 'Ayvalık'], [['Kuyubaşı Gazoz', 'Kuyubaşı Drinks'], 'Balıkesir'], [['Nil Kozmetik', 'Nil Cosmetics'], 'İzmir'], [['Ulu Macun', 'Ulu Putty'], 'Denizli'], [['Lale Şekerleme', 'Lale Sweets'], 'Konya']];
const ALICI = { sitrik: [0, 5, 8, 1], kostik: [4, 1, 6], gliserin: [2, 6, 8], karbonat: [8, 1], sles: [1, 2], benzoat: [5, 2, 0], titan: [3, 7], kalsit: [3, 7], hint: [2, 6] };
const giden = h => ALICI[h.id].map((a, i) => [ALAN[a], h.amb[0][2] * [24, 10, 6, 4][i], -(3 + i * 6)]);

// Nakliye: [şehir, süre, not]
const SEHIR = [
  ['İstanbul', ['Aynı gün', 'Same day'], ['Kenan götürüyor. 14.00’ten sonra onaylarsanız ertesi sabah.', 'Kenan drives it over. If you confirm after 14:00, it arrives next morning.']],
  ['Bursa', ['Ertesi gün', 'Next day'], ['Kenan salı ve perşembe Bursa’da. Balıkesir de aynı yolda.', 'Kenan is in Bursa on Tuesdays and Thursdays, and Balıkesir is on the same run.']],
  ['İzmir', ['1–2 iş günü', '1–2 working days'], ['Anlaşmalı nakliyeyle gidiyor. Manisa ve Aydın da böyle.', 'It goes with a haulier we know. Same for Manisa and Aydın.']],
  ['Ankara', ['1–2 iş günü', '1–2 working days'], ['Anlaşmalı nakliye, sabah Ostim’e iniyor.', 'By haulier, unloaded in Ostim in the morning.']],
  ['Konya', ['2 iş günü', '2 working days'], ['Anlaşmalı nakliye. Kayseri de iki gün.', 'By haulier. Kayseri takes two days too.']],
  ['Gaziantep', ['2–3 iş günü', '2–3 working days'], ['Haftada iki araç kalkıyor, pazartesi ve çarşamba.', 'Two lorries a week, on Mondays and Wednesdays.']]
];
const YUK = [25, 50, 100, 250, 500, 750, 1000, 1500, 2000, 3000, 4000, 6000, 8000, 10000, 14000, 18000, 24000];
// Yükleme listesindeki satır: [ilk ürün, yanındaki ürün sayısı, kilo]
const yukAd = ([id, ek, n]) => virgullu([`${hKisa(hm(id))}${ek ? ` <bdi dir="ltr">+${ek}</bdi>` : ''}`, kg(n)]);
const arac = n => (n <= 100 ? ['Kargo', 'Courier', 0] : n <= 1500 ? ['Kamyonet', 'Van', 2] : n <= 10000 ? ['Kamyon', 'Lorry', 10] : ['TIR', 'Artic', 24]);

ORI.basla({
  id: 'kimya', brand: 'Pervane Kimya', sector: ['Kimya ve hammadde', 'Chemicals'],
  init: () => ({
    ara: '', sek: '', liste: [], firma: '', sehir: 'İstanbul', no: 5127, istek: {}, stok: Object.fromEntries(HAM.map(h => [h.id, h.stok])), fiyat: Object.fromEntries(HAM.map(h => [h.id, h.p])), listeGitti: '',
    rec: 'boya', parti: 2000, oran: {}, lot: 'sitrik', lotYaz: 'SA-2411', il: 0, yuk: 8, plot: 'sitrik', haber: {},
    teklif: [
      { no: 5126, firma: ['Alya Kozmetik', 'Alya Cosmetics'], sehir: 'İstanbul', kalem: [{ id: 'gliserin', a: 1, n: 4 }, { id: 'benzoat', a: 0, n: 6 }], asama: 0, isk: 0, saat: ['25 dk önce', '25 min ago'] },
      { no: 5125, firma: ['Ege Temizlik', 'Ege Cleaning'], sehir: 'Manisa', kalem: [{ id: 'sles', a: 0, n: 6 }, { id: 'kostik', a: 1, n: 1 }], asama: 0, isk: 0, saat: ['1 saat önce', '1 hour ago'] },
      { no: 5123, firma: ['Doruk Boya', 'Doruk Paints'], sehir: 'Kocaeli', kalem: [{ id: 'titan', a: 1, n: 2 }], asama: 1, isk: 3, saat: ['Dün', 'Yesterday'] },
      { no: 5120, firma: ['Dutlu Reçel', 'Dutlu Jams'], sehir: 'Bursa', kalem: [{ id: 'sitrik', a: 1, n: 2 }], asama: 2, isk: 5, saat: ['Dün', 'Yesterday'] }
    ],
    sevk: [
      { no: 'S-880', firma: ['Doruk Boya', 'Doruk Paints'], sehir: 'Kocaeli', yuk: ['kalsit', 0, 8000], kim: 'Kenan', saat: '13.30', adr: false, evrak: [1, 0], adim: 1 },
      { no: 'S-881', firma: ['Ege Temizlik', 'Ege Cleaning'], sehir: 'Manisa', yuk: ['kostik', 0, 2000], kim: 'Nakliye', saat: '15.00', adr: true, evrak: [1, 1, 0], adim: 0 },
      { no: 'S-882', firma: ['Alya Kozmetik', 'Alya Cosmetics'], sehir: 'İstanbul', yuk: ['gliserin', 0, 500], kim: 'Kenan', saat: '16.15', adr: false, evrak: [0, 1], adim: 0 }
    ]
  }),

  yer: { tel: '0850 000 00 00', adres: ['Güzeller Sanayi, 4. Cadde 12, Gebze', 'Güzeller Sanayi, 4. Cadde 12, Gebze'], harita: 'Gebze Güzeller Organize Sanayi Bölgesi, Kocaeli', saat: { 1: ['08.30', '18.00'], 2: ['08.30', '18.00'], 3: ['08.30', '18.00'], 4: ['08.30', '18.00'], 5: ['08.30', '18.00'], 6: ['08.30', '13.00'] } },
  mesaj: {
    asil: ['listeAc', ['Listem', 'My list'], true, 'liste'],
    merhaba: ['Merhaba, ben Nesrin. Ürün adını ve kaç kilo istediğinizi yazın, bugünün fiyatını yollayayım. 12.30 ile 13.15 arası yemekteyiz, o arada yavaşım.', 'Hello, Nesrin here. Tell me the product and how many kilos, and I’ll send you today’s price. We’re at lunch from 12:30 to 13:15, so I’m slower then.'],
    sorular: [['Sitrik asidin kilosu bugün kaça?', 'What’s citric acid per kilo today?'], ['Kostik bugün yola çıkar mı?', 'Can the caustic soda leave today?'], ['Numune yolluyor musunuz?', 'Do you send samples?']],
    cevaplar: [['Bugün kilosu 62 lira, KDV hariç. Bir palet alırsanız 59’a iniyor. Fiyat 3 gün geçerli.', 'It’s €1.24 per kilo today, before VAT, or €1.18 if you take a pallet. The price holds for 3 days.'], ['14.00’e kadar onaylarsanız çıkar, 17.00’de son araç kalkıyor.', 'Yes, if you confirm by 14:00. The last lorry leaves at 17:00.'], ['1 kiloya kadar yolluyoruz, kargosu da bizden. İki iş gününde elinizde olur.', 'Up to 1 kilo, and we pay the postage. You’ll have it in two working days.']],
    is: {
      ad: ['Teklif aç', 'Open a quote'], oldu: ['Teklif açıldı', 'Quote opened'],
      yap(s, y) {
        s.teklif.unshift({ no: s.no++, firma: y.firma || y.ad, sehir: y.il || 'İstanbul', kalem: y.kalem || [{ id: 'sitrik', a: 0, n: 4 }], asama: 0, isk: 0, saat: ['Şimdi', 'Now'], yeni: true });
        return { toast: L('Teklif panosuna eklendi', 'Added to the quotes board') };
      }
    },
    gelen: () => [
      { no: 'k1', ad: 'Sevda Y.', firma: ['Kuyubaşı Gazoz', 'Kuyubaşı Drinks'], il: 'Balıkesir', kalem: [{ id: 'sitrik', a: 1, n: 1 }, { id: 'benzoat', a: 0, n: 2 }], saat: '10.05', m: [], form: [[['Telefon', 'Phone'], '0532 000 00 00'], [['Firma', 'Company'], ['Kuyubaşı Gazoz, Balıkesir', 'Kuyubaşı Drinks, Balıkesir']], [['Ne lazım', 'What they need'], ['1 palet sitrik, 2 çuval benzoat', '1 pallet of citric acid, 2 bags of benzoate']]] },
      { no: 'k2', ad: 'Halit A.', saat: '09.41', m: [{ t: ['Kostik bugün gelir mi? Kazan boş, ustalar bekliyor.', 'Will the caustic come today? The vat’s empty and everyone’s waiting.'], saat: '09.38' }, { b: 1, t: ['Gelir. Rıza paleti hazırladı, 13.30’da Kenan’la çıkıyor.', 'It will. Rıza has the pallet ready and it leaves with Kenan at 13:30.'], saat: '09.41' }], okundu: true },
      { no: 'k3', ad: 'Ayla K.', saat: '09.12', m: [{ t: ['Geçen ay aldığım sitrik taş gibi olmuş. Bozuk mu bu?', 'The citric acid I bought last month has gone rock hard. Is it off?'], saat: '09.12' }] }
    ]
  },
  geriara: {
    alan: [['ad', ['Adınız', 'Your name'], 'Sevda Y.'], ['tel', ['Telefonunuz', 'Your phone'], '0532 000 00 00', 'tel', ['Telefon', 'Phone']], ['firma', ['Firmanız ve şehriniz', 'Company and city'], ['Kuyubaşı Gazoz, Balıkesir', 'Kuyubaşı Drinks, Balıkesir'], 'text', ['Firma', 'Company']], ['ne', ['Ne lazım, kaç kilo?', 'What do you need, and how much?'], ['1 palet sitrik, 2 çuval benzoat', '1 pallet of citric acid, 2 bags of benzoate'], 'text', ['Ne lazım', 'What they need']]],
    dugme: ['Beni arayın', 'Call me'], acik: ['Bugün arıyoruz. Dahili 12 görünürse Nesrin’dir.', 'We’ll call today. If you see extension 12, it’s Nesrin.'], kapali: ['İlk iş günü 08.30’dan sonra arıyoruz.', 'We’ll call after 08:30 on the next working day.']
  },
  sorular: [
    [['Fiyatlar neden sitede yazmıyor?', 'Why aren’t the prices on the site?'], ['Malın çoğu dolarla geliyor, fiyat bazen günde iki kere değişiyor. Listenizi yollayın, o günün fiyatını yazalım. Verdiğimiz fiyat 3 gün geçerli.', 'We buy most of it in dollars, and some days the price changes twice. Send us your list and we’ll quote that day’s price. It holds for 3 days.']],
    [['En az ne kadar alabilirim?', 'What’s the smallest order?'], ['Katıda bir çuval, sıvıda bir bidon ya da bir varil. 5.000 liranın altındaki siparişte kargoyu siz ödüyorsunuz.', 'One bag for solids, one canister or drum for liquids. On orders under €100 you pay the delivery.']],
    [['Vadeli çalışıyor musunuz?', 'Do you give credit?'], ['İlk üç sipariş peşin. Sonra 30 gün, bir yılı dolduranlara 60 gün açıyoruz. Çek de alıyoruz.', 'The first three orders are paid up front. After that it’s 30 days, and 60 once you’ve been with us for a year.']],
    [['Şahsa satıyor musunuz?', 'Do you sell to private customers?'], ['Hayır, sadece firmalara. Vergi levhanızı bir kere yolluyorsunuz. Kostik alıyorsanız ne için kullanacağınızı yazan bir kâğıt da imzalıyorsunuz.', 'No, only to businesses. We need your tax certificate once. For caustic soda you also sign a short note saying what it’s for.']],
    [['Kostiği kendi aracımla alabilir miyim?', 'Can I collect caustic soda in my own van?'], ['13 çuvala, yani 325 kiloya kadar normal kamyonetle alabiliyorsunuz. Evrakını biz yazıyoruz, araçta 2 kiloluk yangın tüpü bulunsun. Daha fazlası için ADR’li araç ve SRC 5 belgeli şoför gerekiyor.', 'Up to 13 bags, or 325 kilos, in an ordinary van. We write the paperwork, and you need a 2-kilo fire extinguisher on board. For more than that you need an ADR vehicle and a trained driver.']],
    [['Tarihi yaklaşan mal ucuza olur mu?', 'Is short-dated stock cheaper?'], ['Oluyor. Altı aydan az kalanı ayrı yazıyoruz, yüzde 15 ile 30 arası düşüyor. Şu an hint yağı öyle.', 'Yes. Anything with less than six months left is listed separately at 15 to 30% off. Right now that’s the castor oil.']],
    [['Aldığım çuvalı geri verebilir miyim?', 'Can I return a bag?'], ['Dikişi duruyorsa 15 gün içinde alıyoruz, nakliyesi sizden. Açılmış çuvalı alamıyoruz, içine ne girdiğini bilemeyiz.', 'If the stitching is intact, yes, within 15 days, and you pay the delivery. We can’t take back an opened bag because we don’t know what’s been in it.']],
    [['Listede olmayan bir ürünü getirir misiniz?', 'Can you get something that isn’t listed?'], ['Çoğunu getiriyoruz. Adını ya da CAS numarasını yazın. Yurt içinde varsa 3–5 gün, gemiyle geliyorsa 6–8 hafta sürüyor.', 'Usually. Send us the name or CAS number. It takes 3 to 5 days if it’s in Turkey and 6 to 8 weeks by sea.']]
  ],

  site: () => `
    ${yer.serit(`<span class="pk-serit">${L('Son araç 17.00’de kalkıyor', 'The last lorry leaves at 17:00')}</span>`)}
    <header class="pk-ust"><a href="#pk-giris" data-go="pk-giris" class="pk-logo">${pervane}<b>pervane</b>${L('kimya', 'chemicals')}</a>${menu([go('pk-urun', L('Ürünler', 'Products')), go('pk-cuval', L('Çuval hesabı', 'Bag calculator')), go('pk-lot', L('Lot sorgula', 'Look up a lot')), go('pk-yol', L('Nakliye', 'Delivery')), go('pk-biz', L('Kimiz', 'Who we are')), go('pk-soru', L('Sorular', 'Questions'))], btn('listeAc', '', L('Teklif listeme bak', 'View my quote list'), 'pk-dugme'), yer.ara())}${part('listeDugme', 'div', 'pk-ust-sag')}${menuBtn()}</header>
    <main>
    <section class="pk-giris" id="pk-giris">
      <figure>${img('kimya/giris', L('Oluklu sac duvarın önünde kırmızı forklift, direksiyonda gülümseyen depo çalışanı', 'A red forklift in front of a corrugated steel wall, its driver smiling'), '', true)}</figure>
      <div class="pk-duvar"><h1>${words(L('Gebze’de\nkimyasal\nhammadde\ndeposu', 'Raw\nchemicals\nin stock\nin Gebze'))}</h1>
        <p>${L('Gıda, temizlik, kozmetik ve boya yapanlara 1988’den beri mal veriyoruz. Bir çuval da alabilirsiniz, bir kamyon da.', 'We’ve supplied people who make food, cleaning products, cosmetics and paint since 1988. Buy one bag or a full truck.')}</p>${part('arama')}</div>
      ${part('bugun', 'div', 'pk-bugun')}
      <p class="pk-kadir">${L('Serkan. Yüklemeyi yapan o.', 'Serkan loads the lorries.')}</p>
    </section>
    <section class="pk-yelek" aria-label="${L('Kısaca', 'In short')}"><ul class="kap"><li><b>${L('14.00', '14:00')}</b>${L('Bu saate kadar onayladığınız mal aynı gün yüklenir', 'Confirm by then and it’s loaded the same day')}</li><li><b>${kg(1)}</b>${L('Bu kadar numune bizden, kargosu da', 'of free samples, and we pay the postage')}</li><li><b>${L('12.30', '12:30')}</b>${L('Yemeğe çıkıyoruz, 13.15’e kadar yükleme yok', 'is lunch. No loading until 13:15')}</li></ul></section>

    <section class="pk-urun" id="pk-urun"><div class="kap"><header class="pk-bas"><h2 data-gel>${L('Depoda ne var', 'What’s in the warehouse')}</h2><p>${L('Taneyi görün diye her birinden bir kaba koyduk. Kaptaki kâğıt şerit pH’ı, yüzde 1’lik suda baktık.', 'We put some of each in a dish so you can see the grain. The paper strip shows the pH, measured at 1% in water.')}</p></header>${part('katalog')}
      <p class="pk-baska">${L('Burada dokuzu duruyor, depoda altmışa yakın ürün var.', 'These are nine of about sixty products we keep.')} ${yer.yaz('pk-bag', L('Aradığınızı yazın', 'Ask for yours'), L('Merhaba, şunu arıyorum: ', 'Hello, I’m looking for '))}</p></div></section>

    <section class="pk-cuval" id="pk-cuval"><div class="kap"><header class="pk-bas"><h2 data-gel>${L('Bir partiye kaç çuval gider?', 'How many bags for one batch?')}</h2><p>${L('Ne ürettiğinizi ve kazanın kilosunu seçin. Oranlar piyasada çok kullanılanlar. Sizinki farklıysa yüzdeyi değiştirin.', 'Pick what you make and the size of your batch. These are common starting ratios, so change the percentage if yours is different.')}</p></header>${part('recete', 'div', 'pk-recete')}</div></section>

    <section class="pk-lot" id="pk-lot"><div class="kap">${part('lotCuval', 'div', 'pk-lot-kap')}
      <div class="pk-lot-yan"><h2 data-gel>${L('Çuvaldaki lot numarasını yazın, analizi açılsın', 'Type the lot number to see its analysis')}</h2>${part('lotAra')}${part('analiz', 'div', 'pk-kagit-yer')}
        <div class="pk-aysun">${img('kimya/aysun', L('Laboratuvarda koruyucu gözlüklü, gülümseyen kimyager', 'A smiling chemist in safety glasses in the lab'))}<p>${L('Gelen her partiden numune alıp bakıyorum. Tutmazsa mal kapıdan dönüyor, bu yıl iki kere oldu.', 'I test a sample from every delivery. If it doesn’t match, it goes back. That happened twice this year.')}<b>${L('Aysun Erdem, kimyager', 'Aysun Erdem, chemist')}</b></p>${loop('kimya/numune')}</div></div></div></section>

    <section class="pk-yol" id="pk-yol"><figure>${img('kimya/ustten', L('Yukarıdan depo: iki çalışan transpaletle bir palet çekiyor', 'The warehouse from above: two workers pulling a pallet'))}</figure><div class="kap"><h2 data-gel>${L('Nakliye', 'Delivery')}</h2>${part('kantar', 'div', 'pk-kantar')}</div></section>

    <section class="pk-notlar"><div class="kap"><header><h2 data-gel>${L('Rıza’dan depolama notları', 'Storage notes from Rıza')}</h2><p>${L('Depoya Rıza bakıyor. En çok bunları soruyorlar, o da kolilerin kapağına yazmış.', 'Rıza runs the warehouse. People keep asking about these, so they’re written on box lids.')}</p>${img('kimya/riza', L('Depo rafının önünde yelekli, bereli depo sorumlusu Rıza', 'Rıza, the warehouse manager, in a vest and beanie in front of the racks'))}</header>
      <ul>${[
    [L('KOSTİK SUYA ATILIR.', 'CAUSTIC GOES INTO WATER.'), L('Suyu kostiğin üstüne dökmeyin, kaynar, yüze sıçrar.', 'Don’t pour water onto it. It boils and spits.')],
    [L('GLİSERİN ÜŞÜR.', 'GLYCERINE GETS COLD.'), L('18 derecenin altında pompa çekmez. Bir gece sıcak odada dursun.', 'Below 18° the pump can’t move it. Leave it in a warm room overnight.')],
    [L('SLES’İ AZAR AZAR.', 'GO EASY WITH SLES.'), L('Soğuk suya yavaş verin. Hızlı verirseniz jöle olur, akşama kadar açılmaz.', 'Feed it slowly into cold water. Rush it and you’ll have jelly until evening.')],
    [L('TAŞLAŞAN SİTRİK BOZUK DEĞİL.', 'HARD CITRIC ACID IS FINE.'), L('Nem kapmış. Çuvalı yere iki kere vurun.', 'It just got damp. Drop the bag on the floor twice.')],
    [L('ÇUVALI BETONA KOYMAYIN.', 'KEEP BAGS OFF CONCRETE.'), L('Beton terler. Altına palet, üstüne naylon.', 'Concrete sweats. Pallet underneath, plastic on top.')]
  ].map(([a, b]) => `<li data-gel><b>${a}</b>${b}</li>`).join('')}</ul></div></section>

    <section class="pk-biz" id="pk-biz"><div class="kap"><figure class="pk-hikmet">${img('kimya/hikmet', L('Ahşap masada oturan, gülen Hikmet Sezer', 'Hikmet Sezer laughing at a wooden table'))}</figure>
      <div class="pk-hikaye"><h2 data-gel>${L('Pervane bizim soyadımız değil', 'Pervane isn’t our surname')}</h2><p>${L('Karıştırma kazanının içinde dönen kanada pervane denir, adımız oradan geliyor. Benimki Hikmet Sezer.', 'It’s Turkish for the propeller that turns inside a mixing tank. My name is Hikmet Sezer.')}</p><p>${L('Babam 1988’de Tahtakale’de üç metrelik bir dükkânda başladı. Sabuncuya kostik, gazozcuya sitrik satıyordu, ben de çuval tartıyordum. Tahtakale’ye kamyon girmez olunca 2004’te Gebze’ye taşındık.', 'My father started in 1988 in a three-metre shop in Tahtakale, selling caustic soda to soap makers and citric acid to lemonade makers. I weighed the bags. When trucks could no longer get into Tahtakale, we moved to Gebze. That was 2004.')}</p><p>${L('Bugün 14 kişiyiz. Eski dükkânın kantarı girişte duruyor, hâlâ doğru tartıyor.', 'There are 14 of us now. The scales from the old shop stand by the entrance, and they still weigh true.')}</p></div>
      <div class="pk-defter"><h3>${L('Telefonun yanındaki defter', 'The notepad by the phone')}</h3><ul>${[['09.05', L('Dutlu Reçel, 2 palet sitrik. Yarına', 'Dutlu Jams, 2 pallets citric acid. For tomorrow')], ['09.20', L('Tellak Sabun: kostik geldi mi? Geldi', 'Tellak Soap: is the caustic in? It is')], ['09.41', L('Nil Kozmetik, gliserin numunesi, 1 kg', 'Nil Cosmetics, glycerine sample, 1 kg')], ['10.10', L('Doruk Boya 40 çuval titan, vade sordu', 'Doruk Paints, 40 bags of titanium, asked for credit')], ['10.32', L('Okuldan öğretmen aradı, deney için karbonat. Para almadık', 'A teacher rang, bicarbonate for an experiment. No charge')], ['11.15', L('Alya’nın fatura adresi değişmiş!!', 'Alya’s billing address has changed!!')]].map(([t, a]) => `<li><time>${vakit(t)}</time>${a}</li>`).join('')}</ul></div></div>
      <ul class="pk-kartlar kap">${[
    ['nesrin', 'Nesrin', L('Teklif ve sipariş', 'Quotes and orders'), L('Dahili 12', 'Ext. 12'), L('Telefonu çoğu zaman Nesrin açıyor. İstanbul ve Kocaeli onda.', 'Usually the one who picks up. Looks after İstanbul and Kocaeli.'), L('Masasında gülümseyen Nesrin, arkasında klasörler', 'Nesrin smiling at the desk, binders behind')],
    ['volkan', 'Volkan', L('Bölge satış', 'Field sales'), L('Dahili 15', 'Ext. 15'), L('Haftanın dört günü yolda. Bursa, İzmir ve Manisa’ya uğruyor, numuneyi elden getiriyor.', 'On the road four days a week around Bursa, İzmir and Manisa, with samples in the boot.'), L('Arabasında arkaya dönüp gülümseyen Volkan', 'Volkan turning round to smile from the driver’s seat')],
    ['kenan', 'Kenan', L('Dağıtım', 'Deliveries'), L('Dahili 18', 'Ext. 18'), L('Marmara’ya o götürüyor. Yola çıkınca arıyor, forkliftiniz yoksa liftli araçla geliyor.', 'Drives the Marmara run. Rings before setting off, and brings the lorry with a tail lift if you have no forklift.'), L('Mavi kamyonun yanında kollarını kavuşturmuş Kenan', 'Kenan, arms folded, beside a blue lorry')]
  ].map(([id, ad, is, tel, yazi, alt], i) => `<li data-gel style="--i:${i}">${img(`kimya/${id}`, alt)}<div><h3>${isim(ad)}</h3><b>${virgullu([is, tel])}</b><p>${yazi}</p></div></li>`).join('')}</ul></section>

    <section class="pk-kapi"><figure>${img('kimya/mola', L('Yükleme kapısının önünde oturmuş, mola veren iki depo çalışanı', 'Two warehouse workers taking a break in front of the loading door'))}<figcaption><b>${L('12.30 – 13.15', '12:30 – 13:15')}</b>${L('yükleme yok. <br>Zafer’le Tuncay <br>yemekte', 'no loading. <br>Zafer and Tuncay <br>are at lunch')}</figcaption></figure>
      <div class="kap"><h2 data-gel>${L('Malı kendiniz alacaksanız', 'If you’re collecting it yourself')}</h2><ol>${[
    [L('Önce arayın', 'Ring first'), L('Mal inmiş, hazır beklesin. Aramadan gelirseniz yarım saat çay içersiniz.', 'We’ll have it down from the racks. Turn up without ringing and you’ll be drinking tea for half an hour.')],
    [L('2 numaralı kapı', 'Gate 2'), L('Girişte kantar var, aracı boşken bir kere tartıyoruz.', 'The weighbridge is just inside. We weigh your van empty first.')],
    [L('Yanınızda olsun', 'Bring with you'), L('Aracın ruhsatı ve sipariş numarası. İlk gelişinizde vergi levhası.', 'The vehicle papers and your order number, plus your tax certificate the first time.')],
    [L('Kostik alıyorsanız', 'For caustic soda'), L('13 çuvala kadar kendi kamyonetiniz olur. Fazlası için ADR’li araç şart.', 'Up to 13 bags in your own van. For more you need an ADR vehicle.')]
  ].map(([a, b]) => `<li><b>${a}</b><p>${b}</p></li>`).join('')}</ol></div></section>

    <section class="pk-soru kap" id="pk-soru"><div class="pk-soru-sol"><h2 data-gel>${L('Alıcıların sorduğu', 'What buyers ask')}</h2><p>${L('Burada yoksa Nesrin’e sorun.', 'If it isn’t here, ask Nesrin.')}</p>${yer.ara('pk-tel')}</div>${part('sorular')}</section>

    ${yer.bolum({ id: 'pk-iletisim', baslik: L('Güzeller Sanayi’de, 2 numaralı kapı', 'Güzeller industrial estate, gate 2'), yazi: L('Çay her zaman var. Numuneleri masada açıp gösteriyoruz.', 'There’s always tea, and we’ll open the samples on the table for you.'), yollar: [['P', L('<b>Araba:</b> Anadolu Otoyolu, Gebze gişelerinden 10 dakika', '<b>Car:</b> 10 minutes from the Gebze exit of the O-4 motorway')], ['M', L('<b>Marmaray:</b> son durak Gebze, oradan taksiyle geliniyor. Arayın, boşsak alırız', '<b>Marmaray:</b> last stop, Gebze, then a taxi. Ring us, and if someone’s free we’ll fetch you')]], dugme: ['pk-dugme', 'pk-dugme cizgi'], form: [L('Nesrin sizi arasın', 'Ask Nesrin to call'), L('Ürünü ve kiloyu yazın, fiyatı hazırlayıp öyle arıyor.', 'Tell us the product and the weight, and you’ll get a price on the call.')] })}
    </main>
    ${yer.alt(L('Gıda, temizlik, kozmetik ve boya hammaddeleri. 1988’de Tahtakale, 2004’ten beri Gebze.', 'Raw materials for food, cleaning, cosmetics and paint. Tahtakale since 1988, Gebze since 2004.'), [[L('İletişim', 'Contact'), [yer.ara(), yer.yaz(), yer.yol(), 'satis@pervanekimya.example']], [L('Sipariş', 'Ordering'), [go('pk-urun', L('Ürünler', 'Products')), go('pk-cuval', L('Çuval hesabı', 'Bag calculator')), go('pk-lot', L('Lot sorgula', 'Look up a lot')), btn('numuneAc', '', L('Numune iste', 'Request a sample'))]], [L('Pratik', 'Practical'), [go('pk-yol', L('Nakliye', 'Delivery')), go('pk-soru', L('Sık sorulanlar', 'Common questions')), L('Sadece firmalara satış', 'Trade customers only')]]])}`,

  parts: {
    listeDugme: s => { const hazir = s.teklif.find(t => t.benim && t.asama === 1); return `${s.teklif.some(t => t.benim) ? btn('tekliflerim', '', `${L('Tekliflerim', 'My quotes')}${hazir ? `<em>${L('1 yeni', '1 new')}</em>` : ''}`, 'pk-tekliflerim') : ''}${btn('listeAc', '', `${icon('liste')}<span>${L('Teklif listem', 'Quote list')}</span><b>${s.liste.length}</b>`, 'pk-dugme')}`; },
    arama: s => { const l = s.ara.trim() ? bul(s.ara) : []; return `<div class="pk-ara"><label>${icon('ara')}<span class="gizli">${L('Ürün ara', 'Search products')}</span><input type="search" data-bind="ara" value="${esc(s.ara)}" placeholder="${L('Ürün adı, CAS no ya da E kodu', 'Product, CAS no. or E number')}" autocomplete="off"></label>${s.ara.trim() ? `<ul>${l.slice(0, 4).map(h => `<li>${btn('ac', h.id, `${hf(h)}<span><b>${hAd(h)}</b><small>CAS ${h.cas}${h.kod ? ` · ${h.kod}` : ''}</small></span>${icon('ok')}`)}</li>`).join('') || `<li class="pk-yok">${L('Bu ürün listemizde yok ama bulabiliriz. 0850 000 00 00’ı arayın.', 'We don’t list this one, but we may be able to get it. Call 0850 000 00 00.')}</li>`}</ul>` : ''}</div>`; },
    // Duvardaki kâğıt depodaki gerçek stoğu yazar; panelde sipariş açılınca burada da azalır
    bugun: s => `<h2>${L('Depoda bugün', 'In stock today')}</h2><p>${day(0, { weekday: 'long', day: 'numeric', month: 'long' })}</p><ul>${['sitrik', 'kostik', 'gliserin', 'karbonat', 'sles', 'hint'].map(id => { const h = hm(id), az = s.stok[id] < KRITIK, n = Math.floor(s.stok[id] / h.amb[0][2]); return `<li class="${az ? 'az' : ''}">${btn('ac', id, `<span>${hKisa(h)}</span>${az ? `<em>${id === 'hint' ? L(`yenisi ${day(19, { day: 'numeric', month: 'long' })}`, `more on ${day(19, { day: 'numeric', month: 'short' })}`) : L(`${kap(h, n)} kaldı`, `${kap(h, n)} left`)}</em>` : `<b>${kg(s.stok[id])}</b>`}`)}</li>`; }).join('')}</ul><i>Rıza</i>`,
    katalog: s => `<div class="pk-suz" role="group" aria-label="${L('Ne üretiyorsunuz?', 'What do you make?')}">${[['', L('Hepsi', 'All')], ...SEKTOR.map(([id, tr, en]) => [id, L(tr, en)])].map(([id, n]) => btn('sek', id, n, '', `aria-pressed="${s.sek === id}"`)).join('')}</div>
      <ul class="pk-kaplar">${HAM.map((h, i) => { const var1 = s.liste.some(r => r.id === h.id), az = s.stok[h.id] < KRITIK, uyar = !s.sek || h.sek.includes(s.sek); return `<li class="${uyar ? '' : 'uymaz'}">${btn('ac', h.id, `${hf(h)}${h.ph ? `<i class="pk-serit-ph" style="--ph:${phRenk(h.ph)};--ac:${[-34, 28, -22, 40, 24, -38, 32, -26, 0][i]}deg"></i>` : ''}`, 'pk-kap', `aria-label="${hAd(h)}: ${L('ayrıntı ve belgeler', 'details and documents')}"`)}
        <div><h3>${btn('ac', h.id, hKisa(h))}</h3><p>${virgullu([L(...h.kal), ...(h.ph ? [`<bdi>pH ${num(h.ph)}</bdi>`] : [])])}</p><p class="ne">${L(...h.ne)}</p><p class="stok ${az ? 'az' : ''}">${az ? L(`Az kaldı, ${kg(s.stok[h.id])}`, `Running low, ${kg(s.stok[h.id])}`) : L(`${kg(s.stok[h.id])} var`, `${kg(s.stok[h.id])} in stock`)}</p>${btn('hizli', h.id, var1 ? `${icon('onay')}${L('Listenizde', 'On your list')}` : L('Fiyat iste', 'Get a price'), `pk-iste ${var1 ? 'var' : ''}`, `aria-label="${hAd(h)}: ${L('teklif listesine ekle', 'add to quote list')}"`)}</div></li>`; }).join('')}</ul>`,
    recete: s => {
      const r = RECETE.find(x => x.id === s.rec), l = hesap(s);
      return `<div class="pk-sec"><div class="pk-recler" role="group" aria-label="${L('Ne üretiyorsunuz?', 'What do you make?')}">${RECETE.map(x => btn('rec', x.id, L(...x.ad), '', `aria-pressed="${s.rec === x.id}"`)).join('')}</div>
        <label for="pkParti">${L('Parti', 'Batch')}<output>${kg(s.parti)}</output></label><input id="pkParti" type="range" min="100" max="5000" step="100" value="${s.parti}" data-bind="parti" style="--d:${(s.parti - 100) / 49}%"><p>${L(...r.not)}</p></div>
        <div class="pk-cetele"><ul>${l.map(({ h, oran, gerek, n, palet, son }) => `<li>${hf(h)}<div class="ad"><b>${hKisa(h)}</b><span class="pk-oran">${btn('oran', `${h.id},-1`, '−', '', `aria-label="${hKisa(h)}: ${L('yüzdeyi azalt', 'lower the percentage')}" ${oran - adim(oran) <= 0 ? 'disabled' : ''}`)}<output>${yuzde(oran)}</output>${btn('oran', `${h.id},1`, '+', '', `aria-label="${hKisa(h)}: ${L('yüzdeyi artır', 'raise the percentage')}" ${oran >= 80 ? 'disabled' : ''}`)}</span></div><p class="kilo">${kg(gerek < 10 ? Math.round(gerek * 100) / 100 : Math.round(gerek))}</p><div class="cizgi">${cetele(n, palet)}</div><p class="kac"><b>${kap(h, n)}</b>${son}</p></li>`).join('')}</ul><p class="pk-yekun"><b>${kg(l.reduce((t, x) => t + x.n * x.h.amb[0][2], 0))}</b>${neyle(l.reduce((t, x) => t + x.n * x.h.amb[0][2], 0), l.some(x => x.h.un))}</p>${btn('partiEkle', '', L('Bunları teklif listeme yaz', 'Put these on my quote list'), 'pk-dugme')}</div>`;
    },
    lotCuval: s => { const h = hm(s.lot); return `<div class="${h.sivi ? 'pk-varil' : 'pk-torba'}">${h.sivi ? img('kimya/varil-tek', L('Mavi sac varil', 'A blue steel drum')) : img('kimya/cuval', L('Ağzı dikişli kraft çuval', 'A kraft paper sack with a stitched top'))}<div class="baski"><span>pervane kimya</span><b>${buyuk(hKisa(h)).replace(' ', '<br>')}</b><em>${h.kod || `CAS ${h.cas}`}</em></div>
      <div class="pk-etiket"><p><b>${hAd(h)}</b>${h.isaret ? `<i class="pk-isaret">${h.isaret === '!' ? '<b>!</b>' : '<svg viewBox="0 0 24 24"><path d="M4 5l9 3M12 3l8 5M10.5 9.500v3M17.500 9v3.500M3 20h8v-4H3zM13 20h8c0-3-3-3-4-4s-3 1-4 4zM6 14.500l1-2M9 14l-.5-2"/></svg>'}</i>` : ''}</p><dl><div><dt>${L('NET', 'NET')}</dt><dd>${buyuk(kg(h.amb[0][2]))}</dd></div><div><dt>${L('ÜRETİM', 'MADE')}</dt><dd>${ayYil(h.skt - 24)}</dd></div><div><dt>${L('SON KUL.', 'BEST BEFORE')}</dt><dd>${ayYil(h.skt)}</dd></div><div class="no"><dt>${L('LOT', 'LOT')}</dt><dd>${h.lot}</dd></div></dl><u></u></div></div>`; },
    lotAra: s => { const yok = s.lotYaz.trim().length > 5 && !HAM.some(h => h.lot === s.lotYaz.trim()); return `<form class="pk-lot-ara" data-submit="lotAc"><label>${L('Lot numarası', 'Lot number')}<input data-bind="lotYaz" name="lot" value="${esc(s.lotYaz)}" maxlength="9" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="SA-2411"></label></form><p class="pk-lotlar">${yok ? `<b>${L('Bu numarayı bulamadık. Lot, etiketin en alt satırında yazıyor.', 'We can’t find that number. The lot is on the bottom line of the label.')}</b> ` : ''}${L('Elinizde çuval yoksa birini seçin:', 'No bag to hand? Try one of these:')} ${HAM.filter(h => h.id !== s.lot).slice(0, 5).map(h => btn('lotSec', h.id, h.lot)).join(' ')}</p>`; },
    analiz: s => { const h = hm(s.lot); return `<article class="pk-kagit"><header><b>${L('Analiz sertifikası', 'Certificate of analysis')}</b><span>${L(`Lot ${h.lot}`, `Lot ${h.lot}`)}</span></header><p>${hAd(h)}. ${L(...h.kal)}</p><table><thead><tr><th>${L('Baktığımız', 'Tested')}</th><th>${L('Olması gereken', 'Required')}</th><th>${L('Çıkan', 'Result')}</th></tr></thead><tbody>${ANALIZ[h.id].map(([a, b, c]) => `<tr><th scope="row">${isim(a)}</th><td>${olcu(b)}</td><td>${olcu(c)}</td></tr>`).join('')}</tbody></table><footer><span>${day(-((24 - h.skt) * 30 % 300) - 9, { day: 'numeric', month: 'long', year: 'numeric' })}</span><i>Aysun Erdem</i>${btn('belge', 'CoA', L('PDF olarak indir', 'Download as PDF'), 'pk-bag')}</footer></article>`; },
    kantar: s => {
      const iki = v => String(v).padStart(2, '0'), n = YUK[s.yuk], [tr, en, ton] = arac(n), pal = n > 100 ? Math.ceil(n / 1000) : 0, [il, sure, not] = SEHIR[s.il];
      return `<div class="pk-gosterge" aria-hidden="true"><p><b>${String(n).padStart(5, '0')}</b>${buyuk(L('kg', 'kg'))}</p><p>${pal ? L(`${iki(pal)} PALET`, `${iki(pal)} PALLET${pal > 1 ? 'S' : ''}`) : L('TEK KOLİ', 'PARCEL')}</p><p>${buyuk(L(tr, en))}</p></div>
        <div class="pk-yuk"><div class="pk-iller" role="group" aria-label="${L('Şehir', 'City')}">${SEHIR.map(([ad], i) => btn('il', i, isim(ad), '', `aria-pressed="${s.il === i}"`)).join('')}</div><label for="pkYuk">${L('Kaç kilo?', 'How heavy?')}<output>${kg(n)}</output></label><input id="pkYuk" type="range" min="0" max="${YUK.length - 1}" step="1" value="${s.yuk}" data-bind="yuk" aria-valuetext="${kg(n)}" style="--d:${s.yuk / (YUK.length - 1) * 100}%">
        <div class="pk-varis" aria-live="polite"><h3>${virgullu([isim(il), kucuk(L(...sure))])}</h3><p>${L(...not)}</p><p>${ton === 0 ? L('100 kiloya kadar kargoyla yolluyoruz. Kostiği kargocular almıyor, onu bizim araç götürüyor.', 'Up to 100 kilos goes by courier. Couriers won’t take caustic soda, so our own van brings that.') : ton === 2 ? L(`${pal > 1 ? `${pal} palet` : 'Tek palet'}, kamyonetle geliyor, dar sokağa da giriyor. Forkliftiniz yoksa söyleyin, liftli aracı yollarız.`, `${pal > 1 ? `${pal} pallets` : 'One pallet'} by van, which fits down narrow streets. If you have no forklift, tell us and we’ll send the one with a tail lift.`) : ton === 10 ? L('Kamyon için 12 metre yer lazım. İndirmeye forklift ya da transpalet hazır olsun.', 'The lorry needs 12 metres of space. Please have a forklift or a pallet truck ready.') : L('TIR rampaya yanaşıyor, indirmesi bir saat sürüyor. Rampanız yoksa iki kamyona bölüyoruz.', 'The artic needs a loading dock and takes an hour to unload. If you don’t have one, we’ll split it over two lorries.')}</p></div></div>`;
    }
  },

  layers: {
    urun: (s, k) => { const h = hm(k.id); return { type: 'pencere pk-pencere', label: hAd(h), html: `<div class="pk-detay"><div class="pk-dsol">${hf(h)}<ul>${BELGE().map(([n, x]) => `<li>${btn('belge', x, `<b>${x}</b><span>${n}</span>`)}</li>`).join('')}</ul></div>
      <div><h2>${hAd(h)}</h2><p class="pk-dnot">${L(...h.not)}</p><dl>${[['CAS', h.cas], ...(h.kod ? [[L('E kodu', 'E number'), h.kod]] : []), [L('Kalite', 'Grade'), L(...h.kal)], [L('Kullanıldığı yer', 'Used in'), L(...h.ne)], [L('Depoda', 'In stock'), kg(s.stok[h.id])], [L('Son kullanma', 'Best before'), ayYil(h.skt)], ...(h.un ? [[L('Taşıma', 'Transport'), virgullu([L('ADR', 'ADR'), h.un])]] : [])].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
      <fieldset><legend>${L('Ambalaj', 'Pack')}</legend>${h.amb.map((a, i) => btn('amb', i, ambAd(h, i), '', `aria-pressed="${k.a === i}"`)).join('')}</fieldset>
      <div class="pk-ekle"><span class="adet">${btn('adet', '-1', '−', '', `aria-label="${L('Azalt', 'Fewer')}" ${k.n < 2 ? 'disabled' : ''}`)}<output>${k.n}</output>${btn('adet', '1', '+', '', `aria-label="${L('Artır', 'More')}"`)}</span>${btn('ekle', '', virgullu([L('Listeme yaz', 'Add to my list'), kg(h.amb[k.a][2] * k.n)]), 'pk-dugme')}</div>${btn('numune', h.id, s.istek[h.id] ? L('Numune isteğiniz alındı', 'Sample requested') : L('Önce 1 kilo numune isteyin, ücretsiz', 'Ask for a free 1 kilo sample first'), 'pk-bag', s.istek[h.id] ? 'disabled' : '')}</div></div>` }; },
    liste: s => ({ type: 'cekmece pk-cekmece', label: L('Teklif listem', 'Quote list'), html: `<h2>${L('Teklif listem', 'Quote list')}</h2>${s.liste.length ? `<ul class="pk-satir">${s.liste.map((r, i) => { const h = hm(r.id); return `<li>${hf(h)}<div><b>${hKisa(h)}</b><small>${ambAd(h, r.a)}</small><span class="adet">${btn('satir', `${i},-1`, '−', '', `aria-label="${hAd(h)}: ${L('azalt', 'fewer')}"`)}<output>${r.n}</output>${btn('satir', `${i},1`, '+', '', `aria-label="${hAd(h)}: ${L('artır', 'more')}"`)}</span></div><strong>${kg(satirKg(r))}</strong></li>`; }).join('')}</ul>
      <p class="pk-top"><span>${L('Toplam', 'Total')}</span><b>${kg(topKg(s.liste))}</b></p><p class="pk-top-not">${neyle(topKg(s.liste), s.liste.some(r => hm(r.id).un))}</p>
      <form data-submit="gonder"><label>${L('Firma adı', 'Company')}<input name="firma" data-bind="firma" value="${esc(s.firma)}" maxlength="50" autocomplete="off" placeholder="${L('Yücel Gıda', 'Yucel Foods')}"></label><label>${L('Teslimat ili', 'Delivery city')}<select name="sehir" data-bind="sehir">${SEHIR.map(([x]) => `<option value="${x}" ${x === s.sehir ? 'selected' : ''}>${isim(x)}</option>`).join('')}</select></label><button class="pk-dugme">${L('Fiyat iste', 'Ask for a price')}</button><small>${L('Fiyatı aynı gün yolluyoruz. Örnek sitedir, bilgileriniz kaydedilmez.', 'You’ll have a price the same day. Sample site, your details aren’t saved.')}</small></form>`
      : `<p>${L('Listeniz boş. İstediklerinizi ekleyin, hepsine bir kerede fiyat yazalım.', 'Your list is empty. Add what you need and we’ll price it all in one go.')}</p>${go('pk-urun', L('Ürünlere bak', 'Browse products'), 'pk-dugme')}`}` }),
    numune: s => ({ type: 'cekmece pk-cekmece', label: L('Numune', 'Samples'), html: `<h2>${L('Numune', 'Samples')}</h2><p>${L('Kendi reçetenizde denemeden palet almayın. 1 kiloya kadar yolluyoruz, kargosu bizden.', 'Don’t buy a pallet before you’ve tried it in your own recipe. We send up to 1 kilo and pay the postage.')}</p><ul class="pk-numsec">${HAM.map(h => `<li>${btn('numune', h.id, `${hf(h)}<span>${hKisa(h)}</span><b>${s.istek[h.id] ? L('İstendi', 'Requested') : L('İste', 'Request')}</b>`, '', s.istek[h.id] ? 'disabled' : '')}</li>`).join('')}</ul>` }),
    benim: s => ({ type: 'cekmece pk-cekmece', label: L('Tekliflerim', 'My quotes'), html: `<h2>${L('Tekliflerim', 'My quotes')}</h2>${s.teklif.filter(t => t.benim).map(t => `<article class="pk-benim"><header><b>${L('Teklif', 'Quote')} ${t.no}</b><span>${[L('Nesrin fiyat yazıyor', 'Nesrin is pricing it'), L('Onayınızı bekliyor', 'Waiting for you'), L('Sipariş hazırlanıyor', 'Order being prepared'), L('Yola çıktı', 'On its way')][t.asama]}</span></header><ul>${kalemler(t.kalem).map(x => `<li>${x}</li>`).join('')}</ul>${t.asama ? `<p class="pk-top"><span>${L('Toplam, KDV hariç', 'Total, excl. VAT')}</span><b>${money(tutar(s, t.kalem, t.isk))}</b></p>` : `<p>${L('Fiyatı bugün yolluyoruz.', 'We’ll send your price today.')}</p>`}${t.asama === 1 ? btn('onayla', t.no, L('Siparişi onayla', 'Confirm order'), 'pk-dugme') : ''}</article>`).join('')}` })
  },

  act: {
    ara(s, v) { s.ara = v; }, sek(s, v) { s.sek = v; }, firma(s, v) { s.firma = v; }, sehir(s, v) { s.sehir = v; },
    ac(s, id) { s.layer = { name: 'urun', id, a: 0, n: 1 }; }, amb(s, i) { s.layer.a = +i; }, adet(s, v) { s.layer.n = Math.min(99, s.layer.n + +v); },
    ekle(s) { listeyeYaz(s, s.layer.id, s.layer.a, s.layer.n); s.layer = { name: 'liste' }; },
    hizli(s, id) { if (s.liste.some(r => r.id === id)) { s.layer = { name: 'liste' }; return; } s.liste.push({ id, a: 0, n: 1 }); return { toast: L(`${hKisa(hm(id))} listenize yazıldı`, `${hKisa(hm(id))} is on your list`) }; },
    listeAc(s) { s.layer = { name: 'liste' }; }, tekliflerim(s) { s.layer = { name: 'benim' }; }, numuneAc(s) { s.layer = { name: 'numune' }; },
    satir(s, a) { const [i, v] = a.split(',').map(Number); s.liste[i].n += v; if (!s.liste[i].n) s.liste.splice(i, 1); },
    numune(s, id) { s.istek[id] = true; return { toast: L('Numune isteğiniz alındı, 2 iş gününde elinizde', 'Sample requested. It arrives in 2 working days') }; },
    belge(s, x) { return { toast: L(`Örnek sitede ${x} dosyası yok`, `No ${x} file on this sample site`) }; },
    rec(s, id) { s.rec = id; }, parti(s, v) { s.parti = +v; },
    oran(s, a) { const [id, yon] = a.split(','), k = `${s.rec}-${id}`, y = s.oran[k] ?? RECETE.find(r => r.id === s.rec).kalem.find(x => x[0] === id)[1]; s.oran[k] = Math.round((y + adim(y) * yon) * 1000) / 1000; },
    partiEkle(s) { hesap(s).forEach(({ h, n }) => listeyeYaz(s, h.id, 0, n)); s.layer = { name: 'liste' }; },
    lotYaz(s, v) { s.lotYaz = v.toUpperCase(); const h = HAM.find(x => x.lot === s.lotYaz.trim()); if (h) s.lot = h.id; }, lotAc() { document.activeElement?.blur(); }, lotSec(s, id) { s.lot = id; s.lotYaz = hm(id).lot; },
    il(s, i) { s.il = +i; }, yuk(s, v) { s.yuk = +v; },
    gonder(s, v) {
      s.teklif.unshift({ no: s.no++, firma: v.firma.trim() || ['Yücel Gıda', 'Yucel Foods'], sehir: v.sehir, kalem: s.liste, asama: 0, isk: 0, saat: ['Şimdi', 'Now'], benim: true, yeni: true });
      s.liste = []; s.layer = { name: 'benim' };
      return { toast: L('Listeniz Nesrin’e gitti', 'Your list is with Nesrin'), panel: 'teklif' };
    },
    isk(s, a) { const [no, v] = a.split(',').map(Number); s.teklif.find(t => t.no === no).isk = v; },
    fiyatla(s, no) { const t = s.teklif.find(x => x.no === +no); t.asama = 1; t.yeni = false; return { toast: L(`${t.no} numaralı teklif müşteriye gitti`, `Quote ${t.no} sent to the customer`) }; },
    onayla(s, no) {
      const t = s.teklif.find(x => x.no === +no); t.asama = 2; t.yeni = true;
      t.kalem.forEach(r => { s.stok[r.id] = Math.max(0, s.stok[r.id] - satirKg(r)); });
      return t.benim && s.layer ? { toast: L('Siparişiniz onaylandı', 'Your order is confirmed'), panel: 'teklif' } : { toast: L('Sipariş açıldı, mal ayrıldı', 'Order created and stock reserved') };
    },
    yolla(s, no) {
      const t = s.teklif.find(x => x.no === +no); t.asama = 3; t.yeni = false;
      s.sevk.push({ no: `S-${880 + s.sevk.length}`, firma: t.firma, sehir: t.sehir, yuk: [t.kalem[0].id, t.kalem.length - 1, topKg(t.kalem)], kim: ['İstanbul', 'Bursa', 'Kocaeli', 'Balıkesir'].includes(t.sehir) ? 'Kenan' : 'Nakliye', saat: '17.00', adr: t.kalem.some(r => hm(r.id).un), evrak: t.kalem.some(r => hm(r.id).un) ? [0, 0, 0] : [0, 0], adim: 0, yeni: true });
      return { toast: L('Bugünün yüklemesine yazıldı', 'Added to today’s loading') };
    },
    evrak(s, a) { const [no, i] = a.split(','), x = s.sevk.find(y => y.no === no); x.evrak[i] = 1 - x.evrak[i]; },
    sevkIleri(s, no) {
      const x = s.sevk.find(y => y.no === no), eksik = EVRAK().filter((_, i) => x.evrak[i] === 0);
      if (x.adim && eksik.length) return { toast: L(`Araç çıkmadan önce tamamlayın: ${virgullu(eksik)}`, `Before the lorry leaves, complete: ${virgullu(eksik)}`), simge: 'liste' };
      x.adim++; x.yeni = false;
    },
    satinal(s, id) { s.stok[id] += 5000; return { toast: L(`${hKisa(hm(id))}: 5.000 kg giriş yapıldı`, `${hKisa(hm(id))}: 5,000 kg received`) }; },
    plot(s, id) { s.plot = id; }, haberVer(s, id) { s.haber[id] = true; const n = giden(hm(id)).length; return { toast: L(`${hm(id).lot} için ${n} firmaya mesaj gitti`, `${n} companies told about ${hm(id).lot}`) }; },
    zam(s, y) { HAM.forEach(h => { s.fiyat[h.id] = Math.round(s.fiyat[h.id] * (1 + y / 100) * 100) / 100; }); s.listeGitti = ''; },
    tekFiyat(s, a) { const [id, v] = a.split(','); s.fiyat[id] = Math.max(1, Math.round((s.fiyat[id] + +v) * 100) / 100); s.listeGitti = ''; },
    listeYolla(s) { s.listeGitti = 'evet'; return { toast: L('Liste 86 firmaya WhatsApp’tan gitti', 'List sent to 86 companies on WhatsApp') }; }
  },

  panel: {
    name: ['Satış ve depo', 'Sales and warehouse'], hint: ['Bugün son yükleme 17.00. 12.30–13.15 yemek.', 'Last loading today at 17:00. Lunch 12:30–13:15.'],
    tabs: [['teklif', ['Teklifler', 'Quotes'], s => s.teklif.filter(t => !t.asama).length], ['fiyat', ['Fiyat listesi', 'Price list']], ['stok', ['Stok ve lotlar', 'Stock and lots'], s => HAM.filter(h => s.stok[h.id] < KRITIK).length], ['sevk', ['Yükleme', 'Loading'], s => s.sevk.filter(x => x.adim < 2).length], ['rapor', ['Bu ay', 'This month']]],
    view: {
      teklif: s => `<div class="p-bas"><div><h1>${L('Teklifler', 'Quotes')}</h1><p>${L(`${s.teklif.filter(t => !t.asama).length} firma fiyat bekliyor`, `${s.teklif.filter(t => !t.asama).length} companies waiting for a price`)}</p></div></div><div class="pk-tahta">${[L('Fiyat yazılacak', 'To price'), L('Müşteride', 'With customer'), L('Sipariş oldu', 'Ordered')].map((b, a) => { const l = s.teklif.filter(t => t.asama === a); return `<section><h2>${b}<span>${l.length}</span></h2>${l.map(t => `<article class="${t.yeni ? 'yeni-kart' : ''}"><header><b>${isim(t.firma)}</b><span>${t.no}</span></header><p>${virgullu([isim(t.sehir), kucuk(L(...t.saat))])}</p><ul>${kalemler(t.kalem).map(x => `<li>${x}</li>`).join('')}</ul><p class="tut"><span>${kg(topKg(t.kalem))}</span><b>${money(tutar(s, t.kalem, t.isk))}</b></p>
        ${a === 0 ? `<div class="isk" role="group" aria-label="${L('İskonto', 'Discount')}"><small>${L('İskonto', 'Discount')}</small>${[0, 3, 5, 8].map(v => btn('isk', `${t.no},${v}`, yuzde(v), '', `aria-pressed="${t.isk === v}"`)).join('')}</div>${btn('fiyatla', t.no, L('Teklifi gönder', 'Send quote'), 'p-dugme ana')}` : a === 1 ? btn('onayla', t.no, L('Siparişe çevir', 'Turn into order'), 'p-dugme') : btn('yolla', t.no, L('Yüklemeye yaz', 'Add to loading'), 'p-dugme ana')}</article>`).join('') || `<p class="bos">${L('Burada iş yok', 'Nothing here')}</p>`}</section>`; }).join('')}</div>`,
      fiyat: s => { const fark = h => s.fiyat[h.id] / h.p * 100 - 100; return `<div class="p-bas"><div><h1>${L('Fiyat listesi', 'Price list')}</h1><p>${L('Dolar oynayınca hepsini bir kerede değiştirin. Bekleyen teklifler yeni fiyatla hesaplanır.', 'When the dollar moves, change them all at once. Open quotes use the new prices.')}</p></div>${btn('listeYolla', '', s.listeGitti ? `${icon('onay')}${L('Liste gitti', 'List sent')}` : `${icon('wa')}${L('86 firmaya yolla', 'Send to 86 companies')}`, 'p-dugme ana', s.listeGitti ? 'disabled' : '')}</div>
        <div class="pk-zam" role="group" aria-label="${L('Hepsini değiştir', 'Change all')}"><span>${L('Hepsini değiştir', 'Change all')}</span>${[-2, -1, 1, 2, 5].map(v => btn('zam', v, artiEksi(v), 'p-dugme')).join('')}</div>
        <div class="kutu tablo pk-fiyat"><table><thead><tr><th>${L('Ürün', 'Product')}</th><th>${L('Sabahki', 'This morning')}</th><th>${L('Şimdi, kg', 'Now, per kg')}</th><th>${L('Fark', 'Change')}</th></tr></thead><tbody>${HAM.map(h => { const f = fark(h); return `<tr><td><span class="pk-pu">${hf(h)}${hKisa(h)}</span></td><td>${kurus(h.p)}</td><td><span class="adet">${btn('tekFiyat', `${h.id},-1`, '−', '', `aria-label="${hKisa(h)}: ${L('indir', 'lower')}"`)}<output>${kurus(s.fiyat[h.id])}</output>${btn('tekFiyat', `${h.id},1`, '+', '', `aria-label="${hKisa(h)}: ${L('artır', 'raise')}"`)}</span></td><td>${Math.abs(f) < .05 ? L('aynı', 'same') : tag(artiEksi(Math.round(f * 10) / 10), f > 0 ? 'dikkat' : 'iyi')}</td></tr>`; }).join('')}</tbody></table></div>`; },
      stok: s => { const p = hm(s.plot), kime = giden(p); return `<div class="p-bas"><div><h1>${L('Stok ve lotlar', 'Stock and lots')}</h1><p>${L('Satıra dokunun, o lot kimlere gitmiş görün', 'Tap a row to see who that lot went to')}</p></div></div><div class="p-izgara"><div class="kutu tablo s8"><table><thead><tr><th>${L('Ürün', 'Product')}</th><th>${L('Lot', 'Lot')}</th><th>${L('Miktar', 'Quantity')}</th><th>${L('Son kullanma', 'Best before')}</th><th></th></tr></thead><tbody>${HAM.map(h => { const az = s.stok[h.id] < KRITIK; return `<tr class="${s.plot === h.id ? 'secili' : ''}"><td>${btn('plot', h.id, `${hf(h)}${hKisa(h)}`, 'pk-pu', `aria-pressed="${s.plot === h.id}"`)}</td><td class="pk-no">${h.lot}</td><td>${kg(s.stok[h.id])}</td><td>${ayYil(h.skt)}</td><td class="sag">${az ? btn('satinal', h.id, L('Mal geldi', 'Stock in'), 'p-dugme ana') : h.skt < 6 ? tag(L('Tarihi yakın', 'Short-dated'), 'dikkat') : ''}</td></tr>`; }).join('')}</tbody></table></div>
        <div class="kutu s4 pk-iz"><h2>${p.lot}</h2><p>${hKisa(p)}</p><ul>${kime.map(([f, k, g]) => `<li><b>${isim(f[0])}</b><small>${virgullu([isim(f[1]), day(g, { day: 'numeric', month: 'long' })])}</small><span>${kg(k)}</span></li>`).join('')}</ul>${s.haber[p.id] ? tag(L('Hepsine haber verildi', 'All of them told'), 'iyi') : btn('haberVer', p.id, L('Hepsine mesaj at', 'Message all of them'), 'p-dugme')}</div></div>`; },
      sevk: s => `<div class="p-bas"><div><h1>${L('Bugünün yüklemesi', 'Today’s loading')}</h1><p>${L('Kâğıtları tamamlanmayan araç yola çıkmaz', 'No lorry leaves until its papers are complete')}</p></div></div><div class="kutu"><ul class="liste pk-sevk">${[...s.sevk].sort((a, b) => a.saat.localeCompare(b.saat)).map(x => `<li class="${x.yeni ? 'yeni-kart' : ''}"><b class="pk-saat">${vakit(x.saat)}</b><div><b>${virgullu([isim(x.firma), isim(x.sehir)])}</b><small>${virgullu([yukAd(x.yuk), x.kim === 'Kenan' ? L('Kenan götürüyor', 'Kenan drives') : L('nakliye firması', 'haulier')])}</small><div class="pk-evrak">${EVRAK().slice(0, x.evrak.length).map((e, i) => btn('evrak', `${x.no},${i}`, `${icon('onay')}${e}`, '', `aria-pressed="${!!x.evrak[i]}" ${x.adim > 1 ? 'disabled' : ''}`)).join('')}</div></div>${x.adr ? tag(L('Turuncu plaka', 'Orange plates'), 'dikkat') : ''}${x.adim < 2 ? btn('sevkIleri', x.no, x.adim ? L('Araç çıktı', 'Departed') : L('Yüklendi', 'Loaded'), `p-dugme ${x.adim ? 'ana' : ''}`) : tag(L('Yolda', 'On the road'), 'iyi')}</li>`).join('')}</ul></div>`,
      rapor: s => `<div class="p-bas"><div><h1>${L('Bu ay', 'This month')}</h1></div></div>${kpi([[L('Satış', 'Sales'), money(8640000), L('geçen aydan %9 fazla', '9% up on last month')], [L('Yazılan teklif', 'Quotes sent'), num(142)], [L('Siparişe dönen', 'Turned into orders'), L('%46', '46%')], [L('Fiyatı yazma süresi', 'Time to quote'), L('2 sa 10 dk', '2 h 10 min')]])}<div class="p-izgara"><div class="s7">${bars(L('Aylık satış', 'Sales per month'), [6920000, 7310000, 7050000, 7880000, 7930000, 8640000].map((v, i) => [month(i - 5), v]), v => (v >= 1e6 ? L(`₺${num(+(v / 1e6).toFixed(1))} mn`, `€${num(Math.round(v / 5e4))}k`) : money(v)))}</div><div class="s5">${ranks(L('En çok satan ürünler', 'Top products'), [['sitrik', 46000], ['kostik', 38000], ['gliserin', 21500], ['kalsit', 19000], ['sles', 11900]].map(([id, n]) => [hKisa(hm(id)), n]), kg)}</div></div>`
    }
  },
  film: {
    title: ['Pervane Kimya tanıtım videosu', 'Pervane Chemicals promo video'], text: ['LinkedIn’de satın almacılara gösteriliyor. Fuarlarda stanttaki ekranda da dönüyor.', 'Shown to buyers on LinkedIn. It also runs on the screen at their trade fair stand.'],
    muzik: 'Newer Wave', sesler: ['tr', 'en', 'ru', 'ar'],
    ses: ['Sitrik asit, gliserin, kostik. En çok sorulan hammaddeler Gebze’deki depomuzda, stokta. Bir çuval da alabilirsiniz, bir kamyon da. Listenizi sitemizden yollayın, fiyatı aynı gün gönderiyoruz. Pervane Kimya.', 'Citric acid, glycerine, caustic soda. The raw materials people ask for most are in stock at our warehouse in Gebze. Buy one bag or a full truck. Send us your list on the website, and you’ll have a price the same day. Pervane Chemicals.'],
    post: ['Bu hafta stokta: sitrik asit monohidrat, payet kostik, bitkisel gliserin. Gebze’den alabilir ya da adresinize isteyebilirsiniz. Fiyat için listenizi sitemizden yollamanız yeterli.', 'In stock this week: citric acid monohydrate, caustic soda flakes, vegetable glycerine. Pick up in Gebze or have it delivered. For a price, send us your list on the website.'],
    scenes: [{ text: ['Sitrik asit, gliserin, kostik', 'Citric acid, glycerine, caustic soda'], shot: ['Üretim tesisi', 'Production site'] }, { text: ['Gebze depomuzda, stokta', 'In stock at our Gebze warehouse'], shot: ['Depo', 'Warehouse'] }, { text: ['25 kg çuval ya da tam kamyon', 'A 25 kg bag or a full truck'], shot: ['Ürünler', 'Products'] }, { text: ['Her lotun analizi yanında', 'Every lot comes with its analysis'], shot: ['Laboratuvar', 'Laboratory'] }, { text: ['14.00’e kadar onay, aynı gün yükleme', 'Confirm by 14:00, loaded the same day'], shot: ['Yükleme', 'Loading'] }, { text: ['Listenizi yollayın', 'Send us your list'], small: ['Fiyatı aynı gün gönderiyoruz', 'You’ll have a price the same day'], cta: ['Teklif iste', 'Get a quote'], shot: ['Teklif ekranı', 'Quote screen'] }]
  }
});
function listeyeYaz(s, id, a, n) { const r = s.liste.find(x => x.id === id && x.a === a); if (r) r.n += n; else s.liste.push({ id, a, n }); }
// Kilo fiyatı kuruşuyla yazılır: ₺62,00 ya da €1.24
function kurus(tl) {
  const { kod, yerel } = ORI_DIL, n = (kod === 'tr' ? tl : tl / 50).toLocaleString(yerel, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return { tr: `₺${n}`, ru: `${n}\u00a0€` }[kod] || `€${n}`;
}
