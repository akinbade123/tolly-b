import { Heart } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import Container from '../components/ui/Container';
import Button from '../components/ui/Button';
import ProductGrid from '../components/product/ProductGrid';
import { products } from '../data/products';
import { useWishlist } from '../context/WishlistContext';
import usePageTitle from '../hooks/usePageTitle';

export default function Wishlist() {
  usePageTitle('Wishlist');
  const { ids } = useWishlist();
  const saved = ids.map((id) => products.find((p) => p.id === id)).filter(Boolean);

  return (
    <>
      <PageHeader title="Your wishlist" crumbs={[{ label: 'Wishlist' }]} text={saved.length ? `${saved.length} saved product${saved.length > 1 ? 's' : ''}.` : undefined} />
      <Container className="py-10 sm:py-14">
        {saved.length ? (
          <ProductGrid products={saved} />
        ) : (
          <div className="flex flex-col items-center bg-white px-6 py-20 text-center shadow-soft">
            <Heart className="h-10 w-10 text-gold-600" aria-hidden />
            <p className="mt-4 font-display text-3xl text-forest">Nothing saved yet</p>
            <p className="mt-2 max-w-sm text-sm text-charcoal-600">Tap the heart on any product to keep it here for later.</p>
            <Button to="/shop" className="mt-7">Browse Products</Button>
          </div>
        )}
      </Container>
    </>
  );
}
