import { Link } from 'react-router-dom';
import { classNames } from '../../utils/format';

const VARIANTS = {
  primary: 'bg-forest text-cream hover:bg-pine focus-visible:ring-forest',
  gold: 'bg-gold text-forest-900 hover:bg-gold-400 focus-visible:ring-gold',
  outline: 'border border-forest/80 text-forest hover:bg-forest hover:text-cream focus-visible:ring-forest',
  light: 'border border-cream/40 text-cream hover:bg-cream hover:text-forest focus-visible:ring-cream',
  cream: 'bg-cream text-forest hover:bg-white focus-visible:ring-cream',
  ghost: 'text-forest hover:bg-forest/5 focus-visible:ring-forest',
};

const SIZES = {
  sm: 'h-9 px-4 text-[13px]',
  md: 'h-11 px-6 text-sm',
  lg: 'h-12 px-6 text-sm',
};

/** Polymorphic button: renders <Link> when `to` is set, <a> for `href`, else <button>. */
export default function Button({ to, href, variant = 'primary', size = 'md', className, children, ...props }) {
  const cls = classNames(
    'inline-flex select-none items-center whitespace-nowrap justify-center gap-2 rounded-[3px] font-semibold tracking-wide transition-colors duration-200',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-cream disabled:cursor-not-allowed disabled:opacity-50',
    VARIANTS[variant],
    SIZES[size],
    className,
  );
  if (to) return <Link to={to} className={cls} {...props}>{children}</Link>;
  if (href) return <a href={href} className={cls} {...props}>{children}</a>;
  return <button type="button" className={cls} {...props}>{children}</button>;
}
