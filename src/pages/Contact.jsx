import { useState } from 'react';
import { CheckCircle2, ChevronDown, Clock, Loader2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import Container from '../components/ui/Container';
import SectionHeading from '../components/ui/SectionHeading';
import Button from '../components/ui/Button';
import { BRAND } from '../data/content';
import { api } from '../services/api';
import { classNames, isValidEmail } from '../utils/format';
import usePageTitle from '../hooks/usePageTitle';

const FAQS = [
  { q: 'How long does delivery take?', a: 'Lagos orders placed before 12pm are delivered the same day; later orders arrive the next day. Abuja and the South West take 1 to 3 days, and other states 2 to 4 working days.' },
  { q: 'How much is delivery?', a: 'Lagos delivery is ₦2,500 and free on orders above ₦50,000. Ogun, Oyo, Osun, Ondo and Ekiti cost ₦4,500, Abuja ₦5,000 and other states ₦6,500.' },
  { q: 'How long do the chips and groundnuts stay fresh?', a: 'Unopened, our plantain chips are best within 3 months and groundnuts within 4 months. Once opened, reseal the pouch or close the lid tightly and enjoy within a week.' },
  { q: 'Can I order hampers for my company or event?', a: 'Yes. We handle corporate and bulk orders of 10+ hampers with custom branding, gift cards and scheduled delivery. Use the form or call us for a quote.' },
  { q: 'What if my order arrives damaged?', a: 'Send a photo to our WhatsApp line within 48 hours of delivery and we’ll replace the item or refund you, no questions asked.' },
  { q: 'Which payment methods do you accept?', a: 'Card payments via Paystack, bank transfer, and pay on delivery within Lagos and Abuja.' },
];

const TOPICS = ['General enquiry', 'Order support', 'Corporate / bulk orders', 'Wholesale & distribution', 'Feedback'];

export default function Contact() {
  usePageTitle('Contact Us');
  const [form, setForm] = useState({ name: '', email: '', topic: TOPICS[0], message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [open, setOpen] = useState(0);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    const er = {};
    if (form.name.trim().length < 2) er.name = 'Please enter your name';
    if (!isValidEmail(form.email)) er.email = 'Enter a valid email address';
    if (form.message.trim().length < 10) er.message = 'Tell us a little more (at least 10 characters)';
    setErrors(er);
    if (Object.keys(er).length) return;
    setStatus('loading');
    await api.sendMessage(form);
    setStatus('done');
  };

  const input = (err) =>
    classNames('w-full rounded-[3px] border bg-white px-4 text-[15px] focus:outline-none focus:ring-1', err ? 'border-terracotta focus:ring-terracotta' : 'border-forest/20 focus:border-forest focus:ring-forest');

  const CHANNELS = [
    { icon: Phone, label: 'Call us', value: BRAND.phone, href: `tel:${BRAND.phone.replace(/\s/g, '')}` },
    { icon: MessageCircle, label: 'WhatsApp', value: 'Chat with our team', href: `https://wa.me/${BRAND.whatsapp.replace(/\D/g, '')}` },
    { icon: Mail, label: 'Email', value: BRAND.email, href: `mailto:${BRAND.email}` },
    { icon: MapPin, label: 'Visit', value: BRAND.address },
    { icon: Clock, label: 'Opening hours', value: BRAND.hours },
  ];

  return (
    <>
      <PageHeader eyebrow="Contact us" title="We’d love to hear from you" text="Questions about an order, corporate gifting or wholesale? Our team replies within a few working hours." crumbs={[{ label: 'Contact Us' }]} />

      <Container className="py-14 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <ul className="divide-y divide-forest/10 border-y border-forest/10">
              {CHANNELS.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-center gap-4 py-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest text-gold">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-label text-charcoal-500">{label}</span>
                    {href ? (
                      <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="text-[15px] font-semibold text-forest hover:text-terracotta-700">{value}</a>
                    ) : (
                      <span className="text-[15px] font-semibold text-forest">{value}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-8 overflow-hidden">
              <iframe
                title="TollyB Crunches location map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=3.4100%2C6.4230%2C3.4300%2C6.4350&layer=mapnik&marker=6.4290%2C3.4200"
                className="h-64 w-full border-0 grayscale-[30%]"
                loading="lazy"
              />
            </div>
          </div>

          <div className="bg-white p-6 shadow-soft sm:p-10">
            {status === 'done' ? (
              <div className="flex flex-col items-center py-12 text-center" role="status">
                <CheckCircle2 className="h-12 w-12 text-forest" aria-hidden />
                <h2 className="mt-4 font-display text-3xl text-forest">Message sent</h2>
                <p className="mt-2 max-w-sm text-charcoal-600">Thanks, {form.name.split(' ')[0]}. We’ll get back to you at {form.email} shortly.</p>
                <Button
                  variant="outline"
                  className="mt-6"
                  onClick={() => {
                    setForm({ name: '', email: '', topic: TOPICS[0], message: '' });
                    setStatus('idle');
                  }}
                >
                  Send another message
                </Button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="space-y-5">
                <h2 className="font-display text-3xl text-forest">Send us a message</h2>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="mb-1.5 block text-xs font-semibold uppercase tracking-label text-charcoal-600">Name</label>
                    <input id="c-name" value={form.name} onChange={set('name')} aria-invalid={!!errors.name} className={classNames(input(errors.name), 'h-12')} />
                    {errors.name && <p className="mt-1.5 text-xs text-terracotta-700">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="c-email" className="mb-1.5 block text-xs font-semibold uppercase tracking-label text-charcoal-600">Email</label>
                    <input id="c-email" type="email" value={form.email} onChange={set('email')} aria-invalid={!!errors.email} className={classNames(input(errors.email), 'h-12')} />
                    {errors.email && <p className="mt-1.5 text-xs text-terracotta-700">{errors.email}</p>}
                  </div>
                </div>
                <div>
                  <label htmlFor="c-topic" className="mb-1.5 block text-xs font-semibold uppercase tracking-label text-charcoal-600">Topic</label>
                  <select id="c-topic" value={form.topic} onChange={set('topic')} className={classNames(input(false), 'h-12')}>
                    {TOPICS.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="c-message" className="mb-1.5 block text-xs font-semibold uppercase tracking-label text-charcoal-600">Message</label>
                  <textarea id="c-message" rows={6} value={form.message} onChange={set('message')} aria-invalid={!!errors.message} className={classNames(input(errors.message), 'py-3')} />
                  {errors.message && <p className="mt-1.5 text-xs text-terracotta-700">{errors.message}</p>}
                </div>
                <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={status === 'loading'}>
                  {status === 'loading' && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />} Send Message
                </Button>
              </form>
            )}
          </div>
        </div>
      </Container>

      <section id="faq" className="scroll-mt-28 bg-white py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <SectionHeading eyebrow="FAQs" title="Delivery, freshness & returns" text="Can’t find what you need? Call or WhatsApp us and a real person will help." />
            <div className="divide-y divide-forest/10 border-y border-forest/10">
              {FAQS.map((f, i) => (
                <div key={f.q}>
                  <button
                    onClick={() => setOpen(open === i ? -1 : i)}
                    aria-expanded={open === i}
                    aria-controls={`faq-${i}`}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left font-display text-lg text-forest"
                  >
                    {f.q}
                    <ChevronDown className={classNames('h-5 w-5 shrink-0 text-gold-600 transition-transform', open === i && 'rotate-180')} aria-hidden />
                  </button>
                  {open === i && (
                    <p id={`faq-${i}`} className="animate-fade-in pb-5 text-[15px] leading-relaxed text-charcoal-600">{f.a}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
