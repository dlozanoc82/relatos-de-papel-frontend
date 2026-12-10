import { createContext } from "react";
import type { CartItem, CartItemDetail } from "../../types/cart";

export interface CartContextValue {
  items: CartItem[];
  cartDetails: CartItemDetail[];
  totalItems: number;
  subtotal: number;
  isOpen: boolean;
  addToCart: (bookId: number) => void;
  removeFromCart: (bookId: number) => void;
  increaseQuantity: (bookId: number) => void;
  decreaseQuantity: (bookId: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
}

export const CartContext = createContext<CartContextValue | undefined>(
  undefined,
);
