import { ShoppingCart } from "lucide-react";
import { Link } from "react-router";

export const CheckoutEmptyState = () => {
  return (
    <section className="checkout-empty-state">
      <div className="checkout-empty-icon">
        <ShoppingCart size={32} />
      </div>

      <h2>Tu carrito está vacío</h2>

      <p>Explora nuestro catálogo y encuentra tu próxima lectura.</p>

      <Link
        to="/books"
        className="ui-button"
        data-variant="primary"
        data-size="md"
      >
        Explorar catálogo
      </Link>
    </section>
  );
};
