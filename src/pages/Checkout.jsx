import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Banknote, CheckCircle2, CreditCard, Landmark, Loader2, Lock, ShoppingBag } from 'lucide-react';
import Container from '../components/ui/Container';
import Button from '../components/ui/Button';
import LineThumb from '../components/product/LineThumb';
import PromoCodeForm from '../components/cart/PromoCodeForm';
import TotalsTable from '../components/cart/TotalsTable';
import { useCart } from '../context/CartContext';
import { api } from '../services/api';
import { applyPromo, computeTotals } from '../utils/pricing';
import { classNames, formatPrice, isValidEmail, isValidPhone } from '../utils/format';
import { BRAND } from '../data/content';
import usePageTitle from '../hooks/usePageTitle';

const STATES = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu',
  'FCT (Abuja)', 'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo',
  'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara',
];

const zoneForState = (state) => {
  if (!state) return null;
  if (state === 'Lagos') return 'lagos';
  if (state.startsWith('FCT')) return 'abuja';
  if (['Ogun', 'Oyo', 'Osun', 'Ondo', 'Ekiti'].includes(state)) return 'southwest';
  return 'other';
};

const PAYMENTS = [
  { id: 'pod', icon: Banknote, name: 'Pay on delivery', note: 'Cash or transfer when your order arrives (Lagos & Abuja)' },
  { id: 'transfer', icon: Landmark, name: 'Bank transfer', note: 'We confirm your order as soon as payment lands' },
  { id: 'card', icon: CreditCard, name: 'Debit / credit card', note: 'Secure card payment via Paystack' },
];

const EMPTY = { name: '', email: '', phone: '', address: '', city: '', state: '', notes: '' };

function Field({ label, error, id, className, children }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-xs font-semibold uppercase tracking-label text-charcoal-600">{label}</label>
      {children}
      {error && <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-terracotta-700">{error}</p>}
    </div>
  );
}

const inputCls = (err) =>
  classNames(
    'h-12 w-full rounded-[3px] border bg-white px-4 text-[15px] text-charcoal transition focus:outline-none focus:ring-1',
    err ? 'border-terracotta focus:border-terracotta focus:ring-terracotta' : 'border-forest/20 focus:border-forest focus:ring-forest',
  );

