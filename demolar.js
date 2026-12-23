// Demo vitrini: her kart, sektörün kendi sayfasındaki siteye, panele ve filme açılır.
const SEKTORLER = [
  { id: 'restoran', marka: 'Kor Burger', ad: ['Restoran', 'Restaurants'],
    metin: ['Burgerinizi seçip sipariş verin, fişiniz mutfak ekranına düşsün. Ürün bitince panelden kapatın, siteden de kalksın.', 'Pick a burger and order; the ticket lands on the kitchen screen. Switch an item off in the panel and it leaves the site.'] },
  { id: 'guzellik', marka: 'Ayna', ad: ['Güzellik', 'Beauty'],
    metin: ['Uzmanı ve saati seçip randevu alın. Salonun takvimi o anda dolar, müşteri kartı kendiliğinden açılır.', 'Choose a stylist and a time. The salon calendar fills in right away and a client card opens by itself.'] },
  { id: 'perakende', marka: 'Raf', ad: ['Mağaza', 'Retail'],
    metin: ['Sepeti doldurun, takım indirimini görün, siparişi tamamlayın. İnternet mağazası ve dükkân aynı stoktan satar.', 'Fill a basket, see the set discount, check out. The online shop and the store sell from the same stock.'] },
  { id: 'klinik', marka: 'Duru Diş', ad: ['Klinik', 'Clinics'],
    metin: ['Beş adımda randevu alın. Hatırlatmalar tek düğmeyle gider, boşalan saat bekleme listesindekine önerilir.', 'Book in five steps. Reminders go out with one button and a freed slot is offered to the waiting list.'] },
  { id: 'emlak', marka: 'Eşik', ad: ['Emlak', 'Real estate'],
    metin: ['Ev arayın, krediyi hesaplayın, gezme talebi bırakın. Danışman talebi ilk aramadan teklife kadar izler.', 'Search homes, work out the mortgage, ask for a viewing. The agent follows it from first call to offer.'] },
  { id: 'turizm', marka: 'Koyak', ad: ['Otel', 'Hotels'],
    metin: ['Tarih seçip odanızı ayırtın. Rezervasyon oda takvimine işlenir, kat hizmeti hangi odanın hazır olduğunu görür.', 'Pick dates and reserve a room. It goes on the room calendar, and housekeeping sees which rooms are ready.'] }
];

// Eski demo bağlantıları (#restoran-yazilim, #restoran-site) yeni sayfalara gitsin
const [eskiSektor, eskiTur] = location.hash.slice(1).split('-');
if (eskiTur && SEKTORLER.some(x => x.id === eskiSektor)) {
  location.replace(`demo/${eskiSektor}.html#${eskiTur === 'site' ? 'site' : 'panel'}`);
}

const $ = id => document.getElementById(id);
const oku = k => { try { return localStorage.getItem(k); } catch { return null; } };
const yaz = (k, v) => { try { localStorage.setItem(k, v); } catch { /* depolama kapalı olabilir */ } };

function ilkDil() {
  const istek = new URLSearchParams(location.search).get('lang');
  if (istek === 'tr' || istek === 'en') return istek;
  const kayitli = oku('ori-lang');
  if (kayitli === 'tr' || kayitli === 'en') return kayitli;
  if (Intl.DateTimeFormat().resolvedOptions().timeZone === 'Europe/Istanbul') return 'tr';
  return (navigator.languages || [navigator.language]).some(l => l?.toLowerCase().startsWith('tr')) ? 'tr' : 'en';
}
let dil = ilkDil();
const L = (tr, en) => (dil === 'en' ? en : tr);

const azHareket = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;
let durgun = Boolean(azHareket);

