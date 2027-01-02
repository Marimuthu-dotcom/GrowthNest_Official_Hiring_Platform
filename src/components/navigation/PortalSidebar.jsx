import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { LogOut, X, ArrowLeft } from 'lucide-react';
import BrandMark from '../common/BrandMark';
import { useApp } from '../../context/AppContext';

export function PortalSidebar({ portalName, navItems, mobileOpen, onCloseMobile }) {
  const { signOutDemo } = useApp();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const itemRefs = useRef([]);
  const [indicatorStyle, setIndicatorStyle] = useState({
    top: 0,
    height: 0,
    opacity: 0,
  });

  // Slide the active highlight to whichever NavLink is currently active
  useEffect(() => {
    const activeIndex = navItems.findIndex((item) =>
      item.end ? pathname === item.to : pathname === item.to || pathname.startsWith(`${item.to}/`)
    );

    const activeEl = itemRefs.current[activeIndex];
    if (activeEl) {
      setIndicatorStyle({
        top: activeEl.offsetTop,
        height: activeEl.offsetHeight,
        opacity: 1,
      });
    } else {
      setIndicatorStyle((prev) => ({ ...prev, opacity: 0 }));
    }
  }, [pathname, navItems]);

  const handleSignOut = () => {
    signOutDemo();
    navigate('/login');
  };

  const content = (
    <div className="flex flex-col h-full bg-canvas/95 backdrop-blur-md  w-65 shrink-0">
      {/* Brand Header */}
      <div className="h-16 px-5 flex items-center justify-between ">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="cursor-pointer rounded-lg p-1 -ml-1 hover:bg-surface/70 active:scale-95 transition-all"
          aria-label="Back to public site"
        >
          <BrandMark size={40} />
        </button>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close sidebar"
          className="lg:hidden p-1.5 rounded-lg text-ink-muted hover:text-ink hover:bg-surface active:scale-95 transition-all cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Portal Section Label */}
      <div className="px-5 pt-6 pb-2 flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-brand-forest shrink-0" />
        <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted truncate">
          {portalName}
        </p>
      </div>

      {/* Navigation Links with Sliding Active Pill */}
      <nav
        className="relative flex-1 overflow-y-auto px-3 py-2 space-y-1"
        aria-label={`${portalName} navigation`}
      >
        {/* Sliding Active Background Pill + Left Bar */}
        <div
          aria-hidden="true"
          style={{
            transform: `translateY(${indicatorStyle.top}px)`,
            height: `${indicatorStyle.height}px`,
            opacity: indicatorStyle.opacity,
          }}
          className="absolute left-3 right-3 top-0 rounded-xl bg-brand-forest/10  pointer-events-none transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        >
          <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-1 rounded-r-full bg-brand-forest" />
        </div>

        {navItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              onClick={onCloseMobile}
              className={({ isActive }) =>
                `relative z-10 group flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors duration-200 whitespace-nowrap active:scale-[0.98] ${
                  isActive
                    ? 'text-brand-forest font-semibold'
                    : 'text-ink-secondary hover:text-ink hover:bg-surface/60'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className="flex items-center gap-2.5 min-w-0 pl-0.5">
                    <Icon
                      className={`w-4 h-4 shrink-0 transition-all duration-200 ${
                        isActive
                          ? 'text-brand-forest scale-110'
                          : 'text-ink-muted group-hover:text-ink group-hover:translate-x-0.5'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="truncate transition-transform duration-200 group-hover:translate-x-0.5">
                      {item.label}
                    </span>
                  </span>

                  {item.count > 0 && (
                    <span
                      className={`text-[11px] font-mono tabular-nums px-2 py-0.5 rounded-full font-semibold transition-all duration-200 ${
                        isActive
                          ? 'bg-brand-forest text-canvas scale-105'
                          : 'bg-surface-muted text-brand-forest '
                      }`}
                    >
                      {item.count}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Footer Actions */}
      <div className="p-3  bg-surface/30 space-y-1">
        <button
          type="button"
          onClick={() => {
            onCloseMobile?.();
            navigate('/jobs');
          }}
          className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-ink-secondary hover:bg-surface hover:text-ink active:scale-[0.99] cursor-pointer transition-all"
        >
          <ArrowLeft className="w-4 h-4 shrink-0 text-ink-muted" aria-hidden="true" />
          <span>Public Careers Site</span>
        </button>

        <button
          type="button"
          onClick={handleSignOut}
          className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-status-danger hover:bg-status-danger-bg active:scale-[0.99] cursor-pointer transition-all"
        >
          <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Exit Demo Portal</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block h-screen sticky top-0 shrink-0">{content}</aside>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex bg-ink/40 backdrop-blur-xs transition-opacity"
          onClick={(e) => {
            if (e.target === e.currentTarget) onCloseMobile?.();
          }}
        >
          {content}
        </div>
      )}
    </>
  );
}

export default PortalSidebar;