export default function Checkout() {
  usePageTitle('Checkout');
  const { items, subtotal, clearCart, promoCode } = useCart();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [payment, setPayment] = useState('pod');
  const [submitting, setSubmitting] = useState(false);
  const [order, setOrder] = useState(null);

  const zoneId = zoneForState(form.state);
  const promo = promoCode ? applyPromo(promoCode, subtotal) : null;
  const totals = computeTotals({ subtotal, zoneId, promo: promo?.ok ? promo : null });
  const podAvailable = !zoneId || zoneId === 'lagos' || zoneId === 'abuja';

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const validate = () => {
    const er = {};
    if (form.name.trim().length < 3) er.name = 'Please enter your full name';
    if (!isValidEmail(form.email)) er.email = 'Enter a valid email address';
    if (!isValidPhone(form.phone)) er.phone = 'Enter a valid Nigerian phone number, e.g. 0803 555 0142';
    if (form.address.trim().length < 8) er.address = 'Enter your full delivery address';
    if (!form.city.trim()) er.city = 'Enter your city or area';
    if (!form.state) er.state = 'Select your state';
    if (payment === 'pod' && !podAvailable) er.payment = 'Pay on delivery is only available in Lagos and Abuja';
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      document.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }
    setSubmitting(true);
    try {
      const placed = await api.placeOrder({
        customer: form,
        payment,
        items: items.map(({ key, productId, name, size, flavour, qty, price, custom }) => ({ key, productId, name, size, flavour, qty, price, custom })),
        totals,
        promoCode: promo?.ok ? promo.code : null,
      });
      setOrder({ ...placed, snapshot: items, totals, payment });
      clearCart();
      window.scrollTo({ top: 0 });
    } finally {
      setSubmitting(false);
    }
  };

  if (order) {
    return (
      <Container className="py-16 sm:py-24">
        <div className="mx-auto max-w-2xl bg-white p-8 text-center shadow-soft sm:p-12">
          <CheckCircle2 className="mx-auto h-14 w-14 text-forest" aria-hidden />
          <p className="mt-5 text-xs font-semibold uppercase tracking-label text-terracotta-700">Order {order.id}</p>
          <h1 className="mt-2 font-display text-4xl text-forest">Thank you, {order.customer.name.split(' ')[0]}!</h1>
          <p className="mt-3 text-charcoal-600">
            Your order has been received. We’ve sent a confirmation to <strong>{order.customer.email}</strong> and will call {order.customer.phone} before delivery.
          </p>
          {order.payment === 'transfer' && (
            <div className="mt-6 border border-dashed border-forest/30 bg-cream p-5 text-left text-sm">
              <p className="font-bold text-forest">Bank transfer details</p>
              <p className="mt-2">Bank: Zenith Bank · Account name: TollyB Crunches Ltd · Account no: 1012345678</p>
              <p className="mt-1">Amount: <strong>{formatPrice(order.totals.total)}</strong> · Reference: <strong className="font-mono">{order.id}</strong></p>
            </div>
          )}
          <ul className="mt-8 divide-y divide-forest/10 border-y border-forest/10 text-left">
            {order.snapshot.map((l) => (
              <li key={l.key} className="flex items-center gap-4 py-3">
                <LineThumb line={l} className="h-16 w-14" />
                <span className="flex-1 text-sm">
                  <span className="block font-semibold text-forest">{l.name}</span>
                  <span className="text-xs text-charcoal-500">{[l.flavour?.name, l.size.weight].filter(Boolean).join(' · ')} × {l.qty}</span>
                </span>
                <span className="text-sm font-bold tabular-nums">{formatPrice(l.price * l.qty)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 flex justify-between text-lg font-extrabold text-forest">
            <span>Total paid / due</span> <span className="tabular-nums">{formatPrice(order.totals.total)}</span>
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button to="/shop">Continue Shopping</Button>
            <Button href={`https://wa.me/${BRAND.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(`Hi TollyB, I just placed order ${order.id}`)}`} variant="outline" target="_blank" rel="noreferrer">
              Chat on WhatsApp
            </Button>
          </div>
        </div>
      </Container>
    );
  }

  if (items.length === 0) {
    return (
      <Container className="py-24 text-center">
        <ShoppingBag className="mx-auto h-10 w-10 text-gold-600" aria-hidden />
        <h1 className="mt-4 font-display text-3xl text-forest">Your cart is empty</h1>
        <p className="mt-2 text-charcoal-600">Add a few favourites before checking out.</p>
        <Button to="/shop" className="mt-7">Shop Products</Button>
      </Container>
    );
  }

  return (
    <div className="bg-cream">
      <Container className="py-10 sm:py-14">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-label text-terracotta-700">Secure checkout</p>
            <h1 className="mt-2 font-display text-4xl text-forest">Checkout</h1>
          </div>
          <Link to="/cart" className="text-sm font-semibold text-forest underline underline-offset-4">Edit cart</Link>
        </div>

        <form onSubmit={submit} noValidate className="grid gap-10 lg:grid-cols-[1fr_400px]">
          <div className="space-y-10">
            <section className="bg-white p-6 shadow-soft sm:p-8">
              <h2 className="flex items-center gap-3 font-display text-2xl text-forest">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-forest font-sans text-sm font-bold text-cream">1</span>
                Contact details
              </h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <Field label="Full name" id="name" error={errors.name} className="sm:col-span-2">
                  <input id="name" autoComplete="name" value={form.name} onChange={set('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} className={inputCls(errors.name)} />
                </Field>
                <Field label="Email" id="email" error={errors.email}>
                  <input id="email" type="email" autoComplete="email" value={form.email} onChange={set('email')} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} className={inputCls(errors.email)} />
                </Field>
                <Field label="Phone number" id="phone" error={errors.phone}>
                  <input id="phone" type="tel" autoComplete="tel" placeholder="0803 555 0142" value={form.phone} onChange={set('phone')} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'phone-error' : undefined} className={inputCls(errors.phone)} />
                </Field>
              </div>
            </section>

            <section className="bg-white p-6 shadow-soft sm:p-8">
              <h2 className="flex items-center gap-3 font-display text-2xl text-forest">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-forest font-sans text-sm font-bold text-cream">2</span>
                Delivery address
              </h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <Field label="Street address" id="address" error={errors.address} className="sm:col-span-2">
                  <input id="address" autoComplete="street-address" placeholder="House number, street, landmark" value={form.address} onChange={set('address')} aria-invalid={!!errors.address} aria-describedby={errors.address ? 'address-error' : undefined} className={inputCls(errors.address)} />
                </Field>
                <Field label="City / area" id="city" error={errors.city}>
                  <input id="city" autoComplete="address-level2" placeholder="e.g. Lekki Phase 1" value={form.city} onChange={set('city')} aria-invalid={!!errors.city} aria-describedby={errors.city ? 'city-error' : undefined} className={inputCls(errors.city)} />
                </Field>
                <Field label="State" id="state" error={errors.state}>
                  <select id="state" value={form.state} onChange={set('state')} aria-invalid={!!errors.state} aria-describedby={errors.state ? 'state-error' : undefined} className={inputCls(errors.state)}>
                    <option value="">Select state</option>
                    {STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </Field>
                <Field label="Delivery notes (optional)" id="notes" className="sm:col-span-2">
                  <textarea id="notes" rows={3} value={form.notes} onChange={set('notes')} placeholder="Gate code, best time to call, gift message…" className="w-full rounded-[3px] border border-forest/20 bg-white px-4 py-3 text-[15px] focus:border-forest focus:outline-none focus:ring-1 focus:ring-forest" />
                </Field>
              </div>
              {totals.zone && (
                <p className="mt-5 bg-cream px-4 py-3 text-sm text-charcoal-600">
                  Delivery zone: <strong className="text-forest">{totals.zone.name}</strong> · {totals.delivery === 0 ? 'Free' : formatPrice(totals.delivery)}
                </p>
              )}
            </section>

            <section className="bg-white p-6 shadow-soft sm:p-8">
              <h2 className="flex items-center gap-3 font-display text-2xl text-forest">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-forest font-sans text-sm font-bold text-cream">3</span>
                Payment method
              </h2>
              <div className="mt-6 space-y-3" role="radiogroup" aria-label="Payment method">
                {PAYMENTS.map(({ id, icon: Icon, name, note }) => {
                  const disabled = id === 'pod' && !podAvailable;
                  return (
                    <label
                      key={id}
                      className={classNames(
                        'flex cursor-pointer items-center gap-4 border p-4 transition',
                        payment === id ? 'border-forest bg-forest/[0.03] ring-1 ring-forest' : 'border-forest/15 hover:border-forest/40',
                        disabled && 'cursor-not-allowed opacity-50',
                      )}
                    >
                      <input type="radio" name="payment" value={id} checked={payment === id} disabled={disabled} onChange={() => setPayment(id)} className="h-4 w-4 accent-forest" />
                      <Icon className="h-5 w-5 text-forest" aria-hidden />
                      <span className="flex-1">
                        <span className="block text-sm font-bold text-forest">{name}</span>
                        <span className="block text-xs text-charcoal-500">{disabled ? 'Not available for your delivery zone' : note}</span>
                      </span>
                    </label>
                  );
                })}
              </div>
              {errors.payment && <p className="mt-2 text-xs font-medium text-terracotta-700">{errors.payment}</p>}
            </section>
          </div>

          <aside className="h-fit space-y-6 bg-white p-6 shadow-soft lg:sticky lg:top-28" aria-label="Order summary">
            <h2 className="font-display text-2xl text-forest">Your order</h2>
            <ul className="max-h-72 divide-y divide-forest/10 overflow-y-auto">
              {items.map((l) => (
                <li key={l.key} className="flex items-center gap-3 py-3">
                  <div className="relative">
                    <LineThumb line={l} className="h-16 w-14" />
                    <span className="absolute -right-2 -top-2 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-forest px-1 text-[10px] font-bold text-cream">{l.qty}</span>
                  </div>
                  <span className="min-w-0 flex-1 text-sm">
                    <span className="block truncate font-semibold text-forest">{l.name}</span>
                    <span className="block truncate text-xs text-charcoal-500">{[l.flavour?.name, l.size.weight].filter(Boolean).join(' · ')}</span>
                  </span>
                  <span className="text-sm font-bold tabular-nums">{formatPrice(l.price * l.qty)}</span>
                </li>
              ))}
            </ul>
            <PromoCodeForm />
            <TotalsTable totals={totals} promoCode={promo?.ok ? promo.code : null} deliveryNote="Select your state" />
            <Button type="submit" size="lg" className="w-full" disabled={submitting}>
              {submitting ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Lock className="h-4 w-4" aria-hidden />}
              {submitting ? 'Placing order…' : `Place Order · ${formatPrice(totals.total)}`}
            </Button>
            <p className="text-center text-xs text-charcoal-500">
              By placing your order you agree to our <Link to="/terms" className="underline">Terms</Link> and <Link to="/privacy" className="underline">Privacy Policy</Link>.
            </p>
          </aside>
        </form>
      </Container>
    </div>
  );
}
