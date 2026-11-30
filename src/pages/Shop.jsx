import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PackageSearch, Search, SlidersHorizontal, X } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import Container from '../components/ui/Container';
import ProductGrid from '../components/product/ProductGrid';
import Button from '../components/ui/Button';
import { api } from '../services/api';
import { CATEGORIES } from '../data/products';
import { searchProducts } from '../components/layout/SearchPanel';
import useLockBody from '../hooks/useLockBody';
import usePageTitle from '../hooks/usePageTitle';
import { classNames, formatPrice } from '../utils/format';

const SORTS = [
  { id: 'popular', label: 'Most popular' },
  { id: 'rating', label: 'Highest rated' },
  { id: 'price-asc', label: 'Price: low to high' },
  { id: 'price-desc', label: 'Price: high to low' },
];

const PRICE_PRESETS = [
  { id: 'u2', label: 'Under ₦2,000', min: 0, max: 2000 },
  { id: '2-10', label: '₦2,000 to ₦10,000', min: 2000, max: 10000 },
  { id: '10-50', label: '₦10,000 to ₦50,000', min: 10000, max: 50000 },
  { id: 'o50', label: 'Above ₦50,000', min: 50000, max: null },
];

const fromPrice = (p) => Math.min(...p.sizes.map((s) => s.price));

