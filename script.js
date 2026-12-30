// ---------- Metinler ----------
// Türkçesi doğrudan index.html içinde, İngilizcesi burada; Rusçası ve Arapçası dil/site.ru.js ve dil/site.ar.js içinde.
const { L } = ORI_DIL;
const EN = {
  'meta.title': 'ori | Websites, custom software and digital advertising',
  'meta.description': 'We build websites, control panels, online shops and ads for businesses. Try working demos for twelve industries.',
  'meta.ogDescription': 'We build websites, control panels, online shops and ads for businesses. Try working demos for twelve industries.',

  'aria.brand': 'ori home',
  'aria.nav': 'Main menu',
  'aria.visual': 'Screens from the demos: website, control panel and video ad',

  'hero.title': 'Tell us about your business. <span class="gradient-text">We’ll work out what you really need.</span>',
  'hero.lead': 'A website, custom software, an online shop, advertising or automation… We start by listening to how your business runs, then build what fits.',

  'brand.label': 'Our approach',
  'brand.title': 'Every business has different needs. The solution should be different too.',
  'hero.cta': 'Try the working demos <span>↗</span>',
  'hero.more': 'Tell us about your project',

  'services.title': 'What we do',

  's1.title': 'Websites',
  's1.text': 'A website made just for you, in your business’s own identity, will help you reach more people online.',
  's1.link': 'See website examples <span>↗</span>',

  's2.title': 'Control panels and software',
  's2.text': 'Orders, stock, calendar and customer records are on one screen. No more checking a notebook, your messages and a spreadsheet.',
  's2.link': 'Open a control panel <span>↗</span>',

  's3.title': 'Online shops',
  's3.text': 'Sell your products online too. When something sells in the shop, the site’s stock goes down as well.',
  's3.link': 'Visit the shop <span>↗</span>',

  's4.title': 'Ads and social media',
  's4.text': 'We set up your social media pages and make your posts and videos, all in your own style.',
  's4.link': 'See the samples <span>↗</span>',

  's7.title': 'Google Ads and Maps',
  's7.text': 'We put your business on Google Maps and run your ads. Customers go from there to your site. We can also set up email with your business name.',
  's7.link': 'See what we do <span>↗</span>',

  's5.title': 'AI assistants',
  's5.text': 'It reads each message and writes a reply, which goes to the customer once you approve it. If you want it to answer simple questions like your address and opening hours by itself, you can allow that too. It takes order and stock details only from the programs we connect it to. In the evening it sums up how many orders came in and what is running low.',
  's5.link': 'Would this suit you? <span>↗</span>',

  'yz.aria': 'Example: a customer’s message and a reply waiting for your approval',
  'yz.label': 'Sample conversation',
  'yz.from': 'Customer, 22:47',
  'yz.ask': 'Hello, has the order I placed on Friday been shipped?',
  'yz.draft': 'Reply waiting for your approval',
  'yz.reply': 'Hello, your order went to the courier at 14:20 today. The tracking number is 4471 2083.',
  'yz.send': 'Send',
  'yz.edit': 'Edit',

  's6.title': 'Need something else?',
  's6.text': 'Which job takes up most of your time? Write to us and we’ll tell you whether we can help.',
  's6.link': 'Tell us about it and we’ll take a look <span>↗</span>',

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
  'demos.link': 'Try the working demos <span>↗</span>',

  'process.title': 'How we work',
  'process.lead': 'What happens between our first talk and launch day?',

  'step1.title': 'First, we listen',
  'step1.text': 'How does your business run, and where are you losing time today? We try to understand that first.',

  'step2.title': 'We settle the scope and the price',
  'step2.text': 'Before any work starts, we tell you clearly what will be done, how long it takes and what it costs.',

  'step3.title': 'You try the first version',
  'step3.text': 'We open it up to you. You tell us what’s missing or what you’d like changed, and we make the changes within the scope we agreed.',

  'step4.title': 'We launch and hand over',
  'step4.text': 'We put your website or software live and show your team how to use it.',

  'care.title': 'After launch',
  'care.lead': 'We support you for a year after launch day at no extra charge. After that, the fee is set by agreement.',
  'c1.title': 'Something not working?',
  'c1.text': 'If you notice a fault in anything we’ve launched, write to us. We fix faults covered by support at no extra charge.',
  'c4.title': 'Need a new feature?',
  'c4.text': 'We look at requests for new pages, modules or improvements separately. You get the scope and the price before we start.',
  'c5.title': 'Fees for outside services',
  'c5.text': 'The domain, hosting, text messages and similar third-party services are charged separately. Your quote lists each one you’ll need.',
  'c2.title': 'Panel training',
  'c2.text': 'At handover we show your team how to use the panel.',
  'c3.title': 'At the end of the year',
  'c3.text': 'If support is to continue, we tell you the fee for the new period before the year runs out. Whether to carry on is up to you.',

  'hs.turizm': 'Hotel',
  'hs.restoran': 'Restaurant',
  'hs.uretim': 'Manufacturer',
  'hs.oto': 'Car service',
  'aria.sectors': 'Which demo to show',
  'fit.title': 'If any of this sounds familiar',
  'fit.lead': 'Pick the one closest to you and see an example.',
  'f1.title': 'Customers can’t find you on Maps',
  'f1.text': 'We create your listing or fill in what’s missing, so directions, hours and phone number are right.',
  'f2.title': 'Your site doesn’t open properly on phones',
  'f2.text': 'We build you a new one that is easy to use on a phone. Open the examples on yours.',
  'f3.title': 'The phone rings for bookings while you’re working',
  'f3.text': 'Customers see the free times on your site and pick one. The booking appears in your calendar.',
  'f4.title': 'One order is in your messages, another in a notebook',
  'f4.text': 'Orders line up on one screen. You can see what to prepare and what to ship.',
  'f5.title': 'You reprint the menu or catalogue when prices change',
  'f5.text': 'You change the price in the panel, and the page behind the QR code shows the new one.',
  'f6.title': 'You don’t know what to post on Instagram',
  'f6.text': 'We tidy up your page and make your posts and videos.',
  'faq.title': 'Common questions',
  'faq.lead': 'If your question isn’t here, write to us.',
  'faq.link': 'Ask a question',
  'q1.q': 'How is the price set?',
  'q1.a': 'It depends on what you want. A one-page site takes far less work than a panel that tracks stock. Once we’ve heard what you need, we tell you what we’ll build, how long it takes and what it costs. We start when you approve.',
  'q2.q': 'Are the businesses in the demos real?',
  'q2.a': 'No, they were created as demos. The sites and panels do work, so you can place a sample order or book a visit.',
  'q3.q': 'My industry isn’t in the demos. Can you still do it?',
  'q3.a': 'Tell us what you do and we’ll look into it. The demos are there to give you an idea, and your screens are designed around your own work. If you need something we can’t do, we say so at the start.',
  'q8.q': 'Can it connect to the programs I already use?',
  'q8.a': 'That depends on the program, because it has to allow connections. Tell us which till, courier and text message services you use and we check them first. If one can’t be connected, we say so before we start.',
  'q4.q': 'We’re in another city or country. Is that a problem?',
  'q4.a': 'Not at all. We write by email and send you a link to the screens. You try them on your own phone or computer and tell us what you think.',
  'q5.q': 'Can my site be in more than one language?',
  'q5.a': 'Yes. This site and the demos open in Turkish, English, Russian and Arabic. Change the language in the menu above to see.',
  'q6.q': 'Whose name are the Google accounts in?',
  'q6.a': 'Yours. We come in as a manager. If you stop working with us, you keep both the Maps listing and the ad history.',
  'q7.q': 'What if the AI writes something wrong to a customer?',
  'q7.a': 'Its reply can be wrong, so you read it before it goes out. Nothing you haven’t approved reaches the customer. If you want it to answer questions like your address and hours by itself, you allow that separately.',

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
  'form.note': 'Your message reaches us by email, and we reply to the address you enter. <a href="privacy.html">Read how we use your details.</a>',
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
  'opt.ads': 'Social media and video ads',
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

  heroResimler();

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
      name: form.get('name'), email: form.get('email'), Konu: konu, Dil: ORI_DIL.diller[ORI_DIL.kod][0], message: form.get('message'),
      ...(form.has('botcheck') && { botcheck: true }) // gizli kutuyu yalnız botlar işaretler, servis o mesajı eler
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

// Demolardan gelen ziyaretçi için formu hazırla (?demo=restaurant-software)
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
  const [, ad, tur] = (new URLSearchParams(location.search).get('demo') || '').match(/^(.+)-(site|software)$/) || [], sektor = ORI_ADRES.demoId(ad);
  if (!sektor) return;
  const [tr, en] = DEMO_SECTORS[sektor];
  document.getElementById('service').selectedIndex = tur === 'site' ? 0 : 1;
  document.getElementById('message').value = L(`${tr} demonuzu gezdim, işletmem için benzerini istiyorum.\n`, `I tried your ${en} demo and would like something similar for my business.\n`);
}

