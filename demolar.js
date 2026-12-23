// ---------- Dil ----------
// Türkçe metinler demolar.html içinde, İngilizce karşılıklar aynı öğenin data-en özelliğinde durur.
// Seçim ana sayfayla aynı anahtarda saklanır.
const STORAGE_KEY = 'ori-lang';
let currentLang = detectLanguage();

const L = (tr, en) => (currentLang === 'en' ? en : tr);
// Demo fiyatları TL yazılır; İngilizcede örnek avro tutarı gösterilir (gerçek kur değildir).
const money = tl => (currentLang === 'en' ? `€${(tl / 50).toLocaleString('en-GB')}` : `₺${tl.toLocaleString('tr-TR')}`);
const percent = x => L(`%${Math.round(x * 100)}`, `${Math.round(x * 100)}%`);

function detectLanguage() {
  const fromUrl = new URLSearchParams(location.search).get('lang');
  if (fromUrl === 'tr' || fromUrl === 'en') return fromUrl;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'tr' || saved === 'en') return saved;
  } catch (e) { /* depolama kapalı olabilir */ }
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  if (tz === 'Europe/Istanbul' || tz === 'Asia/Istanbul') return 'tr';
  return (navigator.languages || [navigator.language || '']).some(l => /^tr\b/i.test(l)) ? 'tr' : 'en';
}

// ---------- Panel ----------
const SECTORS = [
  ['restoran', 'Restoran & fast-food', 'Restaurants & fast food'],
  ['guzellik', 'Güzellik & bakım', 'Beauty & care'],
  ['perakende', 'Mağaza & e-ticaret', 'Retail & e-commerce'],
  ['klinik', 'Klinik & sağlık', 'Clinics & health'],
  ['emlak', 'Emlak', 'Real estate'],
  ['turizm', 'Otel & turizm', 'Hotels & tourism']
];
const $ = id => document.getElementById(id);
const stage = $('stage');
const states = {};
let sector = 'restoran';
let kind = 'yazilim';
let notice = '';

function readHash() {
  const [s, k] = location.hash.slice(1).split('-');
  if (SECTORS.some(([id]) => id === s)) sector = s;
  kind = k === 'site' ? 'site' : 'yazilim';
}

function show(nextSector, nextKind) {
  sector = nextSector;
  kind = nextKind;
  notice = '';
  history.replaceState(null, '', `#${sector}-${kind}`);
  render();
}

