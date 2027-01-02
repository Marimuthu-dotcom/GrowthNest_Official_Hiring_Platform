import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Users, ShieldCheck } from 'lucide-react';
import { InputField } from '../../components/forms/FormField';
import Button from '../../components/common/Button';
import DemoNotice from '../../components/feedback/DemoNotice';
import { useApp } from '../../context/AppContext';
import { GoogleLogin } from '@react-oauth/google';

export function LoginPage() {
  const navigate = useNavigate();
  const { setDemoRole, intendedRoute, setIntendedRoute, notify } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!email.trim() || !email.includes('@')) nextErrors.email = 'Enter a valid email address.';
    if (!password || password.length < 6) nextErrors.password = 'Enter at least 6 characters.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      notify(
        'Phase 1 preview: Production authentication is not yet enabled. Use the Demo Role Selector below to explore portals.',
        'warning'
      );
    }, 350);
  };

  const enterDemoPortal = (role, defaultPath, label) => {
    setDemoRole(role);
    notify(`Entered ${label} (Phase 1 demonstration data).`, 'info');
    if (role === 'candidate' && intendedRoute) {
      const target = intendedRoute;
      setIntendedRoute(null);
      navigate(target);
      return;
    }
    navigate(defaultPath);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight mb-1.5">
          Sign in to GrowthNest
        </h1>
        <p className="text-sm text-ink-muted">
          Access your applications, interview schedule, or hiring workspace.
        </p>
      </div>

      <DemoNotice message="Phase 1 UI Preview — Real authentication, Google OAuth, and JWT sessions are deferred to Phase 2. Use the development-only role preview buttons below to inspect each portal." />

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <InputField
          id="login-email"
          label="Email address"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          required
        />
        <div>
          <InputField
            id="login-password"
            label="Password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
            required
          />
          <div className="flex items-center justify-between mt-2 text-xs">
            <Link to="/verify-otp" className="text-brand-forest hover:underline font-medium">
              Preview OTP sign-in
            </Link>
            <Link to="/forgot-password" className="text-ink-muted hover:text-ink">
              Forgot password?
            </Link>
          </div>
        </div>

        <Button type="submit" className="w-full" size="lg" disabled={submitting}>
          {submitting ? 'Validating form...' : 'Sign In (UI Preview)'}
        </Button>

        <div className="flex justify-center">
        <GoogleLogin
          onSuccess={(credentialResponse) => 
          {
            console.log('Google credential JWT:', credentialResponse.credential);
            setDemoRole('candidate');
            notify('Signed in with Google successfully!', 'info');
            navigate('/candidate');
          }}
          onError={() => {
            notify('Google Sign-In failed. Please try again.', 'warning');
          }}
          theme="outline"
          size="large"
          text="signin_with"
          shape="rectangular"
          width="100%"
        />
      </div>
      </form>

      <div className="pt-5 border-t border-border-hairline space-y-3">
        <p className="text-xs font-semibold text-ink-muted">
          Development-only demo portal preview
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <button
            type="button"
            onClick={() => enterDemoPortal('candidate', '/candidate', 'Candidate Portal')}
            className="flex flex-col items-start gap-1.5 p-3.5 rounded-xl bg-surface hover:bg-surface-muted border border-border-hairline hover:border-brand-forest/40 transition-colors cursor-pointer text-left"
          >
            <User className="w-4 h-4 text-brand-forest" />
            <span className="text-xs font-semibold text-ink">Candidate</span>
          </button>
          <button
            type="button"
            onClick={() => enterDemoPortal('hr', '/hr', 'HR Workspace')}
            className="flex flex-col items-start gap-1.5 p-3.5 rounded-xl bg-surface hover:bg-surface-muted border border-border-hairline hover:border-brand-forest/40 transition-colors cursor-pointer text-left"
          >
            <Users className="w-4 h-4 text-brand-forest" />
            <span className="text-xs font-semibold text-ink">HR Team</span>
          </button>
          <button
            type="button"
            onClick={() => enterDemoPortal('admin', '/admin', 'Admin Console')}
            className="flex flex-col items-start gap-1.5 p-3.5 rounded-xl bg-surface hover:bg-surface-muted border border-border-hairline hover:border-brand-forest/40 transition-colors cursor-pointer text-left"
          >
            <ShieldCheck className="w-4 h-4 text-brand-forest" />
            <span className="text-xs font-semibold text-ink">Admin</span>
          </button>
        </div>
      </div>

      <p className="text-sm text-ink-muted text-center">
        New candidate?{' '}
        <Link to="/register" className="text-brand-forest font-semibold hover:underline">
          Create an account
        </Link>
      </p>
    </div>
  );
}

export default LoginPage;
