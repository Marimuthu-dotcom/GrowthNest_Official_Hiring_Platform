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
        <header className="sticky top-0 z-30 h-16 bg-canvas/95 backdrop-blur-sm border-b border-border-hairline px-5 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation sidebar"
              className="lg:hidden p-2 -ml-2 rounded-lg text-ink hover:bg-surface cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-ink truncate">{portalName}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden sm:inline text-xs font-medium text-ink-muted whitespace-nowrap">
              {demoRole ? `Demo Role: ${roleLabel}` : `Preview Mode · ${roleLabel}`}
            </span>
            <div className="text-right leading-tight">
              <p className="text-sm font-medium text-ink whitespace-nowrap">{userSummary.name}</p>
              <p className="text-[11px] text-ink-muted whitespace-nowrap">{userSummary.subtitle}</p>
            </div>
          </div>
        </header>

        <main className="flex-1 p-5 sm:p-8 max-w-[1360px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default PortalLayout;