function render() {
  stopAd();
  viewWatcher?.disconnect();
  document.documentElement.lang = currentLang;
  document.title = L('ori — Sektör demoları', 'ori — Industry demos');
  document.querySelectorAll('[data-en]').forEach(n => {
    n.dataset.tr ??= n.innerHTML;
    n.innerHTML = L(n.dataset.tr, n.dataset.en);
  });
  document.querySelectorAll('[data-en-aria]').forEach(n => {
    n.dataset.trAria ??= n.getAttribute('aria-label');
    n.setAttribute('aria-label', L(n.dataset.trAria, n.dataset.enAria));
  });
  document.querySelectorAll('.lang-switch button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === currentLang)));

  $('sectors').innerHTML = SECTORS.map(([id, tr, en]) => `<button type="button" role="tab" id="tab-${id}" aria-controls="demoMain" aria-selected="${id === sector}" tabindex="${id === sector ? 0 : -1}" data-sector="${id}">${L(tr, en)}</button>`).join('');
  $('kinds').innerHTML = [['yazilim', L('Yazılım ve altyapı', 'Software')], ['site', L('Web sitesi ve reklam', 'Website and ad')]].map(([id, name]) => `<button type="button" aria-pressed="${id === kind}" data-kind="${id}">${name}</button>`).join('');
  $('demoMain').setAttribute('aria-labelledby', `tab-${sector}`);

  const demo = (kind === 'site' ? WEBSITE : SOFTWARE)[sector];
  $('demoTitle').textContent = demo.title();
  $('demoText').textContent = demo.text();
  $('reset').hidden = kind === 'site';
  $('demoCta').href = `index.html?demo=${sector}-${kind}#iletisim`;
  stage.dataset.sector = sector;
  stage.dataset.kind = kind;
  if (kind === 'site') renderSite(demo); else renderSoftware();

  // Telefonda sektör şeridi yatay kayar; seçili olan görünür kalsın
  const list = $('sectors');
  const tab = $(`tab-${sector}`);
  list.scrollLeft = tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2;
}

function renderSoftware() {
  const demo = SOFTWARE[sector];
  const state = (states[sector] ??= demo.init());
  // Yeniden çizimden sonra klavye odağı aynı düğmede kalsın
  const focused = stage.contains(document.activeElement) ? document.activeElement.dataset : null;
  stage.innerHTML = `
    <figure class="phone-side"><figcaption>${demo.phoneName()}</figcaption><div class="phone"><div class="phone-screen">${demo.phone(state)}
      ${notice ? `<p class="phone-notice">${notice} <button type="button" data-goto>${L('İşletme ekranını gör', 'See the business screen')}</button></p>` : ''}</div></div></figure>
    <figure class="biz-side" tabindex="-1"><figcaption>${demo.bizName()}</figcaption><div class="biz">${demo.biz(state)}</div></figure>`;
  if (focused?.act) {
    const same = [...stage.querySelectorAll('[data-act]')].find(b => b.dataset.act === focused.act && b.dataset.arg === focused.arg && !b.disabled);
    (same || $('demoMain')).focus({ preventScroll: true });
  }
  $('live').textContent = notice;
}

stage.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.act) {
    notice = SOFTWARE[sector].act(states[sector], button.dataset.act, button.dataset.arg) || '';
    renderSoftware();
  } else if ('goto' in button.dataset) {
    const biz = stage.querySelector('.biz-side');
    biz.focus({ preventScroll: true });
    biz.scrollIntoView();
  } else if (button.dataset.jump) {
    const target = stage.querySelector(`[data-section="${button.dataset.jump}"]`);
    const view = stage.querySelector('.web-view');
    if (view.scrollHeight > view.clientHeight) view.scrollTo({ top: target.offsetTop, behavior: calm.matches ? 'auto' : 'smooth' });
    else target.scrollIntoView({ block: 'center' });
  } else if ('play' in button.dataset) {
    const film = stage.querySelector('.ad-film');
    const over = film ? film.ended : adScene >= 3;
    if (adTimer) stopAd(); else playAd(over ? 0 : adScene);
  }
});

// ---------- Web sitesi & reklam ----------
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let adTimer = null;
let adScene = 0;
let adWatcher = null;
let viewWatcher = null;
const SCENE = 2.25; // saniye

function renderSite(demo) {
  const [hook, line, offer, cta] = demo.ad();
  stage.innerHTML = `
    <figure class="web-side"><figcaption>${L('Web sitesi', 'Website')}</figcaption><div class="web"><div class="web-bar"><i></i><i></i><i></i><span>${demo.url}</span></div>
      <div class="web-view site-${sector}" tabindex="0" role="region" aria-label="${demo.brand}">${demo.site()}</div></div></figure>
    <figure class="ad-side"><figcaption>${sector === 'klinik' ? L('Bilgilendirme videosu, 9 saniye', 'Info video, 9 seconds') : L('Reklam videosu, 9 saniye', 'Video ad, 9 seconds')}</figcaption><div class="phone"><div class="ad site-${sector} ${demo.video ? 'has-film' : ''}" data-scene="0">
      ${demo.video ? `<video class="ad-film" src="${demo.video}" poster="${demo.poster}" muted playsinline preload="none" aria-hidden="true"></video>` : ''}
      <div class="ad-progress"><i></i><i></i><i></i><i></i></div>
      <p class="ad-hook">${hook}</p>${demo.video ? '' : `<div class="ad-art">${ART[sector]}</div>`}<p class="ad-line">${line}</p><p class="ad-offer">${offer}</p>
      <div class="ad-end"><b>${demo.brand}</b><span>${cta}</span></div></div></div>
      <button type="button" class="play" data-play></button></figure>`;
  adScene = 0;
  showScene();
  adWatcher = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting) return;
    adWatcher.disconnect();
    if (!calm.matches) playAd(0);
  }, { threshold: .6 });
  adWatcher.observe(stage.querySelector('.ad'));

  // Görünen bölümler belirir; arka plan çekimi yalnızca ekrandayken oynar
  viewWatcher = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) => {
    if (target.matches('video')) {
      if (isIntersecting && !calm.matches) target.play().catch(() => {}); else target.pause();
    } else if (isIntersecting) target.classList.add('is-seen');
  }), { threshold: .15 });
  stage.querySelectorAll('.w-reveal, [data-loop]').forEach(n => viewWatcher.observe(n));
}

