import brandConfig from '../../config/brandConfig';
import SafeImage from '../../components/common/SafeImage';
import DemoNotice from '../../components/feedback/DemoNotice';

export function AboutPage() {
  return (
    <div className="bg-canvas py-14 lg:py-20">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-12">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-brand-forest mb-3">About {brandConfig.companyName}</p>
          <h1 className="text-3xl sm:text-5xl font-bold text-ink tracking-tight mb-4">
            Building dependable software with people who care.
          </h1>
          <p className="text-base text-ink-secondary leading-relaxed">
            {brandConfig.platformName} is the exclusive official hiring portal for {brandConfig.companyName}, an Information Technology and software development company welcoming fresh graduates, experienced engineers, designers, and interns.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden gn-hairline aspect-[16/9]">
          <SafeImage
            src={brandConfig.media.aboutStudio}
            alt="Architectural overview of GrowthNest workspace"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
          <div>
            <h2 className="text-xl font-semibold text-ink mb-3">Why a dedicated portal?</h2>
            <p className="text-sm text-ink-secondary leading-relaxed">
              Unlike multi-company marketplaces, this platform focuses solely on teams and roles within {brandConfig.companyName}. Every future phase — from applications and interview coordination to status timelines — lives in one cohesive workspace.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-ink mb-3">Contact & platform details</h2>
            <p className="text-sm text-ink-secondary leading-relaxed mb-2">
              Email: {brandConfig.contact.email}
            </p>
            <p className="text-sm text-ink-secondary leading-relaxed mb-2 tabular-nums">
              Phone: {brandConfig.contact.phone}
            </p>
            <p className="text-sm text-ink-secondary leading-relaxed">
              {brandConfig.contact.address}
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-border-hairline grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-ink-secondary">
          <div>
            <h3 className="text-base font-semibold text-ink mb-2">Privacy Policy (Placeholder)</h3>
            <p className="leading-relaxed">
              When production backend workflows launch in subsequent phases, candidate resumes and personal details will be stored privately in AWS S3 and accessed only via authorized, time-limited signed URLs.
            </p>
          </div>
          <div>
            <h3 className="text-base font-semibold text-ink mb-2">Terms of Use (Placeholder)</h3>
            <p className="leading-relaxed">
              This Phase 1 release is an interface and architecture preview. No factual company statistics, employee counts, or awards are invented, and all candidate/HR records displayed inside portals are demonstration fixtures.
            </p>
          </div>
        </div>

        <DemoNotice />
      </div>
    </div>
  );
}

export default AboutPage;
