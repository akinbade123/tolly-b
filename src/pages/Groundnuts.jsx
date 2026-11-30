import { Check } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import Container from '../components/ui/Container';
import SectionHeading from '../components/ui/SectionHeading';
import GroundnutSizes from '../components/product/GroundnutSizes';
import ProductGrid from '../components/product/ProductGrid';
import { products } from '../data/products';
import { IMAGES } from '../data/images';
import usePageTitle from '../hooks/usePageTitle';

const STEPS = [
  { n: '01', title: 'Sourced', text: 'Bought directly from groundnut farmers in Kano and Kaduna each harvest.' },
  { n: '02', title: 'Sorted by hand', text: 'Every kernel is checked; stones, shrivelled and broken nuts are removed.' },
  { n: '03', title: 'Slow roasted', text: 'Roasted in small batches for an even golden colour, never burnt.' },
  { n: '04', title: 'Sealed', text: 'Cooled, bottled and capped with a tamper proof seal on the same day.' },
];

export default function Groundnuts() {
  usePageTitle('Groundnuts');
  const list = products.filter((p) => p.category === 'groundnuts');

  return (
    <>
      <PageHeader
        eyebrow="Groundnut collection"
        title="Roasted groundnuts in clear PET bottles"
        text="Classic roasted, roasted & salted or spiced coated, in small, medium, large and family size bottles."
        crumbs={[{ label: 'Shop', to: '/shop' }, { label: 'Groundnuts' }]}
        image={IMAGES.groundnuts}
      />

      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
            <div>
              <SectionHeading eyebrow="Pick your size" title="Same great nuts, three bottle sizes" />
              <ul className="mt-6 space-y-3 text-[15px] text-charcoal-600">
                {['Small 35cl: a snack size bottle for your bag', 'Medium 75cl: our most popular size', 'Large 1.5L: the family and office favourite'].map((t) => (
                  <li key={t} className="flex gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden /> {t}
                  </li>
                ))}
              </ul>
            </div>
            <GroundnutSizes tone="light" />
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading eyebrow="All groundnut products" title="Bottled groundnuts" />
          <ProductGrid products={list} cols={3} className="mt-10" />
        </Container>
      </section>

      <section className="bg-forest py-16 text-cream sm:py-20">
        <Container>
          <SectionHeading tone="light" eyebrow="From farm to bottle" title="How we prepare every batch" />
          <ol className="mt-12 grid gap-px bg-cream/10 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s) => (
              <li key={s.n} className="bg-forest p-7">
                <span className="font-display text-4xl text-gold">{s.n}</span>
                <h3 className="mt-4 font-display text-xl">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/70">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </>
  );
}
