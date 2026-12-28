// Reklam ve Projelerimiz sayfalarının ortak kodu: dil, menü, ekran görüntüleri, videolar.
// Türkçesi HTML'de, İngilizcesi aynı etiketin data-en özelliğinde; Rusçası ve Arapçası dil/site.ru.js ve dil/site.ar.js içinde.
// Sayfanın kendi çizeceği bir şey varsa oriSayfa(ciz) ile verilir; dil her değiştiğinde yeniden çalışır.
function oriSayfa(kendi) {
  const { L } = ORI_DIL;
  const aciklama = document.querySelector('meta[name="description"]');

  const videoGoz = new IntersectionObserver(liste => liste.forEach(k => {
    if (k.isIntersecting) k.target.play().catch(() => {}); else k.target.pause();
  }), { threshold: .35 });
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData) document.querySelectorAll('video').forEach(v => videoGoz.observe(v));

  function ciz() {
    kendi?.();
    oriMenu();
    document.querySelectorAll('[data-en]').forEach(n => {
      n.dataset.tr ??= n.innerHTML;
      n.innerHTML = L(n.dataset.tr, n.dataset.en);
    });
    document.querySelectorAll('[data-en-aria]').forEach(n => {
      n.dataset.trAria ??= n.getAttribute('aria-label');
      n.setAttribute('aria-label', L(n.dataset.trAria, n.dataset.enAria));
    });
    aciklama.dataset.tr ??= aciklama.content;
    aciklama.content = L(aciklama.dataset.tr, aciklama.dataset.enIcerik);
    // Ekran görüntüleri her dilde ayrı dosya: gorseller/oto/vitrin-telefon-site-tr.webp
    document.querySelectorAll('img[data-shot]').forEach(n => { n.src = n.src.replace(/-[a-z]{2}\.webp$/, `-${ORI_DIL.kod}.webp`); });
  }
  document.querySelector('.lang-switch').addEventListener('click', e => {
    const b = e.target.closest('[data-lang]');
    if (b) ORI_DIL.sec(b.dataset.lang, ciz);
  });
  ORI_DIL.hazirsa(ciz);
}
