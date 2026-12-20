// Revela las secciones marcadas con data-reveal cuando entran en pantalla o reciben el foco por teclado.
// Sin JavaScript, o con «reducir movimiento», todo el contenido es visible desde el principio.
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const targets = [...document.querySelectorAll('[data-reveal]')];

if (targets.length && 'IntersectionObserver' in window && !reduced.matches) {
  document.documentElement.classList.add('reveal-ready');
  const show = el => el.classList.add('is-revealed');
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      show(entry.target);
      observer.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.01 });
  for (const el of targets) {
    observer.observe(el);
    el.addEventListener('focusin', () => show(el), { once: true });
  }
}
