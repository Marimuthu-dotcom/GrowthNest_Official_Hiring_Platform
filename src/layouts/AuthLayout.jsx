import { Link, Outlet } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import BrandMark from '../components/common/BrandMark';
import brandConfig from '../config/brandConfig';
import SafeImage from '../components/common/SafeImage';

export function AuthLayout() {
  return (
    <div className="min-h-screen bg-surface grid grid-cols-1 lg:grid-cols-12">
      <div className="lg:col-span-6 xl:col-span-5 flex flex-col justify-between p-6 sm:p-10 bg-canvas lg:border-r border-border-hairline">
        <div className="flex items-center justify-between gap-4">
          <Link to="/" aria-label="Return to GrowthNest home">
            <BrandMark size={28} />
          </Link>
          <Link
            to="/jobs"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-brand-forest transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to jobs</span>
          </Link>
        </div>

        <div className="w-full max-w-md mx-auto py-10">
          <Outlet />
        </div>

        <p className="text-xs text-ink-muted">
          {brandConfig.copyright}
        </p>
      </div>

      <div className="hidden lg:flex lg:col-span-6 xl:col-span-7 relative overflow-hidden bg-surface">
        <SafeImage
          src={brandConfig.media.aboutStudio}
          alt="Sunlit architectural atrium inside the GrowthNest studio"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
        <div className="relative z-10 mt-auto p-12 max-w-xl text-white">
          <p className="text-xs font-medium tracking-wide text-brand-saffron mb-3">
            {brandConfig.platformName}
          </p>
          <h2 className="font-display text-3xl font-bold leading-tight mb-3">
            One unified portal for candidates, hiring teams, and platform administrators.
          </h2>
          <p className="text-sm text-white/85 leading-relaxed">
            Phase 1 includes complete interface previews and a development-only demo role switcher so every stakeholder can review the experience before authentication goes live.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;
