import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import brandConfig from '../../config/brandConfig';
import SafeImage from '../../components/common/SafeImage';
import Button from '../../components/common/Button';

const principles = [
  {
    num: '01',
    title: 'Clarity over busywork',
    body: 'We prefer crisp written plans, small focused teams, and clean engineering boundaries over unnecessary process overhead.',
  },
  {
    num: '02',
    title: 'Practical mentorship',
    body: 'Code reviews and design critiques are collaborative conversations aimed at helping everyone ship better work.',
  },
  {
    num: '03',
    title: 'Dependable craftsmanship',
    body: 'Accessibility, performance, relational integrity, and readable documentation are part of the core feature — never an afterthought.',
  },
  {
    num: '04',
    title: 'Sustainable pace',
    body: 'Deep work deserves uninterrupted space. We protect calm execution windows so people can think clearly.',
  },
];

export function CulturePage() {
  return (
    <div className="bg-canvas">
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-20">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-brand-forest mb-3">Life at {brandConfig.companyName}</p>
          <h1 className="text-3xl sm:text-5xl font-bold text-ink tracking-tight mb-4">
            A calm studio for ambitious software work.
          </h1>
          <p className="text-base text-ink-secondary leading-relaxed">
            Our culture section highlights the working principles and collaborative environment we aim to cultivate across every engineering and design team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-16">
          <div className="md:col-span-8 rounded-2xl overflow-hidden gn-hairline aspect-[16/9]">
            <SafeImage
              src={brandConfig.media.aboutStudio}
              alt="Modern sunlit atrium inside GrowthNest"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="md:col-span-4 rounded-2xl overflow-hidden gn-hairline aspect-[4/3] md:aspect-auto">
            <SafeImage
              src={brandConfig.media.cultureFocus}
              alt="Developer focusing quietly by a window"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16">
          {principles.map((p) => (
            <div key={p.num} className="bg-surface gn-hairline rounded-2xl p-8">
              <span className="font-mono text-xs text-brand-forest font-semibold">{p.num}</span>
              <h2 className="text-xl font-semibold text-ink mt-3 mb-2">{p.title}</h2>
              <p className="text-sm text-ink-secondary leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>

        <div className="bg-surface-muted gn-hairline rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold text-ink mb-1">See where you fit</h2>
            <p className="text-sm text-ink-secondary">Explore current demonstration openings across all teams.</p>
          </div>
          <Link to="/jobs">
            <Button>
              <span>Explore Jobs</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default CulturePage;
