/**
 * Interações discretas: progresso de leitura, cabeçalho, menu móvel,
 * revelação suave, seção ativa e filtro da trajetória.
 * Sem captura de rolagem: a página rola de forma nativa.
 */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

/* Progresso de leitura + cabeçalho ------------------------------------------------ */
const bar = $('.reading-progress');
const header = $('.site-header');
let ticking = false;

const onScroll = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const progress = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
  if (bar) bar.style.transform = `scaleX(${progress})`;
  header?.classList.toggle('is-scrolled', window.scrollY > 8);
  ticking = false;
};
window.addEventListener(
  'scroll',
  () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScroll);
    }
  },
  { passive: true }
);
onScroll();

/* Menu móvel ------------------------------------------------------------------------ */
const toggle = $('.menu-toggle');
const nav = $('#site-nav');

const setMenu = (open) => {
  nav?.classList.toggle('open', open);
  toggle?.setAttribute('aria-expanded', String(open));
  toggle?.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
};
toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
$$('a', nav).forEach((link) => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenu(false);
});

/* Revelação suave ------------------------------------------------------------------- */
const reveals = $$('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('is-visible'));
}

/* Seção ativa no menu ---------------------------------------------------------------- */
const links = $$('.site-nav a');
const targets = links.map((link) => $(link.getAttribute('href') || '')).filter(Boolean);

if ('IntersectionObserver' in window && targets.length) {
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
          const active = link.getAttribute('href') === `#${entry.target.id}`;
          if (active) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        });
      });
    },
    { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
  );
  targets.forEach((section) => spy.observe(section));
}

/* Filtro da trajetória --------------------------------------------------------------- */
const chips = $$('.chip[data-filter]');
const entries = $$('#timeline .entry');
const count = $('#timeline-count');

chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    const filter = chip.dataset.filter;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));

    let shown = 0;
    entries.forEach((entry) => {
      const match = filter === 'all' || entry.dataset.kind === filter;
      entry.hidden = !match;
      if (match) {
        shown += 1;
        entry.classList.add('is-visible');
      }
    });

    if (count) {
      const total = count.dataset.total ?? String(entries.length);
      count.textContent = `Exibindo ${shown} de ${total} etapas`;
    }
  });
});
