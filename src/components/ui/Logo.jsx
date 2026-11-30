import { Link } from 'react-router-dom';
import { classNames } from '../../utils/format';

/** Wordmark logo: circular plantain-slice mark + serif name. */
export default function Logo({ tone = 'dark', className }) {
  const dark = tone === 'dark';
  return (
    <Link to="/" className={classNames('group inline-flex items-center gap-2.5', className)} aria-label="TollyB Crunches home">
      <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden>
        <circle cx="20" cy="20" r="19" fill={dark ? '#173F2A' : '#F7F3E9'} />
        <circle cx="20" cy="20" r="13.5" fill="none" stroke="#D99A35" strokeWidth="1.6" />
        <circle cx="20" cy="20" r="9" fill="#D99A35" opacity="0.95" />
        <path d="M20 11.5v17M11.5 20h17M14 14l12 12M26 14L14 26" stroke={dark ? '#173F2A' : '#F7F3E9'} strokeWidth="0.9" opacity="0.55" />
        <circle cx="20" cy="20" r="2.2" fill={dark ? '#173F2A' : '#F7F3E9'} />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={classNames('font-display text-[22px] font-semibold tracking-tight', dark ? 'text-forest' : 'text-cream')}>TollyB</span>
        <span className={classNames('mt-0.5 text-[9px] font-extrabold uppercase tracking-[0.42em]', dark ? 'text-gold-600' : 'text-gold')}>Crunches</span>
      </span>
    </Link>
  );
}
