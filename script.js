// ---------- Dil (TR / EN) ----------
// Türkçe metinler doğrudan index.html içinde durur; İngilizce karşılıklar burada.
const EN = {
  'meta.title': 'ori | Websites, business software and video ads',
  'meta.description': 'We build websites, control panels, online shops and video ads for businesses. Try working demos for twelve industries.',
  'meta.ogDescription': 'We build websites, control panels, online shops and video ads for businesses. Try working demos for twelve industries.',

  'aria.brand': 'ori home',
  'aria.nav': 'Main menu',
  'aria.visual': 'Screens from the demos: website, control panel and video ad',

  'hero.title': 'Websites and software that <span class="gradient-text">make work easier.</span>',
  'hero.lead': 'We make the website your customers visit, the control panel you run things from, and your video ads. Whatever your industry.',
  'hero.cta': 'Explore the demos <span>↗</span>',
  'hero.more': 'Tell us about your project',

  'services.title': 'What we do',
  'services.lead': 'You can just have a website made, or have us do all of it.',

  's1.title': 'Websites',
  's1.text': 'Customers open it on their phone, find what they need and place an order or booking themselves. In more than one language if you like.',
  's1.link': 'Browse sample sites <span>↗</span>',

  's2.title': 'Control panels and software',
  's2.text': 'Orders, stock, calendar and customer records are on one screen. No more checking a notebook, your messages and a spreadsheet.',
  's2.link': 'Try a panel <span>↗</span>',

  's3.title': 'Online shops',
  's3.text': 'Sell your products online too. When something sells in the shop, the site’s stock goes down as well.',
  's3.link': 'Visit a sample shop <span>↗</span>',

  's4.title': 'Video ads',
  's4.text': '15-second videos with a voice-over. Use them on Instagram, TikTok and your own site.',
  's4.link': 'Watch a video <span>↗</span>',

  's5.title': 'AI assistants',
  's5.text': 'It answers common questions, sorts incoming messages and prepares reports. You decide what it can do on its own.',
  's5.link': 'Ask if it would help you <span>↗</span>',

  's6.title': 'Need something else?',
  's6.text': 'Which job takes up most of your time? Write to us and we’ll tell you whether we can help.',
  's6.link': 'Write to us <span>↗</span>',

  'approach.title': 'We learn your business first',
  'approach.text': 'Who takes the orders, who counts the stock, what do customers ask most? We design the screens around those answers.',

  'p1.title': 'Easy for your team',
  'p1.text': 'If you call it a “job card”, the screen says “job card” too.',

  'p2.title': 'Fits the phone and the computer',
  'p2.text': 'You and your customers can do everything from a phone too. Use the switch to compare.',
  'view.pc': 'On a computer',
  'view.phone': 'On a phone',
  'aria.view': 'Screen size',

  'p3.title': 'No extra buttons',
  'p3.text': 'We leave out what you won’t use, so the screen stays clear.',

  'demos.title': 'Try before you buy',
  'demos.text': 'We built a working example for twelve industries. Place an order, book a visit, then see what the business sees.',
  'demos.link': 'Explore the demos <span>↗</span>',

  'process.title': 'How we work',
  'process.lead': 'Four steps from your first message to launch day.',

  'step1.title': 'We talk',
  'step1.text': 'You tell us what you do and what takes up most of your time.',

  'step2.title': 'We agree the plan',
  'step2.text': 'We settle what will be built, how long it takes and the price before starting.',

  'step3.title': 'We show you the first screens',
  'step3.text': 'You click around, and we fix whatever you don’t like.',

  'step4.title': 'We go live',
  'step4.text': 'Your site opens and we show your team how to use everything.',

  'contact.title': 'Let’s talk about your project',
  'contact.lead': 'A few sentences about what you do and what you need is enough.',
  'contact.label': 'Email',

  'form.name': 'Your name',
  'form.namePh': 'Enter your name',
  'form.email': 'Your email address',
  'form.emailPh': 'you@example.com',
  'form.service': 'What would you like us to make?',
  'form.message': 'Tell us about your business and what you need',
  'form.messagePh': 'For example: we take orders by phone and want to take them online too.',
  'form.submit': 'Send message <span>↗</span>',
  'form.note': 'Your message opens ready to send in your email app. If you don’t have one, copy it and send it to orwinyath@gmail.com.',
  'form.copy': 'Copy message',
  'form.status': 'Opening your email app...',
  'form.copied': 'Message copied. Send it to orwinyath@gmail.com.',
  'form.copyFailed': 'Could not copy. Please write to orwinyath@gmail.com.',

  'opt.ai': 'AI assistant',
  'opt.software': 'Control panel or software',
  'opt.web': 'Website',
  'opt.ecom': 'Online shop',
  'opt.ads': 'Video ad',
  'opt.other': 'Other / Not sure yet',

  'mail.subject': 'ori website',
  'mail.name': 'Name',
  'mail.email': 'Email',
  'mail.topic': 'Topic',
  'mail.project': 'Project'
};

