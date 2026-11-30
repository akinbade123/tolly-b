import { Minus, Plus } from 'lucide-react';
import { classNames } from '../../utils/format';

export default function QuantityStepper({ value, onChange, min = 1, max = 99, size = 'md', label = 'Quantity', className }) {
  const h = size === 'sm' ? 'h-8' : 'h-11';
  const w = size === 'sm' ? 'w-8' : 'w-11';
  return (
    <div className={classNames('inline-flex items-center rounded-[3px] border border-forest/20 bg-white', h, className)} role="group" aria-label={label}>
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        className={classNames('flex h-full items-center justify-center text-forest transition hover:bg-cream disabled:opacity-30', w)}
        aria-label="Decrease quantity"
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className={classNames('min-w-[2rem] text-center font-mono text-sm font-semibold text-charcoal')} aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        className={classNames('flex h-full items-center justify-center text-forest transition hover:bg-cream disabled:opacity-30', w)}
        aria-label="Increase quantity"
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