function Filters({ params, update, counts }) {
  const selected = (params.get('category') ?? '').split(',').filter(Boolean);
  const min = params.get('min') ?? '';
  const max = params.get('max') ?? '';
  const [minDraft, setMinDraft] = useState(min);
  const [maxDraft, setMaxDraft] = useState(max);

  useEffect(() => {
    setMinDraft(min);
    setMaxDraft(max);
  }, [min, max]);

  const toggleCategory = (id) => {
    const next = selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id];
    update({ category: next.join(',') || null });
  };

  const applyCustom = (e) => {
    e.preventDefault();
    update({ min: minDraft || null, max: maxDraft || null });
  };

  return (
    <div className="space-y-8">
      <fieldset>
        <legend className="mb-4 text-xs font-semibold uppercase tracking-label text-charcoal-600">Category</legend>
        <div className="space-y-3">
          {CATEGORIES.map((c) => (
            <label key={c.id} className="flex cursor-pointer items-center gap-3 text-sm text-charcoal">
              <input
                type="checkbox"
                checked={selected.includes(c.id)}
                onChange={() => toggleCategory(c.id)}
                className="h-4 w-4 rounded-sm border-forest/30 accent-forest"
              />
              <span className="flex-1">{c.name}</span>
              <span className="font-mono text-xs text-charcoal-500">{counts[c.id] ?? 0}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-4 text-xs font-semibold uppercase tracking-label text-charcoal-600">Price</legend>
        <div className="space-y-3">
          {PRICE_PRESETS.map((p) => {
            const active = min === String(p.min) && max === (p.max == null ? '' : String(p.max));
            return (
              <label key={p.id} className="flex cursor-pointer items-center gap-3 text-sm text-charcoal">
                <input
                  type="radio"
                  name="price"
                  checked={active}
                  onChange={() => update({ min: String(p.min), max: p.max == null ? null : String(p.max) })}
                  className="h-4 w-4 accent-forest"
                />
                {p.label}
              </label>
            );
          })}
        </div>
        <form onSubmit={applyCustom} className="mt-4 flex items-center gap-2">
          <input
            inputMode="numeric"
            value={minDraft}
            onChange={(e) => setMinDraft(e.target.value.replace(/\D/g, ''))}
            placeholder="Min ₦"
            aria-label="Minimum price"
            className="h-10 w-full min-w-0 rounded-[3px] border border-forest/20 bg-white px-3 text-sm focus:border-forest focus:outline-none"
          />
          <span className="text-charcoal-500">to</span>
          <input
            inputMode="numeric"
            value={maxDraft}
            onChange={(e) => setMaxDraft(e.target.value.replace(/\D/g, ''))}
            placeholder="Max ₦"
            aria-label="Maximum price"
            className="h-10 w-full min-w-0 rounded-[3px] border border-forest/20 bg-white px-3 text-sm focus:border-forest focus:outline-none"
          />
          <button type="submit" className="h-10 shrink-0 rounded-[3px] bg-forest px-3 text-xs font-bold text-cream hover:bg-pine">
            Go
          </button>
        </form>
      </fieldset>
    </div>
  );
}

export default function Shop() {
  usePageTitle('Shop All Products');
  const [params, setParams] = useSearchParams();
  const [all, setAll] = useState([]);
  const [loading, setLoading] = useState(true);
  const [drawer, setDrawer] = useState(false);
  const [queryDraft, setQueryDraft] = useState(params.get('q') ?? '');
  useLockBody(drawer);

  useEffect(() => {
    api.getProducts().then((data) => {
      setAll(data);
      setLoading(false);
    });
  }, []);

  const q = params.get('q') ?? '';
  useEffect(() => setQueryDraft(q), [q]);

  const update = (patch) => {
    const next = new URLSearchParams(params);
    Object.entries(patch).forEach(([k, v]) => (v == null || v === '' ? next.delete(k) : next.set(k, v)));
    setParams(next, { replace: true });
  };

  const categories = (params.get('category') ?? '').split(',').filter(Boolean);
  const min = params.get('min') ? Number(params.get('min')) : null;
  const max = params.get('max') ? Number(params.get('max')) : null;
  const sort = params.get('sort') ?? 'popular';

  const searched = useMemo(() => {
    if (!q) return all;
    const ids = new Set(searchProducts(q).map((p) => p.id));
    return all.filter((p) => ids.has(p.id));
  }, [all, q]);

  const counts = useMemo(
    () => searched.reduce((acc, p) => ({ ...acc, [p.category]: (acc[p.category] ?? 0) + 1 }), {}),
    [searched],
  );

  const results = useMemo(() => {
    let list = searched.filter((p) => {
      if (categories.length && !categories.includes(p.category)) return false;
      const inRange = p.sizes.some((s) => (min == null || s.price >= min) && (max == null || s.price <= max));
      return inRange;
    });
    const sorters = {
      popular: (a, b) => b.popularity - a.popularity,
      rating: (a, b) => b.rating - a.rating || b.reviews - a.reviews,
      'price-asc': (a, b) => fromPrice(a) - fromPrice(b),
      'price-desc': (a, b) => fromPrice(b) - fromPrice(a),
    };
    return [...list].sort(sorters[sort] ?? sorters.popular);
  }, [searched, categories.join(','), min, max, sort]); // eslint-disable-line react-hooks/exhaustive-deps

  const chips = [
    q && { key: 'q', label: `“${q}”`, clear: () => update({ q: null }) },
    ...categories.map((c) => ({
      key: c,
      label: CATEGORIES.find((x) => x.id === c)?.name ?? c,
      clear: () => update({ category: categories.filter((x) => x !== c).join(',') || null }),
    })),
    (min != null || max != null) && {
      key: 'price',
      label: `${min != null ? formatPrice(min) : '₦0'} to ${max != null ? formatPrice(max) : 'any'}`,
      clear: () => update({ min: null, max: null }),
    },
  ].filter(Boolean);

  const clearAll = () => setParams({}, { replace: true });

  return (
    <>
      <PageHeader
        eyebrow="The full pantry"
        title="Shop all products"
        text="Plantain chips, bottled groundnuts and ready made foodstuff hampers, all in one place."
        crumbs={[{ label: 'Shop' }]}
      />

      <Container className="py-10 lg:py-14">
        <div className="lg:grid lg:grid-cols-[250px_1fr] lg:gap-12">
          <aside className="hidden lg:block" aria-label="Filters">
            <div className="sticky top-28">
              <h2 className="mb-6 font-display text-xl text-forest">Filter</h2>
              <Filters params={params} update={update} counts={counts} />
              {chips.length > 0 && (
                <button onClick={clearAll} className="mt-8 text-sm font-semibold text-terracotta-700 underline underline-offset-4">
                  Clear all filters
                </button>
              )}
            </div>
          </aside>

          <div>
            <div className="flex flex-col gap-4 border-b border-forest/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  update({ q: queryDraft.trim() || null });
                }}
                className="relative flex-1 sm:max-w-xs"
                role="search"
              >
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-500" aria-hidden />
                <input
                  value={queryDraft}
                  onChange={(e) => setQueryDraft(e.target.value)}
                  placeholder="Search products"
                  aria-label="Search products"
                  className="h-11 w-full rounded-[3px] border border-forest/20 bg-white pl-9 pr-3 text-sm focus:border-forest focus:outline-none"
                />
              </form>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setDrawer(true)}
                  className="inline-flex h-11 items-center gap-2 rounded-[3px] border border-forest/20 bg-white px-4 text-sm font-semibold text-forest lg:hidden"
                >
                  <SlidersHorizontal className="h-4 w-4" aria-hidden /> Filters
                  {chips.length > 0 && <span className="rounded-full bg-forest px-1.5 text-[11px] text-cream">{chips.length}</span>}
                </button>
                <label className="flex flex-1 items-center gap-2 text-sm text-charcoal-600 sm:flex-none">
                  <span className="hidden whitespace-nowrap sm:inline">Sort by</span>
                  <select
                    value={sort}
                    onChange={(e) => update({ sort: e.target.value === 'popular' ? null : e.target.value })}
                    className="h-11 w-full rounded-[3px] border border-forest/20 bg-white px-3 text-sm font-semibold text-forest focus:border-forest focus:outline-none"
                    aria-label="Sort products"
                  >
                    {SORTS.map((s) => (
                      <option key={s.id} value={s.id}>{s.label}</option>
                    ))}
                  </select>
                </label>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 py-4">
              <p className="mr-2 text-sm text-charcoal-600">
                <strong className="text-forest">{results.length}</strong> product{results.length === 1 ? '' : 's'}
              </p>
              {chips.map((c) => (
                <button key={c.key} onClick={c.clear} className="inline-flex items-center gap-1.5 rounded-full bg-forest/[0.07] px-3 py-1 text-xs font-semibold text-forest hover:bg-forest/15">
                  {c.label} <X className="h-3 w-3" aria-label="Remove filter" />
                </button>
              ))}
            </div>

            {loading ? (
              <div className="grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="aspect-[4/6] animate-pulse bg-cream-200" />
                ))}
              </div>
            ) : results.length ? (
              <ProductGrid products={results} cols={3} />
            ) : (
              <div className="flex flex-col items-center bg-white px-6 py-20 text-center">
                <PackageSearch className="h-10 w-10 text-gold-600" aria-hidden />
                <p className="mt-4 font-display text-2xl text-forest">No products match those filters</p>
                <p className="mt-2 max-w-sm text-sm text-charcoal-600">Try a different search, widen the price range or clear your filters.</p>
                <Button onClick={clearAll} className="mt-6">Clear all filters</Button>
              </div>
            )}
          </div>
        </div>
      </Container>

      {drawer && (
        <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <div className="absolute inset-0 animate-fade-in bg-charcoal/50" onClick={() => setDrawer(false)} aria-hidden />
          <div className="absolute inset-y-0 left-0 flex w-[86%] max-w-sm animate-slide-in-left flex-col bg-cream">
            <div className="flex h-16 items-center justify-between border-b border-forest/10 px-5">
              <h2 className="font-display text-xl text-forest">Filters</h2>
              <button onClick={() => setDrawer(false)} className="p-2 text-forest" aria-label="Close filters">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">
              <Filters params={params} update={update} counts={counts} />
            </div>
            <div className={classNames('grid gap-3 border-t border-forest/10 p-5', chips.length ? 'grid-cols-2' : 'grid-cols-1')}>
              {chips.length > 0 && <Button variant="outline" onClick={clearAll}>Clear</Button>}
              <Button onClick={() => setDrawer(false)}>Show {results.length} results</Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
