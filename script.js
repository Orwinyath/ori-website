// ---------- Metinler ----------
// Türkçesi doğrudan index.html içinde, İngilizcesi burada; Rusçası ve Arapçası dil/site.ru.js ve dil/site.ar.js içinde.
const { L } = ORI_DIL;
const EN = {
  'meta.title': 'ori | Websites, business software and advertising',
  'meta.description': 'We build websites, control panels, online shops and ads for businesses. Try working demos for twelve industries.',
  'meta.ogDescription': 'We build websites, control panels, online shops and ads for businesses. Try working demos for twelve industries.',

  'aria.brand': 'ori home',
  'aria.nav': 'Main menu',
  'aria.visual': 'Screens from the demos: website, control panel and video ad',

  'hero.title': 'Digital Solutions &amp; <span class="gradient-text">Software Studio</span>',
  'hero.lead': 'We create web experiences, custom software, digital advertising and smart automation for businesses across industries.',

  'brand.label': 'Our approach',
  'brand.title': 'Every business has different needs. The solution should be different too.',
  'brand.text': 'Take a step into the digital world with us.',
  'hero.cta': 'Explore the demos <span>↗</span>',
  'hero.more': 'Tell us about your project',

  'services.title': 'What we do',
  'services.lead': 'You can just have a website made, or have us do all of it.',

  's1.title': 'Websites',
  's1.text': 'Customers open it on their phone, find what they need and place an order or booking themselves. If you like, it comes in Turkish, English, Russian and Arabic.',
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

  's7.title': 'Google Ads and Maps',
  's7.text': 'We put your business on Google Maps and run your ads. Customers go from there to your site. We can also set up email with your business name.',
  's7.link': 'See what we do <span>↗</span>',

  's5.title': 'AI assistants',
  's5.text': 'It reads each message and writes a reply, which goes to the customer once you approve it. If you want it to answer simple questions like your address and opening hours by itself, you can allow that too. In the evening it sums up how many orders came in and what is running low.',
  's5.link': 'Ask if it would help you <span>↗</span>',

  'yz.aria': 'Example: a customer’s message and a reply waiting for your approval',
  'yz.from': 'Customer, 22:47',
  'yz.ask': 'Hello, has the order I placed on Friday been shipped?',
  'yz.draft': 'Reply waiting for your approval',
  'yz.reply': 'Hello, your order went to the courier at 14:20 today. The tracking number is 4471 2083.',
  'yz.send': 'Send',
  'yz.edit': 'Edit',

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

  'care.title': 'After launch',
  'care.lead': 'We support you for a year after launch day at no extra charge. After that, the fee is set by agreement.',
  'c1.title': 'If something stops working',
  'c1.text': 'You write to info@ori.software, and we look into it and fix it.',
  'c2.title': 'Panel training',
  'c2.text': 'We show you how to use the panel at handover. Later training isn’t part of support.',
  'c3.title': 'When the year is up',
  'c3.text': 'We talk about the price of support before the year ends. Whether to carry on is up to you.',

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
  'form.note': 'Your message reaches us by email, and we reply to the address you enter. <a href="gizlilik.html">Read how we use your details.</a>',
  'form.copy': 'Copy message',
  'form.status': 'Sending...',
  'form.failed': 'Your message couldn’t be sent. You can copy it with the button below and email it to info@ori.software.',
  'sent.title': 'We’ve got your message',
  'sent.text': 'We’ll reply to the email address you entered. If you don’t see it, check your spam folder too.',
  'form.copied': 'Message copied. Send it to info@ori.software.',
  'form.copyFailed': 'Could not copy. Please write to info@ori.software.',

  'opt.ai': 'AI assistant',
  'opt.software': 'Control panel or software',
  'opt.web': 'Website',
  'opt.ecom': 'Online shop',
  'opt.google': 'Google Ads and Maps',
  'opt.mail': 'Business email',
  'opt.ads': 'Video ad',
  'opt.other': 'Other / Not sure yet',

  'mail.subject': 'ori website',
  'mail.name': 'Name',
  'mail.email': 'Email',
  'mail.topic': 'Topic',
  'mail.project': 'Project'
};

const TR_EXTRA = {
  'form.status': 'Gönderiliyor...',
  'form.failed': 'Mesajınız gönderilemedi. Aşağıdaki düğmeyle kopyalayıp info@ori.software adresine yollayabilirsiniz.',
  'form.copied': 'Mesaj kopyalandı. info@ori.software adresine gönderebilirsiniz.',
  'form.copyFailed': 'Kopyalanamadı. Lütfen info@ori.software adresine yazın.',
  'mail.subject': 'ori web sitesi',
  'mail.name': 'Ad',
  'mail.email': 'E-posta',
  'mail.topic': 'Konu',
  'mail.project': 'Proje'
};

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

