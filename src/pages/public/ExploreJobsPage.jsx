import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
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
  const [expandedJobId, setExpandedJobId] = useState(null);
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
        setJobs(jobRes.items || []);
        setDepartments(deptRes.items || []);
        setDataSource(jobRes.source);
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

  const activeFiltersCount = [
    query.trim(),
    department !== 'All',
    experience !== 'All',
    employmentType !== 'All',
    location !== 'All',
    workMode !== 'All',
  ].filter(Boolean).length;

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
    <div className="bg-surface min-h-[80vh]">
      {/* Header Band */}
      <section className="bg-canvas border-b border-border-hairline py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-ink mb-2">
                Explore open roles
              </h1>
              <p className="text-sm sm:text-[15px] text-ink-secondary max-w-2xl">
                Search and filter exclusively GrowthNest opportunities across engineering, design, QA, data, and internships.
              </p>
            </div>
            <div className="text-xs text-ink-muted shrink-0">
              {dataSource === 'api' && 'Live data from Flask / MySQL API'}
              {dataSource === 'demo' && 'Showing Phase 1 demonstration dataset'}
            </div>
          </div>

          {/* Search & Sort Toolbar */}
          <div className="mt-8 flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by job title, skill, department, or location..."
                aria-label="Search jobs"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-canvas border border-border-strong rounded-lg focus:border-brand-forest focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2.5">
              <Button
                variant="secondary"
                onClick={() => setShowFiltersMobile((v) => !v)}
                className="lg:hidden"
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span>Filters{activeFiltersCount > 0 ? ` (${activeFiltersCount})` : ''}</span>
              </Button>
              <select
                aria-label="Sort jobs"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3.5 py-2.5 text-sm bg-canvas border border-border-strong rounded-lg text-ink focus:border-brand-forest focus:outline-none cursor-pointer"
              >
                <option value="newest">Sort: Newest first</option>
                <option value="deadline">Sort: Earliest deadline</option>
                <option value="title">Sort: Title (A–Z)</option>
              </select>
            </div>
          </div>

          {/* Desktop Inline Filters */}
          <div className={`mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 ${showFiltersMobile ? 'grid' : 'hidden lg:grid'}`}>
            <SelectField
              id="filter-department"
              label="Department"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              options={['All', ...departments.map((d) => d.name)]}
            />
            <SelectField
              id="filter-experience"
              label="Experience"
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
        </div>
      </section>

      {/* Listings Grid */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-10">
        <div className="flex items-center justify-between gap-4 mb-6">
          <p className="text-sm text-ink-secondary tabular-nums">
            Showing <strong className="text-ink font-semibold">{filteredJobs.length}</strong>{' '}
            {filteredJobs.length === 1 ? 'role' : 'roles'}
          </p>
          {activeFiltersCount > 0 && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-forest hover:underline cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>Clear filters</span>
            </button>
          )}
        </div>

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
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {filteredJobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                showExpand
                expanded={expandedJobId === job.id}
                onToggleExpand={() =>
                  setExpandedJobId((prev) => (prev === job.id ? null : job.id))
                }
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default ExploreJobsPage;
