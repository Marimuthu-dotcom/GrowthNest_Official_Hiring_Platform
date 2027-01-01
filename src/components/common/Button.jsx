const variants = {
  primary:
    'bg-brand-forest text-white hover:bg-brand-forest-hover border border-brand-forest',
  secondary:
    'bg-canvas text-ink border border-border-strong hover:bg-surface hover:border-brand-forest/50',
  ghost:
    'bg-transparent text-ink-secondary hover:text-ink hover:bg-surface border border-transparent',
  accent:
    'bg-brand-saffron text-ink hover:bg-[#eab92f] border border-brand-ochre/30 font-semibold',
  danger:
    'bg-status-danger text-white hover:bg-[#7f1717] border border-status-danger',
};

const sizes = {
  sm: 'px-3.5 py-1.5 text-[13px] rounded-md',
  md: 'px-5 py-2.5 text-sm rounded-lg',
  lg: 'px-6 py-3 text-[15px] rounded-lg',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
