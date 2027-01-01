import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from './launchAnimation';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scope hero entrance animations cleanly with gsap.context for React StrictMode safety.
 */
export function runHeroReveal(scopeRef) {
  if (!scopeRef?.current || prefersReducedMotion()) return () => {};

  const ctx = gsap.context(() => {
    gsap.fromTo(
      '[data-hero-reveal]',
      { opacity: 0, y: 18 },
      {
        opacity: 1,
        y: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      }
    );
  }, scopeRef);

  return () => ctx.revert();
}

/**
 * Scroll-triggered staggered section reveals (compositor-only opacity + transform).
 */
export function runScrollReveals(scopeRef) {
  if (!scopeRef?.current || prefersReducedMotion()) return () => {};

  const ctx = gsap.context(() => {
    const groups = gsap.utils.toArray('[data-reveal-group]');
    groups.forEach((group) => {
      const items = group.querySelectorAll('[data-reveal-item]');
      if (!items.length) return;
      gsap.fromTo(
        items,
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: group,
            start: 'top 84%',
            once: true,
          },
        }
      );
    });
  }, scopeRef);

  return () => ctx.revert();
}
