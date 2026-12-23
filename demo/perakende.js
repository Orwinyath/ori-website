// Raf: sofra ve ev seramikleri mağazası. Sitedeki satış ile mağaza kasası aynı stoktan düşer.

const TUR = [['tabak', 'Tabak ve kase', 'Plates and bowls'], ['bardak', 'Fincan ve sürahi', 'Cups and jugs'], ['vazo', 'Vazo', 'Vases']];
const RENK = { kil: ['Kil', 'Clay', '#d9a38f'], yesil: ['Yeşil', 'Green', '#7f9179'], mavi: ['Mavi', 'Blue', '#4a6c93'], beyaz: ['Beyaz', 'White', '#f3f0ea'] };
const URUN = [
  { id: 'pembe', tur: 'tabak', renk: 'kil', tr: 'Pembe servis takımı', en: 'Pink place setting', p: 1800, stok: [6, 3], trD: 'Tek kişilik servis tabağı, kase ve fincan. Mat sırlı.', enD: 'Dinner plate, bowl and cup for one. Matte glaze.', ol: 'Ø 27 / 16 / 8 cm', yeni: true },
  { id: 'dokulu', tur: 'vazo', renk: 'kil', tr: 'Çizgili vazo', en: 'Ribbed vase', p: 1350, stok: [4, 2], trD: 'Çizgilerini tek tek elle çekiyoruz. Su sızdırmaz.', enD: 'We cut the lines by hand, one by one. Watertight.', ol: '24 cm' },
  { id: 'mavi', tur: 'tabak', renk: 'mavi', tr: 'Mavi servis tabağı', en: 'Blue dinner plate', p: 650, stok: [18, 7], trD: 'Kobalt mavisi, parlak sırlı servis tabağı.', enD: 'Dinner plate with a glossy cobalt blue glaze.', ol: 'Ø 26 cm' },
  { id: 'yaprak', tur: 'tabak', renk: 'yesil', tr: 'Yaprak desenli kase', en: 'Leaf-pattern bowl', p: 800, stok: [1, 0], trD: 'Tek kişilik salata ya da meyve kasesi. Yeşil sırlı.', enD: 'A bowl for one, for salad or fruit. Green glaze.', ol: 'Ø 15 cm' },
  { id: 'tepsi', tur: 'bardak', renk: 'kil', tr: 'İki kişilik kahve seti', en: 'Coffee set for two', p: 1600, stok: [5, 4], trD: 'İki fincan, sütlük ve hardal rengi tepsi.', enD: 'Two cups, a milk jug and a mustard tray.', ol: ['4 parça', '4 pieces'], yeni: true },
  { id: 'kapsul', tur: 'vazo', renk: 'beyaz', tr: 'Beyaz silindir vazo', en: 'White cylinder vase', p: 950, stok: [9, 5], trD: 'Üst yarısı sırlı, alt yarısı doğal seramik.', enD: 'Glazed top half, natural clay bottom half.', ol: '22 cm' },
  { id: 'surahi', tur: 'bardak', renk: 'kil', tr: 'Kulplu sürahi', en: 'Jug with handle', p: 1100, stok: [3, 2], trD: 'Su, limonata ve ayran için 1,2 litrelik sürahi.', enD: 'A 1.2 litre jug for water or lemonade.', ol: '1,2 L' },
  { id: 'renkli', tur: 'tabak', renk: 'mavi', tr: 'Karışık kase ve tabak seti', en: 'Mixed bowl and plate set', p: 2900, stok: [2, 1], trD: '8 parça, 8 farklı renk. Renk dağılımı setten sete değişebilir.', enD: '8 pieces in 8 colours. The mix may vary between sets.', ol: ['8 parça', '8 pieces'] },
  { id: 'amfora', tur: 'vazo', renk: 'beyaz', tr: 'Amfora vazo', en: 'Amphora vase', p: 1250, stok: [7, 3], trD: 'Balkonda, bahçede de durur. Güneşte solmaz.', enD: 'Fine on a balcony or in the garden. It won’t fade in the sun.', ol: '30 cm' },
  { id: 'sade', tur: 'tabak', renk: 'beyaz', tr: 'Beyaz kase ve tabak', en: 'White bowl and plate', p: 850, stok: [14, 9], trD: 'Günlük kullanım için. Mikrodalgaya girer.', enD: 'For everyday use. Microwave safe.', ol: 'Ø 22 / 14 cm' },
  { id: 'mini', tur: 'vazo', renk: 'kil', tr: 'Mini vazo', en: 'Mini vase', p: 450, stok: [22, 11], trD: 'Tek dal çiçek için küçük vazo.', enD: 'A small vase for a single stem.', ol: '9 cm' },
  { id: 'mermer', tur: 'tabak', renk: 'beyaz', tr: 'Mermer desenli kase', en: 'Marbled bowl', p: 600, stok: [11, 6], trD: 'İki renk kili karıştırarak yapıyoruz, o yüzden deseni hiçbirinde aynı çıkmıyor.', enD: 'We mix two colours of clay, so the pattern never comes out the same.', ol: 'Ø 13 cm' }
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
    <p class="rf-duyuru">${L(`${money(ESIK)} üzeri kargo ücretsiz. Yolda kırılırsa fotoğrafını atın, yenisini gönderelim.`, `Free delivery over ${money(ESIK)}. If something breaks on the way, send us a photo and we’ll send a new one.`)}</p>
    <header class="rf-ust"><a href="#rf-giris" data-go="rf-giris" class="rf-logo">raf</a>${menu([...TUR.map(([id, tr, en]) => btn('turGit', id, L(tr, en))), go('rf-atolye', L('Atölyemiz', 'Our workshop'))], go('rf-urunler', L('Tüm ürünleri gör', 'Shop all products'), 'rf-dugme'), L('2 iş gününde kargoda', 'Ships within 2 working days'))}${part('sepetDugme')}${menuBtn()}</header>
    <main>
    <section class="rf-giris" id="rf-giris"><h1>${words(L('El yapımı seramikler', 'Handmade ceramics'))}</h1><div class="rf-kapak"><div data-kay=".07">${img('perakende/sofra', L('Pembe ve yeşil seramik sofra takımı', 'Pink and green ceramic tableware'), 'dolu', true)}</div></div>
      <div class="rf-baslik"><p>${L('Tabak, kase, fincan, vazo. Hepsini Kütahya’daki atölyemizde yapıyoruz, 2 iş gününde kargoya veriyoruz.', 'Plates, bowls, cups and vases. We make them all in our workshop in Kütahya and ship within 2 working days.')}</p>${go('rf-urunler', L('Tüm ürünleri gör', 'Shop all products'), 'rf-dugme')}</div>
      ${btn('ac', 'pembe', `<i></i><span>${L('Pembe servis takımı', 'Pink place setting')}<b>${money(1800)}</b></span>`, 'rf-nokta')}</section>

    <section class="rf-turler" aria-label="${L('Kategoriler', 'Categories')}">${[['tabak', 'perakende/beyaz'], ['bardak', 'perakende/raf'], ['vazo', 'perakende/seramik']].map(([id, f], i) => { const t = TUR.find(x => x[0] === id); return `<button type="button" data-act="turGit" data-arg="${id}" data-gel="perde" style="--i:${i}"><span>${img(f)}<b>${L(t[1], t[2])}${icon('ok')}</b></span></button>`; }).join('')}</section>

    <section class="rf-kap" id="rf-urunler"><h2 data-gel>${L('Tüm ürünler', 'All products')}</h2>${part('filtre')}${part('liste')}</section>

    <section class="rf-atolye" id="rf-atolye"><div class="rf-video">${loop('perakende/cark', 'dolu')}<h2 data-gel>${L('Kütahya’daki atölyemiz', 'Our workshop in Kütahya')}</h2></div>
      <ol class="rf-kap">${[[L('1. gün', 'Day 1'), L('Şekillendirme', 'Shaping'), 'cark'], [L('3. gün', 'Day 3'), L('Rötuş', 'Finishing'), 'oyma'], [L('9. gün', 'Day 9'), L('Fırın ve sırlama', 'Firing and glazing'), 'atolye']].map(([g, a, v], i) => `<li data-gel style="--i:${i}"><figure>${loop(`perakende/${v}`)}</figure><b>${g}</b><h3>${a}</h3><p>${[L('Çamuru çarkta elle çekiyoruz.', 'We throw the clay by hand on the wheel.'), L('Kuruyunca kenarını ve altını elle düzeltiyoruz.', 'Once it’s dry we tidy the rim and the base by hand.'), L('Sırlayıp 1.200 derecede pişiriyoruz. On parçadan biri fırında çatlıyor, onları satmıyoruz.', 'We glaze it and fire it at 1,200 degrees. About one in ten cracks in the kiln, and we don’t sell those.')][i]}</p></li>`).join('')}</ol></section>

    <section class="rf-sofra"><figure><div data-kay=".06">${img('perakende/mum', L('Mum ışığında toprak sofra takımı', 'Earthenware by candlelight'))}</div>${btn('ac', 'yaprak', '<i></i>', 'rf-nokta n1', `aria-label="${L('Yaprak desenli kase', 'Leaf-pattern bowl')}"`)}${btn('ac', 'surahi', '<i></i>', 'rf-nokta n2', `aria-label="${L('Kulplu sürahi', 'Jug with handle')}"`)}</figure><div data-gel><h2>${L('Üçünü alana %10 indirim', '10% off when you buy all three')}</h2><p>${L('Sepete atınca indirim kendiliğinden düşüyor. Üçü de bulaşık makinesine giriyor.', 'The discount comes off in your basket. All three can go in the dishwasher.')}</p><ul>${TAKIM.map(id => `<li>${btn('ac', id, `${pf(ur(id))}<span>${uAd(ur(id))}</span><b>${money(ur(id).p)}</b>`)}</li>`).join('')}</ul>${btn('takim', '', L('Üçünü sepete ekle', 'Add all three'), 'rf-dugme')}</div></section>
    </main>
    <footer class="rf-alt"><div class="rf-kap"><p class="rf-dev">raf</p><ul><li>${L('Mağazalarımız: Karaköy, Alaçatı', 'Our stores: Karaköy, Alaçatı')}</li><li>${L('14 gün içinde ücretsiz iade', 'Free returns within 14 days')}</li><li>${L('Kargoda kırılanın yerine yenisini gönderiyoruz', 'If it breaks on the way, we send a new one')}</li><li>@rafseramik</li></ul></div></footer>`,

  parts: {
    sepetDugme: s => btn('sepetAc', '', `${L('Sepet', 'Basket')} <b>${say(s)}</b>`, 'rf-sepet'),
    filtre: s => `<div class="rf-filtre"><div role="group" aria-label="${L('Tür', 'Type')}">${[['', L('Hepsi', 'All')], ...TUR.map(([id, tr, en]) => [id, L(tr, en)])].map(([id, n]) => btn('tur', id, n, '', `aria-pressed="${s.tur === id}"`)).join('')}</div>
      <div class="rf-renkler" role="group" aria-label="${L('Renk', 'Colour')}">${Object.entries(RENK).map(([id, [tr, en, c]]) => btn('renk', id, `<i style="background:${c}"></i>`, '', `aria-label="${L(tr, en)}" title="${L(tr, en)}" aria-pressed="${s.renk === id}"`)).join('')}</div>
      <label><span class="gizli">${L('Sırala', 'Sort')}</span><select data-bind="sirala">${[['one', L('Öne çıkanlar', 'Featured')], ['ucuz', L('Önce düşük fiyat', 'Price, low to high')], ['pahali', L('Önce yüksek fiyat', 'Price, high to low')]].map(([v, n]) => `<option value="${v}" ${s.sira === v ? 'selected' : ''}>${n}</option>`).join('')}</select></label></div>`,
    liste: s => {
      const l = URUN.filter(u => (!s.tur || u.tur === s.tur) && (!s.renk || u.renk === s.renk));
      if (s.sira !== 'one') l.sort((a, b) => (a.p - b.p) * (s.sira === 'ucuz' ? 1 : -1));
      return l.length ? `<ul class="rf-liste ${!s.tur && !s.renk && s.sira === 'one' ? 'kurgulu' : ''}">${l.map((u, i) => { const k = kalan(s, u.id); return `<li data-gel style="--i:${i % 4}">${btn('ac', u.id, `<figure>${pf(u)}${!k ? `<em>${L('Tükendi', 'Sold out')}</em>` : k < 3 ? `<em>${L(`Son ${k} ürün`, `Only ${k} left`)}</em>` : u.yeni ? `<em>${L('Yeni', 'New')}</em>` : ''}</figure><span><strong>${uAd(u)}</strong><b>${money(u.p)}</b></span>`)}${btn('ekle', u.id, L('Sepete ekle', 'Add to basket'), 'rf-hizli', `aria-label="${uAd(u)}: ${L('sepete ekle', 'add to basket')}" ${sepette(s, u.id) >= k ? 'disabled' : ''}`)}</li>`; }).join('')}</ul>` : `<p class="bos">${L('Buna uyan bir ürünümüz yok.', 'We don’t have anything like that.')} ${btn('temizle', '', L('Filtreleri temizle', 'Clear filters'), 'rf-alti')}</p>`;
    }
  },

  layers: {
    urun: (s, k) => {
      const u = ur(k.id), n = kalan(s, u.id);
      return { type: 'pencere', label: uAd(u), html: `<div class="rf-detay"><figure>${pf(u)}</figure><div><p class="rf-tur">${L(...TUR.find(t => t[0] === u.tur).slice(1))}</p><h2>${uAd(u)}</h2><p class="rf-fiyat">${money(u.p)}</p><p>${L(u.trD, u.enD)}</p>
        <dl><div><dt>${L('Ölçü', 'Size')}</dt><dd>${isim(u.ol)}</dd></div><div><dt>${L('Renk', 'Colour')}</dt><dd>${L(...RENK[u.renk])}</dd></div><div><dt>${L('Bakım', 'Care')}</dt><dd>${L('Bulaşık makinesine girer', 'Dishwasher safe')}</dd></div><div><dt>${L('Karaköy mağaza', 'Karaköy store')}</dt><dd>${s.stok[u.id][1] ? L(`${s.stok[u.id][1]} adet var`, `${s.stok[u.id][1]} available`) : L('Şu an yok', 'Not available')}</dd></div></dl>
        ${btn('ekle', u.id, n ? sepette(s, u.id) >= n ? L('Kalanların hepsi sepetinizde', 'You have the last ones in your basket') : L('Sepete ekle', 'Add to basket') : L('Tükendi', 'Sold out'), 'rf-dugme genis', sepette(s, u.id) >= n ? 'disabled' : '')}
        <h3>${L('Bunlar da hoşunuza gidebilir', 'You may also like')}</h3><div class="rf-yan">${URUN.filter(x => x.id !== u.id && x.renk === u.renk).slice(0, 3).map(x => btn('ac', x.id, `${pf(x)}<small>${uAd(x)}</small>`)).join('')}</div></div></div>` };
    },
    sepet: s => { const ind = indirim(s), t = ara(s) - ind, kargo = t >= ESIK ? 0 : KARGO; return { type: 'cekmece', label: L('Sepet', 'Basket'), html: `<h2>${L('Sepetim', 'My basket')}</h2>${say(s) ? `
      <p class="rf-esik">${kargo ? L(`Ücretsiz kargoya ${money(ESIK - t)} kaldı.`, `${money(ESIK - t)} to go for free delivery.`) : L('Kargo ücretsiz.', 'Delivery is free.')}<i><b style="width:${Math.min(100, t / ESIK * 100)}%"></b></i></p>
      <ul class="rf-satir">${Object.entries(s.sepet).map(([id, n]) => `<li>${pf(ur(id))}<div><b>${uAd(ur(id))}</b><span class="adet">${btn('azalt', id, '−', '', `aria-label="${uAd(ur(id))}: ${L('azalt', 'fewer')}"`)}<output>${n}</output>${btn('ekle', id, '+', '', `aria-label="${uAd(ur(id))}: ${L('artır', 'more')}" ${n >= kalan(s, id) ? 'disabled' : ''}`)}</span></div><strong>${money(ur(id).p * n)}</strong></li>`).join('')}</ul>
      <dl class="rf-toplam"><div><dt>${L('Ara toplam', 'Subtotal')}</dt><dd>${money(t + ind)}</dd></div>${ind ? `<div><dt>${L('Üçlü set indirimi', 'Set discount')}</dt><dd>−${money(ind)}</dd></div>` : ''}<div><dt>${L('Kargo', 'Delivery')}</dt><dd>${kargo ? money(kargo) : L('Ücretsiz', 'Free')}</dd></div><div><dt>${L('Toplam', 'Total')}</dt><dd>${money(t + kargo)}</dd></div></dl>${btn('ode', '', L('Ödemeye geç', 'Check out'), 'rf-dugme genis')}<p class="rf-demo">${L('Örnek sitedir, ödeme alınmaz.', 'Sample site. No payment is taken.')}</p>`
      : `<p class="bos">${L('Sepetiniz boş.', 'Your basket is empty.')}</p>${go('rf-urunler', L('Alışverişe başla', 'Start shopping'), 'rf-dugme genis')}`}` }; },
    tamam: (s, k) => ({ type: 'cekmece', label: L('Sipariş alındı', 'Order placed'), html: `<div class="rf-tamam">${loop('perakende/oyma', 'dolu')}<div><h2>${L('Siparişiniz alındı', 'Thank you for your order')}</h2><p>${L(`Sipariş numaranız ${k.no}. Kırılmasın diye çift kutuluyoruz, 2 iş günü içinde kargoda olur. Takip numarası mesajla gelecek.`, `Your order number is ${k.no}. We double-box everything so it arrives in one piece, and ship within 2 working days. We’ll text you the tracking number.`)}</p>${btn('close', '', L('Alışverişe devam et', 'Continue shopping'), 'rf-dugme')}</div></div>` })
  },

  act: {
    turGit(s, id) { s.tur = id; s.renk = ''; setTimeout(() => document.getElementById('rf-urunler').scrollIntoView(), 0); },
    tur(s, id) { s.tur = id; }, renk(s, id) { s.renk = s.renk === id ? '' : id; }, sirala(s, v) { s.sira = v; }, temizle(s) { s.tur = s.renk = ''; },
    ac(s, id) { s.layer = { name: 'urun', id }; }, sepetAc(s) { s.layer = { name: 'sepet' }; },
    ekle(s, id) {
      if (sepette(s, id) >= kalan(s, id)) return;
      s.sepet[id] = sepette(s, id) + 1;
      if (s.layer?.name === 'urun') s.layer = { name: 'sepet' };
      else if (!s.layer) return { toast: `${uAd(ur(id))} ${L('sepete eklendi', 'added to your basket')}` };
    },
    azalt(s, id) { if (!--s.sepet[id]) delete s.sepet[id]; },
    takim(s) { TAKIM.forEach(id => { if (sepette(s, id) < kalan(s, id)) s.sepet[id] = sepette(s, id) + 1; }); s.layer = { name: 'sepet' }; },
    ode(s) {
      const t = ara(s) - indirim(s), tutar = t + (t >= ESIK ? 0 : KARGO);
      Object.entries(s.sepet).forEach(([id, n]) => { const d = Math.min(n, s.stok[id][0]); s.stok[id][0] -= d; s.stok[id][1] -= n - d; });
      s.siparis.unshift({ no: s.no, ad: ['Zeynep A.', 'Emma W.'], kanal: 'site', urun: { ...s.sepet }, tutar, adim: 0, yeni: true });
      s.ciro += tutar; s.adetler++; s.sepet = {}; s.layer = { name: 'tamam', no: s.no++ };
      return { toast: L('Siparişiniz alındı', 'Your order is confirmed'), panel: true };
    },
    kasa(s, id) { s.stok[id][1]--; s.siparis.unshift({ no: s.no++, ad: ['Karaköy mağaza', 'Karaköy store'], kanal: 'kasa', urun: { [id]: 1 }, tutar: ur(id).p, adim: 3, yeni: true }); s.ciro += ur(id).p; s.adetler++; return { toast: L(`Satış kaydedildi. Toplam stok: ${kalan(s, id)}`, `Sale recorded. Total stock: ${kalan(s, id)}`) }; },
    uret(s, id) { s.stok[id][0] += 6; return { toast: L(`${uAd(ur(id))}: depoya 6 adet eklendi`, `${uAd(ur(id))}: 6 added to the warehouse`) }; },
    sevk(s, no) { const o = s.siparis.find(x => x.no === +no); o.adim++; o.yeni = false; }
  },

  panel: {
    name: ['Sipariş ve stok', 'Orders and stock'], hint: ['Kargo bugün 17.00’de geliyor.', 'The courier comes at 17:00 today.'],
    tabs: [['siparis', ['Siparişler', 'Orders'], s => s.siparis.filter(o => o.adim < 2).length], ['stok', ['Stok', 'Stock'], s => URUN.filter(u => kalan(s, u.id) < 4).length], ['rapor', ['Satış', 'Sales']]],
    view: {
      siparis: s => `<div class="p-bas"><div><h1>${L('Siparişler', 'Orders')}</h1><p>${L(`${s.siparis.filter(o => o.adim < 2).length} sipariş kargoya hazırlanacak`, `${s.siparis.filter(o => o.adim < 2).length} ${s.siparis.filter(o => o.adim < 2).length === 1 ? 'order' : 'orders'} to ship`)}</p></div></div><div class="kutu"><ul class="liste">${s.siparis.map(o => `<li class="${o.yeni ? 'yeni-kart' : ''}">${pf(ur(Object.keys(o.urun)[0]))}<div><b>#${o.no} · ${isim(o.ad)}</b><small>${Object.entries(o.urun).map(([id, n]) => `${n} ${uAd(ur(id))}`).join(', ')}</small></div><span class="rf-kanal">${o.kanal === 'site' ? L('İnternet', 'Online') : L('Mağaza', 'Store')}</span><b>${money(o.tutar)}</b>${o.adim < 2 ? btn('sevk', o.no, o.adim ? L('Kargoya ver', 'Ship') : L('Hazırla', 'Pack'), `p-dugme ${o.adim ? '' : 'ana'}`) : tag(o.adim === 3 ? L('Teslim edildi', 'Collected') : L('Kargoda', 'Shipped'), 'iyi')}</li>`).join('')}</ul></div>`,
      stok: s => `<div class="p-bas"><div><h1>${L('Stok', 'Stock')}</h1><p>${L('Site de mağaza da aynı stoktan satıyor.', 'The website and the store sell from the same stock.')}</p></div></div><div class="kutu tablo"><table><thead><tr><th>${L('Ürün', 'Product')}</th><th>${L('Depo', 'Warehouse')}</th><th>Karaköy</th><th>${L('Durum', 'Status')}</th><th></th></tr></thead><tbody>${URUN.map(u => { const k = kalan(s, u.id); return `<tr><td><span class="rf-pu">${pf(u)}${uAd(u)}</span></td><td>${s.stok[u.id][0]}</td><td>${s.stok[u.id][1]}</td><td>${!k ? tag(L('Tükendi', 'Sold out'), 'kotu') : k < 4 ? tag(L('Azaldı', 'Low'), 'dikkat') : tag(L('Yeterli', 'In stock'), 'iyi')}</td><td class="sag">${k < 4 ? btn('uret', u.id, L('6 adet ekle', 'Add 6'), 'p-dugme ana') : btn('kasa', u.id, L('Mağazada sat', 'Sell in store'), 'p-dugme', s.stok[u.id][1] ? '' : 'disabled')}</td></tr>`; }).join('')}</tbody></table></div>`,
      rapor: s => `<div class="p-bas"><div><h1>${L('Satış', 'Sales')}</h1><p>${L('Bugün ve son yedi gün', 'Today and the last seven days')}</p></div></div>${kpi([[L('Bugünkü ciro', 'Revenue today'), money(s.ciro)], [L('Sipariş', 'Orders'), num(s.adetler)], [L('Ortalama sepet', 'Average basket'), money(s.ciro / s.adetler)], [L('Yarım kalan sepet', 'Unfinished baskets'), '14', L('6’sı mesaj atınca geri döndü', '6 came back after a message')]])}<div class="p-izgara"><div class="s7">${bars(L('Günlük ciro', 'Revenue per day'), [-6, -5, -4, -3, -2, -1, 0].map((g, i) => [day(g, { weekday: 'short' }), [27400, 31900, 24800, 38600, 45200, 41700, s.ciro][i]]), money)}</div><div class="s5">${ranks(L('Nerede ne kadar satıldı?', 'Where did we sell?'), [[L('Web sitesi', 'Website'), 118000], [L('Karaköy mağaza', 'Karaköy store'), 76000], [L('Alaçatı mağaza', 'Alaçatı store'), 47000]], money)}</div></div>`
    }
  },
  film: {
    title: ['Raf kahve seti reklamı', 'Raf coffee set ad'], text: ['Kahve seti çıkınca Instagram’da yayınlandı. Tıklayan ürünün sayfasına gidiyor.', 'Went out on Instagram when the coffee set launched. Tapping it opens the product page.'],
    muzik: 'Almost Bliss',
    ses: ['Kütahya’da küçük bir atölyemiz var. Tabakları, vazoları çarkta elle çekiyoruz, bir vazo dokuz günde çıkıyor. Şimdi de iki kişilik kahve seti yaptık. Karaköy’de, Alaçatı’da ve sitemizde.', 'We have a small workshop in Kütahya. We throw every plate and vase by hand, and one vase takes nine days. Now we’ve made a coffee set for two. Find it in our shops, or on our website.'],
    post: ['İki kişilik kahve seti çıktı ☕ İlk fırında kırk takım yaptık, bitince bir sonrakini bekleyeceğiz. Link profilde. #rafseramik', 'Our coffee set for two is out ☕ We made forty in the first firing. Once they’re gone, it’s the next batch. Link in bio. #rafseramik'],
    scenes: [{ text: ['Raf’ın Kütahya’daki atölyesi', 'Raf’s workshop in Kütahya'], shot: ['Çarkta şekil verme', 'Shaping on the wheel'] }, { text: ['Çarkta elle çekiliyor', 'Thrown by hand'], shot: ['Rötuş', 'Finishing'] }, { text: ['Bir vazo 9 günde çıkıyor', 'One vase takes 9 days'], shot: ['Vazo yüzeyi', 'Vase surface'] }, { text: ['Yeni bir şey yaptık', 'We made something new'], shot: ['Atölyede', 'In the workshop'] }, { text: ['İki kişilik kahve seti', 'A coffee set for two'], shot: ['Kahve seti', 'Coffee set'] }, { text: ['Mağazada ve sitede', 'In store and online'], small: ['2.000 TL üzeri kargo ücretsiz', 'Free delivery over €40'], cta: ['Sete bak', 'See the set'], shot: ['Alışveriş ekranı', 'Shop screen'] }]
  }
});
