/* ============================================================
   FRAMI CLAD RESTAURANT — script.js
   ============================================================ */

// ── Navbar scroll ─────────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  highlightActiveNav();
});

// ── Mobile menu ───────────────────────────────────────────
const burger  = document.getElementById('burger');
const navMenu = document.getElementById('navMenu');

burger.addEventListener('click', () => {
  const open = navMenu.classList.toggle('open');
  const s = burger.querySelectorAll('span');
  s[0].style.transform = open ? 'rotate(45deg) translate(5px,5px)'  : '';
  s[1].style.opacity   = open ? '0' : '1';
  s[2].style.transform = open ? 'rotate(-45deg) translate(5px,-5px)' : '';
});

document.querySelectorAll('.nav-item').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    const s = burger.querySelectorAll('span');
    s[0].style.transform = s[2].style.transform = '';
    s[1].style.opacity = '1';
  });
});

// ── Active nav on scroll ──────────────────────────────────
function highlightActiveNav() {
  const sections = document.querySelectorAll('section[id], footer[id]');
  const offset   = window.scrollY + 100;
  sections.forEach(sec => {
    const link = document.querySelector(`.nav-item[href="#${sec.id}"]`);
    if (!link) return;
    const inView = offset >= sec.offsetTop && offset < sec.offsetTop + sec.offsetHeight;
    link.classList.toggle('active', inView);
  });
}

// ── Scroll reveal ─────────────────────────────────────────
function setupReveal() {
  const els = document.querySelectorAll(
    '.feat-card, .about-photos, .about-text, .stat-item, .p-img, .fcol'
  );
  els.forEach(el => el.classList.add('reveal'));

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const sibs = [...entry.target.parentElement.children].filter(c => c.classList.contains('reveal'));
      const idx  = sibs.indexOf(entry.target);
      entry.target.style.transitionDelay = `${idx * 90}ms`;
      entry.target.classList.add('visible');
      io.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  els.forEach(el => io.observe(el));
}

// ── Animated counters ─────────────────────────────────────
function setupCounters() {
  const nums = document.querySelectorAll('.stat-number[data-target]');
  const io   = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = parseInt(el.dataset.target);
      const dur    = 1200;
      const step   = 16;
      const inc    = target / (dur / step);
      let   cur    = 0;
      const timer  = setInterval(() => {
        cur += inc;
        if (cur >= target) { el.textContent = target; clearInterval(timer); }
        else el.textContent = Math.floor(cur);
      }, step);
      io.unobserve(el);
    });
  }, { threshold: 0.5 });
  nums.forEach(n => io.observe(n));
}

// ── Feature card click highlight ─────────────────────────
function setupFeatureCards() {
  document.querySelectorAll('.feat-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.feat-card').forEach(c => c.classList.remove('feat-active'));
      card.classList.add('feat-active');
    });
  });
}

// ── Newsletter signup ─────────────────────────────────────
document.getElementById('signupBtn').addEventListener('click', () => {
  const input = document.getElementById('newsEmail');
  const email = input.value.trim();
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!valid) { showToast('Please enter a valid email address.'); return; }
  showToast('✓ Subscribed! Thank you for joining Frami Clad.');
  input.value = '';
});

// ── Toast ─────────────────────────────────────────────────
let toastTimeout;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => t.classList.remove('show'), 3800);
}

// ── Smooth scroll ─────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});

// ── Init ──────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  setupReveal();
  setupCounters();
  setupFeatureCards();
});