'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';

const CartContext = createContext(null);
const STORAGE_KEY = 'ra-order-list';

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <Providers>');
  return ctx;
}

export default function Providers({ children }) {
  // items: { [productId]: quantity }
  const [items, setItems] = useState({});
  const [open, setOpen] = useState(false);
  const [bump, setBump] = useState(0);

  // restore saved order list (per-browser convenience only)
  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '{}');
      if (saved && typeof saved === 'object') setItems(saved);
    } catch {}
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {}
  }, [items]);

  // lock page scroll while the drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const add = useCallback((id, qty = 1) => {
    setItems((prev) => ({ ...prev, [id]: Math.min(999, (prev[id] || 0) + qty) }));
    setBump((b) => b + 1);
  }, []);

  const setQty = useCallback((id, qty) => {
    setItems((prev) => {
      const next = { ...prev };
      if (qty <= 0) delete next[id];
      else next[id] = Math.min(999, qty);
      return next;
    });
  }, []);

  const clear = useCallback(() => setItems({}), []);

  const value = useMemo(() => {
    const count = Object.values(items).reduce((a, b) => a + b, 0);
    return { items, count, add, setQty, clear, open, setOpen, bump };
  }, [items, add, setQty, clear, open, bump]);

  return (
    <MotionConfig reducedMotion="user">
      <CartContext.Provider value={value}>{children}</CartContext.Provider>
    </MotionConfig>
  );
}
