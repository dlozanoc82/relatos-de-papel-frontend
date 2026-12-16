import type { CartItemDetail } from "../../types/cart";
import { BOOK_FORMAT_LABELS, BOOK_EDITION_LABELS } from "../../constants/books";
import { formatCurrency } from "../../utils/currency";

interface CheckoutProductProps {
  item: CartItemDetail;
}

export const CheckoutProduct = ({ item }: CheckoutProductProps) => {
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
