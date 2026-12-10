import { ShoppingBag } from "lucide-react";

export const CartEmptyState = () => (
  <div className="cart-empty-state">
    <div className="cart-empty-icon">
      <ShoppingBag size={40} aria-hidden="true" />
    </div>

    <h3 className="cart-empty-title">Tu carrito está vacío</h3>

    <p className="cart-empty-description">
      Añade tus próximas lecturas al carrito.
    </p>
  </div>
);