const t = key => L(TR_EXTRA[key], EN[key]);

function ciz() {
  textNodes.forEach(n => { n.innerHTML = L(n.dataset.tr, EN[n.dataset.i18n]); });
  phNodes.forEach(n => { n.placeholder = L(n.dataset.trPh, EN[n.dataset.i18nPh]); });
  ariaNodes.forEach(n => { n.setAttribute('aria-label', L(n.dataset.trAria, EN[n.dataset.i18nAria])); });
  // Demolardan ekran görüntüleri: gorseller/oto/vitrin-panel-tr.webp
  document.querySelectorAll('img[data-shot]').forEach(n => { n.src = n.src.replace(/-[a-z]{2}\.webp$/, `-${ORI_DIL.kod}.webp`); });

  document.title = L(TR_META.title, EN['meta.title']);
  metaDesc.content = L(TR_META.description, EN['meta.description']);
  ogTitle.content = L(TR_META.ogTitle, EN['meta.title']);
  ogDesc.content = L(TR_META.ogDescription, EN['meta.ogDescription']);

  oriMenu();
  formStatus.textContent = '';
  copyButton.hidden = true;
}

// ---------- İletişim formu ----------
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const copyButton = document.getElementById('copyMessage');
// Mesajları info@ori.software adresine Web3Forms iletir. Anahtar gizli değildir, sayfada görünmesi sorun olmaz.
// Yenisi web3forms.com adresinden aynı e-postayla alınır. Boşken form mesajı kopyalatır.
const FORM_ANAHTARI = 'c948d482-6645-4e86-9aa3-f12fcdd5fd3d';

function buildMessage() {
  const form = new FormData(contactForm);
  return {
    subject: `${t('mail.subject')} — ${form.get('service')}`,
    body: `${t('mail.name')}: ${form.get('name')}\n${t('mail.email')}: ${form.get('email')}\n${t('mail.topic')}: ${form.get('service')}\n\n${t('mail.project')}:\n${form.get('message')}`
  };
}

async function gonder() {
  if (!FORM_ANAHTARI) throw new Error('Web3Forms anahtarı yok');
  const form = new FormData(contactForm), konu = contactForm.elements.service.selectedOptions[0].dataset.tr;
  const cevap = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    // Bize gelen mail her dilde aynı görünsün diye konu Türkçe yazılır; yanıtla deyince ziyaretçinin adresi çıkar
    body: JSON.stringify({
      access_key: FORM_ANAHTARI, from_name: 'ori.software', subject: `Siteden mesaj: ${konu}`,
      name: form.get('name'), email: form.get('email'), Konu: konu, Dil: ORI_DIL.diller[ORI_DIL.kod][0], message: form.get('message')
    }),
    signal: AbortSignal.timeout(20000)
  });
  if (!cevap.ok || !(await cevap.json()).success) throw new Error(`Web3Forms ${cevap.status}`);
}

contactForm.addEventListener('submit', async event => {
  event.preventDefault();
  const dugme = contactForm.querySelector('.submit-button'), bitti = document.getElementById('formSent');
  if (dugme.disabled) return;
  dugme.disabled = true;
  copyButton.hidden = true;
  formStatus.textContent = t('form.status');
  try {
    await gonder();
    contactForm.hidden = true;
    bitti.hidden = false;
    bitti.focus();
  } catch (e) {
    console.error(e);
    formStatus.textContent = t('form.failed');
    copyButton.hidden = false;
  }
  dugme.disabled = false;
});

// Mesaj gönderilemezse ziyaretçi yazdığını kaybetmesin
copyButton.addEventListener('click', async () => {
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
function demodanGelen() {
  const [sektor, tur] = (new URLSearchParams(location.search).get('demo') || '').split('-');
  if (!Object.hasOwn(DEMO_SECTORS, sektor)) return;
  const [tr, en] = DEMO_SECTORS[sektor];
  document.getElementById('service').selectedIndex = tur === 'site' ? 0 : 1;
  document.getElementById('message').value = L(`${tr} demonuzu gezdim, işletmem için benzerini istiyorum.\n`, `I tried your ${en} demo and would like something similar for my business.\n`);
}

// Reklam sayfasından gelen ziyaretçi (?konu=google)
function reklamdanGelen() {
  const secenek = document.querySelector('#service option[data-konu]');
  if (new URLSearchParams(location.search).get('konu') !== secenek.dataset.konu) return;
  secenek.selected = true;
  document.getElementById('message').value = L('İşletmemin adı ve ilçesi: ', 'My business name and district: ');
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

ORI_DIL.hazirsa(() => { ciz(); demodanGelen(); reklamdanGelen(); });
document.querySelector('.lang-switch').addEventListener('click', e => {
  const b = e.target.closest('[data-lang]');
  if (b) ORI_DIL.sec(b.dataset.lang, ciz);
});
