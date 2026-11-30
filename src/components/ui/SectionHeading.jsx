import { classNames } from '../../utils/format';

export default function SectionHeading({ eyebrow, title, text, align = 'left', tone = 'dark', action, className }) {
  const dark = tone === 'dark';
  return (
    <div className={classNames('flex flex-col gap-6 md:flex-row md:items-end md:justify-between', align === 'center' && 'items-center text-center md:flex-col md:items-center', className)}>
      <div className={classNames('max-w-2xl', align === 'center' && 'mx-auto')}>
        {eyebrow && (
          <p className={classNames('mb-3 text-xs font-semibold uppercase tracking-label', dark ? 'text-terracotta-700' : 'text-gold')}>{eyebrow}</p>
        )}
        <h2 className={classNames('font-display text-3xl font-medium leading-heading tracking-heading sm:text-4xl lg:text-[44px]', dark ? 'text-forest' : 'text-cream')}>
          {title}
        </h2>
        {text && <p className={classNames('mt-4 text-base leading-relaxed', dark ? 'text-charcoal-600' : 'text-cream/75')}>{text}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