const TR_EXTRA = {
  'form.status': 'E-posta uygulamanız açılıyor...',
  'form.copied': 'Mesaj kopyalandı. orwinyath@gmail.com adresine gönderebilirsiniz.',
  'form.copyFailed': 'Kopyalanamadı. Lütfen orwinyath@gmail.com adresine yazın.',
  'mail.subject': 'ori web sitesi',
  'mail.name': 'Ad',
  'mail.email': 'E-posta',
  'mail.topic': 'Konu',
  'mail.project': 'Proje'
};

const STORAGE_KEY = 'ori-lang';
const metaDesc = document.querySelector('meta[name="description"]');
const ogTitle = document.querySelector('meta[property="og:title"]');
const ogDesc = document.querySelector('meta[property="og:description"]');

// Sayfadaki Türkçe orijinalleri sakla
const textNodes = document.querySelectorAll('[data-i18n]');
const phNodes = document.querySelectorAll('[data-i18n-ph]');
const ariaNodes = document.querySelectorAll('[data-i18n-aria]');
textNodes.forEach(n => { n.dataset.tr = n.innerHTML; });
phNodes.forEach(n => { n.dataset.trPh = n.placeholder; });
ariaNodes.forEach(n => { n.dataset.trAria = n.getAttribute('aria-label'); });
const TR_META = { title: document.title, description: metaDesc.content, ogTitle: ogTitle.content, ogDescription: ogDesc.content };

let currentLang = 'tr';
const t = key => (currentLang === 'en' ? EN[key] : TR_EXTRA[key]) ?? key;

function detectLanguage() {
  // 1) Bağlantıda ?lang=en / ?lang=tr varsa onu kullan
  const fromUrl = new URLSearchParams(location.search).get('lang');
  if (fromUrl === 'tr' || fromUrl === 'en') return fromUrl;
  // 2) Ziyaretçi daha önce menüden seçtiyse onu hatırla
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'tr' || saved === 'en') return saved;
  } catch (e) { /* depolama kapalı olabilir */ }
  // 3) Konum: Türkiye saat dilimindeyse Türkçe
  const tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || '');
  if (tz === 'Europe/Istanbul' || tz === 'Asia/Istanbul') return 'tr';
  // 4) Tarayıcı dili Türkçeyse Türkçe, diğer herkes için İngilizce
  const langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
  return langs.some(l => /^tr\b/i.test(l)) ? 'tr' : 'en';
}

function applyLanguage(lang) {
  currentLang = lang === 'en' ? 'en' : 'tr';
  const en = currentLang === 'en';
  document.documentElement.lang = currentLang;

  textNodes.forEach(n => { n.innerHTML = en ? (EN[n.dataset.i18n] ?? n.dataset.tr) : n.dataset.tr; });
  phNodes.forEach(n => { n.placeholder = en ? (EN[n.dataset.i18nPh] ?? n.dataset.trPh) : n.dataset.trPh; });
  document.querySelectorAll('img[data-shot]').forEach(n => { n.src = n.src.replace(/-(tr|en)\.webp$/, `-${currentLang}.webp`); });
  ariaNodes.forEach(n => { n.setAttribute('aria-label', en ? (EN[n.dataset.i18nAria] ?? n.dataset.trAria) : n.dataset.trAria); });

  document.title = en ? EN['meta.title'] : TR_META.title;
  metaDesc.content = en ? EN['meta.description'] : TR_META.description;
  ogTitle.content = en ? EN['meta.title'] : TR_META.ogTitle;
  ogDesc.content = en ? EN['meta.ogDescription'] : TR_META.ogDescription;

  oriMenu(currentLang);

  document.querySelectorAll('.lang-switch button').forEach(b => {
    b.setAttribute('aria-pressed', String(b.dataset.lang === currentLang));
  });
  document.getElementById('formStatus').textContent = '';
}

