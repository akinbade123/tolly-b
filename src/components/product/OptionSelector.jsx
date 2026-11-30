import { classNames } from '../../utils/format';

/** Accessible radio style pill group for sizes, flavours and packaging. */
export default function OptionSelector({ label, options, value, onChange, renderLabel, size = 'md', name }) {
  return (
    <fieldset>
      {label && (
        <legend className="mb-2.5 text-xs font-semibold uppercase tracking-label text-charcoal-600">
          {label}
          {value && <span className="ml-2 font-semibold normal-case tracking-normal text-forest">{options.find((o) => o.id === value)?.name ?? ''}</span>}
        </legend>
      )}
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={name ?? label}>
        {options.map((o) => {
          const active = o.id === value;
          return (
            <button
              key={o.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(o)}
              className={classNames(
                'rounded-[3px] border font-semibold transition-colors',
                size === 'sm' ? 'px-2.5 py-1 text-[11px]' : 'px-4 py-2 text-[13px]',
                active ? 'border-forest bg-forest text-cream' : 'border-forest/20 bg-white text-charcoal hover:border-forest/60',
              )}
            >
              {renderLabel ? renderLabel(o) : o.name ?? o.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
