import brandConfig from '../../config/brandConfig';

export function BrandMark({ size = 28, showWordmark = true, wordmarkText, className = '' }) {
  const label = wordmarkText || brandConfig.companyName;
  return (
    <span className={`inline-flex items-center gap-2.5 shrink-0 whitespace-nowrap ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="64" height="64" rx="14" fill="#115D02" />
        <path
          d="M18 42C18 28.745 28.745 18 42 18H46V22C46 35.255 35.255 46 22 46H18V42Z"
          fill="#1E9E05"
        />
        <path
          d="M22 42L39 25"
          stroke="#FFFFFF"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="42" cy="22" r="4.5" fill="#F5C742" />
      </svg>
      {showWordmark && (
        <span className="font-display font-bold tracking-tight text-ink text-[18px] leading-none">
          {label}
        </span>
      )}
    </span>
  );
}

export default BrandMark;
