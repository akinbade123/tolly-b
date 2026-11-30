import { useState } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import Container from '../ui/Container';
import Button from '../ui/Button';
import { useToast } from '../../context/ToastContext';
import { IMAGES } from '../../data/images';

const CODE = 'CRUNCH10';

export default function PromoBanner() {
  const { notify } = useToast();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CODE);
    } catch {
      /* clipboard unavailable — still show the code */
    }
    setCopied(true);
    notify(`Code ${CODE} copied. Apply it in your cart`);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="relative grid grid-cols-1 overflow-hidden bg-gold lg:grid-cols-[1.1fr_1fr]">
          <svg className="absolute -left-24 -top-24 h-72 w-72 text-gold-400" viewBox="0 0 100 100" aria-hidden>
            <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="0.8" />
            <circle cx="50" cy="50" r="36" fill="none" stroke="currentColor" strokeWidth="0.8" />
            <circle cx="50" cy="50" r="24" fill="none" stroke="currentColor" strokeWidth="0.8" />
          </svg>
          <div className="relative p-8 sm:p-12 lg:p-16">
            <p className="text-xs font-semibold uppercase tracking-label text-forest-900/80">Festive season offer</p>
            <h2 className="mt-4 font-display text-4xl font-medium leading-display tracking-heading text-forest-900 sm:text-5xl">
              Snack more, <em className="italic">save more.</em>
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-forest-900/80">
              Take 10% off your first order, or ₦5,000 off any hamper order above ₦60,000 with code <strong>HAMPER5K</strong>. Perfect for end of year gifting.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={copy}
                className="group inline-flex h-12 items-center justify-between gap-4 border-2 border-dashed border-forest-900/60 bg-cream/40 px-5 text-left transition hover:bg-cream/70"
                aria-label={`Copy promo code ${CODE}`}
              >
                <span>
                  <span className="block text-[10px] font-semibold uppercase tracking-label text-forest-900/70">Use code</span>
                  <span className="block font-mono text-base font-bold leading-tight tracking-label text-forest-900">{CODE}</span>
                </span>
                {copied ? <Check className="h-5 w-5 text-forest" aria-hidden /> : <Copy className="h-5 w-5 text-forest-900/70 group-hover:text-forest" aria-hidden />}
              </button>
              <Button to="/shop" size="lg">
                Shop the offer <ArrowRight className="h-4 w-4" aria-hidden />
              </Button>
            </div>
          </div>
          <div className="relative min-h-[260px] min-w-0 overflow-hidden sm:min-h-[320px]">
            <img src={IMAGES.chipsPouchSweet} alt="Pouch of plantain chips" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          </div>
        </div>
      </Container>
    </section>
  );
}
