import { Link } from 'react-router-dom';
import { Check, Heart, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import Rating from '../ui/Rating';
import { classNames, formatPrice } from '../../utils/format';

const TIER_STYLES = {
  Small: 'bg-cream text-forest',
  Medium: 'bg-cream text-forest',
  Large: 'bg-cream text-forest',
  Premium: 'bg-gold text-forest-900',
};

export default function HamperCard({ product, compact = false }) {
  const { addItem } = useCart();
  const wishlist = useWishlist();
  const saved = wishlist.has(product.id);
  const visible = compact ? 5 : 7;
  const extra = product.contents.length - visible;
  const price = product.sizes[0].price;

  return (
    <article className={classNames('group flex h-full flex-col bg-white shadow-soft ring-1 ring-forest/[0.06] transition duration-300 hover:shadow-lift', product.tier === 'Premium' && 'ring-gold/60')}>
      <div className="relative aspect-[4/3] overflow-hidden">
        <Link to={`/product/${product.slug}`} tabIndex={-1} aria-label={`View ${product.name}`}>
          <img src={product.media.photo} alt={`${product.name} in a ${product.packaging.toLowerCase()}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        </Link>
        <span className={classNames('absolute left-4 top-4 px-3 py-1 text-[10px] font-semibold uppercase tracking-label shadow-soft', TIER_STYLES[product.tier])}>
          {product.tier}
        </span>
        <button
          type="button"
          onClick={() => wishlist.toggle(product)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-forest shadow-soft transition hover:bg-white"
        >
          <Heart className={classNames('h-4 w-4', saved && 'fill-terracotta text-terracotta')} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-xl leading-snug text-forest">
              <Link to={`/product/${product.slug}`} className="hover:underline hover:decoration-gold hover:underline-offset-4">{product.name}</Link>
            </h3>
            <p className="mt-1 text-[13px] text-charcoal-600">{product.tagline}</p>
          </div>
        </div>
        <Rating value={product.rating} reviews={product.reviews} className="mt-3" />

        <div className="mt-5 border-t border-dashed border-forest/15 pt-4">
          <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-label text-charcoal-500">What’s inside · {product.packaging}</p>
          <ul className="space-y-1.5">
            {product.contents.slice(0, visible).map((c) => (
              <li key={c} className="flex gap-2 text-[13px] text-charcoal">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-600" aria-hidden /> {c}
              </li>
            ))}
          </ul>
          {extra > 0 && (
            <Link to={`/product/${product.slug}`} className="mt-2 inline-block text-[13px] font-semibold text-forest underline decoration-gold underline-offset-4">
              + {extra} more item{extra > 1 ? 's' : ''}
            </Link>
          )}
        </div>

        <div className="mt-auto flex items-end justify-between gap-3 pt-6">
          <div>
            <p className="text-[11px] font-medium text-charcoal-500">{product.sizes[0].weight}</p>
            <p className="text-2xl font-extrabold tabular-nums text-forest">{formatPrice(price)}</p>
          </div>
          <button
            type="button"
            onClick={() => addItem(product)}
            className={classNames('inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-[3px] bg-forest text-sm font-semibold text-cream transition hover:bg-pine', compact ? 'px-4' : 'px-5')}
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingBag className="h-4 w-4" aria-hidden /> {compact ? 'Add' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </article>
  );
}
