import brandConfig from '../../config/brandConfig';
import logo from '../../assets/images/GrowthNest_Logo.png';

export function BrandMark({ size = 28, showWordmark = true, wordmarkText, className = '' }) {
  const label = wordmarkText || brandConfig.companyName;
  return (
    <span className={`inline-flex items-center gap-1 shrink-0 whitespace-nowrap ${className}`}>
       <img
        src={logo}
        alt={showWordmark ? '' : label}
        width={size}
        height={size}
        className="shrink-0 object-cover"
      />

      {showWordmark && (
        <span className="font-display font-bold tracking-tight text-ink text-[18px] leading-none">
          {label}
        </span>
      )}
    </span>
  );
}

export default BrandMark;
