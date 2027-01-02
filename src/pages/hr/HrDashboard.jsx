import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import {
  ArrowUpRight,
  Award,
  BarChart3,
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileText,
  Sparkles,
  TrendingUp,
  UserCheck,
  Users,
  XCircle,
} from 'lucide-react';
import DemoNotice from '../../components/feedback/DemoNotice';
import {
  demoHrMetrics,
  demoRecruitmentTrend,
  demoHrCandidates,
  demoInterviews,
} from '../../data/mock/hrAdminData';

const BAR_MODES = [
  { id: 'grouped', label: 'Grouped' },
  { id: 'stacked', label: 'Stacked' },
  { id: 'rate', label: 'Rate %' },
];

// Monochrome GrowthNest Green Shades for Donut Segments
const GREEN_SHADES = ['#115D02', '#1E9E05', '#4CAF50', '#81C784', '#B9D6B5'];

function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');
}

function getStageIcon(label = '') {
  const key = label.toLowerCase();
  if (key.includes('shortlist')) 
    return UserCheck;
  if (key.includes('interview')) 
    return Calendar;
  if (key.includes('select') || key.includes('hire') || key.includes('offer')) 
    return Award;
  if (key.includes('reject')) 
    return XCircle;
  if (key.includes('review') || key.includes('pending')) 
    return Clock;
  if (key.includes('job') || key.includes('role') || key.includes('open')) 
    return Briefcase;
  if (key.includes('application') || key.includes('applied')) 
    return FileText;
  if (key.includes('complete') || key.includes('publish')) 
    return CheckCircle2;
  if (key.includes('rate') || key.includes('conversion')) 
    return TrendingUp;
  if (key.includes('candidate') || key.includes('total')) 
    return Users;
  return BarChart3;
}

