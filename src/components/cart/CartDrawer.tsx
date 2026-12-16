import { useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { CartItem } from "./CartItem";
import { CartSummary } from "./CartSummary";
import { CartEmptyState } from "./CartEmptyState";
import { CartHeader } from "./CartHeader";
import { useCart } from "../../hooks/useCart";

// Drawer del carrito
export const CartDrawer = () => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const navigate = useNavigate();

  const { isOpen, cartDetails, totalItems, subtotal, closeCart } = useCart();

  // Sincronizar el diálogo con el contexto
  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    }

    if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleCheckout = () => {
    closeCart();
    navigate("/checkout");
  };

  return (
    <dialog
      ref={dialogRef}
      className="cart-drawer"
      aria-labelledby="cart-title"
      onCancel={(event) => {
        event.preventDefault();
        closeCart();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          closeCart();
        }
      }}
    >
      <div className="cart-panel">
        <CartHeader totalItems={totalItems} onClose={closeCart} />

        <div className="cart-body">
          {cartDetails.length === 0 ? (
            <CartEmptyState />
          ) : (
            <ul className="cart-items">
              {cartDetails.map((item) => (
                <li key={item.book.id}>
                  <CartItem item={item} />
                </li>
              ))}
            </ul>
          )}
        </div>

        {cartDetails.length > 0 && (
          <CartSummary subtotal={subtotal} onCheckout={handleCheckout} />
        )}
      </div>
    </dialog>
  );
};
