import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import Container from './Container';

/** Inner page hero band with breadcrumbs. */
export default function PageHeader({ title, eyebrow, text, crumbs = [], image, children }) {
  return (
    <section className="relative overflow-hidden border-b border-forest/10 bg-cream-200">
      {image && (
        <div className="absolute inset-y-0 right-0 hidden w-[42%] lg:block">
          <img src={image} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-cream-200 via-cream-200/40 to-transparent" />
        </div>
      )}
      <Container className="relative py-10 sm:py-14 lg:py-16">
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1 text-xs font-medium text-charcoal-500">
          <Link to="/" className="hover:text-forest">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-1">
              <ChevronRight className="h-3 w-3" aria-hidden />
              {c.to ? <Link to={c.to} className="hover:text-forest">{c.label}</Link> : <span className="text-forest">{c.label}</span>}
            </span>
          ))}
        </nav>
        <div className="max-w-2xl">
          {eyebrow && <p className="mb-3 text-xs font-semibold uppercase tracking-label text-terracotta-700">{eyebrow}</p>}
          <h1 className="font-display text-4xl font-medium leading-display tracking-display text-forest sm:text-5xl">{title}</h1>
          {text && <p className="mt-4 max-w-xl text-base leading-relaxed text-charcoal-600 sm:text-lg">{text}</p>}
          {children}
        </div>
      </Container>
    </section>
  );
}
