import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from 'recharts';
import {
  Activity,
  ArrowUpRight,
  Briefcase,
  Building2,
  Cloud,
  Database,
  ShieldCheck,
  UserCog,
  Users,
} from 'lucide-react';
import DemoNotice from '../../components/feedback/DemoNotice';
import {
  demoHrAccounts,
  demoDepartmentDistribution,
  demoAdminActivity,
} from '../../data/mock/hrAdminData';
import { demoDepartments } from '../../data/mock/departmentsData';
import { demoJobs } from '../../data/mock/jobsData';



const CHART_SHADES = ['#115D02', '#1A7A04', '#2E9E16', '#56B841', '#89CF79', '#B9D6B5'];

function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');
}

export function AdminDashboard() {
  const [chartView, setChartView] = useState('horizontal');

  const sortedDepartments = useMemo(() => {
    return [...demoDepartmentDistribution].sort(
      (a, b) => (b.applications || 0) - (a.applications || 0)
    );
  }, []);

  const totalApplications = useMemo(
    () =>
      demoDepartmentDistribution.reduce(
        (sum, item) => sum + (Number(item.applications) || 0),
        0
      ),
    []
  );

  const activeHrCount = useMemo(
    () =>
      demoHrAccounts.filter(
        (acc) => (acc.status || '').toLowerCase() === 'active'
      ).length || Math.min(2, demoHrAccounts.length),
    []
  );

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-12">
      {/* 1. LIGHT GOVERNANCE COMMAND MASTHEAD */}
      <section className="relative overflow-hidden rounded-3xl bg-white border border-brand-forest/15 text-ink p-6 sm:p-8 shadow-[0_2px_10px_rgba(12,53,32,0.04)]">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          {/* Left: Title, description & action buttons below */}
          <div className="space-y-4 max-w-2xl">
            <div className="space-y-2.5">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-semibold bg-brand-forest/10 text-brand-forest border border-brand-forest/15">
                <ShieldCheck className="w-3.5 h-3.5" />
                System Governance Console
              </span>
              <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-ink leading-tight">
                Admin overview
              </h1>
              <p className="text-sm text-ink-secondary leading-relaxed max-w-xl">
                Oversee HR access provisioning, department tracks, catalog health, and live
                platform audit events across GrowthNest.
              </p>
            </div>

            {/* Action buttons moved below Admin overview */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Link
                to="/admin/hr-accounts"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-canvas hover:bg-surface text-ink border border-border-hairline transition-colors shadow-xs"
              >
                <UserCog className="w-3.5 h-3.5 text-brand-forest" />
                <span>HR Access</span>
              </Link>
              <Link
                to="/admin/departments"
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-semibold bg-brand-forest text-white hover:bg-brand-forest/90 transition-colors shadow-xs"
              >
                <span>Manage Departments</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right: Empty space reserved for .lottie animation */}
          <div className="w-full lg:w-64 h-40 sm:h-44 shrink-0 flex items-center justify-center rounded-2xl mr-10 overflow-hidden">
            <DotLottieReact 
            src="/assets/animations/Admin.lottie"
            loop
            autoplay
            className="w-full h-full object-contain scale-125"
            />
          </div>
        </div>

        {/* Bottom Status Bar inside Masthead */}
        <div className="relative z-10 mt-6 pt-5 border-t border-brand-forest/12 flex flex-wrap items-center justify-between gap-4 text-xs text-ink-secondary">
          <div className="flex flex-wrap items-center gap-5">
            <span className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-forest animate-pulse" />
              <span className="font-semibold text-ink">Environment:</span> Phase 1 Preview
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5 text-brand-forest" />
              MySQL Schema Ready
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Cloud className="w-3.5 h-3.5 text-brand-forest" />
              AWS S3 Planned (Phase 2)
            </span>
          </div>
          <span className="font-mono text-[11px] tabular-nums text-ink-muted">
            {activeHrCount} / {demoHrAccounts.length} HR Operators Active
          </span>
        </div>
      </section>

      <DemoNotice />

      {/* 2. ASYMMETRIC BENTO METRICS MATRIX */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4">
        {/* Featured Wide Card: HR Accounts */}
        <div className="lg:col-span-5 bg-canvas rounded-3xl border border-border-hairline/80 p-6 shadow-[0_2px_10px_rgba(12,53,32,0.03)] flex flex-col justify-between gap-5">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-brand-forest">
                Access Control
              </span>
              <h2 className="text-base font-bold text-ink">Provisioned HR accounts</h2>
            </div>
            <span className="w-10 h-10 rounded-2xl bg-brand-forest text-white flex items-center justify-center shrink-0 shadow-xs">
              <Users className="w-5 h-5" />
            </span>
          </div>

          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-4xl font-bold font-mono tabular-nums text-ink leading-none">
                {demoHrAccounts.length}
              </p>
              <p className="text-xs text-ink-muted mt-1.5">
                {activeHrCount} active · provisioned internally
              </p>
            </div>

            {/* Overlapping initials stack */}
            <div className="flex -space-x-2">
              {demoHrAccounts.slice(0, 4).map((acc) => (
                <span
                  key={acc.id || acc.email || acc.name}
                  title={acc.name}
                  className="w-9 h-9 rounded-full bg-brand-forest/10 border-2 border-canvas text-brand-forest font-bold text-xs flex items-center justify-center"
                >
                  {getInitials(acc.name || acc.email || 'HR')}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Departments Card */}
        <div className="lg:col-span-2 bg-canvas rounded-3xl border border-border-hairline/80 p-5 shadow-[0_2px_10px_rgba(12,53,32,0.03)] flex flex-col justify-between gap-4 hover:border-brand-forest/35 transition-colors">
          <div className="flex items-center justify-between">
            <span className="w-9 h-9 rounded-xl border border-border-hairline bg-brand-forest text-white flex items-center justify-center">
              <Building2 className="w-4 h-4" />
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
              Tracks
            </span>
          </div>
          <div>
            <p className="text-3xl font-bold font-mono tabular-nums text-ink leading-none">
              {demoDepartments.length}
            </p>
            <p className="text-xs font-medium text-ink-secondary mt-1.5">Departments</p>
          </div>
        </div>

        {/* Published Jobs Card */}
        <div className="lg:col-span-2 bg-canvas rounded-3xl border border-border-hairline/80 p-5 shadow-[0_2px_10px_rgba(12,53,32,0.03)] flex flex-col justify-between gap-4 hover:border-brand-forest/35 transition-colors">
          <div className="flex items-center justify-between">
            <span className="w-9 h-9 rounded-xl bg-brand-forest text-white border border-border-hairline flex items-center justify-center">
              <Briefcase className="w-4 h-4" />
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
              Catalog
            </span>
          </div>
          <div>
            <p className="text-3xl font-bold font-mono tabular-nums text-ink leading-none">
              {demoJobs.length}
            </p>
            <p className="text-xs font-medium text-ink-secondary mt-1.5">Published Jobs</p>
          </div>
        </div>

        {/* Storage Architecture Card */}
        <div className="lg:col-span-3 rounded-3xl border border-brand-forest/20 bg-brand-forest/[0.04] p-5 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="w-9 h-9 rounded-xl bg-brand-forest text-white flex items-center justify-center">
              <Cloud className="w-4 h-4" />
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-canvas border border-brand-forest/20 text-brand-forest">
              Phase 2
            </span>
          </div>
          <div>
            <p className="text-xl font-bold text-ink leading-none">AWS S3</p>
            <p className="text-xs text-ink-secondary mt-1.5">
              Signed resume & media storage provider
            </p>
          </div>
        </div>
      </section>

      {/* 3. ANALYTICS & AUDIT WORKSPACE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* LEFT 7 COLUMNS: Department Distribution with View Switcher */}
        <section className="lg:col-span-7 bg-canvas rounded-3xl border border-border-hairline/80 shadow-[0_2px_10px_rgba(12,53,32,0.03)] p-6 sm:p-7 flex flex-col">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-brand-forest">
                Department Load
              </p>
              <h2 className="text-lg font-bold text-ink mt-0.5">
                Applications by department
              </h2>
              <p className="text-xs text-ink-muted mt-0.5">
                {totalApplications} total demo applications across {demoDepartmentDistribution.length} tracks
              </p>
            </div>

            <div className="inline-flex items-center p-1 rounded-full bg-surface border border-border-hairline/70 self-start">
              {[
                { id: 'horizontal', label: 'Ranked' },
                { id: 'vertical', label: 'Columns' },
              ].map((opt) => {
                const active = chartView === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setChartView(opt.id)}
                    className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? 'bg-brand-forest text-white shadow-xs'
                        : 'text-ink-secondary hover:text-ink'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {chartView === 'horizontal' ? (
            <div className="space-y-4 my-auto">
              {sortedDepartments.map((item, idx) => {
                const val = Number(item.applications) || 0;
                const pct =
                  totalApplications > 0 ? Math.round((val / totalApplications) * 100) : 0;
                return (
                  <div key={item.department} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-2 font-semibold text-ink">
                        <span className="font-mono text-[10px] text-ink-muted w-4">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        {item.department}
                      </span>
                      <span className="font-mono tabular-nums text-ink-secondary">
                        <strong className="text-ink">{val}</strong>
                        <span className="text-ink-muted ml-2">{pct}%</span>
                      </span>
                    </div>
                    <div className="h-3 w-full rounded-full bg-surface border border-border-hairline/60 overflow-hidden p-0.5">
                      <div
                        className="h-full rounded-full transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                        style={{
                          width: `${Math.max(pct, 6)}%`,
                          backgroundColor: CHART_SHADES[idx % CHART_SHADES.length],
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="h-[280px] w-full flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={sortedDepartments}
                  margin={{ top: 8, right: 12, left: -16, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#DCE6DA" vertical={false} />
                  <XAxis
                    dataKey="department"
                    tick={{ fontSize: 12, fill: '#5A6B57' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 12, fill: '#5A6B57' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: 'rgba(17, 93, 2, 0.05)', radius: 8 }}
                    contentStyle={{
                      borderRadius: '14px',
                      border: '1px solid #DCE6DA',
                      boxShadow: '0 8px 24px rgba(12,53,32,0.08)',
                      fontSize: '12px',
                    }}
                  />
                  <Bar
                    dataKey="applications"
                    name="Applications"
                    radius={[8, 8, 2, 2]}
                    maxBarSize={44}
                  >
                    {sortedDepartments.map((entry, idx) => (
                      <Cell
                        key={entry.department}
                        fill={CHART_SHADES[idx % CHART_SHADES.length]}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </section>

        {/* RIGHT 5 COLUMNS: Chronological Audit Timeline */}
        <aside className="lg:col-span-5 bg-canvas rounded-3xl border border-border-hairline/80 shadow-[0_2px_10px_rgba(12,53,32,0.03)] overflow-hidden flex flex-col">
          <div className="px-6 py-5 border-b border-border-hairline/70 bg-surface/40 flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-brand-forest">
                Audit Log
              </p>
              <h2 className="text-base font-bold text-ink mt-0.5">
                Recent platform activity
              </h2>
            </div>
            <span className="w-9 h-9 rounded-xl bg-brand-forest/8 border border-brand-forest/15 text-brand-forest flex items-center justify-center">
              <Activity className="w-4 h-4" />
            </span>
          </div>

          <div className="p-6 flex-1">
            <div className="relative space-y-5 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-px before:bg-border-hairline">
              {demoAdminActivity.map((act, idx) => (
                <div key={act.id} className="relative pl-8 space-y-1">
                  {/* Timeline Node */}
                  <span
                    className={`absolute left-0 top-1 w-6 h-6 rounded-full flex items-center justify-center border-2 border-canvas ${
                      idx === 0
                        ? 'bg-brand-forest text-white shadow-xs'
                        : 'bg-brand-forest/15 text-brand-forest'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-current" />
                  </span>

                  <p className="text-sm font-medium text-ink leading-snug">
                    {act.action}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="px-2 py-0.5 rounded-md bg-surface border border-border-hairline/70 font-medium text-ink-secondary text-[11px]">
                      {act.actor}
                    </span>
                    <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                      {act.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default AdminDashboard;