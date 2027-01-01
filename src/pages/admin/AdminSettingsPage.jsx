import { useState } from 'react';
import brandConfig from '../../config/brandConfig';
import { demoDepartments } from '../../data/mock/departmentsData';
import { demoRecruitmentStages } from '../../data/mock/hrAdminData';
import { InputField } from '../../components/forms/FormField';
import Button from '../../components/common/Button';
import DemoNotice from '../../components/feedback/DemoNotice';
import { useApp } from '../../context/AppContext';

export function AdminSettingsPage() {
  const { notify } = useApp();
  const [tab, setTab] = useState('branding');
  const [branding, setBranding] = useState({
    companyName: brandConfig.companyName,
    platformName: brandConfig.platformName,
    heroHeadline: brandConfig.heroHeadline,
    email: brandConfig.contact.email,
  });

  const handleSaveBranding = (e) => {
    e.preventDefault();
    notify('To change live branding across the portal, edit src/config/brandConfig.js (settings UI is preview only in Phase 1).', 'info');
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-ink tracking-tight">Departments & platform settings</h1>
        <p className="text-sm text-ink-secondary mt-1">
          Centralized configuration overview for branding, departments, and hiring pipeline stages.
        </p>
      </div>

      <DemoNotice message="Settings changes are preview-only in Phase 1. Live branding values load from src/config/brandConfig.js." />

      <div className="flex flex-wrap gap-1.5 p-1 bg-canvas gn-hairline rounded-xl w-fit">
        {[
          { id: 'branding', label: 'Branding' },
          { id: 'departments', label: 'Departments' },
          { id: 'stages', label: 'Recruitment Stages' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-lg cursor-pointer transition-colors ${
              tab === t.id ? 'bg-brand-forest text-white' : 'text-ink-secondary hover:bg-surface'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'branding' && (
        <form onSubmit={handleSaveBranding} className="bg-canvas gn-hairline rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField
              id="set-company"
              label="Company name"
              value={branding.companyName}
              onChange={(e) => setBranding({ ...branding, companyName: e.target.value })}
            />
            <InputField
              id="set-platform"
              label="Temporary platform name"
              value={branding.platformName}
              onChange={(e) => setBranding({ ...branding, platformName: e.target.value })}
            />
            <InputField
              id="set-headline"
              label="Landing hero headline"
              value={branding.heroHeadline}
              onChange={(e) => setBranding({ ...branding, heroHeadline: e.target.value })}
            />
            <InputField
              id="set-email"
              label="Contact email placeholder"
              value={branding.email}
              onChange={(e) => setBranding({ ...branding, email: e.target.value })}
            />
          </div>
          <div className="flex justify-end">
            <Button type="submit">Preview Save</Button>
          </div>
        </form>
      )}

      {tab === 'departments' && (
        <div className="bg-canvas gn-hairline rounded-2xl divide-y divide-border-hairline">
          {demoDepartments.map((dept) => (
            <div key={dept.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-semibold text-ink">{dept.name}</h2>
                <p className="text-xs text-ink-muted mt-0.5">{dept.description}</p>
              </div>
              <span className="text-xs font-mono text-ink-muted tabular-nums shrink-0">{dept.slug}</span>
            </div>
          ))}
        </div>
      )}

      {tab === 'stages' && (
        <div className="bg-canvas gn-hairline rounded-2xl divide-y divide-border-hairline">
          {demoRecruitmentStages.map((stage) => (
            <div key={stage.id} className="p-5 flex items-start gap-4">
              <span className="font-mono text-xs text-brand-forest font-semibold tabular-nums mt-0.5">
                0{stage.order}
              </span>
              <div>
                <h2 className="text-sm font-semibold text-ink">{stage.name}</h2>
                <p className="text-xs text-ink-muted mt-0.5">{stage.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminSettingsPage;
