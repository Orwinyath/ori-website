// Demo vitrini: her kart, sektörün kendi sayfasındaki siteye, panele ve filme açılır.
const SEKTORLER = [
  { id: 'restoran', marka: 'Kor Burger', ad: ['Restoran', 'Restaurants'],
    metin: ['Müşteri masadaki karekodu okutuyor, yemeğin içinde ne olduğunu ve kaç kalori olduğunu görüyor. Fiyatı ve biten ürünü telefonunuzdan değiştiriyorsunuz, menüyü yeniden bastırmıyorsunuz.', 'Guests scan the code on the table and see what’s in a dish and how many calories it has. You change prices and mark dishes sold out from your phone, with nothing to reprint.'] },
  { id: 'guzellik', marka: 'Ayna', ad: ['Güzellik', 'Beauty'],
    metin: ['Müşteri kuaförünü ve saatini kendisi seçiyor, randevu deftere düşüyor. Bir gün önce hatırlatma mesajı gidiyor.', 'Clients pick their stylist and time themselves, and it goes in the appointment book. A reminder goes out the day before.'] },
  { id: 'perakende', marka: 'Raf', ad: ['Mağaza', 'Retail'],
    metin: ['Dükkân ve site aynı stoktan satıyor. Son vazo dükkânda satıldıysa sitede de tükendi yazıyor.', 'The shop and the website sell from the same stock. If the last vase sells in the shop, the site says sold out.'] },
  { id: 'klinik', marka: 'Duru Diş', ad: ['Klinik', 'Clinics'],
    metin: ['Hasta internetten randevu alıyor, bir gün önce giden mesaja geleceğini yazıyor. Gelemeyen olursa saatini bekleyen hastaya öneriyorsunuz.', 'Patients book online and reply to the message the day before. If someone can’t make it, you offer the slot to a patient who is waiting.'] },
  { id: 'emlak', marka: 'Eşik', ad: ['Emlak', 'Real estate'],
    metin: ['Müşteri evin kusurunu da toplam masrafını da ilanda görüyor, boş saatinizden gün seçiyor. Gezenlerin ne dediği her cuma ev sahibine gidiyor.', 'Buyers see the home’s faults and the full cost on the listing, then pick one of your free times. What visitors said goes to the owner every Friday.'] },
  { id: 'turizm', marka: 'Koyak', ad: ['Otel', 'Hotels'],
    metin: ['Misafir tarihini seçince yalnız boş odaların anahtarı duvarda kalıyor. Odayı sizden ayırtıyor, komisyon ödemiyorsunuz.', 'When guests pick their dates, only the keys of the free rooms stay on the wall. They book with you, so there’s no commission.'] },
  { id: 'kimya', marka: 'Pervane Kimya', ad: ['Kimya ve hammadde', 'Chemicals and raw materials'],
    metin: ['Fabrikanın satın almacısı ürünü seçip fiyat istiyor, siz aynı gün teklif gönderiyorsunuz. Lot, son kullanma tarihi ve sevkiyat da aynı ekranda.', 'A factory buyer picks the products and asks for a price, and you quote the same day. Lots, expiry dates and deliveries are on the same screen.'] },
  { id: 'uretim', marka: 'Tellak', ad: ['Üretici firma', 'Manufacturers'],
    metin: ['Evine alan tek tek, dükkânında satan koliyle sipariş veriyor. Hangi partinin hâlâ kuruduğunu, hangisinin satışa hazır olduğunu ekrandan görüyorsunuz.', 'Households buy single bars, shops order by the case. The screen shows which batch is still curing and which is ready to sell.'] },
  { id: 'oto', marka: 'Rölanti', ad: ['Oto servis', 'Car service'],
    metin: ['Araç sahibi fiyatı görüp randevu alıyor. Başka bir iş çıkarsa fotoğrafını gönderiyorsunuz, müşteri telefondan onaylamadan usta başlamıyor.', 'Drivers see the price and book. If something else comes up you send a photo, and the mechanic doesn’t start until they approve it.'] },
  { id: 'spor', marka: 'Esne', ad: ['Spor ve pilates stüdyosu', 'Fitness and Pilates studios'],
    metin: ['Üye dersini ve salondaki yerini seçiyor. Siz kimin geldiğini, kimin paketinin bitmek üzere olduğunu görüyorsunuz.', 'Members choose a class and their spot in the room. You see who turned up and whose pack is about to run out.'] },
  { id: 'dugun', marka: 'Narlıbağ', ad: ['Düğün ve davet mekânı', 'Wedding and event venues'],
    metin: ['Çift boş günü takvimden seçiyor, davetli sayısını ayarlayınca fiyat çıkıyor, masalar krokiye diziliyor. Yağmur yağacaksa salona geçtiğinizi mutfağa ve servise panelden haber veriyorsunuz.', 'Couples pick a free day, set the guest count and get a price while the tables line up on the plan. If rain is coming, you tell the kitchen and the drivers from the panel.'] },
  { id: 'kurs', marka: 'Köprü Dil', ad: ['Kurs merkezi', 'Course centres'],
    metin: ['Siteye giren seviye testini çözüyor, ücretsiz deneme dersine yazılıyor. Kimi arayacağınız, derse kimin gelmediği, hangi taksitin geciktiği sizin ekranınızda.', 'Visitors take the level test and sign up for a free trial. Your screen shows who to call, who missed class and which instalment is late.'] }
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

// Kartlar ve demolar hangi ekranda gösterilsin? Başta ziyaretçinin kendi cihazı seçilidir.
const cihaz = () => (innerWidth > 900 ? 'bilgisayar' : 'telefon');
let ekran = ['bilgisayar', 'telefon'].find(x => x === new URLSearchParams(location.search).get('gorunum')) || cihaz();

const kart = (x, i) => {
  const tel = ekran === 'telefon';
  const sayfa = `demo/${x.id}.html${ekran === cihaz() ? '' : `?gorunum=${ekran}`}`;
  const yol = `gorseller/${x.id}/`;
  const film = x.id === 'klinik' ? L('Tanıtım videosu', 'Info video') : L('Reklam videosu', 'Video ad');
  return `
  <article class="vt vt-${x.id}${i % 2 ? ' ters' : ''}${tel ? ' tel' : ''}" id="${x.id}" aria-labelledby="ad-${x.id}">
    <div class="vt-sahne">
      <a class="vt-site" href="${sayfa}#site"><img src="${yol}vitrin-${tel ? 'telefon-' : ''}site-${dil}.webp" ${tel ? 'width="585" height="1266"' : 'width="1120" height="700"'} alt="${x.marka}: ${L('web sitesi', 'website')}" ${i ? 'loading="lazy"' : ''} decoding="async"><span>${L('Web sitesi', 'Website')}</span></a>
      <a class="vt-panel" href="${sayfa}#panel"><img src="${yol}vitrin-${tel ? 'telefon-' : ''}panel-${dil}.webp" ${tel ? 'width="585" height="1266"' : 'width="1120" height="700"'} alt="${x.marka}: ${L('yönetim paneli', 'control panel')}" ${i ? 'loading="lazy"' : ''} decoding="async"><span>${L('Yönetim paneli', 'Control panel')}</span></a>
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
  const ad = durgun ? L('Videoları oynat', 'Play videos') : L('Videoları durdur', 'Pause videos');
  $('dur').innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${durgun ? 'M8 5v14l11-7z' : 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z'}"/></svg>`;
  $('dur').title = ad;
  $('dur').setAttribute('aria-label', ad);
}

function ciz() {
  document.documentElement.lang = dil;
  oriMenu(dil);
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
  document.querySelectorAll('[data-ekran]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.ekran === ekran)));
  durDugmesi();
}

$('ekran').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b) { ekran = b.dataset.ekran; ciz(); }
});
// Geri tuşuyla dönüldüğünde ya da pencere daraldığında bağlantılar doğru görünüme gitsin
matchMedia('(max-width:900px)').addEventListener('change', () => ciz());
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

ciz();
// Kartlar sonradan çizildiği için #emlak gibi bağlantılara burada gidilir
if (SEKTORLER.some(x => x.id === location.hash.slice(1))) $(location.hash.slice(1)).scrollIntoView();
