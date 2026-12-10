import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { CartContext } from "./CartContext";
import type { CartItem, CartItemDetail } from "../../types/cart";
import { MIN_CART_QUANTITY, MAX_DIGITAL_QUANTITY } from "../../constants/cart";
import { getBookById } from "../../services/bookService";
import { getStoredCart, saveCart } from "../../services/cartService";

interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider = ({ children }: CartProviderProps) => {
  const [items, setItems] = useState<CartItem[]>(getStoredCart);
  const [isOpen, setIsOpen] = useState(false);

  // Persistencia del carrito
  useEffect(() => {
    saveCart(items);
  }, [items]);

  // Información detallada de los productos
  const cartDetails = items.reduce<CartItemDetail[]>((details, item) => {
    const book = getBookById(item.bookId);

    if (book) {
      details.push({
        book,
        quantity: item.quantity,
        total: book.price * item.quantity,
      });
    }

    return details;
  }, []);

  // Valores derivados
  const totalItems = cartDetails.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const subtotal = cartDetails.reduce((total, item) => total + item.total, 0);

  // Abrir el carrito
  const openCart = () => {
    setIsOpen(true);
  };

  // Cerrar el carrito
  const closeCart = () => {
    setIsOpen(false);
  };

  // Añadir un libro
  const addToCart = (bookId: number) => {
    const book = getBookById(bookId);

    if (!book) return;

    setItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.bookId === bookId);

      if (!existingItem) {
        return [...currentItems, { bookId, quantity: MIN_CART_QUANTITY }];
      }

      if (book.format === "digital") {
        return currentItems;
      }

      return currentItems.map((item) =>
        item.bookId === bookId
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      );
    });

    openCart();
  };

  // Eliminar un libro
  const removeFromCart = (bookId: number) => {
    setItems((currentItems) =>
      currentItems.filter((item) => item.bookId !== bookId),
    );
  };

  // Incrementar cantidad
  const increaseQuantity = (bookId: number) => {
    const book = getBookById(bookId);

    if (!book) return;

    setItems((currentItems) =>
      currentItems.map((item) => {
        if (item.bookId !== bookId) return item;

        if (
          book.format === "digital" &&
          item.quantity >= MAX_DIGITAL_QUANTITY
        ) {
          return item;
        }

        return {
          ...item,
          quantity: item.quantity + 1,
        };
      }),
    );
  };

  // Disminuir cantidad
  const decreaseQuantity = (bookId: number) => {
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.bookId === bookId && item.quantity > MIN_CART_QUANTITY
          ? { ...item, quantity: item.quantity - 1 }
          : item,
      ),
    );
  };

  // Vaciar el carrito
  const clearCart = () => {
    setItems([]);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        cartDetails,
        totalItems,
        subtotal,
        isOpen,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
        openCart,
        closeCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
