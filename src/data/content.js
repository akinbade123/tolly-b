export const BRAND = {
  name: 'TollyB Crunches',
  phone: '+234 803 555 0142',
  whatsapp: '+234 803 555 0142',
  email: 'hello@tollybcrunches.ng',
  address: '14 Adeola Odeku Street, Victoria Island, Lagos',
  hours: 'Mon to Sat, 8:00am to 6:00pm',
  socials: {
    instagram: 'https://instagram.com/',
    facebook: 'https://facebook.com/',
    x: 'https://x.com/',
    tiktok: 'https://tiktok.com/',
  },
};

export const ANNOUNCEMENTS = [
  'Free delivery in Lagos on orders above ₦50,000',
  'Use code CRUNCH10 for 10% off your first order',
  'Festive hampers now shipping nationwide in 2 to 4 days',
];

export const TESTIMONIALS = [
  {
    name: 'Adaeze Okonkwo',
    location: 'Lekki, Lagos',
    rating: 5,
    product: 'Premium Gift Hamper',
    quote:
      'I sent the Premium Hamper to my in laws for Christmas and they called me the same evening. Everything was beautifully arranged and the rice was top quality. TollyB is my gifting plug now.',
  },
  {
    name: 'Tunde Bakare',
    location: 'Ibadan, Oyo',
    rating: 5,
    product: 'Classic Plantain Chips',
    quote:
      'These chips taste like the ones my mum used to fry, but the packaging is on another level. The resealable pouch actually keeps them crunchy for days. My kids finish the large bag in a weekend.',
  },
  {
    name: 'Halima Yusuf',
    location: 'Wuse II, Abuja',
    rating: 5,
    product: 'Roasted Groundnuts',
    quote:
      'Clean, evenly roasted groundnuts with no stones or bad kernels. You can tell they are sorted by hand. I order the 1.5L bottle every month for the office.',
  },
  {
    name: 'Emeka Nwosu',
    location: 'GRA, Port Harcourt',
    rating: 4,
    product: 'Custom Hamper',
    quote:
      'The build-your-own hamper was so easy. I picked exactly what my parents needed, added a note and it arrived in three days. Delivery to PH could be a bit faster, but quality is excellent.',
  },
];

export const VALUES = [
  { icon: 'Award', title: 'Quality Products', text: 'Hand sorted plantains and groundnuts from trusted Nigerian farms.' },
  { icon: 'ShieldCheck', title: 'Hygienic Packaging', text: 'Prepared in a NAFDAC compliant kitchen and sealed for freshness.' },
  { icon: 'Leaf', title: 'Fresh & Delicious', text: 'Fried and roasted in small batches every week, never warehoused.' },
  { icon: 'Gift', title: 'Carefully Arranged Hampers', text: 'Every hamper is packed by hand, wrapped and checked twice.' },
  { icon: 'MousePointerClick', title: 'Convenient Ordering', text: 'Order online in minutes and pay on delivery or by transfer.' },
  { icon: 'Headset', title: 'Reliable Support', text: 'Real people on WhatsApp and phone, six days a week.' },
];

export const DELIVERY_ZONES = [
  { id: 'lagos', name: 'Lagos (same / next day)', fee: 2500 },
  { id: 'southwest', name: 'Ogun, Oyo, Osun, Ondo, Ekiti', fee: 4500 },
  { id: 'abuja', name: 'Abuja (FCT)', fee: 5000 },
  { id: 'other', name: 'Other states (2 to 4 days)', fee: 6500 },
];

export const FREE_DELIVERY_THRESHOLD = 50000;

export const PROMO_CODES = {
  CRUNCH10: { type: 'percent', value: 10, label: '10% off your order' },
  HAMPER5K: { type: 'fixed', value: 5000, label: '₦5,000 off hampers', minSubtotal: 60000 },
};
