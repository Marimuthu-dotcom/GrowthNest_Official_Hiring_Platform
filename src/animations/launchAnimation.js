import gsap from 'gsap';

export function prefersReducedMotion() 
{
  if (typeof window === 'undefined') 
    return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/*
 * Branded 2.2s Launch Sequence Timeline
 */
export function runLaunchTimeline(container, onComplete)
{
  if (!container || prefersReducedMotion())
  {
    onComplete?.();
    return () => {};
  }

  const ctx = gsap.context(() => {
    const tl = gsap.timeline({
      onComplete: () => onComplete?.(),
    });

    // Logo animation - 4 seconds
    tl.fromTo(
      '[data-launch="logo"]',
      { scale: 0.65, opacity: 0, y: 20 },
      {
        scale: 1,
        opacity: 1,
        y: 0,
        duration: 4,
        ease: 'power1.out'
      },
      0
    )

    // Company name
    .fromTo(
      '[data-launch="wordmark"]',
      { y: 14, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out'
      },
      1
    )

    // Tagline
    .fromTo(
      '[data-launch="tagline"]',
      { y: 10, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power2.out'
      },
      1.7
    )

    // Accent line
    .fromTo(
      '[data-launch="accent-line"]',
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1,
        ease: 'power2.inOut',
        transformOrigin: 'left center'
      },
      2.2
    )

    // Fade out
    .to(
      container,
      {
        opacity: 0,
        duration: 0.4,
        ease: 'power2.inOut'
      },
      4
    );

  }, container);

  return () => ctx.revert();
}