export function HrDashboard() {
  const [barMode, setBarMode] = useState('grouped');

  const headlineMetrics = demoHrMetrics.slice(0, 3);
  const secondaryMetrics = demoHrMetrics.slice(3, 6);

  // Enrich trend data with shortlist conversion rate %
  const trendData = useMemo(
    () =>
      demoRecruitmentTrend.map((row) => {
        const apps = Number(row.applications) || 0;
        const short = Number(row.shortlisted) || 0;
        const rate = apps > 0 ? Math.round((short / apps) * 100) : 0;
        return { ...row, applications: apps, shortlisted: short, rate };
      }),
    []
  );

  const totalApplications = useMemo(
    () => trendData.reduce((sum, r) => sum + r.applications, 0),
    [trendData]
  );

  const totalShortlisted = useMemo(
    () => trendData.reduce((sum, r) => sum + r.shortlisted, 0),
    [trendData]
  );

  const overallConversion =
    totalApplications > 0
      ? Math.round((totalShortlisted / totalApplications) * 100)
      : 0;

  // Status Distribution Donut Data (computed live from candidates)
  const statusDistribution = useMemo(() => {
    const map = {};
    demoHrCandidates.forEach((c) => {
      const key = c.status || 'Under Review';
      map[key] = (map[key] || 0) + 1;
    });
    return Object.entries(map)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, []);

  // Funnel Stages Data
  const funnelStages = useMemo(() => {
    const apps = totalApplications || 1;
    const interviewed = demoInterviews.length;
    const shortlistedCount = Math.max(totalShortlisted, interviewed);
    return [
      { label: 'Applications Received', count: totalApplications, pct: 100, icon: FileText },
      {
        label: 'Shortlisted by HR',
        count: shortlistedCount,
        pct: Math.min(100, Math.round((shortlistedCount / apps) * 100)),
        icon: UserCheck,
      },
      {
        label: 'Interviews Scheduled',
        count: interviewed,
        pct: Math.min(100, Math.round((interviewed / apps) * 100)),
        icon: Calendar,
      },
    ];
  }, [totalApplications, totalShortlisted]);

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-10">
      {/* HERO HEADER (Light, Minimal Canvas with Subtle Green Accents) */}
      <section className="rounded-3xl bg-canvas border border-border-hairline/80 p-6 sm:p-8 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-brand-forest/8 text-brand-forest">
              <Sparkles className="w-3 h-3" />
              HR Analytics Studio
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink leading-tight">
              Recruitment overview
            </h1>
            <p className="text-sm text-ink-secondary leading-relaxed">
              Analyze candidate volume, shortlist conversion, and status breakdown across your
              hiring funnel.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              to="/hr/candidates"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-surface hover:bg-surface-muted text-ink border border-border-hairline transition-colors"
            >
              <Users className="w-3.5 h-3.5 text-brand-forest" />
              <span>Review Candidates</span>
            </Link>
            <Link
              to="/hr/jobs"
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-semibold bg-brand-forest text-white hover:bg-brand-forest/90 transition-colors"
            >
              <span>Manage Jobs</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Clean Headline KPI Strip with Stage Icons */}
        <div className="mt-7 pt-6 border-t border-border-hairline/70 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:divide-x sm:divide-border-hairline/70">
          {headlineMetrics.map((metric, idx) => {
            const Icon = getStageIcon(metric.label);
            return (
              <div
                key={metric.label}
                className={`${idx > 0 ? 'sm:pl-6' : ''} flex items-start gap-3.5`}
              >
                <span className="w-9 h-9 rounded-xl bg-brand-forest text-white border-brand-forest/15 flex items-center justify-center shrink-0 mt-0.5">
                  <Icon className="w-4 h-4" />
                </span>
                <div className="space-y-1 min-w-0">
                  <p className="text-[11px] uppercase tracking-widest text-ink-muted font-semibold">
                    {metric.label}
                  </p>
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-3xl font-bold font-mono tabular-nums text-ink leading-none">
                      {metric.value}
                    </span>
                    {metric.delta && (
                      <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-brand-forest/8 text-brand-forest">
                        <TrendingUp className="w-3 h-3" />
                        {metric.delta}
                      </span>
                    )}
                  </div>
                  {metric.note && <p className="text-xs text-ink-muted">{metric.note}</p>}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <DemoNotice />

      {/* SECONDARY KPI STRIP with Stage Icons */}
      {secondaryMetrics.length > 0 && (
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {secondaryMetrics.map((metric) => {
            const Icon = getStageIcon(metric.label);
            return (
              <div
                key={metric.label}
                className="bg-canvas rounded-2xl border border-border-hairline/80 p-5 shadow-[0_1px_3px_rgba(0,0,0,0.03)] flex items-start justify-between gap-4 hover:border-brand-forest/30 transition-colors"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-brand-forest text-white border border-brand-forest/15 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="space-y-1.5 min-w-0">
                    <p className="text-xs font-medium text-ink-muted">{metric.label}</p>
                    <p className="text-2xl font-bold font-mono tabular-nums text-ink leading-none">
                      {metric.value}
                    </p>
                    {metric.note && (
                      <p className="text-xs text-ink-secondary pt-0.5">{metric.note}</p>
                    )}
                  </div>
                </div>
                {metric.delta && (
                  <span className="shrink-0 text-[11px] font-semibold font-mono text-brand-forest bg-brand-forest/8 px-2.5 py-1 rounded-full tabular-nums">
                    {metric.delta}
                  </span>
                )}
              </div>
            );
          })}
        </section>
      )}

      {/* NEXT-LEVEL ANALYTICS SUITE: BAR CHART + DONUT CHART */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* 1. Interactive Monthly Bar Chart */}
        <section className="lg:col-span-7 bg-canvas rounded-3xl border border-border-hairline/80 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6 sm:p-7 flex flex-col">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-brand-forest">
                Monthly Breakdown
              </p>
              <h2 className="text-lg font-bold text-ink mt-0.5">
                Candidate volume analysis
              </h2>
              <p className="text-xs text-ink-muted mt-0.5">
                {totalApplications} applied · {totalShortlisted} shortlisted ({overallConversion}% avg rate)
              </p>
            </div>

            {/* Chart Mode Switcher */}
            <div className="inline-flex items-center p-1 rounded-full bg-surface border border-border-hairline/70 self-start">
              {BAR_MODES.map((mode) => {
                const active = barMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setBarMode(mode.id)}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-brand-forest text-white shadow-xs'
                        : 'text-ink-secondary hover:text-ink'
                    }`}
                  >
                    {mode.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="h-[290px] w-full flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={trendData}
                margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
                barGap={6}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#DCE6DA" vertical={false} />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 12, fill: '#5A6B57' }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 12, fill: '#5A6B57' }}
                  axisLine={false}
                  tickLine={false}
                  unit={barMode === 'rate' ? '%' : ''}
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

                {barMode === 'rate' ? (
                  <Bar
                    dataKey="rate"
                    name="Shortlist Rate %"
                    fill="#115D02"
                    radius={[8, 8, 2, 2]}
                    maxBarSize={38}
                  />
                ) : (
                  <>
                    <Bar
                      dataKey="applications"
                      name="Applications"
                      fill="#115D02"
                      stackId={barMode === 'stacked' ? 'a' : undefined}
                      radius={barMode === 'stacked' ? [0, 0, 4, 4] : [6, 6, 2, 2]}
                      maxBarSize={barMode === 'stacked' ? 40 : 22}
                    />
                    <Bar
                      dataKey="shortlisted"
                      name="Shortlisted"
                      fill="#66BB6A"
                      stackId={barMode === 'stacked' ? 'a' : undefined}
                      radius={barMode === 'stacked' ? [8, 8, 0, 0] : [6, 6, 2, 2]}
                      maxBarSize={barMode === 'stacked' ? 40 : 22}
                    />
                  </>
                )}
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* 2. Candidate Status Donut Chart */}
        <section className="lg:col-span-5 bg-canvas rounded-3xl border border-border-hairline/80 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6 sm:p-7 flex flex-col">
          <div className="mb-4">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-brand-forest">
              Pipeline Mix
            </p>
            <h2 className="text-lg font-bold text-ink mt-0.5">
              Status distribution
            </h2>
            <p className="text-xs text-ink-muted mt-0.5">
              Live breakdown across active candidate records
            </p>
          </div>

          <div className="relative h-[200px] w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusDistribution}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={58}
                  outerRadius={86}
                  paddingAngle={3}
                  stroke="none"
                >
                  {statusDistribution.map((entry, idx) => (
                    <Cell
                      key={entry.name}
                      fill={GREEN_SHADES[idx % GREEN_SHADES.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #DCE6DA',
                    fontSize: '12px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>

            {/* Center Donut Metric */}
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-2xl font-bold font-mono tabular-nums text-ink leading-none">
                {demoHrCandidates.length}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-ink-muted mt-1">
                Total
              </span>
            </div>
          </div>

          {/* Interactive Legend List with Stage Icons */}
          <div className="mt-auto pt-4 space-y-2 border-t border-border-hairline/70">
            {statusDistribution.map((entry, idx) => {
              const Icon = getStageIcon(entry.name);
              const pct = Math.round(
                (entry.value / (demoHrCandidates.length || 1)) * 100
              );
              return (
                <div
                  key={entry.name}
                  className="flex items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{
                        backgroundColor: GREEN_SHADES[idx % GREEN_SHADES.length],
                      }}
                    />
                    <Icon
                      className="w-3.5 h-3.5 shrink-0"
                      style={{
                        color: GREEN_SHADES[idx % GREEN_SHADES.length],
                      }}
                    />
                    <span className="text-ink-secondary truncate font-medium">
                      {entry.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 font-mono tabular-nums">
                    <span className="font-bold text-ink">{entry.value}</span>
                    <span className="text-ink-muted w-9 text-right">{pct}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* 3. CONVERSION FUNNEL + UPCOMING INTERVIEWS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Horizontal Funnel Conversion Bars with Stage Icons */}
        <section className="lg:col-span-5 bg-canvas rounded-3xl border border-border-hairline/80 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-brand-forest">
              Conversion Health
            </p>
            <h2 className="text-lg font-bold text-ink mt-0.5">
              Hiring funnel velocity
            </h2>
            <p className="text-xs text-ink-muted mt-0.5">
              Stage-to-stage progression across the current cycle
            </p>
          </div>

          <div className="space-y-4">
            {funnelStages.map((stage, idx) => {
              const Icon = stage.icon;
              return (
                <div key={stage.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-2 font-semibold text-ink">
                      <Icon className="w-3.5 h-3.5 text-brand-forest shrink-0" />
                      <span>
                        {String(idx + 1).padStart(2, '0')}. {stage.label}
                      </span>
                    </span>
                    <span className="font-mono tabular-nums text-brand-forest font-bold">
                      {stage.count} · {stage.pct}%
                    </span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-surface border border-border-hairline/60 overflow-hidden p-0.5">
                    <div
                      className="h-full rounded-full transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{
                        width: `${Math.max(stage.pct, 6)}%`,
                        backgroundColor: GREEN_SHADES[idx % GREEN_SHADES.length],
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-4 border-t border-border-hairline/70 flex items-center justify-between text-xs">
            <span className="text-ink-muted">Overall shortlist rate</span>
            <span className="font-mono font-bold text-brand-forest bg-brand-forest/8 px-2.5 py-1 rounded-full tabular-nums">
              {overallConversion}%
            </span>
          </div>
        </section>

        {/* Upcoming Interviews Agenda */}
        <aside className="lg:col-span-7 bg-canvas rounded-3xl border border-border-hairline/80 shadow-[0_1px_3px_rgba(0,0,0,0.03)] overflow-hidden flex flex-col">
          <div className="px-6 py-5 border-b border-border-hairline/70 flex items-center justify-between gap-2 bg-surface/40">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-brand-forest">
                Agenda
              </p>
              <h2 className="text-base font-bold text-ink mt-0.5">
                Upcoming interviews
              </h2>
            </div>
            <Link
              to="/hr/interviews"
              className="inline-flex items-center gap-1 text-xs font-semibold text-brand-forest hover:underline"
            >
              <span>Schedule</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
            {demoInterviews.slice(0, 4).map((item, idx) => (
              <div
                key={item.id}
                className="group p-4 rounded-2xl bg-surface/50 border border-border-hairline/60 hover:border-brand-forest/30 hover:bg-brand-forest/[0.03] transition-all flex items-start gap-3"
              >
                <span className="w-8 h-8 rounded-xl bg-brand-forest text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-bold text-ink truncate group-hover:text-brand-forest transition-colors">
                      {item.candidateName}
                    </p>
                    <span className="text-[10px] font-mono text-ink-muted tabular-nums shrink-0">
                      {item.date}
                    </span>
                  </div>
                  <p className="text-xs text-ink-secondary truncate">{item.jobTitle}</p>
                  <div className="flex items-center gap-2 pt-0.5 text-[11px] text-ink-muted">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3 text-brand-forest" />
                      {item.time}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-brand-forest">{item.mode}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="px-6 py-3.5 border-t border-border-hairline/70 bg-surface/30 flex items-center justify-between text-xs text-ink-muted">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-brand-forest" />
              {demoInterviews.length} scheduled total
            </span>
            <Link to="/hr/interviews" className="font-semibold text-brand-forest hover:underline">
              Open calendar
            </Link>
          </div>
        </aside>
      </div>

      {/* RECENT APPLICATIONS: Editorial Candidate Ledger */}
      <section className="bg-canvas rounded-3xl border border-border-hairline/80 shadow-[0_1px_3px_rgba(0,0,0,0.03)] overflow-hidden">
        <div className="px-6 sm:px-8 py-5 border-b border-border-hairline/70 flex flex-wrap items-center justify-between gap-3 bg-surface/40">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-brand-forest">
              Incoming Queue
            </p>
            <h2 className="text-lg font-bold text-ink mt-0.5">Recent applications</h2>
          </div>
          <Link
            to="/hr/candidates"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-canvas border border-border-hairline text-brand-forest hover:bg-brand-forest hover:text-white hover:border-brand-forest transition-all"
          >
            <span>View all candidates</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="divide-y divide-border-hairline/70">
          {demoHrCandidates.slice(0, 5).map((cand) => (
            <Link
              key={cand.id}
              to="/hr/candidates"
              className="group grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 px-6 sm:px-8 py-4 items-center hover:bg-brand-forest/[0.025] transition-colors"
            >
              <div className="md:col-span-4 flex items-center gap-3.5 min-w-0">
                <span className="w-9 h-9 rounded-full bg-brand-forest/10 text-brand-forest font-bold text-xs flex items-center justify-center shrink-0">
                  {getInitials(cand.name)}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-ink truncate group-hover:text-brand-forest transition-colors">
                    {cand.name}
                  </p>
                  <p className="text-xs text-ink-muted md:hidden truncate">{cand.appliedJob}</p>
                </div>
              </div>

              <div className="hidden md:block md:col-span-4 min-w-0">
                <p className="text-sm text-ink-secondary truncate">{cand.appliedJob}</p>
              </div>

              <div className="md:col-span-2 flex items-center md:flex-col md:items-start gap-2 md:gap-0.5 text-xs">
                <span className="font-medium text-ink tabular-nums">{cand.experience}</span>
                <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                  {cand.appliedDate}
                </span>
              </div>

              <div className="md:col-span-2 flex items-center md:justify-end">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-brand-forest/8 text-brand-forest border border-brand-forest/15">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-forest" />
                  {cand.status}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export default HrDashboard;