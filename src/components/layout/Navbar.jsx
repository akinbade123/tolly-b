import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, Sparkles } from 'lucide-react';
import Logo from '../ui/Logo';
import SearchPanel from './SearchPanel';
import MobileMenu from './MobileMenu';
import { NAV_LINKS } from '../../data/navigation';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { classNames } from '../../utils/format';

function CountBadge({ value }) {
  if (!value) return null;
  return (
    <span className="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-terracotta px-1 font-mono text-[10px] font-bold leading-none text-white">
      {value > 99 ? '99+' : value}
    </span>
  );
}

export default function Navbar() {
  const { count, openCart } = useCart();
  const wishlist = useWishlist();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setSearchOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  const iconBtn = 'relative flex h-10 w-10 items-center justify-center rounded-full text-forest transition hover:bg-forest/5';

  return (
    <header className={classNames('sticky top-0 z-40 bg-cream/95 backdrop-blur-md transition-shadow', scrolled || searchOpen ? 'shadow-[0_1px_0_rgba(23,63,42,0.1),0_8px_24px_-16px_rgba(23,63,42,0.3)]' : 'border-b border-forest/10')}>
      <div className="mx-auto flex h-[68px] max-w-site items-center gap-4 px-4 sm:px-6 lg:h-[76px] lg:px-10">
        <button className={classNames(iconBtn, '-ml-2 lg:hidden')} onClick={() => setMenuOpen(true)} aria-label="Open menu" aria-expanded={menuOpen}>
          <Menu className="h-5 w-5" />
        </button>

        <Logo className="lg:mr-6" />

        <nav className="hidden flex-1 items-center justify-center gap-1 lg:flex" aria-label="Main">
          {NAV_LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                classNames(
                  'relative px-3 py-2 text-[13.5px] font-semibold tracking-wide transition-colors xl:px-4',
                  isActive ? 'text-forest after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:bg-gold xl:after:inset-x-4' : 'text-charcoal-600 hover:text-forest',
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-0.5 sm:gap-1 lg:ml-0">
          <Link
            to="/build-hamper"
            className="mr-2 hidden items-center gap-1.5 rounded-[3px] border border-gold/60 bg-gold-100/60 px-3 py-2 text-[12.5px] font-bold text-forest transition hover:bg-gold-100 xl:inline-flex"
          >
            <Sparkles className="h-3.5 w-3.5 text-gold-600" aria-hidden /> Build a Hamper
          </Link>
          <button className={iconBtn} onClick={() => setSearchOpen((s) => !s)} aria-label="Search" aria-expanded={searchOpen}>
            <Search className="h-[19px] w-[19px]" />
          </button>
          <Link to="/wishlist" className={classNames(iconBtn, 'hidden min-[380px]:flex')} aria-label={`Wishlist, ${wishlist.count} items`}>
            <Heart className="h-[19px] w-[19px]" />
            <CountBadge value={wishlist.count} />
          </Link>
          <button className={iconBtn} onClick={openCart} aria-label={`Open cart, ${count} items`}>
            <ShoppingBag className="h-[19px] w-[19px]" />
            <CountBadge value={count} />
          </button>
        </div>
      </div>

      <SearchPanel open={searchOpen} onClose={() => setSearchOpen(false)} />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
