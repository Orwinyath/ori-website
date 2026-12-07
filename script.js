const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Menüyü kapat' : 'Menüyü aç');
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const recipient = 'hello@ori.studio'; // Yayına almadan önce kendi e-posta adresinizle değiştirin.
  const subject = encodeURIComponent(`Ori web sitesi — ${form.get('service')}`);
  const body = encodeURIComponent(
    `Ad: ${form.get('name')}\nE-posta: ${form.get('email')}\nKonu: ${form.get('service')}\n\nProje:\n${form.get('message')}`
  );
  document.getElementById('formStatus').textContent = 'E-posta uygulamanız açılıyor...';
  window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
});
