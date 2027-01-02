import { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import BrandMark from '../common/BrandMark';
import Button from '../common/Button';
import { useApp } from '../../context/AppContext';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/jobs', label: 'Explore Jobs' },
  { to: '/process', label: 'Process' },
  { to: '/about', label: 'About Us' },
];

export function PublicNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0, opacity: 0 });
  const navRefs = useRef([]);
  const navContainerRef = useRef(null);

  const { demoRole } = useApp();
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Subtle elevation on scroll
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Measure & move the sliding indicator to the active link
  const moveIndicatorToElement = (el) => {
    if (!el || !navContainerRef.current) return;
    const containerRect = navContainerRef.current.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    setIndicatorStyle({
      left: elRect.left - containerRect.left,
      width: elRect.width,
      opacity: 1,
    });
  };

  const resetIndicatorToActive = () => {
    const activeIndex = navLinks.findIndex((item) =>
      item.to === '/'
        ? location.pathname === '/'
        : location.pathname.startsWith(item.to)
    );
    if (activeIndex !== -1 && navRefs.current[activeIndex]) {
      moveIndicatorToElement(navRefs.current[activeIndex]);
    } else {
      setIndicatorStyle((prev) => ({ ...prev, opacity: 0 }));
    }
  };

  useEffect(() => {
    resetIndicatorToActive();
    window.addEventListener('resize', resetIndicatorToActive);
    return () => window.removeEventListener('resize', resetIndicatorToActive);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  const portalTarget =
    demoRole === 'hr'
      ? '/hr'
      : demoRole === 'admin'
      ? '/admin'
      : demoRole === 'candidate'
      ? '/candidate'
      : '/login';

  const actionLabel = demoRole ? 'Open Portal' : 'Sign In';

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 border-b ${
        isScrolled
          ? 'bg-canvas/85 backdrop-blur-md border-border-hairline shadow-sm'
          : 'bg-canvas/95 backdrop-blur-sm border-border-hairline/60'
      }`}
    >
      <div className="w-full mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark */}
        <Link
          to="/"
          className="whitespace-nowrap shrink-0 transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
          aria-label="GrowthNest Home"
        >
          <BrandMark size={42} />
        </Link>

        {/* Zone 2: Animated Sliding Pill Navigation */}
        <nav
          ref={navContainerRef}
          onMouseLeave={resetIndicatorToActive}
          className="hidden md:flex relative items-center gap-1 p-1 rounded-full bg-surface/60 border border-border-hairline/80"
          aria-label="Primary navigation"
        >
          {/* Floating sliding capsule background */}
          <span
            aria-hidden="true"
            style={{
              transform: `translateX(${indicatorStyle.left}px)`,
              width: `${indicatorStyle.width}px`,
              opacity: indicatorStyle.opacity,
            }}
            className="absolute top-1 bottom-1 left-0 rounded-full bg-canvas shadow-sm border border-border-hairline transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none"
          />

          {navLinks.map((item, index) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              ref={(el) => (navRefs.current[index] = el)}
              onMouseEnter={(e) => moveIndicatorToElement(e.currentTarget)}
              className={({ isActive }) =>
                `relative z-10 flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'text-brand-forest'
                    : 'text-ink-secondary hover:text-ink'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`w-1.5 h-1.5 rounded-full bg-brand-forest transition-all duration-300 ${
                      isActive
                        ? 'opacity-100 scale-100'
                        : 'opacity-0 scale-0 -ml-1.5'
                    }`}
                  />
                  <span>{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Primary action */}
        <div className="hidden md:flex items-center shrink-0">
          <Link
            to={portalTarget}
            className="transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
          >
            <Button size="sm">{actionLabel}</Button>
          </Link>
        </div>

        {/* Mobile Menu Trigger with smooth icon swap */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden relative w-10 h-10 -mr-2 rounded-lg text-ink hover:bg-surface cursor-pointer flex items-center justify-center transition-colors"
        >
          <Menu
            className={`w-5 h-5 absolute transition-all duration-300 ease-out ${
              menuOpen ? 'opacity-0 rotate-90 scale-75' : 'opacity-100 rotate-0 scale-100'
            }`}
          />
          <X
            className={`w-5 h-5 absolute transition-all duration-300 ease-out ${
              menuOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-75'
            }`}
          />
        </button>
      </div>

      {/* Animated Mobile Menu Drawer (pure CSS grid reveal) */}
      <div
        className={`md:hidden grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          menuOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 pointer-events-none'
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-border-hairline bg-canvas px-5 py-5 space-y-1.5">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-surface text-brand-forest translate-x-1'
                      : 'text-ink-secondary hover:bg-surface/70 hover:text-ink'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-brand-forest" />}
                  </>
                )}
              </NavLink>
            ))}

            <div className="pt-3 mt-2 border-t border-border-hairline">
              <Link to={portalTarget} className="block">
                <Button className="w-full">{actionLabel}</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default PublicNavbar;