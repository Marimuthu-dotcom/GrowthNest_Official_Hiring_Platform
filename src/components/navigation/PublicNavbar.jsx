import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import BrandMark from '../common/BrandMark';
import Button from '../common/Button';
import { useApp } from '../../context/AppContext';

const navLinks = [
  { to: '/jobs', label: 'Explore Jobs' },
  { to: '/culture', label: 'Culture' },
  { to: '/process', label: 'Process' },
  { to: '/about', label: 'About Us' },
];

export function PublicNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { demoRole } = useApp();
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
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
    <header className="sticky top-0 z-40 bg-canvas/95 backdrop-blur-sm border-b border-border-hairline">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark (single-line, zero subtitle clutter) */}
        <Link to="/" className="whitespace-nowrap shrink-0" aria-label="GrowthNest Home">
          <BrandMark size={28} />
        </Link>

        {/* Zone 2: 4–5 clean single-line navigation links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  isActive
                    ? 'text-brand-forest border-brand-forest'
                    : 'text-ink-secondary border-transparent hover:text-ink hover:border-border-strong'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="hidden md:flex items-center shrink-0">
          <Link to={portalTarget}>
            <Button size="sm">{actionLabel}</Button>
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden p-2 -mr-2 rounded-lg text-ink hover:bg-surface cursor-pointer"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {menuOpen && (
        <div className="md:hidden border-t border-border-hairline bg-canvas px-5 py-5 space-y-2">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-lg text-sm font-medium ${
                isActive ? 'bg-surface text-brand-forest' : 'text-ink-secondary hover:bg-surface'
              }`
            }
          >
            Home
          </NavLink>
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `block px-3 py-2.5 rounded-lg text-sm font-medium ${
                  isActive ? 'bg-surface text-brand-forest' : 'text-ink-secondary hover:bg-surface'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="pt-3 border-t border-border-hairline">
            <Link to={portalTarget} className="block">
              <Button className="w-full">{actionLabel}</Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default PublicNavbar;
