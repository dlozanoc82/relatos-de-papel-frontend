import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";
import type { CartItemDetail } from "../../types/cart";
import { BOOK_FORMAT_LABELS, BOOK_EDITION_LABELS } from "../../constants/books";
import { formatCurrency } from "../../utils/currency";

interface CheckoutProductsProps {
  items: CartItemDetail[];
}

interface CheckoutProductProps {
  item: CartItemDetail;
}

const CheckoutProduct = ({ item }: CheckoutProductProps) => {
  const { book, quantity, total } = item;

  const formatLabel = BOOK_FORMAT_LABELS[book.format];
  const editionLabel = BOOK_EDITION_LABELS[book.edition];

  return (
    <li className="checkout-product">
      <img
        className="checkout-product-cover"
        src={book.cover}
        alt={book.title}
        loading="lazy"
      />

      <div className="checkout-product-info">
        <h3>{book.title}</h3>
        <p>{book.author}</p>

        <span className="checkout-product-format">
          {formatLabel} · {editionLabel}
        </span>
      </div>

      <div className="checkout-product-pricing">
        <span className="checkout-product-total">{formatCurrency(total)}</span>

        <span className="checkout-product-quantity">
          {quantity} × {formatCurrency(book.price)}
        </span>
      </div>
    </li>
  );
};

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
