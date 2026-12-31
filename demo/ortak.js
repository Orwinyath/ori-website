// Sektör demolarının ortak altyapısı.
// Her demo sayfası: ORI.basla({ ... }) çağırır. site() bir kez çizilir; içindeki
// data-part="ad" bölümleri parts.ad(s) ile, yalnızca içerikleri değiştiğinde yenilenir.
// Böylece videolar ve kaydırma konumu, sepete ürün eklerken sıfırlanmaz.

const ORI = (() => {
  const { L } = ORI_DIL; // diller ve sözlükler: ../dil.js
  let cfg, s, view = 'site', toastTimer, shown, still = false;
  // Sayfa kendi içinde, bir telefon ya da bilgisayar çerçevesinde açılmışsa (bkz. "Telefon ve bilgisayar görünümü")
  const inner = new URLSearchParams(location.search).has('inner') && parent !== window;
  if (inner) document.documentElement.classList.add('ic');
  const cache = new Map();
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const saveData = !!navigator.connection?.saveData;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  // ---------- Hitap, para, tarih ----------
  const hitap = (siz, sen, en) => L(cfg.sen ? sen : siz, en); // cfg.sen: müşterisine “sen” diyen markalar
  const locale = () => ORI_DIL.yerel;
  // Fiyatlar TL yazılır; öteki dillerde örnek avro tutarı gösterilir (gerçek kur değildir).
  // Arapçada tutar, iki yönlü metnin içinde dağılmasın diye kendi yönünde yalıtılır (\u2066…\u2069)
  const money = tl => {
    const { kod } = ORI_DIL, n = Math.round(kod === 'tr' ? tl : tl / 50).toLocaleString(locale());
    return { tr: `₺${n}`, ru: `${n}\u00a0€`, ar: `\u2066€${n}\u2069` }[kod] || `€${n}`;
  };
  const num = n => n.toLocaleString(locale());
  const day = (offset, opts = { day: 'numeric', month: 'short' }) => {
    const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + offset);
    const t = d.toLocaleDateString(locale(), opts);
    return ORI_DIL.sagdan && opts.weekday === 'short' ? t.replace(/^ال/, '') : t; // Arapçada kısa gün adı yok, başındaki ek düşer
  };
  const month = offset => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth() + offset, 1, 12).toLocaleDateString(locale(), { month: 'short' }); };
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // Saatler 09.30 diye tutulur, Türkçe dışında 09:30 yazılır; "10.00–12.00" satır sonunda ikiye bölünmez
  const vakit = t => L(String(t), String(t).replaceAll('.', ':')).replace('–', '\u2060–\u2060');
  const isim = x => (Array.isArray(x) ? L(...x) : esc(ORI_DIL.ad(x))); // iki dilli ya da düz ad
  // Listedeki kişi ve yer adları sayfanın diline göre yazılır: adlar(USTALAR, 'ad', 'semt')
  const adlar = (liste, ...alanlar) => { liste.forEach(x => alanlar.forEach(a => { const asil = x[a]; Object.defineProperty(x, a, { enumerable: true, get: () => ORI_DIL.ad(asil) }); })); return liste; };
  const virgul = () => (ORI_DIL.sagdan ? '،' : ',');
  const virgullu = liste => liste.join(`${virgul()} `); // "süt, yumurta, susam"

  // ---------- Parça üreticileri ----------
  const media = name => `../gorseller/${name}`;
  const img = (name, alt = '', cls = '', eager) =>
    `<img class="${cls}" src="${media(name)}.webp" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  const loop = (name, cls = '', eager) =>
    `<video class="${cls}" data-loop src="${media(name)}.mp4" poster="${media(name)}-ilk.webp" muted loop playsinline preload="${eager ? 'metadata' : 'none'}" aria-hidden="true" tabindex="-1"></video>`;
  const btn = (act, arg, label, cls = '', attrs = '') =>
    `<button type="button" class="${cls}" data-act="${act}" data-arg="${arg}" ${attrs}>${label}</button>`;
  const go = (id, label, cls = '') => `<a href="#${id}" class="${cls}" data-go="${id}">${label}</a>`;
  // Marka sitesinin üst menüsü. Dar ekranda aynı bağlantılar ☰ düğmesiyle açılan katmanda durur.
  // links: go()/btn() çıktıları, main: menünün altındaki asıl düğme, note: telefon ve çalışma saati gibi kısa bilgi
  let siteMenu;
  const menu = (links, main, note) => { siteMenu = { links, main, note }; return `<nav class="m-nav" aria-label="${esc(cfg.brand)}">${links.join('')}</nav>`; };
  const menuBtn = () => btn('menu', '', icon('menu'), 'm-dugme', `aria-label="${L('Menü', 'Menu')}" aria-haspopup="dialog"`);
  const menuLayer = () => ({ type: 'cekmece m-katman', label: L('Menü', 'Menu'), html: `<p class="m-ad">${cfg.brand}</p><nav>${siteMenu.links.join('')}</nav>${siteMenu.main}<p class="m-not">${siteMenu.note}</p>` });
  const part = (name, tag = 'div', cls = '', attrs = '') => `<${tag} class="${cls}" data-part="${name}" ${attrs}></${tag}>`;
  // Yön gösteren simgeler sağdan sola dilde ters çevrilir (bkz. .yonlu, dil.css)
  const YONLU = ['ok', 'geri', 'gonder'];
  const icon = (name, cls = '') => `<svg class="ik ${YONLU.includes(name) ? 'yonlu ' : ''}${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[name]}"/></svg>`;
  // Kelimeler sırayla belirir, metindeki \n satır başı olur. Arapça cümlede yan yana duran Latin harfli kelimeler
  // ("Kor Burger") tek parça kalır, yoksa sıraları ters döner
  const ARA = /(?<![\p{Script=Latin}\d.,&’-]) | (?![\p{Script=Latin}\d&-])/u;
  const words = text => { let i = 0; return text.split('\n').map(satir => satir.split(ORI_DIL.sagdan ? ARA : ' ').map(w => `<span class="kel"><span style="--i:${i++}">${w}</span></span>`).join(' ')).join(' <br>'); };

  const ICONS = {
    ekran: 'M3.5 5h17v11.5h-17zM9 20h6M12 16.5V20', telefon: 'M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2', buyut: 'M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7',
    menu: 'M4 7h16M4 12h16M4 17h16', liste: 'M6 3.5h12v17H6zM9 8h6M9 12h6M9 16h4', sepet: 'M5 8h14l-1.2 12H6.2zM9 8V6a3 3 0 0 1 6 0v2', kapat: 'M6 6l12 12M18 6L6 18', ok: 'M5 12h14M13 6l6 6-6 6', geri: 'M19 12H5M11 6l-6 6 6 6',
    sesli: 'M5 9.5v5h3.5L13 18V6L8.5 9.5zM16 9.2a4 4 0 0 1 0 5.6M18.5 6.8a7.5 7.5 0 0 1 0 10.4', onay: 'M5 12.5l4.5 4.5L19 7.5', saat: 'M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18', konum: 'M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5',
    oynat: 'M8 5.5v13l10.5-6.5z', dur: 'M8.5 6v12M15.5 6v12', kisi: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20.5c.8-4 3.7-6 7.5-6s6.7 2 7.5 6',
    kalp: 'M12 20S4 15 4 9.3A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.3C20 15 12 20 12 20z', tel: 'M6 3.5h3l1.5 4.5-2 1.5a12 12 0 0 0 6 6l1.5-2 4.5 1.5v3c0 1-.8 2-2 2C10.8 20 4 13.2 4 5.5c0-1.2 1-2 2-2z',
    wa: 'M12 3.5a8.5 8.5 0 0 0-7.4 12.7L3.5 20.5l4.4-1.1A8.5 8.5 0 1 0 12 3.5zM9.3 8.2c-.7.3-1 .9-.9 1.6.4 2.7 3.1 5.4 5.8 5.8.7.1 1.3-.2 1.6-.9l-1.9-1.5-1 .7a6 6 0 0 1-2.8-2.8l.7-1z',
    yol: 'M12 3l9 9-9 9-9-9zM9.2 14.6v-3h5M12.2 9.4l2.2 2.2-2.2 2.2', takvim: 'M4 6h16v14H4zM4 10.5h16M8.5 3.5V8M15.5 3.5V8', gonder: 'M20.5 3.5L3.5 10.2l6.8 3.5 3.5 6.8zM10.3 13.7l4.2-4.2',
    ara: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5', yildiz: 'M12 4l2.4 5.2 5.6.6-4.2 3.8 1.2 5.6L12 16.3 7 19.2l1.2-5.6L4 9.8l5.6-.6z', ses: 'M5 9.5v5h3.5L13 18V6L8.5 9.5zM16 9l5 6M21 9l-5 6'
  };

  // ---------- İşletmeye ulaşma ----------
  // Telefon, adres ve saatler cfg.yer içinde bir kez yazılır; üst şerit, iletişim bölümü, alt bilgi ve panel oradan okur.
  // cfg.yer = { tel, adres: [tr, en], harita, saat: { 1: ['08.30', '18.30'], ... } }   0 pazar; yazılmayan gün kapalı, 'hep' ise gece gündüz açık
  // Saatleri panelden değişen işletmede saat bir işlevdir: s => aynı biçimde saatler. İçindeki ozel: { '2026-12-31': ['11.00', '20.00'], '2027-01-01': null }
  // o tarihte haftalık saatin yerine geçer, null o gün kapalı demektir.
  const GUNLER = [['pazar', 'Sunday'], ['pazartesi', 'Monday'], ['salı', 'Tuesday'], ['çarşamba', 'Wednesday'], ['perşembe', 'Thursday'], ['cuma', 'Friday'], ['cumartesi', 'Saturday']];
  const dakika = t => { const [h, m] = t.split('.'); return h * 60 + +m; };
  // İşletme Türkiye'de: ziyaretçinin saati ne olursa olsun İstanbul saatine bakılır
  function istanbul() {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Istanbul', weekday: 'long', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value]));
    return { gun: GUNLER.findIndex(g => g[1] === p.weekday), dk: p.hour * 60 + +p.minute, saat: `${p.hour}.${p.minute}`, tarih: `${p.year}-${p.month}-${p.day}` };
  }
  const calisma = () => (typeof cfg.yer.saat === 'function' ? cfg.yer.saat(s) : cfg.yer.saat);
  const gunSonra = (tarih, n) => new Date(Date.parse(tarih) + n * 864e5).toISOString().slice(0, 10);
  const tarihYaz = (tarih, opts = { day: 'numeric', month: 'long' }) => new Date(`${tarih}T12:00`).toLocaleDateString(locale(), opts);
  // Saatin okunuşuna göre ek: 18.30’a, 20.00’ye, 08.30’da, 15.00’te
  const EKLER = { 1: 'e de', 2: 'ye de', 3: 'e te', 4: 'e te', 5: 'e te', 6: 'ya da', 7: 'ye de', 8: 'e de', 9: 'a da', 10: 'a da', 20: 'ye de', 30: 'a da', 40: 'a ta', 50: 'ye de' };
  const saatEk = (t, n) => { const [h, m] = t.split('.').map(Number), x = m || h; return `${t}’${(EKLER[x % 10 || x] || 'a da').split(' ')[n]}`; };
  function acikMi(saat = calisma()) {
    const z = istanbul();
    if (saat === 'hep') return { acik: true, kisa: L('Şu an açığız', 'We’re open'), ne: L('gece gündüz buradayız', 'day and night') };
    const aralik = g => {
      const t = gunSonra(z.tarih, g), a = saat.ozel && t in saat.ozel ? saat.ozel[t] : saat[(z.gun + g + 7) % 7];
      if (!a) return null;
      const bas = g * 1440 + dakika(a[0]), son = g * 1440 + dakika(a[1]);
      return { a, bas, son: son > bas ? son : son + 1440 };
    };
    const simdi = [-1, 0].map(aralik).find(x => x && x.bas <= z.dk && z.dk < x.son);
    if (simdi) return { acik: true, kisa: L('Şu an açığız', 'We’re open'), ne: L(`${saatEk(simdi.a[1], 0)} kadar buradayız`, `until ${vakit(simdi.a[1])}`) };
    const g = Array.from({ length: 60 }, (_, n) => n).find(n => aralik(n)?.bas > z.dk);
    if (g === undefined) return { acik: false, kisa: L('Şu an kapalıyız', 'We’re closed'), ne: L('açılış gününü buraya yazacağız', 'we’ll post the reopening date here') };
    const t = aralik(g).a[0], ad = g < 7 ? GUNLER[(z.gun + g) % 7] : Array(2).fill(tarihYaz(gunSonra(z.tarih, g)));
    return { acik: false, kisa: L('Şu an kapalıyız', 'We’re closed'), ne: L(`${['bugün', 'yarın'][g] || ad[0]} ${saatEk(t, 1)} açıyoruz`, `open ${['today', 'tomorrow'][g] || ad[1]} at ${vakit(t)}`) };
  }
  const acikYazi = d => `<i class="${d.acik ? 'acik' : ''}"></i><span><b>${d.kisa}${virgul()}</b> ${d.ne}</span>`;
  const buyuk = t => t[0].toLocaleUpperCase('tr') + t.slice(1);
  const yer = {
    ara: (cls = '', label) => `<a class="${cls}" href="tel:+9${cfg.yer.tel.replace(/\D/g, '')}">${icon('tel')}<span>${label || `<bdi dir="ltr">${cfg.yer.tel}</bdi>`}</span></a>`,
    yaz: (cls = '', label, konu = '') => btn('yaz', konu, `${icon('wa')}<span>${label || hitap('WhatsApp’tan yazın', 'WhatsApp’tan yaz', 'Message us on WhatsApp')}</span>`, cls),
    yol: (cls = '', label) => `<a class="${cls}" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(cfg.yer.harita)}" target="_blank" rel="noopener">${icon('yol')}<span>${label || L('Yol tarifi', 'Directions')}</span></a>`,
    acik: (cls = '') => part('acik', 'span', `y-acik ${cls}`),
    simdi: () => istanbul().saat, // '09.05' gibi, saat listeleriyle doğrudan karşılaştırılır
    durum: acikMi, // { acik, kisa, ne }: işletme şu an açık mı. Birden çok şubesi olan, şubenin saatlerini verir
    durumYaz: saat => `<span class="y-acik">${acikYazi(acikMi(saat))}</span>`,
    bugun: () => istanbul().tarih, // '2026-12-31'
    gunSonra, tarihYaz, GUNLER,
    // Üst şerit: adres, açık mı bilgisi ve isteğe bağlı bir bağlantı
    serit: (sag = '') => `<div class="y-serit"><div class="kap"><a class="y-adres" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(cfg.yer.harita)}" target="_blank" rel="noopener">${icon('konum')}<span>${L(...cfg.yer.adres)}</span></a>${yer.acik()}${sag}</div></div>`,
    // Aynı saatte açılıp kapanan ardışık günler tek satırda yazılır, bugünün satırı işaretlenir
    // gunlu: yedi gün aynıysa “Her gün” yerine “Pazartesi – Pazar” yazar
    saatler(saat = calisma(), gunlu = false) {
      const bugun = istanbul().gun;
      const satir = [1, 2, 3, 4, 5, 6, 0].reduce((l, g) => {
        const t = saat === 'hep' ? '00.00–24.00' : saat[g]?.join('–') || '', son = l.at(-1);
        if (son?.t === t) son.g.push(g); else l.push({ t, g: [g] });
        return l;
      }, []);
      const ad = (g, ikinci) => { const x = L(buyuk(GUNLER[g][0]), GUNLER[g][1]); return ikinci && ORI_DIL.kod === 'ru' ? x.toLowerCase() : x; }; // Rusçada gün adı yalnız satır başında büyük yazılır
      return `<dl class="y-saatler">${satir.map(({ t, g }) => `<div ${g.includes(bugun) ? 'aria-current="date"' : ''}><dt>${g.length === 7 && !gunlu ? L('Her gün', 'Every day') : `${ad(g[0])}${g.length > 1 ? `${g.length > 2 ? ' – ' : L(' ve ', ' and ')}${ad(g.at(-1), true)}` : ''}`}</dt><dd>${t ? vakit(t) : L('Kapalı', 'Closed')}</dd></div>`).join('')}</dl>`;
    },
    // Alt bilgi: yazi işletmenin kendi cümlesi, sutunlar [başlık, [bağlantılar]] listesi
    alt: (yazi, sutunlar, son = '') => `<footer class="y-alt"><div class="kap y-sutunlar"><div><p class="y-ad">${cfg.brand}</p><p>${yazi}</p></div>${sutunlar.map(([baslik, liste]) => `<div><h3>${baslik}</h3><ul>${liste.map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div><p class="y-son kap">© ${new Date().getFullYear()} ${cfg.brand}${son ? `. ${son}` : ''}</p></footer>`,
    geriara: () => part('geriara', 'div', 'y-geriara'),
    // Nasıl gelinir satırları: [levha harfi ya da simge adı, metin]
    yollar: liste => `<ul class="y-yollar">${liste.map(([i, metin]) => `<li><i>${ICONS[i] ? icon(i) : i}</i><span>${metin}</span></li>`).join('')}</ul>`,
    // İletişim bölümü: bir yanda adres, yol ve saatler, öbür yanda "biz sizi arayalım" formu.
    // dugme: yol tarifi ve WhatsApp düğmelerinin sınıfları, foto: araya giren fotoğraf (isteğe bağlı)
    bolum: ({ id, baslik, yazi, yollar, dugme: [ilk, ikinci] = ['', ''], form: [formBaslik, formYazi], foto = '', cls = '' }) => `<section class="y-iletisim ${cls}" id="${id}"><div class="kap">
      <div class="y-nerede"><h2 data-gel>${baslik}</h2><p>${yazi}</p>${yollar ? yer.yollar(yollar) : ''}${yer.saatler()}<div class="y-dugmeler">${yer.yol(ilk)}${yer.yaz(ikinci)}</div></div>${foto}
      <div class="y-arayin" id="${id}-form"><h2>${formBaslik}</h2><p>${formYazi}</p>${yer.geriara()}</div></div></section>`
  };

  // ---------- Mesajlar ----------
  // Sitedeki WhatsApp penceresi, "biz sizi arayalım" formu ve paneldeki Mesajlar sekmesi aynı listeyi kullanır: s.yazisma
  // Yazışma: { no, ad, m: [{ b: işletme mi, t, saat, oto }], form: [[başlık, değer]...], okundu, arandi, ben: siteden yazan }
  const balon = (m, benimki) => `<li class="${!!m.b === benimki ? 'giden' : 'gelen'}"><p>${isim(m.t)}</p><small>${m.oto ? L('Otomatik cevap · ', 'Automatic reply · ') : ''}${vakit(m.saat)}</small></li>`;
  const yaziKutusu = (act, label, hazir = '') => `<form class="y-kutu" data-submit="${act}"><input name="t" maxlength="300" autocomplete="off" value="${esc(hazir)}" placeholder="${label}" aria-label="${label}"><button aria-label="${L('Gönder', 'Send')}">${icon('gonder')}</button></form>`;
  const sohbet = s => {
    const y = s.yazisma.find(x => x.ben && x.m.length), d = acikMi(), m = cfg.mesaj;
    return { type: 'y-sohbet', label: 'WhatsApp', html: `<header><i>${cfg.brand[0]}</i><p><b>${cfg.brand}</b><small>${d.acik ? L('Genelde birkaç dakikada yazıyoruz', 'We usually reply within minutes') : virgullu([d.kisa, d.ne])}</small></p></header>
      <ul class="y-balonlar" role="log" data-dip="${y ? y.m.length : 0}"><li class="gelen"><p>${L(...m.merhaba)}</p></li>${y ? y.m.map(x => balon(x, false)).join('') : ''}</ul>
      ${y ? `<p class="y-bak">${hitap('Mesajınız panele düştü.', 'Mesajın panele düştü.', 'Your message is in the control panel.')} <a href="#panel" data-view="panel">${L('Panelde gör', 'Open the panel')}</a></p>` : `<div class="y-hizli">${m.sorular.map((q, i) => btn('yazHazir', i, L(...q))).join('')}</div>`}
      ${yaziKutusu('yazGonder', hitap('Mesaj yazın', 'Mesaj yaz', 'Type a message'), s.layer.konu)}<p class="y-not">${hitap('Örnek sitedir, yazdıklarınız kimseye gitmez.', 'Örnek sitedir, yazdıkların kimseye gitmez.', 'Sample site, nothing you type is sent to anyone.')}</p>` };
  };
  const mesajlar = s => {
    const a = s.yazisma.find(y => y.no === s.konu) || s.yazisma[0], m = cfg.mesaj;
    const son = y => (y.m.length ? isim(y.m.at(-1).t) : L('Aranmak istiyor', 'Wants a call back'));
    return `<div class="p-bas"><div><h1>${L('Mesajlar', 'Messages')}</h1><p>${L('WhatsApp’tan yazanlar ve numarasını bırakanlar', 'WhatsApp messages and callback requests')}</p></div></div>
      <div class="y-mesajlar"><ul class="y-kisiler">${s.yazisma.map(y => `<li>${btn('konus', y.no, `<i>${isim(y.ad)[0]}</i><span><b>${isim(y.ad)}</b><small>${son(y)}</small></span><em>${vakit(y.saat)}${y.okundu ? '' : '<u></u>'}</em>`, '', y === a ? 'aria-current="true"' : '')}</li>`).join('')}</ul>
      <section class="kutu y-konusma"><header><b>${isim(a.ad)}</b>${tag(a.form ? L('Siteden numara bıraktı', 'Left a number on the site') : 'WhatsApp', a.form ? 'dikkat' : 'iyi')}</header>
        ${a.form ? `<dl class="y-bilgi">${a.form.map(([k, v]) => `<div><dt>${isim(k)}</dt><dd><bdi>${isim(v)}</bdi></dd></div>`).join('')}</dl><div class="y-isler">${a.arandi ? tag(L(`Arandı, ${a.arandi}`, `Called at ${vakit(a.arandi)}`), 'iyi') : btn('arandi', a.no, L('Arandı olarak işaretle', 'Mark as called'), 'p-dugme ana')}${m.is ? (a.isacildi ? tag(L(...m.is.oldu), 'iyi') : btn('mesajIs', a.no, L(...m.is.ad), 'p-dugme')) : ''}</div>` : ''}
        ${a.m.length ? `<ul class="y-balonlar" data-dip="${a.no}-${a.m.length}">${a.m.map(x => balon(x, true)).join('')}</ul>` : ''}
        ${a.form ? '' : `<div class="y-hizli">${m.cevaplar.map((c, i) => btn('cevapHazir', i, L(...c))).join('')}</div>${yaziKutusu('cevap', L('Cevap yazın', 'Type a reply'))}`}</section></div>`;
  };
  const enUste = (s, y) => { s.yazisma = [y, ...s.yazisma.filter(x => x !== y)]; s.konu = y.no; };
  function mesajYaz(s, t) {
    const { saat } = istanbul();
    const y = s.yazisma.find(x => x.ben && !x.form) || { no: 'site', ben: true, ad: ['Yeni müşteri', 'New customer'], m: [] };
    y.m = [...y.m, { t, saat }]; y.saat = saat; y.okundu = false;
    enUste(s, y);
    // İlk mesaja kendiliğinden kısa bir cevap gider, gerisini işletme panelden yazar
    if (y.m.length === 1) setTimeout(() => {
      const simdi = s.yazisma.find(x => x.no === 'site');
      if (simdi?.m.length === 1) { simdi.m = [...simdi.m, { b: 1, oto: 1, saat, t: acikMi().acik ? [cfg.sen ? 'Mesajın geldi, birazdan yazıyoruz.' : 'Mesajınız geldi, birazdan yazıyoruz.', 'Got your message, we’ll write back shortly.'] : [`Şu an kapalıyız, açınca ilk iş ${cfg.sen ? 'sana' : 'size'} yazıyoruz.`, 'We’re closed right now. We’ll write back as soon as we open.'] }]; refresh(); }
    }, 1400);
    return { panel: 'mesaj' };
  }
  function cevapla(s, t) {
    const y = s.yazisma.find(x => x.no === s.konu) || s.yazisma[0], { saat } = istanbul();
    y.m = [...y.m, { b: 1, t, saat }]; y.saat = saat; y.okundu = true;
    if (y.ben) s.cevapVar = (s.cevapVar || 0) + 1;
    return { toast: L('Cevap gitti', 'Reply sent') };
  }
  const ortakIs = {
    yaz(s, konu) { s.cevapVar = 0; s.layer = { name: 'yaz', konu }; }, // konu yazı kutusuna hazır gelir
    yazHazir: (s, i) => mesajYaz(s, cfg.mesaj.sorular[i]),
    yazGonder(s, v, form) { const t = v.t.trim(); if (t) { s.layer.konu = ''; form.reset(); return mesajYaz(s, t); } },
    konus(s, no) { s.konu = no; s.yazisma.find(y => y.no === no).okundu = true; },
    cevapHazir: (s, i) => cevapla(s, cfg.mesaj.cevaplar[i]),
    cevap(s, v, form) { const t = v.t.trim(); if (t) { form.reset(); return cevapla(s, t); } },
    arandi(s, no) { const y = s.yazisma.find(x => x.no === no); y.arandi = istanbul().saat; y.okundu = true; },
    mesajIs(s, no) { const y = s.yazisma.find(x => x.no === no); y.isacildi = true; y.okundu = true; return cfg.mesaj.is.yap(s, y); },
    geriara(s, v) {
      const { saat } = istanbul(), deger = ([id, , ornek]) => v[id].trim().replace(/:$/, '') || ornek;
      const [ad, ...diger] = cfg.geriara.alan;
      enUste(s, { no: `form-${s.yazisma.length}`, ben: true, ad: deger(ad), m: [], form: diger.map(a => [a[4] || a[1], deger(a)]), saat, okundu: false });
      s.arasin = true;
      setTimeout(() => $('.y-geriara')?.scrollIntoView({ block: 'center' }), 50); // form kısalınca sayfa kaymasın
      return { toast: hitap('Numaranızı aldık', 'Numaranı aldık', 'We’ve got your number'), panel: 'mesaj' };
    },
    geriaraYeni(s) { s.arasin = false; },
    soruAc(s, i) { s.soru = s.soru === +i ? -1 : +i; }
  };

  // Yönetim paneli parçaları
  const kpi = list => `<dl class="kpi">${list.map(([k, v, note]) => `<div><dt>${k}</dt><dd>${v}</dd>${note ? `<small>${note}</small>` : ''}</div>`).join('')}</dl>`;
  const tag = (text, tone = '') => `<span class="durum ${tone}">${text}</span>`;
  const bars = (title, rows, format = num) => {
    const max = Math.max(...rows.map(r => r[1]), 1);
    const top = rows.findIndex(r => r[1] === max);
    return `<figure class="grafik"><figcaption>${title}</figcaption><div class="cubuklar" role="img" aria-label="${esc(title)}: ${esc(rows.map(r => `${r[0]} ${format(r[1])}`).join(', '))}">
      ${rows.map(([k, v], i) => `<div class="cubuk" data-ipucu="${esc(`${k}: ${format(v)}`)}"><i style="height:${Math.max(2, v / max * 100)}%">${i === top || i === rows.length - 1 ? `<b>${format(v)}</b>` : ''}</i><span>${k}</span></div>`).join('')}</div></figure>`;
  };
  const ranks = (title, rows, format = num) => {
    const max = Math.max(...rows.map(r => r[1]), 1);
    return `<figure class="grafik"><figcaption>${title}</figcaption><ul class="siralama">${rows.map(([k, v]) => `<li><span>${k}</span><b>${format(v)}</b><i style="width:${v / max * 100}%"></i></li>`).join('')}</ul></figure>`;
  };

  const SECTORS = [['restoran', 'Restoran', 'Restaurants'], ['guzellik', 'Güzellik', 'Beauty'], ['perakende', 'Mağaza', 'Retail'], ['klinik', 'Klinik', 'Clinics'], ['emlak', 'Emlak', 'Real estate'], ['turizm', 'Otel', 'Hotels'], ['kimya', 'Kimya ve hammadde', 'Chemicals and raw materials'], ['uretim', 'Üretici firma', 'Manufacturers'], ['oto', 'Oto servis', 'Car service'], ['spor', 'Spor ve pilates', 'Fitness and Pilates'], ['dugun', 'Düğün mekânı', 'Wedding venues'], ['kurs', 'Kurs merkezi', 'Courses']];

  // ---------- Çizim ----------
  const frame = () => `
    <header class="ori-cubuk">
      <a class="ori-geri" href="../demos.html" aria-label="${L('Tüm demolara dön', 'Back to all demos')}"><svg class="ori-logo" viewBox="0 3 113.25 55.5" aria-hidden="true"><path fill-rule="evenodd" d="M0 33a25 25 0 1 0 50 0a25 25 0 1 0 -50 0ZM12.5 33a12.5 12.5 0 1 0 25 0a12.5 12.5 0 1 0 -25 0ZM60 58V32A22 22 0 0 1 82 10H87V22.5H82A9.5 9.5 0 0 0 72.5 32V58ZM99 58V26h12.5V58Z"/><path class="nokta" d="M97.25 11a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z"/></svg><span class="ori-yol">${icon('geri')}${L('Tüm demolar', 'All demos')}</span></a>
      <nav class="ori-gorunum" aria-label="${L('Demo görünümü', 'Demo view')}">
        ${[['site', L('Web sitesi', 'Website')], ['panel', L('Yönetim paneli', 'Control panel')], ['film', cfg.filmAdi ? L(...cfg.filmAdi) : L('Reklam videosu', 'Video ad')]].map(([id, name]) => `<a href="#${id}" data-view="${id}">${name}${id === 'panel' ? '<i class="ori-yeni" hidden></i>' : ''}</a>`).join('')}
      </nav>
      <div class="ori-sag">
        <div class="ori-ekran" role="group" aria-label="${L('Ekran boyutu', 'Screen size')}">${[['bilgisayar', 'ekran', L('Bilgisayar', 'Computer')], ['telefon', 'telefon', L('Telefon', 'Phone')]].map(([id, i, name]) => `<button type="button" data-ekran="${id}" aria-label="${name}" title="${L(`${name} görünümü`, `${name} view`)}">${icon(i)}<span>${name}</span></button>`).join('')}</div>
        <button type="button" class="ori-dur" data-still aria-pressed="false"></button>
        ${ORI_DIL.menu()}
        <a class="ori-iste" data-cta><span class="uzun">${L('İşletmem için istiyorum', 'I want this for my business')}</span><span class="kisa">${L('Bana da yapın', 'I want this')}</span></a>
      </div>
    </header>
    <div class="marka gorunum" id="g-site">${cfg.site(s)}
      <p class="kurgu">${L(`${cfg.brand}, ori’nin hazırladığı örnek bir markadır. İsimler, fiyatlar, yorumlar ve rakamlar kurgusaldır; fotoğraflardaki kişiler modeldir.`, `${cfg.brand} is a sample brand made by ori. Names, prices, reviews and figures are fictional; the people in the photos are models.`)}</p>${cfg.mesaj ? part('sabit', 'div', 'y-sabit') : ''}</div>
    <main class="panel gorunum" id="g-panel" hidden>${panelFrame()}</main>
    <main class="cihazlar gorunum" id="g-cihaz" hidden></main>
    <main class="film gorunum" id="g-film" hidden>${filmFrame()}</main>
    <footer class="ori-alt"><h2>${L('Başka bir işletmeniz mi var?', 'A different kind of business?')}</h2><nav aria-label="${L('Diğer sektörler', 'Other industries')}">${SECTORS.filter(([id]) => id !== cfg.id).map(([id, tr, en]) => `<a href="${ORI_ADRES.demo(id)}.html">${L(tr, en)}</a>`).join('')}</nav><button type="button" class="ori-dur alt" data-still aria-pressed="false"></button></footer>
    <dialog class="marka katman" id="katman"><div data-part="katman"></div></dialog>
    <div class="bildirim" role="status" id="bildirim"></div>`;

  const panelFrame = () => `
    <aside class="p-yan"><p class="p-marka">${cfg.brand}<small>${L(...cfg.panel.name)}</small></p>${part('panelNav', 'nav', 'p-nav', `aria-label="${L('Panel bölümleri', 'Control panel sections')}"`)}
      <p class="p-not">${L(...cfg.panel.hint)}</p></aside>
    <section class="p-govde">${part('panel')}</section>`;

  function draw() {
    cache.clear();
    document.title = L(`${cfg.brand}: ${cfg.sector[0]} demosu | ori`, `${cfg.brand}: ${cfg.sector[1]} demo | ori`);
    $('#app').innerHTML = frame();
    refresh();
    watch(document);
    sections.disconnect();
    $$('.m-nav [data-go]').forEach(a => sections.observe(document.getElementById(a.dataset.go)));
    film.setup();
    showView(false);
  }

  const parts = {
    panelNav: () => cfg.panel.tabs.map(([id, name, count]) => {
      const n = count?.(s);
      return btn('panelTab', id, `<span>${L(...name)}</span>${n ? `<b>${n}</b>` : ''}`, '', s.tab === id ? 'aria-current="page"' : '');
    }).join(''),
    panel: () => cfg.panel.view[s.tab](s),
    acik: () => acikYazi(acikMi()),
    // Geniş ekranda ve telefonda köşede duran WhatsApp düğmesi; telefon çerçevesinde alt çubuk.
    // Çubuğun son düğmesi cfg.mesaj.asil: [bölüm, yazı] ya da [iş, yazı, true]; dördüncüsü takvim yerine kullanılacak simge
    sabit: s => {
      const { asil } = cfg.mesaj, [hedef, yazi, islem, simge = 'takvim'] = asil || [], ad = asil && `${icon(simge)}<span>${L(...yazi)}</span>`;
      const yeni = s.cevapVar ? `<b class="y-rozet">${s.cevapVar}</b>` : '';
      return `${btn('yaz', '', `${icon('wa')}${yeni}`, 'y-yuzen', `aria-label="${hitap('WhatsApp’tan yazın', 'WhatsApp’tan yaz', 'Message us on WhatsApp')}"`)}<nav class="y-cubuk" aria-label="${L('Hızlı erişim', 'Quick actions')}">${yer.ara('', L('Ara', 'Call'))}${btn('yaz', '', `${icon('wa')}<span>WhatsApp</span>${yeni}`)}${yer.yol()}${asil ? (islem ? btn(hedef, '', ad) : go(hedef, ad)) : ''}</nav>`;
    },
    // Sık sorulanlar: cfg.sorular = [[[soru tr, en], [cevap tr, en]], ...]
    sorular: s => `<ul class="y-sorular">${cfg.sorular.map(([soru, cevap], i) => `<li class="${s.soru === i ? 'acik' : ''}">${btn('soruAc', i, `${L(...soru)}<i></i>`, '', `aria-expanded="${s.soru === i}"`)}<div><p>${L(...cevap)}</p></div></li>`).join('')}</ul>`,
    // Geri arama formu; boş bırakılan alana örnek değer yazılır ki deneyen kişi numara vermek zorunda kalmasın
    geriara: s => {
      const f = cfg.geriara, d = acikMi();
      if (s.arasin) return `<div class="y-form"><h3>${hitap('Numaranızı aldık', 'Numaranı aldık', 'We’ve got your number')}</h3><p>${d.acik ? L(...f.acik) : L(...f.kapali)}</p>${btn('geriaraYeni', '', L('Başka bir numara bırak', 'Leave another number'), 'y-bag')}</div>`;
      return `<form class="y-form" data-submit="geriara">${f.alan.map(([id, ad, ornek, tur]) => `<label class="${tur === 'uzun' ? 'uzun' : ''}">${L(...ad)}${tur === 'uzun' ? `<textarea name="${id}" rows="3" placeholder="${isim(ornek)}"></textarea>` : `<input name="${id}" type="${tur || 'text'}" placeholder="${isim(ornek)}" autocomplete="${{ ad: 'name', tel: 'tel' }[id] || 'off'}">`}</label>`).join('')}<button>${L(...f.dugme)}</button><small>${hitap('Örnek sitedir, numaranız kimseye gitmez.', 'Örnek sitedir, numaran kimseye gitmez.', 'Sample site, your number isn’t sent to anyone.')}</small></form>`;
    }
  };

  // Yalnızca değişen düğümleri günceller: sürüklenen kaydırıcı, oynayan video ve odak yerinde kalır
  function morph(from, to) {
    if (from.nodeType === 3 || to.nodeType === 3 || from.nodeName !== to.nodeName) {
      if (from.nodeType === 3 && to.nodeType === 3) { if (from.data !== to.data) from.data = to.data; } else from.replaceWith(to);
      return;
    }
    if (from.nodeName === 'VIDEO' && from.getAttribute('src') !== to.getAttribute('src')) { from.replaceWith(to); return; }
    [...from.attributes].forEach(a => { if (!to.hasAttribute(a.name)) from.removeAttribute(a.name); });
    [...to.attributes].forEach(a => { if (from.getAttribute(a.name) !== a.value) from.setAttribute(a.name, a.value); });
    morphChildren(from, to);
    if ('value' in to && from !== document.activeElement && from.value !== to.value) from.value = to.value;
  }
  function morphChildren(from, to) {
    const next = [...to.childNodes], old = [...from.childNodes];
    next.forEach((n, i) => (old[i] ? morph(old[i], n) : from.append(n)));
    old.slice(next.length).forEach(n => n.remove());
  }

  function refresh() {
    const layer = s.layer && ({ menu: menuLayer, yaz: sohbet }[s.layer.name] || cfg.layers[s.layer.name])(s, s.layer);
    const dialog = $('#katman');
    if (layer) dialog.className = `marka katman ${layer.type}`;
    $$('[data-part]').forEach(node => {
      const name = node.dataset.part;
      const html = name === 'katman' ? (layer ? `${btn('close', '', icon('kapat'), 'k-kapat', `aria-label="${L('Kapat', 'Close')}"`)}${layer.html}` : cache.get(node) || '') : (cfg.parts?.[name] || parts[name])(s);
      if (cache.get(node) === html) return;
      cache.set(node, html);
      const active = node.contains(document.activeElement) ? document.activeElement : null;
      const key = active && { act: active.dataset.act, arg: active.dataset.arg, bind: active.dataset.bind, at: active.type === 'text' || active.type === 'search' ? active.selectionStart : null };
      const first = !node.firstChild || (name === 'katman' && layer && shown !== layer.label);
      if (first) { node.innerHTML = html; node.scrollTop = 0; } else {
        const next = document.createElement('template');
        next.innerHTML = html;
        morphChildren(node, next.content);
      }
      if (key && !(document.activeElement === active && active.dataset.act === key.act && active.dataset.arg === key.arg && active.dataset.bind === key.bind)) {
        const same = $$('[data-act],[data-bind]', node).find(n => !n.disabled && n.dataset.act === key.act && n.dataset.arg === key.arg && n.dataset.bind === key.bind);
        if (same) { same.focus({ preventScroll: true }); if (key.at !== null) same.setSelectionRange(key.at, key.at); }
      }
      watch(node, true);
    });
    shown = layer?.label;
    if (layer && !dialog.open) dialog.showModal();
    if (!layer && dialog.open) dialog.close();
    if (layer) dialog.setAttribute('aria-label', layer.label);
    document.documentElement.classList.toggle('kilit', !!layer);
    const fresh = $('.ori-yeni');
    if (fresh) fresh.hidden = !s.fresh;
    // Yeni mesaj gelince yazışma en alta kayar
    $$('[data-dip]').forEach(n => { if (n.ori !== n.dataset.dip) { n.ori = n.dataset.dip; n.scrollTop = n.scrollHeight; } });
    tell();
  }

  function toast(text, toPanel, simge = 'onay') {
    const box = $('#bildirim');
    // Açık bir katman üst düzlemde durur; bildirim onun içinde görünmeli
    ($('#katman').open ? $('#katman') : $('#app')).append(box);
    box.innerHTML = `<p>${icon(simge)}<span>${text}</span>${toPanel ? `<a href="#panel" data-view="panel">${L('Panelde gör', 'Open the panel')}</a>` : ''}</p>`;
    box.classList.add('acik');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => box.classList.remove('acik'), toPanel ? 7000 : 3200);
  }

  // ---------- Görünümler ----------
  function readHash() {
    const id = location.hash.slice(1);
    if (id === 'site' || id === 'panel' || id === 'film') { view = id; return null; }
    view = 'site';
    return id;
  }
  function showView(scroll = true) {
    const framed = devices.on();
    ['site', 'panel', 'film'].forEach(id => { $(`#g-${id}`).hidden = id !== view || framed; });
    devices.show(framed);
    $$('.ori-gorunum a').forEach(a => a.toggleAttribute('aria-current', a.dataset.view === view));
    document.body.dataset.acik = view;
    $('[data-cta]').href = `../index.html?demo=${ORI_ADRES.demo(cfg.id)}-${view === 'panel' ? 'software' : 'site'}#contact`;
    if (inner) return;
    if (view === 'panel' && s.fresh) { s.fresh = false; refresh(); }
    if (view === 'film') film.enter(); else film.stop();
    if (scroll) {
      if (framed && !devices.phone() && view === 'panel') $('.cihaz.secili').scrollIntoView({ block: 'center' });
      else scrollTo({ top: 0, behavior: 'instant' });
    }
    moving();
  }
  function setView(id) {
    if (inner) { parent.postMessage({ ori: 'git', view: id }, '*'); return; }
    view = id;
    if (s.layer) { s.layer = null; refresh(); }
    $('#bildirim').classList.remove('acik');
    history.pushState(null, '', `#${id}`);
    showView();
  }

  // ---------- Hareket: belirme, kayma, döngü videoları ----------
  const noMotion = () => calm.matches || still;
  const seen = new IntersectionObserver(list => list.forEach(({ target, isIntersecting }) => {
    if (target.matches('video')) {
      target.dataset.near = isIntersecting ? '1' : '';
      if (isIntersecting && !noMotion() && !saveData) target.play().catch(() => {}); else target.pause();
    } else if (isIntersecting) { target.classList.add('gorundu'); seen.unobserve(target); }
  }), { threshold: .12 });
  function watch(root, instant) {
    $$('[data-gel]', root).forEach(n => { if (instant) n.classList.add('gorundu'); else seen.observe(n); });
    $$('video[data-loop]', root).forEach(n => seen.observe(n));
  }
  // Okunan bölüm üst menüde işaretlenir
  const sections = new IntersectionObserver(list => list.forEach(({ target, isIntersecting }) => {
    const a = $(`.m-nav [data-go="${target.id}"]`), m = a?.closest('.m-nav');
    a?.toggleAttribute('aria-current', isIntersecting);
    // Yana kayan menüde açık bölümün adı ortaya gelir
    if (isIntersecting && m && m.scrollWidth > m.clientWidth + 1) {
      const x = a.getBoundingClientRect(), y = m.getBoundingClientRect();
      m.scrollBy({ left: x.left + x.width / 2 - y.left - y.width / 2, behavior: noMotion() ? 'auto' : 'smooth' });
    }
  }), { rootMargin: '-40% 0px -59% 0px' });
  let ticking = false;
  function moving() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      document.body.classList.toggle('kaydi', scrollY > 40);
      document.body.classList.toggle('uzak', scrollY > innerHeight * .6);
      const height = innerHeight;
      $$('[data-kay]').forEach(n => {
        if (noMotion()) { n.style.translate = ''; return; }
        const box = n.parentElement.getBoundingClientRect();
        if (box.bottom < -200 || box.top > height + 200) return;
        n.style.translate = `0 ${((box.top + box.height / 2 - height / 2) * +n.dataset.kay).toFixed(1)}px`;
      });
    });
  }
  function setStill(value) {
    still = value;
    $$('[data-still]').forEach(b => {
      const name = still ? L('Hareketi başlat', 'Resume motion') : L('Hareketi durdur', 'Pause motion');
      b.setAttribute('aria-pressed', String(still));
      b.setAttribute('aria-label', L('Hareketi durdur', 'Pause motion'));
      b.title = name;
      b.innerHTML = `${icon(still ? 'oynat' : 'dur')}<span>${name}</span>`;
    });
    devices.send({ ori: 'dur', still });
    document.documentElement.classList.toggle('durgun', still);
    $$('video[data-loop]').forEach(v => { if (noMotion()) v.pause(); else if (v.dataset.near) v.play().catch(() => {}); });
    moving();
  }

  // ---------- Telefon ve bilgisayar görünümü ----------
  // Bilgisayarda iki telefon, telefonda iki bilgisayar ekranı açılır: biri müşterinin gördüğü site, öteki işletmenin paneli.
  // Çerçevelerdeki sayfalar bu sayfanın kendisidir (?ic). Birinde yapılan işlem öbürüne postMessage ile geçer.
  const shared = () => { const { tab, layer, fresh, ...rest } = s; return JSON.stringify(rest); };
  let last = '';
  function tell() {
    if (!inner) return;
    const now = shared();
    if (now === last) return;
    last = now;
    parent.postMessage({ ori: 'durum', state: now, fresh: s.fresh }, '*');
  }
  // Açık katmanlar ve sekme yerinde kalır, yalnızca işletmenin verisi değişir
  function take(json, fresh) {
    const next = JSON.parse(json);
    Object.keys(s).forEach(k => { if (!(k in next) && !['tab', 'layer', 'fresh'].includes(k)) delete s[k]; });
    Object.assign(s, next);
    if (fresh) s.tab = fresh;
    if (s.layer?.name === 'yaz') s.cevapVar = 0;
    last = shared();
    refresh();
  }
  const wide = () => innerWidth > 900;
  const PC = 1280;
  const devices = {
    want: { phone: 'telefon', desktop: 'bilgisayar' }[new URLSearchParams(location.search).get('view')], frames: [],
    phone() { return this.want === 'telefon'; },
    on() { return !inner && view !== 'film' && (this.want === 'telefon' ? wide() : this.want === 'bilgisayar' && !wide()); },
    choose(id) {
      this.want = id;
      try {
        const url = new URL(location.href);
        if (this.on()) url.searchParams.set('view', this.phone() ? 'phone' : 'desktop'); else url.searchParams.delete('view');
        history.replaceState(null, '', url);
      } catch (e) { /* adres değiştirilemiyorsa görünüm yine çalışır */ }
      if (view === 'film') { setView('site'); return; }
      if (s.layer) { s.layer = null; refresh(); }
      showView();
    },
    show(framed) {
      const box = $('#g-cihaz');
      box.hidden = !framed;
      const now = framed ? this.want : wide() ? 'bilgisayar' : 'telefon';
      $$('[data-ekran]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.ekran === now)));
      if (!framed) { box.innerHTML = ''; this.frames = []; return; }
      if (!box.firstChild) this.build(box);
      $$('.cihaz', box).forEach(n => n.classList.toggle('secili', n.dataset.id === view));
      this.fit();
    },
    build(box) {
      const phone = this.phone();
      const name = { site: phone ? L('Müşterinizin telefonu', 'Your customer’s phone') : L('Müşterinizin bilgisayarı', 'Your customer’s computer'), panel: phone ? L('Sizin telefonunuz', 'Your phone') : L('Sizin bilgisayarınız', 'Your computer') };
      box.className = `cihazlar gorunum ${phone ? 'tel' : 'pc'}`;
      box.innerHTML = `<div class="c-yazi"><h1>${phone ? L('Telefonda böyle görünür', 'This is how it looks on a phone') : L('Bilgisayarda böyle görünür', 'This is how it looks on a computer')}</h1>
        <p>${L('İki ekran birbirine bağlı. Müşteriniz sitede ne yaparsa, sizin ekranınızda hemen görünür. Deneyin.', 'The two screens are linked. Whatever your customer does on the site shows up on your screen right away. Try it.')}</p>
        ${phone ? '' : `<p class="c-ipucu">${L('Telefonu yan çevirirseniz ekranlar büyür.', 'Turn your phone sideways for a bigger view.')}</p>`}</div>
        ${['site', 'panel'].map(id => `<figure class="cihaz" data-id="${id}"><figcaption>${name[id]}${phone ? '' : `<button type="button" data-buyut="${id}" aria-pressed="false">${icon('buyut')}<span>${L('Yakınlaştır', 'Zoom in')}</span></button>`}</figcaption><div class="c-kasa"><div class="c-ekran"><iframe title="${esc(name[id])}" src="${location.pathname.split('/').pop() || `${ORI_ADRES.demo(cfg.id)}.html`}?inner=1&lang=${ORI_DIL.kod}${['table', 'shop'].map(k => { const v = new URLSearchParams(location.search).get(k); return v ? `&${k}=${encodeURIComponent(v)}` : ''; }).join('')}#${id}"></iframe></div></div></figure>`).join('')}`;
      this.frames = $$('iframe', box);
    },
    // Çerçeve gerçek ekran ölçüsünde çizilir, sayfaya sığacak kadar küçültülür
    fit() {
      $$('.cihaz').forEach(n => {
        const zoom = n.classList.contains('buyuk'), room = innerHeight - 56 - (this.phone() && innerWidth <= 1120 ? $('.c-yazi').offsetHeight : 0);
        const col = n.clientWidth - (this.phone() ? 24 : 16);
        const w = this.phone() ? 390 : PC;
        const h = this.phone() ? Math.max(620, Math.min(844, room - 90)) : innerWidth > innerHeight ? 720 : 860;
        const scale = this.phone() ? Math.min(1, (room - 90) / h, col / w) : zoom ? .62 : col / w;
        n.style.setProperty('--gen-ic', `${w}px`);
        n.style.setProperty('--yuk-ic', `${h}px`);
        n.style.setProperty('--olcek', scale.toFixed(4));
      });
    },
    zoom(b) {
      const n = b.closest('.cihaz'), on = n.classList.toggle('buyuk');
      b.setAttribute('aria-pressed', String(on));
      $('span', b).textContent = on ? L('Uzaklaştır', 'Zoom out') : L('Yakınlaştır', 'Zoom in');
      this.fit();
    },
    send(message, except) { this.frames.forEach(f => { if (f.contentWindow !== except) f.contentWindow?.postMessage(message, '*'); }); }
  };
  addEventListener('message', e => {
    const m = e.data;
    if (e.origin !== self.origin || !m || !m.ori) return;
    if (inner) {
      if (e.source !== parent) return;
      if (m.ori === 'durum') take(m.state, m.fresh);
      if (m.ori === 'dur') setStill(m.still);
      return;
    }
    const from = devices.frames.find(f => f.contentWindow === e.source);
    if (!from) return;
    if (m.ori === 'hazir') { e.source.postMessage({ ori: 'durum', state: shared() }, '*'); e.source.postMessage({ ori: 'dur', still }, '*'); }
    if (m.ori === 'durum') { take(m.state, m.fresh); devices.send(m, e.source); }
    if (m.ori === 'git' && ['site', 'panel', 'film'].includes(m.view)) setView(m.view);
  });

  // ---------- Reklam videosu ----------
  const SCENE = 2.52; // saniye; film.mp4 altı eşit sahneden oluşur
  // film.diller: içinde yazı görünen videonun hangi dillerde kendi dosyası var. film.sesler: seslendirilen diller.
  // Listede olmayan dilde İngilizcesi kullanılır
  const surumu = (diller = []) => [ORI_DIL.kod, 'en'].find(k => diller.includes(k));
  const mmss = t => `0:${String(Math.floor(t)).padStart(2, '0')}`;
  function filmFrame() {
    const f = cfg.film;
    return `<div class="f-sol"><div class="f-sahne marka" data-oran="916" data-sahne="0">
        <video class="f-video" src="${media(`${cfg.id}/film${ORI_DIL.kod !== 'tr' && surumu(f.diller) ? `-${surumu(f.diller)}` : ''}.mp4`)}" poster="${media(`${cfg.id}/film-1.webp`)}" muted playsinline preload="none" aria-hidden="true"></video>
        <div class="f-golge"></div><div class="f-ilerleme">${f.scenes.map(() => '<i><b></b></i>').join('')}</div>
        <p class="f-logo">${cfg.brand}</p>
        ${f.scenes.map((x, i) => `<div class="f-yazi" data-n="${i}" data-yer="${x.at || 'alt'}"><p>${words(L(...x.text))}</p>${x.small ? `<small>${L(...x.small)}</small>` : ''}${x.cta ? `<b>${L(...x.cta)}</b>` : ''}</div>`).join('')}
        <button type="button" class="f-sesac" data-film="ses" hidden>${icon('sesli')}${L('Sesli izle', 'Watch with sound')}</button>
        <button type="button" class="f-buyuk" data-film="toggle"></button></div>
      <div class="f-kontrol"><button type="button" class="f-oynat" data-film="toggle"></button><button type="button" class="f-ses" data-film="ses"></button><span class="f-sure">0:00 / 0:15</span>
        <div class="f-oranlar" role="group" aria-label="${L('Boyut', 'Size')}">${[['916', 'Reels'], ['45', L('Gönderi', 'Post')], ['11', L('Kare', 'Square')]].map(([id, n]) => `<button type="button" data-oran="${id}" aria-pressed="${id === '916'}">${n}</button>`).join('')}</div></div></div>
    <div class="f-sag"><h1>${L(...f.title)}</h1><p class="f-aciklama">${L(...f.text)}</p>
      <h2>${L('Videoda söylenenler', 'What the voice says')}</h2><p class="f-soz">${L(...f.ses)}</p>
      <h2>${L('Sahneler', 'Scenes')}</h2>
      <ol class="f-seritler" style="--kareler:url(${media(`${cfg.id}/film-kareler.webp`)})">${f.scenes.map((x, i) => `<li><button type="button" data-film="seek" data-n="${i}"><i style="--n:${i}"></i><span>${mmss(i * SCENE)}</span><b>${L(...x.shot)}</b></button></li>`).join('')}</ol>
      <h2>${L('Instagram açıklaması', 'Instagram caption')}</h2>
      <div class="f-metin"><p id="fMetin">${L(...f.post)}</p><button type="button" data-film="copy">${L('Metni kopyala', 'Copy text')}</button></div>
      <p class="f-muzik">${L('Müzik', 'Music')}: “${f.muzik}”, <a href="https://incompetech.com" target="_blank" rel="noopener">Kevin MacLeod</a>, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></p>
      </div>`;
  }
  const film = {
    raf: 0, video: null, audio: null, scene: -1, sound: true, blocked: false,
    // Ses ayrı dosyadır (dile göre değişir) ve videonun saatini izler
    setup() {
      this.audio?.pause();
      this.scene = -1; this.video = $('.f-video');
      this.audio = new Audio(media(`${cfg.id}/ses-${surumu(cfg.film.sesler || ['tr', 'en'])}.mp3`)); this.audio.preload = 'none';
      this.video.addEventListener('ended', () => this.stop());
      this.video.addEventListener('waiting', () => this.audio.pause());
      this.video.addEventListener('playing', () => this.listen());
      this.paint();
    },
    enter() { this.video.preload = this.audio.preload = 'auto'; if (!noMotion() && !this.video.currentTime) this.play(); else this.paint(); },
    play() {
      if (this.video.ended) this.video.currentTime = 0;
      this.video.play().then(() => { cancelAnimationFrame(this.raf); this.tick(); }).catch(() => this.paint());
    },
    // Tarayıcı dokunuş olmadan sese izin vermezse video sessiz akar, "Sesli izle" düğmesi görünür
    listen() {
      if (!this.sound || this.video.paused) return;
      this.audio.currentTime = this.video.currentTime;
      this.audio.play().then(() => { this.blocked = false; this.paint(); }, e => { this.blocked = e.name === 'NotAllowedError'; this.paint(); });
    },
    toggleSound() {
      if (this.blocked || this.video.paused) { this.sound = true; this.blocked = false; this.video.currentTime = 0; this.play(); if (!this.video.paused) this.listen(); }
      else { this.sound = !this.sound; if (this.sound) this.listen(); else this.audio.pause(); }
      this.paint();
    },
    stop() { if (!this.video) return; this.video.pause(); this.audio.pause(); cancelAnimationFrame(this.raf); this.paint(); },
    tick() {
      if (!this.audio.paused && Math.abs(this.audio.currentTime - this.video.currentTime) > .25) this.audio.currentTime = this.video.currentTime;
      this.paint(); this.raf = requestAnimationFrame(() => this.tick());
    },
    seek(n) { this.video.currentTime = n * SCENE + .05; if (this.video.paused) this.play(); else this.listen(); },
    // Yazıyı videonun kendi saati yönetir; yavaş bağlantıda görüntüden kopmaz
    paint() {
      const t = this.video.currentTime;
      const stage = $('.f-sahne');
      const n = Math.min(5, Math.floor(t / SCENE));
      $$('.f-ilerleme b').forEach((b, i) => { b.style.transform = `scaleX(${Math.max(0, Math.min(1, t / SCENE - i))})`; });
      $('.f-sure').textContent = `${mmss(t)} / 0:15`;
      if (n !== this.scene) {
        this.scene = n;
        stage.dataset.sahne = n;
        $$('.f-yazi').forEach(y => y.classList.toggle('acik', +y.dataset.n === n));
        $$('.f-seritler button').forEach(b => b.toggleAttribute('aria-current', +b.dataset.n === n));
      }
      const on = !this.video.paused;
      const loud = this.sound && !this.blocked;
      $('.f-sesac').hidden = !(on && this.blocked);
      if (stage.dataset.sesli !== String(loud)) {
        stage.dataset.sesli = loud;
        $('.f-ses').innerHTML = `${icon(loud ? 'sesli' : 'ses')}<span>${loud ? L('Ses açık', 'Sound on') : L('Ses kapalı', 'Sound off')}</span>`;
        $('.f-ses').setAttribute('aria-label', loud ? L('Sesi kapat', 'Mute') : L('Sesi aç', 'Turn sound on'));
      }
      if (stage.dataset.oynuyor !== String(on)) {
        stage.dataset.oynuyor = on;
        const label = on ? L('Durdur', 'Pause') : this.video.ended ? L('Yeniden izle', 'Watch again') : L('Oynat', 'Play');
        $('.f-oynat').innerHTML = `${icon(on ? 'dur' : 'oynat')}${label}`;
        $('.f-buyuk').innerHTML = icon(on ? 'dur' : 'oynat');
        $('.f-buyuk').setAttribute('aria-label', label);
      }
    }
  };

  // ---------- Olaylar ----------
  function run(name, arg, node) {
    if (s.layer?.name === 'menu') s.layer = null;
    if (name === 'close') s.layer = null;
    else if (name === 'menu') s.layer = { name: 'menu' };
    else if (name === 'panelTab') s.tab = arg;
    else {
      const result = (cfg.act[name] || ortakIs[name])(s, arg, node);
      // panel: true ilk sekmeyi, sekme adı o sekmeyi açar
      if (result?.panel) s.fresh = s.tab = result.panel === true ? cfg.panel.tabs[0][0] : result.panel;
      if (result?.toast) { refresh(); toast(result.toast, result.panel, result.simge); }
    }
    refresh();
    if (name === 'panelTab' && innerWidth < 900) scrollTo({ top: 0, behavior: 'instant' });
  }
  function bind() {
    document.addEventListener('click', e => {
      const t = e.target.closest('[data-act],[data-view],[data-go],[data-lang],[data-still],[data-film],[data-oran],[data-ekran],[data-buyut]');
      if (!t || t.classList.contains('f-sahne')) {
        if (e.target.id === 'katman') run('close');
        return;
      }
      const d = t.dataset;
      if (d.view) { e.preventDefault(); setView(d.view); }
      else if (d.go) {
        e.preventDefault();
        if (s.layer) { s.layer = null; refresh(); }
        document.getElementById(d.go)?.scrollIntoView({ behavior: noMotion() ? 'auto' : 'smooth' });
      }
      else if (d.lang) ORI_DIL.sec(d.lang, () => {
        const y = scrollY; s.layer = null; film.stop(); draw(); setStill(still); scrollTo({ top: y, behavior: 'instant' });
      });
      else if ('still' in d) setStill(!still);
      else if (d.ekran) devices.choose(d.ekran);
      else if (d.buyut) devices.zoom(t);
      else if (d.oran) { $('.f-sahne').dataset.oran = d.oran; $$('.f-oranlar button').forEach(b => b.setAttribute('aria-pressed', String(b === t))); }
      else if (d.film === 'toggle') { if (film.video.paused) film.play(); else film.stop(); }
      else if (d.film === 'seek') film.seek(+d.n);
      else if (d.film === 'ses') film.toggleSound();
      else if (d.film === 'copy') navigator.clipboard.writeText($('#fMetin').innerText).then(() => toast(L('Metin kopyalandı', 'Text copied')), () => toast(L('Kopyalanamadı, metni elle seçin', 'Could not copy, please select the text')));
      // Çizim sırasında aynı düğme "gönder" düğmesine dönüşebilir; tıklama formu kendiliğinden göndermesin
      else if (d.act) { e.preventDefault(); run(d.act, d.arg, t); }
    });
    document.addEventListener('input', e => { if (e.target.dataset.bind) run(e.target.dataset.bind, e.target.type === 'checkbox' ? e.target.checked : e.target.value, e.target); });
    document.addEventListener('submit', e => { const act = e.target.dataset.submit; if (act) { e.preventDefault(); run(act, Object.fromEntries(new FormData(e.target)), e.target); } });
    document.addEventListener('cancel', e => { if (e.target.id === 'katman') { e.preventDefault(); run('close'); } }, true);
    addEventListener('popstate', () => { readHash(); if (s.layer) { s.layer = null; refresh(); } showView(); });
    addEventListener('scroll', moving, { passive: true });
    addEventListener('resize', () => { moving(); if (devices.on() === $('#g-cihaz').hidden) showView(false); else devices.fit(); });
  }

  const basla = config => ORI_DIL.hazirsa(() => {
    cfg = config;
    Object.assign(ICONS, cfg.simge);
    if (cfg.mesaj) {
      cfg.panel.tabs.splice(1, 0, ['mesaj', ['Mesajlar', 'Messages'], x => x.yazisma.filter(y => !y.okundu).length]);
      cfg.panel.view.mesaj = mesajlar;
    }
    s = { soru: 0, ...cfg.init(), tab: cfg.panel.tabs[0][0], layer: null, fresh: false, yazisma: cfg.mesaj ? cfg.mesaj.gelen() : [] };
    last = shared();
    const anchor = readHash();
    bind();
    draw();
    setStill(false);
    if (inner) parent.postMessage({ ori: 'hazir' }, '*');
    if (cfg.yer) setInterval(refresh, 30000); // açık mı bilgisi saat ilerledikçe değişir
    if (anchor) document.getElementById(anchor)?.scrollIntoView();
  });
  return { basla, L, money, num, day, month, vakit, esc, isim, adlar, virgullu, img, loop, btn, go, menu, menuBtn, part, icon, words, kpi, tag, bars, ranks, yer, refresh: () => refresh() };
})();
const { L, money, num, day, month, vakit, esc, isim, adlar, virgullu, img, loop, btn, go, menu, menuBtn, part, icon, words, kpi, tag, bars, ranks, yer } = ORI;
