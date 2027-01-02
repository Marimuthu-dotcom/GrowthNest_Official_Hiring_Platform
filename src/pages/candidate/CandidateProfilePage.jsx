import { useRef, useState } from 'react';
import {
  Briefcase,
  Camera,
  CheckCircle2,
  Compass,
  Edit3,
  FileText,
  FolderGit2,
  Github,
  Globe,
  GraduationCap,
  Languages,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { InputField, TextareaField } from '../../components/forms/FormField';
import Button from '../../components/common/Button';
import DemoNotice from '../../components/feedback/DemoNotice';
import { demoCandidateProfile } from '../../data/mock/candidateData';
import { useApp } from '../../context/AppContext';

const GENDER_OPTIONS = ['Male', 'Female', 'Non-binary', 'Prefer not to say'];
const NATIONALITY_OPTIONS = ['Indian', 'Other'];
const WORK_AUTH_OPTIONS = [
  'Authorized to work in India',
  'Student Visa / Internship Eligible',
  'Requires Sponsorship',
];
const EXPERIENCE_LEVEL_OPTIONS = [
  'Student / Fresher',
  '0–1 Years',
  '1–3 Years',
  '3–5 Years',
  '5+ Years',
];
const WORK_MODE_OPTIONS = ['On-site', 'Hybrid', 'Remote', 'Hybrid / Remote'];
const EMPLOYMENT_TYPE_OPTIONS = ['Full-Time', 'Internship', 'Part-Time', 'Contract'];
const NOTICE_PERIOD_OPTIONS = [
  'Immediate Joiner',
  '15 Days',
  '30 Days',
  '60 Days',
  '90 Days',
];
const RELOCATE_OPTIONS = [
  'Open to relocate',
  'Preferred city only',
  'Remote only',
];
const EXPECTED_CTC_OPTIONS = [
  '₹3–5 LPA',
  '₹5–8 LPA',
  '₹8–12 LPA',
  '₹12–18 LPA',
  '₹18–25 LPA',
  '₹25+ LPA',
  'Negotiable',
];
const LANGUAGE_PROFICIENCY_OPTIONS = ['Native', 'Fluent', 'Professional', 'Basic'];

function SelectField({ id, label, value, onChange, options }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-xs font-medium text-ink-secondary">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={onChange}
        className="w-full px-3.5 py-2.5 text-sm bg-canvas border border-border-hairline rounded-xl text-ink focus:border-brand-forest focus:outline-none transition-colors"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

const INITIAL_PROFILE = {
  fullName: demoCandidateProfile.fullName,
  email: demoCandidateProfile.email,
  phone: demoCandidateProfile.phone,
  location: demoCandidateProfile.location,
  dob: demoCandidateProfile.dob || '2002-08-14',
  gender: demoCandidateProfile.gender || 'Prefer not to say',
  nationality: demoCandidateProfile.nationality || 'Indian',
  workAuthorization: demoCandidateProfile.workAuthorization || 'Authorized to work in India',
  experienceLevel: demoCandidateProfile.experienceLevel || 'Student / Fresher',
  headline: demoCandidateProfile.headline,
  experienceSummary: demoCandidateProfile.experienceSummary,
  skills: [...demoCandidateProfile.skills],
  languages: demoCandidateProfile.languages || [
    { name: 'English', proficiency: 'Fluent' },
    { name: 'Tamil', proficiency: 'Native' },
  ],
  github: demoCandidateProfile.links.github,
  linkedin: demoCandidateProfile.links.linkedin,
  portfolio: demoCandidateProfile.links.portfolio,
  preferences: {
    workMode: 'Hybrid / Remote',
    employmentType: 'Full-Time',
    noticePeriod: 'Immediate Joiner',
    relocate: 'Open to relocate',
    expectedCtc: '₹5–8 LPA',
  },
  experience: demoCandidateProfile.experience || [
    {
      id: 'exp-1',
      role: 'Frontend Developer Intern',
      company: 'PixelCraft Labs (Demo)',
      period: 'Jun 2025 – Dec 2026',
      location: 'Bengaluru, India',
      description:
        'Built responsive React & Tailwind CSS dashboards, reusable UI components, and REST API integrations.',
    },
  ],
  projects: demoCandidateProfile.projects || [
    {
      id: 'proj-1',
      title: 'GrowthNest Candidate Portal UI',
      stack: 'React 19 · Tailwind CSS · GSAP',
      link: 'https://github.com/example/growthnest-ui',
      description:
        'Modern SaaS hiring portal interface with interactive timelines and bento layouts.',
    },
  ],
  education: [...demoCandidateProfile.education],
};

export function CandidateProfilePage() {
  const { notify } = useApp();
  const fileInputRef = useRef(null);

  const [isEditing, setIsEditing] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState('');
  const [savedProfile, setSavedProfile] = useState(INITIAL_PROFILE);
  const [profile, setProfile] = useState(INITIAL_PROFILE);

  const [newSkill, setNewSkill] = useState('');
  const [showSkillInput, setShowSkillInput] = useState(false);
  const [newLangName, setNewLangName] = useState('');
  const [newLangLevel, setNewLangLevel] = useState('Fluent');
  const [showLangInput, setShowLangInput] = useState(false);

  const initials = profile.fullName
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const completion = demoCandidateProfile.profileCompletion;
  const ringRadius = 32;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference - (completion / 100) * ringCircumference;

  const handleStartEdit = () => setIsEditing(true);

  const handleCancel = () => {
    setProfile(savedProfile);
    setShowSkillInput(false);
    setShowLangInput(false);
    setIsEditing(false);
    notify('Changes discarded.', 'info');
  };

  const handleSave = (e) => {
    e.preventDefault();
    setSavedProfile(profile);
    setShowSkillInput(false);
    setShowLangInput(false);
    setIsEditing(false);
    notify(
      'Profile updated locally in Phase 1 demo state. Backend persistence arrives in Phase 2.',
      'info'
    );
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatarUrl(URL.createObjectURL(file));
    notify('Profile photo updated locally (Phase 1 preview).', 'info');
  };

  const handleAddSkill = () => {
    const cleaned = newSkill.trim();
    if (cleaned && !profile.skills.includes(cleaned)) {
      setProfile((prev) => ({ ...prev, skills: [...prev.skills, cleaned] }));
    }
    setNewSkill('');
    setShowSkillInput(false);
  };

  const handleAddLanguage = () => {
    const cleaned = newLangName.trim();
    if (cleaned && !profile.languages.some((l) => l.name.toLowerCase() === cleaned.toLowerCase())) {
      setProfile((prev) => ({
        ...prev,
        languages: [...prev.languages, { name: cleaned, proficiency: newLangLevel }],
      }));
    }
    setNewLangName('');
    setNewLangLevel('Fluent');
    setShowLangInput(false);
  };

  const addExperience = () => {
    setProfile((prev) => ({
      ...prev,
      experience: [
        ...prev.experience,
        {
          id: `exp-${Date.now()}`,
          role: '',
          company: '',
          period: '',
          location: '',
          description: '',
        },
      ],
    }));
  };

  const updateExperience = (id, field, value) => {
    setProfile((prev) => ({
      ...prev,
      experience: prev.experience.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  };

  const removeExperience = (id) => {
    setProfile((prev) => ({
      ...prev,
      experience: prev.experience.filter((item) => item.id !== id),
    }));
  };

  const addProject = () => {
    setProfile((prev) => ({
      ...prev,
      projects: [
        ...prev.projects,
        {
          id: `proj-${Date.now()}`,
          title: '',
          stack: '',
          link: '',
          description: '',
        },
      ],
    }));
  };

  const updateProject = (id, field, value) => {
    setProfile((prev) => ({
      ...prev,
      projects: prev.projects.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  };

  const removeProject = (id) => {
    setProfile((prev) => ({
      ...prev,
      projects: prev.projects.filter((item) => item.id !== id),
    }));
  };

  const addEducation = () => {
    setProfile((prev) => ({
      ...prev,
      education: [
        ...prev.education,
        {
          id: `edu-${Date.now()}`,
          degree: '',
          institution: '',
          period: '',
          grade: '',
        },
      ],
    }));
  };

  const updateEducation = (id, field, value) => {
    setProfile((prev) => ({
      ...prev,
      education: prev.education.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  };

  const removeEducation = (id) => {
    setProfile((prev) => ({
      ...prev,
      education: prev.education.filter((item) => item.id !== id),
    }));
  };

  return (
    <form onSubmit={handleSave} className="max-w-7xl mx-auto space-y-6 pb-10">
      {/* HERO CARD */}
      <div className="bg-canvas rounded-2xl border border-border-hairline/80 shadow-[0_2px_12px_rgba(12,53,32,0.04)] overflow-hidden">
        <div className="relative h-32 sm:h-40 bg-linear-to-r from-brand-forest/20 via-emerald-100/70 to-amber-50/70 overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-25 pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(12,53,32,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(12,53,32,0.08) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />
        </div>

        {/* Profile Identity Row */}
        <div className="px-6 sm:px-8 pb-6 pt-0 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-end gap-5 -mt-12 sm:-mt-14 relative z-10">
            <div className="relative shrink-0 w-24 h-24 sm:w-28 sm:h-28">
              <div className="w-full h-full rounded-full border-4 border-canvas shadow-md bg-brand-forest text-white flex items-center justify-center overflow-hidden text-2xl font-bold">
                {avatarUrl ? (
                  <img
                    src={avatarUrl}
                    alt={profile.fullName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span>{initials}</span>
                )}
              </div>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                aria-label="Upload profile photo"
                className="absolute bottom-1 right-1 w-8 h-8 rounded-full bg-canvas border border-border-hairline shadow-sm flex items-center justify-center text-ink hover:text-brand-forest hover:border-brand-forest/40 transition-colors cursor-pointer"
              >
                <Camera className="w-4 h-4" />
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                className="hidden"
              />
            </div>

            <div className="pb-1 space-y-1 min-w-0">
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight truncate">
                  {profile.fullName}
                </h1>
                {isEditing && (
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-200/80">
                    Editing Mode
                  </span>
                )}
              </div>
              <p className="text-sm font-medium text-ink-secondary truncate">
                {profile.headline}
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-muted pt-0.5">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-brand-forest" />
                  {profile.location}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-brand-forest" />
                  {profile.email}
                </span>
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <Phone className="w-3.5 h-3.5 text-brand-forest" />
                  {profile.phone}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Completion Ring + Edit / Save Actions */}
          <div className="flex items-center gap-4 shrink-0 pt-2 lg:pt-4">
            <div className="relative w-18 h-18 shrink-0">
              <svg className="w-18 h-18 -rotate-90" viewBox="0 0 80 80">
                <circle
                  cx="40"
                  cy="40"
                  r={ringRadius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="7"
                  className="text-surface-muted"
                />
                <circle
                  cx="40"
                  cy="40"
                  r={ringRadius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  className="text-brand-kelly"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-mono text-sm font-bold text-ink tabular-nums leading-none">
                  {completion}%
                </span>
                <span className="text-[9px] text-ink-muted mt-0.5">Complete</span>
              </div>
            </div>

            {isEditing ? (
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={handleCancel}
                  className="!rounded-xl px-4"
                >
                  Cancel
                </Button>
                <Button type="submit" size="sm" className="!rounded-xl px-5 gap-2 shadow-sm">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Save Changes</span>
                </Button>
              </div>
            ) : (
              <Button
                type="button"
                size="sm"
                onClick={handleStartEdit}
                className="!rounded-xl px-5 gap-2 shadow-sm"
              >
                <Edit3 className="w-4 h-4" />
                <span>Edit Profile</span>
              </Button>
            )}
          </div>
        </div>
      </div>

      <DemoNotice />

      {/* 2-COLUMN BENTO BIO-DATA FORM */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT 8 COLUMNS */}
        <div className="lg:col-span-8 space-y-6">
          {/* Personal Information */}
          <section className="bg-canvas rounded-2xl border border-border-hairline/80 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6 sm:p-7 space-y-5">
            <h2 className="text-base font-bold text-ink">Personal Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {isEditing ? (
                <>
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
                    label="Current location"
                    value={profile.location}
                    onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                  />
                  <InputField
                    id="prof-dob"
                    label="Date of Birth"
                    type="date"
                    value={profile.dob}
                    onChange={(e) => setProfile({ ...profile, dob: e.target.value })}
                  />
                  <SelectField
                    id="prof-gender"
                    label="Gender"
                    value={profile.gender}
                    options={GENDER_OPTIONS}
                    onChange={(e) => setProfile({ ...profile, gender: e.target.value })}
                  />
                  <SelectField
                    id="prof-nationality"
                    label="Nationality"
                    value={profile.nationality}
                    options={NATIONALITY_OPTIONS}
                    onChange={(e) => setProfile({ ...profile, nationality: e.target.value })}
                  />
                  <SelectField
                    id="prof-work-auth"
                    label="Work Authorization"
                    value={profile.workAuthorization}
                    options={WORK_AUTH_OPTIONS}
                    onChange={(e) =>
                      setProfile({ ...profile, workAuthorization: e.target.value })
                    }
                  />
                  <SelectField
                    id="prof-exp-level"
                    label="Experience Level"
                    value={profile.experienceLevel}
                    options={EXPERIENCE_LEVEL_OPTIONS}
                    onChange={(e) => setProfile({ ...profile, experienceLevel: e.target.value })}
                  />
                </>
              ) : (
                [
                  { label: 'Full name', value: profile.fullName },
                  { label: 'Professional headline', value: profile.headline },
                  { label: 'Email', value: profile.email },
                  { label: 'Phone', value: profile.phone },
                  { label: 'Current location', value: profile.location },
                  { label: 'Date of Birth', value: profile.dob },
                  { label: 'Gender', value: profile.gender },
                  { label: 'Nationality', value: profile.nationality },
                  { label: 'Work Authorization', value: profile.workAuthorization },
                  { label: 'Experience Level', value: profile.experienceLevel },
                ].map((field) => (
                  <div
                    key={field.label}
                    className="p-3.5 rounded-xl bg-surface/60 border border-border-hairline/50"
                  >
                    <p className="text-[11px] font-medium text-ink-muted">{field.label}</p>
                    <p className="text-sm font-semibold text-ink mt-0.5">{field.value || '—'}</p>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* About, Skills & Languages */}
          <section className="bg-canvas rounded-2xl border border-border-hairline/80 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6 sm:p-7 space-y-5">
            <h2 className="text-base font-bold text-ink">About &amp; Skills</h2>

            {isEditing ? (
              <div className="space-y-1.5">
                <TextareaField
                  id="prof-summary"
                  label="Summary"
                  rows={3}
                  value={profile.experienceSummary}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      experienceSummary: e.target.value.slice(0, 500),
                    })
                  }
                />
                <p className="text-[11px] text-ink-muted text-right font-mono tabular-nums">
                  {profile.experienceSummary.length} / 500
                </p>
              </div>
            ) : (
              <p className="text-sm text-ink-secondary leading-relaxed">
                {profile.experienceSummary}
              </p>
            )}

            {/* Skills */}
            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-ink-secondary">Skills</p>
              <div className="flex flex-wrap items-center gap-2">
                {profile.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-surface border border-border-hairline text-ink"
                  >
                    <span>{skill}</span>
                    {isEditing && (
                      <button
                        type="button"
                        onClick={() =>
                          setProfile((prev) => ({
                            ...prev,
                            skills: prev.skills.filter((s) => s !== skill),
                          }))
                        }
                        aria-label={`Remove ${skill}`}
                        className="text-ink-muted hover:text-status-danger cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </span>
                ))}

                {isEditing &&
                  (showSkillInput ? (
                    <div className="inline-flex items-center gap-1.5">
                      <input
                        type="text"
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddSkill();
                          }
                        }}
                        placeholder="Skill name..."
                        autoFocus
                        className="px-3 py-1 text-xs rounded-full bg-canvas border border-brand-forest/40 focus:outline-none w-28"
                      />
                      <button
                        type="button"
                        onClick={handleAddSkill}
                        className="text-xs font-semibold text-brand-forest hover:underline cursor-pointer"
                      >
                        Add
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowSkillInput(true)}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border border-dashed border-border-hairline text-ink-muted hover:border-brand-forest hover:text-brand-forest transition-colors cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                      <span>Add skill</span>
                    </button>
                  ))}
              </div>
            </div>

            {/* Languages with Proficiency Dropdown */}
            <div className="pt-4 border-t border-border-hairline/70 space-y-2.5">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-ink-secondary">
                <Languages className="w-3.5 h-3.5 text-brand-forest" />
                <span>Languages</span>
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {profile.languages.map((lang) => (
                  <span
                    key={lang.name}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-50/70 border border-emerald-200/70 text-brand-forest"
                  >
                    <span>
                      {lang.name} ({lang.proficiency})
                    </span>
                    {isEditing && (
                      <button
                        type="button"
                        onClick={() =>
                          setProfile((prev) => ({
                            ...prev,
                            languages: prev.languages.filter((l) => l.name !== lang.name),
                          }))
                        }
                        aria-label={`Remove ${lang.name}`}
                        className="hover:text-status-danger cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </span>
                ))}

                {isEditing &&
                  (showLangInput ? (
                    <div className="inline-flex flex-wrap items-center gap-1.5">
                      <input
                        type="text"
                        value={newLangName}
                        onChange={(e) => setNewLangName(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddLanguage();
                          }
                        }}
                        placeholder="Language..."
                        autoFocus
                        className="px-3 py-1 text-xs rounded-full bg-canvas border border-brand-forest/40 focus:outline-none w-28"
                      />
                      <select
                        value={newLangLevel}
                        onChange={(e) => setNewLangLevel(e.target.value)}
                        className="px-2.5 py-1 text-xs rounded-full bg-canvas border border-border-hairline focus:border-brand-forest focus:outline-none"
                      >
                        {LANGUAGE_PROFICIENCY_OPTIONS.map((lvl) => (
                          <option key={lvl} value={lvl}>
                            {lvl}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={handleAddLanguage}
                        className="text-xs font-semibold text-brand-forest hover:underline cursor-pointer"
                      >
                        Add
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowLangInput(true)}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border border-dashed border-border-hairline text-ink-muted hover:border-brand-forest hover:text-brand-forest transition-colors cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                      <span>Add language</span>
                    </button>
                  ))}
              </div>
            </div>
          </section>

          {/* Work Experience */}
          <section className="bg-canvas rounded-2xl border border-border-hairline/80 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6 sm:p-7 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-ink">Work Experience</h2>
              {isEditing && (
                <button
                  type="button"
                  onClick={addExperience}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-brand-forest hover:underline cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add experience</span>
                </button>
              )}
            </div>

            <div className="space-y-3">
              {profile.experience.map((exp) =>
                isEditing ? (
                  <div
                    key={exp.id}
                    className="p-4 rounded-xl bg-surface/70 border border-border-hairline space-y-3"
                  >
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => removeExperience(exp.id)}
                        className="inline-flex items-center gap-1 text-xs text-status-danger hover:underline cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <InputField
                        label="Role / Title"
                        value={exp.role}
                        onChange={(e) => updateExperience(exp.id, 'role', e.target.value)}
                      />
                      <InputField
                        label="Company"
                        value={exp.company}
                        onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                      />
                      <InputField
                        label="Period"
                        value={exp.period}
                        onChange={(e) => updateExperience(exp.id, 'period', e.target.value)}
                      />
                      <InputField
                        label="Location"
                        value={exp.location}
                        onChange={(e) => updateExperience(exp.id, 'location', e.target.value)}
                      />
                    </div>
                    <TextareaField
                      label="Highlights"
                      rows={2}
                      value={exp.description}
                      onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                    />
                  </div>
                ) : (
                  <div
                    key={exp.id}
                    className="flex items-start gap-4 p-4 rounded-xl bg-surface/70 border border-border-hairline/60"
                  >
                    <div className="w-10 h-10 rounded-full bg-brand-forest/10 text-brand-forest flex items-center justify-center shrink-0">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <div className="min-w-0 space-y-1">
                      <p className="text-sm font-bold text-ink">{exp.role}</p>
                      <p className="text-xs font-medium text-brand-forest">
                        {exp.company} · {exp.location}
                      </p>
                      <p className="text-[11px] text-ink-muted tabular-nums">{exp.period}</p>
                      <p className="text-xs text-ink-secondary leading-relaxed pt-1">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                )
              )}
            </div>
          </section>

          {/* Projects */}
          <section className="bg-canvas rounded-2xl border border-border-hairline/80 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6 sm:p-7 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-ink">Featured Projects</h2>
              {isEditing && (
                <button
                  type="button"
                  onClick={addProject}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-brand-forest hover:underline cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add project</span>
                </button>
              )}
            </div>

            <div className="space-y-3">
              {profile.projects.map((proj) =>
                isEditing ? (
                  <div
                    key={proj.id}
                    className="p-4 rounded-xl bg-surface/70 border border-border-hairline space-y-3"
                  >
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => removeProject(proj.id)}
                        className="inline-flex items-center gap-1 text-xs text-status-danger hover:underline cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <InputField
                        label="Project title"
                        value={proj.title}
                        onChange={(e) => updateProject(proj.id, 'title', e.target.value)}
                      />
                      <InputField
                        label="Tech stack"
                        value={proj.stack}
                        onChange={(e) => updateProject(proj.id, 'stack', e.target.value)}
                      />
                    </div>
                    <InputField
                      label="Project URL"
                      value={proj.link}
                      onChange={(e) => updateProject(proj.id, 'link', e.target.value)}
                    />
                    <TextareaField
                      label="Description"
                      rows={2}
                      value={proj.description}
                      onChange={(e) => updateProject(proj.id, 'description', e.target.value)}
                    />
                  </div>
                ) : (
                  <div
                    key={proj.id}
                    className="flex items-start gap-4 p-4 rounded-xl bg-surface/70 border border-border-hairline/60"
                  >
                    <div className="w-10 h-10 rounded-full bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                      <FolderGit2 className="w-5 h-5" />
                    </div>
                    <div className="min-w-0 space-y-1">
                      <p className="text-sm font-bold text-ink">{proj.title}</p>
                      <p className="text-[11px] font-medium text-brand-forest">{proj.stack}</p>
                      <p className="text-xs text-ink-secondary leading-relaxed">
                        {proj.description}
                      </p>
                      {proj.link && (
                        <a
                          href={proj.link}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-block text-[11px] font-semibold text-brand-forest hover:underline pt-0.5"
                        >
                          {proj.link}
                        </a>
                      )}
                    </div>
                  </div>
                )
              )}
            </div>
          </section>

          {/* Education */}
          <section className="bg-canvas rounded-2xl border border-border-hairline/80 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6 sm:p-7 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-ink">Education</h2>
              {isEditing && (
                <button
                  type="button"
                  onClick={addEducation}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-brand-forest hover:underline cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add education</span>
                </button>
              )}
            </div>

            <div className="space-y-3">
              {profile.education.map((ed) =>
                isEditing ? (
                  <div
                    key={ed.id}
                    className="p-4 rounded-xl bg-surface/70 border border-border-hairline space-y-3"
                  >
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => removeEducation(ed.id)}
                        className="inline-flex items-center gap-1 text-xs text-status-danger hover:underline cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <InputField
                        label="Degree"
                        value={ed.degree}
                        onChange={(e) => updateEducation(ed.id, 'degree', e.target.value)}
                      />
                      <InputField
                        label="Institution"
                        value={ed.institution}
                        onChange={(e) => updateEducation(ed.id, 'institution', e.target.value)}
                      />
                      <InputField
                        label="Period"
                        value={ed.period}
                        onChange={(e) => updateEducation(ed.id, 'period', e.target.value)}
                      />
                      <InputField
                        label="Grade / CGPA"
                        value={ed.grade}
                        onChange={(e) => updateEducation(ed.id, 'grade', e.target.value)}
                      />
                    </div>
                  </div>
                ) : (
                  <div
                    key={ed.id}
                    className="flex items-start gap-4 p-4 rounded-xl bg-surface/70 border border-border-hairline/60"
                  >
                    <div className="w-10 h-10 rounded-full bg-emerald-50 text-brand-forest flex items-center justify-center shrink-0">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-ink">{ed.degree}</p>
                      <p className="text-xs text-ink-secondary mt-0.5">
                        {ed.institution} · {ed.period}
                      </p>
                      <p className="text-xs text-ink-muted mt-0.5">{ed.grade}</p>
                    </div>
                  </div>
                )
              )}
            </div>
          </section>
        </div>

        {/* RIGHT 4 COLUMNS: Sticky Sidebar */}
        <aside className="lg:col-span-4 lg:sticky lg:top-8 space-y-6">
          {/* Resume & Links Card */}
          <div className="bg-canvas rounded-2xl border border-border-hairline/80 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6 space-y-6">
            <div className="space-y-3">
              <h2 className="text-base font-bold text-ink">Resume &amp; Links</h2>
              <div className="p-4 rounded-xl bg-surface border border-border-hairline/70 space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-emerald-100/80 text-brand-forest flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink truncate">
                      {demoCandidateProfile.resume.fileName}
                    </p>
                    <p className="text-[11px] text-ink-muted tabular-nums mt-0.5">
                      {demoCandidateProfile.resume.fileSize} · Updated{' '}
                      {demoCandidateProfile.resume.updatedAt}
                    </p>
                    <span className="inline-block mt-2 px-2 py-0.5 rounded-md text-[10px] font-semibold bg-amber-50 text-amber-800 border border-amber-200/80">
                      {demoCandidateProfile.resume.storageStatus}
                    </span>
                  </div>
                </div>

                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  className="w-full !rounded-xl gap-2"
                  onClick={() =>
                    notify('Resume upload is deferred to Phase 2 S3 integration.', 'info')
                  }
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Replace Resume</span>
                </Button>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-5 border-t border-border-hairline/70 space-y-3.5">
              <p className="text-xs font-semibold text-ink-secondary">
                Social &amp; Professional Links
              </p>

              {[
                { key: 'linkedin', label: 'LinkedIn', icon: Linkedin },
                { key: 'github', label: 'GitHub', icon: Github },
                { key: 'portfolio', label: 'Portfolio', icon: Globe },
              ].map(({ key, label, icon: Icon }) => (
                <div key={key}>
                  <label
                    htmlFor={`prof-${key}`}
                    className="flex items-center gap-1.5 text-xs font-medium text-ink-secondary mb-1"
                  >
                    <Icon className="w-3.5 h-3.5 text-brand-forest" />
                    <span>{label}</span>
                  </label>
                  {isEditing ? (
                    <input
                      id={`prof-${key}`}
                      type="text"
                      value={profile[key]}
                      onChange={(e) => setProfile({ ...profile, [key]: e.target.value })}
                      className="w-full px-3 py-2 text-xs bg-surface border border-border-hairline rounded-lg focus:border-brand-forest focus:bg-canvas focus:outline-none transition-colors"
                    />
                  ) : (
                    <a
                      href={profile[key]}
                      target="_blank"
                      rel="noreferrer"
                      className="block truncate text-xs text-brand-forest hover:underline px-3 py-2 rounded-lg bg-surface/60 border border-border-hairline/50"
                    >
                      {profile[key]}
                    </a>
                  )}
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-border-hairline/70 flex items-center gap-2 text-xs text-ink-muted">
              <CheckCircle2 className="w-3.5 h-3.5 text-brand-forest shrink-0" />
              <span>All links verified · Last synced today</span>
            </div>
          </div>

          {/* Career Preferences Card with Dropdowns */}
          <div className="bg-canvas rounded-2xl border border-border-hairline/80 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-brand-forest" />
              <h2 className="text-base font-bold text-ink">Career Preferences</h2>
            </div>

            <div className="space-y-3 text-xs">
              {[
                { key: 'workMode', label: 'Preferred Work Mode', options: WORK_MODE_OPTIONS },
                { key: 'employmentType', label: 'Role Type', options: EMPLOYMENT_TYPE_OPTIONS },
                { key: 'noticePeriod', label: 'Notice Period', options: NOTICE_PERIOD_OPTIONS },
                { key: 'relocate', label: 'Relocation', options: RELOCATE_OPTIONS },
                { key: 'expectedCtc', label: 'Expected CTC', options: EXPECTED_CTC_OPTIONS },
              ].map(({ key, label, options }) => (
                <div key={key}>
                  <p className="text-ink-muted mb-1">{label}</p>
                  {isEditing ? (
                    <select
                      value={profile.preferences[key]}
                      onChange={(e) =>
                        setProfile((prev) => ({
                          ...prev,
                          preferences: { ...prev.preferences, [key]: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 text-xs bg-surface border border-border-hairline rounded-lg text-ink focus:border-brand-forest focus:bg-canvas focus:outline-none"
                    >
                      {options.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <p className="font-semibold text-ink">{profile.preferences[key]}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </form>
  );
}

export default CandidateProfilePage;