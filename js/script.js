// Almuntazhar Mubarak portfolio: vanilla JS
document.documentElement.classList.add('js');

// 1. Mobile menu
const toggle = document.getElementById('navToggle');
const links = document.getElementById('navLinks');
function setMenu(open) {
  links.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', open);
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
toggle.addEventListener('click', () => setMenu(!links.classList.contains('open')));
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// 2. Active nav link on scroll
const navAnchors = [...links.querySelectorAll('a')];
const sections = navAnchors.map(a => document.querySelector(a.getAttribute('href')));
function updateActive() {
  const y = window.scrollY + 120;
  let current = 0;
  sections.forEach((s, i) => { if (s.offsetTop <= y) current = i; });
  navAnchors.forEach((a, i) => a.classList.toggle('active', i === current));
}

// 3. Back-to-top button
const topBtn = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  topBtn.hidden = window.scrollY < 600;
  updateActive();
}, { passive: true });
topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
updateActive();

// 4. Dark / light mode (remembered if storage is available)
const themeBtn = document.getElementById('themeToggle');
function applyTheme(t) {
  const label = 'Switch to ' + (t === 'dark' ? 'light' : 'dark') + ' mode';
  document.documentElement.setAttribute('data-theme', t);
  themeBtn.setAttribute('aria-label', label);
  themeBtn.setAttribute('title', label);
}
let saved = null;
try { saved = localStorage.getItem('theme'); } catch (e) {}
applyTheme(saved || 'light');
themeBtn.addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try { localStorage.setItem('theme', next); } catch (e) {}
});

// 5. Missing images show a labelled placeholder instead of a broken icon
document.querySelectorAll('.ph img').forEach(img => {
  const mark = () => img.parentElement.classList.add('missing');
  if (img.complete && img.naturalWidth === 0) mark();
  img.addEventListener('error', mark);
});

// 6. Scroll reveal (Intersection Observer)
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }), { threshold: 0.12 });
  reveals.forEach(el => io.observe(el));
} else { reveals.forEach(el => el.classList.add('in')); }

// 7. Placeholder project links do nothing until a real URL is set
document.querySelectorAll('a[data-placeholder]').forEach(a =>
  a.addEventListener('click', e => e.preventDefault()));

// 8. Contact form: validate, then deliver by email through FormSubmit
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');
const submitBtn = form.querySelector('button[type="submit"]');
const submitLabel = submitBtn.textContent;
const FORM_ENDPOINT = 'https://formsubmit.co/ajax/almuntazharmubarak2009@gmail.com';
const rules = {
  name: v => v.trim().length >= 2 ? '' : 'Enter your name (at least 2 characters).',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Enter a valid email address.',
  message: v => v.trim().length >= 10 ? '' : 'Write a message of at least 10 characters.'
};
function check(field) {
  const input = form.elements[field];
  const msg = rules[field](input.value);
  document.getElementById(field + 'Err').textContent = msg;
  input.classList.toggle('invalid', !!msg);
  input.setAttribute('aria-invalid', !!msg);
  return !msg;
}
function setStatus(message, isError) {
  status.textContent = message;
  status.classList.toggle('is-error', !!isError);
}
Object.keys(rules).forEach(f => form.elements[f].addEventListener('input', () => check(f)));
form.addEventListener('submit', async e => {
  e.preventDefault();
  const ok = Object.keys(rules).map(check).every(Boolean);
  if (!ok) {
    setStatus('Please fix the errors above.', true);
    const firstInvalid = form.querySelector('.invalid');
    if (firstInvalid) firstInvalid.focus();
    return;
  }
  if (form.elements._honey.value) return; // silently drop bots

  setStatus('Sending your message...', false);
  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending...';
  form.setAttribute('aria-busy', 'true');
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const payload = Object.fromEntries(new FormData(form).entries());
    payload._url = location.href;
    const res = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !(data.success === true || data.success === 'true')) {
      throw new Error(data.message || 'Request failed');
    }
    form.reset();
    setStatus('Message sent. Thank you — I\'ll get back to you soon.', false);
  } catch (err) {
    setStatus('Sorry, the message could not be sent. Please email almuntazharmubarak2009@gmail.com directly.', true);
  } finally {
    clearTimeout(timeout);
    form.removeAttribute('aria-busy');
    submitBtn.disabled = false;
    submitBtn.textContent = submitLabel;
  }
});
