/* ═══════════════════════════════════════════════════════════
   Vina Doliente Portfolio — main.js
   ══════════════════════════════════════════════════════════ */

/* ── Footer year ─────────────────────────────────────────── */
const yearEl = document.getElementById('footer-year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ── Nav: scroll state & mobile toggle ──────────────────── */
const nav    = document.getElementById('nav');
const burger = document.getElementById('burger');
const menu   = document.getElementById('nav-menu');

function setScrolled() {
  nav.classList.toggle('scrolled', window.scrollY > 20);
}
setScrolled();
window.addEventListener('scroll', setScrolled, { passive: true });

burger.addEventListener('click', () => {
  const open = burger.classList.toggle('open');
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
});

/* Close menu when a link is clicked */
menu.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    burger.classList.remove('open');
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

/* Close menu on outside click */
document.addEventListener('click', e => {
  if (!nav.contains(e.target) && menu.classList.contains('open')) {
    burger.classList.remove('open');
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
});

/* ── Active nav link on scroll ───────────────────────────── */
const sections   = document.querySelectorAll('section[id]');
const navLinks   = document.querySelectorAll('.nav__link[href^="#"]');

function updateActiveLink() {
  const scrollMid = window.scrollY + window.innerHeight / 2;
  let current = '';

  sections.forEach(section => {
    if (section.offsetTop <= scrollMid) current = section.id;
  });

  navLinks.forEach(link => {
    const isActive = link.getAttribute('href') === `#${current}`;
    link.style.color = isActive ? 'var(--c-primary)' : '';
    link.style.fontWeight = isActive ? '600' : '';
  });
}
window.addEventListener('scroll', updateActiveLink, { passive: true });
updateActiveLink();

/* ── Scroll-reveal via IntersectionObserver ─────────────── */
const revealEls = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

revealEls.forEach(el => observer.observe(el));

/* ── Hero image fallback ─────────────────────────────────── */
const heroImg = document.querySelector('.hero__img');
if (heroImg) {
  heroImg.addEventListener('error', () => {
    heroImg.style.display = 'none';
    const placeholder = document.querySelector('.hero__img-placeholder');
    if (placeholder) placeholder.style.opacity = '0.5';
  });
}

/* Portfolio image fallback */
document.querySelectorAll('.portfolio-card__img').forEach(img => {
  img.addEventListener('error', () => {
    img.style.display = 'none';
    const ph = img.nextElementSibling;
    if (ph && ph.classList.contains('portfolio-card__placeholder')) {
      ph.style.opacity = '1';
    }
  });
});

/* ── Contact form ────────────────────────────────────────── */
const form    = document.getElementById('contact-form');
const success = document.getElementById('form-success');

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();

    /* Basic client-side validation */
    const required = form.querySelectorAll('[required]');
    let valid = true;

    required.forEach(field => {
      field.classList.remove('error');
      if (!field.value.trim()) {
        field.classList.add('error');
        valid = false;
      }
    });

    if (!valid) {
      const firstError = form.querySelector('.error');
      if (firstError) firstError.focus();
      return;
    }

    const btn = document.getElementById('form-submit');
    const label = btn.querySelector('.btn__label');
    const origText = label.textContent;

    /* Simulate sending */
    btn.disabled = true;
    label.textContent = 'Sending…';

    setTimeout(() => {
      btn.disabled = false;
      label.textContent = origText;
      form.reset();
      if (success) {
        success.textContent = '✓ Message sent! I\'ll get back to you within 24 hours.';
        setTimeout(() => { success.textContent = ''; }, 6000);
      }
    }, 1200);
  });

  /* Clear error state on input */
  form.querySelectorAll('input, textarea').forEach(field => {
    field.addEventListener('input', () => field.classList.remove('error'));
  });
}

/* ── Smooth scroll polyfill for anchor links ─────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
