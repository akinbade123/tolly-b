import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { NavLink, Link } from 'react-router-dom';
import { ArrowRight, Heart, Mail, Phone, Sparkles, X } from 'lucide-react';
import Logo from '../ui/Logo';
import { NAV_LINKS } from '../../data/navigation';
import { BRAND } from '../../data/content';
import useLockBody from '../../hooks/useLockBody';
import { classNames } from '../../utils/format';

export default function MobileMenu({ open, onClose }) {
  useLockBody(open);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
      <div className="absolute inset-0 animate-fade-in bg-charcoal/50" onClick={onClose} aria-hidden />
      <div className="absolute inset-y-0 left-0 flex w-[86%] max-w-sm animate-slide-in-left flex-col bg-cream shadow-lift">
        <div className="flex h-[68px] items-center justify-between border-b border-forest/10 px-5">
          <Logo />
          <button onClick={onClose} className="flex h-10 w-10 items-center justify-center rounded-full text-forest hover:bg-forest/5" aria-label="Close menu">
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-5 py-4" aria-label="Mobile">
          <ul>
            {NAV_LINKS.map((l) => (
              <li key={l.to} className="border-b border-forest/10">
                <NavLink
                  to={l.to}
                  end={l.end}
                  className={({ isActive }) =>
                    classNames('flex items-center justify-between py-4 font-display text-xl', isActive ? 'text-forest' : 'text-charcoal-600')
                  }
                >
                  {l.label}
                  <ArrowRight className="h-4 w-4 text-gold-600" aria-hidden />
                </NavLink>
              </li>
            ))}
            <li className="border-b border-forest/10">
              <NavLink to="/contact" className="flex items-center justify-between py-4 font-display text-xl text-charcoal-600">
                Contact Us <ArrowRight className="h-4 w-4 text-gold-600" aria-hidden />
              </NavLink>
            </li>
          </ul>

          <Link to="/build-hamper" className="mt-6 flex items-center gap-3 bg-forest p-4 text-cream">
            <Sparkles className="h-5 w-5 text-gold" aria-hidden />
            <span className="flex-1">
              <span className="block text-sm font-bold">Build Your Own Hamper</span>
              <span className="block text-xs text-cream/70">Pick exactly what goes inside</span>
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link to="/wishlist" className="mt-3 flex items-center gap-3 border border-forest/15 p-4 text-sm font-semibold text-forest">
            <Heart className="h-4 w-4" aria-hidden /> My Wishlist
          </Link>
        </nav>

        <div className="space-y-2 border-t border-forest/10 px-5 py-5 text-sm text-charcoal-600">
          <a href={`tel:${BRAND.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 hover:text-forest">
            <Phone className="h-4 w-4 text-gold-600" aria-hidden /> {BRAND.phone}
          </a>
          <a href={`mailto:${BRAND.email}`} className="flex items-center gap-2 hover:text-forest">
            <Mail className="h-4 w-4 text-gold-600" aria-hidden /> {BRAND.email}
          </a>
        </div>
      </div>
    </div>,
    document.body,
  );
}
