import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";
import type { CartItemDetail } from "../../types/cart";
import { CheckoutProduct } from "./CheckoutProduct";

interface CheckoutProductsProps {
  items: CartItemDetail[];
}

export const CheckoutProducts = ({ items }: CheckoutProductsProps) => {
  const totalUnits = items.reduce((total, item) => total + item.quantity, 0);

  const unitsLabel = totalUnits === 1 ? "unidad" : "unidades";

  return (
    <section className="checkout-products">
      <header className="checkout-products-header">
        <h2>Productos de tu compra</h2>

        <span>
          {totalUnits} {unitsLabel}
        </span>
      </header>

      <ul className="checkout-products-list">
        {items.map((item) => (
          <CheckoutProduct key={item.book.id} item={item} />
        ))}
      </ul>

      <footer className="checkout-products-footer">
        <Link to="/books" className="checkout-back-link">
          <ArrowLeft size={18} />
          Seguir comprando
        </Link>
      </footer>
    </section>
  );
};
