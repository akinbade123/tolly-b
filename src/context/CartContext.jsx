import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState } from 'react';
import { readStorage, writeStorage } from '../utils/format';
import { getProductById } from '../data/products';

const STORAGE_KEY = 'tollyb_cart_v1';
const MAX_QTY = 99;

const CartContext = createContext(null);

/** Reads the saved cart and refreshes each line's image from the current catalogue. */
const loadCart = () =>
  readStorage(STORAGE_KEY, []).map((line) => {
    const product = getProductById(line.productId);
    return product ? { ...line, media: product.media } : line;
  });

const lineKey =(productId, sizeId, flavourId) => [productId, sizeId, flavourId ?? 'none'].join('|');

function reducer(state, action) {
  switch (action.type) {
    case 'add': {
      const { line } = action;
      const existing = state.find((l) => l.key === line.key);
      if (existing) {
        return state.map((l) => (l.key === line.key ? { ...l, qty: Math.min(MAX_QTY, l.qty + line.qty) } : l));
      }
      return [...state, line];
    }
    case 'remove':
      return state.filter((l) => l.key !== action.key);
    case 'setQty':
      return state
        .map((l) => (l.key === action.key ? { ...l, qty: Math.min(MAX_QTY, Math.max(0, action.qty)) } : l))
        .filter((l) => l.qty > 0);
    case 'clear':
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, undefined, loadCart);
  const [isOpen, setIsOpen] = useState(false);
  const [promoCode, setPromoCode] = useState(() => readStorage(`${STORAGE_KEY}_promo`, null));

  useEffect(() => writeStorage(STORAGE_KEY, items), [items]);
  useEffect(() => writeStorage(`${STORAGE_KEY}_promo`, promoCode), [promoCode]);

  /** Add a catalogue product with a chosen size/flavour. */
  const addItem = useCallback((product, { size, flavour, qty = 1 } = {}) => {
    const chosenSize = size ?? product.sizes[0];
    const chosenFlavour = flavour ?? product.flavours?.[0] ?? null;
    dispatch({
      type: 'add',
      line: {
        key: lineKey(product.id, chosenSize.id, chosenFlavour?.id),
        productId: product.id,
        slug: product.slug,
        name: product.name,
        category: product.category,
        size: chosenSize,
        flavour: chosenFlavour,
        price: chosenSize.price,
        media: product.media,
        qty,
      },
    });
    setIsOpen(true);
  }, []);

  /** Add a hamper made with the Build Your Own tool. Each one is its own line. */
  const addCustomHamper = useCallback(({ items: contents, packaging, note, total }) => {
    dispatch({
      type: 'add',
      line: {
        key: `custom|${Date.now()}`,
        productId: 'custom-hamper',
        slug: null,
        name: 'Custom Food Hamper',
        category: 'hampers',
        size: { id: packaging.id, label: packaging.name, weight: `${contents.reduce((n, i) => n + i.qty, 0)} items` },
        flavour: null,
        price: total,
        media: { photo: packaging.image },
        custom: { items: contents, packaging: packaging.name, note },
        qty: 1,
      },
    });
    setIsOpen(true);
  }, []);

  const removeItem = useCallback((key) => dispatch({ type: 'remove', key }), []);
  const setQty = useCallback((key, qty) => dispatch({ type: 'setQty', key, qty }), []);
  const clearCart = useCallback(() => {
    dispatch({ type: 'clear' });
    setPromoCode(null);
  }, []);

  const value = useMemo(() => {
    const count = items.reduce((n, l) => n + l.qty, 0);
    const subtotal = items.reduce((n, l) => n + l.qty * l.price, 0);
    return {
      items,
      count,
      subtotal,
      isOpen,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      addItem,
      addCustomHamper,
      removeItem,
      setQty,
      clearCart,
      promoCode,
      setPromoCode,
    };
  }, [items, isOpen, promoCode, addItem, addCustomHamper, removeItem, setQty, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};
