import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import LineThumb from '../product/LineThumb';
import QuantityStepper from '../ui/QuantityStepper';
import Button from '../ui/Button';
import useLockBody from '../../hooks/useLockBody';
import { FREE_DELIVERY_THRESHOLD } from '../../data/content';
import { formatPrice } from '../../utils/format';

export function LineMeta({ line }) {
  return (
    <p className="mt-0.5 text-xs text-charcoal-500">
      {[line.flavour?.name, line.size.weight, line.custom ? null : line.size.label].filter(Boolean).join(' · ')}
    </p>
  );
}

export function FreeDeliveryProgress({ subtotal }) {
  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const pct = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);
  return (
    <div className="bg-cream-200/70 px-4 py-3">
      <p className="flex items-center gap-2 text-xs font-medium text-charcoal-600">
        <Truck className="h-4 w-4 text-forest" aria-hidden />
        {remaining > 0 ? (
          <span>
            Add <strong className="text-forest">{formatPrice(remaining)}</strong> more for free Lagos delivery
          </span>
        ) : (
          <span className="font-semibold text-forest">You’ve unlocked free delivery within Lagos</span>
        )}
      </p>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full bg-gold transition-[width] duration-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export default function CartDrawer() {
  const { items, isOpen, closeCart, setQty, removeItem, subtotal, count } = useCart();
  useLockBody(isOpen);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === 'Escape' && closeCart();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <div className="absolute inset-0 animate-fade-in bg-charcoal/50" onClick={closeCart} aria-hidden />
      <aside className="absolute inset-y-0 right-0 flex w-full max-w-[440px] animate-slide-in flex-col bg-cream shadow-lift">
        <header className="flex h-[68px] items-center justify-between border-b border-forest/10 px-5">
          <h2 className="font-display text-xl text-forest">
            Your Cart <span className="font-sans text-sm font-semibold text-charcoal-500">({count})</span>
          </h2>
          <button onClick={closeCart} className="flex h-10 w-10 items-center justify-center rounded-full text-forest hover:bg-forest/5" aria-label="Close cart">
            <X className="h-5 w-5" />
          </button>
        </header>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-cream-200">
              <ShoppingBag className="h-7 w-7 text-forest" aria-hidden />
            </div>
            <p className="font-display text-2xl text-forest">Your cart is empty</p>
            <p className="mt-2 text-sm text-charcoal-600">Our best selling chips and groundnuts are a great place to start.</p>
            <Button to="/shop" onClick={closeCart} className="mt-6">Start Shopping</Button>
          </div>
        ) : (
          <>
            <FreeDeliveryProgress subtotal={subtotal} />
            <ul className="flex-1 divide-y divide-forest/10 overflow-y-auto px-5">
              {items.map((line) => (
                <li key={line.key} className="flex gap-4 py-5">
                  <LineThumb line={line} className="h-24 w-20" />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        {line.slug ? (
                          <Link to={`/product/${line.slug}`} onClick={closeCart} className="font-display text-[15px] leading-snug text-forest hover:underline">
                            {line.name}
                          </Link>
                        ) : (
                          <p className="font-display text-[15px] leading-snug text-forest">{line.name}</p>
                        )}
                        <LineMeta line={line} />
                        {line.custom && (
                          <p className="mt-1 line-clamp-2 text-[11px] text-charcoal-500">
                            {line.custom.packaging} · {line.custom.items.map((i) => `${i.qty}× ${i.name}`).join(', ')}
                          </p>
                        )}
                      </div>
                      <button onClick={() => removeItem(line.key)} className="p-1 text-charcoal-500 transition hover:text-terracotta-700" aria-label={`Remove ${line.name}`}>
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-auto flex items-end justify-between pt-3">
                      <QuantityStepper size="sm" value={line.qty} onChange={(q) => setQty(line.key, q)} label={`Quantity of ${line.name}`} />
                      <span className="text-sm font-bold tabular-nums text-forest">{formatPrice(line.price * line.qty)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <footer className="border-t border-forest/10 bg-white px-5 py-5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-charcoal-600">Subtotal</span>
                <span className="text-xl font-extrabold tabular-nums text-forest">{formatPrice(subtotal)}</span>
              </div>
              <p className="mt-1 text-xs text-charcoal-500">Delivery and discounts are calculated at checkout.</p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <Button to="/cart" variant="outline" onClick={closeCart}>View Cart</Button>
                <Button to="/checkout" onClick={closeCart}>Checkout</Button>
              </div>
            </footer>
          </>
        )}
      </aside>
    </div>,
    document.body,
  );
}
