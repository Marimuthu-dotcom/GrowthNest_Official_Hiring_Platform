import { NavLink, useNavigate } from 'react-router-dom';
import { LogOut, X, ArrowLeft } from 'lucide-react';
import BrandMark from '../common/BrandMark';
import { useApp } from '../../context/AppContext';

export function PortalSidebar({ portalName, navItems, mobileOpen, onCloseMobile }) {
  const { signOutDemo } = useApp();
  const navigate = useNavigate();

  const handleSignOut = () => {
    signOutDemo();
    navigate('/login');
  };

  const content = (
    <div className="flex flex-col h-full bg-canvas border-r border-border-hairline w-[260px] shrink-0">
      <div className="h-16 px-5 flex items-center justify-between border-b border-border-hairline">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="cursor-pointer"
          aria-label="Back to public site"
        >
          <BrandMark size={26} />
        </button>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close sidebar"
          className="lg:hidden p-1.5 rounded-lg text-ink-muted hover:text-ink hover:bg-surface cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="px-5 pt-5 pb-2">
        <p className="text-xs font-semibold text-ink-muted">{portalName}</p>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-1" aria-label={`${portalName} navigation`}>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onCloseMobile}
              className={({ isActive }) =>
                `flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-surface-muted text-brand-forest'
                    : 'text-ink-secondary hover:bg-surface hover:text-ink'
                }`
              }
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </span>
              {item.count > 0 && (
                <span className="text-xs font-mono tabular-nums text-brand-forest font-semibold">
                  {item.count}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="p-3 border-t border-border-hairline space-y-1">
        <button
          type="button"
          onClick={() => {
            onCloseMobile?.();
            navigate('/jobs');
          }}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-ink-secondary hover:bg-surface hover:text-ink cursor-pointer transition-colors"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Public Careers Site</span>
        </button>
        <button
          type="button"
          onClick={handleSignOut}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-status-danger hover:bg-status-danger-bg cursor-pointer transition-colors"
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
          className="fixed inset-0 z-50 lg:hidden flex bg-ink/40 backdrop-blur-[2px]"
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
