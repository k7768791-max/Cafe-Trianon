import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { getLang, translate } from '../i18n';
import { localizeMenuItem } from '../i18n/menuAr';
import { roundBHD } from '../utils/currency';
import { isDataUrl } from '../utils/image';

const CartContext = createContext(null);
const STORAGE_KEY = 'ct_bag';

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  });
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = useCallback((product, qty = 1, { silent = false } = {}) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + qty } : i));
      }
      return [
        ...prev,
        // Uploaded photos are long data-URL strings, so the bag keeps only normal paths/URLs.
        { id: product.id, name: product.name, price: product.price, imageUrl: isDataUrl(product.imageUrl) ? '' : product.imageUrl, category: product.category, qty },
      ];
    });
    if (!silent) {
      const name = getLang() === 'ar' ? localizeMenuItem(product).name : product.name;
      toast.success(translate('{name} added to your bag', { name }), { icon: '🛍️' });
    }
  }, []);

  const setQty = useCallback((id, qty) => {
    setItems((prev) => (qty <= 0 ? prev.filter((i) => i.id !== id) : prev.map((i) => (i.id === id ? { ...i, qty } : i))));
  }, []);

  const removeItem = useCallback((id) => setItems((prev) => prev.filter((i) => i.id !== id)), []);
  const clear = useCallback(() => setItems([]), []);

  const value = useMemo(() => {
    const count = items.reduce((s, i) => s + i.qty, 0);
    const subtotal = roundBHD(items.reduce((s, i) => s + i.price * i.qty, 0));
    return {
      items,
      count,
      subtotal,
      qtyOf: (id) => items.find((i) => i.id === id)?.qty || 0,
      addItem,
      setQty,
      removeItem,
      clear,
      isOpen,
      openBag: () => setIsOpen(true),
      closeBag: () => setIsOpen(false),
    };
  }, [items, isOpen, addItem, setQty, removeItem, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
