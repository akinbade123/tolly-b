import { ArrowRight } from 'lucide-react';
import Container from '../ui/Container';
import Button from '../ui/Button';
import { IMAGES } from '../../data/images';

export const STATS = [
  { value: '2019', label: 'Founded in Lagos' },
  { value: '48k+', label: 'Orders delivered' },
  { value: '100%', label: 'Hand sorted produce' },
];

export default function AboutPreview() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <img src={IMAGES.plantainBunch} alt="Fresh plantains growing on the farm" loading="lazy" className="aspect-[4/5] w-[78%] object-cover" />
            <img
              src={IMAGES.chipsBowl}
              alt="Freshly fried plantain chips"
              loading="lazy"
              className="absolute bottom-[-8%] right-0 aspect-square w-[48%] border-[6px] border-cream object-cover shadow-lift"
            />
            <div className="absolute left-[6%] top-[6%] bg-cream px-4 py-3 shadow-soft">
              <p className="font-display text-3xl text-forest">5+</p>
              <p className="text-[11px] font-semibold uppercase tracking-label text-charcoal-500">Years of crunch</p>
            </div>
          </div>
          <div className="pt-6 lg:pt-0">
            <p className="text-xs font-semibold uppercase tracking-label text-terracotta-700">Our story</p>
            <h2 className="mt-3 font-display text-3xl font-medium leading-heading tracking-heading text-forest sm:text-4xl lg:text-[44px]">
              From a family kitchen in Surulere to tables across Nigeria.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-charcoal-600">
              TollyB Crunches began with a mother’s recipe for plantain chips that every visitor asked to take home. Today we work with smallholder farmers in Ondo and Kano, fry and roast in small weekly batches, and pack every order by hand.
            </p>
            <p className="mt-4 text-base leading-relaxed text-charcoal-600">
              Our mission is simple: honest Nigerian snacks and food essentials, presented with the care of a premium brand and priced for everyday homes.
            </p>
            <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-forest/10 pt-8">
              {STATS.map((s) => (
                <div key={s.label}>
                  <dt className="font-display text-3xl text-forest">{s.value}</dt>
                  <dd className="mt-1 text-xs text-charcoal-500">{s.label}</dd>
                </div>
              ))}
            </dl>
            <Button to="/about" variant="outline" className="mt-10">
              Read our story <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
