import { Link } from 'react-router-dom';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import StatCard from '../../components/dashboard/StatCard';
import StatusLabel from '../../components/common/StatusLabel';
import DemoNotice from '../../components/feedback/DemoNotice';
import Button from '../../components/common/Button';
import {
  demoHrMetrics,
  demoRecruitmentTrend,
  demoHrCandidates,
  demoInterviews,
} from '../../data/mock/hrAdminData';

export function HrDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-ink tracking-tight">HR recruitment overview</h1>
          <p className="text-sm text-ink-secondary mt-1">
            Monitor active roles, candidate pipeline velocity, and scheduled interviews.
          </p>
        </div>
        <Link to="/hr/jobs">
          <Button size="sm">Manage Jobs</Button>
        </Link>
      </div>

      <DemoNotice />

      {/* 6 KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {demoHrMetrics.map((metric) => (
          <StatCard
            key={metric.label}
            label={metric.label}
            value={metric.value}
            delta={metric.delta}
            note={metric.note}
          />
        ))}
      </div>

      {/* Trends Chart + Upcoming Interviews */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-canvas gn-hairline rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-base font-semibold text-ink">Recruitment trends (demo)</h2>
              <p className="text-xs text-ink-muted mt-0.5">Monthly applications, shortlisted candidates, and interviews</p>
            </div>
          </div>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={demoRecruitmentTrend} margin={{ top: 5, right: 12, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#DCE6DA" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#5A6B57' }} />
                <YAxis tick={{ fontSize: 12, fill: '#5A6B57' }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '10px',
                    border: '1px solid #DCE6DA',
                    fontSize: '12px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="applications"
                  name="Applications"
                  stroke="#115D02"
                  fill="#1E9E05"
                  fillOpacity={0.14}
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="shortlisted"
                  name="Shortlisted"
                  stroke="#C67E0D"
                  fill="#F5C742"
                  fillOpacity={0.2}
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-4 bg-canvas gn-hairline rounded-2xl overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-border-hairline flex items-center justify-between">
            <h2 className="text-base font-semibold text-ink">Upcoming interviews</h2>
            <Link to="/hr/interviews" className="text-xs font-semibold text-brand-forest hover:underline">
              Schedule
            </Link>
          </div>
          <div className="divide-y divide-border-hairline flex-1">
            {demoInterviews.slice(0, 3).map((item) => (
              <div key={item.id} className="px-6 py-4 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-ink truncate">{item.candidateName}</p>
                  <span className="text-xs font-mono text-ink-muted tabular-nums shrink-0">{item.date}</span>
                </div>
                <p className="text-xs text-ink-secondary truncate">{item.jobTitle}</p>
                <p className="text-xs text-ink-muted">{item.time} · {item.mode}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Applications Table */}
      <div className="bg-canvas gn-hairline rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-border-hairline flex items-center justify-between">
          <h2 className="text-base font-semibold text-ink">Recent applications</h2>
          <Link to="/hr/candidates" className="text-xs font-semibold text-brand-forest hover:underline">
            View all candidates
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-surface text-xs font-medium text-ink-muted border-b border-border-hairline">
              <tr>
                <th className="px-6 py-3">Candidate</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Experience</th>
                <th className="px-4 py-3">Applied</th>
                <th className="px-6 py-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-hairline">
              {demoHrCandidates.slice(0, 5).map((cand) => (
                <tr key={cand.id} className="hover:bg-surface/70 transition-colors">
                  <td className="px-6 py-3.5 font-medium text-ink whitespace-nowrap">{cand.name}</td>
                  <td className="px-4 py-3.5 text-ink-secondary whitespace-nowrap">{cand.appliedJob}</td>
                  <td className="px-4 py-3.5 text-ink-muted tabular-nums whitespace-nowrap">{cand.experience}</td>
                  <td className="px-4 py-3.5 text-ink-muted font-mono text-xs tabular-nums whitespace-nowrap">{cand.appliedDate}</td>
                  <td className="px-6 py-3.5 text-right whitespace-nowrap">
                    <StatusLabel status={cand.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default HrDashboard;
