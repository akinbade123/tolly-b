import { ArrowRight, ShieldCheck, Star, Truck } from 'lucide-react';
import Button from '../ui/Button';
import { IMAGES } from '../../data/images';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream">
      <div className="grid lg:min-h-[640px] lg:grid-cols-[1.05fr_1fr]">
        {/* Copy — left padding aligns with the site container on wide screens */}
        <div className="relative z-10 flex flex-col justify-center px-4 pb-12 pt-12 sm:px-6 sm:pt-16 lg:py-20 lg:pl-[max(2.5rem,calc((100vw-1320px)/2+2.5rem))] lg:pr-12">
          <p className="mb-6 inline-flex w-fit items-center gap-2 border-l-2 border-gold pl-3 text-xs font-semibold uppercase tracking-label text-terracotta-700">
            Made fresh in Lagos · Small batch
          </p>
          <h1 className="font-display text-[44px] font-medium leading-display tracking-display text-forest sm:text-6xl lg:text-[68px] xl:text-[76px]">
            Every Crunch Tells a <em className="relative whitespace-nowrap font-normal italic text-pine">
              Delicious
              <svg viewBox="0 0 200 12" className="absolute -bottom-1 left-0 h-3 w-full text-gold" preserveAspectRatio="none" aria-hidden>
                <path d="M2 9 C 50 2, 150 2, 198 8" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </em>{' '}
            Story.
          </h1>
          <p className="mt-7 max-w-[34rem] text-base leading-relaxed text-charcoal-600 sm:text-lg">
            Discover the perfect crunch and bring home the goodness of quality Nigerian snacks and carefully selected food essentials.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button to="/shop" size="lg">
              Shop Our Products <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
            <Button to="/hampers" size="lg" variant="outline">
              Explore Food Hampers
            </Button>
          </div>

          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-forest/10 pt-6">
            <div>
              <dt className="flex items-center gap-1 text-lg font-extrabold text-forest">
                4.9 <Star className="h-4 w-4 fill-gold text-gold" aria-hidden />
              </dt>
              <dd className="mt-0.5 text-xs text-charcoal-500">2,400+ reviews</dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-sm font-bold text-forest">
                <ShieldCheck className="h-4 w-4 text-gold-600" aria-hidden /> Hygienic
              </dt>
              <dd className="mt-1 text-xs text-charcoal-500">Sealed & tamper evident</dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-sm font-bold text-forest">
                <Truck className="h-4 w-4 text-gold-600" aria-hidden /> 36 states
              </dt>
              <dd className="mt-1 text-xs text-charcoal-500">Nationwide delivery</dd>
            </div>
          </dl>
        </div>

        {/* Product composition */}
        <div className="relative min-h-[420px] overflow-hidden bg-forest sm:min-h-[520px] lg:min-h-0">
          <img src={IMAGES.plantainBunch} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30 mix-blend-luminosity" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-900 via-forest/70 to-forest/30" />
          <div className="absolute inset-x-0 bottom-[14%] mx-auto h-24 w-[86%] rounded-[50%] bg-cream/10 blur-2xl" aria-hidden />

          <div className="absolute inset-x-0 bottom-[8%] flex items-end justify-center px-4">
            <img
              src={IMAGES.chipsBowl}
              alt="Plantain chips in a clear container"
              className="-mr-[6%] aspect-[3/4] w-[30%] max-w-[190px] -rotate-3 border-4 border-cream object-cover shadow-lift"
            />
            <img
              src={IMAGES.chipsPouchClassic}
              alt="Plantain chips pouch"
              className="relative z-10 aspect-[3/4] w-[40%] max-w-[260px] border-4 border-cream object-cover shadow-lift"
            />
            <img
              src={IMAGES.groundnutsJar}
              alt="Roasted groundnuts in a clear jar"
              className="-ml-[6%] aspect-[3/4] w-[30%] max-w-[190px] rotate-3 border-4 border-cream object-cover shadow-lift"
            />
          </div>

          <div className="absolute left-4 top-5 max-w-[220px] bg-cream/95 p-4 shadow-lift backdrop-blur sm:left-8 sm:top-8">
            <p className="text-[10px] font-semibold uppercase tracking-label text-terracotta-700">This week’s batch</p>
            <p className="mt-1 font-display text-lg leading-tight text-forest">Fried Tuesday, sealed the same day.</p>
          </div>
          <div className="absolute right-4 top-5 hidden h-24 w-24 items-center justify-center rounded-full border border-gold/60 text-center sm:right-8 sm:top-8 sm:flex">
            <span className="text-[10px] font-semibold uppercase leading-tight tracking-label text-gold">
              No<br />Preserv&shy;atives
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
