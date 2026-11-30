import { ArrowRight } from 'lucide-react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';
import ProductGrid from '../product/ProductGrid';
import { products } from '../../data/products';

export default function BestSellers() {
  const top = [...products].filter((p) => p.collection !== 'hampers').sort((a, b) => b.popularity - a.popularity).slice(0, 4);
  return (
    <section className="bg-white py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Customer favourites"
          title="Best sellers"
          text="The chips and groundnuts our customers reorder most. Pick a flavour and size right from the card."
          action={
            <Button to="/shop" variant="outline">
              View all products <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
          }
        />
        <ProductGrid products={top} className="mt-10 lg:mt-14" />
      </Container>
    </section>
  );
}
