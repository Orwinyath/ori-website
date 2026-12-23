// Raf: sofra ve ev seramikleri mağazası. Sitedeki satış ile mağaza kasası aynı stoktan düşer.

const TUR = [['tabak', 'Tabak ve kase', 'Plates and bowls'], ['bardak', 'Fincan ve sürahi', 'Cups and jugs'], ['vazo', 'Vazo', 'Vases']];
const RENK = { kil: ['Kil', 'Clay', '#d9a38f'], yesil: ['Yeşil', 'Green', '#7f9179'], mavi: ['Mavi', 'Blue', '#4a6c93'], beyaz: ['Beyaz', 'White', '#f3f0ea'] };
const URUN = [
  { id: 'pembe', tur: 'tabak', renk: 'kil', tr: 'Şafak servis takımı', en: 'Dawn place setting', p: 1800, stok: [6, 3], trD: 'Servis tabağı, kase ve fincan. İki tonlu mat sır.', enD: 'Dinner plate, bowl and cup in a two-tone matte glaze.', ol: 'Ø 27 / 16 / 8 cm', yeni: true },
  { id: 'dokulu', tur: 'vazo', renk: 'kil', tr: 'Tarak vazo', en: 'Comb vase', p: 1350, stok: [4, 2], trD: 'Çömlekçi tarağıyla tek tek işlenen doku.', enD: 'Texture worked line by line with a potter’s comb.', ol: '24 cm' },
  { id: 'mavi', tur: 'tabak', renk: 'mavi', tr: 'Dip dalga tabak', en: 'Undertow plate', p: 650, stok: [18, 7], trD: 'Halka halka derinleşen kobalt sır.', enD: 'Cobalt glaze that deepens ring by ring.', ol: 'Ø 26 cm' },
  { id: 'yaprak', tur: 'tabak', renk: 'yesil', tr: 'Asma yaprağı kase', en: 'Vine leaf bowl', p: 800, stok: [1, 0], trD: 'Yaprak damarlı kalıp, parlak yeşil sır.', enD: 'Leaf-veined mould with a glossy green glaze.', ol: 'Ø 15 cm' },
  { id: 'tepsi', tur: 'bardak', renk: 'kil', tr: 'Pazar kahvesi seti', en: 'Sunday coffee set', p: 1600, stok: [5, 4], trD: 'İki fincan, sütlük ve hardal rengi tepsi.', enD: 'Two cups, a milk jug and a mustard tray.', ol: ['4 parça', '4 pieces'], yeni: true },
  { id: 'kapsul', tur: 'vazo', renk: 'beyaz', tr: 'Kapsül vazo', en: 'Capsule vase', p: 950, stok: [9, 5], trD: 'Yarısı sırlı, yarısı ham.', enD: 'Half glazed, half raw.', ol: '22 cm' },
  { id: 'surahi', tur: 'bardak', renk: 'kil', tr: 'Kum sürahi', en: 'Sand jug', p: 1100, stok: [3, 2], trD: 'Kum dokulu gövde, kolay tutulan kulp.', enD: 'Sandy body with an easy handle.', ol: '1,2 L' },
  { id: 'renkli', tur: 'tabak', renk: 'mavi', tr: 'Karışık istif', en: 'Mixed stack', p: 2900, stok: [2, 1], trD: 'Sekiz parça, sekiz ton. Her set biraz farklı.', enD: 'Eight pieces, eight tones. Each set differs a little.', ol: ['8 parça', '8 pieces'] },
  { id: 'amfora', tur: 'vazo', renk: 'beyaz', tr: 'Küçük amfora', en: 'Small amphora', p: 1250, stok: [7, 3], trD: 'Ege formu, bahçeye de dayanır.', enD: 'An Aegean form that also lives outdoors.', ol: '30 cm' },
  { id: 'sade', tur: 'tabak', renk: 'beyaz', tr: 'Sade kase ve tabak', en: 'Plain bowl and plate', p: 850, stok: [14, 9], trD: 'Her gün kullanılsın diye.', enD: 'Made for every day.', ol: 'Ø 22 / 14 cm' },
  { id: 'mini', tur: 'vazo', renk: 'kil', tr: 'Tek dal vazo', en: 'Single stem vase', p: 450, stok: [22, 11], trD: 'Bir dal yeter.', enD: 'One stem is enough.', ol: '9 cm' },
  { id: 'mermer', tur: 'tabak', renk: 'beyaz', tr: 'Mermer kase', en: 'Marbled bowl', p: 600, stok: [11, 6], trD: 'İki kil karıştırılır, damarı kendisi seçer.', enD: 'Two clays mixed; the veins choose themselves.', ol: 'Ø 13 cm' }
];
const KARGO = 100, ESIK = 2000;
const ur = id => URUN.find(u => u.id === id);
const uAd = u => L(u.tr, u.en);
const pf = (u, cls = '') => img(`perakende/${u.id}`, uAd(u), cls);
const kalan = (s, id) => s.stok[id][0] + s.stok[id][1];
const sepette = (s, id) => s.sepet[id] || 0;
const ara = s => Object.entries(s.sepet).reduce((t, [id, n]) => t + ur(id).p * n, 0);
// Üç parçalık sofra takımı: her tam takım için %10 indirim
const TAKIM = ['yaprak', 'surahi', 'mermer'];
const indirim = s => Math.min(...TAKIM.map(id => sepette(s, id))) * TAKIM.reduce((t, id) => t + ur(id).p, 0) * .1;
const say = s => Object.values(s.sepet).reduce((a, b) => a + b, 0);

