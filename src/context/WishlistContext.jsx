import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { readStorage, writeStorage } from '../utils/format';
import { useToast } from './ToastContext';

const STORAGE_KEY = 'tollyb_wishlist_v1';
const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [ids, setIds] = useState(() => readStorage(STORAGE_KEY, []));
  const { notify } = useToast();

  useEffect(() => writeStorage(STORAGE_KEY, ids), [ids]);

  const has = useCallback((id) => ids.includes(id), [ids]);

  const toggle = useCallback(
    (product) => {
      const exists = ids.includes(product.id);
      notify(exists ? `Removed ${product.name} from your wishlist` : `Saved ${product.name} to your wishlist`);
      setIds((prev) => (exists ? prev.filter((x) => x !== product.id) : [...prev, product.id]));
    },
    [ids, notify],
  );

  const remove = useCallback((id) => setIds((prev) => prev.filter((x) => x !== id)), []);

  const value = useMemo(() => ({ ids, count: ids.length, has, toggle, remove }), [ids, has, toggle, remove]);
  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export const useWishlist = () => {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
};
