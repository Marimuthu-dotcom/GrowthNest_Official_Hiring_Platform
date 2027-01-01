import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import StatCard from '../../components/dashboard/StatCard';
import DemoNotice from '../../components/feedback/DemoNotice';
import {
  demoHrAccounts,
  demoDepartmentDistribution,
  demoAdminActivity,
} from '../../data/mock/hrAdminData';
import { demoDepartments } from '../../data/mock/departmentsData';
import { demoJobs } from '../../data/mock/jobsData';

export function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink tracking-tight">Admin overview</h1>
        <p className="text-sm text-ink-secondary mt-1">
          Platform governance, HR access overview, departments, and recruitment activity.
        </p>
      </div>

      <DemoNotice />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="HR Accounts" value={demoHrAccounts.length} delta="2 active" note="Provisioned internally" />
        <StatCard label="Departments" value={demoDepartments.length} note="Configured tracks" />
        <StatCard label="Published Jobs" value={demoJobs.length} note="Demo catalog" />
        <StatCard label="Storage Provider" value="AWS S3" note="Planned (Phase 2)" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-canvas gn-hairline rounded-2xl p-6">
          <h2 className="text-base font-semibold text-ink mb-1">Applications by department (demo)</h2>
          <p className="text-xs text-ink-muted mb-6">Illustrative distribution for layout review</p>
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={demoDepartmentDistribution} margin={{ top: 5, right: 12, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#DCE6DA" />
                <XAxis dataKey="department" tick={{ fontSize: 12, fill: '#5A6B57' }} />
                <YAxis tick={{ fontSize: 12, fill: '#5A6B57' }} />
                <Tooltip
                  contentStyle={{ borderRadius: '10px', border: '1px solid #DCE6DA', fontSize: '12px' }}
                />
                <Bar dataKey="applications" name="Applications" fill="#115D02" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 bg-canvas gn-hairline rounded-2xl overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-border-hairline">
            <h2 className="text-base font-semibold text-ink">Recent platform activity</h2>
          </div>
          <div className="divide-y divide-border-hairline flex-1">
            {demoAdminActivity.map((act) => (
              <div key={act.id} className="px-6 py-4 space-y-1">
                <p className="text-sm text-ink leading-snug">{act.action}</p>
                <p className="text-xs text-ink-muted">{act.actor} · {act.time}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
