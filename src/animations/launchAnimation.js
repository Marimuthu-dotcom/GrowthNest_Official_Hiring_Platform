import gsap from 'gsap';

export function prefersReducedMotion() {
  if (typeof window === 'undefined') return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Branded 1.6s Launch Sequence Timeline
 */
export function runLaunchTimeline(container, onComplete) {
  if (!container || prefersReducedMotion()) {
    onComplete?.();
    return () => {};
  }

  const ctx = gsap.context(() => {
    const tl = gsap.timeline({
      onComplete: () => onComplete?.(),
    });

    tl.fromTo(
      '[data-launch="logo"]',
      { scale: 0.85, opacity: 0, y: 12 },
      { scale: 1, opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' }
    )
      .fromTo(
        '[data-launch="wordmark"]',
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.42, ease: 'power3.out' },
        '-=0.22'
      )
      .fromTo(
        '[data-launch="tagline"]',
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.35, ease: 'power2.out' },
        '-=0.2'
      )
      .fromTo(
        '[data-launch="accent-line"]',
        { scaleX: 0 },
        { scaleX: 1, duration: 0.5, ease: 'power2.inOut', transformOrigin: 'left center' },
        '-=0.25'
      )
      .to(container, {
        opacity: 0,
        duration: 0.35,
        ease: 'power2.inOut',
        delay: 0.18,
      });
  }, container);

  return () => ctx.revert();
}
