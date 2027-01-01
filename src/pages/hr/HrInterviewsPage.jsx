import { useState } from 'react';
import { Calendar, Plus } from 'lucide-react';
import Button from '../../components/common/Button';
import StatusLabel from '../../components/common/StatusLabel';
import Modal from '../../components/common/Modal';
import DemoNotice from '../../components/feedback/DemoNotice';
import { InputField, SelectField } from '../../components/forms/FormField';
import { demoInterviews, demoHrCandidates } from '../../data/mock/hrAdminData';
import { useApp } from '../../context/AppContext';

export function HrInterviewsPage() {
  const { notify } = useApp();
  const [interviews, setInterviews] = useState(demoInterviews);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    candidateName: demoHrCandidates[1].name,
    jobTitle: demoHrCandidates[1].appliedJob,
    interviewer: 'Engineering Panel',
    date: '2027-01-12',
    time: '11:30 AM IST',
    mode: 'Video Call',
  });

  const handleSchedule = (e) => {
    e.preventDefault();
    setInterviews((prev) => [
      { id: `int-${Date.now()}`, ...form, status: 'Scheduled' },
      ...prev,
    ]);
    setModalOpen(false);
    notify('Interview added to local Phase 1 preview schedule (no email invite sent).', 'info');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-ink tracking-tight">Interview management</h1>
          <p className="text-sm text-ink-secondary mt-1">
            Coordinate candidate conversations and track interview outcomes.
          </p>
        </div>
        <Button size="sm" onClick={() => setModalOpen(true)}>
          <Plus className="w-4 h-4" />
          <span>Schedule Interview</span>
        </Button>
      </div>

      <DemoNotice message="Demo schedule only — Calendar invites and video links will be integrated in Phase 2." />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {interviews.map((item) => (
          <div key={item.id} className="bg-canvas gn-hairline rounded-2xl p-6 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-ink">{item.candidateName}</h2>
                <p className="text-xs text-brand-forest font-medium mt-0.5">{item.jobTitle}</p>
              </div>
              <StatusLabel status={item.status} />
            </div>
            <div className="pt-3 border-t border-border-hairline text-xs text-ink-secondary space-y-1.5">
              <p className="flex items-center gap-2 font-mono tabular-nums">
                <Calendar className="w-3.5 h-3.5 text-ink-muted" />
                <span>{item.date} · {item.time}</span>
              </p>
              <p>Interviewer: {item.interviewer}</p>
              <p>Mode: {item.mode}</p>
            </div>
          </div>
        ))}
      </div>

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
              setForm({ ...form, candidateName: e.target.value, jobTitle: found?.appliedJob || form.jobTitle });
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
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit">Add to Preview Schedule</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export default HrInterviewsPage;
