/* ========================================
   MAIN.JS — Bajos de Mena presentation
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
  initGSAPAnimations();
  initEtapasTabs();
  initChartBudget();
});

// ---- GSAP SCROLL ANIMATIONS ----
function initGSAPAnimations() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  // Hero pin — subtle parallax on bg
  gsap.to('.hero__bg', {
    y: 120,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1.5,
    }
  });

  // Quienes somos — image reveal
  gsap.fromTo('.quienes-img-wrap', {
    clipPath: 'inset(100% 0 0 0)',
    opacity: 0
  }, {
    clipPath: 'inset(0% 0 0 0)',
    opacity: 1,
    duration: 1.2,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.quienes-img-wrap',
      start: 'top 75%',
    }
  });

  // Section headings parallax
  gsap.utils.toArray('.section-heading-sticky').forEach(el => {
    gsap.fromTo(el, { y: 30, opacity: 0 }, {
      y: 0, opacity: 1,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 80%',
      }
    });
  });

  // Etapas cards stagger
  gsap.utils.toArray('.etapa-card').forEach((card, i) => {
    gsap.fromTo(card, { y: 60, opacity: 0 }, {
      y: 0, opacity: 1,
      duration: 0.8,
      delay: i * 0.12,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.etapas-grid',
        start: 'top 75%',
      }
    });
  });

  // Budget items slide in
  gsap.utils.toArray('.budget-item').forEach((item, i) => {
    gsap.fromTo(item, { x: -40, opacity: 0 }, {
      x: 0, opacity: 1,
      duration: 0.7,
      delay: i * 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.budget-breakdown',
        start: 'top 80%',
      }
    });
  });

  // KPI grid
  gsap.utils.toArray('.kpi-card').forEach((card, i) => {
    gsap.fromTo(card, { y: 40, opacity: 0 }, {
      y: 0, opacity: 1,
      duration: 0.7,
      delay: i * 0.08,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.kpi-grid',
        start: 'top 80%',
      }
    });
  });

  // Gallery items reveal
  gsap.utils.toArray('.bajos-gallery .gallery-item').forEach((item, i) => {
    gsap.fromTo(item, { scale: 1.1, opacity: 0 }, {
      scale: 1, opacity: 1,
      duration: 0.9,
      delay: i * 0.12,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.bajos-gallery',
        start: 'top 75%',
      }
    });
  });

  // Cierre logo pulse
  gsap.fromTo('.cierre__logo', { scale: 0.6, opacity: 0 }, {
    scale: 1, opacity: 1,
    duration: 1,
    ease: 'back.out(1.7)',
    scrollTrigger: {
      trigger: '.cierre',
      start: 'top 60%',
    }
  });

  gsap.fromTo('.cierre__quote', { y: 40, opacity: 0 }, {
    y: 0, opacity: 1,
    duration: 0.9,
    delay: 0.3,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.cierre',
      start: 'top 60%',
    }
  });

  // Subtotal CTA scale
  gsap.fromTo('.subtotal-cta', { scale: 0.97, opacity: 0 }, {
    scale: 1, opacity: 1,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.subtotal-cta',
      start: 'top 85%',
    }
  });
}

// ---- ETAPAS TABS ----
function initEtapasTabs() {
  const buttons = document.querySelectorAll('.etapas-nav button');
  const panels = document.querySelectorAll('.etapa-panel');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      buttons.forEach(b => b.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const panel = document.getElementById('etapa-' + target);
      if (panel) panel.classList.add('active');
    });
  });
}

// ---- CHART PRESUPUESTO ----
function initChartBudget() {
  const canvas = document.getElementById('chartPresupuesto');
  if (!canvas || typeof Chart === 'undefined') return;

  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      renderChart(canvas);
      observer.disconnect();
    }
  }, { threshold: 0.4 });
  observer.observe(canvas);
}

function renderChart(canvas) {
  const ctx = canvas.getContext('2d');

  const gradient1 = ctx.createLinearGradient(0, 0, 0, 300);
  gradient1.addColorStop(0, 'rgba(245,200,0,0.9)');
  gradient1.addColorStop(1, 'rgba(245,200,0,0.3)');

  const gradient2 = ctx.createLinearGradient(0, 0, 0, 300);
  gradient2.addColorStop(0, 'rgba(245,200,0,0.4)');
  gradient2.addColorStop(1, 'rgba(245,200,0,0.1)');

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Saneamiento\nTerreno', 'Edificio\nContenedores', 'Iglesia\n(Etapa 2)', 'Etapas\n3 y 4'],
      datasets: [{
        label: 'Inversión (CLP $M)',
        data: [780, 500, 600, 706],
        backgroundColor: [gradient1, gradient2, gradient2, gradient2],
        borderColor: ['rgba(245,200,0,1)', 'rgba(245,200,0,0.5)', 'rgba(245,200,0,0.5)', 'rgba(245,200,0,0.3)'],
        borderWidth: 1,
        borderRadius: 2,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: {
        duration: 1500,
        easing: 'easeOutQuart',
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: 'rgba(20,20,20,0.95)',
          borderColor: 'rgba(245,200,0,0.4)',
          borderWidth: 1,
          titleColor: '#F5C800',
          bodyColor: '#F2EFE6',
          padding: 12,
          callbacks: {
            label: ctx => ' $' + ctx.raw + 'M CLP'
          }
        }
      },
      scales: {
        x: {
          ticks: { color: 'rgba(242,239,230,0.5)', font: { family: "'DM Mono'", size: 11 } },
          grid: { color: 'rgba(245,200,0,0.06)' },
          border: { color: 'rgba(245,200,0,0.15)' }
        },
        y: {
          ticks: {
            color: 'rgba(242,239,230,0.5)',
            font: { family: "'DM Mono'", size: 11 },
            callback: v => '$' + v + 'M'
          },
          grid: { color: 'rgba(245,200,0,0.06)' },
          border: { color: 'rgba(245,200,0,0.15)' }
        }
      }
    }
  });
}
