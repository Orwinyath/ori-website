// Sitenin dilleri. Ana sayfa, demo vitrini ve bütün demolar bu dosyayı kullanır.
// Türkçe ve İngilizce, sayfaların kendi kodunda yan yana yazılır: L('Menü', 'Menu').
// Rusça ve Arapça dil/ klasöründeki sözlüklerdedir: İngilizce cümlenin karşısında çevirisi durur ve
// dosya yalnızca o dil seçilince yüklenir. Sayfanın hangi sözlükleri kullandığı bu dosyayı çağıran
// script etiketinde yazar (data-sozluk="ortak oto"). Çevirisi olmayan cümle İngilizce görünür.
const ORI_DIL = (() => {
  const DILLER = { tr: ['Türkçe', 'tr-TR'], en: ['English', 'en-GB'], ru: ['Русский', 'ru-RU'], ar: ['العربية', 'ar-EG-u-nu-latn'] };
  const SAKLA = 'ori-lang';
  const etiket = document.currentScript, kok = new URL('.', etiket.src), surum = new URL(etiket.src).search;
  const dosyalar = etiket.dataset.sozluk.split(' ');
  const html = document.documentElement;

  // ---------- Hangi dil ----------
  // Bağlantıdaki ?lang=, sonra ziyaretçinin önceki seçimi. İkisi de yoksa tarayıcısı Rusça ya da Arapça olana o dil,
  // Türkiye'dekilere ve tarayıcısında Türkçe olanlara Türkçe, kalan herkese İngilizce açılır.
  function ilk() {
    const istek = new URLSearchParams(location.search).get('lang');
    if (Object.hasOwn(DILLER, istek)) {
      try { localStorage.setItem(SAKLA, istek); } catch { /* yoksay */ } // sonraki sayfalar da bu dilde açılsın
      return istek;
    }
    try {
      const kayitli = localStorage.getItem(SAKLA);
      if (Object.hasOwn(DILLER, kayitli)) return kayitli;
    } catch { /* depolama kapalı olabilir */ }
    const tarayici = (navigator.languages?.length ? navigator.languages : [navigator.language || '']).map(x => x.slice(0, 2).toLowerCase());
    if (['ru', 'ar'].includes(tarayici[0])) return tarayici[0];
    const yer = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return ['Europe/Istanbul', 'Asia/Istanbul', 'Turkey'].includes(yer) || tarayici.includes('tr') ? 'tr' : 'en';
  }
  let kod = ilk();

  // ---------- Sözlükler ----------
  // ekle('ru', 'oto', { 'Book a slot': 'Записаться', '{} cars today': 'Сегодня {1|# машина|# машины|# машин}' }, 'Bitter:wght@700')
  // {}: cümlenin değişen parçası. Çeviride {1}, {2} diye yazılır. {1|…|…|…} sayıya göre doğru biçimi seçer, # sayının kendisidir:
  // Rusçada 1, 2-4 ve 5+ için üç; Arapçada 1, 2, 3-10, 11-99 ve 100 için beş biçim (sonuncusu dördüncüyle aynıysa yazılmaz).
  // Aynı İngilizce cümle Türkçede iki ayrı şeyse anahtara Türkçesi eklenir: 'Open @Aç'.
  // Son değer, o dilde fazladan gereken Google Fonts aileleri.
  const BICIM = { ru: ['one', 'few', 'many'], ar: ['one', 'two', 'few', 'many', 'other'] };
  const bos = () => ({ tam: new Map(), kalip: [], hazir: new Map(), cogul: null });
  const kitap = { ru: bos(), ar: bos() }, gelen = new Set(), eksik = new Set();
  // Rusçada kısa edat ve bağlaçlar satır sonunda yalnız kalmaz, bölünmez boşlukla sonraki kelimeye bağlanır.
  // İki kelimelik etiketlere dokunulmaz, dar kutuda ikiye bölünebilsinler.
  const KISA = new Set('в во к ко с со о об у и а на по от до за из не ни но'.split(' '));
  const bagla = metin => {
    const kelimeler = metin.split(' ');
    return kelimeler.length < 3 ? metin : kelimeler.reduce((bas, kelime) => bas + (KISA.has(bas.replace(/^[^]*[\s>«(]/, '').toLowerCase()) ? '\u00a0' : ' ') + kelime);
  };
  function ekle(dil, ad, metinler, yazilar) {
    const k = kitap[dil];
    Object.entries(metinler).forEach(([en, ceviri]) => {
      const metin = dil === 'ru' ? bagla(ceviri) : ceviri;
      if (!en.includes('{}')) { k.tam.set(en, metin); return; }
      const sabit = en.split('{}');
      k.kalip.push({ metin, uzun: sabit.join('').length, re: new RegExp(`^${sabit.map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('([^]*?)')}$`) });
    });
    k.kalip.sort((a, b) => b.uzun - a.uzun); // en belirli kalıp önce denenir
    k.hazir.clear();
    if (yazilar) document.head.insertAdjacentHTML('beforeend', `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${yazilar}&display=swap">`);
    gelen.add(`${ad}.${dil}`);
  }
  const sayi = metin => {
    const t = metin.replace(/<[^>]+>|[^\d.,]/g, '');
    return parseFloat(kod === 'ru' ? t.replace(',', '.') : t.replaceAll(',', ''));
  };
  function bicimle(k, metin, bicimler) {
    k.cogul ??= new Intl.PluralRules(kod);
    const b = bicimler.split('|'), n = sayi(metin), sira = BICIM[kod].indexOf(Number.isNaN(n) ? 'many' : k.cogul.select(n));
    // Rusçada kesirli sayı 2-4 gibi (1,5 часа), Arapçada sıfır 100 gibi çekilir
    const secilen = sira < 0 ? (kod === 'ru' ? b[1] : b[4] ?? b[3]) : b[sira] ?? b.at(-1);
    return secilen.replaceAll('#', metin);
  }
  function cevir(en, tr) {
    const k = kitap[kod];
    const tam = k.tam.get(`${en} @${tr}`) ?? k.tam.get(en) ?? k.hazir.get(en);
    if (tam !== undefined) return tam;
    let sonuc = en;
    const kalip = k.kalip.find(x => x.re.test(en));
    if (kalip) {
      const parca = en.match(kalip.re).slice(1).map(x => k.tam.get(x) ?? x);
      sonuc = kalip.metin.replace(/\{(\d)(?:\|([^}]*))?\}/g, (_, i, bicimler) => (bicimler ? bicimle(k, parca[i - 1], bicimler) : parca[i - 1]));
    } else if (en !== tr && /\p{L}{2}/u.test(en)) eksik.add(en);
    k.hazir.set(en, sonuc);
    return sonuc;
  }
  const L = (tr, en) => (kod === 'tr' ? tr : kod === 'en' || typeof en !== 'string' ? en : cevir(en, tr));
  // Kişi ve yer adları: sözlükte yazılışı varsa o, yoksa kendisi
  const ad = metin => kitap[kod]?.tam.get(metin) ?? metin;

  const yukle = dil => Promise.all(!Object.hasOwn(kitap, dil) ? [] : dosyalar.filter(x => !gelen.has(`${x}.${dil}`)).map(x => new Promise(tamam => {
    const s = document.createElement('script');
    s.src = new URL(`dil/${x}.${dil}.js${surum}`, kok);
    s.async = false; // sırayla çalışsın: demonun sözlüğü ortak sözlükteki bir cümleyi değiştirebilir
    s.onload = s.onerror = tamam;
    document.head.append(s);
  })));

  const kanonik = document.querySelector('link[rel=canonical]'), adresi = kanonik.href;
  function yon() {
    html.lang = kod;
    html.dir = kod === 'ar' ? 'rtl' : 'ltr';
    kanonik.href = kod === 'tr' ? adresi : `${adresi}?lang=${kod}`; // arama motorları her dili ayrı sayfa olarak tanısın
  }
  // Seçilen dilin sözlüğü gelince sayfa yeniden çizilir; seçim sonraki sayfalarda da geçerlidir
  async function sec(yeni, ciz) {
    await yukle(yeni);
    kod = yeni;
    try { localStorage.setItem(SAKLA, kod); } catch { /* yoksay */ }
    const adres = new URL(location.href);
    if (adres.searchParams.has('lang')) { adres.searchParams.set('lang', kod); history.replaceState(null, '', adres); }
    yon();
    ciz();
    document.querySelector('.dil-sec summary').focus({ preventScroll: true });
  }
  // İlk açılış: Türkçe ve İngilizcede hemen, ötekilerde sözlük yüklenince çalışır. O sırada sayfa boş kalır, yanlış dilde görünmez.
  function hazirsa(is) {
    yon();
    if (!Object.hasOwn(kitap, kod) || dosyalar.every(x => gelen.has(`${x}.${kod}`))) { is(); return; }
    html.classList.add('dil-bekle');
    Promise.race([yukle(kod), new Promise(tamam => setTimeout(tamam, 6000))]).then(() => { html.classList.remove('dil-bekle'); is(); });
  }

  // ---------- Dil menüsü ----------
  const menu = () => `<details class="dil-sec"><summary aria-label="Dil, Language, Язык, اللغة"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM3.8 12h16.4M12 3.5c2.4 2.5 3.4 5.3 3.4 8.5s-1 6-3.4 8.5c-2.4-2.5-3.4-5.3-3.4-8.5s1-6 3.4-8.5z"/></svg><span>${kod.toUpperCase()}</span></summary>
    <ul>${Object.entries(DILLER).map(([k, [isim]]) => `<li><button type="button" data-lang="${k}" lang="${k}" aria-pressed="${k === kod}">${isim}</button></li>`).join('')}</ul></details>`;
  const acik = () => document.querySelector('.dil-sec[open]');
  document.addEventListener('click', e => { const m = acik(); if (m && !m.contains(e.target)) m.open = false; });
  document.addEventListener('keydown', e => { const m = acik(); if (m && e.key === 'Escape') { m.open = false; m.querySelector('summary').focus(); } });

  return { L, ad, ekle, sec, hazirsa, menu, eksik, diller: DILLER, get kod() { return kod; }, get yerel() { return DILLER[kod][1]; }, get sagdan() { return kod === 'ar'; } };
})();
