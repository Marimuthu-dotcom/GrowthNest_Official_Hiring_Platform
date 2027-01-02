import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  Briefcase,
  Check,
  Clock,
  FileText,
  GraduationCap,
  Mail,
  Search,
  Sparkles,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import Button from '../../components/common/Button';
import DemoNotice from '../../components/feedback/DemoNotice';
import { demoHrCandidates } from '../../data/mock/hrAdminData';
import { useApp } from '../../context/AppContext';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

const STATUS_TABS = [
  'All',
  'Under Review',
  'Shortlisted',
  'Interview Scheduled',
  'Selected',
  'Rejected',
];

function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');
}

export function HrCandidatesPage() {
  const { notify } = useApp();
  const [candidates, setCandidates] = useState(demoHrCandidates);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedIds, setSelectedIds] = useState([]);
  const [activeId, setActiveId] = useState(demoHrCandidates[0]?.id ?? null);
  const [draftNotes, setDraftNotes] = useState(() => {
    const initial = {};
    demoHrCandidates.forEach((c) => {
      initial[c.id] = c.notes || '';
    });
    return initial;
  });

  // Live counts per status tab
  const statusCounts = useMemo(() => {
    const counts = { All: candidates.length };
    STATUS_TABS.slice(1).forEach((st) => {
      counts[st] = 0;
    });
    candidates.forEach((c) => {
      if (counts[c.status] !== undefined) counts[c.status] += 1;
    });
    return counts;
  }, [candidates]);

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

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return candidates.filter((c) => {
      if (
        q &&
        !`${c.name} ${c.email} ${c.appliedJob} ${(c.skills || []).join(' ')}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      if (statusFilter !== 'All' && c.status !== statusFilter) return false;
      return true;
    });
  }, [candidates, search, statusFilter]);

  const activeCandidate = useMemo(
    () => filtered.find((c) => c.id === activeId) || filtered[0] || null,
    [filtered, activeId]
  );

  const toggleRow = (e, id) => {
    e.stopPropagation();
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const applyBulkAction = (newStatus) => {
    setCandidates((prev) =>
      prev.map((c) => (selectedIds.includes(c.id) ? { ...c, status: newStatus } : c))
    );
    notify(
      `Updated ${selectedIds.length} candidate(s) to "${newStatus}" in local preview state only.`,
      'info'
    );
    setSelectedIds([]);
  };

  const updateSingleStatus = (id, status) => {
    setCandidates((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)));
    notify(`Status updated to "${status}" locally (Phase 1 preview).`, 'info');
  };

  const handleSaveNote = (id) => {
    const note = draftNotes[id] ?? '';
    setCandidates((prev) =>
      prev.map((c) => (c.id === id ? { ...c, notes: note } : c))
    );
    notify('Internal HR note saved in local browser state (demo).', 'info');
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-12">
      {/* LIGHT MINIMAL STUDIO HEADER */}
      <section className="rounded-3xl bg-canvas border border-border-hairline/80 p-6 sm:p-8 shadow-[0_2px_10px_rgba(12,53,32,0.03)]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="space-y-2.5">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-brand-forest/8 text-brand-forest border border-brand-forest/10">
                <Sparkles className="w-3 h-3" />
                Manual Screening Studio
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink leading-tight">
                Candidate management
              </h1>
              <p className="text-sm text-ink-secondary leading-relaxed">
                Review resumes manually, capture interview feedback, and move applicants through
                your hiring stages.
              </p>
            </div>

            {/* Frosted Pill-Dock Metrics below Candidate management */}
            <div className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-2xl bg-surface/80 border border-border-hairline/80 shadow-[inset_0_1px_2px_rgba(0,0,0,0.02)]">
              <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl">
                <span className="w-8 h-8 rounded-lg bg-brand-forest text-white flex items-center justify-center shrink-0 shadow-xs">
                  <UserCheck className="w-4 h-4" />
                </span>
                <div className="leading-tight">
                  <p className="text-[10px] uppercase tracking-widest text-brand-forest font-semibold">
                    Shortlisted
                  </p>
                  <p className="text-xl font-bold font-mono tabular-nums text-brand-forest mt-0.5">
                    {statusCounts.Shortlisted || 0}
                  </p>
                </div>
              </div>

              <div className="w-px h-9 bg-border-hairline/80 mx-1 hidden sm:block" aria-hidden="true" />

              <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl">
                <span className="w-8 h-8 rounded-lg bg-brand-forest text-white border border-border-hairline flex items-center justify-center shrink-0">
                  <Users className="w-4 h-4" />
                </span>
                <div className="leading-tight">
                  <p className="text-[10px] uppercase tracking-widest text-ink-muted font-semibold">
                    Total
                  </p>
                  <p className="text-xl font-bold font-mono tabular-nums text-ink mt-0.5">
                    {statusCounts.All}
                  </p>
                </div>
              </div>

              <div className="w-px h-9 bg-border-hairline/80 mx-1 hidden sm:block" aria-hidden="true" />

              <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl">
                <span className="w-8 h-8 rounded-lg bg-brand-forest text-white border border-border-hairline flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </span>
                <div className="leading-tight">
                  <p className="text-[10px] uppercase tracking-widest text-ink-muted font-semibold">
                    Under Review
                  </p>
                  <p className="text-xl font-bold font-mono tabular-nums text-ink mt-0.5">
                    {statusCounts['Under Review'] || 0}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* .lottie animation */}
          <div className="w-full lg:w-64 h-40 sm:h-44 shrink-0 flex items-center justify-center mr-5 rounded-2xl">
            <DotLottieReact
              src="/assets/animations/Hiring.lottie"
              loop
              autoplay
              className="w-full h-full object-contain scale-125"
            />
          </div>
        </div>
      </section>

      <DemoNotice message="Demonstration candidate records only. Bulk updates and status changes remain strictly inside browser memory in Phase 1." />

      {/* UNIFIED FILTER BAR: Sliding Status Pills + Live Search */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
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
              const active = statusFilter === tab;
              return (
                <button
                  key={tab}
                  ref={(el) => {
                    tabRefs.current[tab] = el;
                  }}
                  type="button"
                  onClick={() => setStatusFilter(tab)}
                  className={`relative z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                    active ? 'text-white' : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  <span>{tab}</span>
                  <span
                    className={`font-mono text-[10px] tabular-nums px-1.5 py-0.5 rounded-full transition-colors duration-200 ${
                      active ? 'bg-white/20 text-white' : 'bg-canvas text-ink-muted'
                    }`}
                  >
                    {statusCounts[tab] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-3.5 h-3.5 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, role, or skill..."
              className="w-full pl-9 pr-8 py-2 text-xs bg-canvas border border-border-hairline rounded-full focus:border-brand-forest focus:outline-none transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Bulk Action Toolbar (Slides in when rows are checked) */}
        {selectedIds.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-brand-forest/8 border border-brand-forest/20 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-brand-forest text-white font-mono text-[10px] font-bold flex items-center justify-center tabular-nums">
                {selectedIds.length}
              </span>
              <span className="font-semibold text-ink">
                candidate{selectedIds.length > 1 ? 's' : ''} selected
              </span>
              <button
                type="button"
                onClick={() => setSelectedIds([])}
                className="text-ink-muted hover:text-ink underline ml-1 cursor-pointer"
              >
                Clear
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                size="sm"
                className="!rounded-full px-3.5 py-1 text-xs"
                onClick={() => applyBulkAction('Shortlisted')}
              >
                <Check className="w-3.5 h-3.5" />
                <span>Shortlist Selected</span>
              </Button>
              <Button
                size="sm"
                variant="secondary"
                className="!rounded-full px-3.5 py-1 text-xs"
                onClick={() => applyBulkAction('Interview Scheduled')}
              >
                Mark Interview
              </Button>
              <Button
                size="sm"
                variant="secondary"
                className="!rounded-full px-3.5 py-1 text-xs"
                onClick={() => applyBulkAction('Rejected')}
              >
                Reject
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* ASYMMETRIC MASTER-DETAIL TRIAGE WORKSPACE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT 7 COLUMNS: Candidate Queue Cards */}
        <div className="lg:col-span-7 space-y-3">
          {filtered.length === 0 ? (
            <div className="bg-canvas rounded-3xl border border-border-hairline/80 p-12 text-center space-y-2">
              <p className="text-sm font-semibold text-ink">
                No candidates match your current filter
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setStatusFilter('All');
                }}
                className="text-xs font-semibold text-brand-forest hover:underline cursor-pointer"
              >
                Reset all filters
              </button>
            </div>
          ) : (
            filtered.map((cand) => {
              const isSelected = activeCandidate?.id === cand.id;
              const isChecked = selectedIds.includes(cand.id);

              return (
                <article
                  key={cand.id}
                  onClick={() => setActiveId(cand.id)}
                  className={`group rounded-2xl border p-4 sm:p-5 transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-canvas border-brand-forest border-l-4 shadow-[0_8px_26px_rgba(12,53,32,0.08)]'
                      : 'bg-canvas border-border-hairline/80 hover:border-brand-forest/35 hover:shadow-[0_4px_14px_rgba(12,53,32,0.04)]'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    {/* Checkbox */}
                    <input
                      type="checkbox"
                      aria-label={`Select ${cand.name}`}
                      checked={isChecked}
                      onClick={(e) => e.stopPropagation()}
                      onChange={(e) => toggleRow(e, cand.id)}
                      className="mt-1.5 w-4 h-4 accent-brand-forest rounded shrink-0 cursor-pointer"
                    />

                    {/* Avatar */}
                    <span className="w-10 h-10 rounded-full bg-brand-forest/10 text-brand-forest font-bold text-xs flex items-center justify-center shrink-0">
                      {getInitials(cand.name)}
                    </span>

                    {/* Main Details */}
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="text-sm font-bold text-ink group-hover:text-brand-forest transition-colors truncate">
                            {cand.name}
                          </h3>
                          <p className="text-xs text-ink-muted truncate">{cand.email}</p>
                        </div>

                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-brand-forest/8 text-brand-forest border border-brand-forest/15 shrink-0">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-forest" />
                          {cand.status}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-secondary pt-0.5">
                        <span className="font-medium text-ink">{cand.appliedJob}</span>
                        <span aria-hidden="true" className="text-border-hairline">•</span>
                        <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                          {cand.experience}
                        </span>
                        {cand.interviewStatus && (
                          <>
                            <span aria-hidden="true" className="text-border-hairline">•</span>
                            <span className="text-[11px] text-ink-muted">
                              {cand.interviewStatus}
                            </span>
                          </>
                        )}
                      </div>

                      {/* Skill Chips */}
                      {cand.skills?.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {cand.skills.slice(0, 4).map((skill) => (
                            <span
                              key={skill}
                              className="px-2 py-0.5 rounded-md bg-surface border border-border-hairline/60 text-[10px] font-medium text-ink-secondary"
                            >
                              {skill}
                            </span>
                          ))}
                          {cand.skills.length > 4 && (
                            <span className="px-2 py-0.5 text-[10px] font-mono text-ink-muted">
                              +{cand.skills.length - 4}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>

        {/* RIGHT 5 COLUMNS: Sticky Manual Review Dossier */}
        <aside className="lg:col-span-5 lg:sticky lg:top-8">
          {activeCandidate ? (
            <div className="bg-canvas rounded-3xl border border-border-hairline/80 shadow-[0_6px_24px_rgba(12,53,32,0.05)] overflow-hidden">
              {/* Dossier Header */}
              <div className="px-6 py-4 border-b border-border-hairline/70 bg-gradient-to-r from-brand-forest/[0.04] to-surface/40 flex items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-brand-forest">
                    Candidate Dossier
                  </span>
                  <p className="text-[11px] font-mono text-ink-muted mt-0.5">
                    {activeCandidate.reference || `REF-${activeCandidate.id}`}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-canvas border border-brand-forest/20 text-brand-forest shadow-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-forest" />
                  {activeCandidate.status}
                </span>
              </div>

              <div className="p-6 space-y-5">
                {/* Identity */}
                <div className="flex items-center gap-4">
                  <span className="w-12 h-12 rounded-2xl bg-brand-forest text-white font-bold text-sm flex items-center justify-center shrink-0 shadow-xs">
                    {getInitials(activeCandidate.name)}
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-lg font-bold text-ink truncate">
                      {activeCandidate.name}
                    </h2>
                    <p className="text-xs text-ink-secondary inline-flex items-center gap-1.5 truncate mt-0.5">
                      <Mail className="w-3.5 h-3.5 text-brand-forest shrink-0" />
                      {activeCandidate.email}
                    </p>
                  </div>
                </div>

                {/* Spec Grid */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-2xl bg-surface/60 border border-border-hairline/70 space-y-1">
                    <span className="text-[10px] uppercase tracking-wider text-ink-muted font-semibold inline-flex items-center gap-1">
                      <Briefcase className="w-3 h-3 text-brand-forest" /> Role
                    </span>
                    <p className="text-xs font-semibold text-ink">
                      {activeCandidate.appliedJob}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-surface/60 border border-border-hairline/70 space-y-1">
                    <span className="text-[10px] uppercase tracking-wider text-ink-muted font-semibold inline-flex items-center gap-1">
                      <GraduationCap className="w-3 h-3 text-brand-forest" /> Education
                    </span>
                    <p className="text-xs font-semibold text-ink">
                      {activeCandidate.education}
                    </p>
                  </div>
                </div>

                {/* Skills */}
                {activeCandidate.skills?.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                      Core Skills
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {activeCandidate.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 rounded-lg bg-surface border border-border-hairline/70 text-xs font-medium text-ink"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Resume Preview Card */}
                <div className="flex items-start gap-3 p-4 rounded-2xl bg-brand-forest/[0.03] border border-brand-forest/15">
                  <div className="w-9 h-9 rounded-xl bg-brand-forest/10 text-brand-forest flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5 text-xs">
                    <p className="font-semibold text-ink">Resume document (preview)</p>
                    <p className="text-ink-secondary leading-relaxed">
                      Confidential resumes will be served via private AWS S3 signed URLs in
                      Phase 2.
                    </p>
                  </div>
                </div>

                {/* Internal Review Note */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="hr-dossier-note"
                      className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted"
                    >
                      Internal review note
                    </label>
                    <button
                      type="button"
                      onClick={() => handleSaveNote(activeCandidate.id)}
                      className="text-[11px] font-semibold text-brand-forest hover:underline cursor-pointer"
                    >
                      Save note
                    </button>
                  </div>
                  <textarea
                    id="hr-dossier-note"
                    rows={3}
                    value={draftNotes[activeCandidate.id] ?? ''}
                    onChange={(e) =>
                      setDraftNotes((prev) => ({
                        ...prev,
                        [activeCandidate.id]: e.target.value,
                      }))
                    }
                    placeholder="Add manual screening notes or interview feedback..."
                    className="w-full p-3 text-xs bg-surface/80 border border-border-hairline rounded-xl focus:border-brand-forest focus:bg-canvas focus:outline-none transition-colors"
                  />
                </div>

                {/* One-Click Decision Actions */}
                <div className="pt-4 border-t border-border-hairline/70 flex flex-wrap items-center gap-2">
                  <Button
                    size="sm"
                    className="flex-1 !rounded-full justify-center"
                    onClick={() => updateSingleStatus(activeCandidate.id, 'Shortlisted')}
                  >
                    <UserCheck className="w-3.5 h-3.5" />
                    <span>Shortlist</span>
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    className="flex-1 !rounded-full justify-center"
                    onClick={() =>
                      updateSingleStatus(activeCandidate.id, 'Interview Scheduled')
                    }
                  >
                    Interview
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    className="!rounded-full px-4"
                    onClick={() => updateSingleStatus(activeCandidate.id, 'Rejected')}
                  >
                    Reject
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-canvas rounded-3xl border border-dashed border-border-hairline p-10 text-center text-xs text-ink-muted">
              Select a candidate card on the left to inspect their dossier.
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

export default HrCandidatesPage;