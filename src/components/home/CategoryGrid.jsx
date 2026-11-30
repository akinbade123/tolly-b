import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import { CATEGORIES, products } from '../../data/products';

const LINKS = {
  'chips-pouch': '/shop?category=chips-pouch',
  'chips-container': '/shop?category=chips-container',
  groundnuts: '/groundnuts',
  hampers: '/hampers',
};

export default function CategoryGrid() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Shop by category"
          title="Four ways to bring home the crunch"
          text="From grab and go pouches to generous family hampers, everything is prepared, packed and sealed by our team in Lagos."
        />
        <div className="mt-10 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-5 lg:mt-14 lg:grid-cols-4">
          {CATEGORIES.map((c, i) => {
            const count = products.filter((p) => p.category === c.id).length;
            return (
              <Link
                key={c.id}
                to={LINKS[c.id]}
                className="group relative block aspect-[4/5] overflow-hidden bg-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
              >
                <img src={c.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-900 via-forest-900/70 via-45% to-forest-900/5" />
                <span className="absolute left-5 top-5 font-mono text-xs font-medium tracking-label text-cream/80">0{i + 1}</span>
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-label text-gold">{count} products</p>
                  <h3 className="mt-2 font-display text-2xl leading-tight text-cream">{c.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream/75">{c.blurb}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 border-b border-gold pb-0.5 text-sm font-semibold text-cream transition group-hover:gap-2.5">
                    Shop now <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
