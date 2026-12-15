import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api from '../services/api';
import { SEED_MENU } from '../data/menuData';

const MenuContext = createContext(null);

// When Firestore has no menu yet, customers still see the demo menu (read-only)
// until an admin clicks "Seed demo menu" in the dashboard.
const FALLBACK = SEED_MENU.map((m, i) => ({ ...m, id: `seed-${i}` }));

export function MenuProvider({ children }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const unsub = api.subscribeMenu(
      (list) => {
        setItems(list);
        setLoading(false);
      },
      (err) => {
        setError(err);
        setLoading(false);
      },
    );
    return unsub;
  }, []);

  const value = useMemo(() => {
    const usingFallback = !loading && items.length === 0;
    const list = usingFallback ? FALLBACK : items;
    return {
      /** Current photo for a menu item id (orders/bag keep only small references). */
      imageOf: (id) => list.find((m) => m.id === id)?.imageUrl || '',
      items, // raw list (admin uses this)
      publicItems: usingFallback ? FALLBACK : items,
      usingFallback,
      loading,
      error,
    };
  }, [items, loading, error]);

  return <MenuContext.Provider value={value}>{children}</MenuContext.Provider>;
}

export const useMenu = () => useContext(MenuContext);
