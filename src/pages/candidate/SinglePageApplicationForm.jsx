import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Upload, FileText, CheckCircle2 } from 'lucide-react';
import { InputField, SelectField, TextareaField } from '../../components/forms/FormField';
import Button from '../../components/common/Button';
import DemoNotice from '../../components/feedback/DemoNotice';
import { demoJobs } from '../../data/mock/jobsData';
import { demoCandidateProfile } from '../../data/mock/candidateData';
import { useApp } from '../../context/AppContext';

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
  const [errors, setErrors] = useState({});
  const [validatedDemo, setValidatedDemo] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, resume: 'Please choose a file under 5 MB.' }));
      return;
    }
    setErrors((prev) => ({ ...prev, resume: undefined }));
    setSelectedFile({ name: file.name, size: `${(file.size / 1024).toFixed(1)} KB` });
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
    <div className="max-w-4xl space-y-6">
      <Link
        to={`/jobs/${job.id}`}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-brand-forest"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to role details</span>
      </Link>

      <div>
        <p className="text-xs font-semibold text-brand-forest mb-1">Single-Page Application</p>
        <h1 className="text-2xl sm:text-3xl font-bold text-ink">{job.title}</h1>
        <p className="text-sm text-ink-secondary mt-1">
          {job.department_name} · {job.location} · {job.work_mode}
        </p>
      </div>

      <DemoNotice message="Phase 1 Demonstration Form — All sections validate locally in your browser. Resumes are previewed only and are NOT uploaded to AWS S3 or submitted to a database." />

      {validatedDemo && (
        <div className="p-5 rounded-2xl bg-status-success-bg border border-brand-forest/20 flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-brand-forest shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-semibold text-ink">Client-side validation passed (demo only)</p>
            <p className="text-ink-secondary mt-0.5">
              This submission was intentionally not sent to any backend server. Database persistence and AWS S3 signed uploads will be connected in Phase 2.
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="bg-canvas gn-hairline rounded-2xl divide-y divide-border-hairline">
        {/* 1. Personal & Contact */}
        <section className="p-6 sm:p-8 space-y-5">
          <h2 className="text-lg font-semibold text-ink">01. Personal & contact details</h2>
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

        {/* 2. Education */}
        <section className="p-6 sm:p-8 space-y-5">
          <h2 className="text-lg font-semibold text-ink">02. Educational qualifications</h2>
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

        {/* 3. Experience & Skills */}
        <section className="p-6 sm:p-8 space-y-5">
          <h2 className="text-lg font-semibold text-ink">03. Experience & skills</h2>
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

        {/* 4. Resume Upload Preview */}
        <section className="p-6 sm:p-8 space-y-4">
          <h2 className="text-lg font-semibold text-ink">04. Resume selection (local preview)</h2>
          <label
            htmlFor="app-resume"
            className="flex flex-col items-center justify-center border border-dashed border-border-strong hover:border-brand-forest bg-surface rounded-xl p-8 text-center cursor-pointer transition-colors"
          >
            <Upload className="w-6 h-6 text-brand-forest mb-2" />
            <span className="text-sm font-medium text-ink">
              Choose PDF or DOCX file (max 5 MB)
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
          {errors.resume && <p className="text-xs text-status-danger">{errors.resume}</p>}
          {selectedFile && (
            <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-surface gn-hairline text-sm">
              <div className="flex items-center gap-2.5 min-w-0">
                <FileText className="w-4 h-4 text-brand-forest shrink-0" />
                <span className="font-medium text-ink truncate">{selectedFile.name}</span>
                <span className="text-xs text-ink-muted tabular-nums shrink-0">{selectedFile.size}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedFile(null)}
                className="text-xs font-medium text-status-danger hover:underline cursor-pointer"
              >
                Remove
              </button>
            </div>
          )}
        </section>

        {/* 5. Portfolio & Notes */}
        <section className="p-6 sm:p-8 space-y-5">
          <h2 className="text-lg font-semibold text-ink">05. Portfolio links & additional notes</h2>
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
            placeholder="Share a brief project highlight or why this role interests you..."
            value={form.coverNote}
            onChange={(e) => setForm({ ...form, coverNote: e.target.value })}
          />
        </section>

        {/* 6. Declaration & Submit */}
        <section className="p-6 sm:p-8 space-y-5">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={form.consent}
              onChange={(e) => setForm({ ...form, consent: e.target.checked })}
              className="mt-1 w-4 h-4 accent-brand-forest rounded"
            />
            <span className="text-sm text-ink-secondary leading-relaxed">
              I confirm the information entered above is accurate for this Phase 1 demonstration preview and understand no data is transmitted to a live backend.
            </span>
          </label>
          {errors.consent && <p className="text-xs text-status-danger">{errors.consent}</p>}

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <Link to={`/jobs/${job.id}`}>
              <Button variant="secondary">Cancel</Button>
            </Link>
            <Button type="submit" size="lg">
              Validate Application (Demo)
            </Button>
          </div>
        </section>
      </form>
    </div>
  );
}

export default SinglePageApplicationForm;