function showScene() {
  const ad = stage.querySelector('.ad');
  if (!ad) return;
  ad.dataset.scene = adScene;
  ad.classList.toggle('is-playing', !!adTimer);
  ad.querySelectorAll('.ad-progress i').forEach((n, i) => { n.className = i < adScene ? 'done' : i === adScene ? 'now' : ''; });
  stage.querySelector('.play').textContent = adTimer ? L('Durdur', 'Pause') : adScene >= 3 && (stage.querySelector('.ad-film')?.ended ?? true) ? L('Yeniden izle', 'Watch again') : L('Oynat', 'Play');
}

function playAd(from) {
  adScene = from;
  const film = stage.querySelector('.ad-film');
  if (film) {
    // Sahneyi videonun kendi saati belirler; yavaş bağlantıda yazı görüntüden kopmaz
    if (film.ended) film.currentTime = 0;
    film.play().catch(() => { if (film.isConnected) stopAd(); });
    adTimer = setInterval(() => {
      if (film.ended) return stopAd();
      const scene = Math.min(3, Math.floor(film.currentTime / SCENE));
      if (scene !== adScene) { adScene = scene; showScene(); }
    }, 60);
  } else {
    adTimer = setInterval(() => {
      if (adScene >= 3) return stopAd();
      adScene++;
      showScene();
    }, SCENE * 1000);
  }
  showScene();
}

function stopAd() {
  adWatcher?.disconnect();
  clearInterval(adTimer);
  adTimer = null;
  stage.querySelector('.ad-film')?.pause();
  showScene();
}

// ---------- Kontroller ----------
$('sectors').addEventListener('click', event => {
  const tab = event.target.closest('[data-sector]');
  if (tab) { show(tab.dataset.sector, kind); $(`tab-${sector}`).focus({ preventScroll: true }); }
});
$('sectors').addEventListener('keydown', event => {
  const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
  if (!step) return;
  event.preventDefault();
  const i = SECTORS.findIndex(([id]) => id === sector);
  show(SECTORS[(i + step + SECTORS.length) % SECTORS.length][0], kind);
  $(`tab-${sector}`).focus({ preventScroll: true });
});
$('kinds').addEventListener('click', event => {
  const button = event.target.closest('[data-kind]');
  if (!button) return;
  show(sector, button.dataset.kind);
  $('kinds').querySelector(`[data-kind="${kind}"]`).focus({ preventScroll: true });
});
$('reset').addEventListener('click', () => { delete states[sector]; notice = ''; renderSoftware(); });
document.querySelectorAll('.lang-switch button').forEach(b => b.addEventListener('click', () => {
  currentLang = b.dataset.lang;
  notice = '';
  try { localStorage.setItem(STORAGE_KEY, currentLang); } catch (e) { /* yoksay */ }
  render();
}));
const menuButton = document.querySelector('.menu-toggle');
menuButton.addEventListener('click', () => menuButton.setAttribute('aria-expanded', String($('nav').classList.toggle('open'))));
window.addEventListener('hashchange', () => { readHash(); notice = ''; render(); });

$('year').textContent = new Date().getFullYear();
readHash();
render();
