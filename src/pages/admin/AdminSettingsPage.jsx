import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  Building2,
  Check,
  Code2,
  Copy,
  GitBranch,
  Globe,
  Layers,
  Mail,
  Palette,
  RotateCcw,
  Settings2,
  Sparkles,
} from 'lucide-react';
import brandConfig from '../../config/brandConfig';
import { demoDepartments } from '../../data/mock/departmentsData';
import { demoRecruitmentStages } from '../../data/mock/hrAdminData';
import { InputField } from '../../components/forms/FormField';
import Button from '../../components/common/Button';
import DemoNotice from '../../components/feedback/DemoNotice';
import { useApp } from '../../context/AppContext';

const TABS = [
  { id: 'branding', label: 'Branding', icon: Palette },
  { id: 'departments', label: 'Departments', icon: Building2, count: demoDepartments.length },
  {
    id: 'stages',
    label: 'Recruitment Stages',
    icon: GitBranch,
    count: demoRecruitmentStages.length,
  },
];

export function AdminSettingsPage() {
  const { notify } = useApp();
  const [tab, setTab] = useState('branding');
  const [copiedSlug, setCopiedSlug] = useState(null);
  const [branding, setBranding] = useState({
    companyName: brandConfig.companyName,
    platformName: brandConfig.platformName,
    heroHeadline: brandConfig.heroHeadline,
    email: brandConfig.contact.email,
  });

  // Sliding pill indicator refs & measurement
  const tabContainerRef = useRef(null);
  const tabRefs = useRef({});
  const [tabIndicator, setTabIndicator] = useState({
    left: 0,
    width: 0,
    ready: false,
  });

  const updateTabIndicator = () => {
    const container = tabContainerRef.current;
    const activeEl = tabRefs.current[tab];
    if (!container || !activeEl) return;
    const cRect = container.getBoundingClientRect();
    const aRect = activeEl.getBoundingClientRect();
    setTabIndicator({
      left: aRect.left - cRect.left,
      width: aRect.width,
      ready: true,
    });
  };

  useLayoutEffect(() => {
    updateTabIndicator();
  }, [tab]);

  useEffect(() => {
    window.addEventListener('resize', updateTabIndicator);
    return () => window.removeEventListener('resize', updateTabIndicator);
  }, [tab]);

  const handleSaveBranding = (e) => {
    e.preventDefault();
    notify(
      'To change live branding across the portal, edit src/config/brandConfig.js (settings UI is preview only in Phase 1).',
      'info'
    );
  };

  const handleResetBranding = () => {
    setBranding({
      companyName: brandConfig.companyName,
      platformName: brandConfig.platformName,
      heroHeadline: brandConfig.heroHeadline,
      email: brandConfig.contact.email,
    });
    notify('Reverted to current src/config/brandConfig.js defaults.', 'info');
  };

  const handleCopySlug = (slug) => {
    navigator.clipboard?.writeText(slug).catch(() => {});
    setCopiedSlug(slug);
    notify(`Copied department slug "${slug}"`, 'info');
    setTimeout(() => setCopiedSlug(null), 1600);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-12">
      {/* LIGHT MINIMAL STUDIO HEADER */}
      <section className="rounded-3xl bg-canvas border border-border-hairline/80 p-6 sm:p-8 shadow-[0_2px_10px_rgba(12,53,32,0.03)]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-brand-forest/8 text-brand-forest border border-brand-forest/10">
              <Settings2 className="w-3 h-3" />
              Platform Configuration Studio
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink leading-tight">
              Departments & platform settings
            </h1>
            <p className="text-sm text-ink-secondary leading-relaxed">
              Centralized configuration overview for branding, department tracks, and hiring
              pipeline stages.
            </p>
          </div>

          {/* Frosted Pill-Dock Summary Counts */}
          <div className="inline-flex items-center gap-1 p-1.5 rounded-2xl bg-surface/80 border border-border-hairline/80 shadow-[inset_0_1px_2px_rgba(0,0,0,0.02)] self-start lg:self-auto shrink-0">
            <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl">
              <span className="w-8 h-8 rounded-lg bg-brand-forest text-white flex items-center justify-center shrink-0 shadow-xs">
                <Building2 className="w-4 h-4" />
              </span>
              <div className="leading-tight">
                <p className="text-[10px] uppercase tracking-widest text-brand-forest font-semibold">
                  Departments
                </p>
                <p className="text-xl font-bold font-mono tabular-nums text-brand-forest mt-0.5">
                  {demoDepartments.length}
                </p>
              </div>
            </div>

            <div className="w-px h-9 bg-border-hairline/80 mx-1" aria-hidden="true" />

            <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl">
              <span className="w-8 h-8 rounded-lg bg-brand-forest text-white border border-border-hairline flex items-center justify-center shrink-0">
                <Layers className="w-4 h-4" />
              </span>
              <div className="leading-tight">
                <p className="text-[10px] uppercase tracking-widest text-ink-muted font-semibold">
                  Stages
                </p>
                <p className="text-xl font-bold font-mono tabular-nums text-ink mt-0.5">
                  {demoRecruitmentStages.length}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <DemoNotice message="Settings changes are preview-only in Phase 1. Live branding values load from src/config/brandConfig.js." />

      {/* SLIDING PILL NAVIGATION */}
      <div
        ref={tabContainerRef}
        className="relative inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-surface border border-border-hairline/70"
      >
        <span
          aria-hidden="true"
          style={{
            transform: `translateX(${tabIndicator.left}px)`,
            width: tabIndicator.width,
            opacity: tabIndicator.ready ? 1 : 0,
          }}
          className="absolute top-1 bottom-1 left-0 rounded-full bg-brand-forest shadow-xs transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none"
        />

        {TABS.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              ref={(el) => {
                tabRefs.current[t.id] = el;
              }}
              type="button"
              onClick={() => setTab(t.id)}
              className={`relative z-10 inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold transition-colors duration-200 cursor-pointer ${
                active ? 'text-white' : 'text-ink-secondary hover:text-ink'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{t.label}</span>
              {typeof t.count === 'number' && (
                <span
                  className={`font-mono text-[10px] tabular-nums px-1.5 py-0.5 rounded-full transition-colors duration-200 ${
                    active ? 'bg-white/20 text-white' : 'bg-canvas text-ink-muted'
                  }`}
                >
                  {t.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* TAB 1: BRANDING — Split Form + Live Portal Preview */}
      {tab === 'branding' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left 7: Editable Config Form */}
          <form
            onSubmit={handleSaveBranding}
            className="lg:col-span-7 bg-canvas rounded-3xl border border-border-hairline/80 shadow-[0_2px_10px_rgba(12,53,32,0.03)] overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-border-hairline/70 bg-surface/40 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-brand-forest" />
                <span className="font-mono text-xs font-semibold text-ink">
                  src/config/brandConfig.js
                </span>
              </div>
              <button
                type="button"
                onClick={handleResetBranding}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted hover:text-brand-forest transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField
                  id="set-company"
                  label="Company name"
                  value={branding.companyName}
                  onChange={(e) =>
                    setBranding({ ...branding, companyName: e.target.value })
                  }
                />
                <InputField
                  id="set-platform"
                  label="Temporary platform name"
                  value={branding.platformName}
                  onChange={(e) =>
                    setBranding({ ...branding, platformName: e.target.value })
                  }
                />
              </div>

              <InputField
                id="set-headline"
                label="Landing hero headline"
                value={branding.heroHeadline}
                onChange={(e) =>
                  setBranding({ ...branding, heroHeadline: e.target.value })
                }
              />

              <InputField
                id="set-email"
                label="Contact email placeholder"
                value={branding.email}
                onChange={(e) => setBranding({ ...branding, email: e.target.value })}
              />

              <div className="pt-4 border-t border-border-hairline/70 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-ink-muted">
                  Changes update the live preview card in real time.
                </p>
                <Button type="submit" className="!rounded-full px-6">
                  Preview Save
                </Button>
              </div>
            </div>
          </form>

          {/* Right 5: Live Portal Hero Preview Card */}
          <aside className="lg:col-span-5 lg:sticky lg:top-8 space-y-3">
            <div className="bg-canvas rounded-3xl border border-border-hairline/80 shadow-[0_6px_24px_rgba(12,53,32,0.05)] overflow-hidden">
              <div className="px-5 py-3.5 border-b border-border-hairline/70 bg-surface/50 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-brand-forest">
                  <Sparkles className="w-3.5 h-3.5" />
                  Live Portal Preview
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-border-hairline" />
                  <span className="w-2.5 h-2.5 rounded-full bg-border-hairline" />
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-forest/60" />
                </span>
              </div>

              <div className="p-6 space-y-5 bg-gradient-to-br from-brand-forest/[0.04] via-canvas to-canvas">
                {/* Mock Navbar */}
                <div className="flex items-center justify-between pb-3 border-b border-border-hairline/60">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-6 h-6 rounded-lg bg-brand-forest text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                      {(branding.companyName || 'G')[0].toUpperCase()}
                    </span>
                    <span className="text-xs font-bold text-ink truncate">
                      {branding.platformName || 'Platform Name'}
                    </span>
                  </div>
                  <span className="text-[10px] font-semibold text-brand-forest bg-brand-forest/8 px-2 py-0.5 rounded-full shrink-0">
                    Careers
                  </span>
                </div>

                {/* Mock Hero Headline */}
                <div className="space-y-2 py-2">
                  <p className="text-[10px] uppercase tracking-widest font-semibold text-brand-forest">
                    {branding.companyName || 'Company Name'}
                  </p>
                  <h2 className="text-xl font-bold text-ink leading-snug">
                    {branding.heroHeadline || 'Your landing hero headline appears here'}
                  </h2>
                </div>

                {/* Mock Contact Footer */}
                <div className="pt-4 border-t border-border-hairline/60 flex flex-wrap items-center justify-between gap-2 text-[11px] text-ink-muted">
                  <span className="inline-flex items-center gap-1.5 truncate">
                    <Mail className="w-3 h-3 text-brand-forest shrink-0" />
                    {branding.email || 'careers@example.com'}
                  </span>
                  <span className="inline-flex items-center gap-1 text-brand-forest font-medium">
                    <Globe className="w-3 h-3" />
                    Public view
                  </span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* TAB 2: DEPARTMENTS — Bento Card Grid with Copyable Slugs */}
      {tab === 'departments' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {demoDepartments.map((dept, idx) => {
            const isCopied = copiedSlug === dept.slug;
            return (
              <article
                key={dept.id}
                className="group bg-canvas rounded-3xl border border-border-hairline/80 p-5 shadow-[0_2px_10px_rgba(12,53,32,0.03)] hover:border-brand-forest/35 hover:shadow-[0_8px_22px_rgba(12,53,32,0.06)] transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="w-9 h-9 rounded-xl bg-brand-forest/8 border border-brand-forest/15 text-brand-forest flex items-center justify-center shrink-0">
                      <Building2 className="w-4 h-4" />
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-ink-muted tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h2 className="text-base font-bold text-ink group-hover:text-brand-forest transition-colors">
                      {dept.name}
                    </h2>
                    <p className="text-xs text-ink-secondary leading-relaxed">
                      {dept.description}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-border-hairline/60 flex items-center justify-between gap-2">
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-ink-muted">
                    Track Slug
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopySlug(dept.slug)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface border border-border-hairline/80 font-mono text-[11px] text-ink-secondary hover:border-brand-forest/40 hover:text-brand-forest transition-colors cursor-pointer"
                  >
                    <span>{dept.slug}</span>
                    {isCopied ? (
                      <Check className="w-3 h-3 text-brand-forest" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* TAB 3: RECRUITMENT STAGES — Visual Vertical Pipeline Blueprint */}
      {tab === 'stages' && (
        <div className="bg-canvas rounded-3xl border border-border-hairline/80 shadow-[0_2px_10px_rgba(12,53,32,0.03)] p-6 sm:p-8 max-w-4xl">
          <div className="mb-6">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-brand-forest">
              Hiring Blueprint
            </p>
            <h2 className="text-lg font-bold text-ink mt-0.5">
              Active recruitment pipeline flow
            </h2>
          </div>

          <div className="relative space-y-4 before:absolute before:left-[19px] before:top-4 before:bottom-4 before:w-px before:bg-border-hairline">
            {demoRecruitmentStages.map((stage, idx) => (
              <div key={stage.id} className="relative pl-14 group">
                {/* Connected Pipeline Node */}
                <span
                  className={`absolute left-0 top-3 w-10 h-10 rounded-2xl flex items-center justify-center font-mono text-xs font-bold tabular-nums border-2 border-canvas transition-colors ${
                    idx === 0
                      ? 'bg-brand-forest text-white shadow-xs'
                      : 'bg-brand-forest/10 text-brand-forest group-hover:bg-brand-forest group-hover:text-white'
                  }`}
                >
                  {String(stage.order).padStart(2, '0')}
                </span>

                {/* Stage Card */}
                <div className="p-4 sm:p-5 rounded-2xl bg-surface/50 border border-border-hairline/70 group-hover:border-brand-forest/35 group-hover:bg-canvas transition-all space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm sm:text-base font-bold text-ink">
                      {stage.name}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-canvas border border-border-hairline/70 text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                      Stage {stage.order}
                    </span>
                  </div>
                  <p className="text-xs text-ink-secondary leading-relaxed">
                    {stage.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminSettingsPage;