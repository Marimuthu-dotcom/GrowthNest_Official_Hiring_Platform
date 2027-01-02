import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  Briefcase,
  Calendar,
  CalendarClock,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  Plus,
  Search,
  Sparkles,
  User,
  Video,
  X,
} from 'lucide-react';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import DemoNotice from '../../components/feedback/DemoNotice';
import { InputField, SelectField } from '../../components/forms/FormField';
import { demoInterviews, demoHrCandidates } from '../../data/mock/hrAdminData';
import { useApp } from '../../context/AppContext';

const STATUS_TABS = ['All', 'Scheduled', 'Completed', 'Cancelled'];
const OUTCOME_OPTIONS = ['Scheduled', 'Completed', 'Cancelled'];

function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');
}

function ModeIcon({ mode = '', className = 'w-3.5 h-3.5' }) {
  const m = mode.toLowerCase();
  if (m.includes('video')) return <Video className={className} />;
  if (m.includes('phone')) return <Phone className={className} />;
  return <MapPin className={className} />;
}

export function HrInterviewsPage() {
  const { notify } = useApp();
  const [interviews, setInterviews] = useState(demoInterviews);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [activeId, setActiveId] = useState(demoInterviews[0]?.id ?? null);
  const [modalOpen, setModalOpen] = useState(false);
  const [feedbackNotes, setFeedbackNotes] = useState({});
  const [form, setForm] = useState({
    candidateName: demoHrCandidates[1]?.name || demoHrCandidates[0]?.name || '',
    jobTitle: demoHrCandidates[1]?.appliedJob || demoHrCandidates[0]?.appliedJob || '',
    interviewer: 'Engineering Panel',
    date: '2027-01-12',
    time: '11:30 AM IST',
    mode: 'Video Call',
  });

  // Live counts per status
  const statusCounts = useMemo(() => {
    const counts = { All: interviews.length, Scheduled: 0, Completed: 0, Cancelled: 0 };
    interviews.forEach((item) => {
      if (counts[item.status] !== undefined) counts[item.status] += 1;
    });
    return counts;
  }, [interviews]);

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
    const q = query.trim().toLowerCase();
    return interviews.filter((item) => {
      if (
        q &&
        !`${item.candidateName} ${item.jobTitle} ${item.interviewer} ${item.mode}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      if (statusFilter !== 'All' && item.status !== statusFilter) return false;
      return true;
    });
  }, [interviews, query, statusFilter]);

  const activeInterview = useMemo(
    () => filtered.find((i) => i.id === activeId) || filtered[0] || null,
    [filtered, activeId]
  );

  const activeOutcomeIndex = activeInterview
    ? Math.max(0, OUTCOME_OPTIONS.indexOf(activeInterview.status))
    : 0;

  const handleSchedule = (e) => {
    e.preventDefault();
    const newId = `int-${Date.now()}`;
    setInterviews((prev) => [
      { id: newId, ...form, status: 'Scheduled' },
      ...prev,
    ]);
    setActiveId(newId);
    setModalOpen(false);
    notify(
      'Interview added to local Phase 1 preview schedule (no email invite sent).',
      'info'
    );
  };

  const handleStatusChange = (id, nextStatus) => {
    setInterviews((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: nextStatus } : item))
    );
    notify(`Interview marked as "${nextStatus}" in local preview.`, 'info');
  };

  const handleSaveFeedback = () => {
    notify('Panel feedback saved in local browser state (demo).', 'info');
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-12">
      {/* LIGHT MINIMAL STUDIO HEADER */}
      <section className="rounded-3xl bg-canvas border border-border-hairline/80 p-6 sm:p-8 shadow-[0_2px_10px_rgba(12,53,32,0.03)]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-xl">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-brand-forest/8 text-brand-forest border border-brand-forest/10">
              <Sparkles className="w-3 h-3" />
              Interview Studio
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink leading-tight">
              Interview management
            </h1>
            <p className="text-sm text-ink-secondary leading-relaxed">
              Coordinate panel conversations, manage time slots, and capture hiring outcomes.
            </p>
          </div>

          {/* Right-side Metrics (same position, upgraded appearance) + CTA */}
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <div className="flex items-center gap-1 p-1.5 rounded-2xl bg-surface/80 border border-border-hairline/80 shadow-[inset_0_1px_2px_rgba(0,0,0,0.02)]">
              <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl">
                <span className="w-8 h-8 rounded-lg bg-brand-forest text-white flex items-center justify-center shrink-0 shadow-xs">
                  <CalendarClock className="w-4 h-4" />
                </span>
                <div className="leading-tight">
                  <p className="text-[10px] uppercase tracking-widest text-brand-forest font-semibold">
                    Scheduled
                  </p>
                  <p className="text-xl font-bold font-mono tabular-nums text-brand-forest mt-0.5">
                    {statusCounts.Scheduled}
                  </p>
                </div>
              </div>

              <div className="w-px h-9 bg-border-hairline/80 mx-1" aria-hidden="true" />

              <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl">
                <span className="w-8 h-8 rounded-lg bg-brand-forest text-white border border-brand-forest/15 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </span>
                <div className="leading-tight">
                  <p className="text-[10px] uppercase tracking-widest text-ink-muted font-semibold">
                    Completed
                  </p>
                  <p className="text-xl font-bold font-mono tabular-nums text-ink mt-0.5">
                    {statusCounts.Completed}
                  </p>
                </div>
              </div>
            </div>

            <Button
              size="sm"
              onClick={() => setModalOpen(true)}
              className="!rounded-full px-5 py-2.5 shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Schedule Interview</span>
            </Button>
          </div>
        </div>
      </section>

      <DemoNotice message="Demo schedule only — Calendar invites and video links will be integrated in Phase 2." />

      {/* FILTER BAR: Sliding Pill Tabs + Search */}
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
                className={`relative z-10 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors duration-200 cursor-pointer ${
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
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search candidate, role, or panel..."
            className="w-full pl-9 pr-8 py-2 text-xs bg-canvas border border-border-hairline rounded-full focus:border-brand-forest focus:outline-none transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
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
      </div>

      {/* ASYMMETRIC MASTER-DETAIL SCHEDULE WORKSPACE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT 7 COLUMNS: Structured Agenda Slot Cards */}
        <div className="lg:col-span-7 space-y-3">
          {filtered.length === 0 ? (
            <div className="bg-canvas rounded-3xl border border-border-hairline/80 p-12 text-center space-y-2">
              <p className="text-sm font-semibold text-ink">
                No interviews match your current filter
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setStatusFilter('All');
                }}
                className="text-xs font-semibold text-brand-forest hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            filtered.map((item) => {
              const isSelected = activeInterview?.id === item.id;
              return (
                <article
                  key={item.id}
                  onClick={() => setActiveId(item.id)}
                  className={`group rounded-2xl border p-4 sm:p-5 transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-canvas border-brand-forest border-l-4 shadow-[0_8px_26px_rgba(12,53,32,0.08)]'
                      : 'bg-canvas border-border-hairline/80 hover:border-brand-forest/35 hover:shadow-[0_4px_14px_rgba(12,53,32,0.04)]'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    {/* Left: Date Badge + Candidate */}
                    <div className="flex items-start gap-4 min-w-0">
                      <div className="rounded-xl overflow-hidden border border-brand-forest/15 bg-brand-forest/[0.04] text-center shrink-0 min-w-[92px]">
                        <div className="bg-brand-forest text-white text-[10px] font-mono font-semibold py-1 px-2.5 tabular-nums">
                          {item.date}
                        </div>
                        <div className="text-[10px] font-medium text-brand-forest py-1.5 px-2 truncate">
                          {item.time}
                        </div>
                      </div>

                      <div className="min-w-0 space-y-1">
                        <h3 className="text-base font-bold text-ink group-hover:text-brand-forest transition-colors truncate">
                          {item.candidateName}
                        </h3>
                        <p className="text-xs font-medium text-brand-forest truncate">
                          {item.jobTitle}
                        </p>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-secondary pt-0.5">
                          <span className="inline-flex items-center gap-1">
                            <User className="w-3 h-3 text-ink-muted" />
                            {item.interviewer}
                          </span>
                          <span aria-hidden="true" className="text-border-hairline">•</span>
                          <span className="inline-flex items-center gap-1">
                            <ModeIcon mode={item.mode} className="w-3 h-3 text-brand-forest" />
                            {item.mode}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Right: Status Pill */}
                    <span
                      className={`self-start sm:self-center inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold border shrink-0 ${
                        item.status === 'Scheduled'
                          ? 'bg-brand-forest/8 text-brand-forest border-brand-forest/15'
                          : item.status === 'Completed'
                          ? 'bg-surface text-ink border-border-hairline'
                          : 'bg-surface-muted text-ink-muted border-border-hairline/70'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          item.status === 'Scheduled'
                            ? 'bg-brand-forest'
                            : item.status === 'Completed'
                            ? 'bg-ink-secondary'
                            : 'bg-ink-muted'
                        }`}
                      />
                      {item.status}
                    </span>
                  </div>
                </article>
              );
            })
          )}
        </div>

        {/* RIGHT 5 COLUMNS: Sticky Session Inspector */}
        <aside className="lg:col-span-5 lg:sticky lg:top-8">
          {activeInterview ? (
            <div className="bg-canvas rounded-3xl border border-border-hairline/80 shadow-[0_6px_24px_rgba(12,53,32,0.05)] overflow-hidden">
              <div className="px-6 py-4 border-b border-border-hairline/70 bg-gradient-to-r from-brand-forest/[0.04] to-surface/40 flex items-center justify-between gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-brand-forest">
                  Session Details
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-canvas border border-brand-forest/20 text-brand-forest shadow-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-forest" />
                  {activeInterview.status}
                </span>
              </div>

              <div className="p-6 space-y-5">
                {/* Candidate Identity */}
                <div className="flex items-center gap-4">
                  <span className="w-12 h-12 rounded-2xl bg-brand-forest text-white font-bold text-sm flex items-center justify-center shrink-0 shadow-xs">
                    {getInitials(activeInterview.candidateName)}
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-lg font-bold text-ink truncate">
                      {activeInterview.candidateName}
                    </h2>
                    <p className="text-xs text-ink-secondary inline-flex items-center gap-1.5 truncate mt-0.5">
                      <Briefcase className="w-3.5 h-3.5 text-brand-forest shrink-0" />
                      {activeInterview.jobTitle}
                    </p>
                  </div>
                </div>

                {/* Spec Grid */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-2xl bg-surface/60 border border-border-hairline/70 space-y-1">
                    <span className="text-[10px] uppercase tracking-wider text-ink-muted font-semibold inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-brand-forest" /> Date
                    </span>
                    <p className="text-xs font-semibold font-mono text-ink tabular-nums">
                      {activeInterview.date}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-surface/60 border border-border-hairline/70 space-y-1">
                    <span className="text-[10px] uppercase tracking-wider text-ink-muted font-semibold inline-flex items-center gap-1">
                      <Clock className="w-3 h-3 text-brand-forest" /> Time
                    </span>
                    <p className="text-xs font-semibold text-ink">
                      {activeInterview.time}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-surface/60 border border-border-hairline/70 space-y-1">
                    <span className="text-[10px] uppercase tracking-wider text-ink-muted font-semibold inline-flex items-center gap-1">
                      <User className="w-3 h-3 text-brand-forest" /> Interviewer
                    </span>
                    <p className="text-xs font-semibold text-ink">
                      {activeInterview.interviewer}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-surface/60 border border-border-hairline/70 space-y-1">
                    <span className="text-[10px] uppercase tracking-wider text-ink-muted font-semibold inline-flex items-center gap-1">
                      <ModeIcon mode={activeInterview.mode} className="w-3 h-3 text-brand-forest" />
                      Mode
                    </span>
                    <p className="text-xs font-semibold text-ink">
                      {activeInterview.mode}
                    </p>
                  </div>
                </div>

                {/* Interviewer Feedback Notes */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="int-feedback"
                      className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted"
                    >
                      Panel feedback (local preview)
                    </label>
                    <button
                      type="button"
                      onClick={handleSaveFeedback}
                      className="text-[11px] font-semibold text-brand-forest hover:underline cursor-pointer"
                    >
                      Save note
                    </button>
                  </div>
                  <textarea
                    id="int-feedback"
                    rows={3}
                    value={feedbackNotes[activeInterview.id] ?? ''}
                    onChange={(e) =>
                      setFeedbackNotes((prev) => ({
                        ...prev,
                        [activeInterview.id]: e.target.value,
                      }))
                    }
                    placeholder="Record technical observations or next-step recommendations..."
                    className="w-full p-3 text-xs bg-surface/80 border border-border-hairline rounded-xl focus:border-brand-forest focus:bg-canvas focus:outline-none transition-colors"
                  />
                </div>

                {/* Sliding Outcome Switcher */}
                <div className="pt-4 border-t border-border-hairline/70 space-y-2.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                    Update outcome
                  </p>
                  <div className="relative grid grid-cols-3 p-1 rounded-2xl bg-surface border border-border-hairline/70">
                    <span
                      aria-hidden="true"
                      style={{
                        transform: `translateX(${activeOutcomeIndex * 100}%)`,
                      }}
                      className="absolute top-1 bottom-1 left-1 w-[calc((100%-0.5rem)/3)] rounded-xl bg-brand-forest shadow-xs transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none"
                    />
                    {OUTCOME_OPTIONS.map((st) => {
                      const active = activeInterview.status === st;
                      return (
                        <button
                          key={st}
                          type="button"
                          onClick={() => handleStatusChange(activeInterview.id, st)}
                          className={`relative z-10 inline-flex items-center justify-center gap-1 py-2 rounded-xl text-xs font-semibold transition-colors duration-200 cursor-pointer ${
                            active ? 'text-white' : 'text-ink-secondary hover:text-ink'
                          }`}
                        >
                          {active && st === 'Completed' && (
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          )}
                          <span>{st}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-canvas rounded-3xl border border-dashed border-border-hairline p-10 text-center text-xs text-ink-muted">
              Select an interview slot on the left to view session details.
            </div>
          )}
        </aside>
      </div>

      {/* SCHEDULE MODAL */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Schedule interview (preview)"
      >
        <form onSubmit={handleSchedule} className="space-y-4">
          <SelectField
            id="int-cand"
            label="Candidate"
            value={form.candidateName}
            onChange={(e) => {
              const found = demoHrCandidates.find((c) => c.name === e.target.value);
              setForm({
                ...form,
                candidateName: e.target.value,
                jobTitle: found?.appliedJob || form.jobTitle,
              });
            }}
            options={demoHrCandidates.map((c) => c.name)}
          />
          <InputField
            id="int-interviewer"
            label="Interviewer / panel"
            value={form.interviewer}
            onChange={(e) => setForm({ ...form, interviewer: e.target.value })}
          />
          <div className="grid grid-cols-2 gap-3">
            <InputField
              id="int-date"
              label="Date"
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
            <InputField
              id="int-time"
              label="Time"
              value={form.time}
              onChange={(e) => setForm({ ...form, time: e.target.value })}
            />
          </div>
          <SelectField
            id="int-mode"
            label="Interview mode"
            value={form.mode}
            onChange={(e) => setForm({ ...form, mode: e.target.value })}
            options={['Video Call', 'On-Site (Bengaluru)', 'Phone Screen']}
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
              Add to Preview Schedule
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export default HrInterviewsPage;