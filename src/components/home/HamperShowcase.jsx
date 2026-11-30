import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';
import HamperCard from '../product/HamperCard';
import { products } from '../../data/products';
import { IMAGES } from '../../data/images';

export function BuildHamperBanner() {
  return (
    <div className="grid overflow-hidden bg-forest text-cream md:grid-cols-[1.2fr_1fr]">
      <div className="p-8 sm:p-12">
        <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-label text-gold">
          <Sparkles className="h-4 w-4" aria-hidden /> Build your own
        </p>
        <h3 className="mt-3 font-display text-3xl leading-heading tracking-heading sm:text-4xl">Your hamper, your way.</h3>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-cream/75">
          Choose the rice, beans, garri, oils, pasta and snacks you want, pick a basket or gift box and watch your total update live.
        </p>
        <Button to="/build-hamper" variant="gold" size="lg" className="mt-8">
          Start building <ArrowRight className="h-4 w-4" aria-hidden />
        </Button>
      </div>
      <div className="relative min-h-[220px]">
        <img src={IMAGES.kraftGift} alt="Kraft gift box tied with ribbon" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest via-forest/10 to-transparent md:via-transparent" />
      </div>
    </div>
  );
}

export default function HamperShowcase() {
  const hampers = products.filter((p) => p.collection === 'hampers');
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Food hamper collection"
          title="Hampers packed with care, delivered with love"
          text="Four ready made collections for every budget, from everyday essentials to luxurious gift baskets."
          action={
            <Link to="/hampers" className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest underline decoration-gold decoration-2 underline-offset-[6px] hover:text-terracotta-700">
              Compare all hampers <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          }
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 xl:grid-cols-4">
          {hampers.map((h) => (
            <HamperCard key={h.id} product={h} compact />
          ))}
        </div>
        <div className="mt-10">
          <BuildHamperBanner />
        </div>
      </Container>
    </section>
  );
}
