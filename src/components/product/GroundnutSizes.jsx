import { useState } from 'react';
import { Plus } from 'lucide-react';
import { getProductById } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { classNames, formatPrice } from '../../utils/format';

/** Side by side bottle size comparison with one tap add. Designed for dark backgrounds. */
export default function GroundnutSizes({ tone = 'dark' }) {
  const product = getProductById('gn-bottle-roasted');
  const { addItem } = useCart();
  const [flavour, setFlavour] = useState(product.flavours[0]);
  const dark = tone === 'dark';

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2" role="radiogroup" aria-label="Groundnut flavour">
        {product.flavours.map((f) => (
          <button
            key={f.id}
            type="button"
            role="radio"
            aria-checked={flavour.id === f.id}
            onClick={() => setFlavour(f)}
            className={classNames(
              'rounded-full border px-4 py-2 text-[13px] font-semibold transition',
              flavour.id === f.id
                ? dark ? 'border-gold bg-gold text-forest-900' : 'border-forest bg-forest text-cream'
                : dark ? 'border-cream/25 text-cream/80 hover:border-cream/60' : 'border-forest/20 text-charcoal hover:border-forest/60',
            )}
          >
            {f.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2 sm:gap-4">
        {product.sizes.map((s, i) => (
          <div key={s.id} className={classNames('flex flex-col items-center p-2 pb-4 text-center sm:p-4 sm:pb-5', dark ? 'bg-cream/[0.06]' : 'bg-white shadow-soft')}>
            <div className="flex h-40 w-full items-end justify-center sm:h-56">
              <img
                src={product.media.photo}
                alt={`${s.label} bottle of ${flavour.name.toLowerCase()} groundnuts`}
                loading="lazy"
                style={{ height: `${64 + i * 18}%` }}
                className="aspect-[3/4] w-auto max-w-full object-cover shadow-soft"
              />
            </div>
            <p className={classNames('mt-3 text-[10px] font-semibold uppercase tracking-label sm:text-[11px]', dark ? 'text-gold' : 'text-terracotta-700')}>{s.label}</p>
            <p className={classNames('mt-0.5 text-[11px] sm:text-xs', dark ? 'text-cream/70' : 'text-charcoal-500')}>{s.weight}</p>
            <p className={classNames('mt-2 text-base font-extrabold tabular-nums sm:text-lg', dark ? 'text-cream' : 'text-forest')}>{formatPrice(s.price)}</p>
            <button
              type="button"
              onClick={() => addItem(product, { size: s, flavour })}
              className={classNames(
                'mt-3 inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-[3px] text-xs font-bold transition sm:text-[13px]',
                dark ? 'bg-cream text-forest hover:bg-white' : 'bg-forest text-cream hover:bg-pine',
              )}
              aria-label={`Add ${s.label} ${flavour.name} groundnuts to cart`}
            >
              <Plus className="h-3.5 w-3.5" aria-hidden /> Add
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
