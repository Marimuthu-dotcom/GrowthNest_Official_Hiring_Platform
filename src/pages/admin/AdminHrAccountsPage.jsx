import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  Building2,
  CheckCircle2,
  Clock,
  KeyRound,
  Mail,
  Plus,
  Search,
  Shield,
  ShieldCheck,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import DemoNotice from '../../components/feedback/DemoNotice';
import { InputField, SelectField } from '../../components/forms/FormField';
import { demoHrAccounts } from '../../data/mock/hrAdminData';
import { useApp } from '../../context/AppContext';

const STATUS_TABS = ['All', 'Active', 'Inactive'];

function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');
}

export function AdminHrAccountsPage() {
  const { notify } = useApp();
  const [accounts, setAccounts] = useState(demoHrAccounts);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [activeId, setActiveId] = useState(demoHrAccounts[0]?.id ?? null);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    role: 'Recruiter',
    department: 'Talent Acquisition',
    status: 'Active',
  });

  // Live counts per status
  const statusCounts = useMemo(() => {
    const counts = { All: accounts.length, Active: 0, Inactive: 0 };
    accounts.forEach((acc) => {
      if (counts[acc.status] !== undefined) counts[acc.status] += 1;
    });
    return counts;
  }, [accounts]);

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
    return accounts.filter((a) => {
      if (
        q &&
        !`${a.name} ${a.email} ${a.role} ${a.department}`.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (statusFilter !== 'All' && a.status !== statusFilter) return false;
      return true;
    });
  }, [accounts, search, statusFilter]);

  const activeAccount = useMemo(
    () => filtered.find((a) => a.id === activeId) || filtered[0] || null,
    [filtered, activeId]
  );

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes('@')) {
      notify('Enter a valid name and email.', 'warning');
      return;
    }
    const newId = `hr-${Date.now()}`;
    setAccounts((prev) => [
      {
        id: newId,
        ...form,
        permissions: 'Review candidates, coordinate interviews',
        lastActive: 'Pending invite (demo)',
      },
      ...prev,
    ]);
    setActiveId(newId);
    setModalOpen(false);
    setForm({
      name: '',
      email: '',
      role: 'Recruiter',
      department: 'Talent Acquisition',
      status: 'Active',
    });
    notify('HR account added to local Phase 1 preview list only.', 'info');
  };

  const handleStatusToggle = (id, nextStatus) => {
    setAccounts((prev) =>
      prev.map((acc) => (acc.id === id ? { ...acc, status: nextStatus } : acc))
    );
    notify(`Account status set to "${nextStatus}" in local preview.`, 'info');
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-12">
      {/* LIGHT MINIMAL STUDIO HEADER */}
      <section className="rounded-3xl bg-canvas border border-border-hairline/80 p-6 sm:p-8 shadow-[0_2px_10px_rgba(12,53,32,0.03)]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-xl">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-brand-forest/8 text-brand-forest border border-brand-forest/10">
              <ShieldCheck className="w-3 h-3" />
              Access Governance Studio
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink leading-tight">
              HR account management
            </h1>
            <p className="text-sm text-ink-secondary leading-relaxed">
              Provision internal recruiters, inspect role permissions, and manage active HR access.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            {/* Frosted Pill-Dock Metrics */}
            <div className="flex items-center gap-1 p-1.5 rounded-2xl bg-surface/80 border border-border-hairline/80 shadow-[inset_0_1px_2px_rgba(0,0,0,0.02)]">
              <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl">
                <span className="w-8 h-8 rounded-lg bg-brand-forest text-white flex items-center justify-center shrink-0 shadow-xs">
                  <UserCheck className="w-4 h-4" />
                </span>
                <div className="leading-tight">
                  <p className="text-[10px] uppercase tracking-widest text-brand-forest font-semibold">
                    Active
                  </p>
                  <p className="text-xl font-bold font-mono tabular-nums text-brand-forest mt-0.5">
                    {statusCounts.Active}
                  </p>
                </div>
              </div>

              <div className="w-px h-9 bg-border-hairline/80 mx-1" aria-hidden="true" />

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
            </div>

            <Button
              size="sm"
              onClick={() => setModalOpen(true)}
              className="!rounded-full px-5 py-2.5 shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Add HR Account</span>
            </Button>
          </div>
        </div>
      </section>

      <DemoNotice message="Non-production interface — HR account invitations and RBAC enforcement are deferred to Phase 2." />

      {/* FILTER BAR: Sliding Pill Tabs + Live Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div
          ref={tabContainerRef}
          className="relative inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-surface border border-border-hairline/70 self-start"
        >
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
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email, or team..."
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

      {/* ASYMMETRIC MASTER-DETAIL WORKSPACE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT 7 COLUMNS: HR Account Cards */}
        <div className="lg:col-span-7 space-y-3">
          {filtered.length === 0 ? (
            <div className="bg-canvas rounded-3xl border border-border-hairline/80 p-12 text-center space-y-2">
              <p className="text-sm font-semibold text-ink">
                No HR accounts match your current filter
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setStatusFilter('All');
                }}
                className="text-xs font-semibold text-brand-forest hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            filtered.map((acc) => {
              const isSelected = activeAccount?.id === acc.id;
              const isActive = acc.status === 'Active';

              return (
                <article
                key={acc.id}
                onClick={() => setActiveId(acc.id)}
                className={`group rounded-2xl border p-4 sm:p-5 transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-canvas border-brand-forest shadow-[0_8px_26px_rgba(12,53,32,0.08)]'
                    : 'bg-canvas border-border-hairline/80 hover:border-brand-forest/35 hover:shadow-[0_4px_14px_rgba(12,53,32,0.04)]'
                }`}
              >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <span
                        className={`w-11 h-11 rounded-2xl font-bold text-xs flex items-center justify-center shrink-0 transition-colors ${
                          isSelected
                            ? 'bg-brand-forest text-white shadow-xs'
                            : 'bg-brand-forest/10 text-brand-forest'
                        }`}
                      >
                        {getInitials(acc.name)}
                      </span>

                      <div className="min-w-0 space-y-1">
                        <h3 className="text-sm sm:text-base font-bold text-ink group-hover:text-brand-forest transition-colors truncate">
                          {acc.name}
                        </h3>
                        <p className="text-xs text-ink-muted truncate">{acc.email}</p>
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-ink-secondary pt-0.5">
                          <span className="font-medium text-brand-forest">{acc.role}</span>
                          <span aria-hidden="true" className="text-border-hairline">•</span>
                          <span>{acc.department}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1.5 shrink-0">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold border ${
                          isActive
                            ? 'bg-brand-forest/8 text-brand-forest border-brand-forest/15'
                            : 'bg-surface-muted text-ink-muted border-border-hairline/70'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isActive ? 'bg-brand-forest' : 'bg-ink-muted'
                          }`}
                        />
                        {acc.status}
                      </span>
                      <span className="font-mono text-[10px] text-ink-muted tabular-nums">
                        {acc.lastActive}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>

        {/* RIGHT 5 COLUMNS: Sticky Access & Permissions Inspector */}
        <aside className="lg:col-span-5 lg:sticky lg:top-8">
          {activeAccount ? (
            <div className="bg-canvas rounded-3xl border border-border-hairline/80 shadow-[0_6px_24px_rgba(12,53,32,0.05)] overflow-hidden">
              <div className="px-6 py-4 border-b border-border-hairline/70 bg-gradient-to-r from-brand-forest/[0.04] to-surface/40 flex items-center justify-between gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-brand-forest">
                  Account Inspector
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-canvas border border-brand-forest/20 text-brand-forest shadow-xs">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      activeAccount.status === 'Active' ? 'bg-brand-forest' : 'bg-ink-muted'
                    }`}
                  />
                  {activeAccount.status}
                </span>
              </div>

              <div className="p-6 space-y-5">
                {/* Identity */}
                <div className="flex items-center gap-4">
                  <span className="w-12 h-12 rounded-2xl bg-brand-forest text-white font-bold text-sm flex items-center justify-center shrink-0 shadow-xs">
                    {getInitials(activeAccount.name)}
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-lg font-bold text-ink truncate">
                      {activeAccount.name}
                    </h2>
                    <p className="text-xs text-ink-secondary inline-flex items-center gap-1.5 truncate mt-0.5">
                      <Mail className="w-3.5 h-3.5 text-brand-forest shrink-0" />
                      {activeAccount.email}
                    </p>
                  </div>
                </div>

                {/* Spec Grid */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-2xl bg-surface/60 border border-border-hairline/70 space-y-1">
                    <span className="text-[10px] uppercase tracking-wider text-ink-muted font-semibold inline-flex items-center gap-1">
                      <Shield className="w-3 h-3 text-brand-forest" /> Role
                    </span>
                    <p className="text-xs font-semibold text-ink">{activeAccount.role}</p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-surface/60 border border-border-hairline/70 space-y-1">
                    <span className="text-[10px] uppercase tracking-wider text-ink-muted font-semibold inline-flex items-center gap-1">
                      <Building2 className="w-3 h-3 text-brand-forest" /> Department
                    </span>
                    <p className="text-xs font-semibold text-ink">
                      {activeAccount.department}
                    </p>
                  </div>
                </div>

                {/* Permissions Scope */}
                <div className="p-4 rounded-2xl bg-brand-forest/[0.03] border border-brand-forest/15 space-y-1.5">
                  <p className="text-[10px] uppercase tracking-wider text-brand-forest font-semibold inline-flex items-center gap-1.5">
                    <KeyRound className="w-3.5 h-3.5" /> Assigned Permissions
                  </p>
                  <p className="text-xs text-ink leading-relaxed">
                    {activeAccount.permissions}
                  </p>
                </div>

                {/* Last Active */}
                <div className="flex items-center justify-between text-xs px-1">
                  <span className="inline-flex items-center gap-1.5 text-ink-muted">
                    <Clock className="w-3.5 h-3.5 text-brand-forest" />
                    Last active
                  </span>
                  <span className="font-mono text-ink font-medium tabular-nums">
                    {activeAccount.lastActive}
                  </span>
                </div>

                {/* Access Status Toggle */}
                <div className="pt-4 border-t border-border-hairline/70 space-y-2.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                    Account access
                  </p>
                  <div className="relative grid grid-cols-2 p-1 rounded-2xl bg-surface border border-border-hairline/70">
                    <span
                      aria-hidden="true"
                      style={{
                        transform:
                          activeAccount.status === 'Active'
                            ? 'translateX(0%)'
                            : 'translateX(100%)',
                      }}
                      className="absolute top-1 bottom-1 left-1 w-[calc((100%-0.5rem)/2)] rounded-xl bg-brand-forest shadow-xs transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none"
                    />
                    {['Active', 'Inactive'].map((st) => {
                      const active = activeAccount.status === st;
                      return (
                        <button
                          key={st}
                          type="button"
                          onClick={() => handleStatusToggle(activeAccount.id, st)}
                          className={`relative z-10 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold transition-colors duration-200 cursor-pointer ${
                            active ? 'text-white' : 'text-ink-secondary hover:text-ink'
                          }`}
                        >
                          {active && st === 'Active' && (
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
              Select an HR account on the left to inspect permissions and access.
            </div>
          )}
        </aside>
      </div>

      {/* ADD HR ACCOUNT MODAL */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add HR account (preview)"
      >
        <form onSubmit={handleAdd} className="space-y-4">
          <InputField
            id="hr-acc-name"
            label="Full name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="e.g., Priya Nair"
          />
          <InputField
            id="hr-acc-email"
            label="Company email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="priya@growthnest.in"
          />
          <InputField
            id="hr-acc-dept"
            label="Department"
            value={form.department}
            onChange={(e) => setForm({ ...form, department: e.target.value })}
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
            <Button
              variant="secondary"
              className="!rounded-full px-5"
              onClick={() => setModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" className="!rounded-full px-6">
              Add Preview Account
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export default AdminHrAccountsPage;