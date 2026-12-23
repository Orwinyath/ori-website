// Demo vitrini: her kart, sektörün kendi sayfasındaki siteye, panele ve filme açılır.
const SEKTORLER = [
  { id: 'restoran', marka: 'Kor Burger', ad: ['Restoran', 'Restaurants'],
    metin: ['Müşteriniz telefondan siparişini verir, fiş mutfak ekranına düşer. Biten ürünü kapatırsınız, siteden de kalkar.', 'Customers order by phone and the ticket lands on the kitchen screen. Mark an item sold out and it leaves the site.'] },
  { id: 'guzellik', marka: 'Ayna', ad: ['Güzellik', 'Beauty'],
    metin: ['Müşteri uzmanını ve saatini seçer, randevu salonun takvimine işlenir. Bir gün önce hatırlatma mesajı gider.', 'Clients choose a stylist and a time, and the booking goes on the salon calendar. A reminder goes out the day before.'] },
  { id: 'perakende', marka: 'Raf', ad: ['Mağaza', 'Retail'],
    metin: ['Dükkân ve internet mağazası aynı stoktan satar. Son vazo dükkânda satıldıysa sitede de tükendi yazar.', 'The shop and the website sell from the same stock. If the last vase goes in store, the site says sold out.'] },
  { id: 'klinik', marka: 'Duru Diş', ad: ['Klinik', 'Clinics'],
    metin: ['Hasta internetten randevu alır, hatırlatmayı yanıtlar. Biri gelemeyecekse saati bekleyen hastaya önerirsiniz.', 'Patients book online and answer the reminder. If someone can’t come, you offer the slot to a patient who is waiting.'] },
  { id: 'emlak', marka: 'Eşik', ad: ['Emlak', 'Real estate'],
    metin: ['Alıcı evi gezer gibi inceler, kredi taksitini hesaplar, görme talebi bırakır. Siz kimi arayacağınızı tek listede görürsünüz.', 'Buyers look around the home, work out the mortgage and ask for a viewing. You see who to call in one list.'] },
  { id: 'turizm', marka: 'Koyak', ad: ['Otel', 'Hotels'],
    metin: ['Misafir tarihini seçip odasını doğrudan sizden ayırtır, komisyon ödemezsiniz. Hangi odanın hazır olduğunu kat görevlisi işaretler.', 'Guests pick dates and book directly with you, commission free. Housekeeping marks which rooms are ready.'] },
  { id: 'kimya', marka: 'Pervane Kimya', ad: ['Kimya ve hammadde', 'Chemicals and raw materials'],
    metin: ['Fabrikanın satın almacısı ürünü seçip fiyat ister, siz aynı gün teklif gönderirsiniz. Lot, son kullanma tarihi ve sevkiyat aynı ekranda.', 'A factory buyer picks products and asks for a price, and you quote the same day. Lots, expiry dates and deliveries sit on one screen.'] },
  { id: 'uretim', marka: 'Tellak', ad: ['Üretici firma', 'Manufacturers'],
    metin: ['Evine alan tek tek, dükkânında satan koliyle sipariş verir. İmalathanede hangi partinin kuruduğunu, hangisinin satışa hazır olduğunu görürsünüz.', 'Households buy single bars, shops order by the case. In the workshop you see which batch is curing and which is ready to sell.'] }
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
  const film = x.id === 'klinik' ? L('Tanıtım videosu', 'Info video') : L('Reklam videosu', 'Video ad');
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
  $('dur').textContent = durgun ? L('Videoları oynat', 'Play videos') : L('Videoları durdur', 'Pause videos');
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
