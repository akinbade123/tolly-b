import { ArrowRight, HandHeart, ShieldCheck, Sprout } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import Container from '../components/ui/Container';
import SectionHeading from '../components/ui/SectionHeading';
import Button from '../components/ui/Button';
import WhyChooseUs from '../components/home/WhyChooseUs';
import Testimonials from '../components/home/Testimonials';
import { STATS } from '../components/home/AboutPreview';
import { IMAGES } from '../data/images';
import usePageTitle from '../hooks/usePageTitle';

const PILLARS = [
  { icon: Sprout, title: 'Our mission', text: 'To make quality Nigerian snacks and food essentials easy to buy, beautiful to give and honest in every ingredient.' },
  { icon: HandHeart, title: 'Our people', text: 'A team of 18 in Lagos, and partnerships with over 40 smallholder farmers in Ondo, Kano and Kaduna.' },
  { icon: ShieldCheck, title: 'Our standard', text: 'Hairnets, gloves and sealed packs, always. Every batch is logged, dated and quality checked before it ships.' },
];

const TIMELINE = [
  { year: '2019', text: 'Tolulope starts frying plantain chips in her Surulere kitchen for friends and church events.' },
  { year: '2020', text: 'First 1,000 orders via WhatsApp. Roasted groundnuts join the menu.' },
  { year: '2022', text: 'We move into a dedicated, NAFDAC compliant production kitchen in Lagos.' },
  { year: '2024', text: 'Food hampers launch, packed by hand for families and corporate gifting.' },
  { year: 'Today', text: 'Delivering to all 36 states and the FCT, still in small weekly batches.' },
];

export default function About() {
  usePageTitle('About Us');
  return (
    <>
      <PageHeader
        eyebrow="About TollyB Crunches"
        title="A family recipe, grown into a brand Nigeria trusts"
        text="We make premium snacks and foodstuff hampers with the same care we’d give our own family table."
        crumbs={[{ label: 'About Us' }]}
        image={IMAGES.plantainBunch}
      />

      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <SectionHeading eyebrow="Our story" title="It started with one bowl of chips." />
              <div className="mt-6 space-y-4 text-base leading-relaxed text-charcoal-600">
                <p>
                  In 2019, Tolulope “TollyB” Bankole brought a bowl of homemade plantain chips to a friend’s naming ceremony. By the end of the day she had twelve orders, and by the end of the month, a waiting list.
                </p>
                <p>
                  What made them different was simple: firm plantains chosen by hand, sliced thin, fried in fresh oil and sealed the same day. No shortcuts, no stale stock.
                </p>
                <p>
                  Today TollyB Crunches is a growing Nigerian food brand. We still fry in small batches every week and roast our groundnuts the slow way, and we pack every hamper by hand.
                </p>
              </div>
              <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-forest/10 pt-8">
                {STATS.map((s) => (
                  <div key={s.label}>
                    <dt className="font-display text-3xl text-forest">{s.value}</dt>
                    <dd className="mt-1 text-xs text-charcoal-500">{s.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src={IMAGES.chipsBowl} alt="Freshly fried plantain chips" loading="lazy" className="aspect-[3/4] w-full object-cover" />
              <img src={IMAGES.groundnuts} alt="Roasted groundnuts" loading="lazy" className="mt-12 aspect-[3/4] w-full object-cover" />
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-forest py-16 text-cream sm:py-20">
        <Container>
          <div className="grid gap-px bg-cream/10 md:grid-cols-3">
            {PILLARS.map(({ icon: Icon, title, text }) => (
              <div key={title} className="bg-forest p-8">
                <Icon className="h-8 w-8 text-gold" aria-hidden />
                <h3 className="mt-5 font-display text-2xl">{title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-cream/75">{text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Our journey" title="Five years of crunch" align="center" />
          <ol className="relative mx-auto mt-12 max-w-3xl border-l-2 border-gold/50 pl-8">
            {TIMELINE.map((t) => (
              <li key={t.year} className="relative pb-10 last:pb-0">
                <span className="absolute -left-[41px] top-1 h-4 w-4 rounded-full border-4 border-cream bg-gold" aria-hidden />
                <p className="font-display text-2xl text-forest">{t.year}</p>
                <p className="mt-1 text-[15px] leading-relaxed text-charcoal-600">{t.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <WhyChooseUs />
      <Testimonials />

      <section className="py-16 sm:py-20">
        <Container className="text-center">
          <h2 className="font-display text-3xl text-forest sm:text-4xl">Taste the TollyB difference</h2>
          <p className="mx-auto mt-3 max-w-lg text-charcoal-600">Start with our best selling chips, or send a hamper to someone who deserves it.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button to="/shop" size="lg">Shop Products <ArrowRight className="h-4 w-4" aria-hidden /></Button>
            <Button to="/hampers" size="lg" variant="outline">Explore Hampers</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
