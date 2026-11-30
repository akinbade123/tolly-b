import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Truck } from 'lucide-react';
import { ANNOUNCEMENTS, BRAND } from '../../data/content';

export default function AnnouncementBar() {
  const [i, setI] = useState(0);
  const n = ANNOUNCEMENTS.length;

  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % n), 5000);
    return () => clearInterval(t);
  }, [n]);

  return (
    <div className="bg-forest-900 text-cream">
      <div className="mx-auto flex h-9 max-w-site items-center justify-between gap-4 px-4 text-[12px] sm:px-6 lg:px-10">
        <span className="hidden items-center gap-2 text-cream/70 md:flex">
          <Truck className="h-3.5 w-3.5 text-gold" aria-hidden /> Nationwide delivery
        </span>
        <div className="flex flex-1 items-center justify-center gap-3 md:flex-none">
          <button onClick={() => setI((i - 1 + n) % n)} className="text-cream/60 hover:text-cream" aria-label="Previous announcement">
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <p key={i} className="min-w-0 animate-fade-in truncate text-center font-medium tracking-wide" aria-live="polite">
            {ANNOUNCEMENTS[i]}
          </p>
          <button onClick={() => setI((i + 1) % n)} className="text-cream/60 hover:text-cream" aria-label="Next announcement">
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
        <a href={`tel:${BRAND.phone.replace(/\s/g, '')}`} className="hidden text-cream/70 hover:text-cream md:block">
          {BRAND.phone}
        </a>
      </div>
    </div>
  );
}
