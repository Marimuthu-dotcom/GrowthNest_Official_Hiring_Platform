import { useMemo, useState } from 'react';
import { Plus, Search } from 'lucide-react';
import Button from '../../components/common/Button';
import StatusLabel from '../../components/common/StatusLabel';
import Modal from '../../components/common/Modal';
import DemoNotice from '../../components/feedback/DemoNotice';
import { InputField, SelectField, TextareaField } from '../../components/forms/FormField';
import { demoJobs } from '../../data/mock/jobsData';
import { demoDepartments } from '../../data/mock/departmentsData';
import { useApp } from '../../context/AppContext';

export function HrJobsPage() {
  const { notify } = useApp();
  const [jobs, setJobs] = useState(
    demoJobs.map((j, idx) => ({ ...j, applicationsCount: 8 + ((idx * 7) % 24) }))
  );
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [form, setForm] = useState({
    title: '',
    department_name: demoDepartments[0].name,
    location: 'Bengaluru, India',
    work_mode: 'Hybrid',
    employment_type: 'Full-Time',
    experience_level: 'Experienced',
    status: 'published',
    summary: '',
    deadline: '2027-02-28',
  });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs.filter((job) => {
      if (q && !`${job.title} ${job.department_name} ${job.location}`.toLowerCase().includes(q)) return false;
      if (statusFilter !== 'All' && job.status !== statusFilter) return false;
      return true;
    });
  }, [jobs, query, statusFilter]);

  const openCreate = () => {
    setEditingJob(null);
    setForm({
      title: '',
      department_name: demoDepartments[0].name,
      location: 'Bengaluru, India',
      work_mode: 'Hybrid',
      employment_type: 'Full-Time',
      experience_level: 'Experienced',
      status: 'draft',
      summary: '',
      deadline: '2027-02-28',
    });
    setModalOpen(true);
  };

  const openEdit = (job) => {
    setEditingJob(job);
    setForm({
      title: job.title,
      department_name: job.department_name,
      location: job.location,
      work_mode: job.work_mode,
      employment_type: job.employment_type,
      experience_level: job.experience_level,
      status: job.status,
      summary: job.summary,
      deadline: job.deadline || '2027-02-28',
    });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      notify('Enter a job title before saving.', 'warning');
      return;
    }
    if (editingJob) {
      setJobs((prev) => prev.map((j) => (j.id === editingJob.id ? { ...j, ...form } : j)));
      notify('Job updated in local Phase 1 preview state (not persisted to MySQL).', 'info');
    } else {
      setJobs((prev) => [
        {
          id: Date.now(),
          ...form,
          posted_date: new Date().toISOString().slice(0, 10),
          applicationsCount: 0,
        },
        ...prev,
      ]);
      notify('Draft job added to local Phase 1 preview state (not persisted to MySQL).', 'info');
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-ink tracking-tight">Job management</h1>
          <p className="text-sm text-ink-secondary mt-1">
            Create, review, and manage GrowthNest job postings (Phase 1 preview state).
          </p>
        </div>
        <Button size="sm" onClick={openCreate}>
          <Plus className="w-4 h-4" />
          <span>New Job Posting</span>
        </Button>
      </div>

      <DemoNotice message="HR write actions modify local browser state only. Production job publishing endpoints are deferred to Phase 2." />

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search jobs by title or department..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-canvas border border-border-strong rounded-lg focus:border-brand-forest focus:outline-none"
          />
        </div>
        <select
          aria-label="Filter by status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3.5 py-2 text-sm bg-canvas border border-border-strong rounded-lg text-ink cursor-pointer"
        >
          <option value="All">All statuses</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
          <option value="closed">Closed</option>
        </select>
      </div>

      <div className="bg-canvas gn-hairline rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-surface text-xs font-medium text-ink-muted border-b border-border-hairline">
              <tr>
                <th className="px-5 py-3">Job title</th>
                <th className="px-4 py-3">Department</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Posted</th>
                <th className="px-4 py-3 text-right">Applicants</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-hairline">
              {filtered.map((job) => (
                <tr key={job.id} className="hover:bg-surface/60">
                  <td className="px-5 py-3.5 font-medium text-ink whitespace-nowrap">{job.title}</td>
                  <td className="px-4 py-3.5 text-ink-secondary whitespace-nowrap">{job.department_name}</td>
                  <td className="px-4 py-3.5 text-ink-muted whitespace-nowrap">{job.employment_type}</td>
                  <td className="px-4 py-3.5 text-ink-muted font-mono text-xs tabular-nums whitespace-nowrap">{job.posted_date}</td>
                  <td className="px-4 py-3.5 text-right font-mono tabular-nums text-ink">{job.applicationsCount}</td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <StatusLabel status={job.status} />
                  </td>
                  <td className="px-5 py-3.5 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => openEdit(job)}
                      className="text-xs font-semibold text-brand-forest hover:underline cursor-pointer"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingJob ? 'Edit job posting (preview)' : 'Create job posting (preview)'}
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <InputField
            id="hr-job-title"
            label="Job title"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="e.g., Senior React Engineer"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <SelectField
              id="hr-job-dept"
              label="Department"
              value={form.department_name}
              onChange={(e) => setForm({ ...form, department_name: e.target.value })}
              options={demoDepartments.map((d) => d.name)}
            />
            <InputField
              id="hr-job-loc"
              label="Location"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
            />
            <SelectField
              id="hr-job-mode"
              label="Work mode"
              value={form.work_mode}
              onChange={(e) => setForm({ ...form, work_mode: e.target.value })}
              options={['Hybrid', 'Remote', 'On-Site']}
            />
            <SelectField
              id="hr-job-type"
              label="Employment type"
              value={form.employment_type}
              onChange={(e) => setForm({ ...form, employment_type: e.target.value })}
              options={['Full-Time', 'Internship']}
            />
            <SelectField
              id="hr-job-exp"
              label="Experience level"
              value={form.experience_level}
              onChange={(e) => setForm({ ...form, experience_level: e.target.value })}
              options={['Fresher', 'Experienced', 'Intern']}
            />
            <SelectField
              id="hr-job-status"
              label="Status"
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              options={['draft', 'published', 'closed']}
            />
          </div>
          <TextareaField
            id="hr-job-summary"
            label="Short role summary"
            rows={3}
            value={form.summary}
            onChange={(e) => setForm({ ...form, summary: e.target.value })}
          />
          <div className="flex justify-end gap-2.5 pt-2">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Save Preview</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export default HrJobsPage;
