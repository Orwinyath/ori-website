// Projelerimiz sayfasındaki işler. Yenisi listenin başına eklenir, sayfa gerisini kendisi çizer.
// Bir müşterinin işini eklemeden önce iznini alın.
//   ad      işletmenin adı
//   tur     [Türkçe, İngilizce] ne iş yaptığı
//   tarih   'yıl-ay', sitenin yayına girdiği ay
//   metin   [Türkçe, İngilizce] işletmenin neye ihtiyacı vardı, ne yaptık
//   yapilan [[Türkçe, İngilizce], …] yapılan işler
//   gorsel  gorseller/projeler/ içindeki dosya adının başı; dört dilde birer ekran görüntüsü beklenir:
//           ori-tr.webp (1600x1000) ve telefon için ori-telefon-tr.webp (585x1266). Site tek dildeyse tekDil: 'tr' yazın.
//   link    [adres, Türkçe yazı, İngilizce yazı]
// İngilizce metinlerin Rusçası ve Arapçası dil/site.ru.js ve dil/site.ar.js dosyalarına eklenir.
const PROJELER = [
  {
    ad: 'ori.software', tur: ['Kendi sitemiz', 'Our own website'], tarih: '2026-12', gorsel: 'ori',
    metin: ['Müşterilerimize önerdiğimiz kurulumu önce kendimiz için yaptık. Site dört dilde açılıyor, mail adresimiz de aynı alan adında.', 'We set ourselves up the way we suggest to our clients. The site opens in four languages, and our email runs on the same domain.'],
    yapilan: [['Web sitesi', 'Website'], ['On iki sektör demosu', 'Twelve industry demos'], ['Seslendirmeli reklam videoları', 'Video ads with voice-over'], ['Alan adı ve kurumsal mail', 'Domain and business email']],
    link: ['demolar.html', 'Çalışan demoları deneyin', 'Try the working demos']
  }
];

oriSayfa(() => {
  const { L, kod, yerel } = ORI_DIL;
  const ay = t => new Date(`${t}-15T12:00:00Z`).toLocaleDateString(yerel, { month: 'long', year: 'numeric' });
  document.getElementById('projeler').innerHTML = PROJELER.map((p, i) => {
    const gor = tel => `gorseller/projeler/${p.gorsel}-${tel ? 'telefon-' : ''}${p.tekDil || kod}.webp`;
    const dis = /^https?:/.test(p.link[0]) ? ' target="_blank" rel="noopener"' : '';
    return `
    <article class="pj">
      <div class="pj-sahne"><img class="pj-pc" src="${gor(false)}" width="1600" height="1000" alt="${p.ad}" ${i ? 'loading="lazy"' : ''} decoding="async"><img class="pj-tel" src="${gor(true)}" width="585" height="1266" alt="" ${i ? 'loading="lazy"' : ''} decoding="async"></div>
      <div class="pj-yazi">
        <div><h2>${p.ad}</h2><p class="pj-tur">${L(...p.tur)}, ${ay(p.tarih)}</p></div>
        <div><p>${L(...p.metin)}</p><ul>${p.yapilan.map(x => `<li>${L(...x)}</li>`).join('')}</ul>
        <a class="button button-primary" href="${p.link[0]}"${dis}>${L(p.link[1], p.link[2])} <span class="yonlu">↗</span></a></div>
      </div>
    </article>`;
  }).join('');
});
