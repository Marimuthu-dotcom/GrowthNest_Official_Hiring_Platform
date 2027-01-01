import { useState } from 'react';
import { RefreshCw, Server, Database, Globe } from 'lucide-react';
import Button from '../../components/common/Button';
import StatusLabel from '../../components/common/StatusLabel';
import appConfig from '../../config/appConfig';
import { checkBackendHealth, checkDatabaseHealth } from '../../services/healthService';
import { fetchJobs } from '../../services/jobService';

export function ConnectivityPage() {
  const [testing, setTesting] = useState(false);
  const [results, setResults] = useState({
    backend: { status: 'Not checked', detail: 'Click Run Verification to test GET /api/health' },
    database: { status: 'Not checked', detail: 'Click Run Verification to test GET /api/health/database' },
    jobs: { status: 'Not checked', detail: 'Click Run Verification to inspect GET /api/jobs response source' },
  });

  const runChecks = async () => {
    setTesting(true);
    const next = { ...results };

    try {
      const health = await checkBackendHealth();
      next.backend = {
        status: 'Completed',
        detail: health?.message || 'Flask backend responded successfully.',
      };
    } catch (err) {
      next.backend = {
        status: 'Inactive',
        detail: `${err.message} (Expected if running only the frontend preview without local Flask on port 5000.)`,
      };
    }

    try {
      const db = await checkDatabaseHealth();
      next.database = {
        status: 'Completed',
        detail: db?.message || 'MySQL connection verified.',
      };
    } catch (err) {
      next.database = {
        status: 'Inactive',
        detail: `${err.message} (Ensure MySQL Workbench schema and Backend/.env are running locally.)`,
      };
    }

    try {
      const jobsRes = await fetchJobs();
      next.jobs = {
        status: jobsRes.source === 'api' ? 'Completed' : 'Scheduled',
        detail:
          jobsRes.source === 'api'
            ? `Returned ${jobsRes.items.length} published jobs directly from Flask / MySQL.`
            : `Backend unreachable — transparently falling back to ${jobsRes.items.length} local Phase 1 demo records.`,
      };
    } catch (err) {
      next.jobs = { status: 'Rejected', detail: err.message };
    }

    setResults(next);
    setTesting(false);
  };

  const rows = [
    { icon: Server, label: 'Flask API Health', endpoint: 'GET /api/health', data: results.backend },
    { icon: Database, label: 'MySQL Connectivity', endpoint: 'GET /api/health/database', data: results.database },
    { icon: Globe, label: 'Jobs Data Source', endpoint: 'GET /api/jobs', data: results.jobs },
  ];

  return (
    <div className="bg-surface min-h-[75vh] py-14">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-brand-forest mb-2">Development Diagnostic</p>
            <h1 className="text-3xl font-bold text-ink">API & Database Connectivity</h1>
            <p className="text-sm text-ink-secondary mt-1.5">
              Configured endpoint: <code className="font-mono text-xs bg-canvas px-2 py-0.5 rounded border border-border-hairline">{appConfig.apiBaseUrl}</code>
            </p>
          </div>
          <Button onClick={runChecks} disabled={testing}>
            <RefreshCw className={`w-4 h-4 ${testing ? 'animate-spin' : ''}`} />
            <span>{testing ? 'Checking...' : 'Run Verification'}</span>
          </Button>
        </div>

        <div className="bg-canvas gn-hairline rounded-2xl divide-y divide-border-hairline">
          {rows.map(({ icon: Icon, label, endpoint, data }) => (
            <div key={label} className="p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-surface gn-hairline flex items-center justify-center text-brand-forest shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-ink">{label}</h2>
                  <p className="font-mono text-xs text-ink-muted mt-0.5">{endpoint}</p>
                  <p className="text-sm text-ink-secondary mt-2 leading-relaxed">{data.detail}</p>
                </div>
              </div>
              <div className="shrink-0">
                <StatusLabel status={data.status === 'Scheduled' ? 'Under Review' : data.status} />
              </div>
            </div>
          ))}
        </div>

        <p className="text-xs text-ink-muted leading-relaxed">
          Note: This diagnostic page is intentionally kept off the public landing page and main header. Demo mode is currently{' '}
          <strong>{appConfig.enableDemoMode ? 'enabled' : 'disabled'}</strong> via <code className="font-mono">VITE_ENABLE_DEMO_MODE</code>.
        </p>
      </div>
    </div>
  );
}

export default ConnectivityPage;
