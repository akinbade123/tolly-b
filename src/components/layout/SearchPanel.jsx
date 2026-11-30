import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { products, CATEGORIES } from '../../data/products';
import ProductMedia from '../product/ProductMedia';
import { formatPrice } from '../../utils/format';
import { minPrice } from '../../data/products';

const POPULAR = ['Plantain chips', 'Groundnuts', 'Spicy', 'Premium hamper', 'Family tub'];

export const searchProducts = (query) => {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/);
  const nameScore = (p) => terms.filter((t) => p.name.toLowerCase().includes(t.replace(/s$/, ''))).length;
  return products.filter((p) => {
    const hay = [
      p.name,
      p.tagline,
      p.packaging,
      CATEGORIES.find((c) => c.id === p.category)?.name,
      ...(p.flavours ?? []).map((f) => f.name),
      ...(p.contents ?? []),
    ]
      .join(' ')
      .toLowerCase();
    return terms.every((t) => hay.includes(t.replace(/s$/, '')));
  }).sort((a, b) => nameScore(b) - nameScore(a) || b.popularity - a.popularity);
};

export default function SearchPanel({ open, onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const results = useMemo(() => searchProducts(query).slice(0, 5), [query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const submit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`/shop?q=${encodeURIComponent(query.trim())}`);
    onClose();
  };

  return (
    <>
      <div className="absolute inset-x-0 top-full z-30 h-screen animate-fade-in bg-charcoal/40" onClick={onClose} aria-hidden />
      <div className="absolute inset-x-0 top-full z-40 animate-fade-up border-t border-forest/10 bg-cream shadow-lift" role="dialog" aria-label="Search products">
        <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
          <form onSubmit={submit} className="flex items-center gap-3 border-b-2 border-forest pb-3">
            <Search className="h-5 w-5 text-forest" aria-hidden />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search chips, groundnuts, hampers…"
              className="min-w-0 flex-1 bg-transparent font-display text-xl text-forest placeholder:text-charcoal-500/60 focus:outline-none sm:text-2xl"
              aria-label="Search products"
            />
            <button type="button" onClick={onClose} className="text-charcoal-500 hover:text-forest" aria-label="Close search">
              <X className="h-5 w-5" />
            </button>
          </form>

          {!query && (
            <div className="mt-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-label text-charcoal-500">Popular searches</p>
              <div className="flex flex-wrap gap-2">
                {POPULAR.map((p) => (
                  <button key={p} onClick={() => setQuery(p)} className="rounded-full border border-forest/20 px-3.5 py-1.5 text-sm text-forest transition hover:border-forest hover:bg-white">
                    {p}
                  </button>
                ))}
              </div>
            </div>
          )}

          {query && (
            <div className="mt-4">
              {results.length === 0 ? (
                <p className="py-6 text-sm text-charcoal-600">No products match “{query}”. Try “chips”, “groundnuts” or “hamper”.</p>
              ) : (
                <ul className="divide-y divide-forest/10">
                  {results.map((p) => (
                    <li key={p.id}>
                      <Link to={`/product/${p.slug}`} onClick={onClose} className="flex items-center gap-4 py-3 transition hover:bg-white/60">
                        <ProductMedia product={p} className="h-16 w-14 shrink-0" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-display text-base text-forest">{p.name}</p>
                          <p className="truncate text-xs text-charcoal-500">{p.tagline}</p>
                        </div>
                        <span className="text-sm font-bold text-forest">from {formatPrice(minPrice(p))}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              <button onClick={submit} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-terracotta-700">
                See all results for “{query}” <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
