import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ShoppingBag } from 'lucide-react';
import ProductMedia from './ProductMedia';
import OptionSelector from './OptionSelector';
import QuantityStepper from '../ui/QuantityStepper';
import Rating from '../ui/Rating';
import { getProductById } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { classNames, formatPrice } from '../../utils/format';

const PACKAGING = [
  { id: 'pouch', productId: 'pc-pouch-classic', name: 'Stand up Pouch', note: 'Resealable · on the go' },
  { id: 'container', productId: 'pc-tub-classic', name: 'Clear Container', note: 'Screw lid · family size' },
];

/** Lets shoppers pick packaging type, flavour and size for plantain chips. */
export default function ChipsConfigurator({ heading = true }) {
  const { addItem } = useCart();
  const [packId, setPackId] = useState('pouch');
  const product = useMemo(() => getProductById(PACKAGING.find((p) => p.id === packId).productId), [packId]);
  const [flavourId, setFlavourId] = useState(product.flavours[0].id);
  const [sizeIdx, setSizeIdx] = useState(1);
  const [qty, setQty] = useState(1);

  const flavour = product.flavours.find((f) => f.id === flavourId) ?? product.flavours[0];
  const size = product.sizes[Math.min(sizeIdx, product.sizes.length - 1)];

  return (
    <div className="grid items-stretch gap-0 bg-white shadow-soft ring-1 ring-forest/[0.06] lg:grid-cols-2">
      <div className="relative">
        <ProductMedia
          product={product}
          className="aspect-square h-full w-full lg:aspect-auto lg:min-h-[560px]"
        />
        <span className="absolute left-5 top-5 bg-white/90 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-label text-forest backdrop-blur">
          {PACKAGING.find((p) => p.id === packId).name}
        </span>
      </div>

      <div className="flex flex-col p-6 sm:p-10">
        {heading && (
          <>
            <p className="text-xs font-semibold uppercase tracking-label text-terracotta-700">Plantain chips collection</p>
            <h2 className="mt-3 font-display text-3xl font-medium leading-heading tracking-heading text-forest sm:text-4xl">Choose your crunch</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-charcoal-600">
              Pick your packaging, flavour and size. Every pack is sealed the day it is fried, so it arrives crisp at your door.
            </p>
          </>
        )}

        <fieldset className="mt-8">
          <legend className="mb-2.5 text-xs font-semibold uppercase tracking-label text-charcoal-600">Packaging type</legend>
          <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label="Packaging type">
            {PACKAGING.map((p) => {
              const active = p.id === packId;
              return (
                <button
                  key={p.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => {
                    setPackId(p.id);
                    setSizeIdx(1);
                  }}
                  className={classNames(
                    'relative border p-4 text-left transition',
                    active ? 'border-forest bg-forest/[0.04] ring-1 ring-forest' : 'border-forest/15 hover:border-forest/50',
                  )}
                >
                  {active && <Check className="absolute right-3 top-3 h-4 w-4 text-forest" aria-hidden />}
                  <span className="block text-sm font-bold text-forest">{p.name}</span>
                  <span className="mt-0.5 block text-xs text-charcoal-500">{p.note}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="mt-6">
          <OptionSelector label="Flavour" options={product.flavours} value={flavour.id} onChange={(f) => setFlavourId(f.id)} />
        </div>

        <div className="mt-6">
          <OptionSelector
            label="Size"
            options={product.sizes.map((s) => ({ ...s, name: `${s.label} · ${s.weight}` }))}
            value={size.id}
            onChange={(s) => setSizeIdx(product.sizes.findIndex((x) => x.id === s.id))}
          />
        </div>

        <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-forest/10 pt-6">
          <div>
            <Rating value={product.rating} reviews={product.reviews} />
            <p className="mt-2 text-3xl font-extrabold tabular-nums text-forest">{formatPrice(size.price * qty)}</p>
            <p className="text-xs text-charcoal-500">{formatPrice(size.price)} each</p>
          </div>
          <div className="flex w-full gap-3 sm:w-auto">
            <QuantityStepper value={qty} onChange={setQty} />
            <button
              type="button"
              onClick={() => addItem(product, { size, flavour, qty })}
              className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-[3px] bg-forest px-6 text-sm font-semibold text-cream transition hover:bg-pine sm:flex-none"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden /> Add to Cart
            </button>
          </div>
        </div>
        <Link to={`/product/${product.slug}`} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-terracotta-700">
          Full product details <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </div>
  );
}
