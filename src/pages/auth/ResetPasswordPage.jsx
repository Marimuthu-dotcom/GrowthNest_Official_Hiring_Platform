import { useState } from 'react';
import { Link } from 'react-router-dom';
import { InputField } from '../../components/forms/FormField';
import Button from '../../components/common/Button';
import DemoNotice from '../../components/feedback/DemoNotice';
import { useApp } from '../../context/AppContext';

export function ResetPasswordPage() {
  const { notify } = useApp();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }
    setError('');
    notify('Password update validated locally. Backend password reset is deferred to Phase 2.', 'warning');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight mb-1.5">
          Set a new password
        </h1>
        <p className="text-sm text-ink-muted">
          Choose a strong password for your GrowthNest Careers account.
        </p>
      </div>

      <DemoNotice message="UI Preview Only — No credentials are stored or updated in Phase 1." />

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <InputField
          id="reset-password"
          label="New password"
          type="password"
          placeholder="Minimum 8 characters"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <InputField
          id="reset-confirm"
          label="Confirm new password"
          type="password"
          placeholder="Re-enter password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          error={error}
          required
        />
        <Button type="submit" className="w-full" size="lg">
          Update Password (Preview)
        </Button>
      </form>

      <p className="text-sm text-center text-ink-muted">
        <Link to="/login" className="hover:text-ink underline underline-offset-4">
          Back to sign in
        </Link>
      </p>
    </div>
  );
}

export default ResetPasswordPage;
