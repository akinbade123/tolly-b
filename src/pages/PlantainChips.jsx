import { Flame, Leaf, PackageCheck, Sun } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import Container from '../components/ui/Container';
import SectionHeading from '../components/ui/SectionHeading';
import ChipsConfigurator from '../components/product/ChipsConfigurator';
import ProductGrid from '../components/product/ProductGrid';
import { products } from '../data/products';
import { IMAGES } from '../data/images';
import usePageTitle from '../hooks/usePageTitle';

const FLAVOUR_GUIDE = [
  { icon: Leaf, name: 'Lightly Salted', text: 'Unripe plantain, a whisper of sea salt. Our everyday classic.', tone: 'bg-forest text-cream' },
  { icon: Sun, name: 'Sweet Ripe', text: 'Just ripe plantains that caramelise into a honeyed crunch.', tone: 'bg-gold text-forest-900' },
  { icon: Flame, name: 'Spicy Pepper', text: 'Dusted with ata rodo, paprika and onion for a warm kick.', tone: 'bg-terracotta text-white' },
];

export default function PlantainChips() {
  usePageTitle('Plantain Chips');
  const pouches = products.filter((p) => p.category === 'chips-pouch');
  const containers = products.filter((p) => p.category === 'chips-container');

  return (
    <>
      <PageHeader
        eyebrow="Plantain chips collection"
        title="Golden, thin cut and fried in small batches"
        text="Choose resealable pouches for snacking on the go or clear containers for the whole household. Three flavours, every size."
        crumbs={[{ label: 'Shop', to: '/shop' }, { label: 'Plantain Chips' }]}
        image={IMAGES.chipsBag}
      />

      <section className="py-12 sm:py-16">
        <Container>
          <ChipsConfigurator />
        </Container>
      </section>

      <section className="pb-4">
        <Container>
          <div className="grid gap-4 md:grid-cols-3">
            {FLAVOUR_GUIDE.map(({ icon: Icon, name, text, tone }) => (
              <div key={name} className="flex gap-4 bg-white p-6 shadow-soft">
                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${tone}`}>
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <h3 className="font-display text-lg text-forest">{name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-charcoal-600">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section id="pouches" className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Stand up pouches"
            title="Pouches"
            text="Resealable zip pouches with a clear window, in 75g, 150g and 300g sizes."
          />
          <ProductGrid products={pouches} cols={3} className="mt-10" />
        </Container>
      </section>

      <section id="containers" className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Clear containers"
            title="Containers"
            text="Food grade transparent tubs with tamper evident seals and secure screw lids, from 200g to 2.5kg."
          />
          <ProductGrid products={containers} cols={3} className="mt-10" />
          <div className="mt-12 flex items-start gap-4 border-l-2 border-gold bg-cream p-6">
            <PackageCheck className="mt-0.5 h-6 w-6 shrink-0 text-forest" aria-hidden />
            <p className="text-sm leading-relaxed text-charcoal-600">
              <strong className="text-forest">Bulk & event orders:</strong> planning an owambe, office pantry or small chops table? Order 10+ containers and we’ll add custom stickers with your event name at no extra cost.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
