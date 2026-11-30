import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import Logo from '../ui/Logo';
import SocialIcon from '../ui/SocialIcon';
import { BRAND } from '../../data/content';

const COLUMNS = [
  {
    title: 'Quick Links',
    links: [
      { to: '/', label: 'Home' },
      { to: '/shop', label: 'Shop All' },
      { to: '/build-hamper', label: 'Build a Hamper' },
      { to: '/about', label: 'About Us' },
      { to: '/contact', label: 'Contact Us' },
    ],
  },
  {
    title: 'Categories',
    links: [
      { to: '/shop?category=chips-pouch', label: 'Plantain Chips Pouches' },
      { to: '/shop?category=chips-container', label: 'Plantain Chips Containers' },
      { to: '/groundnuts', label: 'Bottled Groundnuts' },
      { to: '/hampers', label: 'Foodstuff Hampers' },
    ],
  },
  {
    title: 'Customer Support',
    links: [
      { to: '/contact#faq', label: 'FAQs' },
      { to: '/contact#faq', label: 'Delivery Information' },
      { to: '/cart', label: 'My Cart' },
      { to: '/wishlist', label: 'My Wishlist' },
      { to: '/contact', label: 'Corporate Orders' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-forest-900 text-cream">
      <div className="mx-auto max-w-site px-4 pb-8 pt-16 sm:px-6 lg:px-10 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/70">
              Premium Nigerian plantain chips, slow roasted groundnuts and hand packed foodstuff hampers. Made fresh in Lagos and delivered nationwide.
            </p>
            <div className="mt-6 flex gap-2">
              {Object.entries(BRAND.socials).map(([name, href]) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`TollyB Crunches on ${name === 'x' ? 'X' : name[0].toUpperCase() + name.slice(1)}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition hover:border-gold hover:bg-gold hover:text-forest-900"
                >
                  <SocialIcon name={name} />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="text-xs font-semibold uppercase tracking-label text-gold">{col.title}</h3>
                <ul className="mt-5 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link to={l.to} className="text-sm text-cream/75 transition hover:text-cream">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-label text-gold">Get in Touch</h3>
            <ul className="mt-5 space-y-4 text-sm text-cream/75">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden /> {BRAND.address}
              </li>
              <li>
                <a href={`tel:${BRAND.phone.replace(/\s/g, '')}`} className="flex gap-3 hover:text-cream">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden /> {BRAND.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${BRAND.email}`} className="flex gap-3 hover:text-cream">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden /> {BRAND.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden /> {BRAND.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-cream/10 pt-8 text-xs text-cream/55 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} TollyB Crunches. All rights reserved. RC 1234567 · NAFDAC Reg. pending</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link to="/privacy" className="hover:text-cream">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-cream">Terms of Service</Link>
            <Link to="/contact#faq" className="hover:text-cream">Refunds & Returns</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
