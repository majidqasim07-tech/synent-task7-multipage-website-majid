const root = document.documentElement;
root.classList.add('js');

// Responsive menu
const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
  menu.textContent = open ? 'Close' : 'Menu';
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); }
});

// Scroll reveal
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  root.classList.add('anim');
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add('in'); observer.unobserve(entry.target); }
  }), { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

// Reading progress bar
function progress() {
  const max = root.scrollHeight - innerHeight;
  root.style.setProperty('--progress', max > 0 ? scrollY / max : 0);
}
addEventListener('scroll', progress, { passive: true });
addEventListener('resize', progress);
progress();

// Contact form: builds an email draft
const form = document.querySelector('form');
if (form) form.addEventListener('submit', (e) => {
  e.preventDefault();
  const [name, type, msg] = ['name', 'type', 'msg'].map((id) => document.getElementById(id).value.trim());
  const status = form.querySelector('.status');
  if (!name || !msg) { status.textContent = 'Enter your name and some details.'; return; }
  status.textContent = 'Opening your email app. If nothing happens, email the address above.';
  location.href = `mailto:majidqasim06@gmail.com?subject=${encodeURIComponent(type + ' enquiry from ' + name)}&body=${encodeURIComponent(msg)}`;
});
