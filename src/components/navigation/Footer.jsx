import { Link } from 'react-router-dom';
import brandConfig from '../../config/brandConfig';
import BrandMark from '../common/BrandMark';

export function Footer() {
  return (
    <footer className="bg-surface border-t border-border-hairline">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <BrandMark size={28} />
            <p className="text-sm text-ink-muted leading-relaxed max-w-xs">
              {brandConfig.platformTagline}
            </p>
            <p className="text-xs text-ink-muted">
              {brandConfig.contact.address}
            </p>
          </div>

          {/* Careers Links */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-ink">Careers</h3>
            <ul className="space-y-2.5 text-sm text-ink-muted">
              <li><Link to="/jobs" className="hover:text-brand-forest transition-colors">Explore Jobs</Link></li>
              <li><Link to="/culture" className="hover:text-brand-forest transition-colors">Life at {brandConfig.companyName}</Link></li>
              <li><Link to="/process" className="hover:text-brand-forest transition-colors">Hiring Process</Link></li>
              <li><Link to="/about" className="hover:text-brand-forest transition-colors">About Us</Link></li>
            </ul>
          </div>

          {/* Portals */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-ink">Portals (Demo)</h3>
            <ul className="space-y-2.5 text-sm text-ink-muted">
              <li><Link to="/login" className="hover:text-brand-forest transition-colors">Sign In</Link></li>
              <li><Link to="/candidate" className="hover:text-brand-forest transition-colors">Candidate Portal</Link></li>
              <li><Link to="/hr" className="hover:text-brand-forest transition-colors">HR Workspace</Link></li>
              <li><Link to="/admin" className="hover:text-brand-forest transition-colors">Admin Console</Link></li>
            </ul>
          </div>

          {/* Contact & Resources */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-sm font-semibold text-ink">Contact</h3>
            <p className="text-sm text-ink-muted">{brandConfig.contact.email}</p>
            <p className="text-sm text-ink-muted tabular-nums">{brandConfig.contact.phone}</p>
            <p className="text-xs text-ink-muted">{brandConfig.contact.hours}</p>
            <div className="flex flex-wrap gap-4 pt-2 text-xs text-ink-muted">
              {brandConfig.social.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => e.preventDefault()}
                  className="hover:text-brand-forest transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border-hairline flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ink-muted">
          <p>{brandConfig.copyright}</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/about" className="hover:text-ink transition-colors">Privacy Policy</Link>
            <Link to="/about" className="hover:text-ink transition-colors">Terms of Use</Link>
            <Link to="/dev/connectivity" className="hover:text-brand-forest transition-colors">
              API Setup Status
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
