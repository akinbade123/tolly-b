import { useMemo, useState } from 'react';
import { Check, Gift, Plus, RotateCcw, ShoppingBag, Sparkles, X } from 'lucide-react';
import Container from '../components/ui/Container';
import PageHeader from '../components/ui/PageHeader';
import QuantityStepper from '../components/ui/QuantityStepper';
import { HAMPER_GROUPS, HAMPER_ITEMS, HAMPER_MIN_ITEMS, HAMPER_PACKAGING } from '../data/hamperBuilder';
import { IMAGES } from '../data/images';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import usePageTitle from '../hooks/usePageTitle';
import { classNames, formatPrice } from '../utils/format';

const MAX_PER_ITEM = 10;
const NOTE_LIMIT = 160;

function ItemImage({ item }) {
  return <img src={item.image} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />;
}

function StepTitle({ n, title, text }) {
  return (
    <div className="mb-6 flex items-start gap-4">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest text-sm font-bold text-cream">{n}</span>
      <div>
        <h2 className="font-display text-2xl text-forest sm:text-3xl">{title}</h2>
        {text && <p className="mt-1 text-sm text-charcoal-600">{text}</p>}
      </div>
    </div>
  );
}

export default function HamperBuilder() {
  usePageTitle('Build Your Own Hamper');
  const { addCustomHamper } = useCart();
  const { notify } = useToast();
  const [group, setGroup] = useState('All');
  const [qty, setQty] = useState({}); // { itemId: number }
  const [packagingId, setPackagingId] = useState('woven');
  const [note, setNote] = useState('');

  const visible = group === 'All' ? HAMPER_ITEMS : HAMPER_ITEMS.filter((i) => i.group === group);
  const packaging = HAMPER_PACKAGING.find((p) => p.id === packagingId);

  const selected = useMemo(
    () => HAMPER_ITEMS.filter((i) => qty[i.id] > 0).map((i) => ({ ...i, qty: qty[i.id] })),
    [qty],
  );
  const itemCount = selected.reduce((n, i) => n + i.qty, 0);
  const itemsTotal = selected.reduce((n, i) => n + i.qty * i.price, 0);
  const total = itemsTotal + (itemCount ? packaging.price : 0);
  const ready = itemCount >= HAMPER_MIN_ITEMS;

  const setItem = (id, value) => setQty((q) => ({ ...q, [id]: Math.max(0, Math.min(MAX_PER_ITEM, value)) }));
  const reset = () => {
    setQty({});
    setNote('');
    setPackagingId('woven');
  };

  const addToCart = () => {
    if (!ready) return;
    addCustomHamper({
      items: selected.map(({ id, name, unit, price, qty: q }) => ({ id, name, unit, price, qty: q })),
      packaging,
      note: note.trim(),
      total,
    });
    notify('Your custom hamper has been added to the cart');
    reset();
  };

  const Summary = (
    <div className="bg-white shadow-soft">
      <div className="border-b border-forest/10 p-6">
        <p className="text-xs font-semibold uppercase tracking-label text-terracotta-700">Your hamper</p>
        <p className="mt-1 font-display text-2xl text-forest">{itemCount} item{itemCount === 1 ? '' : 's'} selected</p>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-cream-200">
          <div className="h-full bg-gold transition-[width] duration-300" style={{ width: `${Math.min(100, (itemCount / HAMPER_MIN_ITEMS) * 100)}%` }} />
        </div>
        <p className="mt-2 text-xs text-charcoal-500">
          {ready ? 'Looking good! Add more or check out when ready.' : `Add at least ${HAMPER_MIN_ITEMS - itemCount} more item${HAMPER_MIN_ITEMS - itemCount === 1 ? '' : 's'} to build your hamper.`}
        </p>
      </div>

      <div className="max-h-[300px] overflow-y-auto px-6">
        {selected.length === 0 ? (
          <p className="py-8 text-center text-sm text-charcoal-500">Your hamper is empty. Start adding items from the list.</p>
        ) : (
          <ul className="divide-y divide-forest/10">
            {selected.map((i) => (
              <li key={i.id} className="flex items-center gap-3 py-3 text-sm">
                <span className="flex h-6 min-w-[24px] items-center justify-center rounded-full bg-forest/[0.08] px-1.5 text-xs font-bold text-forest">{i.qty}×</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold text-charcoal">{i.name}</span>
                  <span className="text-xs text-charcoal-500">{i.unit}</span>
                </span>
                <span className="font-semibold tabular-nums">{formatPrice(i.qty * i.price)}</span>
                <button onClick={() => setItem(i.id, 0)} className="p-1 text-charcoal-500 hover:text-terracotta-700" aria-label={`Remove ${i.name}`}>
                  <X className="h-3.5 w-3.5" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <dl className="space-y-2 border-t border-forest/10 p-6 text-sm">
        <div className="flex justify-between"><dt className="text-charcoal-600">Items</dt><dd className="font-semibold tabular-nums">{formatPrice(itemsTotal)}</dd></div>
        <div className="flex justify-between"><dt className="text-charcoal-600">{packaging.name}</dt><dd className="font-semibold tabular-nums">{itemCount ? formatPrice(packaging.price) : formatPrice(0)}</dd></div>
        <div className="flex items-baseline justify-between border-t border-forest/15 pt-3">
          <dt className="font-bold text-forest">Total</dt>
          <dd className="text-2xl font-extrabold tabular-nums text-forest" aria-live="polite">{formatPrice(total)}</dd>
        </div>
      </dl>
      <div className="space-y-3 px-6 pb-6">
        <button
          type="button"
          onClick={addToCart}
          disabled={!ready}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[3px] bg-forest text-sm font-semibold text-cream transition hover:bg-pine disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ShoppingBag className="h-4 w-4" aria-hidden /> Add Custom Hamper to Cart
        </button>
        {itemCount > 0 && (
          <button type="button" onClick={reset} className="inline-flex w-full items-center justify-center gap-2 text-sm font-semibold text-charcoal-500 hover:text-terracotta-700">
            <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Start over
          </button>
        )}
      </div>
    </div>
  );

  return (
    <>
      <PageHeader
        eyebrow="Build your own hamper"
        title="Pick every item. Choose the basket. We’ll pack it with care."
        text="Create a foodstuff hamper that fits your family, your budget or the person you’re gifting. Your total updates as you go."
        crumbs={[{ label: 'Food Hampers', to: '/hampers' }, { label: 'Build a Hamper' }]}
        image={IMAGES.wovenBasket}
      />

      <Container className="py-10 pb-32 sm:py-14 lg:pb-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
          <div className="min-w-0 space-y-14">
            {/* Step 1 */}
            <section aria-labelledby="step-items">
              <StepTitle n={1} title="Choose your food items" text={`Up to ${MAX_PER_ITEM} of each item. Minimum ${HAMPER_MIN_ITEMS} items per hamper.`} />
              <div className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist" aria-label="Item categories">
                {HAMPER_GROUPS.map((g) => (
                  <button
                    key={g}
                    role="tab"
                    aria-selected={group === g}
                    onClick={() => setGroup(g)}
                    className={classNames(
                      'shrink-0 rounded-full border px-4 py-2 text-[13px] font-semibold transition',
                      group === g ? 'border-forest bg-forest text-cream' : 'border-forest/20 bg-white text-charcoal hover:border-forest/60',
                    )}
                  >
                    {g}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-1 gap-4 min-[440px]:grid-cols-2 xl:grid-cols-3">
                {visible.map((item) => {
                  const q = qty[item.id] ?? 0;
                  return (
                    <article key={item.id} className={classNames('flex flex-col bg-white shadow-soft ring-1 transition', q ? 'ring-2 ring-forest' : 'ring-forest/[0.06]')}>
                      <div className="relative overflow-hidden">
                        <ItemImage item={item} />
                        {q > 0 && (
                          <span className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-forest text-cream shadow-soft">
                            <Check className="h-4 w-4" aria-hidden />
                          </span>
                        )}
                      </div>
                      <div className="flex flex-1 flex-col p-4">
                        <p className="text-[10px] font-semibold uppercase tracking-label text-charcoal-500">{item.group}</p>
                        <h3 className="mt-1 font-display text-lg leading-snug text-forest">{item.name}</h3>
                        <p className="text-xs text-charcoal-500">{item.unit}</p>
                        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
                          <span className="font-extrabold tabular-nums text-forest">{formatPrice(item.price)}</span>
                          {q === 0 ? (
                            <button
                              type="button"
                              onClick={() => setItem(item.id, 1)}
                              className="inline-flex h-8 items-center gap-1.5 rounded-[3px] border border-forest px-3 text-xs font-bold text-forest transition hover:bg-forest hover:text-cream"
                              aria-label={`Add ${item.name} ${item.unit}`}
                            >
                              <Plus className="h-3.5 w-3.5" aria-hidden /> Add
                            </button>
                          ) : (
                            <QuantityStepper size="sm" min={0} max={MAX_PER_ITEM} value={q} onChange={(v) => setItem(item.id, v)} label={`Quantity of ${item.name}`} />
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            {/* Step 2 */}
            <section aria-labelledby="step-packaging">
              <StepTitle n={2} title="Choose your packaging" text="Every option is lined, padded and sealed for safe delivery." />
              <div className="grid gap-4 sm:grid-cols-3" role="radiogroup" aria-label="Hamper packaging">
                {HAMPER_PACKAGING.map((p) => {
                  const active = p.id === packagingId;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setPackagingId(p.id)}
                      className={classNames('group overflow-hidden bg-white text-left shadow-soft transition', active ? 'ring-2 ring-forest' : 'ring-1 ring-forest/[0.06] hover:ring-forest/40')}
                    >
                      <div className="relative">
                        <img src={p.image} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
                        {active && (
                          <span className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-forest text-cream">
                            <Check className="h-4 w-4" aria-hidden />
                          </span>
                        )}
                      </div>
                      <div className="p-4">
                        <p className="font-display text-lg text-forest">{p.name}</p>
                        <p className="text-xs text-charcoal-500">{p.note}</p>
                        <p className="mt-2 text-sm font-extrabold text-forest">+{formatPrice(p.price)}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Step 3 */}
            <section aria-labelledby="step-note">
              <StepTitle n={3} title="Add a gift message" text="Optional. We’ll handwrite it on a TollyB gift card." />
              <div className="bg-white p-5 shadow-soft">
                <label htmlFor="gift-note" className="flex items-center gap-2 text-xs font-semibold uppercase tracking-label text-charcoal-600">
                  <Gift className="h-4 w-4 text-gold-600" aria-hidden /> Gift note
                </label>
                <textarea
                  id="gift-note"
                  rows={3}
                  maxLength={NOTE_LIMIT}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Happy new home, Mummy! With love from Tolu and the kids."
                  className="mt-3 w-full resize-none rounded-[3px] border border-forest/20 bg-cream/40 px-4 py-3 text-[15px] focus:border-forest focus:outline-none focus:ring-1 focus:ring-forest"
                />
                <p className="mt-1 text-right text-xs text-charcoal-500">{note.length}/{NOTE_LIMIT}</p>
              </div>
            </section>
          </div>

          <aside id="hamper-summary" className="hidden lg:block" aria-label="Hamper summary">
            <div className="sticky top-28">{Summary}</div>
          </aside>
          <div className="lg:hidden">{Summary}</div>
        </div>
      </Container>

      {/* Mobile sticky total */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-forest/10 bg-cream/95 px-4 py-3 backdrop-blur lg:hidden">
        <div className="flex items-center gap-3">
          <div className="flex-1">
            <p className="text-xs text-charcoal-500">{itemCount} items · {packaging.name}</p>
            <p className="text-lg font-extrabold tabular-nums text-forest">{formatPrice(total)}</p>
          </div>
          <button
            type="button"
            onClick={addToCart}
            disabled={!ready}
            className="inline-flex h-11 items-center gap-2 rounded-[3px] bg-forest px-5 text-sm font-semibold text-cream disabled:opacity-40"
          >
            <Sparkles className="h-4 w-4" aria-hidden /> {ready ? 'Add to Cart' : `Add ${HAMPER_MIN_ITEMS - itemCount} more`}
          </button>
        </div>
      </div>
    </>
  );
}
