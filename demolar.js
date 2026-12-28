// Demo vitrini. Kartların metni ve bağlantıları demolar.html içinde; burada dil, ekran görüntüleri ve videolar ayarlanır.
const kartlar = [...document.querySelectorAll('.vt')];
const kartVar = id => kartlar.some(k => k.id === id);

// Eski demo bağlantıları (#restoran-yazilim, #restoran-site) yeni sayfalara gitsin
const [eskiSektor, eskiTur] = location.hash.slice(1).split('-');
if (eskiTur && kartVar(eskiSektor)) {
  location.replace(`demo/${eskiSektor}.html#${eskiTur === 'site' ? 'site' : 'panel'}`);
}

const $ = id => document.getElementById(id);
const { L } = ORI_DIL;

const azHareket = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;
let durgun = Boolean(azHareket);

// Kartlar ve demolar hangi ekranda gösterilsin? Başta ziyaretçinin kendi cihazı seçilidir.
const cihaz = () => (innerWidth > 900 ? 'bilgisayar' : 'telefon');
let ekran = ['bilgisayar', 'telefon'].find(x => x === new URLSearchParams(location.search).get('gorunum')) || cihaz();

function kartiHazirla(k) {
  const tel = ekran === 'telefon', { marka } = k.dataset;
  const sayfa = `demo/${k.id}.html${ekran === cihaz() ? '' : `?gorunum=${ekran}`}`;
  k.classList.toggle('tel', tel);
  k.querySelector('.vt-ac').href = sayfa;
  k.querySelector('.vt-film').href = `${sayfa}#film`;
  [['site', L('web sitesi', 'website')], ['panel', L('yönetim paneli', 'control panel')]].forEach(([tur, ad]) => {
    const a = k.querySelector(`.vt-${tur}`), img = a.querySelector('img');
    a.href = `${sayfa}#${tur}`;
    img.src = `gorseller/${k.id}/vitrin-${tel ? 'telefon-' : ''}${tur}-${ORI_DIL.kod}.webp`;
    [img.width, img.height] = tel ? [585, 1266] : [1120, 700];
    img.alt = `${marka}: ${ad}`;
  });
}

const filmGoz = new IntersectionObserver(kayitlar => kayitlar.forEach(k => {
  k.target.dataset.gorunur = k.isIntersecting ? '1' : '';
  oynat(k.target);
}), { threshold: .35 });
const kartGoz = new IntersectionObserver(kayitlar => kayitlar.forEach(k => {
  if (k.isIntersecting) { k.target.classList.add('geldi'); kartGoz.unobserve(k.target); }
}), { threshold: .12 });

kartlar.forEach(k => { kartGoz.observe(k); filmGoz.observe(k.querySelector('video')); });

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
  oriMenu();
  document.title = L('ori | Sektör demoları', 'ori | Industry demos');
  document.querySelectorAll('[data-en]').forEach(n => {
    n.dataset.tr ??= n.innerHTML;
    n.innerHTML = L(n.dataset.tr, n.dataset.en);
  });
  document.querySelectorAll('[data-en-aria]').forEach(n => {
    n.dataset.trAria ??= n.getAttribute('aria-label');
    n.setAttribute('aria-label', L(n.dataset.trAria, n.dataset.enAria));
  });
  kartlar.forEach(kartiHazirla);
  document.querySelectorAll('[data-ekran]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.ekran === ekran)));
  durDugmesi();
}

$('ekran').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b) { ekran = b.dataset.ekran; ciz(); }
});
// Geri tuşuyla dönüldüğünde ya da pencere daraldığında bağlantılar doğru görünüme gitsin
matchMedia('(max-width:900px)').addEventListener('change', () => ciz());
document.querySelector('.lang-switch').addEventListener('click', e => {
  const b = e.target.closest('[data-lang]');
  if (b) ORI_DIL.sec(b.dataset.lang, ciz);
});
$('dur').addEventListener('click', () => {
  durgun = !durgun;
  durDugmesi();
  document.querySelectorAll('.vt video').forEach(oynat);
});

ORI_DIL.hazirsa(() => {
  ciz();
  // Dil ve ekran seçimi kartların boyunu değiştirebilir, #emlak gibi bağlantılara yeniden gidilir
  if (kartVar(location.hash.slice(1))) $(location.hash.slice(1)).scrollIntoView();
});
