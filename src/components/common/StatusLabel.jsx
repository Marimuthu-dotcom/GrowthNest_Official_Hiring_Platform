import {
  CheckCircle2,
  Clock,
  AlertCircle,
  XCircle,
  Calendar,
  Eye,
} from 'lucide-react';

const STATUS_MAP = {
  published: { label: 'Published', color: 'text-status-success', icon: CheckCircle2 },
  active: { label: 'Active', color: 'text-status-success', icon: CheckCircle2 },
  selected: { label: 'Selected', color: 'text-status-success', icon: CheckCircle2 },
  completed: { label: 'Completed', color: 'text-status-success', icon: CheckCircle2 },
  confirmed: { label: 'Confirmed', color: 'text-status-success', icon: CheckCircle2 },
  shortlisted: { label: 'Shortlisted', color: 'text-brand-forest', icon: CheckCircle2 },
  'interview scheduled': { label: 'Interview Scheduled', color: 'text-status-info', icon: Calendar },
  scheduled: { label: 'Scheduled', color: 'text-status-info', icon: Calendar },
  'under review': { label: 'Under Review', color: 'text-status-warning', icon: Eye },
  draft: { label: 'Draft', color: 'text-ink-muted', icon: Clock },
  inactive: { label: 'Inactive', color: 'text-ink-muted', icon: Clock },
  closed: { label: 'Closed', color: 'text-ink-muted', icon: Clock },
  'pending slot': { label: 'Pending Slot', color: 'text-status-warning', icon: Clock },
  'not scheduled': { label: 'Not Scheduled', color: 'text-ink-muted', icon: Clock },
  rejected: { label: 'Rejected', color: 'text-status-danger', icon: XCircle },
  'not moving forward': { label: 'Not Moving Forward', color: 'text-status-danger', icon: XCircle },
};

export function StatusLabel({ status, className = '' }) {
  const key = String(status || '').toLowerCase();
  const config = STATUS_MAP[key] || {
    label: status || 'Unknown',
    color: 'text-ink-secondary',
    icon: AlertCircle,
  };
  const Icon = config.icon;

  return (
    <span className={`inline-flex items-center gap-1.5 text-[13px] font-medium whitespace-nowrap ${config.color} ${className}`}>
      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{config.label}</span>
    </span>
  );
}

export default StatusLabel;
