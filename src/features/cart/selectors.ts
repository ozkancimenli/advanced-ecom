import type { RootState } from "../../app/store";

export const selectCartItems = (s: RootState) => s.cart.items;
export const selectCartCount = (s: RootState) =>
  s.cart.items.reduce((sum, it) => sum + it.quantity, 0);

export const selectCartTotal = (s: RootState) =>
  s.cart.items.reduce((sum, it) => sum + it.quantity * it.product.price, 0);
