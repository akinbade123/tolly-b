import { formatPrice } from '../../utils/format';

export default function TotalsTable({ totals, promoCode, deliveryNote = 'Calculated at checkout' }) {
  return (
    <dl className="space-y-3 text-sm">
      <div className="flex justify-between">
        <dt className="text-charcoal-600">Subtotal</dt>
        <dd className="font-semibold tabular-nums text-charcoal">{formatPrice(totals.subtotal)}</dd>
      </div>
      {totals.discount > 0 && (
        <div className="flex justify-between text-forest">
          <dt>Discount {promoCode && <span className="text-xs">({promoCode})</span>}</dt>
          <dd className="font-semibold tabular-nums">−{formatPrice(totals.discount)}</dd>
        </div>
      )}
      <div className="flex justify-between">
        <dt className="text-charcoal-600">Delivery</dt>
        <dd className="font-semibold tabular-nums text-charcoal">
          {totals.delivery == null ? <span className="font-normal text-charcoal-500">{deliveryNote}</span> : totals.delivery === 0 ? 'Free' : formatPrice(totals.delivery)}
        </dd>
      </div>
      <div className="flex items-baseline justify-between border-t border-forest/15 pt-4">
        <dt className="font-bold text-forest">Total</dt>
        <dd className="text-2xl font-extrabold tabular-nums text-forest">{formatPrice(totals.total)}</dd>
      </div>
    </dl>
  );
}
