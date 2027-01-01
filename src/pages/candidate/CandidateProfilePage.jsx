import { useState } from 'react';
import { FileText } from 'lucide-react';
import { InputField, TextareaField } from '../../components/forms/FormField';
import Button from '../../components/common/Button';
import DemoNotice from '../../components/feedback/DemoNotice';
import { demoCandidateProfile } from '../../data/mock/candidateData';
import { useApp } from '../../context/AppContext';

export function CandidateProfilePage() {
  const { notify } = useApp();
  const [profile, setProfile] = useState({
    fullName: demoCandidateProfile.fullName,
    email: demoCandidateProfile.email,
    phone: demoCandidateProfile.phone,
    location: demoCandidateProfile.location,
    headline: demoCandidateProfile.headline,
    experienceSummary: demoCandidateProfile.experienceSummary,
    skills: demoCandidateProfile.skills.join(', '),
    github: demoCandidateProfile.links.github,
    linkedin: demoCandidateProfile.links.linkedin,
    portfolio: demoCandidateProfile.links.portfolio,
  });

  const handleSave = (e) => {
    e.preventDefault();
    notify('Profile updated locally in Phase 1 demo state. Backend persistence arrives in Phase 2.', 'info');
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-ink tracking-tight">My profile</h1>
          <p className="text-sm text-ink-secondary mt-1">
            Keep your experience, skills, links, and resume ready for upcoming applications.
          </p>
        </div>
        <div className="text-sm font-mono font-semibold text-brand-forest tabular-nums">
          {demoCandidateProfile.profileCompletion}% Complete
        </div>
      </div>

      <DemoNotice />

      <form onSubmit={handleSave} className="bg-canvas gn-hairline rounded-2xl divide-y divide-border-hairline">
        <section className="p-6 sm:p-8 space-y-4">
          <h2 className="text-base font-semibold text-ink">Personal information</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField
              id="prof-name"
              label="Full name"
              value={profile.fullName}
              onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
            />
            <InputField
              id="prof-headline"
              label="Professional headline"
              value={profile.headline}
              onChange={(e) => setProfile({ ...profile, headline: e.target.value })}
            />
            <InputField
              id="prof-email"
              label="Email"
              value={profile.email}
              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
            />
            <InputField
              id="prof-phone"
              label="Phone"
              value={profile.phone}
              onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
            />
            <InputField
              id="prof-location"
              label="Location"
              value={profile.location}
              onChange={(e) => setProfile({ ...profile, location: e.target.value })}
            />
          </div>
        </section>

        <section className="p-6 sm:p-8 space-y-4">
          <h2 className="text-base font-semibold text-ink">Experience & skills</h2>
          <TextareaField
            id="prof-summary"
            label="Summary"
            rows={3}
            value={profile.experienceSummary}
            onChange={(e) => setProfile({ ...profile, experienceSummary: e.target.value })}
          />
          <InputField
            id="prof-skills"
            label="Skills (comma-separated)"
            value={profile.skills}
            onChange={(e) => setProfile({ ...profile, skills: e.target.value })}
          />
          <div className="pt-2 space-y-3">
            <p className="text-xs font-semibold text-ink-muted">Education (Demo)</p>
            {demoCandidateProfile.education.map((ed) => (
              <div key={ed.id} className="p-4 rounded-xl bg-surface gn-hairline text-sm">
                <p className="font-semibold text-ink">{ed.degree}</p>
                <p className="text-ink-muted text-xs mt-0.5">{ed.institution} · {ed.period} · {ed.grade}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="p-6 sm:p-8 space-y-4">
          <h2 className="text-base font-semibold text-ink">Resume & links</h2>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-surface gn-hairline">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-brand-forest shrink-0" />
              <div>
                <p className="text-sm font-semibold text-ink">{demoCandidateProfile.resume.fileName}</p>
                <p className="text-xs text-ink-muted tabular-nums">
                  {demoCandidateProfile.resume.fileSize} · Updated {demoCandidateProfile.resume.updatedAt}
                </p>
              </div>
            </div>
            <span className="text-xs text-brand-ochre-dark">{demoCandidateProfile.resume.storageStatus}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <InputField
              id="prof-linkedin"
              label="LinkedIn"
              value={profile.linkedin}
              onChange={(e) => setProfile({ ...profile, linkedin: e.target.value })}
            />
            <InputField
              id="prof-github"
              label="GitHub"
              value={profile.github}
              onChange={(e) => setProfile({ ...profile, github: e.target.value })}
            />
            <InputField
              id="prof-portfolio"
              label="Portfolio"
              value={profile.portfolio}
              onChange={(e) => setProfile({ ...profile, portfolio: e.target.value })}
            />
          </div>
        </section>

        <div className="px-6 sm:px-8 py-4 flex justify-end">
          <Button type="submit">Save Profile Changes (Demo)</Button>
        </div>
      </form>
    </div>
  );
}

export default CandidateProfilePage;
