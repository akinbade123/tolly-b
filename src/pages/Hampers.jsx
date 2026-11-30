import { Check, Minus } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import Container from '../components/ui/Container';
import SectionHeading from '../components/ui/SectionHeading';
import HamperCard from '../components/product/HamperCard';
import { BuildHamperBanner } from '../components/home/HamperShowcase';
import { products } from '../data/products';
import { IMAGES } from '../data/images';
import { formatPrice } from '../utils/format';
import usePageTitle from '../hooks/usePageTitle';

const FEATURES = [
  { label: 'Packaging', values: ['Kraft carton', 'Woven basket', 'Heavy duty carton', 'Luxury basket'] },
  { label: 'Approx. weight', values: ['12kg', '22kg', '45kg', '30kg'] },
  { label: 'Feeds', values: ['1 to 2 people', '3 to 4 people', '5 to 7 people', 'Gift ready'] },
  { label: 'TollyB snacks included', values: [true, true, true, true] },
  { label: 'Personalised gift note', values: [true, true, true, true] },
  { label: 'Ribbon & gift wrap', values: [false, false, false, true] },
  { label: 'Priority delivery', values: [false, false, true, true] },
];

export default function Hampers() {
  usePageTitle('Food Hampers');
  const hampers = products.filter((p) => p.collection === 'hampers');

  return (
    <>
      <PageHeader
        eyebrow="Food hamper collection"
        title="Nigerian foodstuff hampers for every home"
        text="Hand packed with quality rice, beans, garri, oils, pasta and our own snacks. Ready to gift or stock your pantry."
        crumbs={[{ label: 'Shop', to: '/shop' }, { label: 'Food Hampers' }]}
        image={IMAGES.premiumBasket}
      />

      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            {hampers.map((h) => (
              <HamperCard key={h.id} product={h} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading eyebrow="Compare" title="Which hamper is right for you?" />
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b-2 border-forest">
                  <th scope="col" className="w-[22%] py-4 pr-4 font-semibold text-charcoal-500"><span className="sr-only">Feature</span></th>
                  {hampers.map((h) => (
                    <th key={h.id} scope="col" className="px-4 py-4 align-bottom">
                      <span className="block text-[11px] font-semibold uppercase tracking-label text-terracotta-700">{h.tier}</span>
                      <span className="mt-1 block font-display text-lg font-medium text-forest">{formatPrice(h.sizes[0].price)}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {FEATURES.map((f) => (
                  <tr key={f.label} className="border-b border-forest/10">
                    <th scope="row" className="py-4 pr-4 font-semibold text-charcoal">{f.label}</th>
                    {f.values.map((v, i) => (
                      <td key={i} className="px-4 py-4 text-charcoal-600">
                        {v === true ? <Check className="h-4 w-4 text-forest" aria-label="Included" /> : v === false ? <Minus className="h-4 w-4 text-charcoal-500/50" aria-label="Not included" /> : v}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <th scope="row" className="py-4 pr-4 font-semibold text-charcoal">Items inside</th>
                  {hampers.map((h) => (
                    <td key={h.id} className="px-4 py-4 text-charcoal-600">{h.contents.length} items</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <BuildHamperBanner />
        </Container>
      </section>
    </>
  );
}
