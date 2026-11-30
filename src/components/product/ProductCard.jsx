import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import ProductMedia from './ProductMedia';
import Rating from '../ui/Rating';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { classNames, formatPrice } from '../../utils/format';

const BADGE_STYLES = {
  'Best Seller': 'bg-forest text-cream',
  New: 'bg-terracotta text-white',
  Premium: 'bg-gold text-forest-900',
  'Most Gifted': 'bg-gold text-forest-900',
};

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const wishlist = useWishlist();
  const [size, setSize] = useState(product.sizes[Math.min(1, product.sizes.length - 1)]);
  const [flavour, setFlavour] = useState(product.flavours?.[0] ?? null);
  const saved = wishlist.has(product.id);
  const url = `/product/${product.slug}`;

  return (
    <article className="group flex h-full flex-col bg-white shadow-soft ring-1 ring-forest/[0.06] transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative">
        <Link to={url} aria-label={`View ${product.name}`} tabIndex={-1}>
          <ProductMedia
            product={product}
            className="aspect-[4/5] w-full"
            imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </Link>
        {product.badge && (
          <span className={classNames('absolute left-3 top-3 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-label', BADGE_STYLES[product.badge])}>
            {product.badge}
          </span>
        )}
        <button
          type="button"
          onClick={() => wishlist.toggle(product)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-forest shadow-soft backdrop-blur transition hover:bg-white"
        >
          <Heart className={classNames('h-4 w-4 transition', saved && 'fill-terracotta text-terracotta')} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <span className="text-[10px] font-semibold uppercase tracking-label text-charcoal-500">{product.packaging}</span>
          <Rating value={product.rating} reviews={product.reviews} />
        </div>
        <h3 className="font-display text-lg font-medium leading-snug text-forest">
          <Link to={url} className="hover:underline hover:decoration-gold hover:decoration-2 hover:underline-offset-4">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-charcoal-600">{product.tagline}</p>

        {product.flavours?.length > 1 && (
          <div className="mt-3 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Flavour">
            {product.flavours.map((f) => (
              <button
                key={f.id}
                type="button"
                role="radio"
                aria-checked={flavour?.id === f.id}
                onClick={() => setFlavour(f)}
                className={classNames(
                  'rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition',
                  flavour?.id === f.id ? 'border-forest bg-forest/5 text-forest' : 'border-transparent text-charcoal-500 hover:text-forest',
                )}
              >
                {f.name}
              </button>
            ))}
          </div>
        )}

        {product.sizes.length > 1 && (
          <div className="mt-3 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Size">
            {product.sizes.map((s) => (
              <button
                key={s.id}
                type="button"
                role="radio"
                aria-checked={size.id === s.id}
                onClick={() => setSize(s)}
                className={classNames(
                  'rounded-[3px] border px-2 py-1 text-[11px] font-bold transition',
                  size.id === s.id ? 'border-forest bg-forest text-cream' : 'border-forest/15 text-charcoal-600 hover:border-forest/50',
                )}
              >
                {s.weight.split(' · ')[0]}
              </button>
            ))}
          </div>
        )}

        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <div>
            <p className="text-[11px] font-medium text-charcoal-500">{size.label}</p>
            <p className="text-lg font-extrabold tabular-nums text-forest">{formatPrice(size.price)}</p>
          </div>
          <button
            type="button"
            onClick={() => addItem(product, { size, flavour })}
            className="inline-flex h-10 items-center gap-2 rounded-[3px] bg-forest px-4 text-[13px] font-semibold text-cream transition hover:bg-pine focus:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
            aria-label={`Add ${product.name}, ${size.weight}${flavour ? `, ${flavour.name}` : ''} to cart`}
          >
            <ShoppingBag className="h-4 w-4" aria-hidden />
            <span>Add</span>
          </button>
        </div>
      </div>
    </article>
  );
}
