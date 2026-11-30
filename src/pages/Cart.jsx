import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Lock, ShoppingBag, Trash2 } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import Container from '../components/ui/Container';
import Button from '../components/ui/Button';
import QuantityStepper from '../components/ui/QuantityStepper';
import LineThumb from '../components/product/LineThumb';
import PromoCodeForm from '../components/cart/PromoCodeForm';
import TotalsTable from '../components/cart/TotalsTable';
import { FreeDeliveryProgress, LineMeta } from '../components/layout/CartDrawer';
import { useCart } from '../context/CartContext';
import { applyPromo, computeTotals } from '../utils/pricing';
import { formatPrice } from '../utils/format';
import usePageTitle from '../hooks/usePageTitle';

export default function Cart() {
  usePageTitle('Shopping Cart');
  const { items, subtotal, setQty, removeItem, clearCart, promoCode, count } = useCart();
  const promo = promoCode ? applyPromo(promoCode, subtotal) : null;
  const totals = computeTotals({ subtotal, promo: promo?.ok ? promo : null });

  return (
    <>
      <PageHeader title="Your cart" crumbs={[{ label: 'Cart' }]} text={count ? `${count} item${count > 1 ? 's' : ''} ready for checkout.` : undefined} />
      <Container className="py-10 sm:py-14">
        {items.length === 0 ? (
          <div className="flex flex-col items-center bg-white px-6 py-20 text-center shadow-soft">
            <ShoppingBag className="h-10 w-10 text-gold-600" aria-hidden />
            <p className="mt-4 font-display text-3xl text-forest">Your cart is empty</p>
            <p className="mt-2 max-w-sm text-sm text-charcoal-600">Start with our best selling plantain chips, or put together a hamper for someone special.</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button to="/shop">Shop Products</Button>
              <Button to="/build-hamper" variant="outline">Build a Hamper</Button>
            </div>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
            <div>
              <div className="hidden grid-cols-[1fr_140px_120px_40px] gap-4 border-b border-forest/15 pb-3 text-xs font-semibold uppercase tracking-label text-charcoal-500 md:grid">
                <span>Product</span>
                <span>Quantity</span>
                <span className="text-right">Total</span>
                <span />
              </div>
              <ul className="divide-y divide-forest/10">
                {items.map((line) => (
                  <li key={line.key} className="grid grid-cols-[auto_1fr] gap-4 py-6 md:grid-cols-[1fr_140px_120px_40px] md:items-center">
                    <div className="col-span-2 flex gap-4 md:col-span-1">
                      <LineThumb line={line} className="h-28 w-24" />
                      <div className="min-w-0">
                        {line.slug ? (
                          <Link to={`/product/${line.slug}`} className="font-display text-lg leading-snug text-forest hover:underline">{line.name}</Link>
                        ) : (
                          <p className="font-display text-lg leading-snug text-forest">{line.name}</p>
                        )}
                        <LineMeta line={line} />
                        {line.custom && (
                          <div className="mt-2 text-xs text-charcoal-600">
                            <p className="font-semibold">{line.custom.packaging}</p>
                            <p className="mt-0.5">{line.custom.items.map((i) => `${i.qty}× ${i.name} (${i.unit})`).join(', ')}</p>
                            {line.custom.note && <p className="mt-1 italic">Note: “{line.custom.note}”</p>}
                          </div>
                        )}
                        <p className="mt-2 text-sm font-semibold text-charcoal">{formatPrice(line.price)}</p>
                      </div>
                    </div>
                    <QuantityStepper value={line.qty} onChange={(q) => setQty(line.key, q)} label={`Quantity of ${line.name}`} className="w-fit" />
                    <p className="text-right text-base font-extrabold tabular-nums text-forest">{formatPrice(line.price * line.qty)}</p>
                    <button onClick={() => removeItem(line.key)} className="col-span-2 justify-self-start p-2 text-sm text-charcoal-500 hover:text-terracotta-700 md:col-span-1 md:justify-self-end" aria-label={`Remove ${line.name}`}>
                      <Trash2 className="h-4 w-4" aria-hidden />
                    </button>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-forest/15 pt-6">
                <Link to="/shop" className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-terracotta-700">
                  <ArrowLeft className="h-4 w-4" aria-hidden /> Continue shopping
                </Link>
                <button onClick={clearCart} className="text-sm font-semibold text-charcoal-500 underline underline-offset-4 hover:text-terracotta-700">Clear cart</button>
              </div>
            </div>

            <aside className="h-fit space-y-6 bg-white p-6 shadow-soft lg:sticky lg:top-28" aria-label="Order summary">
              <h2 className="font-display text-2xl text-forest">Order summary</h2>
              <FreeDeliveryProgress subtotal={subtotal} />
              <PromoCodeForm />
              <TotalsTable totals={totals} promoCode={promo?.ok ? promo.code : null} />
              <Button to="/checkout" size="lg" className="w-full">
                Proceed to Checkout <ArrowRight className="h-4 w-4" aria-hidden />
              </Button>
              <p className="flex items-center justify-center gap-2 text-xs text-charcoal-500">
                <Lock className="h-3.5 w-3.5" aria-hidden /> Secure checkout · Pay on delivery available
              </p>
            </aside>
          </div>
        )}
      </Container>
    </>
  );
}
