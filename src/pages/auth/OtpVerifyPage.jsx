import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/common/Button';
import DemoNotice from '../../components/feedback/DemoNotice';
import { useApp } from '../../context/AppContext';

export function OtpVerifyPage() {
  const { notify } = useApp();
  const [digits, setDigits] = useState(['', '', '', '', '', '']);
  const refs = useRef([]);

  const handleChange = (idx, value) => {
    const clean = value.replace(/\D/g, '').slice(-1);
    const next = [...digits];
    next[idx] = clean;
    setDigits(next);
    if (clean && idx < 5) refs.current[idx + 1]?.focus();
  };

  const handleKeyDown = (idx, e) => {
    if (e.key === 'Backspace' && !digits[idx] && idx > 0) {
      refs.current[idx - 1]?.focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const code = digits.join('');
    if (code.length < 6) {
      notify('Enter all 6 digits to test the OTP form layout.', 'warning');
      return;
    }
    notify('OTP verification email delivery and validation are deferred to Phase 2.', 'warning');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight mb-1.5">
          Verify your email
        </h1>
        <p className="text-sm text-ink-muted">
          Enter the 6-digit verification code sent to your registered email address.
        </p>
      </div>

      <DemoNotice message="UI Preview Only — No OTP emails are generated or dispatched during Phase 1." />

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="flex justify-between gap-2 sm:gap-3" role="group" aria-label="One-time verification code">
          {digits.map((digit, idx) => (
            <input
              key={idx}
              ref={(el) => {
                refs.current[idx] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              aria-label={`Digit ${idx + 1}`}
              className="w-11 h-12 sm:w-12 sm:h-14 text-center text-lg font-mono font-semibold bg-canvas border border-border-strong rounded-xl focus:border-brand-forest focus:outline-none tabular-nums"
            />
          ))}
        </div>

        <Button type="submit" className="w-full" size="lg">
          Verify Code (Preview)
        </Button>

        <div className="text-center text-sm text-ink-muted">
          Didn’t receive a code?{' '}
          <button
            type="button"
            onClick={() => notify('Resend OTP is a UI preview only during Phase 1.', 'info')}
            className="text-brand-forest font-semibold hover:underline cursor-pointer"
          >
            Resend OTP
          </button>
        </div>
      </form>

      <p className="text-sm text-center text-ink-muted">
        <Link to="/login" className="hover:text-ink underline underline-offset-4">
          Back to sign in
        </Link>
      </p>
    </div>
  );
}

export default OtpVerifyPage;
