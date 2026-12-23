// Yazılım & altyapı demoları.
// Her demo: init() başlangıç durumunu verir, act() bir tıklamayı işler ve
// (varsa) ekranda gösterilecek bildirimi döndürür, phone()/biz() ekranları çizer.
// L(tr, en) ve money(tl) demolar.js içindedir.

const btn = (act, arg, label, cls = '', attrs = '') =>
  `<button type="button" class="${cls}" data-act="${act}" data-arg="${arg}" ${attrs}>${label}</button>`;
const chip = (act, arg, label, on, disabled) =>
  btn(act, arg, label, 'chip', `aria-pressed="${!!on}" ${disabled ? 'disabled' : ''}`);
const stats = list => `<dl class="stats">${list.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;

const SOFTWARE = {
  // ---------- Restoran ----------
  restoran: {
    title: () => L('QR menü ve mutfak ekranı', 'QR menu and kitchen screen'),
    text: () => L('Müşteri masadaki kodu okutup sipariş verir, sipariş aynı anda mutfağa düşer.', 'Guests scan the code at their table and order. The order reaches the kitchen instantly.'),
    phoneName: () => L('Masa 7, müşterinin telefonu', 'Table 7, guest’s phone'),
    bizName: () => L('Mutfak ekranı', 'Kitchen screen'),
    items: [
      { id: 'kor', tr: 'Kor Burger', en: 'Kor Burger', price: 350 },
      { id: 'tavuk', tr: 'Çıtır tavuk', en: 'Crispy chicken', price: 300 },
      { id: 'patates', tr: 'Baharatlı patates', en: 'Spiced fries', price: 150 },
      { id: 'ayran', tr: 'Ayran', en: 'Ayran', price: 50 }
    ],
    init: () => ({
      cart: { kor: 1 }, mine: null, next: 43, sales: 8450,
      orders: [{ no: 41, table: 3, items: { tavuk: 2, ayran: 2 }, step: 1 }, { no: 42, table: 11, items: { kor: 1, patates: 1 }, step: 0 }]
    }),
    total(cart) { return this.items.reduce((sum, i) => sum + i.price * (cart[i.id] || 0), 0); },
    act(s, act, arg) {
      if (act === 'add') s.cart[arg] = Math.min(9, (s.cart[arg] || 0) + 1);
      if (act === 'sub') s.cart[arg] = Math.max(0, (s.cart[arg] || 0) - 1);
      if (act === 'send') {
        s.orders.push({ no: s.next, table: 7, items: { ...s.cart }, step: 0, fresh: true });
        s.sales += this.total(s.cart);
        s.mine = s.next++;
        s.cart = {};
        return L('Siparişiniz mutfağa düştü.', 'Your order is in the kitchen.');
      }
      if (act === 'step') {
        const order = s.orders.find(o => o.no === +arg);
        order.step++;
        order.fresh = false;
        if (order.step > 2) s.orders = s.orders.filter(o => o !== order);
      }
    },
    phone(s) {
      const total = this.total(s.cart);
      const mine = s.orders.find(o => o.no === s.mine);
      const status = s.mine && [L('Mutfağa ulaştı', 'Received by the kitchen'), L('Hazırlanıyor', 'Being prepared'), L('Hazır, geliyor', 'Ready, on its way')][mine ? mine.step : -1];
      return `<h4>${L('Menü', 'Menu')}</h4>
        ${s.mine ? `<p class="phone-status"><span>#${s.mine}</span> ${status || L('Teslim edildi, afiyet olsun', 'Served, enjoy your meal')}</p>` : ''}
        <ul class="rows">${this.items.map(i => `<li><img class="thumb" src="gorseller/restoran-${i.id}-kucuk.webp" width="52" height="52" alt=""><span><b>${L(i.tr, i.en)}</b><small>${money(i.price)}</small></span>
          <span class="stepper">${btn('sub', i.id, '−', '', `aria-label="${L(i.tr, i.en)}: ${L('azalt', 'remove one')}" ${s.cart[i.id] ? '' : 'disabled'}`)}<output>${s.cart[i.id] || 0}</output>${btn('add', i.id, '+', '', `aria-label="${L(i.tr, i.en)}: ${L('ekle', 'add one')}"`)}</span></li>`).join('')}</ul>
        ${btn('send', '', total ? `${L('Siparişi gönder', 'Send order')} · ${money(total)}` : L('Ürün seçin', 'Choose an item'), 'phone-cta', total ? '' : 'disabled')}`;
    },
    biz(s) {
      const columns = [[L('Yeni', 'New'), L('Hazırla', 'Start')], [L('Hazırlanıyor', 'Preparing'), L('Hazır', 'Ready')], [L('Hazır', 'Ready'), L('Teslim et', 'Serve')]];
      return stats([[L('Açık sipariş', 'Open orders'), s.orders.length], [L('Bugünkü satış', 'Sales today'), money(s.sales)]]) +
        `<div class="board">${columns.map(([name, action], step) => `<section><h4>${name}</h4>${s.orders.filter(o => o.step === step).map(o => `
          <article class="ticket ${o.fresh ? 'is-new' : ''}"><header><b>${L('Masa', 'Table')} ${o.table}</b><small>#${o.no}</small></header>
          <ul>${this.items.filter(i => o.items[i.id]).map(i => `<li>${o.items[i.id]} × ${L(i.tr, i.en)}</li>`).join('')}</ul>
          ${btn('step', o.no, action, 'mini', `aria-label="${L('Masa', 'Table')} ${o.table}: ${action}"`)}</article>`).join('') || `<p class="empty">${L('Boş', 'Empty')}</p>`}</section>`).join('')}</div>`;
    }
  },

  // ---------- Güzellik ----------
  guzellik: {
    title: () => L('Online randevu ve salon takvimi', 'Online booking and salon calendar'),
    text: () => L('Müşteri boş saati kendisi seçer, randevu ilgili çalışanın takvimine yazılır.', 'Clients pick a free time themselves and it lands in the right person’s calendar.'),
    phoneName: () => L('Müşterinin telefonu', 'Client’s phone'),
    bizName: () => L('Salon takvimi, bugün', 'Salon calendar, today'),
    services: [
      { id: 'kesim', tr: 'Saç kesimi', en: 'Haircut', hours: 1, price: 600 },
      { id: 'boya', tr: 'Saç boyama', en: 'Hair colour', hours: 2, price: 1800 },
      { id: 'bakim', tr: 'Saç bakımı', en: 'Hair treatment', hours: 1, price: 900 }
    ],
    staff: ['Derya', 'Mert'],
    init: () => ({
      service: 'kesim', staff: 0, hour: null,
      booked: [{ staff: 0, hour: 10, hours: 2, service: 'boya', who: 'S. A.' }, { staff: 0, hour: 14, hours: 1, service: 'kesim', who: 'E. T.' }, { staff: 1, hour: 11, hours: 1, service: 'kesim', who: 'B. K.' }, { staff: 1, hour: 15, hours: 2, service: 'boya', who: 'N. Y.' }]
    }),
    find(id) { return this.services.find(x => x.id === id); },
    free(s, hour) {
      const end = hour + this.find(s.service).hours;
      return end <= 18 && !s.booked.some(b => b.staff === s.staff && hour < b.hour + b.hours && end > b.hour);
    },
    act(s, act, arg) {
      if (act === 'service') { s.service = arg; s.hour = null; }
      if (act === 'staff') { s.staff = +arg; s.hour = null; }
      if (act === 'hour') s.hour = +arg;
      if (act === 'cancel') s.booked.splice(+arg, 1);
      if (act === 'book') {
        s.booked.push({ staff: s.staff, hour: s.hour, hours: this.find(s.service).hours, service: s.service, who: L('Siz', 'You'), fresh: true });
        const message = L(`Randevunuz alındı: ${s.hour}.00, ${this.staff[s.staff]}.`, `You’re booked: ${s.hour}:00 with ${this.staff[s.staff]}.`);
        s.hour = null;
        return message;
      }
    },
    phone(s) {
      const hours = [10, 11, 12, 13, 14, 15, 16, 17];
      return `<h4>${L('Randevu al', 'Book a visit')}</h4>
        <div class="field"><span>${L('Hizmet', 'Service')}</span><div class="chips">${this.services.map(x => chip('service', x.id, L(x.tr, x.en), s.service === x.id)).join('')}</div></div>
        <div class="field"><span>${L('Çalışan', 'With')}</span><div class="chips">${this.staff.map((n, i) => chip('staff', i, n, s.staff === i)).join('')}</div></div>
        <div class="field"><span>${L('Boş saatler', 'Free times')}</span><div class="chips chips-4">${hours.map(h => chip('hour', h, L(`${h}.00`, `${h}:00`), s.hour === h, !this.free(s, h))).join('')}</div></div>
        ${btn('book', '', s.hour ? `${L('Randevuyu onayla', 'Confirm')} · ${money(this.find(s.service).price)}` : L('Saat seçin', 'Choose a time'), 'phone-cta', s.hour ? '' : 'disabled')}`;
    },
    biz(s) {
      const income = s.booked.reduce((sum, b) => sum + this.find(b.service).price, 0);
      const full = s.booked.reduce((sum, b) => sum + b.hours, 0);
      return stats([[L('Randevu', 'Bookings'), s.booked.length], [L('Doluluk', 'Occupancy'), percent(full / 16)], [L('Beklenen gelir', 'Expected income'), money(income)]]) +
        `<div class="calendar"><span class="cal-head" style="grid-area:1/2">${this.staff[0]}</span><span class="cal-head" style="grid-area:1/3">${this.staff[1]}</span>
        ${[10, 11, 12, 13, 14, 15, 16, 17].map((h, i) => `<span class="cal-hour" style="grid-area:${i + 2}/1">${L(`${h}.00`, `${h}:00`)}</span><i style="grid-area:${i + 2}/2"></i><i style="grid-area:${i + 2}/3"></i>`).join('')}
        ${s.booked.map((b, i) => `<div class="cal-item ${b.fresh ? 'is-new' : ''}" style="grid-area:${b.hour - 8}/${b.staff + 2}/span ${b.hours}"><span><b>${b.who}</b> ${L(this.find(b.service).tr, this.find(b.service).en)}</span>${btn('cancel', i, '×', '', `aria-label="${b.who}: ${L('randevuyu iptal et', 'cancel booking')}"`)}</div>`).join('')}</div>`;
    }
  },

  // ---------- Perakende ----------
  perakende: {
    title: () => L('Mağaza ve internet için tek stok', 'One stock for shop and web'),
    text: () => L('Kasadaki ve internetteki satış aynı stoktan düşer. Azalan ürün için uyarı gelir.', 'Sales at the till and online draw from the same stock. You get a warning when an item runs low.'),
    phoneName: () => L('İnternet mağazası', 'Online shop'),
    bizName: () => L('Stok paneli', 'Stock panel'),
    items: [
      { id: 'vazo', tr: 'Taş vazo', en: 'Stone vase', price: 750 },
      { id: 'kupa', tr: 'El yapımı kupa', en: 'Handmade mug', price: 300 },
      { id: 'tabak', tr: 'Servis tabağı', en: 'Serving plate', price: 450 },
      { id: 'mum', tr: 'Soya mumu', en: 'Soy candle', price: 250 }
    ],
    init: () => ({ stock: { vazo: 2, kupa: 14, tabak: 6, mum: 18 }, web: 4, shop: 7, income: 5200, last: '' }),
    act(s, act, arg) {
      const item = this.items.find(i => i.id === arg);
      s.last = arg;
      if (act === 'restock') { s.stock[arg] += 12; return; }
      if (act === 'web' || act === 'shop') { s.stock[arg]--; s[act]++; s.income += item.price; }
      if (act === 'web') return L(`${item.tr} sipariş edildi, stok güncellendi.`, `${item.en} ordered, stock updated.`);
    },
    phone(s) {
      return `<h4>${L('Yeni gelenler', 'New in')}</h4><ul class="rows">${this.items.map(i => `<li><span><b>${L(i.tr, i.en)}</b><small>${money(i.price)}${s.stock[i.id] && s.stock[i.id] < 4 ? ` · ${L(`son ${s.stock[i.id]} ürün`, `only ${s.stock[i.id]} left`)}` : ''}</small></span>${btn('web', i.id, s.stock[i.id] ? L('Satın al', 'Buy') : L('Tükendi', 'Sold out'), 'buy', `aria-label="${L(i.tr, i.en)}: ${s.stock[i.id] ? L('satın al', 'buy') : L('tükendi', 'sold out')}" ${s.stock[i.id] ? '' : 'disabled'}`)}</li>`).join('')}</ul>`;
    },
    biz(s) {
      return stats([[L('İnternet satışı', 'Online sales'), s.web], [L('Kasa satışı', 'Till sales'), s.shop], [L('Bugünkü ciro', 'Revenue today'), money(s.income)]]) +
        `<ul class="stock">${this.items.map(i => {
          const n = s.stock[i.id], low = n < 4;
          return `<li class="${low ? 'is-low' : ''} ${s.last === i.id ? 'is-last' : ''}"><span class="stock-name"><b>${L(i.tr, i.en)}</b><small>${low ? L('Azaldı', 'Running low') : L('Yeterli', 'In stock')}</small></span>
          <span class="bar"><i style="width:${Math.min(100, n * 5)}%"></i></span><output>${n}</output>
          ${btn('shop', i.id, L('Kasada sat', 'Sell at till'), 'mini', `aria-label="${L(i.tr, i.en)}: ${L('kasada sat', 'sell at till')}" ${n ? '' : 'disabled'}`)}${btn('restock', i.id, L('+12 sipariş', 'Order +12'), 'mini', `aria-label="${L(i.tr, i.en)}: ${L('12 adet sipariş ver', 'order 12 more')}"`)}</li>`;
        }).join('')}</ul>`;
    }
  },

  // ---------- Klinik ----------
  klinik: {
    title: () => L('Randevu hatırlatma ve bekleme listesi', 'Reminders and waiting list'),
    text: () => L('Sistem hatırlatma gönderir. İptal olan saat bekleme listesindeki kişiye önerilir.', 'The system sends reminders. A cancelled slot is offered to the next person waiting.'),
    phoneName: () => L('Hastanın telefonu', 'Patient’s phone'),
    bizName: () => L('Yarının randevuları', 'Tomorrow’s appointments'),
    init: () => ({
      active: 1, waiting: ['D. Ö.', 'F. Ç.'],
      rows: [{ time: 9, who: 'A. K.', state: 'ok' }, { time: 10, who: 'M. S.', state: 'sent' }, { time: 11, who: 'Z. D.', state: 'none' }, { time: 13, who: 'H. A.', state: 'none' }, { time: 14, who: 'R. T.', state: 'ok' }]
    }),
    act(s, act, arg) {
      const row = s.rows[act === 'yes' || act === 'no' ? s.active : +arg];
      if (act === 'remind') { row.state = 'sent'; s.active = +arg; }
      if (act === 'yes') { row.state = 'ok'; row.fresh = true; return L('Teşekkürler, randevunuz onaylandı.', 'Thank you, your visit is confirmed.'); }
      if (act === 'no') { row.state = 'off'; row.fresh = true; return L('Randevunuz iptal edildi.', 'Your visit has been cancelled.'); }
      if (act === 'fill') { row.who = s.waiting.shift(); row.state = 'sent'; row.fresh = true; s.active = +arg; }
    },
    phone(s) {
      const row = s.rows[s.active];
      const time = L(`${row.time}.30`, `${row.time}:30`);
      return `<h4>Duru Klinik</h4><div class="bubble">${L(`Merhaba ${row.who}, yarın saat ${time} için randevunuz var. Geliyor musunuz?`, `Hello ${row.who}, you have a visit tomorrow at ${time}. Can you make it?`)}</div>
        ${row.state === 'sent' ? `<div class="answers">${btn('yes', '', L('Geliyorum', 'I’ll be there'), 'phone-cta')}${btn('no', '', L('İptal et', 'Cancel'), 'phone-alt')}</div>`
          : `<div class="bubble mine">${row.state === 'ok' ? L('Geliyorum', 'I’ll be there') : L('İptal et', 'Cancel')}</div>`}`;
    },
    biz(s) {
      const names = { ok: L('Onaylandı', 'Confirmed'), sent: L('Yanıt bekleniyor', 'Awaiting reply'), none: L('Hatırlatılmadı', 'Not reminded'), off: L('Saat boşaldı', 'Slot is free') };
      const count = k => s.rows.filter(r => r.state === k).length;
      return stats([[L('Onaylı', 'Confirmed'), `${count('ok')}/${s.rows.length}`], [L('Boş saat', 'Free slots'), count('off')], [L('Bekleme listesi', 'Waiting list'), s.waiting.length]]) +
        `<ul class="visits">${s.rows.map((r, i) => `<li class="${r.fresh ? 'is-new' : ''}" data-state="${r.state}"><time>${L(`${r.time}.30`, `${r.time}:30`)}</time><b>${r.state === 'off' ? '—' : r.who}</b><span class="state">${names[r.state]}</span>
        ${r.state === 'none' ? btn('remind', i, L('Hatırlat', 'Remind'), 'mini', `aria-label="${r.who}: ${L('hatırlatma gönder', 'send reminder')}"`) : ''}
        ${r.state === 'off' && s.waiting.length ? btn('fill', i, L(`${s.waiting[0]} için öner`, `Offer to ${s.waiting[0]}`), 'mini') : ''}</li>`).join('')}</ul>`;
    }
  },

  // ---------- Emlak ----------
  emlak: {
    title: () => L('İlan eşleştirme ve talep takibi', 'Listing match and lead tracking'),
    text: () => L('Müşteri ne aradığını yazar, sistem portföydeki uygun ilanları bulup danışmana iletir.', 'Clients say what they want. The system finds matching listings and passes the lead to an agent.'),
    phoneName: () => L('Müşterinin telefonu', 'Client’s phone'),
    bizName: () => L('Danışman paneli', 'Agent panel'),
    budgets: { kira: [30000, 40000, 50000], satis: [4000000, 6000000, 9000000] },
    listings: [
      { type: 'kira', rooms: 2, price: 28000, tr: 'Parka bakan daire', en: 'Flat facing the park' },
      { type: 'kira', rooms: 2, price: 38000, tr: 'Yenilenmiş çatı katı', en: 'Renovated top floor' },
      { type: 'kira', rooms: 3, price: 46000, tr: 'Balkonlu aile dairesi', en: 'Family flat with balcony' },
      { type: 'satis', rooms: 2, price: 3900000, tr: 'Metroya yakın daire', en: 'Flat near the metro' },
      { type: 'satis', rooms: 3, price: 5750000, tr: 'Bahçe katı', en: 'Garden floor' },
      { type: 'satis', rooms: 3, price: 8500000, tr: 'Deniz manzaralı daire', en: 'Sea view flat' }
    ],
    init: () => ({ type: 'kira', rooms: 2, budget: 1, leads: [{ who: 'K. B.', type: 'satis', rooms: 3, budget: 1, done: false }] }),
    match(q) { return this.listings.filter(x => x.type === q.type && x.rooms === q.rooms && x.price <= this.budgets[q.type][q.budget]); },
    label(q) { return `${q.type === 'kira' ? L('Kiralık', 'To rent') : L('Satılık', 'To buy')}, ${L(`${q.rooms}+1`, `${q.rooms} bedrooms`)}, ${L('en çok', 'up to')} ${money(this.budgets[q.type][q.budget])}`; },
    act(s, act, arg) {
      if (act === 'type') s.type = arg;
      if (act === 'rooms') s.rooms = +arg;
      if (act === 'budget') s.budget = +arg;
      if (act === 'visit') { s.leads[+arg].done = true; s.leads[+arg].fresh = false; }
      if (act === 'send') {
        s.leads.unshift({ who: L('Siz', 'You'), type: s.type, rooms: s.rooms, budget: s.budget, done: false, fresh: true });
        s.leads.length = Math.min(s.leads.length, 4);
        return L('Talebiniz danışmana iletildi.', 'Your request reached an agent.');
      }
    },
    phone(s) {
      const found = this.match(s);
      return `<h4>${L('Ne arıyorsunuz?', 'What are you looking for?')}</h4>
        <div class="field"><span>${L('Tür', 'Type')}</span><div class="chips">${chip('type', 'kira', L('Kiralık', 'Rent'), s.type === 'kira')}${chip('type', 'satis', L('Satılık', 'Buy'), s.type === 'satis')}</div></div>
        <div class="field"><span>${L('Oda', 'Bedrooms')}</span><div class="chips">${[2, 3].map(n => chip('rooms', n, L(`${n}+1`, n), s.rooms === n)).join('')}</div></div>
        <div class="field"><span>${L('En yüksek bütçe', 'Maximum budget')}</span><div class="chips">${this.budgets[s.type].map((b, i) => chip('budget', i, money(b), s.budget === i)).join('')}</div></div>
        <p class="phone-status">${found.length ? L(`${found.length} uygun ilan var`, `${found.length} matching ${found.length > 1 ? 'listings' : 'listing'}`) : L('Şu an uygun ilan yok, çıkınca haber verelim', 'No match right now, we can alert you')}</p>
        ${btn('send', '', L('Talebi gönder', 'Send request'), 'phone-cta')}`;
    },
    biz(s) {
      return stats([[L('Açık talep', 'Open leads'), s.leads.filter(l => !l.done).length], [L('Planlanan gezi', 'Visits planned'), s.leads.filter(l => l.done).length], [L('Portföy', 'Listings'), this.listings.length]]) +
        `<ul class="leads">${s.leads.map((l, i) => {
          const found = this.match(l);
          return `<li class="${l.fresh ? 'is-new' : ''}"><header><b>${l.who}</b><small>${this.label(l)}</small></header>
          <ul>${found.map(x => `<li><span>${L(x.tr, x.en)}</span><span>${money(x.price)}</span></li>`).join('') || `<li>${L('Eşleşme yok, yeni ilan gelince bildirilecek', 'No match yet, will alert on new listings')}</li>`}</ul>
          ${l.done ? `<span class="state">${L('Gezi planlandı', 'Visit planned')}</span>` : found.length ? btn('visit', i, L('Gezi planla', 'Plan a visit'), 'mini', `aria-label="${l.who}: ${L('gezi planla', 'plan a visit')}"`) : ''}</li>`;
        }).join('')}</ul>`;
    }
  },

  // ---------- Turizm ----------
  turizm: {
    title: () => L('Komisyonsuz rezervasyon ve oda takvimi', 'Direct booking and room calendar'),
    text: () => L('Misafir otelin kendi sitesinden yer ayırtır, sistem uygun odayı bulup takvime işler.', 'Guests book on the hotel’s own site. The system finds a free room and fills the calendar.'),
    phoneName: () => L('Misafirin telefonu', 'Guest’s phone'),
    bizName: () => L('Oda takvimi', 'Room calendar'),
    types: { std: { tr: 'Standart', en: 'Standard', price: 3500 }, deniz: { tr: 'Deniz manzaralı', en: 'Sea view', price: 5000 } },
    rooms: [[101, 'std'], [102, 'std'], [103, 'std'], [201, 'deniz'], [202, 'deniz']],
    days: () => currentLang === 'en' ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] : ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'],
    init: () => ({ type: 'std', day: 1, nights: 2, direct: 0, grid: ['1100011', '0001110', '1111000', '0000111', '1100000'].map(r => [...r].map(Number)) }),
    room(s) {
      return this.rooms.findIndex(([, type], i) => type === s.type && s.day + s.nights <= 7 && s.grid[i].slice(s.day, s.day + s.nights).every(x => !x));
    },
    act(s, act, arg) {
      if (act === 'type') s.type = arg;
      if (act === 'day') s.day = +arg;
      if (act === 'nights') s.nights = +arg;
      if (act === 'book') {
        const i = this.room(s);
        s.grid[i].fill(2, s.day, s.day + s.nights);
        s.direct += s.nights * this.types[s.type].price;
        return L(`Rezervasyon tamam, odanız ${this.rooms[i][0]}.`, `You’re booked into room ${this.rooms[i][0]}.`);
      }
    },
    phone(s) {
      const ok = this.room(s) >= 0;
      return `<h4>${L('Yerinizi ayırtın', 'Book your stay')}</h4>
        <div class="field"><span>${L('Oda', 'Room')}</span><div class="chips">${Object.entries(this.types).map(([id, x]) => chip('type', id, L(x.tr, x.en), s.type === id)).join('')}</div></div>
        <div class="field"><span>${L('Giriş günü', 'Arrival')}</span><div class="chips chips-4">${this.days().map((d, i) => chip('day', i, d, s.day === i)).join('')}</div></div>
        <div class="field"><span>${L('Gece', 'Nights')}</span><div class="chips">${[1, 2, 3].map(n => chip('nights', n, n, s.nights === n)).join('')}</div></div>
        ${btn('book', '', ok ? `${L('Rezervasyon yap', 'Book')} · ${money(s.nights * this.types[s.type].price)}` : L('Bu tarihte boş oda yok', 'No room on these dates'), 'phone-cta', ok ? '' : 'disabled')}`;
    },
    biz(s) {
      const full = s.grid.flat().filter(Boolean).length;
      const names = [L('boş', 'free'), L('dolu', 'taken'), L('siteden rezervasyon', 'direct booking')];
      return stats([[L('Haftalık doluluk', 'Weekly occupancy'), percent(full / 35)], [L('Siteden gelir', 'Direct income'), money(s.direct)]]) +
        `<table class="rooms"><thead><tr><th scope="col">${L('Oda', 'Room')}</th>${this.days().map(d => `<th scope="col">${d}</th>`).join('')}</tr></thead><tbody>${this.rooms.map(([no, type], i) => `<tr><th scope="row">${no}<small>${L(this.types[type].tr, this.types[type].en)}</small></th>${s.grid[i].map(x => `<td data-x="${x}"><span class="sr-only">${names[x]}</span></td>`).join('')}</tr>`).join('')}</tbody></table>
        <p class="legend"><span data-x="1">${L('Dolu', 'Taken')}</span><span data-x="2">${L('Kendi sitenizden', 'From your own site')}</span></p>`;
    }
  }
};
