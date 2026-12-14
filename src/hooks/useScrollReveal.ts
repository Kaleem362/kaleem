import { useEffect, useRef } from 'react';

export function useScrollReveal() {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const main = mainRef.current;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!main || !('IntersectionObserver' in window)) return;

    const targets = Array.from(main.querySelectorAll<HTMLElement>('[data-reveal]'));
    const pending = new Set(targets);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting || !(target instanceof HTMLElement)) return;
        target.dataset.reveal = 'visible';
        pending.delete(target);
        observer.unobserve(target);
      });
    }, { threshold: .15 });

    function configure() {
      for (const target of pending) {
        if (preference.matches) {
          observer.unobserve(target);
          target.dataset.reveal = '';
        } else {
          target.dataset.reveal = 'pending';
          observer.observe(target);
        }
      }
    }

    configure();
    preference.addEventListener('change', configure);
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', configure);
      targets.forEach((target) => { target.dataset.reveal = ''; });
    };
  }, []);

  return mainRef;
}
