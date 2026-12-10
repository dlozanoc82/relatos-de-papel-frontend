import { CART_STORAGE_KEY } from "../constants/cart";
import type { CartItem } from "../types/cart";
import { getBookById } from "./bookService";

export const getStoredCart = (): CartItem[] => {
  try {
    const storedCart = localStorage.getItem(CART_STORAGE_KEY);

    if (!storedCart) return [];

    const items: unknown = JSON.parse(storedCart);

    if (!Array.isArray(items)) return [];

    const validItems = new Map<number, CartItem>();

    for (const item of items) {
      if (
        !item ||
        !Number.isSafeInteger(item.bookId) ||
        !Number.isSafeInteger(item.quantity) ||
        item.quantity < 1
      ) {
        continue;
      }

      const book = getBookById(item.bookId);

      if (!book) continue;

      validItems.set(item.bookId, {
        bookId: item.bookId,
        quantity: book.format === "digital" ? 1 : item.quantity,
      });
    }

    return Array.from(validItems.values());
  } catch {
    return [];
  }
};

export const saveCart = (items: CartItem[]): void => {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    console.warn("No fue posible guardar el carrito.");
  }
};
