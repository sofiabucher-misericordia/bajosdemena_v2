/* ========================================
   CORE.JS — Shared utility functions
   ======================================== */

// Progress bar
function initProgressBar() {
  const bar = document.querySelector('.progress-bar');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = pct + '%';
  }, { passive: true });
}

// Nav scroll effect
function initNav() {
  const nav = document.querySelector('.site-nav');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });
}

// Animated counter
function animateCounter(el, target, duration = 1800, prefix = '', suffix = '') {
  const start = performance.now();
  const isFloat = !Number.isInteger(target);
  const decimals = isFloat ? 1 : 0;

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 4); // ease out quart
    const current = eased * target;

    el.textContent = prefix + formatNumber(current, decimals) + suffix;

    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = prefix + formatNumber(target, decimals) + suffix;
  }
  requestAnimationFrame(update);
}

function formatNumber(n, decimals = 0) {
  if (n >= 1e9) return (n / 1e9).toFixed(1) + 'B';
  if (n >= 1e6) return (n / 1e6).toFixed(1) + 'M';
  return n.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

// Observe counters — fire once when visible
function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseFloat(el.dataset.counter);
        const prefix = el.dataset.prefix || '';
        const suffix = el.dataset.suffix || '';
        animateCounter(el, target, 2000, prefix, suffix);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
}

// Video autoplay on scroll
function initVideoAutoplay() {
  const videos = document.querySelectorAll('video[data-autoplay]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.play().catch(() => {});
      } else {
        entry.target.pause();
      }
    });
  }, { threshold: 0.3 });
  videos.forEach(v => observer.observe(v));
}

// KPI card animation class
function initKPICards() {
  const cards = document.querySelectorAll('.kpi-card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('in-view');
    });
  }, { threshold: 0.3 });
  cards.forEach(c => observer.observe(c));
}

// Reveal on scroll (generic)
function initReveal() {
  const els = document.querySelectorAll('[data-reveal]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  els.forEach(el => observer.observe(el));
}

// Initialize all shared features
document.addEventListener('DOMContentLoaded', () => {
  initProgressBar();
  initNav();
  initCounters();
  initVideoAutoplay();
  initKPICards();
  initReveal();
});

window.Core = { animateCounter, formatNumber };
