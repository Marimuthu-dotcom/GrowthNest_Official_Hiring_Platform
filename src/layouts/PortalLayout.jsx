import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Menu } from 'lucide-react';
import PortalSidebar from '../components/navigation/PortalSidebar';
import { useApp } from '../context/AppContext';

export function PortalLayout({ portalName, navItems, roleLabel, userSummary }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { demoRole } = useApp();

  return (
    <div className="min-h-screen bg-surface flex overflow-x-clip">
      <PortalSidebar
        portalName={portalName}
        navItems={navItems}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
      <header className="sticky top-0 z-30 h-16 bg-canvas/95 backdrop-blur-md  px-4 sm:px-8 flex items-center justify-between gap-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        {/* Left: Mobile Menu + Portal Title */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation sidebar"
            className="lg:hidden p-2 -ml-2 rounded-lg text-ink hover:bg-surface active:scale-95 transition-all cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2.5 min-w-0">
            <span className="hidden sm:inline-block w-2 h-2 rounded-full bg-brand-forest shrink-0" />
            <p className="text-sm sm:text-[15px] font-semibold tracking-tight text-ink truncate">
              {portalName}
            </p>
          </div>
        </div>

        {/* Right: Role Pill + Profile Chip */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-surface border border-border-hairline text-ink-muted whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-kelly" />
            {demoRole ? `Demo Role: ${roleLabel}` : `Preview Mode · ${roleLabel}`}
          </span>

          <div className="hidden sm:block h-6 w-px bg-border-hairline" />

          <div className="flex items-center gap-2.5 pl-1 pr-2 py-1 rounded-xl hover:bg-surface/80 transition-colors">
            <div className="text-right leading-tight hidden xs:block">
              <p className="text-sm font-semibold text-ink whitespace-nowrap">
                {userSummary.name}
              </p>
              <p className="text-[11px] text-ink-muted whitespace-nowrap">
                {userSummary.subtitle}
              </p>
            </div>

            <div className="w-8 h-8 rounded-full bg-brand-forest/10 border border-brand-forest/20 text-brand-forest flex items-center justify-center text-xs font-bold shrink-0">
              {userSummary.name
                ?.split(' ')
                .map((n) => n[0])
                .slice(0, 2)
                .join('')
                .toUpperCase()}
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 p-5 sm:p-8 max-w-340 w-full mx-auto">
        <Outlet />
      </main>
    </div>
    </div>
  );
}

export default PortalLayout;
