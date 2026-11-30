import { ArrowRight, Check } from 'lucide-react';
import Container from '../ui/Container';
import Button from '../ui/Button';
import GroundnutSizes from '../product/GroundnutSizes';
import { IMAGES } from '../../data/images';

const POINTS = ['Hand sorted, never machine dumped', 'Slow roasted for an even golden colour', 'Sealed PET bottles with tamper proof caps'];

export default function GroundnutShowcase() {
  return (
    <section className="relative overflow-hidden bg-forest py-16 text-cream sm:py-24">
      <img src={IMAGES.groundnuts} alt="" className="absolute inset-y-0 right-0 hidden h-full w-[38%] object-cover opacity-25 lg:block" />
      <div className="absolute inset-y-0 right-0 hidden w-[38%] bg-gradient-to-r from-forest to-transparent lg:block" />
      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-label text-gold">Groundnut collection</p>
            <h2 className="mt-3 font-display text-3xl font-medium leading-heading tracking-heading sm:text-4xl lg:text-[44px]">
              Roasted the slow way. <span className="italic text-gold">Bottled</span> to stay fresh.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-cream/75">
              Northern Nigerian groundnuts, roasted in small batches and packed in clear PET bottles. Perfect with garri, on the go, or by the handful at your desk.
            </p>
            <ul className="mt-7 space-y-3">
              {POINTS.map((p) => (
                <li key={p} className="flex items-center gap-3 text-sm text-cream/90">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold/15">
                    <Check className="h-3.5 w-3.5 text-gold" aria-hidden />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <Button to="/groundnuts" variant="light" className="mt-9 w-fit">
              Explore groundnuts <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
          </div>
          <GroundnutSizes />
        </div>
      </Container>
    </section>
  );
}