ORI.basla({
  id: 'perakende', brand: 'Raf', sector: ['Mağaza', 'Retail'],
  init: () => ({
    sepet: {}, tur: '', renk: '', sira: 'one', stok: Object.fromEntries(URUN.map(u => [u.id, [...u.stok]])), no: 2087, ciro: 31250, adetler: 24, favori: {},
    siparis: [{ no: 2084, ad: 'Gizem U.', kanal: 'site', urun: { mavi: 4 }, tutar: 2600, adim: 2 }, { no: 2085, ad: ['Karaköy mağaza', 'Karaköy store'], kanal: 'kasa', urun: { dokulu: 1 }, tutar: 1350, adim: 3 }, { no: 2086, ad: 'Bora Ç.', kanal: 'site', urun: { kapsul: 1, mini: 2 }, tutar: 1950, adim: 0 }]
  }),

  site: () => `
    <p class="rf-duyuru">${L(`${money(ESIK)} üzeri kargo bizden. Kırılırsa yenisini yollarız.`, `Free delivery over ${money(ESIK)}. If it breaks, we send a new one.`)}</p>
    <header class="rf-ust"><a href="#rf-giris" data-go="rf-giris" class="rf-logo">raf</a><nav>${TUR.map(([id, tr, en]) => btn('turGit', id, L(tr, en))).join('')}${go('rf-atolye', L('Atölye', 'Studio'))}</nav>${part('sepetDugme')}</header>
    <main>
    <section class="rf-giris" id="rf-giris"><h1>${words(L('Sofrada kalan şeyler.', 'Kept on the table.'))}</h1><div class="rf-kapak"><div data-kay=".07">${img('perakende/sofra', L('Pembe ve yeşil seramik sofra takımı', 'Pink and green ceramic tableware'), 'dolu', true)}</div></div>
      <div class="rf-baslik"><p>${L('Kütahya’da, sekiz kişilik bir atölyede elde yapılıyor. Az üretiyoruz, bitince bekletiyoruz.', 'Handmade in an eight-person studio in Kütahya. We make little, and we make you wait when it’s gone.')}</p>${go('rf-urunler', L('Koleksiyonu gör', 'See the collection'), 'rf-dugme')}</div>
      ${btn('ac', 'pembe', `<i></i><span>${L('Şafak servis takımı', 'Dawn place setting')}<b>${money(1800)}</b></span>`, 'rf-nokta')}</section>

    <section class="rf-turler" aria-label="${L('Kategoriler', 'Categories')}">${[['tabak', 'perakende/beyaz'], ['bardak', 'perakende/raf'], ['vazo', 'perakende/seramik']].map(([id, f], i) => { const t = TUR.find(x => x[0] === id); return `<button type="button" data-act="turGit" data-arg="${id}" data-gel="perde" style="--i:${i}"><span>${img(f)}<b>${L(t[1], t[2])}${icon('ok')}</b></span></button>`; }).join('')}</section>

    <section class="rf-kap" id="rf-urunler"><h2 data-gel>${L('Rafta ne var?', 'What’s on the shelf?')}</h2>${part('filtre')}${part('liste')}</section>

    <section class="rf-atolye" id="rf-atolye"><div class="rf-video">${loop('perakende/cark', 'dolu')}<h2 data-gel>${L('Bir tabak dokuz gün sürer.', 'One plate takes nine days.')}</h2></div>
      <ol class="rf-kap">${[[L('1. gün', 'Day 1'), L('Çark', 'Throwing'), 'cark'], [L('3. gün', 'Day 3'), L('Dip oyma', 'Trimming'), 'oyma'], [L('9. gün', 'Day 9'), L('Fırın ve sır', 'Firing and glaze'), 'atolye']].map(([g, a, v], i) => `<li data-gel style="--i:${i}"><figure>${loop(`perakende/${v}`)}</figure><b>${g}</b><h3>${a}</h3><p>${[L('Kil, çarkta merkezini bulana kadar bekletilir.', 'The clay waits on the wheel until it finds its centre.'), L('Yarı kuru tabağın ayağı elle açılır.', 'The foot is cut by hand while the plate is half dry.'), L('İki pişirim arasında sır tek tek sürülür.', 'Glaze is brushed on piece by piece between two firings.')][i]}</p></li>`).join('')}</ol></section>

    <section class="rf-sofra"><figure><div data-kay=".06">${img('perakende/mum', L('Mum ışığında toprak sofra takımı', 'Earthenware by candlelight'))}</div>${btn('ac', 'yaprak', '<i></i>', 'rf-nokta n1', `aria-label="${L('Asma yaprağı kase', 'Vine leaf bowl')}"`)}${btn('ac', 'surahi', '<i></i>', 'rf-nokta n2', `aria-label="${L('Kum sürahi', 'Sand jug')}"`)}</figure><div data-gel><h2>${L('Uzun akşam yemekleri için', 'For long dinners')}</h2><p>${L('Üç parça birden alana %10 indirim. Hepsi bulaşık makinesine girer, hepsi eskidikçe güzelleşir.', '10% off when you take all three. All dishwasher safe, all better with age.')}</p><ul>${TAKIM.map(id => `<li>${btn('ac', id, `${pf(ur(id))}<span>${uAd(ur(id))}</span><b>${money(ur(id).p)}</b>`)}</li>`).join('')}</ul>${btn('takim', '', L('Üçünü sepete ekle', 'Add all three'), 'rf-dugme')}</div></section>
    </main>
    <footer class="rf-alt"><div class="rf-kap"><p class="rf-dev">raf</p><ul><li>${L('Karaköy ve Alaçatı mağazaları', 'Stores in Karaköy and Alaçatı')}</li><li>${L('14 gün koşulsuz iade', '14-day no-questions returns')}</li><li>${L('Kırılma garantisi', 'Breakage guarantee')}</li><li>@rafseramik</li></ul></div></footer>`,

  parts: {
    sepetDugme: s => btn('sepetAc', '', `${L('Sepet', 'Basket')} <b>${say(s)}</b>`, 'rf-sepet'),
    filtre: s => `<div class="rf-filtre"><div role="group" aria-label="${L('Tür', 'Type')}">${[['', L('Hepsi', 'All')], ...TUR.map(([id, tr, en]) => [id, L(tr, en)])].map(([id, n]) => btn('tur', id, n, '', `aria-pressed="${s.tur === id}"`)).join('')}</div>
      <div class="rf-renkler" role="group" aria-label="${L('Renk', 'Colour')}">${Object.entries(RENK).map(([id, [tr, en, c]]) => btn('renk', id, `<i style="background:${c}"></i>`, '', `aria-label="${L(tr, en)}" title="${L(tr, en)}" aria-pressed="${s.renk === id}"`)).join('')}</div>
      <label><span class="gizli">${L('Sırala', 'Sort')}</span><select data-bind="sirala">${[['one', L('Öne çıkanlar', 'Featured')], ['ucuz', L('Önce düşük fiyat', 'Price, low to high')], ['pahali', L('Önce yüksek fiyat', 'Price, high to low')]].map(([v, n]) => `<option value="${v}" ${s.sira === v ? 'selected' : ''}>${n}</option>`).join('')}</select></label></div>`,
    liste: s => {
      const l = URUN.filter(u => (!s.tur || u.tur === s.tur) && (!s.renk || u.renk === s.renk));
      if (s.sira !== 'one') l.sort((a, b) => (a.p - b.p) * (s.sira === 'ucuz' ? 1 : -1));
      return l.length ? `<ul class="rf-liste ${!s.tur && !s.renk && s.sira === 'one' ? 'kurgulu' : ''}">${l.map((u, i) => { const k = kalan(s, u.id); return `<li data-gel style="--i:${i % 4}">${btn('ac', u.id, `<figure>${pf(u)}${!k ? `<em>${L('Bitti', 'Gone')}</em>` : k < 3 ? `<em>${L(`Son ${k}`, `Last ${k}`)}</em>` : u.yeni ? `<em>${L('Yeni', 'New')}</em>` : ''}</figure><span><strong>${uAd(u)}</strong><b>${money(u.p)}</b></span>`)}${btn('ekle', u.id, L('Sepete ekle', 'Add to basket'), 'rf-hizli', `aria-label="${uAd(u)}: ${L('sepete ekle', 'add to basket')}" ${sepette(s, u.id) >= k ? 'disabled' : ''}`)}</li>`; }).join('')}</ul>` : `<p class="bos">${L('Bu renkte ürün kalmadı.', 'Nothing left in this colour.')} ${btn('temizle', '', L('Filtreleri temizle', 'Clear filters'), 'rf-alti')}</p>`;
    }
  },

  layers: {
    urun: (s, k) => {
      const u = ur(k.id), n = kalan(s, u.id);
      return { type: 'pencere', label: uAd(u), html: `<div class="rf-detay"><figure>${pf(u)}</figure><div><p class="rf-tur">${L(...TUR.find(t => t[0] === u.tur).slice(1))}</p><h2>${uAd(u)}</h2><p class="rf-fiyat">${money(u.p)}</p><p>${L(u.trD, u.enD)}</p>
        <dl><div><dt>${L('Ölçü', 'Size')}</dt><dd>${isim(u.ol)}</dd></div><div><dt>${L('Renk', 'Colour')}</dt><dd>${L(...RENK[u.renk])}</dd></div><div><dt>${L('Bakım', 'Care')}</dt><dd>${L('Bulaşık makinesi', 'Dishwasher safe')}</dd></div><div><dt>Karaköy</dt><dd>${s.stok[u.id][1] ? L(`Mağazada ${s.stok[u.id][1]} adet`, `${s.stok[u.id][1]} in store`) : L('Mağazada yok', 'Not in store')}</dd></div></dl>
        ${btn('ekle', u.id, n ? sepette(s, u.id) >= n ? L('Stoktaki hepsi sepette', 'All stock is in your basket') : L('Sepete ekle', 'Add to basket') : L('Bitti, haber verelim', 'Gone, we’ll let you know'), 'rf-dugme genis', sepette(s, u.id) >= n ? 'disabled' : '')}
        <h3>${L('Yanına yakışır', 'Goes well with')}</h3><div class="rf-yan">${URUN.filter(x => x.id !== u.id && x.renk === u.renk).slice(0, 3).map(x => btn('ac', x.id, `${pf(x)}<small>${uAd(x)}</small>`)).join('')}</div></div></div>` };
    },
    sepet: s => { const ind = indirim(s), t = ara(s) - ind, kargo = t >= ESIK ? 0 : KARGO; return { type: 'cekmece', label: L('Sepet', 'Basket'), html: `<h2>${L('Sepet', 'Basket')}</h2>${say(s) ? `
      <p class="rf-esik">${kargo ? L(`${money(ESIK - t)} daha ekleyin, kargo bizden.`, `Add ${money(ESIK - t)} more for free delivery.`) : L('Kargo bizden.', 'Delivery is on us.')}<i><b style="width:${Math.min(100, t / ESIK * 100)}%"></b></i></p>
      <ul class="rf-satir">${Object.entries(s.sepet).map(([id, n]) => `<li>${pf(ur(id))}<div><b>${uAd(ur(id))}</b><span class="adet">${btn('azalt', id, '−', '', `aria-label="${uAd(ur(id))}: ${L('azalt', 'fewer')}"`)}<output>${n}</output>${btn('ekle', id, '+', '', `aria-label="${uAd(ur(id))}: ${L('artır', 'more')}" ${n >= kalan(s, id) ? 'disabled' : ''}`)}</span></div><strong>${money(ur(id).p * n)}</strong></li>`).join('')}</ul>
      <dl class="rf-toplam"><div><dt>${L('Ara toplam', 'Subtotal')}</dt><dd>${money(t + ind)}</dd></div>${ind ? `<div><dt>${L('Takım indirimi', 'Set discount')}</dt><dd>−${money(ind)}</dd></div>` : ''}<div><dt>${L('Kargo', 'Delivery')}</dt><dd>${kargo ? money(kargo) : L('Ücretsiz', 'Free')}</dd></div><div><dt>${L('Toplam', 'Total')}</dt><dd>${money(t + kargo)}</dd></div></dl>${btn('ode', '', L('Ödemeye geç', 'Check out'), 'rf-dugme genis')}<p class="rf-demo">${L('Demo: ödeme alınmaz.', 'Demo: no payment is taken.')}</p>`
      : `<p class="bos">${L('Sepet boş.', 'Your basket is empty.')}</p>${go('rf-urunler', L('Rafa bak', 'Browse the shelf'), 'rf-dugme genis')}`}` }; },
    tamam: (s, k) => ({ type: 'cekmece', label: L('Sipariş alındı', 'Order placed'), html: `<div class="rf-tamam">${loop('perakende/oyma', 'dolu')}<div><h2>${L('Paketliyoruz', 'We’re wrapping it')}</h2><p>${L(`Sipariş #${k.no}. Yarın kargoda, takip bağlantısı mesajla gelir.`, `Order #${k.no}. It ships tomorrow and you’ll get a tracking link by text.`)}</p><a href="#panel" data-view="panel" class="rf-dugme">${L('Mağaza tarafını gör', 'See the shop’s side')}</a></div></div>` })
  },

  act: {
    turGit(s, id) { s.tur = id; s.renk = ''; setTimeout(() => document.getElementById('rf-urunler').scrollIntoView(), 0); },
    tur(s, id) { s.tur = id; }, renk(s, id) { s.renk = s.renk === id ? '' : id; }, sirala(s, v) { s.sira = v; }, temizle(s) { s.tur = s.renk = ''; },
    ac(s, id) { s.layer = { name: 'urun', id }; }, sepetAc(s) { s.layer = { name: 'sepet' }; },
    ekle(s, id) {
      if (sepette(s, id) >= kalan(s, id)) return;
      s.sepet[id] = sepette(s, id) + 1;
      if (s.layer?.name === 'urun') s.layer = { name: 'sepet' };
      else if (!s.layer) return { toast: `${uAd(ur(id))} ${L('sepette', 'added')}` };
    },
    azalt(s, id) { if (!--s.sepet[id]) delete s.sepet[id]; },
    takim(s) { TAKIM.forEach(id => { if (sepette(s, id) < kalan(s, id)) s.sepet[id] = sepette(s, id) + 1; }); s.layer = { name: 'sepet' }; },
    ode(s) {
      const t = ara(s) - indirim(s), tutar = t + (t >= ESIK ? 0 : KARGO);
      Object.entries(s.sepet).forEach(([id, n]) => { const d = Math.min(n, s.stok[id][0]); s.stok[id][0] -= d; s.stok[id][1] -= n - d; });
      s.siparis.unshift({ no: s.no, ad: ['Siz', 'You'], kanal: 'site', urun: { ...s.sepet }, tutar, adim: 0, yeni: true });
      s.ciro += tutar; s.adetler++; s.sepet = {}; s.layer = { name: 'tamam', no: s.no++ };
      return { toast: L('Stok iki kanalda da düştü', 'Stock updated on both channels'), panel: true };
    },
    kasa(s, id) { s.stok[id][1]--; s.siparis.unshift({ no: s.no++, ad: ['Karaköy mağaza', 'Karaköy store'], kanal: 'kasa', urun: { [id]: 1 }, tutar: ur(id).p, adim: 3, yeni: true }); s.ciro += ur(id).p; s.adetler++; return { toast: L(`Kasadan satıldı, sitede ${kalan(s, id)} kaldı`, `Sold in store, ${kalan(s, id)} left online`) }; },
    uret(s, id) { s.stok[id][0] += 6; return { toast: L(`${uAd(ur(id))}: 6 adet depoya girdi`, `${uAd(ur(id))}: 6 added to the warehouse`) }; },
    sevk(s, no) { const o = s.siparis.find(x => x.no === +no); o.adim++; o.yeni = false; }
  },

  panel: {
    name: ['Mağaza yönetimi', 'Shop management'], hint: ['Siteden alın ya da kasadan satın, stok tek yerden düşer.', 'Buy online or sell at the till; stock comes from one place.'],
    tabs: [['siparis', ['Siparişler', 'Orders'], s => s.siparis.filter(o => o.adim < 2).length], ['stok', ['Stok', 'Stock'], s => URUN.filter(u => kalan(s, u.id) < 4).length], ['rapor', ['Satış', 'Sales']]],
    view: {
      siparis: s => `<div class="p-bas"><div><h1>${L('Siparişler', 'Orders')}</h1><p>${L('Site ve mağaza kasası aynı listede', 'Website and store till in one list')}</p></div></div><div class="kutu"><ul class="liste">${s.siparis.map(o => `<li class="${o.yeni ? 'yeni-kart' : ''}">${pf(ur(Object.keys(o.urun)[0]))}<div><b>#${o.no} · ${isim(o.ad)}</b><small>${Object.entries(o.urun).map(([id, n]) => `${n} ${uAd(ur(id))}`).join(', ')}</small></div><span class="rf-kanal">${o.kanal === 'site' ? L('Site', 'Online') : L('Kasa', 'Till')}</span><b>${money(o.tutar)}</b>${o.adim < 2 ? btn('sevk', o.no, o.adim ? L('Kargoya ver', 'Ship') : L('Hazırla', 'Pack'), `p-dugme ${o.adim ? '' : 'ana'}`) : tag(o.adim === 3 ? L('Teslim edildi', 'Handed over') : L('Kargoda', 'Shipped'), 'iyi')}</li>`).join('')}</ul></div>`,
      stok: s => `<div class="p-bas"><div><h1>${L('Ortak stok', 'Shared stock')}</h1><p>${L('Kasadan bir ürün satın, sitedeki sayı da değişsin.', 'Sell one at the till and the website count changes too.')}</p></div></div><div class="kutu tablo"><table><thead><tr><th>${L('Ürün', 'Product')}</th><th>${L('Depo', 'Warehouse')}</th><th>Karaköy</th><th>${L('Durum', 'Status')}</th><th></th></tr></thead><tbody>${URUN.map(u => { const k = kalan(s, u.id); return `<tr><td><span class="rf-pu">${pf(u)}${uAd(u)}</span></td><td>${s.stok[u.id][0]}</td><td>${s.stok[u.id][1]}</td><td>${!k ? tag(L('Bitti', 'Gone'), 'kotu') : k < 4 ? tag(L('Azaldı', 'Low'), 'dikkat') : tag(L('Yeterli', 'In stock'), 'iyi')}</td><td class="sag">${k < 4 ? btn('uret', u.id, L('Üretime ekle', 'Restock'), 'p-dugme ana') : btn('kasa', u.id, L('Kasadan sat', 'Sell at till'), 'p-dugme', s.stok[u.id][1] ? '' : 'disabled')}</td></tr>`; }).join('')}</tbody></table></div>`,
      rapor: s => `<div class="p-bas"><div><h1>${L('Satış', 'Sales')}</h1><p>${L('Bugün ve son yedi gün', 'Today and the last seven days')}</p></div></div>${kpi([[L('Bugünkü ciro', 'Revenue today'), money(s.ciro)], [L('Sipariş', 'Orders'), num(s.adetler)], [L('Ortalama sepet', 'Average basket'), money(s.ciro / s.adetler)], [L('Terk edilen sepet', 'Abandoned baskets'), L('%41', '41%'), L('hatırlatma mesajıyla 6 satış döndü', '6 recovered by reminder')]])}<div class="p-izgara"><div class="s7">${bars(L('Günlük ciro', 'Revenue per day'), [-6, -5, -4, -3, -2, -1, 0].map((g, i) => [day(g, { weekday: 'short' }), [27400, 31900, 24800, 38600, 45200, 41700, s.ciro][i]]), money)}</div><div class="s5">${ranks(L('Kanala göre ciro', 'Revenue by channel'), [[L('Web sitesi', 'Website'), 118000], [L('Karaköy mağaza', 'Karaköy store'), 76000], [L('Alaçatı mağaza', 'Alaçatı store'), 47000]], money)}</div></div>`
    }
  },
  film: {
    title: ['Kilden sofraya, 15 saniyede.', 'From clay to table in 15 seconds.'], text: ['Ürünü değil emeği satan film. Atölyeden başlar, sofrada biter.', 'A film that sells the work, not the object. It starts in the studio and ends at the table.'],
    post: ['Bir tabak dokuz gün sürer. Yeni koleksiyon rafta, az sayıda. #rafseramik', 'One plate takes nine days. The new collection is on the shelf, in small numbers. #rafseramik'],
    scenes: [{ text: ['Önce çamur.', 'First, mud.'], shot: ['Çarkta kil', 'Clay on the wheel'] }, { text: ['Sonra sabır.', 'Then patience.'], shot: ['Dip oyma', 'Trimming'] }, { text: ['Dokuz gün,', 'Nine days,'], shot: ['Kuru yüzey', 'The dry surface'] }, { text: ['sekiz el.', 'eight pairs of hands.'], shot: ['Atölyede', 'In the studio'] }, { text: ['Bir pazar kahvesi.', 'One Sunday coffee.'], shot: ['Yeni set', 'The new set'] }, { text: ['Sofrada kalan şeyler.', 'Things that stay on the table.'], small: ['Yeni koleksiyon rafta', 'The new collection is on the shelf'], cta: ['Koleksiyonu gör', 'See the collection'], shot: ['Kurulu sofra, çağrı', 'Table set, the call'] }]
  }
});
