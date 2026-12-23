// Sektör demolarının ortak altyapısı.
// Her demo sayfası: ORI.basla({ ... }) çağırır. site() bir kez çizilir; içindeki
// data-part="ad" bölümleri parts.ad(s) ile, yalnızca içerikleri değiştiğinde yenilenir.
// Böylece videolar ve kaydırma konumu, sepete ürün eklerken sıfırlanmaz.

const ORI = (() => {
  const STORAGE_KEY = 'ori-lang';
  let lang = detectLanguage();
  let cfg, s, view = 'site', toastTimer, shown, still = false;
  const cache = new Map();
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const saveData = !!navigator.connection?.saveData;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  // ---------- Dil, para, tarih ----------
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
  const L = (tr, en) => (lang === 'en' ? en : tr);
  const locale = () => L('tr-TR', 'en-GB');
  // Fiyatlar TL yazılır; İngilizcede örnek avro tutarı gösterilir (gerçek kur değildir).
  const money = tl => (lang === 'en' ? `€${Math.round(tl / 50).toLocaleString('en-GB')}` : `₺${Math.round(tl).toLocaleString('tr-TR')}`);
  const num = n => n.toLocaleString(locale());
  const day = (offset, opts = { day: 'numeric', month: 'short' }) => {
    const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + offset);
    return d.toLocaleDateString(locale(), opts);
  };
  const month = offset => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth() + offset, 1, 12).toLocaleDateString(locale(), { month: 'short' }); };
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const isim = x => (Array.isArray(x) ? L(...x) : esc(x)); // iki dilli ya da düz ad

  // ---------- Parça üreticileri ----------
  const media = name => `../gorseller/${name}`;
  const img = (name, alt = '', cls = '', eager) =>
    `<img class="${cls}" src="${media(name)}.webp" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  const loop = (name, cls = '', eager) =>
    `<video class="${cls}" data-loop src="${media(name)}.mp4" poster="${media(name)}-ilk.webp" muted loop playsinline preload="${eager ? 'metadata' : 'none'}" aria-hidden="true" tabindex="-1"></video>`;
  const btn = (act, arg, label, cls = '', attrs = '') =>
    `<button type="button" class="${cls}" data-act="${act}" data-arg="${arg}" ${attrs}>${label}</button>`;
  const go = (id, label, cls = '') => `<a href="#${id}" class="${cls}" data-go="${id}">${label}</a>`;
  // Marka sitesinin üst menüsü. Dar ekranda aynı bağlantılar ☰ düğmesiyle açılan katmanda durur.
  // links: go()/btn() çıktıları, main: menünün altındaki asıl düğme, note: telefon ve çalışma saati gibi kısa bilgi
  let siteMenu;
  const menu = (links, main, note) => { siteMenu = { links, main, note }; return `<nav class="m-nav" aria-label="${esc(cfg.brand)}">${links.join('')}</nav>`; };
  const menuBtn = () => btn('menu', '', icon('menu'), 'm-dugme', `aria-label="${L('Menü', 'Menu')}" aria-haspopup="dialog"`);
  const menuLayer = () => ({ type: 'cekmece m-katman', label: L('Menü', 'Menu'), html: `<p class="m-ad">${cfg.brand}</p><nav>${siteMenu.links.join('')}</nav>${siteMenu.main}<p class="m-not">${siteMenu.note}</p>` });
  const part = (name, tag = 'div', cls = '', attrs = '') => `<${tag} class="${cls}" data-part="${name}" ${attrs}></${tag}>`;
  const icon = (name, cls = '') => `<svg class="ik ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[name]}"/></svg>`;
  const words = text => text.split(' ').map((w, i) => `<span class="kel"><span style="--i:${i}">${w}</span></span>`).join(' ');

  const ICONS = {
    menu: 'M4 7h16M4 12h16M4 17h16', liste: 'M6 3.5h12v17H6zM9 8h6M9 12h6M9 16h4', sepet: 'M5 8h14l-1.2 12H6.2zM9 8V6a3 3 0 0 1 6 0v2', kapat: 'M6 6l12 12M18 6L6 18', ok: 'M5 12h14M13 6l6 6-6 6', geri: 'M19 12H5M11 6l-6 6 6 6',
    sesli: 'M5 9.5v5h3.5L13 18V6L8.5 9.5zM16 9.2a4 4 0 0 1 0 5.6M18.5 6.8a7.5 7.5 0 0 1 0 10.4', onay: 'M5 12.5l4.5 4.5L19 7.5', saat: 'M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18', konum: 'M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5',
    oynat: 'M8 5.5v13l10.5-6.5z', dur: 'M8.5 6v12M15.5 6v12', kisi: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20.5c.8-4 3.7-6 7.5-6s6.7 2 7.5 6',
    kalp: 'M12 20S4 15 4 9.3A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.3C20 15 12 20 12 20z', tel: 'M6 3.5h3l1.5 4.5-2 1.5a12 12 0 0 0 6 6l1.5-2 4.5 1.5v3c0 1-.8 2-2 2C10.8 20 4 13.2 4 5.5c0-1.2 1-2 2-2z',
    ara: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5', yildiz: 'M12 4l2.4 5.2 5.6.6-4.2 3.8 1.2 5.6L12 16.3 7 19.2l1.2-5.6L4 9.8l5.6-.6z', ses: 'M5 9.5v5h3.5L13 18V6L8.5 9.5zM16 9l5 6M21 9l-5 6'
  };

  // Yönetim paneli parçaları
  const kpi = list => `<dl class="kpi">${list.map(([k, v, note]) => `<div><dt>${k}</dt><dd>${v}</dd>${note ? `<small>${note}</small>` : ''}</div>`).join('')}</dl>`;
  const tag = (text, tone = '') => `<span class="durum ${tone}">${text}</span>`;
  const bars = (title, rows, format = num) => {
    const max = Math.max(...rows.map(r => r[1]), 1);
    const top = rows.findIndex(r => r[1] === max);
    return `<figure class="grafik"><figcaption>${title}</figcaption><div class="cubuklar" role="img" aria-label="${esc(title)}: ${esc(rows.map(r => `${r[0]} ${format(r[1])}`).join(', '))}">
      ${rows.map(([k, v], i) => `<div class="cubuk" data-ipucu="${esc(`${k}: ${format(v)}`)}"><i style="height:${Math.max(2, v / max * 100)}%">${i === top || i === rows.length - 1 ? `<b>${format(v)}</b>` : ''}</i><span>${k}</span></div>`).join('')}</div></figure>`;
  };
  const ranks = (title, rows, format = num) => {
    const max = Math.max(...rows.map(r => r[1]), 1);
    return `<figure class="grafik"><figcaption>${title}</figcaption><ul class="siralama">${rows.map(([k, v]) => `<li><span>${k}</span><b>${format(v)}</b><i style="width:${v / max * 100}%"></i></li>`).join('')}</ul></figure>`;
  };

  const SECTORS = [['restoran', 'Restoran', 'Restaurants'], ['guzellik', 'Güzellik', 'Beauty'], ['perakende', 'Mağaza', 'Retail'], ['klinik', 'Klinik', 'Clinics'], ['emlak', 'Emlak', 'Real estate'], ['turizm', 'Otel', 'Hotels'], ['kimya', 'Kimya ve hammadde', 'Chemicals and raw materials'], ['uretim', 'Üretici firma', 'Manufacturers']];

  // ---------- Çizim ----------
  const frame = () => `
    <header class="ori-cubuk">
      <a class="ori-geri" href="../demolar.html" aria-label="${L('Tüm demolara dön', 'Back to all demos')}"><span class="ori-isaret">o</span><span class="ori-ad">ori<i>.</i></span><span class="ori-yol">${icon('geri')}${L('Tüm demolar', 'All demos')}</span></a>
      <nav class="ori-gorunum" aria-label="${L('Demo görünümü', 'Demo view')}">
        ${[['site', L('Web sitesi', 'Website')], ['panel', L('Yönetim paneli', 'Back office')], ['film', cfg.filmAdi ? L(...cfg.filmAdi) : L('Reklam videosu', 'Video ad')]].map(([id, name]) => `<a href="#${id}" data-view="${id}">${name}${id === 'panel' ? '<i class="ori-yeni" hidden></i>' : ''}</a>`).join('')}
      </nav>
      <div class="ori-sag">
        <button type="button" class="ori-dur" data-still aria-pressed="false"></button>
        <div class="ori-dil" role="group" aria-label="Dil / Language"><button type="button" data-lang="tr">TR</button><button type="button" data-lang="en">EN</button></div>
        <a class="ori-iste" data-cta><span class="uzun">${L('İşletmem için istiyorum', 'I want this for my business')}</span><span class="kisa">${L('Bana da yapın', 'I want this')}</span></a>
      </div>
    </header>
    <div class="marka gorunum" id="g-site">${cfg.site(s)}
      <p class="kurgu">${L(`${cfg.brand}, ori’nin hazırladığı örnek bir markadır. İsimler, fiyatlar, yorumlar ve rakamlar kurgusaldır; fotoğraflardaki kişiler modeldir.`, `${cfg.brand} is a sample brand made by ori. Names, prices, reviews and figures are fictional; the people in the photos are models.`)}</p></div>
    <main class="panel gorunum" id="g-panel" hidden>${panelFrame()}</main>
    <main class="film gorunum" id="g-film" hidden>${filmFrame()}</main>
    <footer class="ori-alt"><h2>${L('Başka bir işletmeniz mi var?', 'A different kind of business?')}</h2><nav aria-label="${L('Diğer sektörler', 'Other industries')}">${SECTORS.filter(([id]) => id !== cfg.id).map(([id, tr, en]) => `<a href="${id}.html">${L(tr, en)}</a>`).join('')}</nav></footer>
    <dialog class="marka katman" id="katman"><div data-part="katman"></div></dialog>
    <div class="bildirim" role="status" id="bildirim"></div>`;

  const panelFrame = () => `
    <aside class="p-yan"><p class="p-marka">${cfg.brand}<small>${L(...cfg.panel.name)}</small></p>${part('panelNav', 'nav', 'p-nav', `aria-label="${L('Panel bölümleri', 'Back office sections')}"`)}
      <p class="p-not">${L(...cfg.panel.hint)}</p></aside>
    <section class="p-govde">${part('panel')}</section>`;

  function draw() {
    cache.clear();
    document.documentElement.lang = lang;
    document.title = `${cfg.brand}: ${L(...cfg.sector)} ${L('demosu', 'demo')} | ori`;
    $('#app').innerHTML = frame();
    refresh();
    $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    watch(document);
    sections.disconnect();
    $$('.m-nav [data-go]').forEach(a => sections.observe(document.getElementById(a.dataset.go)));
    film.setup();
    showView(false);
  }

  const parts = {
    panelNav: () => cfg.panel.tabs.map(([id, name, count]) => {
      const n = count?.(s);
      return btn('panelTab', id, `<span>${L(...name)}</span>${n ? `<b>${n}</b>` : ''}`, '', s.tab === id ? 'aria-current="page"' : '');
    }).join(''),
    panel: () => cfg.panel.view[s.tab](s)
  };

  // Yalnızca değişen düğümleri günceller: sürüklenen kaydırıcı, oynayan video ve odak yerinde kalır
  function morph(from, to) {
    if (from.nodeType === 3 || to.nodeType === 3 || from.nodeName !== to.nodeName) {
      if (from.nodeType === 3 && to.nodeType === 3) { if (from.data !== to.data) from.data = to.data; } else from.replaceWith(to);
      return;
    }
    if (from.nodeName === 'VIDEO' && from.getAttribute('src') !== to.getAttribute('src')) { from.replaceWith(to); return; }
    [...from.attributes].forEach(a => { if (!to.hasAttribute(a.name)) from.removeAttribute(a.name); });
    [...to.attributes].forEach(a => { if (from.getAttribute(a.name) !== a.value) from.setAttribute(a.name, a.value); });
    morphChildren(from, to);
    if ('value' in to && from !== document.activeElement && from.value !== to.value) from.value = to.value;
  }
  function morphChildren(from, to) {
    const next = [...to.childNodes], old = [...from.childNodes];
    next.forEach((n, i) => (old[i] ? morph(old[i], n) : from.append(n)));
    old.slice(next.length).forEach(n => n.remove());
  }

  function refresh() {
    const layer = s.layer && (s.layer.name === 'menu' ? menuLayer() : cfg.layers[s.layer.name](s, s.layer));
    const dialog = $('#katman');
    if (layer) dialog.className = `marka katman ${layer.type}`;
    $$('[data-part]').forEach(node => {
      const name = node.dataset.part;
      const html = name === 'katman' ? (layer ? `${btn('close', '', icon('kapat'), 'k-kapat', `aria-label="${L('Kapat', 'Close')}"`)}${layer.html}` : cache.get(node) || '') : (cfg.parts?.[name] || parts[name])(s);
      if (cache.get(node) === html) return;
      cache.set(node, html);
      const active = node.contains(document.activeElement) ? document.activeElement : null;
      const key = active && { act: active.dataset.act, arg: active.dataset.arg, bind: active.dataset.bind, at: active.type === 'text' || active.type === 'search' ? active.selectionStart : null };
      const first = !node.firstChild || (name === 'katman' && layer && shown !== layer.label);
      if (first) { node.innerHTML = html; node.scrollTop = 0; } else {
        const next = document.createElement('template');
        next.innerHTML = html;
        morphChildren(node, next.content);
      }
      if (key && !(document.activeElement === active && active.dataset.act === key.act && active.dataset.arg === key.arg && active.dataset.bind === key.bind)) {
        const same = $$('[data-act],[data-bind]', node).find(n => !n.disabled && n.dataset.act === key.act && n.dataset.arg === key.arg && n.dataset.bind === key.bind);
        if (same) { same.focus({ preventScroll: true }); if (key.at !== null) same.setSelectionRange(key.at, key.at); }
      }
      watch(node, true);
    });
    shown = layer?.label;
    if (layer && !dialog.open) dialog.showModal();
    if (!layer && dialog.open) dialog.close();
    if (layer) dialog.setAttribute('aria-label', layer.label);
    document.documentElement.classList.toggle('kilit', !!layer);
    const fresh = $('.ori-yeni');
    if (fresh) fresh.hidden = !s.fresh;
  }

  function toast(text, toPanel) {
    const box = $('#bildirim');
    // Açık bir katman üst düzlemde durur; bildirim onun içinde görünmeli
    ($('#katman').open ? $('#katman') : $('#app')).append(box);
    box.innerHTML = `<p>${icon('onay')}<span>${text}</span>${toPanel ? `<a href="#panel" data-view="panel">${L('Panelde gör', 'See it in the back office')}</a>` : ''}</p>`;
    box.classList.add('acik');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => box.classList.remove('acik'), toPanel ? 7000 : 3200);
  }

  // ---------- Görünümler ----------
  function readHash() {
    const id = location.hash.slice(1);
    if (id === 'site' || id === 'panel' || id === 'film') { view = id; return null; }
    view = 'site';
    return id;
  }
  function showView(scroll = true) {
    ['site', 'panel', 'film'].forEach(id => { $(`#g-${id}`).hidden = id !== view; });
    $$('.ori-gorunum a').forEach(a => a.toggleAttribute('aria-current', a.dataset.view === view));
    document.body.dataset.acik = view;
    $('[data-cta]').href = `../index.html?demo=${cfg.id}-${view === 'panel' ? 'yazilim' : 'site'}#iletisim`;
    if (view === 'panel' && s.fresh) { s.fresh = false; refresh(); }
    if (view === 'film') film.enter(); else film.stop();
    if (scroll) scrollTo({ top: 0, behavior: 'instant' });
    moving();
  }
  function setView(id) {
    view = id;
    if (s.layer) { s.layer = null; refresh(); }
    $('#bildirim').classList.remove('acik');
    history.pushState(null, '', `#${id}`);
    showView();
  }

  // ---------- Hareket: belirme, kayma, döngü videoları ----------
  const noMotion = () => calm.matches || still;
  const seen = new IntersectionObserver(list => list.forEach(({ target, isIntersecting }) => {
    if (target.matches('video')) {
      target.dataset.near = isIntersecting ? '1' : '';
      if (isIntersecting && !noMotion() && !saveData) target.play().catch(() => {}); else target.pause();
    } else if (isIntersecting) { target.classList.add('gorundu'); seen.unobserve(target); }
  }), { threshold: .12 });
  function watch(root, instant) {
    $$('[data-gel]', root).forEach(n => { if (instant) n.classList.add('gorundu'); else seen.observe(n); });
    $$('video[data-loop]', root).forEach(n => seen.observe(n));
  }
  // Okunan bölüm üst menüde işaretlenir
  const sections = new IntersectionObserver(list => list.forEach(({ target, isIntersecting }) => $(`.m-nav [data-go="${target.id}"]`)?.toggleAttribute('aria-current', isIntersecting)), { rootMargin: '-40% 0px -59% 0px' });
  let ticking = false;
  function moving() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      document.body.classList.toggle('kaydi', scrollY > 40);
      const height = innerHeight;
      $$('[data-kay]').forEach(n => {
        if (noMotion()) { n.style.translate = ''; return; }
        const box = n.parentElement.getBoundingClientRect();
        if (box.bottom < -200 || box.top > height + 200) return;
        n.style.translate = `0 ${((box.top + box.height / 2 - height / 2) * +n.dataset.kay).toFixed(1)}px`;
      });
    });
  }
  function setStill(value) {
    still = value;
    const b = $('[data-still]');
    b.setAttribute('aria-pressed', String(still));
    b.setAttribute('aria-label', L('Hareketi durdur', 'Pause motion'));
    b.title = still ? L('Hareketi başlat', 'Resume motion') : L('Hareketi durdur', 'Pause motion');
    b.innerHTML = icon(still ? 'oynat' : 'dur');
    document.documentElement.classList.toggle('durgun', still);
    $$('video[data-loop]').forEach(v => { if (noMotion()) v.pause(); else if (v.dataset.near) v.play().catch(() => {}); });
    moving();
  }

  // ---------- Reklam videosu ----------
  const SCENE = 2.52; // saniye; film.mp4 altı eşit sahneden oluşur
  const mmss = t => `0:${String(Math.floor(t)).padStart(2, '0')}`;
  function filmFrame() {
    const f = cfg.film;
    return `<div class="f-sol"><div class="f-sahne marka" data-oran="916" data-sahne="0">
        <video class="f-video" src="${media(`${cfg.id}/film.mp4`)}" poster="${media(`${cfg.id}/film-1.webp`)}" muted playsinline preload="none" aria-hidden="true"></video>
        <div class="f-golge"></div><div class="f-ilerleme">${f.scenes.map(() => '<i><b></b></i>').join('')}</div>
        <p class="f-logo">${cfg.brand}</p>
        ${f.scenes.map((x, i) => `<div class="f-yazi" data-n="${i}" data-yer="${x.at || 'alt'}"><p>${words(L(...x.text))}</p>${x.small ? `<small>${L(...x.small)}</small>` : ''}${x.cta ? `<b>${L(...x.cta)}</b>` : ''}</div>`).join('')}
        <button type="button" class="f-sesac" data-film="ses" hidden>${icon('sesli')}${L('Sesli izle', 'Watch with sound')}</button>
        <button type="button" class="f-buyuk" data-film="toggle"></button></div>
      <div class="f-kontrol"><button type="button" class="f-oynat" data-film="toggle"></button><button type="button" class="f-ses" data-film="ses"></button><span class="f-sure">0:00 / 0:15</span>
        <div class="f-oranlar" role="group" aria-label="${L('Boyut', 'Size')}">${[['916', 'Reels'], ['45', L('Gönderi', 'Post')], ['11', L('Kare', 'Square')]].map(([id, n]) => `<button type="button" data-oran="${id}" aria-pressed="${id === '916'}">${n}</button>`).join('')}</div></div></div>
    <div class="f-sag"><h1>${L(...f.title)}</h1><p class="f-aciklama">${L(...f.text)}</p>
      <h2>${L('Videoda söylenenler', 'What the voice says')}</h2><p class="f-soz">${L(...f.ses)}</p>
      <h2>${L('Sahneler', 'Scenes')}</h2>
      <ol class="f-seritler">${f.scenes.map((x, i) => `<li><button type="button" data-film="seek" data-n="${i}">${img(`${cfg.id}/film-${i + 1}`, '')}<span>${mmss(i * SCENE)}</span><b>${L(...x.shot)}</b></button></li>`).join('')}</ol>
      <h2>${L('Instagram açıklaması', 'Instagram caption')}</h2>
      <div class="f-metin"><p id="fMetin">${L(...f.post)}</p><button type="button" data-film="copy">${L('Metni kopyala', 'Copy text')}</button></div>
      <p class="f-muzik">${L('Müzik', 'Music')}: “${f.muzik}”, <a href="https://incompetech.com" target="_blank" rel="noopener">Kevin MacLeod</a>, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></p>
      </div>`;
  }
  const film = {
    raf: 0, video: null, audio: null, scene: -1, sound: true, blocked: false,
    // Ses ayrı dosyadır (dile göre değişir) ve videonun saatini izler
    setup() {
      this.audio?.pause();
      this.scene = -1; this.video = $('.f-video');
      this.audio = new Audio(media(`${cfg.id}/ses-${lang}.mp3`)); this.audio.preload = 'none';
      this.video.addEventListener('ended', () => this.stop());
      this.video.addEventListener('waiting', () => this.audio.pause());
      this.video.addEventListener('playing', () => this.listen());
      this.paint();
    },
    enter() { this.video.preload = this.audio.preload = 'auto'; if (!noMotion() && !this.video.currentTime) this.play(); else this.paint(); },
    play() {
      if (this.video.ended) this.video.currentTime = 0;
      this.video.play().then(() => { cancelAnimationFrame(this.raf); this.tick(); }).catch(() => this.paint());
    },
    // Tarayıcı dokunuş olmadan sese izin vermezse video sessiz akar, "Sesli izle" düğmesi görünür
    listen() {
      if (!this.sound || this.video.paused) return;
      this.audio.currentTime = this.video.currentTime;
      this.audio.play().then(() => { this.blocked = false; this.paint(); }, e => { this.blocked = e.name === 'NotAllowedError'; this.paint(); });
    },
    toggleSound() {
      if (this.blocked || this.video.paused) { this.sound = true; this.blocked = false; this.video.currentTime = 0; this.play(); if (!this.video.paused) this.listen(); }
      else { this.sound = !this.sound; if (this.sound) this.listen(); else this.audio.pause(); }
      this.paint();
    },
    stop() { if (!this.video) return; this.video.pause(); this.audio.pause(); cancelAnimationFrame(this.raf); this.paint(); },
    tick() {
      if (!this.audio.paused && Math.abs(this.audio.currentTime - this.video.currentTime) > .25) this.audio.currentTime = this.video.currentTime;
      this.paint(); this.raf = requestAnimationFrame(() => this.tick());
    },
    seek(n) { this.video.currentTime = n * SCENE + .05; if (this.video.paused) this.play(); else this.listen(); },
    // Yazıyı videonun kendi saati yönetir; yavaş bağlantıda görüntüden kopmaz
    paint() {
      const t = this.video.currentTime;
      const stage = $('.f-sahne');
      const n = Math.min(5, Math.floor(t / SCENE));
      $$('.f-ilerleme b').forEach((b, i) => { b.style.transform = `scaleX(${Math.max(0, Math.min(1, t / SCENE - i))})`; });
      $('.f-sure').textContent = `${mmss(t)} / 0:15`;
      if (n !== this.scene) {
        this.scene = n;
        stage.dataset.sahne = n;
        $$('.f-yazi').forEach(y => y.classList.toggle('acik', +y.dataset.n === n));
        $$('.f-seritler button').forEach(b => b.toggleAttribute('aria-current', +b.dataset.n === n));
      }
      const on = !this.video.paused;
      const loud = this.sound && !this.blocked;
      $('.f-sesac').hidden = !(on && this.blocked);
      if (stage.dataset.sesli !== String(loud)) {
        stage.dataset.sesli = loud;
        $('.f-ses').innerHTML = `${icon(loud ? 'sesli' : 'ses')}<span>${loud ? L('Ses açık', 'Sound on') : L('Ses kapalı', 'Sound off')}</span>`;
        $('.f-ses').setAttribute('aria-label', loud ? L('Sesi kapat', 'Mute') : L('Sesi aç', 'Turn sound on'));
      }
      if (stage.dataset.oynuyor !== String(on)) {
        stage.dataset.oynuyor = on;
        const label = on ? L('Durdur', 'Pause') : this.video.ended ? L('Yeniden izle', 'Watch again') : L('Oynat', 'Play');
        $('.f-oynat').innerHTML = `${icon(on ? 'dur' : 'oynat')}${label}`;
        $('.f-buyuk').innerHTML = icon(on ? 'dur' : 'oynat');
        $('.f-buyuk').setAttribute('aria-label', label);
      }
    }
  };

  // ---------- Olaylar ----------
  function run(name, arg, node) {
    if (s.layer?.name === 'menu') s.layer = null;
    if (name === 'close') s.layer = null;
    else if (name === 'menu') s.layer = { name: 'menu' };
    else if (name === 'panelTab') s.tab = arg;
    else {
      const result = cfg.act[name](s, arg, node);
      if (result?.toast) { refresh(); toast(result.toast, result.panel); if (result.panel) { s.fresh = true; s.tab = cfg.panel.tabs[0][0]; } }
    }
    refresh();
    if (name === 'panelTab' && innerWidth < 900) scrollTo({ top: 0, behavior: 'instant' });
  }
  function bind() {
    document.addEventListener('click', e => {
      const t = e.target.closest('[data-act],[data-view],[data-go],[data-lang],[data-still],[data-film],[data-oran]');
      if (!t || t.classList.contains('f-sahne')) {
        if (e.target.id === 'katman') run('close');
        return;
      }
      const d = t.dataset;
      if (d.view) { e.preventDefault(); setView(d.view); }
      else if (d.go) {
        e.preventDefault();
        if (s.layer) { s.layer = null; refresh(); }
        document.getElementById(d.go)?.scrollIntoView({ behavior: noMotion() ? 'auto' : 'smooth' });
      }
      else if (d.lang) {
        lang = d.lang;
        try { localStorage.setItem(STORAGE_KEY, lang); } catch (err) { /* yoksay */ }
        const y = scrollY; s.layer = null; film.stop(); draw(); setStill(still); scrollTo({ top: y, behavior: 'instant' });
        $(`[data-lang="${lang}"]`).focus({ preventScroll: true });
      }
      else if ('still' in d) setStill(!still);
      else if (d.oran) { $('.f-sahne').dataset.oran = d.oran; $$('.f-oranlar button').forEach(b => b.setAttribute('aria-pressed', String(b === t))); }
      else if (d.film === 'toggle') { if (film.video.paused) film.play(); else film.stop(); }
      else if (d.film === 'seek') film.seek(+d.n);
      else if (d.film === 'ses') film.toggleSound();
      else if (d.film === 'copy') navigator.clipboard.writeText($('#fMetin').innerText).then(() => toast(L('Metin kopyalandı', 'Text copied')), () => toast(L('Kopyalanamadı, metni elle seçin', 'Could not copy, please select the text')));
      else if (d.act) run(d.act, d.arg, t);
    });
    document.addEventListener('input', e => { if (e.target.dataset.bind) run(e.target.dataset.bind, e.target.type === 'checkbox' ? e.target.checked : e.target.value, e.target); });
    document.addEventListener('submit', e => { const act = e.target.dataset.submit; if (act) { e.preventDefault(); run(act, Object.fromEntries(new FormData(e.target)), e.target); } });
    document.addEventListener('cancel', e => { if (e.target.id === 'katman') { e.preventDefault(); run('close'); } }, true);
    addEventListener('popstate', () => { readHash(); if (s.layer) { s.layer = null; refresh(); } showView(); });
    addEventListener('scroll', moving, { passive: true });
    addEventListener('resize', moving);
  }

  function basla(config) {
    cfg = config;
    s = { ...cfg.init(), tab: cfg.panel.tabs[0][0], layer: null, fresh: false };
    const anchor = readHash();
    bind();
    draw();
    setStill(false);
    if (anchor) document.getElementById(anchor)?.scrollIntoView();
  }
  return { basla, L, money, num, day, month, esc, isim, img, loop, btn, go, menu, menuBtn, part, icon, words, kpi, tag, bars, ranks, refresh: () => refresh() };
})();
const { L, money, num, day, month, esc, isim, img, loop, btn, go, menu, menuBtn, part, icon, words, kpi, tag, bars, ranks } = ORI;
