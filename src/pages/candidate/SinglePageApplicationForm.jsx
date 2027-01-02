import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Building2,
  Check,
  CheckCircle2,
  FileText,
  MapPin,
  ShieldCheck,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import { InputField, SelectField, TextareaField } from '../../components/forms/FormField';
import Button from '../../components/common/Button';
import DemoNotice from '../../components/feedback/DemoNotice';
import { demoJobs } from '../../data/mock/jobsData';
import { demoCandidateProfile } from '../../data/mock/candidateData';
import { useApp } from '../../context/AppContext';

const SECTIONS = [
  { id: 'sec-personal', num: '01', title: 'Personal & Contact' },
  { id: 'sec-education', num: '02', title: 'Education' },
  { id: 'sec-experience', num: '03', title: 'Experience & Skills' },
  { id: 'sec-resume', num: '04', title: 'Resume Upload' },
  { id: 'sec-links', num: '05', title: 'Portfolio & Note' },
  { id: 'sec-submit', num: '06', title: 'Declaration & Submit' },
];

export function SinglePageApplicationForm() {
  const { jobId } = useParams();
  const { notify } = useApp();
  const job = demoJobs.find((j) => String(j.id) === String(jobId)) || demoJobs[0];

  const [form, setForm] = useState({
    fullName: demoCandidateProfile.fullName,
    email: demoCandidateProfile.email,
    phone: demoCandidateProfile.phone,
    location: demoCandidateProfile.location,
    degree: 'B.Tech in Computer Science',
    institution: 'National Institute of Technology (Demo University)',
    graduationYear: '2025',
    experienceLevel: job.experience_level,
    currentRole: 'Junior Frontend Engineer',
    skills: demoCandidateProfile.skills.join(', '),
    linkedin: demoCandidateProfile.links.linkedin,
    github: demoCandidateProfile.links.github,
    portfolio: demoCandidateProfile.links.portfolio,
    coverNote: '',
    consent: false,
  });

  const [selectedFile, setSelectedFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [errors, setErrors] = useState({});
  const [validatedDemo, setValidatedDemo] = useState(false);

  // Selected / active level in the left progress rail
  const [activeSectionId, setActiveSectionId] = useState('sec-personal');
  // Floating point animations flying from completed card -> left rail badge
  const [flyingPoints, setFlyingPoints] = useState([]);
  // Brief pulse when a point lands on a sidebar level
  const [pulsingId, setPulsingId] = useState(null);

  const sectionRefs = useRef({});
  const navRefs = useRef({});
  const prevStatusRef = useRef(null);

  // Live completion state per level
  const sectionStatus = useMemo(() => {
    return {
      'sec-personal': Boolean(
        form.fullName.trim() && form.email.includes('@') && form.phone.trim()
      ),
      'sec-education': Boolean(
        form.degree.trim() && form.institution.trim() && form.graduationYear.trim()
      ),
      'sec-experience': Boolean(form.experienceLevel && form.skills.trim()),
      'sec-resume': Boolean(selectedFile),
      'sec-links': Boolean(
        form.linkedin.trim() ||
          form.github.trim() ||
          form.portfolio.trim() ||
          form.coverNote.trim()
      ),
      'sec-submit': Boolean(form.consent),
    };
  }, [form, selectedFile]);

  // Launch a glowing point from the finished section card to its left sidebar badge
  const launchPointToNav = (secId) => {
    const sourceEl = sectionRefs.current[secId];
    const targetEl = navRefs.current[secId];
    if (!sourceEl || !targetEl) {
      setActiveSectionId(secId);
      return;
    }

    const sRect = sourceEl.getBoundingClientRect();
    const tRect = targetEl.getBoundingClientRect();

    const startX = sRect.left + 44;
    const startY = sRect.top + 36;
    const endX = tRect.left + tRect.width / 2;
    const endY = tRect.top + tRect.height / 2;

    const pointId = `${secId}-${Date.now()}`;

    setFlyingPoints((prev) => [
      ...prev,
      { id: pointId, x: startX, y: startY, endX, endY, flying: false },
    ]);

    // Trigger CSS transition on the next paint
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setFlyingPoints((prev) =>
          prev.map((p) => (p.id === pointId ? { ...p, flying: true } : p))
        );
      });
    });

    // When the point arrives at the left rail: select & pulse that level
    window.setTimeout(() => {
      setFlyingPoints((prev) => prev.filter((p) => p.id !== pointId));
      setActiveSectionId(secId);
      setPulsingId(secId);
      window.setTimeout(() => {
        setPulsingId((curr) => (curr === secId ? null : curr));
      }, 650);
    }, 680);
  };

  // Watch for any level transitioning from incomplete -> complete
  useEffect(() => {
    if (!prevStatusRef.current) {
      prevStatusRef.current = sectionStatus;
      return;
    }
    SECTIONS.forEach((sec) => {
      const wasDone = prevStatusRef.current[sec.id];
      const isDone = sectionStatus[sec.id];
      if (!wasDone && isDone) {
        launchPointToNav(sec.id);
      }
    });
    prevStatusRef.current = sectionStatus;
  }, [sectionStatus]);

  const completedCount = Object.values(sectionStatus).filter(Boolean).length;
  const completionPct = Math.round((completedCount / SECTIONS.length) * 100);

  const processFile = (file) => {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, resume: 'Please choose a file under 5 MB.' }));
      return;
    }
    setErrors((prev) => ({ ...prev, resume: undefined }));
    setSelectedFile({
      name: file.name,
      size: `${(file.size / 1024).toFixed(1)} KB`,
    });
  };

  const handleFileChange = (e) => processFile(e.target.files?.[0]);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    processFile(e.dataTransfer.files?.[0]);
  };

  const scrollToSection = (id) => {
    setActiveSectionId(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required.';
    if (!form.email.includes('@')) next.email = 'Valid email is required.';
    if (!form.phone.trim()) next.phone = 'Phone number is required.';
    if (!form.skills.trim()) next.skills = 'List at least one skill.';
    if (!form.consent) next.consent = 'Please confirm the declaration checkbox.';
    setErrors(next);
    if (Object.keys(next).length) {
      notify('Please review the highlighted fields in the form.', 'warning');
      return;
    }
    setValidatedDemo(true);
    notify(
      'Form validated locally. No application or resume was uploaded (Phase 1 demo mode).',
      'info'
    );
  };

  return (
    <div className="max-w-7xl mx-auto pb-12 space-y-6">
      {/* Flying Green Points Layer */}
      <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
        {flyingPoints.map((pt) => (
          <span
            key={pt.id}
            style={{
              left: 0,
              top: 0,
              transform: pt.flying
                ? `translate(${pt.endX - 8}px, ${pt.endY - 8}px) scale(0.75)`
                : `translate(${pt.x - 8}px, ${pt.y - 8}px) scale(1.25)`,
              opacity: pt.flying ? 0.9 : 1,
              transition:
                'transform 650ms cubic-bezier(0.22, 1, 0.36, 1), opacity 650ms ease',
            }}
            className="absolute w-4 h-4 rounded-full bg-brand-forest shadow-[0_0_0_5px_rgba(12,53,32,0.18),0_0_16px_rgba(12,53,32,0.45)] flex items-center justify-center"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
          </span>
        ))}
      </div>

      {/* Top Breadcrumb */}
      <Link
        to={`/jobs/${job.id}`}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-brand-forest transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to role details</span>
      </Link>

      {/* Main Asymmetric Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT STICKY RAIL: Role Ticket + Live Level Progress */}
        <aside className="lg:col-span-4 lg:sticky lg:top-8 space-y-5">
          {/* Role Ticket Card */}
          <div className="rounded-3xl bg-brand-forest text-white p-6 shadow-[0_12px_32px_rgba(12,53,32,0.16)] space-y-5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-white/15 text-white">
                <Sparkles className="w-3 h-3" />
                Applying Now
              </span>
              <span className="font-mono text-xs text-white/75 tabular-nums">
                {completionPct}% ready
              </span>
            </div>

            <div>
              <h1 className="text-xl sm:text-2xl font-bold leading-snug">{job.title}</h1>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-white/80 mt-2">
                <span className="inline-flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5" />
                  {job.department_name}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {job.location}
                </span>
              </div>
            </div>

            {/* Live Progress Bar */}
            <div className="space-y-1.5 pt-2 border-t border-white/15">
              <div className="flex items-center justify-between text-[11px] text-white/75">
                <span>Application progress</span>
                <span className="font-mono tabular-nums">
                  {completedCount} / {SECTIONS.length} levels
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full rounded-full bg-white transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ width: `${completionPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Interactive Level Progress Menu */}
          <nav className="bg-canvas rounded-2xl border border-border-hairline/80 p-2.5 shadow-[0_1px_3px_rgba(0,0,0,0.03)] space-y-1">
            {SECTIONS.map((sec) => {
              const done = sectionStatus[sec.id];
              const isSelected = activeSectionId === sec.id;
              const isPulsing = pulsingId === sec.id;

              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => scrollToSection(sec.id)}
                  className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-200 cursor-pointer group ${
                    isSelected
                      ? 'bg-brand-forest/8 border border-brand-forest/20'
                      : 'border border-transparent hover:bg-surface/80'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      ref={(el) => {
                        navRefs.current[sec.id] = el;
                      }}
                      className={`w-6 h-6 rounded-full flex items-center justify-center font-mono text-[10px] font-bold shrink-0 transition-all duration-300 ${
                        done
                          ? 'bg-brand-forest text-white'
                          : isSelected
                          ? 'bg-canvas border-2 border-brand-forest text-brand-forest'
                          : 'bg-surface border border-border-hairline text-ink-muted group-hover:border-brand-forest/40'
                      } ${
                        isPulsing
                          ? 'scale-125 shadow-[0_0_0_6px_rgba(12,53,32,0.18)]'
                          : ''
                      }`}
                    >
                      {done ? <Check className="w-3 h-3 stroke-[2.5]" /> : sec.num}
                    </span>
                    <span
                      className={`text-xs truncate ${
                        isSelected
                          ? 'font-bold text-brand-forest'
                          : done
                          ? 'font-semibold text-ink'
                          : 'font-medium text-ink-secondary group-hover:text-ink'
                      }`}
                    >
                      {sec.title}
                    </span>
                  </div>

                  <span
                    className={`text-[10px] font-semibold uppercase tracking-wider shrink-0 ${
                      done ? 'text-brand-forest' : isSelected ? 'text-ink' : 'text-ink-muted'
                    }`}
                  >
                    {done ? 'Done' : isSelected ? 'Active' : 'Open'}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Privacy Note */}
          <div className="flex items-start gap-2.5 px-4 py-3 rounded-2xl bg-surface/70 border border-border-hairline/60 text-xs text-ink-secondary">
            <ShieldCheck className="w-4 h-4 text-brand-forest shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              Your details stay strictly in your browser during Phase 1 preview.
            </p>
          </div>
        </aside>

        {/* RIGHT 8 COLUMNS: Level-by-Level Form Canvas */}
        <form onSubmit={handleSubmit} noValidate className="lg:col-span-8 space-y-6">
          <DemoNotice message="Phase 1 Demonstration Form — All sections validate locally in your browser. Resumes are previewed only and are NOT uploaded to AWS S3 or submitted to a database." />

          {validatedDemo && (
            <div className="p-5 rounded-2xl bg-brand-forest/8 border border-brand-forest/25 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-brand-forest shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-bold text-ink">Client-side validation passed (demo only)</p>
                <p className="text-ink-secondary mt-0.5">
                  This submission was intentionally not sent to any backend server. Database
                  persistence and AWS S3 signed uploads will be connected in Phase 2.
                </p>
              </div>
            </div>
          )}

          {/* 01. Personal & Contact */}
          <section
            id="sec-personal"
            ref={(el) => {
              sectionRefs.current['sec-personal'] = el;
            }}
            onFocusCapture={() => setActiveSectionId('sec-personal')}
            className={`scroll-mt-8 bg-canvas rounded-3xl border shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6 sm:p-8 space-y-5 transition-colors ${
              activeSectionId === 'sec-personal'
                ? 'border-brand-forest/35'
                : 'border-border-hairline/80'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-bold text-brand-forest bg-brand-forest/10 px-2.5 py-1 rounded-lg">
                01
              </span>
              <div>
                <h2 className="text-lg font-bold text-ink">Personal &amp; contact details</h2>
                <p className="text-xs text-ink-muted">How our hiring team can reach you</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField
                id="app-name"
                label="Full name"
                required
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                error={errors.fullName}
              />
              <InputField
                id="app-email"
                label="Email address"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                error={errors.email}
              />
              <InputField
                id="app-phone"
                label="Phone number"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                error={errors.phone}
              />
              <InputField
                id="app-location"
                label="Current city"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
              />
            </div>
          </section>

          {/* 02. Education */}
          <section
            id="sec-education"
            ref={(el) => {
              sectionRefs.current['sec-education'] = el;
            }}
            onFocusCapture={() => setActiveSectionId('sec-education')}
            className={`scroll-mt-8 bg-canvas rounded-3xl border shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6 sm:p-8 space-y-5 transition-colors ${
              activeSectionId === 'sec-education'
                ? 'border-brand-forest/35'
                : 'border-border-hairline/80'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-bold text-brand-forest bg-brand-forest/10 px-2.5 py-1 rounded-lg">
                02
              </span>
              <div>
                <h2 className="text-lg font-bold text-ink">Educational qualifications</h2>
                <p className="text-xs text-ink-muted">Your highest degree and institution</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <InputField
                id="app-degree"
                label="Highest degree"
                value={form.degree}
                onChange={(e) => setForm({ ...form, degree: e.target.value })}
              />
              <InputField
                id="app-inst"
                label="Institution"
                value={form.institution}
                onChange={(e) => setForm({ ...form, institution: e.target.value })}
              />
              <InputField
                id="app-grad"
                label="Graduation year"
                value={form.graduationYear}
                onChange={(e) => setForm({ ...form, graduationYear: e.target.value })}
              />
            </div>
          </section>

          {/* 03. Experience & Skills */}
          <section
            id="sec-experience"
            ref={(el) => {
              sectionRefs.current['sec-experience'] = el;
            }}
            onFocusCapture={() => setActiveSectionId('sec-experience')}
            className={`scroll-mt-8 bg-canvas rounded-3xl border shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6 sm:p-8 space-y-5 transition-colors ${
              activeSectionId === 'sec-experience'
                ? 'border-brand-forest/35'
                : 'border-border-hairline/80'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-bold text-brand-forest bg-brand-forest/10 px-2.5 py-1 rounded-lg">
                03
              </span>
              <div>
                <h2 className="text-lg font-bold text-ink">Experience &amp; skills</h2>
                <p className="text-xs text-ink-muted">Share your background and core toolkit</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <SelectField
                id="app-exp-level"
                label="Experience category"
                value={form.experienceLevel}
                onChange={(e) => setForm({ ...form, experienceLevel: e.target.value })}
                options={['Fresher', 'Experienced', 'Intern']}
              />
              <InputField
                id="app-role"
                label="Most recent role / title"
                value={form.currentRole}
                onChange={(e) => setForm({ ...form, currentRole: e.target.value })}
              />
            </div>
            <InputField
              id="app-skills"
              label="Key skills"
              required
              hint="Comma-separated list of technologies or tools."
              value={form.skills}
              onChange={(e) => setForm({ ...form, skills: e.target.value })}
              error={errors.skills}
            />
          </section>

          {/* 04. Resume Upload Preview (Drag & Drop) */}
          <section
            id="sec-resume"
            ref={(el) => {
              sectionRefs.current['sec-resume'] = el;
            }}
            onClick={() => setActiveSectionId('sec-resume')}
            className={`scroll-mt-8 bg-canvas rounded-3xl border shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6 sm:p-8 space-y-4 transition-colors ${
              activeSectionId === 'sec-resume'
                ? 'border-brand-forest/35'
                : 'border-border-hairline/80'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-bold text-brand-forest bg-brand-forest/10 px-2.5 py-1 rounded-lg">
                04
              </span>
              <div>
                <h2 className="text-lg font-bold text-ink">Resume selection</h2>
                <p className="text-xs text-ink-muted">PDF or DOCX up to 5 MB (local preview)</p>
              </div>
            </div>

            <label
              htmlFor="app-resume"
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-9 text-center cursor-pointer transition-all ${
                isDragging
                  ? 'border-brand-forest bg-brand-forest/[0.06]'
                  : 'border-border-strong/80 hover:border-brand-forest bg-surface/60 hover:bg-brand-forest/[0.03]'
              }`}
            >
              <div className="w-12 h-12 rounded-2xl bg-brand-forest/10 text-brand-forest flex items-center justify-center mb-3">
                <Upload className="w-5 h-5" />
              </div>
              <span className="text-sm font-semibold text-ink">
                Drop your resume here, or{' '}
                <span className="text-brand-forest underline">browse</span>
              </span>
              <span className="text-xs text-ink-muted mt-1">
                Selected file stays on your device — S3 upload is disabled in Phase 1.
              </span>
              <input
                id="app-resume"
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
                className="sr-only"
              />
            </label>

            {errors.resume && <p className="text-xs text-ink font-medium">{errors.resume}</p>}

            {selectedFile && (
              <div className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-brand-forest/[0.04] border border-brand-forest/20 text-sm">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-brand-forest text-white flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-ink truncate">{selectedFile.name}</p>
                    <p className="text-[11px] font-mono text-ink-muted tabular-nums">
                      {selectedFile.size} · Ready locally
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedFile(null)}
                  aria-label="Remove resume"
                  className="p-2 rounded-lg text-ink-muted hover:text-brand-forest hover:bg-canvas transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}
          </section>

          {/* 05. Portfolio & Notes */}
          <section
            id="sec-links"
            ref={(el) => {
              sectionRefs.current['sec-links'] = el;
            }}
            onFocusCapture={() => setActiveSectionId('sec-links')}
            className={`scroll-mt-8 bg-canvas rounded-3xl border shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6 sm:p-8 space-y-5 transition-colors ${
              activeSectionId === 'sec-links'
                ? 'border-brand-forest/35'
                : 'border-border-hairline/80'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-bold text-brand-forest bg-brand-forest/10 px-2.5 py-1 rounded-lg">
                05
              </span>
              <div>
                <h2 className="text-lg font-bold text-ink">Portfolio links &amp; note</h2>
                <p className="text-xs text-ink-muted">Optional links to showcase your work</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <InputField
                id="app-linkedin"
                label="LinkedIn URL"
                value={form.linkedin}
                onChange={(e) => setForm({ ...form, linkedin: e.target.value })}
              />
              <InputField
                id="app-github"
                label="GitHub URL"
                value={form.github}
                onChange={(e) => setForm({ ...form, github: e.target.value })}
              />
              <InputField
                id="app-portfolio"
                label="Portfolio URL"
                value={form.portfolio}
                onChange={(e) => setForm({ ...form, portfolio: e.target.value })}
              />
            </div>
            <TextareaField
              id="app-cover"
              label="Additional note (optional)"
              rows={3}
              placeholder="Share a brief project highlight or why this role interests you..."
              value={form.coverNote}
              onChange={(e) => setForm({ ...form, coverNote: e.target.value })}
            />
          </section>

          {/* 06. Declaration & Submit */}
          <section
            id="sec-submit"
            ref={(el) => {
              sectionRefs.current['sec-submit'] = el;
            }}
            onClick={() => setActiveSectionId('sec-submit')}
            className={`scroll-mt-8 bg-canvas rounded-3xl border shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-6 sm:p-8 space-y-5 transition-colors ${
              activeSectionId === 'sec-submit'
                ? 'border-brand-forest/35'
                : 'border-border-hairline/80'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-bold text-brand-forest bg-brand-forest/10 px-2.5 py-1 rounded-lg">
                06
              </span>
              <div>
                <h2 className="text-lg font-bold text-ink">Review &amp; declaration</h2>
                <p className="text-xs text-ink-muted">Confirm details before local validation</p>
              </div>
            </div>

            <label className="flex items-start gap-3 p-4 rounded-2xl bg-surface/70 border border-border-hairline/70 cursor-pointer hover:border-brand-forest/30 transition-colors">
              <input
                type="checkbox"
                checked={form.consent}
                onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                className="mt-1 w-4 h-4 accent-brand-forest rounded shrink-0"
              />
              <span className="text-sm text-ink-secondary leading-relaxed">
                I confirm the information entered above is accurate for this Phase 1
                demonstration preview and understand no data is transmitted to a live backend.
              </span>
            </label>
            {errors.consent && <p className="text-xs text-ink font-medium">{errors.consent}</p>}

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <Link to={`/jobs/${job.id}`}>
                <Button variant="secondary" className="!rounded-full px-5">
                  Cancel
                </Button>
              </Link>
              <Button type="submit" size="lg" className="!rounded-full px-7 shadow-sm">
                Validate Application (Demo)
              </Button>
            </div>
          </section>
        </form>
      </div>
    </div>
  );
}

export default SinglePageApplicationForm;