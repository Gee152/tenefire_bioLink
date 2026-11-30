/**
 * Inicializador de Scroll Reveal via IntersectionObserver para elementos com classe .scroll-reveal
 */
export function initScrollReveal() {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      rootMargin: '0px 0px -40px 0px',
      threshold: 0.12,
    }
  );

  const elements = document.querySelectorAll('.scroll-reveal:not(.is-visible)');
  elements.forEach((el) => observer.observe(el));

  return observer;
}
