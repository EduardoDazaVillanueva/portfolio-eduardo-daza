// Interacciones del portfolio. El contenido es accesible sin este script:
// la clase "js" (que oculta los elementos antes de animarlos) solo se mantiene si este archivo se ejecuta.

const root = document.documentElement;
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Aparición progresiva al entrar en el viewport (un único IntersectionObserver, sin listeners de scroll).
function setupReveal() {
  const items = document.querySelectorAll('[data-reveal]');
  items.forEach((el) => el.style.setProperty('--i', el.dataset.reveal || '0'));

  if (prefersReduced || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in'));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  items.forEach((el) => io.observe(el));
}

// Marca el enlace de navegación de la sección visible (aria-current).
function setupActiveNav() {
  if (!('IntersectionObserver' in window)) return;

  const bySection = new Map();
  document.querySelectorAll('[data-nav-link]').forEach((link) => {
    const id = link.getAttribute('href')?.slice(1);
    const section = id ? document.getElementById(id) : null;
    if (!section) return;
    if (!bySection.has(section)) bySection.set(section, []);
    bySection.get(section).push(link);
  });

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        for (const link of bySection.get(entry.target) ?? []) {
          if (entry.isIntersecting) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        }
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  bySection.forEach((_, section) => io.observe(section));
}

// Entrada tipográfica del hero con GSAP, cargado bajo demanda.
// Si la biblioteca falla, se retira la clase "js" y todo el contenido queda visible.
async function heroIntro() {
  const lines = document.querySelectorAll('.hero-line > span');
  if (!lines.length || prefersReduced) return;

  try {
    const { gsap } = await import('gsap');
    gsap.fromTo(
      lines,
      { yPercent: 105, opacity: 1 },
      { yPercent: 0, opacity: 1, duration: 1.1, ease: 'power4.out', stagger: 0.09, delay: 0.1 },
    );
  } catch {
    root.classList.remove('js');
  }
}

// Foco lima de la rejilla del hero: sigue al puntero con suavizado.
// El bucle de animación solo corre mientras el foco se está moviendo.
function setupHeroField() {
  const hero = document.getElementById('inicio');
  const field = hero?.querySelector('.hero-field');
  if (!hero || !field || prefersReduced) return;

  const start = hero.getBoundingClientRect();
  let tx = start.width * 0.72;
  let ty = start.height * 0.4;
  let x = tx;
  let y = ty;
  let raf = 0;

  const tick = () => {
    x += (tx - x) * 0.12;
    y += (ty - y) * 0.12;
    field.style.setProperty('--mx', `${x}px`);
    field.style.setProperty('--my', `${y}px`);
    raf = Math.abs(tx - x) > 0.5 || Math.abs(ty - y) > 0.5 ? requestAnimationFrame(tick) : 0;
  };

  const move = (event) => {
    const rect = hero.getBoundingClientRect();
    tx = event.clientX - rect.left;
    ty = event.clientY - rect.top;
    if (!raf) raf = requestAnimationFrame(tick);
  };

  hero.addEventListener('pointermove', move, { passive: true });
  hero.addEventListener('pointerdown', move, { passive: true });
}

// Año del pie actualizado en el navegador, para que no quede congelado en la fecha del despliegue.
function setupYear() {
  const year = String(new Date().getFullYear());
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = year;
  });
}

function init() {
  setupReveal();
  setupActiveNav();
  setupYear();
  setupHeroField();
  root.setAttribute('data-ready', '');
  heroIntro();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