const kart = (x, i) => {
  const sayfa = `demo/${x.id}.html`;
  const yol = `gorseller/${x.id}/`;
  const film = x.id === 'klinik' ? L('Tanıtım filmi', 'Intro film') : L('Reklam filmi', 'Ad film');
  return `
  <article class="vt vt-${x.id}${i % 2 ? ' ters' : ''}" id="${x.id}" aria-labelledby="ad-${x.id}">
    <div class="vt-sahne">
      <a class="vt-site" href="${sayfa}#site"><img src="${yol}vitrin-site-${dil}.webp" width="1120" height="700" alt="${x.marka}: ${L('web sitesi', 'website')}" ${i ? 'loading="lazy"' : ''} decoding="async"><span>${L('Web sitesi', 'Website')}</span></a>
      <a class="vt-panel" href="${sayfa}#panel"><img src="${yol}vitrin-panel-${dil}.webp" width="1120" height="700" alt="${x.marka}: ${L('yönetim paneli', 'control panel')}" ${i ? 'loading="lazy"' : ''} decoding="async"><span>${L('Yönetim paneli', 'Control panel')}</span></a>
      <a class="vt-film" href="${sayfa}#film" aria-label="${x.marka}: ${film}"><video src="${yol}film-kucuk.mp4" poster="${yol}film-1.webp" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video><span>${film}</span></a>
    </div>
    <div class="vt-yazi">
      <h2 id="ad-${x.id}">${x.marka} <span>${L(...x.ad)}</span></h2>
      <p>${L(...x.metin)}</p>
      <a class="vt-ac" href="${sayfa}">${L('Demoyu aç', 'Open the demo')}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
    </div>
  </article>`;
};

const filmGoz = new IntersectionObserver(kayitlar => kayitlar.forEach(k => {
  k.target.dataset.gorunur = k.isIntersecting ? '1' : '';
  oynat(k.target);
}), { threshold: .35 });
const kartGoz = new IntersectionObserver(kayitlar => kayitlar.forEach(k => {
  if (k.isIntersecting) { k.target.classList.add('geldi'); kartGoz.unobserve(k.target); }
}), { threshold: .12 });

function oynat(video) {
  if (video.dataset.gorunur && !durgun) video.play().catch(() => {});
  else video.pause();
}

function durDugmesi() {
  $('dur').textContent = durgun ? L('Filmleri oynat', 'Play films') : L('Filmleri durdur', 'Pause films');
}

function ciz() {
  document.documentElement.lang = dil;
  document.title = L('ori | Sektör demoları', 'ori | Industry demos');
  document.querySelectorAll('[data-en]').forEach(n => {
    n.dataset.tr ??= n.innerHTML;
    n.innerHTML = L(n.dataset.tr, n.dataset.en);
  });
  document.querySelectorAll('[data-en-aria]').forEach(n => {
    n.dataset.trAria ??= n.getAttribute('aria-label');
    n.setAttribute('aria-label', L(n.dataset.trAria, n.dataset.enAria));
  });
  document.querySelectorAll('.lang-switch button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === dil)));
  filmGoz.disconnect();
  kartGoz.disconnect();
  const gelenler = new Set([...document.querySelectorAll('.vt.geldi')].map(n => n.id));
  $('liste').innerHTML = SEKTORLER.map(x => `<a href="#${x.id}">${L(...x.ad)}</a>`).join('');
  $('vitrin').innerHTML = SEKTORLER.map(kart).join('');
  document.querySelectorAll('.vt').forEach(n => { if (gelenler.has(n.id)) n.classList.add('geldi'); else kartGoz.observe(n); });
  document.querySelectorAll('.vt video').forEach(v => filmGoz.observe(v));
  durDugmesi();
}

document.querySelectorAll('.lang-switch button').forEach(b => b.addEventListener('click', () => {
  dil = b.dataset.lang;
  yaz('ori-lang', dil);
  ciz();
}));
$('dur').addEventListener('click', () => {
  durgun = !durgun;
  durDugmesi();
  document.querySelectorAll('.vt video').forEach(oynat);
});

const menu = document.querySelector('.menu-toggle');
menu.addEventListener('click', () => menu.setAttribute('aria-expanded', String($('nav').classList.toggle('open'))));

$('year').textContent = new Date().getFullYear();
ciz();
// Kartlar sonradan çizildiği için #emlak gibi bağlantılara burada gidilir
if (SEKTORLER.some(x => x.id === location.hash.slice(1))) $(location.hash.slice(1)).scrollIntoView();
