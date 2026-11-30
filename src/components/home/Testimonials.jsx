import { Quote, Star } from 'lucide-react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import { TESTIMONIALS } from '../../data/content';

const initials = (name) => name.split(' ').map((n) => n[0]).join('');

export default function Testimonials() {
  return (
    <section className="bg-cream-200 py-16 sm:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="h-fit lg:sticky lg:top-28">
            <SectionHeading eyebrow="Customer reviews" title="Loved in kitchens from Lagos to Kano" />
            <div className="mt-8 flex items-center gap-5 border-t border-forest/15 pt-8">
              <p className="font-display text-6xl font-medium text-forest">4.9</p>
              <div>
                <div className="flex" aria-label="Average 4.9 out of 5">
                  {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="h-5 w-5 fill-gold text-gold" aria-hidden />)}
                </div>
                <p className="mt-1.5 text-sm text-charcoal-600">Average from 2,400+ verified reviews</p>
              </div>
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {TESTIMONIALS.map((t, i) => (
              <figure key={t.name} className={i === 0 ? 'flex flex-col bg-forest p-7 text-cream' : 'flex flex-col bg-white p-7 shadow-soft'}>
                <Quote className={i === 0 ? 'h-7 w-7 text-gold' : 'h-7 w-7 text-gold-600'} aria-hidden />
                <div className="mt-4 flex" aria-label={`${t.rating} out of 5`}>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className={`h-3.5 w-3.5 ${s <= t.rating ? 'fill-gold text-gold' : i === 0 ? 'fill-cream/20 text-cream/20' : 'fill-cream-300 text-cream-300'}`} aria-hidden />
                  ))}
                </div>
                <blockquote className={`mt-3 flex-1 text-[15px] leading-relaxed ${i === 0 ? 'text-cream/90' : 'text-charcoal'}`}>“{t.quote}”</blockquote>
                <figcaption className={`mt-6 flex items-center gap-3 border-t pt-5 ${i === 0 ? 'border-cream/15' : 'border-forest/10'}`}>
                  <span className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold ${i === 0 ? 'bg-gold text-forest-900' : 'bg-forest text-cream'}`}>
                    {initials(t.name)}
                  </span>
                  <span>
                    <span className="block text-sm font-bold">{t.name}</span>
                    <span className={`block text-xs ${i === 0 ? 'text-cream/60' : 'text-charcoal-500'}`}>{t.location} · {t.product}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
