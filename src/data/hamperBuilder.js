import { IMAGES } from './images';

/** Items available in the Build Your Own Hamper tool. */
export const HAMPER_GROUPS = ['All', 'Grains & Swallow', 'Oils & Cooking', 'Pasta', 'TollyB Snacks'];

export const HAMPER_ITEMS = [
  { id: 'rice-5', name: 'Parboiled Rice', unit: '5kg bag', price: 11000, group: 'Grains & Swallow', image: IMAGES.rice },
  { id: 'rice-10', name: 'Parboiled Rice', unit: '10kg bag', price: 21500, group: 'Grains & Swallow', image: IMAGES.rice },
  { id: 'beans-honey', name: 'Honey Beans (Oloyin)', unit: '2kg', price: 6200, group: 'Grains & Swallow', image: IMAGES.beans },
  { id: 'beans-brown', name: 'Brown Beans', unit: '2kg', price: 5400, group: 'Grains & Swallow', image: IMAGES.beans },
  { id: 'garri-white', name: 'White Ijebu Garri', unit: '2kg', price: 3200, group: 'Grains & Swallow', image: IMAGES.pantryJars },
  { id: 'garri-yellow', name: 'Yellow Garri', unit: '2kg', price: 3600, group: 'Grains & Swallow', image: IMAGES.pantryJars },
  { id: 'semovita', name: 'Semovita', unit: '2kg', price: 3900, group: 'Grains & Swallow', image: IMAGES.grainSacks },
  { id: 'veg-oil-1', name: 'Vegetable Oil', unit: '1L bottle', price: 3300, group: 'Oils & Cooking', image: IMAGES.kitchenOil },
  { id: 'veg-oil-3', name: 'Vegetable Oil', unit: '3L bottle', price: 9200, group: 'Oils & Cooking', image: IMAGES.kitchenOil },
  { id: 'palm-oil', name: 'Palm Oil', unit: '2L bottle', price: 6500, group: 'Oils & Cooking', image: IMAGES.kitchenOil },
  { id: 'seasoning', name: 'Seasoning Cubes', unit: 'Pack of 50', price: 1900, group: 'Oils & Cooking', image: IMAGES.spicesSpoons },
  { id: 'spice-set', name: 'Spice Set', unit: 'Curry, thyme & pepper', price: 2800, group: 'Oils & Cooking', image: IMAGES.spices },
  { id: 'tomato-paste', name: 'Tomato Paste', unit: '400g tin', price: 1600, group: 'Oils & Cooking', image: IMAGES.marketProduce },
  { id: 'spaghetti', name: 'Spaghetti', unit: '500g pack', price: 1300, group: 'Pasta', image: IMAGES.pasta },
  { id: 'macaroni', name: 'Macaroni', unit: '500g pack', price: 1250, group: 'Pasta', image: IMAGES.pastaDisplay },
  { id: 'tb-chips', name: 'TollyB Plantain Chips', unit: '150g pouch', price: 1800, group: 'TollyB Snacks', image: IMAGES.chipsPouchClassic },
  { id: 'tb-chips-sweet', name: 'TollyB Sweet Plantain Chips', unit: '150g pouch', price: 2000, group: 'TollyB Snacks', image: IMAGES.chipsPouchSweet },
  { id: 'tb-groundnuts', name: 'TollyB Roasted Groundnuts', unit: '75cl bottle', price: 3000, group: 'TollyB Snacks', image: IMAGES.groundnutsJar },
  { id: 'tb-tub', name: 'TollyB Chips Family Tub', unit: '500g container', price: 6900, group: 'TollyB Snacks', image: IMAGES.chipsBowl },
];

export const HAMPER_PACKAGING = [
  { id: 'kraft', name: 'Kraft Gift Carton', note: 'Eco friendly, ribbon tied', price: 2500, image: IMAGES.kraftGift },
  { id: 'woven', name: 'Handwoven Basket', note: 'Reusable, artisan made', price: 6000, image: IMAGES.wovenBasket },
  { id: 'luxury', name: 'Luxury Gift Basket', note: 'Wrapped in green & gold', price: 12000, image: IMAGES.premiumBasket },
];

export const HAMPER_MIN_ITEMS = 3;
