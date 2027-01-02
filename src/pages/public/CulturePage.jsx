import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Users,
  ShieldCheck,
  Clock,
} from 'lucide-react';
import brandConfig from '../../config/brandConfig';
import SafeImage from '../../components/common/SafeImage';

const principles = [
  {
    num: '01',
    title: 'Clarity over busywork',
    body: 'We prefer crisp written plans, small focused teams, and clean engineering boundaries over unnecessary process overhead.',
    practice: 'Written-first specs & concise standups',
    icon: Compass,
  },
  {
    num: '02',
    title: 'Practical mentorship',
    body: 'Code reviews and design critiques are collaborative conversations aimed at helping everyone ship better work.',
    practice: 'Thoughtful PR feedback & peer pairing',
    icon: Users,
  },
  {
    num: '03',
    title: 'Dependable craftsmanship',
    body: 'Accessibility, performance, relational integrity, and readable documentation are part of the core feature — never an afterthought.',
    practice: 'Clean schemas & accessible interfaces',
    icon: ShieldCheck,
  },
  {
    num: '04',
    title: 'Sustainable pace',
    body: 'Deep work deserves uninterrupted space. We protect calm execution windows so people can think clearly.',
    practice: 'Meeting-light morning focus blocks',
    icon: Clock,
  },
];

const studioHighlights = [
  { label: 'Core rhythm', value: 'Calm & deliberate' },
  { label: 'Collaboration', value: 'Small cross-functional squads' },
  { label: 'Hiring approach', value: 'Direct & transparent' },
];

export function CulturePage() {
  return (
    <div className="bg-canvas">
      {/* 1. Editorial Hero */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 pb-12 lg:pt-20 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-forest mb-3">
              Life at {brandConfig.companyName}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-ink tracking-tight leading-[1.08] mb-5">
              A calm studio for ambitious software work.
            </h1>
            <p className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-2xl">
              We build dependable products by protecting deep focus, keeping communication crisp, and investing in thoughtful mentorship across every engineering and design team.
            </p>
          </div>

          <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-border-hairline pt-6 lg:pt-1 lg:pl-8 space-y-4">
            {studioHighlights.map((item) => (
              <div key={item.label} className="flex items-baseline justify-between gap-4">
                <span className="text-xs font-medium text-ink-muted">{item.label}</span>
                <span className="text-sm font-semibold text-ink text-right">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Asymmetric Studio Photo Bento */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-16 lg:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Large Studio Feature */}
          <figure className="md:col-span-8 group relative rounded-2xl overflow-hidden gn-hairline aspect-[16/9] bg-surface">
            <SafeImage
              src={brandConfig.media.aboutStudio}
              alt="Modern sunlit atrium inside GrowthNest"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />
            <figcaption className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/55 via-black/20 to-transparent text-white">
              <p className="text-xs font-medium text-brand-saffron mb-0.5">The Workspace</p>
              <p className="text-sm font-medium">Daylight-filled studio built for clarity and quiet collaboration.</p>
            </figcaption>
          </figure>

          {/* Tall Focus Shot */}
          <figure className="md:col-span-4 group relative rounded-2xl overflow-hidden gn-hairline aspect-[4/3] md:aspect-auto bg-surface">
            <SafeImage
              src={brandConfig.media.cultureFocus}
              alt="Developer focusing quietly by a window"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />
            <figcaption className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/55 via-black/20 to-transparent text-white">
              <p className="text-xs font-medium text-brand-saffron mb-0.5">Deep Work</p>
              <p className="text-sm font-medium">Protected space to solve hard problems.</p>
            </figcaption>
          </figure>

          {/* Secondary Collaboration Row */}
          <figure className="md:col-span-6 group rounded-2xl overflow-hidden gn-hairline bg-surface flex flex-col sm:flex-row">
            <div className="sm:w-1/2 aspect-[16/10] sm:aspect-auto overflow-hidden">
              <SafeImage
                src={brandConfig.media.cultureCollaboration}
                alt="GrowthNest team members collaborating around laptops"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <figcaption className="sm:w-1/2 p-6 flex flex-col justify-center">
              <p className="text-xs font-semibold text-brand-forest mb-1.5">Teamwork</p>
              <p className="text-sm font-semibold text-ink mb-1">Side-by-side craft</p>
              <p className="text-xs text-ink-secondary leading-relaxed">
                Engineers and designers pair from early wireframes through release.
              </p>
            </figcaption>
          </figure>

          <figure className="md:col-span-6 group rounded-2xl overflow-hidden gn-hairline bg-surface flex flex-col sm:flex-row">
            <div className="sm:w-1/2 aspect-[16/10] sm:aspect-auto overflow-hidden">
              <SafeImage
                src={brandConfig.media.cultureLearning}
                alt="Two engineers discussing architecture during a mentorship session"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <figcaption className="sm:w-1/2 p-6 flex flex-col justify-center">
              <p className="text-xs font-semibold text-brand-forest mb-1.5">Mentorship</p>
              <p className="text-sm font-semibold text-ink mb-1">Continuous growth</p>
              <p className="text-xs text-ink-secondary leading-relaxed">
                Regular architecture walkthroughs and practical code review feedback.
              </p>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 3. Working Principles Section */}
      <section className="bg-surface border-y border-border-hairline py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-forest mb-2">
                How We Work
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink tracking-tight">
                Four principles that shape every week
              </h2>
            </div>
            <p className="text-sm text-ink-muted max-w-xs">
              Simple habits over heavy corporate handbooks.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {principles.map((p) => {
              const Icon = p.icon;
              return (
                <article
                  key={p.num}
                  className="group relative flex flex-col justify-between bg-canvas gn-hairline rounded-2xl p-7 sm:p-8 overflow-hidden transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-brand-forest/40 hover:shadow-sm"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-0.5 bg-brand-forest scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                  />

                  <div>
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <span className="font-mono text-xs font-semibold text-brand-ochre-dark tracking-wider tabular-nums">
                        {p.num}
                      </span>
                      <span className="w-9 h-9 rounded-xl bg-surface border border-border-hairline flex items-center justify-center text-brand-forest transition-colors duration-200 group-hover:bg-brand-forest group-hover:text-white group-hover:border-brand-forest">
                        <Icon className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-ink tracking-tight mb-2.5 group-hover:text-brand-forest transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-ink-secondary leading-relaxed">
                      {p.body}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-border-hairline flex items-center justify-between gap-3 text-xs">
                    <span className="font-medium text-ink-muted">{p.practice}</span>
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-brand-forest/35 group-hover:bg-brand-forest transition-colors shrink-0"
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Closing Call to Action */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="relative bg-brand-forest text-white rounded-3xl p-8 sm:p-12 lg:p-14 overflow-hidden flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-24 w-72 h-72 rounded-full border border-white/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-24 -bottom-28 w-56 h-56 rounded-full border border-brand-saffron/20"
          />

          <div className="relative max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-saffron mb-2.5">
              Open Roles
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight mb-3">
              See where you fit
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              Explore current openings across engineering, design, QA, data, and internships at {brandConfig.companyName}.
            </p>
          </div>

          <div className="relative flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/jobs"
              className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-brand-saffron text-ink font-semibold text-sm shadow-sm transition-all duration-200 hover:bg-white hover:shadow-md"
            >
              <span>Explore Jobs</span>
              <span className="w-6 h-6 rounded-full bg-ink/10 flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>

            <Link
              to="/process"
              className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-white/25 text-white text-sm font-medium transition-colors hover:bg-white/10 hover:border-white/40"
            >
              <span>Hiring Journey</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default CulturePage;