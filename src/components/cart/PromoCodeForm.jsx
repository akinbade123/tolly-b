import { useState } from 'react';
import { Tag, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { applyPromo } from '../../utils/pricing';

export default function PromoCodeForm() {
  const { promoCode, setPromoCode, subtotal } = useCart();
  const [draft, setDraft] = useState('');
  const [error, setError] = useState('');
  const active = promoCode ? applyPromo(promoCode, subtotal) : null;

  const submit = (e) => {
    e.preventDefault();
    const res = applyPromo(draft, subtotal);
    if (!res.ok) return setError(res.error);
    setError('');
    setDraft('');
    setPromoCode(res.code);
  };

  if (promoCode) {
    return (
      <div className="flex items-center justify-between gap-3 border border-dashed border-forest/30 bg-forest/[0.03] px-4 py-3">
        <span className="flex items-center gap-2 text-sm">
          <Tag className="h-4 w-4 text-gold-600" aria-hidden />
          <span>
            <strong className="text-forest">{promoCode}</strong>
            <span className={active?.ok ? 'text-charcoal-600' : 'text-terracotta-700'}> · {active?.ok ? active.label : active?.error}</span>
          </span>
        </span>
        <button onClick={() => setPromoCode(null)} className="text-charcoal-500 hover:text-terracotta-700" aria-label="Remove promo code">
          <X className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      <label htmlFor="promo" className="mb-2 block text-xs font-semibold uppercase tracking-label text-charcoal-600">Promo code</label>
      <div className="flex gap-2">
        <input
          id="promo"
          value={draft}
          onChange={(e) => setDraft(e.target.value.toUpperCase())}
          placeholder="e.g. CRUNCH10"
          aria-invalid={!!error}
          className="h-11 min-w-0 flex-1 rounded-[3px] border border-forest/20 bg-white px-3 font-mono text-sm uppercase tracking-label focus:border-forest focus:outline-none"
        />
        <button type="submit" className="h-11 rounded-[3px] border border-forest px-4 text-sm font-semibold text-forest transition hover:bg-forest hover:text-cream">
          Apply
        </button>
      </div>
      {error && <p className="mt-2 text-xs font-medium text-terracotta-700" role="alert">{error}</p>}
    </form>
  );
}
