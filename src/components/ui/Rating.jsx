import { Star } from 'lucide-react';
import { classNames } from '../../utils/format';

export default function Rating({ value, reviews, size = 'sm', className }) {
  const px = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';
  return (
    <div className={classNames('flex items-center gap-1.5', className)}>
      <div className="flex" aria-label={`Rated ${value} out of 5`}>
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            aria-hidden
            className={classNames(px, i <= Math.round(value) ? 'fill-gold text-gold' : 'fill-cream-300 text-cream-300')}
          />
        ))}
      </div>
      <span className="text-xs font-semibold text-charcoal-600">
        {value.toFixed(1)}
        {reviews != null && <span className="font-normal text-charcoal-500"> ({reviews})</span>}
      </span>
    </div>
  );
}
