import { useState } from 'react';
import { Link } from 'react-router-dom';
import { InputField } from '../../components/forms/FormField';
import Button from '../../components/common/Button';
import DemoNotice from '../../components/feedback/DemoNotice';
import { useApp } from '../../context/AppContext';

export function ForgotPasswordPage() {
  const { notify } = useApp();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes('@')) {
      setError('Enter a valid email address.');
      return;
    }
    setError('');
    notify('Password reset email delivery is deferred to Phase 2 backend integration.', 'warning');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight mb-1.5">
          Forgot password
        </h1>
        <p className="text-sm text-ink-muted">
          Enter your account email and we will send password reset instructions once email delivery is active.
        </p>
      </div>

      <DemoNotice message="UI Preview Only — Password reset tokens are not sent in Phase 1." />

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <InputField
          id="forgot-email"
          label="Email address"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={error}
          required
        />
        <Button type="submit" className="w-full" size="lg">
          Send Reset Link (Preview)
        </Button>
      </form>

      <div className="flex items-center justify-between text-xs text-ink-muted">
        <Link to="/login" className="hover:text-ink underline underline-offset-4">
          Back to sign in
        </Link>
        <Link to="/reset-password" className="text-brand-forest font-medium hover:underline">
          Preview reset form
        </Link>
      </div>
    </div>
  );
}

export default ForgotPasswordPage;
