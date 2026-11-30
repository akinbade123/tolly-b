import PageHeader from '../components/ui/PageHeader';
import Container from '../components/ui/Container';
import { BRAND } from '../data/content';
import usePageTitle from '../hooks/usePageTitle';

const CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    sections: [
      ['Information we collect', 'When you place an order or contact us we collect your name, email, phone number and delivery address. We do not store card details; card payments are processed securely by our payment partner.'],
      ['How we use it', 'We use your information to process and deliver orders, provide customer support and, if you subscribe, send our newsletter. We never sell your data.'],
      ['Cookies & local storage', 'Your cart and wishlist are saved in your browser’s local storage so they are still there when you return. You can clear them anytime from your browser settings.'],
      ['Your rights', 'In line with the Nigeria Data Protection Act 2023, you may request access to, correction of or deletion of your personal data by emailing us.'],
    ],
  },
  terms: {
    title: 'Terms of Service',
    sections: [
      ['Orders', 'All orders are subject to availability. Prices are in Nigerian Naira and include VAT where applicable. We may contact you to confirm large or unusual orders.'],
      ['Delivery', 'Delivery timelines are estimates. Risk passes to you on delivery. Please check your order on arrival and report any issues within 48 hours.'],
      ['Returns & refunds', 'Because our products are food, we cannot accept returns of opened items. Damaged, unsealed or incorrect items will be replaced or refunded.'],
      ['Promotions', 'Promo codes cannot be combined, have no cash value and may be withdrawn at any time.'],
    ],
  },
};

export default function Legal({ type }) {
  const page = CONTENT[type];
  usePageTitle(page.title);
  return (
    <>
      <PageHeader title={page.title} crumbs={[{ label: page.title }]} text="Last updated: 1 November 2026" />
      <Container className="py-14">
        <div className="max-w-3xl space-y-10">
          {page.sections.map(([h, p]) => (
            <section key={h}>
              <h2 className="font-display text-2xl text-forest">{h}</h2>
              <p className="mt-3 leading-relaxed text-charcoal-600">{p}</p>
            </section>
          ))}
          <p className="border-t border-forest/10 pt-8 text-sm text-charcoal-600">
            Questions? Email <a href={`mailto:${BRAND.email}`} className="font-semibold text-forest underline">{BRAND.email}</a>.
          </p>
        </div>
      </Container>
    </>
  );
}
