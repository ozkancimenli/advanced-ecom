import { type PayloadAction, createSlice } from "@reduxjs/toolkit";
import type { CartItem, Product } from "../../types";

type CartState = {
  items: CartItem[];
};

const STORAGE_KEY = "cart";

function loadFromSession(): CartState {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return { items: [] };
    return JSON.parse(raw) as CartState;
  } catch {
    return { items: [] };
  }
}

function saveToSession(state: CartState) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // no-op (private mode or quota)
  }
}

const initialState: CartState = loadFromSession();

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<Product>) {
      const existing = state.items.find(i => i.product.id === action.payload.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ product: action.payload, quantity: 1 });
      }
      saveToSession(state);
    },
    removeFromCart(state, action: PayloadAction<number>) {
      state.items = state.items.filter(i => i.product.id !== action.payload);
      saveToSession(state);
    },
    updateQuantity(
      state,
      action: PayloadAction<{ id: number; quantity: number }>
    ) {
      const target = state.items.find(i => i.product.id === action.payload.id);
      if (target) {
        target.quantity = Math.max(1, action.payload.quantity);
      }
      saveToSession(state);
    },
    clearCart(state) {
      state.items = [];
      saveToSession(state);
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;
