/**
 * Data access layer.
 *
 * Every page reads products through these functions instead of importing the
 * demo data directly. To connect a real backend, replace the bodies with
 * fetch calls (e.g. `fetch(`${API_URL}/products`)`) and keep the return shapes.
 */
import { products, CATEGORIES, getProductBySlug } from '../data/products';

const API_URL = import.meta.env.VITE_API_URL; // e.g. https://api.tollybcrunches.ng

const delay = (data) => Promise.resolve(structuredClone(data));

export const api = {
  async getProducts() {
    if (API_URL) return (await fetch(`${API_URL}/products`)).json();
    return delay(products);
  },

  async getProduct(slug) {
    if (API_URL) return (await fetch(`${API_URL}/products/${slug}`)).json();
    return delay(getProductBySlug(slug) ?? null);
  },

  async getCategories() {
    if (API_URL) return (await fetch(`${API_URL}/categories`)).json();
    return delay(CATEGORIES);
  },

  async placeOrder(order) {
    if (API_URL) {
      const res = await fetch(`${API_URL}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(order),
      });
      if (!res.ok) throw new Error('Order could not be placed');
      return res.json();
    }
    await new Promise((r) => setTimeout(r, 900));
    return { id: `TB-${Date.now().toString(36).toUpperCase().slice(-6)}`, status: 'received', ...order };
  },

  async subscribe(email) {
    await new Promise((r) => setTimeout(r, 500));
    return { ok: true, email };
  },

  async sendMessage(message) {
    await new Promise((r) => setTimeout(r, 700));
    return { ok: true, ...message };
  },
};
