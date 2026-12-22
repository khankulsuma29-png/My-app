"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { CartItem } from "./cart-types";
import type { Product } from "./products";

type CartContextType = {
  items: CartItem[];
  add: (p: Product) => void;
  remove: (slug: string) => void;
  setQty: (slug: string, qty: number) => void;
  clear: () => void;
  count: number;
  total: number;
};

const CartContext = createContext<CartContextType | null>(null);

const STORAGE_KEY = "lipfy-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartItem[];
        // Deferred to a microtask to avoid cascading renders (react-hooks/set-state-in-effect)
        Promise.resolve().then(() => {
          if (!cancelled) {
            setItems(parsed);
            setLoaded(true);
          }
        });
      } else {
        Promise.resolve().then(() => {
          if (!cancelled) setLoaded(true);
        });
      }
    } catch {
      // ignore corrupt storage
      Promise.resolve().then(() => {
        if (!cancelled) setLoaded(true);
      });
    }
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, loaded]);

  const value = useMemo<CartContextType>(() => {
    const add = (p: Product) =>
      setItems((prev) => {
        const existing = prev.find((i) => i.slug === p.slug);
        if (existing) {
          return prev.map((i) => (i.slug === p.slug ? { ...i, qty: i.qty + 1 } : i));
        }
        return [
          ...prev,
          { productId: p.id, slug: p.slug, name: p.name, shade: p.shade, price: p.price, image: p.image, qty: 1 },
        ];
      });

    return {
      items,
      add,
      remove: (slug) => setItems((prev) => prev.filter((i) => i.slug !== slug)),
      setQty: (slug, qty) =>
        setItems((prev) =>
          qty <= 0
            ? prev.filter((i) => i.slug !== slug)
            : prev.map((i) => (i.slug === slug ? { ...i, qty } : i)),
        ),
      clear: () => setItems([]),
      count: items.reduce((n, i) => n + i.qty, 0),
      total: items.reduce((n, i) => n + i.qty * i.price, 0),
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextType {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}