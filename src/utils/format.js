const grouping = new Intl.NumberFormat('en-NG', { maximumFractionDigits: 0 });

/** ₦12,500 */
export const formatPrice = (value) => `₦${grouping.format(Math.round(value))}`;

export const classNames = (...xs) => xs.filter(Boolean).join(' ');

export const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());

/** Nigerian phone: 080..., 070..., 090..., 081..., or +234... */
export const isValidPhone = (phone) => /^(\+?234|0)[789][01]\d{8}$/.test(phone.replace(/[\s-]/g, ''));

export const readStorage = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export const writeStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or unavailable — cart still works in memory */
  }
};