document.querySelectorAll('.lang-switch button').forEach(button => {
  button.addEventListener('click', () => {
    applyLanguage(button.dataset.lang);
    try { localStorage.setItem(STORAGE_KEY, currentLang); } catch (e) { /* yoksay */ }
  });
});

applyLanguage(detectLanguage());

// ---------- İletişim formu ----------
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const RECIPIENT = 'orwinyath@gmail.com';

function buildMessage() {
  const form = new FormData(contactForm);
  return {
    subject: `${t('mail.subject')} — ${form.get('service')}`,
    body: `${t('mail.name')}: ${form.get('name')}\n${t('mail.email')}: ${form.get('email')}\n${t('mail.topic')}: ${form.get('service')}\n\n${t('mail.project')}:\n${form.get('message')}`
  };
}

contactForm.addEventListener('submit', event => {
  event.preventDefault();
  const { subject, body } = buildMessage();
  formStatus.textContent = t('form.status');
  window.location.href = `mailto:${RECIPIENT}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

// E-posta uygulaması olmayan ziyaretçiler için
document.getElementById('copyMessage').addEventListener('click', async () => {
  if (!contactForm.reportValidity()) return;
  const { subject, body } = buildMessage();
  try {
    await navigator.clipboard.writeText(`${subject}\n\n${body}`);
    formStatus.textContent = t('form.copied');
  } catch (e) {
    formStatus.textContent = t('form.copyFailed');
  }
});

// Demolardan gelen ziyaretçi için formu hazırla (?demo=restoran-yazilim)
const DEMO_SECTORS = {
  restoran: ['Restoran & fast-food', 'Restaurants & fast food'],
  guzellik: ['Güzellik & bakım', 'Beauty & care'],
  perakende: ['Mağaza & e-ticaret', 'Retail & e-commerce'],
  klinik: ['Klinik & sağlık', 'Clinics & health'],
  emlak: ['Emlak', 'Real estate'],
  turizm: ['Otel & turizm', 'Hotels & tourism'],
  kimya: ['Kimya & hammadde', 'Chemicals & raw materials'],
  uretim: ['Üretici firma', 'Manufacturing'],
  oto: ['Oto servis', 'Car service'],
  spor: ['Spor & pilates stüdyosu', 'Fitness & Pilates studio'],
  kurs: ['Kurs merkezi', 'Course centre'],
  dugun: ['Düğün & davet mekânı', 'Wedding venue']
};
const [demoSector, demoKind] = (new URLSearchParams(location.search).get('demo') || '').split('-');
if (Object.hasOwn(DEMO_SECTORS, demoSector)) {
  const site = demoKind === 'site';
  const [tr, en] = DEMO_SECTORS[demoSector];
  document.getElementById('service').selectedIndex = site ? 0 : 1;
  document.getElementById('message').value = currentLang === 'en'
    ? `I tried your ${en} demo and would like something similar for my business.\n`
    : `${tr} demonuzu gezdim, işletmem için benzerini istiyorum.\n`;
}

// Açılıştaki video: hareket azaltma açıksa ya da ekranda değilse oynamaz
const heroFilm = document.querySelector('.hv-film');
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData) {
  new IntersectionObserver(([k]) => (k.isIntersecting ? heroFilm.play().catch(() => {}) : heroFilm.pause())).observe(heroFilm);
}

// Aynı ekranın bilgisayarda ve telefonda nasıl göründüğü
const viewSwitch = document.querySelector('.gor-dugme');
viewSwitch.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  viewSwitch.querySelectorAll('button').forEach(n => n.setAttribute('aria-pressed', String(n === b)));
  document.querySelector('.approach-art').dataset.gor = b.dataset.gor;
});