// Reklam sayfasından gelen ziyaretçi (?topic=google)
function reklamdanGelen() {
  const secenek = document.querySelector('#service option[data-konu]');
  if (new URLSearchParams(location.search).get('topic') !== secenek.dataset.konu) return;
  secenek.selected = true;
  document.getElementById('message').value = L('İşletmemin adı ve ilçesi: ', 'My business name and district: ');
}

// Açılış: bir işletmenin sitesi, paneli ve videosu birlikte görünür, altı saniyede bir sonraki işletmeye geçer.
// Ziyaretçi bir sektör seçince geçiş durur; hareket azaltma ya da veri tasarrufu açıksa hiç başlamaz.
const heroGorsel = document.querySelector('.hero-visual');
const heroFilm = document.querySelector('.hv-film');
const heroDugmeler = [...document.querySelectorAll('.hero-sektor button')];
const heroHareket = !matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData;
const HERO_SURE = 6000;
let heroSektor = 'turizm', heroGorunur = false, heroOtomatik = heroHareket, heroSayac, heroSira = 0;

function heroResimler() {
  const yol = tur => `gorseller/${heroSektor}/vitrin-${tur}-${ORI_DIL.kod}.webp`;
  document.querySelector('.hv-site').src = yol('site');
  document.querySelector('.hv-panel').src = yol('panel');
}
function heroOynat() {
  if (heroHareket && heroGorunur) heroFilm.play().catch(() => {}); else heroFilm.pause();
}
function heroKur() {
  clearTimeout(heroSayac);
  const calisiyor = heroOtomatik && heroGorunur && !document.hidden && !heroGorsel.matches(':hover,:focus-visible');
  document.querySelector('.hero-sektor').classList.toggle('akiyor', calisiyor);
  if (calisiyor) heroSayac = setTimeout(() => heroGec(heroDugmeler[(heroDugmeler.findIndex(b => b.dataset.sektor === heroSektor) + 1) % heroDugmeler.length].dataset.sektor), HERO_SURE);
}
async function heroGec(sektor) {
  const sira = ++heroSira;
  clearTimeout(heroSayac);
  heroSektor = sektor;
  heroDugmeler.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.sektor === sektor)));
  heroGorsel.href = `demo/${ORI_ADRES.demo(sektor)}.html`;
  // Yeni resimler inene kadar eskiler ekranda kalır
  const insin = Promise.all(['site', 'panel'].map(tur => { const r = new Image(); r.src = `gorseller/${sektor}/vitrin-${tur}-${ORI_DIL.kod}.webp`; return r.decode().catch(() => {}); }));
  await insin;
  if (sira !== heroSira) return;
  heroGorsel.classList.add('degisiyor');
  await new Promise(t => setTimeout(t, heroHareket ? 260 : 0));
  if (sira !== heroSira) return;
  heroResimler();
  heroFilm.poster = `gorseller/${sektor}/film-1.webp`;
  heroFilm.src = `gorseller/${sektor}/film-kucuk.mp4`;
  heroGorsel.classList.remove('degisiyor');
  heroOynat();
  heroKur();
}
heroDugmeler.forEach(b => b.addEventListener('click', () => { heroOtomatik = false; heroKur(); if (b.dataset.sektor !== heroSektor) heroGec(b.dataset.sektor); }));
['pointerenter', 'pointerleave', 'focus', 'blur'].forEach(o => heroGorsel.addEventListener(o, heroKur));
document.addEventListener('visibilitychange', heroKur);
new IntersectionObserver(([k]) => { heroGorunur = k.isIntersecting; heroOynat(); heroKur(); }, { threshold: .2 }).observe(heroGorsel);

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
