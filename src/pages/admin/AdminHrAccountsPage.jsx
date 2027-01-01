import { useMemo, useState } from 'react';
import { Plus, Search } from 'lucide-react';
import Button from '../../components/common/Button';
import StatusLabel from '../../components/common/StatusLabel';
import Modal from '../../components/common/Modal';
import DemoNotice from '../../components/feedback/DemoNotice';
import { InputField, SelectField } from '../../components/forms/FormField';
import { demoHrAccounts } from '../../data/mock/hrAdminData';
import { useApp } from '../../context/AppContext';

export function AdminHrAccountsPage() {
  const { notify } = useApp();
  const [accounts, setAccounts] = useState(demoHrAccounts);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    role: 'Recruiter',
    department: 'Talent Acquisition',
    status: 'Active',
  });

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return accounts.filter((a) => !q || `${a.name} ${a.email} ${a.department}`.toLowerCase().includes(q));
  }, [accounts, search]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes('@')) {
      notify('Enter a valid name and email.', 'warning');
      return;
    }
    setAccounts((prev) => [
      {
        id: `hr-${Date.now()}`,
        ...form,
        permissions: 'Review candidates, coordinate interviews',
        lastActive: 'Pending invite (demo)',
      },
      ...prev,
    ]);
    setModalOpen(false);
    setForm({ name: '', email: '', role: 'Recruiter', department: 'Talent Acquisition', status: 'Active' });
    notify('HR account added to local Phase 1 preview list only.', 'info');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-ink tracking-tight">HR account management</h1>
          <p className="text-sm text-ink-secondary mt-1">
            Only administrators can provision internal HR and recruiter accounts.
          </p>
        </div>
        <Button size="sm" onClick={() => setModalOpen(true)}>
          <Plus className="w-4 h-4" />
          <span>Add HR Account</span>
        </Button>
      </div>

      <DemoNotice message="Non-production interface — HR account invitations and RBAC enforcement are deferred to Phase 2." />

      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search HR accounts..."
          className="w-full pl-9 pr-3 py-2 text-sm bg-canvas border border-border-strong rounded-lg focus:border-brand-forest focus:outline-none"
        />
      </div>

      <div className="bg-canvas gn-hairline rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-surface text-xs font-medium text-ink-muted border-b border-border-hairline">
              <tr>
                <th className="px-5 py-3">Name</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Department</th>
                <th className="px-4 py-3">Permissions</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-5 py-3 text-right">Last active</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-hairline">
              {filtered.map((acc) => (
                <tr key={acc.id} className="hover:bg-surface/60">
                  <td className="px-5 py-3.5 whitespace-nowrap">
                    <p className="font-medium text-ink">{acc.name}</p>
                    <p className="text-xs text-ink-muted">{acc.email}</p>
                  </td>
                  <td className="px-4 py-3.5 text-ink-secondary whitespace-nowrap">{acc.role}</td>
                  <td className="px-4 py-3.5 text-ink-muted whitespace-nowrap">{acc.department}</td>
                  <td className="px-4 py-3.5 text-xs text-ink-secondary max-w-xs">{acc.permissions}</td>
                  <td className="px-4 py-3.5 whitespace-nowrap"><StatusLabel status={acc.status} /></td>
                  <td className="px-5 py-3.5 text-right text-xs text-ink-muted font-mono tabular-nums whitespace-nowrap">{acc.lastActive}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Add HR account (preview)">
        <form onSubmit={handleAdd} className="space-y-4">
          <InputField
            id="hr-acc-name"
            label="Full name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <InputField
            id="hr-acc-email"
            label="Company email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <div className="grid grid-cols-2 gap-3">
            <SelectField
              id="hr-acc-role"
              label="Role"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              options={['HR Manager', 'Recruiter', 'Campus Recruiter']}
            />
            <SelectField
              id="hr-acc-status"
              label="Status"
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              options={['Active', 'Inactive']}
            />
          </div>
          <div className="flex justify-end gap-2.5 pt-2">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit">Add Preview Account</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export default AdminHrAccountsPage;
