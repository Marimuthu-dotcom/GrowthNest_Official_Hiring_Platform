import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { InputField } from '../../components/forms/FormField';
import Button from '../../components/common/Button';
import DemoNotice from '../../components/feedback/DemoNotice';
import { useApp } from '../../context/AppContext';

export function RegisterPage() {
  const { notify } = useApp();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});

  const strength = useMemo(() => {
    const p = form.password;
    let score = 0;
    if (p.length >= 8) score += 1;
    if (/[A-Z]/.test(p)) score += 1;
    if (/[0-9]/.test(p)) score += 1;
    if (/[^A-Za-z0-9]/.test(p)) score += 1;
    return score;
  }, [form.password]);

  const strengthLabel = ['Too short', 'Weak', 'Fair', 'Good', 'Strong'][strength];

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Full name is required.';
    if (!form.email.includes('@')) next.email = 'Enter a valid email address.';
    if (form.password.length < 8) next.password = 'Password must be at least 8 characters.';
    if (form.confirm !== form.password) next.confirm = 'Passwords do not match.';
    setErrors(next);
    if (Object.keys(next).length) return;
    notify('Registration validated locally. Account creation is deferred to Phase 2 backend auth.', 'warning');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight mb-1.5">
          Candidate registration
        </h1>
        <p className="text-sm text-ink-muted">
          Create a candidate profile to apply for GrowthNest roles. HR and Admin accounts are provisioned internally only.
        </p>
      </div>

      <DemoNotice message="UI Preview Only — No account is created in a database during Phase 1." />

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <InputField
          id="reg-name"
          label="Full name"
          placeholder="Your full name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          error={errors.name}
          required
        />
        <InputField
          id="reg-email"
          label="Email address"
          type="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          error={errors.email}
          required
        />
        <div>
          <InputField
            id="reg-password"
            label="Password"
            type="password"
            placeholder="Minimum 8 characters"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            error={errors.password}
            required
          />
          {form.password && (
            <div className="mt-2 space-y-1">
              <div className="flex gap-1">
                {[1, 2, 3, 4].map((lvl) => (
                  <span
                    key={lvl}
                    className={`h-1 flex-1 rounded-full ${
                      strength >= lvl
                        ? strength <= 2
                          ? 'bg-brand-ochre'
                          : 'bg-brand-kelly'
                        : 'bg-border-hairline'
                    }`}
                  />
                ))}
              </div>
              <p className="text-xs text-ink-muted">Strength: {strengthLabel}</p>
            </div>
          )}
        </div>
        <InputField
          id="reg-confirm"
          label="Confirm password"
          type="password"
          placeholder="Re-enter password"
          value={form.confirm}
          onChange={(e) => setForm({ ...form, confirm: e.target.value })}
          error={errors.confirm}
          required
        />
        <Button type="submit" className="w-full" size="lg">
          Create Candidate Account (Preview)
        </Button>
      </form>

      <p className="text-sm text-ink-muted text-center">
        Already have an account?{' '}
        <Link to="/login" className="text-brand-forest font-semibold hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}

export default RegisterPage;
