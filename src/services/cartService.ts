// src/services/cartService.ts
// Pure functions for deriving cart state. Kept framework-agnostic so it can
// be unit-tested independently of React and reused by any component.

import { Cart, CartItem } from "../interfaces/Cart";
import { Product } from "../interfaces/Product";

function calculateTotals(items: CartItem[]): Pick<Cart, "totalItems" | "totalPrice"> {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + item.quantity * item.product.price,
    0
  );
  return { totalItems, totalPrice: Math.round(totalPrice * 100) / 100 };
}

export const cartService = {
  createEmptyCart(): Cart {
    return { items: [], totalItems: 0, totalPrice: 0 };
  },

  addItem(cart: Cart, product: Product, quantity: number = 1): Cart {
    const existing = cart.items.find((item) => item.product.id === product.id);
    let items: CartItem[];

    if (existing) {
      items = cart.items.map((item) =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
    } else {
      items = [...cart.items, { product, quantity }];
    }

    return { items, ...calculateTotals(items) };
  },

  removeItem(cart: Cart, productId: number): Cart {
    const items = cart.items.filter((item) => item.product.id !== productId);
    return { items, ...calculateTotals(items) };
  },

  updateQuantity(cart: Cart, productId: number, quantity: number): Cart {
    if (quantity <= 0) {
      return cartService.removeItem(cart, productId);
    }
    const items = cart.items.map((item) =>
      item.product.id === productId ? { ...item, quantity } : item
    );
    return { items, ...calculateTotals(items) };
  },

  clear(): Cart {
    return cartService.createEmptyCart();
  },
};
