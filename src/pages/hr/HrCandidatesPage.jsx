import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import StatusLabel from '../../components/common/StatusLabel';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import DemoNotice from '../../components/feedback/DemoNotice';
import { demoHrCandidates } from '../../data/mock/hrAdminData';
import { useApp } from '../../context/AppContext';

export function HrCandidatesPage() {
  const { notify } = useApp();
  const [candidates, setCandidates] = useState(demoHrCandidates);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedIds, setSelectedIds] = useState([]);
  const [activeCandidate, setActiveCandidate] = useState(null);
  const [internalNote, setInternalNote] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return candidates.filter((c) => {
      if (q && !`${c.name} ${c.email} ${c.appliedJob}`.toLowerCase().includes(q)) return false;
      if (statusFilter !== 'All' && c.status !== statusFilter) return false;
      return true;
    });
  }, [candidates, search, statusFilter]);

  const toggleRow = (id) => {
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
    setActiveCandidate((prev) => (prev && prev.id === id ? { ...prev, status } : prev));
    notify(`Status updated to "${status}" locally (Phase 1 preview).`, 'info');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink tracking-tight">Candidate management</h1>
        <p className="text-sm text-ink-secondary mt-1">
          Review applicants, inspect qualifications, and preview shortlist/rejection workflows.
        </p>
      </div>

      <DemoNotice message="Demonstration candidate records only. Bulk updates and status changes remain strictly inside browser memory in Phase 1." />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-col sm:flex-row gap-3 flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email, or applied role..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-canvas border border-border-strong rounded-lg focus:border-brand-forest focus:outline-none"
            />
          </div>
          <select
            aria-label="Filter candidate status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3.5 py-2 text-sm bg-canvas border border-border-strong rounded-lg text-ink cursor-pointer"
          >
            <option value="All">All statuses</option>
            <option value="Under Review">Under Review</option>
            <option value="Shortlisted">Shortlisted</option>
            <option value="Interview Scheduled">Interview Scheduled</option>
            <option value="Selected">Selected</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        {selectedIds.length > 0 && (
          <div className="flex items-center gap-2 text-xs">
            <span className="font-medium text-ink-muted tabular-nums">{selectedIds.length} selected</span>
            <Button size="sm" variant="secondary" onClick={() => applyBulkAction('Shortlisted')}>
              Shortlist
            </Button>
            <Button size="sm" variant="secondary" onClick={() => applyBulkAction('Rejected')}>
              Reject
            </Button>
          </div>
        )}
      </div>

      <div className="bg-canvas gn-hairline rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-surface text-xs font-medium text-ink-muted border-b border-border-hairline">
              <tr>
                <th className="px-4 py-3 w-10">
                  <span className="sr-only">Select</span>
                </th>
                <th className="px-4 py-3">Candidate</th>
                <th className="px-4 py-3">Applied job</th>
                <th className="px-4 py-3">Experience</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Interview</th>
                <th className="px-5 py-3 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-hairline">
              {filtered.map((cand) => (
                <tr key={cand.id} className="hover:bg-surface/60">
                  <td className="px-4 py-3.5">
                    <input
                      type="checkbox"
                      aria-label={`Select ${cand.name}`}
                      checked={selectedIds.includes(cand.id)}
                      onChange={() => toggleRow(cand.id)}
                      className="w-4 h-4 accent-brand-forest"
                    />
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <p className="font-medium text-ink">{cand.name}</p>
                    <p className="text-xs text-ink-muted">{cand.email}</p>
                  </td>
                  <td className="px-4 py-3.5 text-ink-secondary whitespace-nowrap">{cand.appliedJob}</td>
                  <td className="px-4 py-3.5 text-ink-muted tabular-nums whitespace-nowrap">{cand.experience}</td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <StatusLabel status={cand.status} />
                  </td>
                  <td className="px-4 py-3.5 text-xs text-ink-muted whitespace-nowrap">{cand.interviewStatus}</td>
                  <td className="px-5 py-3.5 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveCandidate(cand);
                        setInternalNote(cand.notes || '');
                      }}
                      className="text-xs font-semibold text-brand-forest hover:underline cursor-pointer"
                    >
                      Inspect
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={Boolean(activeCandidate)}
        onClose={() => setActiveCandidate(null)}
        title={activeCandidate ? `${activeCandidate.name} · ${activeCandidate.reference}` : ''}
        maxWidth="max-w-xl"
      >
        {activeCandidate && (
          <div className="space-y-5 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-border-hairline">
              <div>
                <p className="font-semibold text-ink">{activeCandidate.appliedJob}</p>
                <p className="text-xs text-ink-muted mt-0.5">{activeCandidate.email} · {activeCandidate.education}</p>
              </div>
              <StatusLabel status={activeCandidate.status} />
            </div>

            <div>
              <p className="text-xs font-semibold text-ink-muted mb-1">Skills</p>
              <p className="text-ink-secondary">{activeCandidate.skills.join(' · ')}</p>
            </div>

            <div className="p-3.5 rounded-xl bg-surface gn-hairline text-xs text-ink-secondary">
              Resume preview placeholder — Confidential documents will be served via private AWS S3 signed URLs in Phase 2.
            </div>

            <div>
              <label htmlFor="hr-note" className="block text-xs font-semibold text-ink-muted mb-1.5">
                Internal review note (local preview)
              </label>
              <textarea
                id="hr-note"
                rows={3}
                value={internalNote}
                onChange={(e) => setInternalNote(e.target.value)}
                className="w-full p-3 text-sm bg-surface border border-border-hairline rounded-lg focus:border-brand-forest focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => updateSingleStatus(activeCandidate.id, 'Rejected')}
              >
                Mark Rejected
              </Button>
              <Button
                size="sm"
                onClick={() => updateSingleStatus(activeCandidate.id, 'Shortlisted')}
              >
                Shortlist Candidate
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default HrCandidatesPage;
