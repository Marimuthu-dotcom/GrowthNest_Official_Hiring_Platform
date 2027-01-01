import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

const baseInputClass =
  'w-full px-3.5 py-2.5 text-sm text-ink bg-canvas border border-border-strong rounded-lg transition-colors placeholder:text-ink-muted/70 focus:border-brand-forest focus:outline-none disabled:bg-surface disabled:text-ink-muted';

export function InputField({
  label,
  id,
  type = 'text',
  error,
  hint,
  required,
  className = '',
  ...props
}) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-ink">
          {label}
          {required && <span className="text-status-danger ml-0.5">*</span>}
        </label>
      )}
      <div className="relative">
        <input
          id={id}
          type={inputType}
          required={required}
          aria-invalid={Boolean(error)}
          className={`${baseInputClass} ${isPassword ? 'pr-10' : ''} ${
            error ? 'border-status-danger focus:border-status-danger' : ''
          }`}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-ink-muted hover:text-ink cursor-pointer"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}
      </div>
      {hint && !error && <p className="text-xs text-ink-muted">{hint}</p>}
      {error && <p className="text-xs text-status-danger">{error}</p>}
    </div>
  );
}

export function SelectField({ label, id, options = [], error, required, className = '', ...props }) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-ink">
          {label}
          {required && <span className="text-status-danger ml-0.5">*</span>}
        </label>
      )}
      <select
        id={id}
        required={required}
        className={`${baseInputClass} cursor-pointer ${
          error ? 'border-status-danger focus:border-status-danger' : ''
        }`}
        {...props}
      >
        {options.map((opt) => {
          const val = typeof opt === 'string' ? opt : opt.value;
          const lbl = typeof opt === 'string' ? opt : opt.label;
          return (
            <option key={val} value={val}>
              {lbl}
            </option>
          );
        })}
      </select>
      {error && <p className="text-xs text-status-danger">{error}</p>}
    </div>
  );
}

export function TextareaField({ label, id, error, hint, required, rows = 4, className = '', ...props }) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-ink">
          {label}
          {required && <span className="text-status-danger ml-0.5">*</span>}
        </label>
      )}
      <textarea
        id={id}
        rows={rows}
        required={required}
        className={`${baseInputClass} resize-y ${
          error ? 'border-status-danger focus:border-status-danger' : ''
        }`}
        {...props}
      />
      {hint && !error && <p className="text-xs text-ink-muted">{hint}</p>}
      {error && <p className="text-xs text-status-danger">{error}</p>}
    </div>
  );
}
