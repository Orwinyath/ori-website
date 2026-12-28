// Ana sayfa, demo, reklam ve proje sayfalarının ortak menüsü ve alt bilgisi. HTML'deki kısa menü JavaScript kapalıyken kullanılır.
// Sayfanın kodu, dil her değiştiğinde oriMenu() çağırır.
const oriMenu = (() => {
  const { L } = ORI_DIL;
  const POSTA = 'info@ori.software';
  const SEKTOR = [
    ['restoran', 'Kor Burger', 'Restoran', 'Restaurants'],
    ['guzellik', 'Ayna', 'Güzellik', 'Beauty'],
    ['perakende', 'Raf', 'Mağaza', 'Retail'],
    ['klinik', 'Duru Diş', 'Klinik', 'Clinics'],
    ['emlak', 'Eşik', 'Emlak', 'Real estate'],
    ['turizm', 'Koyak', 'Otel', 'Hotels'],
    ['kimya', 'Pervane Kimya', 'Kimya ve hammadde', 'Chemicals and raw materials'],
    ['uretim', 'Tellak', 'Üretici firma', 'Manufacturers'],
    ['oto', 'Rölanti', 'Oto servis', 'Car service'],
    ['spor', 'Esne', 'Spor ve pilates', 'Fitness and Pilates'],
    ['dugun', 'Narlıbağ', 'Düğün mekânı', 'Wedding venues'],
    ['kurs', 'Köprü Dil', 'Kurs merkezi', 'Courses']
  ];
  const anaSayfa = !!document.getElementById('cozumler');
  const burada = ad => (document.body.dataset.sayfa === ad ? ' aria-current="page"' : '');
  const ev = id => `${anaSayfa ? '' : 'index.html'}#${id}`;
  const ust = document.querySelector('.site-header');
  const nav = ust.querySelector('.nav');
  const dugme = ust.querySelector('.menu-toggle');
  const alt = document.querySelector('.footer');
  const gerisi = [...document.querySelectorAll('main,footer')];
  const dar = matchMedia('(max-width:940px)');
  let fareyleAcik = false;

  function ac(durum) {
    const acik = durum && dar.matches;
    nav.classList.toggle('open', acik);
    dugme.setAttribute('aria-expanded', String(acik));
    dugme.setAttribute('aria-label', acik ? L('Menüyü kapat', 'Close menu') : L('Menüyü aç', 'Open menu'));
    document.documentElement.classList.toggle('menu-acik', acik);
    gerisi.forEach(n => { n.inert = acik; });
  }
  const demoDugme = () => nav.querySelector('.nav-ok');
  function demolariAc(durum) {
    nav.querySelector('.nav-demo').classList.toggle('acik', durum);
    demoDugme().setAttribute('aria-expanded', String(durum));
    if (!durum) fareyleAcik = false;
  }

  function ciz() {
    ust.querySelector('.lang-switch').innerHTML = ORI_DIL.menu();
    const demolar = SEKTOR.map(([id, marka, tr, en]) => `<li><a href="demo/${id}.html"><img src="gorseller/${id}/vitrin-site-${ORI_DIL.kod}.webp" alt="" width="1120" height="700" loading="lazy" decoding="async"><span>${L(tr, en)}<small>${marka}</small></span></a></li>`).join('');
    nav.innerHTML = `
      <a href="${ev('cozumler')}" data-bolum="cozumler">${L('Hizmetler', 'Services')}</a>
      <a href="reklam.html"${burada('reklam')}>${L('Reklam', 'Advertising')}</a>
      <div class="nav-demo"><a href="demolar.html"${burada('demolar')}>${L('Demolar', 'Demos')}</a><button type="button" class="nav-ok" aria-expanded="false" aria-controls="navDemolar" aria-label="${L('Sektörleri göster', 'Show industries')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>
        <div class="nav-liste" id="navDemolar"><ul>${demolar}</ul><a class="nav-hepsi" href="demolar.html">${L('On iki demoyu yan yana görün', 'See all twelve side by side')}</a></div></div>
      <a href="projeler.html"${burada('projeler')}>${L('Projelerimiz', 'Projects')}</a>
      <a href="${ev('surec')}" data-bolum="surec">${L('Nasıl çalışıyoruz', 'How we work')}</a>
      <a href="${ev('iletisim')}" class="nav-cta">${L('Projenizi konuşalım', 'Talk to us')}</a>
      <a href="mailto:${POSTA}" class="nav-posta">${POSTA}</a>`;
    alt.innerHTML = `
      <div class="alt-marka"><a class="brand" href="${anaSayfa ? '#top' : 'index.html'}" aria-label="${L('ori ana sayfa', 'ori home')}"><svg class="ori-logo" viewBox="0 3 113.25 55.5" aria-hidden="true"><path fill-rule="evenodd" d="M0 33a25 25 0 1 0 50 0a25 25 0 1 0 -50 0ZM12.5 33a12.5 12.5 0 1 0 25 0a12.5 12.5 0 1 0 -25 0ZM60 58V32A22 22 0 0 1 82 10H87V22.5H82A9.5 9.5 0 0 0 72.5 32V58ZM99 58V26h12.5V58Z"/><path class="nokta" d="M97.25 11a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z"/></svg></a>
        <p>${L('İşletmeler için web sitesi, yazılım ve reklam.', 'Websites, software and advertising for businesses.')}</p><a class="alt-posta" href="mailto:${POSTA}">${POSTA}</a></div>
      <nav aria-label="${L('Alt menü', 'Footer menu')}"><ul><li><a href="${ev('cozumler')}">${L('Hizmetler', 'Services')}</a></li><li><a href="reklam.html">${L('Reklam', 'Advertising')}</a></li><li><a href="demolar.html">${L('Demolar', 'Demos')}</a></li><li><a href="projeler.html">${L('Projelerimiz', 'Projects')}</a></li><li><a href="${ev('surec')}">${L('Nasıl çalışıyoruz', 'How we work')}</a></li><li><a href="${ev('iletisim')}">${L('İletişim', 'Contact')}</a></li></ul>
        <ul class="alt-demolar">${SEKTOR.map(([id, , tr, en]) => `<li><a href="demo/${id}.html">${L(tr, en)}</a></li>`).join('')}</ul></nav>
      <p class="alt-son"><span>© ${new Date().getFullYear()} ori. ${L('Tüm hakları saklıdır.', 'All rights reserved.')}</span><span><a href="gizlilik.html">${L('Gizlilik', 'Privacy')}</a><a href="#top">${L('Yukarı çık', 'Back to top')}</a></span></p>`;
    ac(false);
    isaretle();

    const kutu = nav.querySelector('.nav-demo');
    kutu.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && !dar.matches) { demolariAc(true); fareyleAcik = true; } });
    kutu.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') demolariAc(false); });
    kutu.addEventListener('focusout', e => { if (!kutu.contains(e.relatedTarget) && !fareyleAcik) demolariAc(false); });
    demoDugme().addEventListener('click', () => { if (!fareyleAcik) demolariAc(!kutu.classList.contains('acik')); });
  }

  // Ana sayfada okunan bölümü menüde işaretle
  let bolum = '';
  function isaretle() {
    nav.querySelectorAll('[data-bolum]').forEach(a => { if (a.dataset.bolum === bolum) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  }
  if (anaSayfa) {
    const goz = new IntersectionObserver(liste => {
      liste.forEach(k => { if (k.isIntersecting) bolum = k.target.id; else if (bolum === k.target.id) bolum = ''; });
      isaretle();
    }, { rootMargin: '-45% 0px -54% 0px' });
    ['cozumler', 'surec', 'iletisim'].forEach(id => goz.observe(document.getElementById(id)));
  }

  dugme.addEventListener('click', () => ac(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) { ac(false); demolariAc(false); } });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (nav.classList.contains('open')) { ac(false); dugme.focus(); }
    else if (nav.querySelector('.nav-demo.acik')) { if (nav.contains(document.activeElement)) demoDugme().focus(); demolariAc(false); }
  });
  document.addEventListener('pointerdown', e => { if (!e.target.closest('.nav-demo')) demolariAc(false); });
  dar.addEventListener('change', () => ac(false));
  // Geri tuşuyla dönüldüğünde menü açık kalmasın
  addEventListener('pageshow', () => ac(false));
  return ciz;
})();
