import { Award, Check, Gift, Headset, Leaf, MousePointerClick, ShieldCheck } from 'lucide-react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import { VALUES } from '../../data/content';

const ICONS = { Award, Gift, Headset, Leaf, MousePointerClick, ShieldCheck };

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Why TollyB Crunches"
          title="Small batch care in every pack"
          text="We started in a family kitchen with one rule: only sell what we would happily serve at home."
        />
        <div className="mt-12 grid border-l border-t border-forest/10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {VALUES.map((v) => {
            const Icon = ICONS[v.icon] ?? Check;
            return (
              <div key={v.title} className="group border-b border-r border-forest/10 p-7 transition-colors hover:bg-cream sm:p-9">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-forest text-gold transition-colors group-hover:bg-gold group-hover:text-forest">
                  <Icon className="h-5 w-5" aria-hidden />
                </div>
                <h3 className="mt-5 font-display text-xl text-forest">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-600">{v.text}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
