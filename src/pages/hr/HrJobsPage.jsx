import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  Briefcase,
  Calendar,
  CheckCircle2,
  Edit3,
  FileEdit,
  MapPin,
  Plus,
  Search,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import DemoNotice from '../../components/feedback/DemoNotice';
import { InputField, SelectField, TextareaField } from '../../components/forms/FormField';
import { demoJobs } from '../../data/mock/jobsData';
import { demoDepartments } from '../../data/mock/departmentsData';
import { useApp } from '../../context/AppContext';

const STATUS_TABS = [
  { id: 'All', label: 'All Roles' },
  { id: 'published', label: 'Published' },
  { id: 'draft', label: 'Drafts' },
  { id: 'closed', label: 'Closed' },
];

export function HrJobsPage() {
  const { notify } = useApp();
  const [jobs, setJobs] = useState(
    demoJobs.map((j, idx) => ({
      ...j,
      applicationsCount: 8 + ((idx * 7) % 24),
    }))
  );
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [deptFilter, setDeptFilter] = useState('All');
  const [selectedJobId, setSelectedJobId] = useState(demoJobs[0]?.id ?? null);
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

  // Live counts per status tab
  const statusCounts = useMemo(() => {
    const counts = { All: jobs.length, published: 0, draft: 0, closed: 0 };
    jobs.forEach((j) => {
      if (counts[j.status] !== undefined) counts[j.status] += 1;
    });
    return counts;
  }, [jobs]);

  // Sliding pill indicator refs & measurement for Status Tabs
  const tabContainerRef = useRef(null);
  const tabRefs = useRef({});
  const [tabIndicator, setTabIndicator] = useState({
    left: 0,
    width: 0,
    ready: false,
  });

  const updateTabIndicator = () => {
    const container = tabContainerRef.current;
    const activeEl = tabRefs.current[statusFilter];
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
  }, [statusFilter, statusCounts]);

  useEffect(() => {
    window.addEventListener('resize', updateTabIndicator);
    return () => window.removeEventListener('resize', updateTabIndicator);
  }, [statusFilter]);

  const totalApplicants = useMemo(
    () => jobs.reduce((sum, j) => sum + (j.applicationsCount || 0), 0),
    [jobs]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs.filter((job) => {
      if (
        q &&
        !`${job.title} ${job.department_name} ${job.location}`.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (statusFilter !== 'All' && job.status !== statusFilter) return false;
      if (deptFilter !== 'All' && job.department_name !== deptFilter) return false;
      return true;
    });
  }, [jobs, query, statusFilter, deptFilter]);

  const activeJob = useMemo(() => {
    return filtered.find((j) => j.id === selectedJobId) || filtered[0] || null;
  }, [filtered, selectedJobId]);

  const maxApplicants = useMemo(
    () => Math.max(...jobs.map((j) => j.applicationsCount || 0), 1),
    [jobs]
  );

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

  const handleQuickStatusChange = (jobId, nextStatus) => {
    setJobs((prev) =>
      prev.map((j) => (j.id === jobId ? { ...j, status: nextStatus } : j))
    );
    notify(
      `Role status updated to "${nextStatus}" in local Phase 1 preview.`,
      'info'
    );
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      notify('Enter a job title before saving.', 'warning');
      return;
    }
    if (editingJob) {
      setJobs((prev) =>
        prev.map((j) => (j.id === editingJob.id ? { ...j, ...form } : j))
      );
      notify(
        'Job updated in local Phase 1 preview state (not persisted to MySQL).',
        'info'
      );
    } else {
      const newId = Date.now();
      setJobs((prev) => [
        {
          id: newId,
          ...form,
          posted_date: new Date().toISOString().slice(0, 10),
          applicationsCount: 0,
        },
        ...prev,
      ]);
      setSelectedJobId(newId);
      notify(
        'Draft job added to local Phase 1 preview state (not persisted to MySQL).',
        'info'
      );
    }
    setModalOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-12">
      {/* LIGHT MINIMAL STUDIO HEADER */}
      <section className="rounded-3xl bg-canvas border border-border-hairline/80 p-6 sm:p-8 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-brand-forest/8 text-brand-forest">
              <Sparkles className="w-3 h-3" />
              Role Studio
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink leading-tight">
              Job management
            </h1>
            <p className="text-sm text-ink-secondary leading-relaxed">
              Create, preview, and manage open roles across GrowthNest departments.
            </p>
          </div>

          <Button
            size="sm"
            onClick={openCreate}
            className="!rounded-full px-5 py-2.5 shadow-xs shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>New Job Posting</span>
          </Button>
        </div>

        {/* Upgraded Stage Counts Strip */}
        <div className="mt-7 pt-6 border-t border-border-hairline/70">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 p-1.5 rounded-2xl bg-surface/80 border border-border-hairline/80 shadow-[inset_0_1px_2px_rgba(0,0,0,0.02)]">
            <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-canvas border border-border-hairline/70">
              <span className="w-9 h-9 rounded-xl bg-brand-forest text-white border-border-hairline flex items-center justify-center shrink-0">
                <Briefcase className="w-4 h-4" />
              </span>
              <div className="leading-tight">
                <p className="text-[10px] uppercase tracking-widest text-ink-muted font-semibold">
                  Total Roles
                </p>
                <p className="text-xl font-bold font-mono tabular-nums text-ink mt-0.5">
                  {statusCounts.All}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white border border-brand-forest/15">
              <span className="w-9 h-9 rounded-xl bg-brand-forest text-white flex items-center justify-center shrink-0 shadow-xs">
                <CheckCircle2 className="w-4 h-4" />
              </span>
              <div className="leading-tight">
                <p className="text-[10px] uppercase tracking-widest text-brand-forest font-semibold">
                  Published
                </p>
                <p className="text-xl font-bold font-mono tabular-nums text-brand-forest mt-0.5">
                  {statusCounts.published}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-canvas border border-border-hairline/70">
              <span className="w-9 h-9 rounded-xl bg-brand-forest text-white border-border-hairline flex items-center justify-center shrink-0">
                <FileEdit className="w-4 h-4" />
              </span>
              <div className="leading-tight">
                <p className="text-[10px] uppercase tracking-widest text-ink-muted font-semibold">
                  Drafts
                </p>
                <p className="text-xl font-bold font-mono tabular-nums text-ink mt-0.5">
                  {statusCounts.draft}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-canvas border border-border-hairline/70">
              <span className="w-9 h-9 rounded-xl bg-brand-forest text-white border-border-hairline flex items-center justify-center shrink-0">
                <Users className="w-4 h-4" />
              </span>
              <div className="leading-tight">
                <p className="text-[10px] uppercase tracking-widest text-ink-muted font-semibold">
                  Total Applicants
                </p>
                <p className="text-xl font-bold font-mono tabular-nums text-ink mt-0.5">
                  {totalApplicants}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <DemoNotice message="HR write actions modify local browser state only. Production job publishing endpoints are deferred to Phase 2." />

      {/* UNIFIED FILTER BAR: Sliding Status Tabs + Search + Department */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          ref={tabContainerRef}
          className="relative inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-surface border border-border-hairline/70 self-start"
        >
          {/* Smooth sliding forest-green pill */}
          <span
            aria-hidden="true"
            style={{
              transform: `translateX(${tabIndicator.left}px)`,
              width: tabIndicator.width,
              opacity: tabIndicator.ready ? 1 : 0,
            }}
            className="absolute top-1 bottom-1 left-0 rounded-full bg-brand-forest shadow-xs transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none"
          />

          {STATUS_TABS.map((tab) => {
            const active = statusFilter === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[tab.id] = el;
                }}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                className={`relative z-10 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors duration-200 cursor-pointer ${
                  active ? 'text-white' : 'text-ink-secondary hover:text-ink'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`font-mono text-[10px] tabular-nums px-1.5 py-0.5 rounded-full transition-colors duration-200 ${
                    active ? 'bg-white/20 text-white' : 'bg-canvas text-ink-muted'
                  }`}
                >
                  {statusCounts[tab.id] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-3.5 h-3.5 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title or city..."
              className="w-full pl-9 pr-8 py-2 text-xs bg-canvas border border-border-hairline rounded-full focus:border-brand-forest focus:outline-none transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <select
            aria-label="Filter by department"
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
            className="px-3.5 py-2 text-xs font-medium bg-canvas border border-border-hairline rounded-full text-ink cursor-pointer focus:outline-none focus:border-brand-forest"
          >
            <option value="All">All Departments</option>
            {demoDepartments.map((d) => (
              <option key={d.name} value={d.name}>
                {d.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* ASYMMETRIC MASTER-DETAIL WORKSPACE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT 7 COLUMNS: Interactive Role Cards */}
        <div className="lg:col-span-7 space-y-3">
          {filtered.length === 0 ? (
            <div className="bg-canvas rounded-3xl border border-border-hairline/80 p-12 text-center space-y-2">
              <p className="text-sm font-semibold text-ink">
                No roles match your current filters
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setStatusFilter('All');
                  setDeptFilter('All');
                }}
                className="text-xs font-semibold text-brand-forest hover:underline cursor-pointer"
              >
                Reset all filters
              </button>
            </div>
          ) : (
            filtered.map((job) => {
              const isSelected = activeJob?.id === job.id;
              const volumePct = Math.round(
                ((job.applicationsCount || 0) / maxApplicants) * 100
              );

              return (
                <article
                  key={job.id}
                  onClick={() => setSelectedJobId(job.id)}
                  className={`group rounded-2xl border p-5 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-canvas border-brand-forest shadow-[0_6px_22px_rgba(12,53,32,0.08)]'
                      : 'bg-canvas border-border-hairline/80 hover:border-brand-forest/35 hover:shadow-[0_4px_14px_rgba(12,53,32,0.04)]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${
                            job.status === 'published'
                              ? 'bg-brand-forest/10 text-brand-forest'
                              : job.status === 'draft'
                              ? 'bg-surface text-ink-secondary border border-border-hairline'
                              : 'bg-surface-muted text-ink-muted'
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              job.status === 'published'
                                ? 'bg-brand-forest'
                                : 'bg-ink-muted'
                            }`}
                          />
                          {job.status}
                        </span>
                        <span className="text-[11px] font-medium text-ink-muted">
                          {job.department_name}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-ink group-hover:text-brand-forest transition-colors truncate">
                        {job.title}
                      </h3>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-secondary">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-brand-forest/80" />
                          {job.location}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{job.work_mode}</span>
                        <span aria-hidden="true">·</span>
                        <span>{job.employment_type}</span>
                      </div>
                    </div>

                    <div className="text-right shrink-0 space-y-0.5">
                      <p className="text-lg font-bold font-mono tabular-nums text-ink leading-none">
                        {job.applicationsCount}
                      </p>
                      <p className="text-[10px] uppercase tracking-wider text-ink-muted font-semibold">
                        Applied
                      </p>
                    </div>
                  </div>

                  {/* Subtle Applicant Volume Bar */}
                  <div className="mt-4 pt-3 border-t border-border-hairline/60 flex items-center justify-between gap-4">
                    <div className="flex-1 h-1.5 rounded-full bg-surface overflow-hidden">
                      <div
                        className="h-full rounded-full bg-brand-forest transition-all duration-500"
                        style={{ width: `${Math.max(volumePct, 6)}%` }}
                      />
                    </div>
                    <span className="font-mono text-[11px] text-ink-muted tabular-nums shrink-0">
                      Posted {job.posted_date}
                    </span>
                  </div>
                </article>
              );
            })
          )}
        </div>

        {/* RIGHT 5 COLUMNS: Sticky Live Role Inspector */}
        <aside className="lg:col-span-5 lg:sticky lg:top-8">
          {activeJob ? (
            <div className="bg-canvas rounded-3xl border border-border-hairline/80 shadow-[0_2px_12px_rgba(12,53,32,0.04)] overflow-hidden">
              <div className="px-6 py-5 border-b border-border-hairline/70 bg-surface/40 flex items-center justify-between gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-brand-forest">
                  Role Inspector
                </span>
                <button
                  type="button"
                  onClick={() => openEdit(activeJob)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-brand-forest text-white hover:bg-brand-forest/90 transition-colors cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit Role</span>
                </button>
              </div>

              <div className="p-6 space-y-6">
                <div className="space-y-2">
                  <p className="text-xs font-medium text-ink-muted">
                    {activeJob.department_name}
                  </p>
                  <h2 className="text-xl font-bold text-ink leading-snug">
                    {activeJob.title}
                  </h2>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {activeJob.summary ||
                      'No short summary added yet. Click Edit Role to add responsibilities and scope.'}
                  </p>
                </div>

                {/* Spec Grid */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-2xl bg-surface/60 border border-border-hairline/60 space-y-1">
                    <span className="text-[10px] uppercase tracking-wider text-ink-muted font-semibold inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-brand-forest" /> Location
                    </span>
                    <p className="text-xs font-semibold text-ink">{activeJob.location}</p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-surface/60 border border-border-hairline/60 space-y-1">
                    <span className="text-[10px] uppercase tracking-wider text-ink-muted font-semibold inline-flex items-center gap-1">
                      <Briefcase className="w-3 h-3 text-brand-forest" /> Setup
                    </span>
                    <p className="text-xs font-semibold text-ink">
                      {activeJob.work_mode} · {activeJob.employment_type}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-surface/60 border border-border-hairline/60 space-y-1">
                    <span className="text-[10px] uppercase tracking-wider text-ink-muted font-semibold inline-flex items-center gap-1">
                      <Users className="w-3 h-3 text-brand-forest" /> Experience
                    </span>
                    <p className="text-xs font-semibold text-ink">
                      {activeJob.experience_level}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-surface/60 border border-border-hairline/60 space-y-1">
                    <span className="text-[10px] uppercase tracking-wider text-ink-muted font-semibold inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-brand-forest" /> Deadline
                    </span>
                    <p className="text-xs font-semibold font-mono text-ink tabular-nums">
                      {activeJob.deadline || '2027-02-28'}
                    </p>
                  </div>
                </div>

                {/* One-Click Status Switcher */}
                <div className="pt-4 border-t border-border-hairline/70 space-y-2.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                    Quick status toggle
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {['draft', 'published', 'closed'].map((st) => {
                      const active = activeJob.status === st;
                      return (
                        <button
                          key={st}
                          type="button"
                          onClick={() => handleQuickStatusChange(activeJob.id, st)}
                          className={`py-2 rounded-xl text-xs font-semibold capitalize transition-all cursor-pointer ${
                            active
                              ? 'bg-brand-forest text-white shadow-xs'
                              : 'bg-surface border border-border-hairline/70 text-ink-secondary hover:border-brand-forest/40 hover:text-ink'
                          }`}
                        >
                          {st}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-canvas rounded-3xl border border-dashed border-border-hairline p-10 text-center text-xs text-ink-muted">
              Select a role card on the left to inspect its details.
            </div>
          )}
        </aside>
      </div>

      {/* CREATE / EDIT MODAL */}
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
            <Button
              variant="secondary"
              className="!rounded-full px-5"
              onClick={() => setModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" className="!rounded-full px-6">
              Save Preview
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export default HrJobsPage;