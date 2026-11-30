import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Check, ChevronLeft, ChevronRight, Heart, RotateCcw, ShieldCheck, ShoppingBag, Truck, Zap } from 'lucide-react';
import Container from '../components/ui/Container';
import Rating from '../components/ui/Rating';
import QuantityStepper from '../components/ui/QuantityStepper';
import Button from '../components/ui/Button';
import SectionHeading from '../components/ui/SectionHeading';
import ProductMedia from '../components/product/ProductMedia';
import OptionSelector from '../components/product/OptionSelector';
import ProductGrid from '../components/product/ProductGrid';
import { api } from '../services/api';
import { products, CATEGORIES } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import usePageTitle from '../hooks/usePageTitle';
import { classNames, formatPrice } from '../utils/format';
import NotFound from './NotFound';

const COLLECTION_LINKS = { 'plantain-chips': '/plantain-chips', groundnuts: '/groundnuts', hampers: '/hampers' };
const COLLECTION_NAMES = { 'plantain-chips': 'Plantain Chips', groundnuts: 'Groundnuts', hampers: 'Food Hampers' };

function Gallery({ product }) {
  const [active, setActive] = useState(0);
  // Slide 0 is the main product image (product.media.photo); the rest are detail/lifestyle photos.
  const extras = product.gallery.filter((g) => g !== product.media?.photo);
  const slides = [{ type: 'main' }, ...extras.map((src) => ({ type: 'photo', src }))];
  const go = (d) => setActive((a) => (a + d + slides.length) % slides.length);

  useEffect(() => setActive(0), [product.id]);

  const renderSlide = (s, cls) =>
    s.type === 'main' ? (
      <ProductMedia product={product} className={cls} eager />
    ) : (
      <div className={classNames('overflow-hidden bg-cream-200', cls)}>
        <img src={s.src} alt={`${product.name} detail`} className="h-full w-full object-cover" />
      </div>
    );

  return (
    <div className="flex flex-col-reverse gap-3 sm:flex-row">
      <div className="flex gap-3 sm:flex-col" role="tablist" aria-label="Product images">
        {slides.map((s, i) => (
          <button
            key={i}
            role="tab"
            aria-selected={active === i}
            aria-label={`Show image ${i + 1}`}
            onClick={() => setActive(i)}
            className={classNames('w-[72px] shrink-0 ring-offset-2 ring-offset-cream transition sm:w-20', active === i ? 'ring-2 ring-forest' : 'opacity-70 hover:opacity-100')}
          >
            {renderSlide(s, 'aspect-[4/5] w-full')}
          </button>
        ))}
      </div>
      <div className="relative flex-1">
        {renderSlide(slides[active], 'aspect-[4/5] w-full')}
        {slides.length > 1 && (
          <>
            <button onClick={() => go(-1)} className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-forest shadow-soft hover:bg-white" aria-label="Previous image">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button onClick={() => go(1)} className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-forest shadow-soft hover:bg-white" aria-label="Next image">
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default function ProductDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const wishlist = useWishlist();
  const [product, setProduct] = useState(undefined);
  const [size, setSize] = useState(null);
  const [flavour, setFlavour] = useState(null);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState('details');

  useEffect(() => {
    api.getProduct(slug).then((p) => {
      setProduct(p);
      if (p) {
        setSize(p.sizes[Math.min(1, p.sizes.length - 1)]);
        setFlavour(p.flavours?.[0] ?? null);
        setQty(1);
        setTab('details');
      }
    });
  }, [slug]);

  usePageTitle(product?.name ?? 'Product');

  if (product === null) return <NotFound />;
  if (!product || !size) return <div className="min-h-[60vh]" />;

  const isHamper = product.collection === 'hampers';
  const saved = wishlist.has(product.id);
  const related = products.filter((p) => p.collection === product.collection && p.id !== product.id).slice(0, 4);
  const categoryName = CATEGORIES.find((c) => c.id === product.category)?.name;

  const tabs = [
    { id: 'details', label: 'Description' },
    { id: 'contents', label: isHamper ? 'What’s inside' : 'Ingredients' },
    { id: 'delivery', label: 'Delivery & returns' },
  ];

  return (
    <>
      <Container className="py-6">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-xs font-medium text-charcoal-500">
          <Link to="/" className="hover:text-forest">Home</Link>
          <ChevronRight className="h-3 w-3" aria-hidden />
          <Link to={COLLECTION_LINKS[product.collection]} className="hover:text-forest">{COLLECTION_NAMES[product.collection]}</Link>
          <ChevronRight className="h-3 w-3" aria-hidden />
          <span className="text-forest">{product.name}</span>
        </nav>
      </Container>

      <Container className="pb-16 sm:pb-24">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <Gallery product={product} />

          <div>
            <p className="text-xs font-semibold uppercase tracking-label text-terracotta-700">{categoryName}</p>
            <h1 className="mt-2 font-display text-4xl font-medium leading-heading tracking-heading text-forest sm:text-[44px]">{product.name}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-4">
              <Rating value={product.rating} reviews={product.reviews} size="md" />
              <span className="text-xs text-charcoal-500">{product.reviews} verified reviews</span>
            </div>
            <p className="mt-5 text-3xl font-extrabold tabular-nums text-forest">{formatPrice(size.price)}</p>
            <p className="mt-1 text-xs text-charcoal-500">{size.label} · {size.weight} · VAT inclusive</p>
            <p className="mt-6 text-[15px] leading-relaxed text-charcoal-600">{product.description}</p>

            <div className="mt-8 space-y-6 border-t border-forest/10 pt-8">
              {product.flavours?.length > 0 && (
                <OptionSelector label="Flavour" options={product.flavours} value={flavour?.id} onChange={setFlavour} />
              )}
              {product.sizes.length > 1 && (
                <OptionSelector
                  label="Size"
                  options={product.sizes.map((s) => ({ ...s, name: `${s.label} · ${s.weight}` }))}
                  value={size.id}
                  onChange={(s) => setSize(product.sizes.find((x) => x.id === s.id))}
                />
              )}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <QuantityStepper value={qty} onChange={setQty} />
              <Button className="flex-1" size="md" onClick={() => addItem(product, { size, flavour, qty })}>
                <ShoppingBag className="h-4 w-4" aria-hidden /> Add to Cart · {formatPrice(size.price * qty)}
              </Button>
              <button
                type="button"
                onClick={() => wishlist.toggle(product)}
                aria-pressed={saved}
                aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-[3px] border border-forest/20 bg-white text-forest transition hover:border-forest sm:w-11"
              >
                <Heart className={classNames('h-4 w-4', saved && 'fill-terracotta text-terracotta')} />
                <span className="sm:hidden">{saved ? 'Saved' : 'Save to wishlist'}</span>
              </button>
            </div>
            <Button
              variant="gold"
              className="mt-3 w-full"
              onClick={() => {
                addItem(product, { size, flavour, qty });
                navigate('/checkout');
              }}
            >
              <Zap className="h-4 w-4" aria-hidden /> Buy Now
            </Button>

            <ul className="mt-8 grid grid-cols-1 gap-3 bg-white p-5 text-sm text-charcoal-600 shadow-soft sm:grid-cols-3">
              <li className="flex items-center gap-2"><Truck className="h-4 w-4 text-gold-600" aria-hidden /> Lagos next day</li>
              <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-gold-600" aria-hidden /> Sealed fresh</li>
              <li className="flex items-center gap-2"><RotateCcw className="h-4 w-4 text-gold-600" aria-hidden /> Easy returns</li>
            </ul>

            <div className="mt-10">
              <div className="flex gap-6 border-b border-forest/15" role="tablist">
                {tabs.map((t) => (
                  <button
                    key={t.id}
                    role="tab"
                    aria-selected={tab === t.id}
                    onClick={() => setTab(t.id)}
                    className={classNames('-mb-px border-b-2 pb-3 text-sm font-semibold transition', tab === t.id ? 'border-forest text-forest' : 'border-transparent text-charcoal-500 hover:text-forest')}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <div className="py-6 text-[15px] leading-relaxed text-charcoal-600" role="tabpanel">
                {tab === 'details' && (
                  <ul className="grid gap-2.5 sm:grid-cols-2">
                    {product.highlights.map((h) => (
                      <li key={h} className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-forest" aria-hidden /> {h}</li>
                    ))}
                  </ul>
                )}
                {tab === 'contents' &&
                  (isHamper ? (
                    <ul className="grid gap-2.5 sm:grid-cols-2">
                      {product.contents.map((c) => (
                        <li key={c} className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-gold-600" aria-hidden /> {c}</li>
                      ))}
                    </ul>
                  ) : (
                    <>
                      <p>{product.ingredients}</p>
                      <p className="mt-3 text-sm text-charcoal-500">Allergen information: prepared in a kitchen that also handles groundnuts (peanuts) and wheat.</p>
                    </>
                  ))}
                {tab === 'delivery' && (
                  <div className="space-y-3">
                    <p><strong className="text-forest">Lagos:</strong> same or next day delivery, ₦2,500, free on orders above ₦50,000.</p>
                    <p><strong className="text-forest">Other states:</strong> 2 to 4 working days via our logistics partners, from ₦4,500.</p>
                    <p><strong className="text-forest">Returns:</strong> if a pack arrives damaged or unsealed, send us a photo within 48 hours for a free replacement.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </Container>

      {related.length > 0 && (
        <section className="bg-white py-16 sm:py-20">
          <Container>
            <SectionHeading eyebrow="You may also like" title="More from this collection" />
            <ProductGrid products={related} className="mt-10" />
          </Container>
        </section>
      )}
    </>
  );
}
