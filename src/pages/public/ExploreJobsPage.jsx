import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Search,
  SlidersHorizontal,
  X,
  RotateCcw,
  Briefcase,
  ArrowUpDown,
  ArrowRight,
  MapPin,
  Monitor,
  Clock,
  Calendar,
  Bookmark,
  LayoutGrid,
  Columns2,
  CheckCircle2,
} from 'lucide-react';
import JobCard from '../../components/jobs/JobCard';
import Button from '../../components/common/Button';
import EmptyState from '../../components/common/EmptyState';
import { JobCardSkeleton } from '../../components/common/LoadingSkeleton';
import { fetchJobs } from '../../services/jobService';
import { fetchDepartments } from '../../services/departmentService';
import { SelectField } from '../../components/forms/FormField';

export function ExploreJobsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [jobs, setJobs] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [dataSource, setDataSource] = useState('loading');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [viewMode, setViewMode] = useState('split'); // 'split' | 'grid'
  const [selectedJobId, setSelectedJobId] = useState(null);
  const [savedIds, setSavedIds] = useState(() => new Set());
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [department, setDepartment] = useState(searchParams.get('department') || 'All');
  const [experience, setExperience] = useState(searchParams.get('experience') || 'All');
  const [employmentType, setEmploymentType] = useState('All');
  const [location, setLocation] = useState('All');
  const [workMode, setWorkMode] = useState('All');
  const [sortBy, setSortBy] = useState('newest');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    Promise.all([fetchJobs(), fetchDepartments()])
      .then(([jobRes, deptRes]) => {
        if (!active) return;
        const items = jobRes.items || [];
        setJobs(items);
        setDepartments(deptRes.items || []);
        setDataSource(jobRes.source);
        if (items.length > 0) setSelectedJobId(items[0].id);
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message || 'Could not load open roles.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const locations = useMemo(
    () => ['All', ...Array.from(new Set(jobs.map((j) => j.location).filter(Boolean)))],
    [jobs]
  );

  // Live role count per department for the horizontal pill bar
  const departmentCounts = useMemo(() => {
    const counts = { All: jobs.length };
    jobs.forEach((j) => {
      if (j.department_name) {
        counts[j.department_name] = (counts[j.department_name] || 0) + 1;
      }
    });
    return counts;
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    const q = query.trim().toLowerCase();
    let result = jobs.filter((job) => {
      if (q) {
        const hay = `${job.title} ${job.department_name} ${job.summary} ${(job.skills || []).join(' ')} ${job.location}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (department !== 'All' && job.department_name !== department) return false;
      if (experience !== 'All' && job.experience_level !== experience) return false;
      if (employmentType !== 'All' && job.employment_type !== employmentType) return false;
      if (location !== 'All' && job.location !== location) return false;
      if (workMode !== 'All' && job.work_mode !== workMode) return false;
      return true;
    });

    if (sortBy === 'newest') {
      result = [...result].sort((a, b) => (b.posted_date || '').localeCompare(a.posted_date || ''));
    } else if (sortBy === 'title') {
      result = [...result].sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'deadline') {
      result = [...result].sort((a, b) => (a.deadline || '9999').localeCompare(b.deadline || '9999'));
    }
    return result;
  }, [jobs, query, department, experience, employmentType, location, workMode, sortBy]);

  // Keep selectedJob synced with filtered results
  const selectedJob = useMemo(() => {
    if (!filteredJobs.length) return null;
    return filteredJobs.find((j) => j.id === selectedJobId) || filteredJobs[0];
  }, [filteredJobs, selectedJobId]);

  const toggleSave = (id) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const activeFilters = [
    query.trim() && { key: 'q', label: `"${query.trim()}"`, clear: () => setQuery('') },
    department !== 'All' && { key: 'dept', label: department, clear: () => setDepartment('All') },
    experience !== 'All' && { key: 'exp', label: experience, clear: () => setExperience('All') },
    employmentType !== 'All' && { key: 'type', label: employmentType, clear: () => setEmploymentType('All') },
    workMode !== 'All' && { key: 'mode', label: workMode, clear: () => setWorkMode('All') },
    location !== 'All' && { key: 'loc', label: location, clear: () => setLocation('All') },
  ].filter(Boolean);

  const clearFilters = () => {
    setQuery('');
    setDepartment('All');
    setExperience('All');
    setEmploymentType('All');
    setLocation('All');
    setWorkMode('All');
    setSortBy('newest');
    setSearchParams({});
  };

  return (
    <div className="bg-surface min-h-[90vh]">
      {/* 1. Editorial Header & Live Command Bar */}
      <section className="bg-canvas border-b border-border-hairline pt-10 pb-6 sm:pt-12">
        <div className="w-full mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-forest mb-2">
                <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                <span>GrowthNest Careers</span>
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight mb-1.5">
                Explore open roles
              </h1>
              <p className="text-sm text-ink-secondary max-w-xl">
                Direct hiring across engineering, design, QA, data, and internships.
              </p>
            </div>

            <div className="flex items-center gap-4 text-xs text-ink-muted shrink-0">
              <span className="inline-flex items-center gap-2">
                <span
                  className={`w-2 h-2 rounded-full ${
                    dataSource === 'api' ? 'bg-brand-forest' : 'bg-brand-saffron'
                  }`}
                />
                {dataSource === 'api' && 'Live · Flask / MySQL'}
                {dataSource === 'demo' && 'Phase 1 Demo Dataset'}
                {dataSource === 'loading' && 'Syncing…'}
              </span>

              {/* Desktop View Toggle: Split vs Grid */}
              <div
                className="hidden lg:flex items-center p-1 rounded-xl bg-surface border border-border-hairline"
                role="group"
                aria-label="Layout view"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('split')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    viewMode === 'split'
                      ? 'bg-canvas text-ink shadow-xs'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  <Columns2 className="w-3.5 h-3.5" />
                  <span>Split</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-canvas text-ink shadow-xs'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>Grid</span>
                </button>
              </div>
            </div>
          </div>

          {/* Search + Filter Toggle + Sort Toolbar */}
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-ink-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title, skill (React, Flask, MySQL), or city..."
                aria-label="Search jobs"
                className="w-full pl-11 pr-10 py-3 text-sm bg-surface/60 border border-border-strong rounded-xl text-ink placeholder:text-ink-muted focus:bg-canvas focus:border-brand-forest focus:outline-none transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-ink-muted hover:text-ink cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <Button
                variant="secondary"
                onClick={() => setShowFiltersMobile((v) => !v)}
                className="py-3"
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span>
                  Filters{activeFilters.length > 0 ? ` (${activeFilters.length})` : ''}
                </span>
              </Button>

              <div className="relative">
                <ArrowUpDown
                  className="w-3.5 h-3.5 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <select
                  aria-label="Sort jobs"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="pl-9 pr-4 py-3 text-sm bg-canvas border border-border-strong rounded-xl text-ink font-medium focus:border-brand-forest focus:outline-none cursor-pointer"
                >
                  <option value="newest">Newest first</option>
                  <option value="deadline">Earliest deadline</option>
                  <option value="title">Title (A–Z)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Expandable Filter Drawer */}
          {showFiltersMobile && (
            <div className="mt-4 p-5 rounded-2xl bg-surface/70 border border-border-hairline grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              <SelectField
                id="filter-experience"
                label="Experience level"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                options={['All', 'Fresher', 'Experienced', 'Intern']}
              />
              <SelectField
                id="filter-type"
                label="Employment type"
                value={employmentType}
                onChange={(e) => setEmploymentType(e.target.value)}
                options={['All', 'Full-Time', 'Internship']}
              />
              <SelectField
                id="filter-mode"
                label="Work mode"
                value={workMode}
                onChange={(e) => setWorkMode(e.target.value)}
                options={['All', 'Hybrid', 'Remote', 'On-Site']}
              />
              <SelectField
                id="filter-location"
                label="Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                options={locations}
              />
            </div>
          )}

          {/* Department Pill Bar with Live Role Counts */}
          {departments.length > 0 && (
            <div className="mt-5 flex items-center gap-2 overflow-x-auto pb-1">
              {['All', ...departments.map((d) => d.name)].map((deptName) => {
                const isActive = department === deptName;
                const count = departmentCounts[deptName] || 0;
                return (
                  <button
                    key={deptName}
                    type="button"
                    onClick={() => setDepartment(deptName)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-brand-forest text-white border-brand-forest'
                        : 'bg-canvas text-ink-secondary border-border-hairline hover:border-brand-forest/40 hover:text-ink'
                    }`}
                  >
                    <span>{deptName === 'All' ? 'All teams' : deptName}</span>
                    <span
                      className={`font-mono text-[10px] tabular-nums ${
                        isActive ? 'text-brand-saffron' : 'text-ink-muted'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 2. Main Results Workspace */}
      <section className="w-full mx-auto px-5 sm:px-8 py-8">
        {/* Status & Active Filter Tags */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <p className="text-sm text-ink-secondary tabular-nums">
            Showing <strong className="text-ink font-semibold">{filteredJobs.length}</strong>{' '}
            {filteredJobs.length === 1 ? 'role' : 'roles'}
          </p>

          {activeFilters.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {activeFilters.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  onClick={f.clear}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-canvas border border-border-hairline text-xs font-medium text-ink-secondary hover:border-brand-forest/40 cursor-pointer"
                >
                  <span>{f.label}</span>
                  <X className="w-3 h-3 text-ink-muted" />
                </button>
              ))}
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1 text-xs font-semibold text-brand-forest hover:underline ml-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Clear all</span>
              </button>
            </div>
          )}
        </div>

        {/* Loading / Error / Empty States */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <JobCardSkeleton />
            <JobCardSkeleton />
            <JobCardSkeleton />
            <JobCardSkeleton />
          </div>
        ) : error ? (
          <EmptyState
            title="Unable to load job listings"
            description={error}
            actionLabel="Try again"
            onAction={() => window.location.reload()}
          />
        ) : filteredJobs.length === 0 ? (
          <EmptyState
            title="No roles match these filters"
            description="Try adjusting your search keywords, location, or experience filter to view available openings."
            actionLabel="Clear all filters"
            onAction={clearFilters}
          />
        ) : viewMode === 'grid' ? (
          /* Classic 2-Column Card Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {filteredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        ) : (
          /* Next-Level Split-Pane Master-Detail Workspace */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* LEFT: Scrollable Role List */}
            <div className="lg:col-span-5 space-y-3" role="listbox" aria-label="Open roles">
              {filteredJobs.map((job) => {
                const isSelected = selectedJob?.id === job.id;
                const isSaved = savedIds.has(job.id);
                return (
                  <button
                    key={job.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => setSelectedJobId(job.id)}
                    className={`w-full text-left p-5 rounded-2xl border transition-all duration-200 cursor-pointer relative ${
                      isSelected
                        ? 'bg-canvas border-brand-forest shadow-sm'
                        : 'bg-canvas/80 border-border-hairline hover:bg-canvas hover:border-border-strong'
                    }`}
                  >
                    {/* Active indicator line */}
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-4 left-0 w-1 rounded-r-full bg-brand-forest"
                      />
                    )}

                    <div className="flex items-start justify-between gap-3 mb-1.5">
                      <p className="text-[11px] font-semibold text-brand-forest tracking-wide">
                        {[job.department_name, job.employment_type].filter(Boolean).join(' · ')}
                      </p>
                      {isSaved && (
                        <Bookmark className="w-3.5 h-3.5 text-brand-forest fill-current shrink-0" />
                      )}
                    </div>

                    <h3 className="font-display text-base font-bold text-ink leading-snug mb-1.5">
                      {job.title}
                    </h3>

                    <p className="text-xs text-ink-muted mb-3">
                      {[job.location, job.work_mode, job.experience_level]
                        .filter(Boolean)
                        .join('  ·  ')}
                    </p>

                    <div className="flex items-center justify-between text-[11px] text-ink-muted pt-2.5 border-t border-border-hairline/70">
                      <span className="tabular-nums">
                        {job.posted_date ? `Posted ${job.posted_date}` : 'Open now'}
                      </span>
                      <span
                        className={`font-semibold transition-colors ${
                          isSelected ? 'text-brand-forest' : 'text-ink-secondary'
                        }`}
                      >
                        {isSelected ? 'Viewing →' : 'Preview'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* RIGHT: Sticky Role Inspector Panel */}
            {selectedJob && (
              <aside className="hidden lg:flex lg:col-span-7 sticky top-24 flex-col bg-canvas gn-hairline rounded-3xl p-8 shadow-sm min-h-[540px]">
                {/* Header */}
                <div className="flex items-start justify-between gap-4 pb-6 border-b border-border-hairline">
                  <div>
                    <p className="text-xs font-semibold text-brand-forest mb-2">
                      {[selectedJob.department_name, selectedJob.employment_type]
                        .filter(Boolean)
                        .join('  ·  ')}
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink tracking-tight leading-tight mb-4">
                      {selectedJob.title}
                    </h2>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink-secondary">
                      {selectedJob.location && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-ink-muted" />
                          {selectedJob.location}
                        </span>
                      )}
                      {selectedJob.work_mode && (
                        <span className="inline-flex items-center gap-1.5">
                          <Monitor className="w-3.5 h-3.5 text-ink-muted" />
                          {selectedJob.work_mode}
                        </span>
                      )}
                      {selectedJob.experience_level && (
                        <span className="inline-flex items-center gap-1.5">
                          <Briefcase className="w-3.5 h-3.5 text-ink-muted" />
                          {selectedJob.experience_level}
                        </span>
                      )}
                      {selectedJob.posted_date && (
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-ink-muted" />
                          Posted {selectedJob.posted_date}
                        </span>
                      )}
                      {selectedJob.deadline && (
                        <span className="inline-flex items-center gap-1.5 text-brand-ochre-dark font-medium">
                          <Calendar className="w-3.5 h-3.5" />
                          Apply by {selectedJob.deadline}
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleSave(selectedJob.id)}
                    aria-label={
                      savedIds.has(selectedJob.id) ? 'Remove from saved' : 'Save role'
                    }
                    className={`w-10 h-10 rounded-full border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                      savedIds.has(selectedJob.id)
                        ? 'bg-brand-forest text-white border-brand-forest'
                        : 'bg-surface text-ink-secondary border-border-hairline hover:border-brand-forest/40 hover:text-brand-forest'
                    }`}
                  >
                    <Bookmark
                      className={`w-4 h-4 ${
                        savedIds.has(selectedJob.id) ? 'fill-current' : ''
                      }`}
                    />
                  </button>
                </div>

                {/* Role Summary */}
                <div className="py-6 border-b border-border-hairline">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2.5">
                    About this role
                  </h3>
                  <p className="text-sm sm:text-[15px] text-ink-secondary leading-relaxed">
                    {selectedJob.summary || selectedJob.description}
                  </p>
                </div>

                {/* Skills */}
                {Array.isArray(selectedJob.skills) && selectedJob.skills.length > 0 && (
                  <div className="py-6 border-b border-border-hairline">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-3">
                      Key skills & stack
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedJob.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 rounded-full bg-surface text-xs font-medium text-ink-secondary border border-border-hairline"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Hiring Expectations */}
                <div className="py-6 flex-1">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-3">
                    Direct hiring process
                  </h3>
                  <ul className="space-y-2 text-sm text-ink-secondary">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-brand-forest shrink-0 mt-0.5" />
                      <span>Manual review directly by the GrowthNest hiring team</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-brand-forest shrink-0 mt-0.5" />
                      <span>Direct interviews and clear status updates inside your portal</span>
                    </li>
                  </ul>
                </div>

                {/* Sticky Action Footer */}
                <div className="pt-5 border-t border-border-hairline flex items-center justify-between gap-4">
                  {/* <Link
                    to={`/jobs/${selectedJob.id}`}
                    className="text-sm font-semibold text-ink-secondary hover:text-brand-forest transition-colors"
                  >
                    Open full job page
                  </Link> */}
                  <Link to={`/candidate/jobs/${selectedJob.id}`}>
                    <Button size="lg">
                      <span>Apply for this role</span>
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </aside>
            )}
          </div>
        )}
      </section>
    </div>
  );
}

export default ExploreJobsPage;