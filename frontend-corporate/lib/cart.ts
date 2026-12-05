/** Corporate storefront cart — shared by the product page, floating bar, drawer and checkout. */

import type { PriceSlab } from "./products";

export type CartItem = {
  /** Product + colour + fabric + size, so the same variant merges on re-add. */
  id: string;
  productSlug: "tshirts" | "hoodies";
  productName: string;
  title: string;
  color: string;
  colorImage: string;
  fabric: string;
  size: string;
  quantity: number;
  /** Per-piece MRP, used only for the savings line. */
  mrp: number;
  /** Admin-editable price table captured when the item was added. */
  slabs: PriceSlab[];
  isSample: boolean;
  logoDataUrl: string;
  voiceNoteDataUrl: string;
  additionalMessage: string;
};

export type NewCartItem = Omit<CartItem, "id">;

export const CHECKOUT_DISCOUNT_PERCENT = 12;

export function cartItemKey(item: NewCartItem): string {
  return [item.productSlug, item.color.toLowerCase(), item.fabric.toLowerCase(), item.size]
    .join("|");
}

/** Price of one cart line at the bulk slab reached by the whole cart. */
export function cartLinePrice(item: CartItem, pieces: number): number {
  const index = item.slabs.findIndex((slab) => pieces >= slab.min && pieces <= slab.max);
  const slab = item.slabs[index >= 0 ? index : 0];
  return slab?.price ?? item.mrp;
}

export type CartTotals = {
  pieces: number;
  mrpTotal: number;
  subtotal: number;
  discount: number;
  total: number;
  savings: number;
};

/**
 * More pieces move every line to a cheaper slab. The checkout discount mirrors
 * the retail-style "12% Additional Discount on Checkout" in the cart drawer.
 */
export function cartTotals(items: CartItem[]): CartTotals {
  const pieces = items.reduce((sum, item) => sum + item.quantity, 0);
  const mrpTotal = items.reduce((sum, item) => sum + item.mrp * item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + cartLinePrice(item, pieces) * item.quantity,
    0
  );
  const discount = Math.round((subtotal * CHECKOUT_DISCOUNT_PERCENT) / 100);
  return {
    pieces,
    mrpTotal,
    subtotal,
    discount,
    total: subtotal - discount,
    savings: Math.max(0, mrpTotal - (subtotal - discount)),
  };
}

export const inr = (value: number) => `₹${value.toLocaleString("en-IN")}`;
