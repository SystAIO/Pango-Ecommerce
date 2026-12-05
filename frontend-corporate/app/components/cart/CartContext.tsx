"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  cartItemKey,
  cartTotals,
  type CartItem,
  type CartTotals,
  type NewCartItem,
} from "@/lib/cart";
import { qtyPriceTable, qtySlabs, type PriceSlab } from "@/lib/products";

/** Old carts saved before pricing became editable have no slab snapshot. */
const defaultSlabs = (slug: CartItem["productSlug"]): PriceSlab[] =>
  qtySlabs.map((slab, index) => ({ ...slab, price: qtyPriceTable[slug][index] }));

const STORAGE_KEY = "pango-corporate-cart";

type CartContextValue = {
  items: CartItem[];
  totals: CartTotals;
  count: number;
  lastAddedId: string | null;
  addItems: (items: NewCartItem[]) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function useCart(): CartContextValue {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used inside CartProvider");
  return value;
}

export default function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [lastAddedId, setLastAddedId] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartItem[];
        if (Array.isArray(parsed)) {
          setItems(
            parsed.map((item) => ({
              ...item,
              slabs: item.slabs?.length ? item.slabs : defaultSlabs(item.productSlug),
              isSample: item.isSample === true,
              logoDataUrl: item.logoDataUrl ?? "",
              voiceNoteDataUrl: item.voiceNoteDataUrl ?? "",
              additionalMessage: item.additionalMessage ?? "",
            }))
          );
        }
      }
    } catch {
      /* private mode / disabled storage — cart still works in memory */
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* ignore */
    }
  }, [items, loaded]);

  const addItems = useCallback((incoming: NewCartItem[]) => {
    if (!incoming.length) return;
    const lines = incoming.map((line) => ({
      ...line,
      slabs: line.slabs?.length ? line.slabs : defaultSlabs(line.productSlug),
    }));
    const keys = lines.map(cartItemKey);
    setItems((current) => {
      const next = [...current];
      lines.forEach((line, position) => {
        const id = keys[position];
        const index = next.findIndex((item) => item.id === id);
        if (index >= 0) {
          // A sample is a single piece — repeated clicks must not stack quantity.
          // Different sample products still get their own line.
          if (!line.isSample) {
            next[index] = { ...next[index], quantity: next[index].quantity + line.quantity };
          }
        } else {
          next.push({ ...line, id, quantity: line.isSample ? 1 : line.quantity });
        }
      });
      return next;
    });
    setLastAddedId(keys[keys.length - 1] ?? null);
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((current) => current.filter((item) => item.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setLastAddedId(null);
  }, []);

  const totals = useMemo(() => cartTotals(items), [items]);
  const count = totals.pieces;

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totals,
      count,
      lastAddedId,
      addItems,
      removeItem,
      clearCart,
      isOpen,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
    }),
    [items, totals, count, lastAddedId, addItems, removeItem, clearCart, isOpen]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
