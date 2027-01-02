import { useEffect, useRef, useState } from 'react';
import brandConfig from '../../config/brandConfig';
import appConfig from '../../config/appConfig';
import { runLaunchTimeline, prefersReducedMotion } from '../../animations/launchAnimation';
import BrandMark from './BrandMark';

export function LaunchScreen({ onDone = undefined }) 
{
  const containerRef = useRef(null);
  const [visible, setVisible] = useState(() => {
    try {
      if (prefersReducedMotion()) 
        return false;
      return sessionStorage.getItem(appConfig.launchScreenSessionKey) !== 'true';
    } 
    catch 
    {
      return false;
    }
  });

  const handleFinish = () => {
    try {
      sessionStorage.setItem(appConfig.launchScreenSessionKey, 'true');
    } 
    catch {
      // Ignore storage errors
    }
    setVisible(false);
    onDone?.();
  };

  useEffect(() => {
    if (!visible) 
      return;
    const cleanup = runLaunchTimeline(containerRef.current, handleFinish);
    return cleanup;
  }, [visible]);

  if (!visible) 
    return null;

  return (
    <div
      ref={containerRef}
      role="status"
      aria-label={`Loading ${brandConfig.platformName}`}
      className="fixed inset-0 z-100 flex flex-col items-center justify-center bg-canvas px-6"
    >
      <div className="flex flex-col items-center text-center max-w-md">
        <div data-launch="logo" className="mb-5 opacity-0">
          <BrandMark size={110} showWordmark={false} />
        </div>
        <div
          data-launch="wordmark"
          className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink opacity-0"
        >
          {brandConfig.companyName}
        </div>
        <div
          data-launch="accent-line"
          className="w-20 h-0.5 bg-linear-to-r from-brand-kelly via-brand-forest to-brand-saffron my-4 rounded-full scale-x-0 origin-left"
        />
        <p data-launch="tagline" className="text-sm text-ink-muted opacity-0">
          {brandConfig.launchTagline}
        </p>
      </div>

      <button
        type="button"
        onClick={handleFinish}
        className="absolute bottom-8 right-8 text-xs font-medium text-ink-muted hover:text-ink underline underline-offset-4 cursor-pointer px-3 py-2"
      >
        Skip intro
      </button>
    </div>
  );
}

export default LaunchScreen;

